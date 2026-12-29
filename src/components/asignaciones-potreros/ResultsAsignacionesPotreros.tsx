"use client";

import { ArrowRightLeft, Fence, PawPrint, Pencil } from "lucide-react";

import {
  PotreroAsignacion,
  ResponseAsignacionPotrerosInterface,
} from "@/api/potreros-asignaciones/interface/response-asignacion-potreros.interfaces";

import Paginacion from "@/components/generics/Paginacion";
import { Button } from "@/components/ui/button";
import { useTranslations } from "next-intl";

interface Props {
  asignaciones: ResponseAsignacionPotrerosInterface | undefined;
  isMobile: boolean;
  currentPage: number;
  onPageChange: (page: number) => void;
  handelEditAsignacion: (asignacion: PotreroAsignacion) => void;
  handelCambiarPotrero: (asignacion: PotreroAsignacion) => void;
}

const ResultsAsignacionesPotreros = ({
  asignaciones,
  isMobile,
  currentPage,
  onPageChange,
  handelEditAsignacion,
  handelCambiarPotrero,
}: Props) => {
  const t = useTranslations("resultsAsignacionesPotreros");

  const formatearFecha = (fecha?: string | null) => {
    if (!fecha) return t("sinFecha");

    const [year, month, day] = fecha.split("-");
    return `${day}/${month}/${year}`;
  };

  const data = asignaciones?.data ?? [];
  const totalPages = asignaciones?.meta?.totalPages ?? 1;
  const total = asignaciones?.meta?.total ?? 0;

  if (!data.length) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border border-dashed py-12 text-center">
        <PawPrint className="mb-3 h-10 w-10 text-muted-foreground" />
        <p className="font-medium">{t("emptyTitle")}</p>
        <p className="mt-1 text-sm text-muted-foreground">
          {t("emptyDescription")}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {isMobile ? (
        <div className="space-y-3">
          {data.map((asignacion) => (
            <div
              key={asignacion.id}
              className="space-y-3 rounded-lg border p-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-semibold">
                    {asignacion.animal?.nombre_animal?.trim() ||
                      t("animalSinNombre")}
                  </p>

                  <p className="text-sm text-muted-foreground">
                    {t("identificador")}:{" "}
                    {asignacion.animal?.identificador ?? "N/A"}
                  </p>
                </div>

                <span
                  className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-medium ${
                    asignacion.activo
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {asignacion.activo ? t("activo") : t("finalizado")}
                </span>
              </div>

              <div className="flex items-center gap-2 text-sm">
                <Fence className="h-4 w-4 text-muted-foreground" />
                <span>{asignacion.potrero?.nombre ?? t("sinPotrero")}</span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="text-xs text-muted-foreground">
                    {t("fechaEntrada")}
                  </p>
                  <p className="text-sm font-medium">
                    {formatearFecha(asignacion.fecha_entrada)}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-muted-foreground">
                    {t("fechaSalida")}
                  </p>
                  <p className="text-sm font-medium">
                    {formatearFecha(asignacion.fecha_salida)}
                  </p>
                </div>
              </div>

              {asignacion.observaciones && (
                <p className="border-t pt-3 text-sm text-muted-foreground">
                  {asignacion.observaciones}
                </p>
              )}

              <div className="flex flex-wrap justify-end gap-2 border-t pt-3">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={!asignacion.activo}
                  onClick={() => handelCambiarPotrero(asignacion)}
                >
                  <ArrowRightLeft className="mr-2 h-4 w-4" />
                  {t("cambiarPotrero")}
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => handelEditAsignacion(asignacion)}
                >
                  <Pencil className="mr-2 h-4 w-4" />
                  {t("editar")}
                </Button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-md border">
          <table className="w-full text-sm">
            <thead className="bg-muted/50">
              <tr className="border-b text-left">
                <th className="px-4 py-3 font-medium">{t("headers.animal")}</th>
                <th className="px-4 py-3 font-medium">
                  {t("headers.identificador")}
                </th>
                <th className="px-4 py-3 font-medium">{t("headers.sexo")}</th>
                <th className="px-4 py-3 font-medium">
                  {t("headers.potrero")}
                </th>
                <th className="px-4 py-3 font-medium">
                  {t("headers.entrada")}
                </th>
                <th className="px-4 py-3 font-medium">{t("headers.salida")}</th>
                <th className="px-4 py-3 font-medium">{t("headers.estado")}</th>
                <th className="px-4 py-3 text-center font-medium">
                  {t("headers.acciones")}
                </th>
              </tr>
            </thead>

            <tbody>
              {data.map((asignacion) => (
                <tr
                  key={asignacion.id}
                  className="border-b last:border-0 hover:bg-muted/30"
                >
                  <td className="px-4 py-3 font-medium">
                    {asignacion.animal?.nombre_animal?.trim() ||
                      t("animalSinNombre")}
                  </td>

                  <td className="px-4 py-3">
                    {asignacion.animal?.identificador ?? "N/A"}
                  </td>

                  <td className="px-4 py-3">
                    {asignacion.animal?.sexo ?? "N/A"}
                  </td>

                  <td className="px-4 py-3">
                    {asignacion.potrero?.nombre ?? t("sinPotrero")}
                  </td>

                  <td className="px-4 py-3">
                    {formatearFecha(asignacion.fecha_entrada)}
                  </td>

                  <td className="px-4 py-3">
                    {formatearFecha(asignacion.fecha_salida)}
                  </td>

                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                        asignacion.activo
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {asignacion.activo ? t("activo") : t("finalizado")}
                    </span>
                  </td>

                  <td className="px-4 py-3">
                    <div className="flex items-center justify-center gap-1">
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        title={t("cambiarPotrero")}
                        disabled={!asignacion.activo}
                        onClick={() => handelCambiarPotrero(asignacion)}
                      >
                        <ArrowRightLeft className="h-4 w-4" />
                      </Button>

                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        title={t("editarAsignacion")}
                        onClick={() => handelEditAsignacion(asignacion)}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">
          {t("paginacion.pagina", {
            current: asignaciones?.meta?.offset ?? currentPage,
            total: totalPages,
          })}
          {" · "}
          {t("paginacion.registradas", { count: total })}
        </p>

        {totalPages > 1 && (
          <Paginacion
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={onPageChange}
          />
        )}
      </div>
    </div>
  );
};

export default ResultsAsignacionesPotreros;
