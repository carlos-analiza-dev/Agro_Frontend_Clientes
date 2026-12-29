import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";

import { ResponseEstadisticasEstadosPotreros } from "@/api/potreros/interfaces/response-estados-potreros.interface";
import { EstadoPotrero } from "@/interfaces/enums/potreros/estado-potrero.enum";
import { Progress } from "../ui/progress";
import { useTranslations } from "next-intl";

interface Props {
  estados: ResponseEstadisticasEstadosPotreros | undefined;
}

const coloresEstados: Record<EstadoPotrero, string> = {
  [EstadoPotrero.OCUPADO]: "bg-teal-600",
  [EstadoPotrero.DESCANSO]: "bg-amber-500",
  [EstadoPotrero.DISPONIBLE]: "bg-slate-500",
  [EstadoPotrero.MANTENIMIENTO]: "bg-rose-500",
};

const PotrerosStatusCard = ({ estados }: Props) => {
  const t = useTranslations("potrerosStatusCard");

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">{t("title")}</CardTitle>
        <CardDescription>{t("description")}</CardDescription>
      </CardHeader>

      <CardContent className="space-y-5">
        {estados?.estados.map((item) => (
          <div key={item.estado} className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium">{item.nombre}</span>

              <div className="flex items-center gap-2">
                <span className="font-semibold">{item.cantidad}</span>
                <span className="text-xs text-muted-foreground">
                  ({item.porcentaje}%)
                </span>
              </div>
            </div>

            <Progress
              value={item.porcentaje}
              className="h-2"
              color={coloresEstados[item.estado]}
            />
          </div>
        ))}

        {!estados && (
          <p className="text-sm text-muted-foreground">{t("loading")}</p>
        )}

        {estados?.total === 0 && (
          <p className="text-sm text-muted-foreground">{t("empty")}</p>
        )}
      </CardContent>
    </Card>
  );
};

export default PotrerosStatusCard;
