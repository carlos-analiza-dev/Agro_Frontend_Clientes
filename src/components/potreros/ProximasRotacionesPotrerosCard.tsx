import { Rotacione } from "@/api/potreros-rotaciones/interfaces/response-potreros-rotaciones.interface";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Badge } from "../ui/badge";
import { CalendarDays, Fence, PawPrint, Clock } from "lucide-react";
import { EstadoRotacion } from "@/interfaces/enums/rotaciones-potreros/estados-rotacion-potreros.enum";
import { useTranslations } from "next-intl";

interface Props {
  rotaciones: Rotacione[] | undefined;
}

const ProximasRotacionesPotrerosCard = ({ rotaciones }: Props) => {
  const t = useTranslations("proximasRotacionesCard");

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
        className: "bg-blue-50 text-blue-700 border-blue-200",
      },
      EN_CURSO: {
        label: t("estados.enCurso"),
        className: "bg-teal-50 text-teal-700 border-teal-200",
      },
      COMPLETADA: {
        label: t("estados.completada"),
        className: "bg-green-50 text-green-700 border-green-200",
      },
      CANCELADA: {
        label: t("estados.cancelada"),
        className: "bg-red-50 text-red-700 border-red-200",
      },
    };

  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);

  const proximasRotaciones = [...(rotaciones ?? [])]
    .filter((rotacion) => {
      const fechaFin = new Date(`${rotacion.fecha_fin.slice(0, 10)}T00:00:00`);

      return (
        [EstadoRotacion.PROGRAMADA, EstadoRotacion.EN_CURSO].includes(
          rotacion.estado,
        ) && fechaFin >= hoy
      );
    })
    .sort((a, b) => a.fecha_inicio.localeCompare(b.fecha_inicio))
    .slice(0, 3);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between gap-2">
          <div>
            <CardTitle className="text-base">{t("title")}</CardTitle>
            <CardDescription>{t("description")}</CardDescription>
          </div>

          <Badge variant="secondary">{proximasRotaciones.length}</Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {proximasRotaciones.length > 0 ? (
          proximasRotaciones.map((rotacion) => {
            const estado = estadosRotacion[rotacion.estado] ?? {
              label: rotacion.estado,
              className: "bg-muted text-muted-foreground",
            };

            return (
              <div
                key={rotacion.id}
                className="space-y-3 border-b pb-4 last:border-0 last:pb-0"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-2">
                    <div className="rounded-lg bg-teal-50 p-2 text-teal-700">
                      <Fence className="h-4 w-4" />
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold">
                        {rotacion.potrero?.nombre ?? t("potreroSinNombre")}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {t("animales", { count: rotacion.cantidad_animales })}
                      </p>
                    </div>
                  </div>

                  <Badge className={estado.className}>{estado.label}</Badge>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="flex items-center gap-2">
                    <CalendarDays className="h-4 w-4 shrink-0 text-muted-foreground" />
                    <div>
                      <p className="text-xs text-muted-foreground">
                        {t("inicio")}
                      </p>
                      <p className="text-xs font-medium">
                        {formatoFecha(rotacion.fecha_inicio)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <CalendarDays className="h-4 w-4 shrink-0 text-muted-foreground" />
                    <div>
                      <p className="text-xs text-muted-foreground">
                        {t("finalizacion")}
                      </p>
                      <p className="text-xs font-medium">
                        {formatoFecha(rotacion.fecha_fin)}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {t("diasDescanso", { count: rotacion.dias_descanso })}
                  </span>

                  <span className="flex items-center gap-1">
                    <PawPrint className="h-3.5 w-3.5" />
                    {t("animales", { count: rotacion.cantidad_animales })}
                  </span>
                </div>
              </div>
            );
          })
        ) : (
          <div className="py-8 text-center">
            <CalendarDays className="mx-auto mb-2 h-8 w-8 text-muted-foreground" />
            <p className="text-sm font-medium">{t("emptyTitle")}</p>
            <p className="text-xs text-muted-foreground">
              {t("emptyDescription")}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ProximasRotacionesPotrerosCard;
