"use client";
import { useState } from "react";
import { Baby, CheckCircle2, Clock3, Search, XCircle } from "lucide-react";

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

const DestetesPage = () => {
  const queryClient = useQueryClient();
  const [pagina, setPagina] = useState(1);
  const [busqueda, setBusqueda] = useState("");
  const [estado, setEstado] = useState<EstadoDestete | "todos">(
    EstadoDestete.PROGRAMADO,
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

  const filtrosEstados = [
    {
      value: "todos" as const,
      label: "Todos",
      icon: Baby,
      cantidad: total,
    },
    {
      value: EstadoDestete.PROGRAMADO,
      label: "Programados",
      icon: Clock3,
      cantidad: programados,
    },
    {
      value: EstadoDestete.REALIZADO,
      label: "Realizados",
      icon: CheckCircle2,
      cantidad: realizados,
    },
    {
      value: EstadoDestete.CANCELADO,
      label: "Cancelados",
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
      toast.success(
        "El peso del destete y estado se han actualizado correctamente",
      );
    },
  });

  const handleMarcarDestete = async (
    id: string,
    datos: {
      fecha_destete: string;
      peso_destete: number;
    },
  ) => {
    await mutationEdit.mutateAsync({
      id,
      data: {
        fecha_destete: datos.fecha_destete,
        peso_destete: datos.peso_destete,
        estado: EstadoDestete.REALIZADO,
      },
    });
  };

  return (
    <div
      id="id-destete-container"
      className="container mx-auto space-y-6 p-4 md:p-6"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <TitlePage
          title="Destete Animal"
          description="Programa, registra y controla el destete de tus animales."
          Icon={Baby}
        />

        <ButtonAdd
          title="Ingresar Destete"
          Icon={Baby}
          action={() => {}}
          className="bg-green-600 hover:bg-green-700"
          id="id-destete-add-button"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total de destetes"
          value={total}
          icon={Baby}
          gradientFrom="from-blue-50"
          gradientTo="to-blue-100"
          iconColor="text-blue-600"
          textColor="text-blue-900"
          id="stat-total-destetes"
        />

        <StatCard
          title="Programados"
          value={programados}
          icon={Clock3}
          gradientFrom="from-amber-50"
          gradientTo="to-amber-100"
          iconColor="text-amber-600"
          textColor="text-amber-900"
          id="stat-destetes-programados"
        />

        <StatCard
          title="Realizados"
          value={realizados}
          icon={CheckCircle2}
          gradientFrom="from-green-50"
          gradientTo="to-green-100"
          iconColor="text-green-600"
          textColor="text-green-900"
          id="stat-destetes-realizados"
        />

        <StatCard
          title="Cancelados"
          value={cancelados}
          icon={XCircle}
          gradientFrom="from-red-50"
          gradientTo="to-red-100"
          iconColor="text-red-600"
          textColor="text-red-900"
          id="stat-destetes-cancelados"
        />
      </div>

      <Card className="shadow-sm">
        <CardContent className="p-4">
          <div className="flex flex-col gap-3 md:flex-row md:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Buscar por identificador o nombre del animal..."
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
                Limpiar
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <div>
          <h3 className="font-semibold">Estados de destete</h3>
          <p className="text-xs text-muted-foreground">
            Selecciona un estado para filtrar los registros.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {filtrosEstados.map((filtro) => {
            const Icon = filtro.icon;
            const activo = estado === filtro.value;

            return (
              <button
                key={filtro.value}
                onClick={() => handleEstado(filtro.value)}
                className={`flex items-center justify-between gap-2 rounded-lg border p-3 transition-all ${
                  activo
                    ? "border-green-600 bg-green-50 text-green-800 shadow-sm"
                    : "border-border bg-card hover:border-green-300 hover:bg-muted/50"
                }`}
              >
                <div className="flex items-center gap-2">
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      activo ? "text-green-700" : "text-muted-foreground"
                    }`}
                  />
                  <span className="text-sm font-medium">{filtro.label}</span>
                </div>

                <Badge
                  variant={activo ? "default" : "secondary"}
                  className={activo ? "bg-green-600 hover:bg-green-600" : ""}
                >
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
            <h2 className="text-lg font-semibold">
              {estado === "todos"
                ? "Todos los destetes"
                : estado === EstadoDestete.PROGRAMADO
                  ? "Destetes programados"
                  : estado === EstadoDestete.REALIZADO
                    ? "Destetes realizados"
                    : "Destetes cancelados"}
            </h2>

            <p className="text-sm text-muted-foreground">
              Consulta el seguimiento y estado de cada animal.
            </p>
          </div>

          <Badge variant="secondary" className="w-fit">
            {total} registros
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

              <h3 className="font-semibold">No hay destetes registrados</h3>

              <p className="mt-1 max-w-md text-sm text-muted-foreground">
                No existen registros que coincidan con los filtros
                seleccionados.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4">
            {registros.map((destete) => (
              <ResultsDestetes
                key={destete.id}
                destete={destete}
                animal={destete.animal}
                isMobile={isMobile}
                onMarcarDestete={handleMarcarDestete}
              />
            ))}
          </div>
        )}

        {!isLoading && meta && meta.totalPages > 1 && (
          <div className="flex flex-col items-center justify-between gap-3 border-t pt-4 sm:flex-row">
            <p className="text-sm text-muted-foreground">
              Página {meta.offset} de {meta.totalPages} · {meta.total} registros
            </p>

            <Paginacion
              currentPage={meta.offset}
              totalPages={meta.totalPages}
              onPageChange={setPagina}
            />
          </div>
        )}
      </section>
    </div>
  );
};

export default DestetesPage;
