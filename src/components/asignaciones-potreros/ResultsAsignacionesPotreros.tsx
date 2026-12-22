"use client";

import { ArrowRightLeft, Fence, PawPrint, Pencil } from "lucide-react";

import {
  PotreroAsignacion,
  ResponseAsignacionPotrerosInterface,
} from "@/api/potreros-asignaciones/interface/response-asignacion-potreros.interfaces";

import Paginacion from "@/components/generics/Paginacion";
import { Button } from "@/components/ui/button";

interface Props {
  asignaciones: ResponseAsignacionPotrerosInterface | undefined;
  isMobile: boolean;
  currentPage: number;
  onPageChange: (page: number) => void;
  handelEditAsignacion: (asignacion: PotreroAsignacion) => void;
  handelCambiarPotrero: (asignacion: PotreroAsignacion) => void;
}

const formatearFecha = (fecha?: string | null) => {
  if (!fecha) return "Sin fecha";

  const [year, month, day] = fecha.split("-");
  return `${day}/${month}/${year}`;
};

const ResultsAsignacionesPotreros = ({
  asignaciones,
  isMobile,
  currentPage,
  onPageChange,
  handelEditAsignacion,
  handelCambiarPotrero,
}: Props) => {
  const data = asignaciones?.data ?? [];
  const totalPages = asignaciones?.meta?.totalPages ?? 1;
  const total = asignaciones?.meta?.total ?? 0;

  if (!data.length) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border border-dashed py-12 text-center">
        <PawPrint className="mb-3 h-10 w-10 text-muted-foreground" />
        <p className="font-medium">No hay animales asignados</p>
        <p className="mt-1 text-sm text-muted-foreground">
          No se encontraron asignaciones para el potrero seleccionado.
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
                      "Animal sin nombre"}
                  </p>

                  <p className="text-sm text-muted-foreground">
                    Identificador: {asignacion.animal?.identificador ?? "N/A"}
                  </p>
                </div>

                <span
                  className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-medium ${
                    asignacion.activo
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {asignacion.activo ? "Activo" : "Finalizado"}
                </span>
              </div>

              <div className="flex items-center gap-2 text-sm">
                <Fence className="h-4 w-4 text-muted-foreground" />
                <span>{asignacion.potrero?.nombre ?? "Sin potrero"}</span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="text-xs text-muted-foreground">
                    Fecha de entrada
                  </p>
                  <p className="text-sm font-medium">
                    {formatearFecha(asignacion.fecha_entrada)}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-muted-foreground">
                    Fecha de salida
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
                  Cambiar potrero
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => handelEditAsignacion(asignacion)}
                >
                  <Pencil className="mr-2 h-4 w-4" />
                  Editar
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
                <th className="px-4 py-3 font-medium">Animal</th>
                <th className="px-4 py-3 font-medium">Identificador</th>
                <th className="px-4 py-3 font-medium">Sexo</th>
                <th className="px-4 py-3 font-medium">Potrero</th>
                <th className="px-4 py-3 font-medium">Entrada</th>
                <th className="px-4 py-3 font-medium">Salida</th>
                <th className="px-4 py-3 font-medium">Estado</th>
                <th className="px-4 py-3 text-center font-medium">Acciones</th>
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
                      "Animal sin nombre"}
                  </td>

                  <td className="px-4 py-3">
                    {asignacion.animal?.identificador ?? "N/A"}
                  </td>

                  <td className="px-4 py-3">
                    {asignacion.animal?.sexo ?? "N/A"}
                  </td>

                  <td className="px-4 py-3">
                    {asignacion.potrero?.nombre ?? "Sin potrero"}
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
                      {asignacion.activo ? "Activo" : "Finalizado"}
                    </span>
                  </td>

                  <td className="px-4 py-3">
                    <div className="flex items-center justify-center gap-1">
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        title="Cambiar de potrero"
                        disabled={!asignacion.activo}
                        onClick={() => handelCambiarPotrero(asignacion)}
                      >
                        <ArrowRightLeft className="h-4 w-4" />
                      </Button>

                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        title="Editar asignación"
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
          Página {asignaciones?.meta?.offset ?? currentPage} de {totalPages}
          {" · "}
          {total} asignaciones registradas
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
