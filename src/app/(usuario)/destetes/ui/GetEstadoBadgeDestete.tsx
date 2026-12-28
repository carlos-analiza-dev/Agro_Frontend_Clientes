import { Badge } from "@/components/ui/badge";
import { EstadoDestete } from "@/interfaces/enums/destetes/destetes.enum";
import { CheckCircle2, Clock3, XCircle } from "lucide-react";

interface Props {
  estado: EstadoDestete;
}

export const GetEstadoBadgeDestete = ({ estado }: Props) => {
  const configuracion = {
    PROGRAMADO: {
      label: "Programado",
      className: "bg-blue-50 text-blue-700 border-blue-200",
      icon: Clock3,
    },
    REALIZADO: {
      label: "Realizado",
      className: "bg-green-50 text-green-700 border-green-200",
      icon: CheckCircle2,
    },
    CANCELADO: {
      label: "Cancelado",
      className: "bg-red-50 text-red-700 border-red-200",
      icon: XCircle,
    },
  };

  const config =
    configuracion[estado as keyof typeof configuracion] ??
    configuracion.PROGRAMADO;

  const Icon = config.icon;

  return (
    <Badge
      variant="outline"
      className={`${config.className} gap-1 font-medium`}
    >
      <Icon className="h-3.5 w-3.5" />
      {config.label}
    </Badge>
  );
};
