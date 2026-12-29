import { Rotacione } from "@/api/potreros-rotaciones/interfaces/response-potreros-rotaciones.interface";
import Paginacion from "@/components/generics/Paginacion";

import { Badge } from "../ui/badge";
import { Card, CardContent } from "../ui/card";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";

import {
  CalendarDays,
  Clock,
  Fence,
  PawPrint,
  CalendarX,
  Pencil,
} from "lucide-react";
import { Button } from "../ui/button";
import { SelectorEstadoRotacion } from "./SelectorEstadoRotacion";
import { useTranslations } from "next-intl";

interface Props {
  rotaciones:
    | {
        data: Rotacione[];
        meta: {
          total: number;
          offset: number;
          limit: number;
          totalPages: number;
        };
      }
    | undefined;
  isMobile: boolean;
  currentPage: number;
  onPageChange: (page: number) => void;
  handelEditRotaciones: (rotacion: Rotacione) => void;
  onChangeEstado: (
    rotacion: Rotacione,
    estado: Rotacione["estado"],
  ) => void | Promise<void>;
}

const RotacionesResults = ({
  rotaciones,
  isMobile,
  currentPage,
  onPageChange,
  handelEditRotaciones,
  onChangeEstado,
}: Props) => {
  const t = useTranslations("rotacionesResults");

  const listaRotaciones = rotaciones?.data ?? [];
  const meta = rotaciones?.meta;

  const formatoFecha = (fecha: string) => {
    if (!fecha) return "—";

    const [year, month, day] = fecha.slice(0, 10).split("-");

    return new Intl.DateTimeFormat(t("locale"), {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(new Date(Number(year), Number(month) - 1, Number(day)));
  };

  const estadosRotacion: Record<string, { label: string; className: string }> =
    {
      PROGRAMADA: {
        label: t("estados.programada"),
        className: "border-blue-200 bg-blue-50 text-blue-700",
      },
      EN_CURSO: {
        label: t("estados.enCurso"),
        className: "border-teal-200 bg-teal-50 text-teal-700",
      },
      COMPLETADA: {
        label: t("estados.completada"),
        className: "border-green-200 bg-green-50 text-green-700",
      },
      CANCELADA: {
        label: t("estados.cancelada"),
        className: "border-red-200 bg-red-50 text-red-700",
      },
    };

  const obtenerEstado = (estado: string) =>
    estadosRotacion[estado] ?? {
      label: estado,
      className: "border-gray-200 bg-gray-50 text-gray-700",
    };

  if (!listaRotaciones.length) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border border-dashed py-12 text-center">
        <CalendarX className="mb-3 h-10 w-10 text-muted-foreground" />
        <p className="text-sm font-semibold">{t("emptyTitle")}</p>
        <p className="mt-1 text-xs text-muted-foreground">
          {t("emptyDescription")}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {isMobile ? (
        <div className="space-y-3">
          {listaRotaciones.map((rotacion) => {
            const estado = obtenerEstado(rotacion.estado);

            return (
              <Card key={rotacion.id} className="overflow-hidden">
                <CardContent className="space-y-4 p-4">
                  <div className="flex items-start gap-3">
                    <div className="shrink-0 rounded-lg bg-teal-50 p-2.5 text-teal-700">
                      <Fence className="h-5 w-5" />
                    </div>

                    <div className="min-w-0 flex-1 space-y-1">
                      <p className="truncate text-sm font-semibold">
                        {rotacion.potrero?.nombre ?? t("potreroSinNombre")}
                      </p>

                      <Badge className={estado.className}>{estado.label}</Badge>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 rounded-lg bg-muted/40 p-3">
                    <div className="space-y-1">
                      <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <CalendarDays className="h-3.5 w-3.5" />
                        {t("inicio")}
                      </p>
                      <p className="text-sm font-medium">
                        {formatoFecha(rotacion.fecha_inicio)}
                      </p>
                    </div>

                    <div className="space-y-1">
                      <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <CalendarDays className="h-3.5 w-3.5" />
                        {t("finalizacion")}
                      </p>
                      <p className="text-sm font-medium">
                        {formatoFecha(rotacion.fecha_fin)}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b pb-3">
                    <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <PawPrint className="h-4 w-4" />
                      {t("animales", { count: rotacion.cantidad_animales })}
                    </span>

                    <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      {t("diasDescanso", { count: rotacion.dias_descanso })}
                    </span>
                  </div>

                  {rotacion.observaciones && (
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      {rotacion.observaciones}
                    </p>
                  )}

                  <div className="flex flex-col gap-2 pt-1">
                    <span className="text-xs font-medium text-muted-foreground">
                      {t("cambiarEstado")}
                    </span>

                    <div className="flex items-center gap-2">
                      <div className="min-w-0 flex-1">
                        <SelectorEstadoRotacion
                          rotacion={rotacion}
                          onChangeEstado={onChangeEstado}
                        />
                      </div>

                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        className="h-9 w-9 shrink-0"
                        onClick={() => handelEditRotaciones(rotacion)}
                        title={t("editarRotacion")}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t("headers.potrero")}</TableHead>
                <TableHead>{t("headers.fechaInicio")}</TableHead>
                <TableHead>{t("headers.fechaFin")}</TableHead>
                <TableHead>{t("headers.descanso")}</TableHead>
                <TableHead>{t("headers.animales")}</TableHead>
                <TableHead>{t("headers.estado")}</TableHead>
                <TableHead className="text-right">
                  {t("headers.acciones")}
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {listaRotaciones.map((rotacion) => {
                const estado = obtenerEstado(rotacion.estado);

                return (
                  <TableRow key={rotacion.id}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="rounded-md bg-teal-50 p-2 text-teal-700">
                          <Fence className="h-4 w-4" />
                        </div>

                        <div>
                          <p className="font-medium">
                            {rotacion.potrero?.nombre ?? t("potreroSinNombre")}
                          </p>
                          <p className="max-w-52 truncate text-xs text-muted-foreground">
                            {rotacion.observaciones || t("sinObservaciones")}
                          </p>
                        </div>
                      </div>
                    </TableCell>

                    <TableCell>{formatoFecha(rotacion.fecha_inicio)}</TableCell>

                    <TableCell>{formatoFecha(rotacion.fecha_fin)}</TableCell>

                    <TableCell>
                      <span className="flex items-center gap-1.5">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        {t("dias", { count: rotacion.dias_descanso })}
                      </span>
                    </TableCell>

                    <TableCell>
                      <span className="flex items-center gap-1.5">
                        <PawPrint className="h-4 w-4 text-muted-foreground" />
                        {rotacion.cantidad_animales}
                      </span>
                    </TableCell>

                    <TableCell>
                      <Badge className={estado.className}>{estado.label}</Badge>
                    </TableCell>

                    <TableCell>
                      <div className="flex items-center justify-end gap-2">
                        <SelectorEstadoRotacion
                          rotacion={rotacion}
                          onChangeEstado={onChangeEstado}
                        />

                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => handelEditRotaciones(rotacion)}
                          title={t("editarRotacion")}
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      )}

      {meta && meta.totalPages > 0 && (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted-foreground">
            {t("paginacion.pagina", {
              current: meta.offset,
              total: meta.totalPages,
            })}
            {" · "}
            {t("paginacion.registradas", { count: meta.total })}
          </p>

          <Paginacion
            currentPage={currentPage}
            totalPages={meta.totalPages}
            onPageChange={onPageChange}
          />
        </div>
      )}
    </div>
  );
};

export default RotacionesResults;
