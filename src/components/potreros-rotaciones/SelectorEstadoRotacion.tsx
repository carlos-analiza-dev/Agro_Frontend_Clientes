import { Rotacione } from "@/api/potreros-rotaciones/interfaces/response-potreros-rotaciones.interface";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { EstadoRotacion } from "@/interfaces/enums/rotaciones-potreros/estados-rotacion-potreros.enum";
import { useTranslations } from "next-intl";

interface Props {
  rotacion: Rotacione;
  onChangeEstado: (
    rotacion: Rotacione,
    estado: EstadoRotacion,
  ) => void | Promise<void>;
}

export const SelectorEstadoRotacion = ({ rotacion, onChangeEstado }: Props) => {
  const t = useTranslations("selectorEstadoRotacion");

  return (
    <Select
      value={rotacion.estado}
      onValueChange={(estado) =>
        onChangeEstado(rotacion, estado as EstadoRotacion)
      }
    >
      <SelectTrigger className="h-8 w-[145px] text-xs">
        <SelectValue placeholder={t("placeholder")} />
      </SelectTrigger>

      <SelectContent>
        <SelectItem value={EstadoRotacion.PROGRAMADA}>
          {t("estados.programada")}
        </SelectItem>

        <SelectItem value={EstadoRotacion.EN_CURSO}>
          {t("estados.enCurso")}
        </SelectItem>

        <SelectItem value={EstadoRotacion.COMPLETADA}>
          {t("estados.completada")}
        </SelectItem>

        <SelectItem value={EstadoRotacion.CANCELADA}>
          {t("estados.cancelada")}
        </SelectItem>
      </SelectContent>
    </Select>
  );
};
