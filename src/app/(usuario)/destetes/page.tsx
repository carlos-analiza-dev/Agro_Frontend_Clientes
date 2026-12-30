"use client";
import { useState } from "react";
import {
  Baby,
  ChartColumn,
  CheckCircle2,
  Clock3,
  Search,
  XCircle,
} from "lucide-react";

import ButtonAdd from "@/components/generics/ButtonAdd";
import TitlePage from "@/components/generics/TitlePage";
import Paginacion from "@/components/generics/Paginacion";
import useGetDestetes from "@/hooks/destetes/useGetDestetes";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { EstadoDestete } from "@/interfaces/enums/destetes/destetes.enum";
import ResultsDestetes from "./ui/ResultsDestetes";
import { useMediaQuery } from "@/hooks/media_query/useMediaQuery";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CreateDesteteAnimalInterface } from "@/api/destetes/interfaces/create-destete-animal.interface";
import { editarDesteteAnimal } from "@/api/destetes/accions/editar-destete";
import { toast } from "react-toastify";
import { StatCard } from "@/components/generics/StatCard";
import Modal from "@/components/generics/Modal";
import FormAddDestete from "./ui/FormAddDestete";
import { Destete } from "@/api/destetes/interfaces/obtener-destetes.interface";
import { isAxiosError } from "axios";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import EstadisticasDestete from "./ui/EstadisticasDestete";

