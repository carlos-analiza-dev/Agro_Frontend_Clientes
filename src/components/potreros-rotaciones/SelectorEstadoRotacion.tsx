import { Rotacione } from "@/api/potreros-rotaciones/interfaces/response-potreros-rotaciones.interface";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { EstadoRotacion } from "@/interfaces/enums/rotaciones-potreros/estados-rotacion-potreros.enum";

interface Props {
  rotacion: Rotacione;
  onChangeEstado: (
    rotacion: Rotacione,
    estado: EstadoRotacion,
  ) => void | Promise<void>;
}

export const SelectorEstadoRotacion = ({ rotacion, onChangeEstado }: Props) => {
  return (
    <Select
      value={rotacion.estado}
      onValueChange={(estado) =>
        onChangeEstado(rotacion, estado as EstadoRotacion)
      }
    >
      <SelectTrigger className="h-8 w-[145px] text-xs">
        <SelectValue placeholder="Cambiar estado" />
      </SelectTrigger>

      <SelectContent>
        <SelectItem value={EstadoRotacion.PROGRAMADA}>Programada</SelectItem>

        <SelectItem value={EstadoRotacion.EN_CURSO}>En curso</SelectItem>

        <SelectItem value={EstadoRotacion.COMPLETADA}>Completada</SelectItem>

        <SelectItem value={EstadoRotacion.CANCELADA}>Cancelada</SelectItem>
      </SelectContent>
    </Select>
  );
};
