"use client";

import { Potrero } from "@/api/potreros/interfaces/obtener-potreros.interface";
import { EstadoPotrero } from "@/interfaces/enums/potreros/estado-potrero.enum";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";

interface Props {
  potrero: Potrero;
  onChangeEstado: (potrero: Potrero, estado: EstadoPotrero) => void;
}

const SelectorEstadoPotrero = ({ potrero, onChangeEstado }: Props) => {
  return (
    <Select
      value={potrero.estado}
      onValueChange={(estado) =>
        onChangeEstado(potrero, estado as EstadoPotrero)
      }
    >
      <SelectTrigger className="h-9 w-full text-xs">
        <SelectValue placeholder="Cambiar estado" />
      </SelectTrigger>

      <SelectContent>
        <SelectItem value={EstadoPotrero.DISPONIBLE}>Disponible</SelectItem>

        <SelectItem value={EstadoPotrero.OCUPADO}>Ocupado</SelectItem>

        <SelectItem value={EstadoPotrero.DESCANSO}>En descanso</SelectItem>

        <SelectItem value={EstadoPotrero.MANTENIMIENTO}>
          Mantenimiento
        </SelectItem>
      </SelectContent>
    </Select>
  );
};

export default SelectorEstadoPotrero;