const DestetesPage = () => {
  const t = useTranslations("destetesPage");
  const router = useRouter();
  const queryClient = useQueryClient();
  const [pagina, setPagina] = useState(1);
  const [busqueda, setBusqueda] = useState("");
  const [estado, setEstado] = useState<EstadoDestete | "todos">(
    EstadoDestete.PROGRAMADO,
  );
  const [viewStatics, setViewStatics] = useState(false);
  const [openDesteteForm, setOpenDesteteForm] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [selectedDestete, setSelectedDestete] = useState<Destete | undefined>(
    undefined,
  );
  const isMobile = useMediaQuery("(max-width: 768px)");
  const { data: destetes, isLoading } = useGetDestetes({
    offset: pagina,
    limit: 10,
    search: busqueda || undefined,
    estadoDestete: estado === "todos" ? undefined : estado,
  });

  const registros = destetes?.data ?? [];
  const meta = destetes?.meta;

  const total = meta?.total ?? 0;

  const programados = registros.filter(
    (item) => item.estado === "PROGRAMADO",
  ).length;

  const realizados = registros.filter(
    (item) => item.estado === "REALIZADO",
  ).length;

  const cancelados = registros.filter(
    (item) => item.estado === "CANCELADO",
  ).length;

  const handleBusqueda = (value: string) => {
    setBusqueda(value);
    setPagina(1);
  };

  const handleEstado = (value: EstadoDestete | "todos") => {
    setEstado(value);
    setPagina(1);
  };

  const handleEditDestete = (destete: Destete) => {
    if (isMobile) {
      router.push(`/destetes/edicion-destete?id=${destete.id}`);
    } else {
      setOpenDesteteForm(true);
      setIsEdit(true);
      setSelectedDestete(destete);
    }
  };

  const filtrosEstados = [
    {
      value: "todos" as const,
      label: t("filters.all"),
      icon: Baby,
      cantidad: total,
    },
    {
      value: EstadoDestete.PROGRAMADO,
      label: t("filters.scheduled"),
      icon: Clock3,
      cantidad: programados,
    },
    {
      value: EstadoDestete.REALIZADO,
      label: t("filters.completed"),
      icon: CheckCircle2,
      cantidad: realizados,
    },
    {
      value: EstadoDestete.CANCELADO,
      label: t("filters.cancelled"),
      icon: XCircle,
      cantidad: cancelados,
    },
  ];

  const mutationEdit = useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: Partial<CreateDesteteAnimalInterface>;
    }) => editarDesteteAnimal(id, data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["destetes"],
      });

      queryClient.invalidateQueries({
        queryKey: ["analisis-destete"],
      });

      queryClient.invalidateQueries({
        queryKey: ["destete-peso-promedio"],
      });

      toast.success(t("toasts.updateSuccess"));
    },

    onError: (error) => {
      if (isAxiosError(error)) {
        const messages = error.response?.data?.message;
        const errorMessage = Array.isArray(messages)
          ? messages[0]
          : typeof messages === "string"
            ? messages
            : t("toasts.errorDefault");

        toast.error(errorMessage);
      } else {
        toast.error(t("toasts.errorGeneric"));
      }
    },
  });

  const handleMarcarDestete = async (
    id: string,
    datos: {
      fecha_destete: string;
      peso_destete: number;
    },
  ): Promise<void> => {
    try {
      await mutationEdit.mutateAsync({
        id,
        data: {
          fecha_destete: datos.fecha_destete,
          peso_destete: datos.peso_destete,
          estado: EstadoDestete.REALIZADO,
        },
      });
    } catch {}
  };

  const tituloListado =
    estado === "todos"
      ? t("list.allTitle")
      : estado === EstadoDestete.PROGRAMADO
        ? t("list.scheduledTitle")
        : estado === EstadoDestete.REALIZADO
          ? t("list.completedTitle")
          : t("list.cancelledTitle");

  return (
    <div
      id="id-destete-container"
      className="container mx-auto space-y-6 p-4 md:p-6"
    >
      <div
        id="destetes-header"
        className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between"
      >
        <TitlePage
          id_title="destetes-page-title"
          title={t("title")}
          description={t("description")}
          Icon={Baby}
        />

        <ButtonAdd
          id="destetes-nuevo-btn"
          title={t("newButton")}
          Icon={Baby}
          action={() => {
            setIsEdit(false);
            setSelectedDestete(undefined);
            setOpenDesteteForm(true);
          }}
          className="bg-green-600 hover:bg-green-700"
        />
      </div>

      <div
        id="destetes-resumen"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        <StatCard
          title={t("stats.total")}
          value={total}
          icon={Baby}
          gradientFrom="from-blue-50"
          gradientTo="to-blue-100"
          iconColor="text-blue-600"
          textColor="text-blue-900"
        />

        <StatCard
          title={t("stats.scheduled")}
          value={programados}
          icon={Clock3}
          gradientFrom="from-amber-50"
          gradientTo="to-amber-100"
          iconColor="text-amber-600"
          textColor="text-amber-900"
        />

        <StatCard
          title={t("stats.completed")}
          value={realizados}
          icon={CheckCircle2}
          gradientFrom="from-green-50"
          gradientTo="to-green-100"
          iconColor="text-green-600"
          textColor="text-green-900"
        />

        <StatCard
          title={t("stats.cancelled")}
          value={cancelados}
          icon={XCircle}
          gradientFrom="from-red-50"
          gradientTo="to-red-100"
          iconColor="text-red-600"
          textColor="text-red-900"
        />
      </div>

      <Card id="destetes-filtros" className="shadow-sm">
        <CardContent className="p-4">
          <div className="flex flex-col gap-3 md:flex-row md:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

              <Input
                placeholder={t("searchPlaceholder")}
                value={busqueda}
                onChange={(e) => handleBusqueda(e.target.value)}
                className="pl-9"
              />
            </div>

            {(busqueda || estado !== "todos") && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setBusqueda("");
                  setEstado("todos");
                  setPagina(1);
                }}
                className="gap-1"
              >
                <XCircle className="h-4 w-4" />
                {t("clear")}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <div className="block md:flex md:justify-between items-center">
          <div>
            <h3 className="font-semibold">{t("statusFilter.title")}</h3>
            <p className="text-xs text-muted-foreground">
              {t("statusFilter.description")}
            </p>
          </div>
          <ButtonAdd
            id="destetes-estadisticas-btn"
            title={t("estadisticasButton")}
            Icon={ChartColumn}
            action={() => setViewStatics(true)}
            className="bg-sky-600 hover:bg-sky-700"
          />
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {filtrosEstados.map((filtro) => {
            const Icon = filtro.icon;
            const activo = estado === filtro.value;

            return (
              <button
                key={filtro.value}
                type="button"
                onClick={() => handleEstado(filtro.value)}
                className={`flex items-center justify-between gap-2 rounded-lg border p-3 transition-all ${
                  activo
                    ? "border-green-600 bg-green-50 text-green-800 shadow-sm"
                    : "border-border bg-card hover:border-green-300 hover:bg-muted/50"
                }`}
              >
                <div className="flex items-center gap-2">
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="text-sm font-medium">{filtro.label}</span>
                </div>

                <Badge variant={activo ? "default" : "secondary"}>
                  {filtro.cantidad}
                </Badge>
              </button>
            );
          })}
        </div>
      </div>

      <section className="min-w-0 space-y-4">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-semibold">{tituloListado}</h2>

            <p className="text-sm text-muted-foreground">
              {t("list.description")}
            </p>
          </div>

          <Badge variant="secondary" className="w-fit">
            {t("list.records", { count: total })}
          </Badge>
        </div>

        {isLoading ? (
          <div className="grid gap-4">
            {[1, 2, 3].map((item) => (
              <Card key={item} className="animate-pulse">
                <CardContent className="space-y-3 p-5">
                  <div className="h-5 w-40 rounded bg-muted" />
                  <div className="h-4 w-64 rounded bg-muted" />
                  <div className="h-4 w-48 rounded bg-muted" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : registros.length === 0 ? (
          <Card className="border-dashed shadow-sm">
            <CardContent className="flex flex-col items-center justify-center py-12 text-center">
              <div className="mb-4 rounded-full bg-green-50 p-4">
                <Baby className="h-9 w-9 text-green-600" />
              </div>

              <h3 className="font-semibold">{t("empty.title")}</h3>

              <p className="mt-1 max-w-md text-sm text-muted-foreground">
                {t("empty.description")}
              </p>
            </CardContent>
          </Card>
        ) : (
          <div id="destetes-lista" className="grid gap-4">
            {registros.map((destete) => (
              <ResultsDestetes
                key={destete.id}
                destete={destete}
                animal={destete.animal}
                isMobile={isMobile}
                onMarcarDestete={handleMarcarDestete}
                handleEditDestete={handleEditDestete}
              />
            ))}
          </div>
        )}

        {!isLoading && meta && meta.totalPages > 1 && (
          <div className="flex flex-col items-center justify-between gap-3 border-t pt-4 sm:flex-row">
            <p className="text-sm text-muted-foreground">
              {t("pagination.page", {
                current: meta.offset,
                totalPages: meta.totalPages,
              })}
              {" · "}
              {t("pagination.records", { count: meta.total })}
            </p>

            <Paginacion
              currentPage={meta.offset}
              totalPages={meta.totalPages}
              onPageChange={setPagina}
            />
          </div>
        )}
      </section>

      <Modal
        open={openDesteteForm}
        onOpenChange={setOpenDesteteForm}
        title={isEdit ? t("modals.editTitle") : t("modals.addTitle")}
        description={
          isEdit ? t("modals.editDescription") : t("modals.addDescription")
        }
        height="auto"
        size="2xl"
        showCloseButton={false}
      >
        <FormAddDestete
          onSuccess={() => {
            setOpenDesteteForm(false);
          }}
          onClose={() => {
            setOpenDesteteForm(false);
            setIsEdit(false);
            setSelectedDestete(undefined);
          }}
          isEdit={isEdit}
          destete={selectedDestete}
        />
      </Modal>

      <Modal
        open={viewStatics}
        onOpenChange={setViewStatics}
        title={t("modalsEstadisticas.estadisticaTitle")}
        height="auto"
        size="4xl"
      >
        <EstadisticasDestete />
      </Modal>
    </div>
  );
};

export default DestetesPage;
