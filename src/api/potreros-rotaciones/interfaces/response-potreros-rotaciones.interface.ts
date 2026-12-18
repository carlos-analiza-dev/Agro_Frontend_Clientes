import { Potrero } from "@/api/potreros/interfaces/obtener-potreros.interface";
import { EstadoRotacion } from "@/interfaces/enums/rotaciones-potreros/estados-rotacion-potreros.enum";

export interface ResponsePotrerosRotacionesInterface {
  data: Rotacione[];
  meta: Meta;
}

export interface Rotacione {
  id: string;
  potreroId: string;
  fecha_inicio: string;
  fecha_fin: string;
  dias_descanso: number;
  cantidad_animales: number;
  estado: EstadoRotacion;
  observaciones: string;
  createdAt: string;
  potrero: Potrero;
}

export interface Meta {
  total: number;
  offset: number;
  limit: number;
  totalPages: number;
}
