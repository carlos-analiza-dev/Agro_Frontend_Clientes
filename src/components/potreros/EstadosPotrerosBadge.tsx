import React from "react";
import { Badge } from "../ui/badge";
import { EstadoPotrero } from "@/interfaces/enums/potreros/estado-potrero.enum";

const EstadosPotrerosBadge = (estado: EstadoPotrero) => {
  const variantes: Record<EstadoPotrero, string> = {
    [EstadoPotrero.DISPONIBLE]: "bg-slate-100 text-slate-700 border-slate-200",

    [EstadoPotrero.OCUPADO]: "bg-teal-50 text-teal-700 border-teal-200",

    [EstadoPotrero.DESCANSO]: "bg-amber-50 text-amber-700 border-amber-200",

    [EstadoPotrero.MANTENIMIENTO]: "bg-rose-50 text-rose-700 border-rose-200",
  };

  const nombres: Record<EstadoPotrero, string> = {
    [EstadoPotrero.DISPONIBLE]: "Disponible",
    [EstadoPotrero.OCUPADO]: "En ocupación",
    [EstadoPotrero.DESCANSO]: "En descanso",
    [EstadoPotrero.MANTENIMIENTO]: "En mantenimiento",
  };

  return (
    <Badge variant="outline" className={variantes[estado]}>
      {nombres[estado]}
    </Badge>
  );
};

export default EstadosPotrerosBadge;
