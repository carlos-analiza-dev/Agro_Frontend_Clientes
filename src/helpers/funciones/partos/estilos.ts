import { EstadoPotrero } from "@/interfaces/enums/potreros/estado-potrero.enum";
import { CheckCircle2, Clock, Fence, LucideIcon, Wrench } from "lucide-react";

export const iconosEstados: Record<EstadoPotrero, LucideIcon> = {
  [EstadoPotrero.OCUPADO]: Fence,
  [EstadoPotrero.DESCANSO]: Clock,
  [EstadoPotrero.DISPONIBLE]: CheckCircle2,
  [EstadoPotrero.MANTENIMIENTO]: Wrench,
};

export const estilosEstados: Record<
  EstadoPotrero,
  { gradientFrom: string; iconColor: string; textColor: string }
> = {
  [EstadoPotrero.OCUPADO]: {
    gradientFrom: "from-teal-50",
    iconColor: "text-teal-700",
    textColor: "text-teal-900",
  },
  [EstadoPotrero.DESCANSO]: {
    gradientFrom: "from-amber-50",
    iconColor: "text-amber-600",
    textColor: "text-amber-900",
  },
  [EstadoPotrero.DISPONIBLE]: {
    gradientFrom: "from-slate-100",
    iconColor: "text-slate-600",
    textColor: "text-slate-900",
  },
  [EstadoPotrero.MANTENIMIENTO]: {
    gradientFrom: "from-rose-50",
    iconColor: "text-rose-600",
    textColor: "text-rose-900",
  },
};
