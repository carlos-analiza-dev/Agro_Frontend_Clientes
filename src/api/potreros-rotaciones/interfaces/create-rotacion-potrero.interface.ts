import { EstadoRotacion } from "@/interfaces/enums/rotaciones-potreros/estados-rotacion-potreros.enum";

export interface CreatePotrerosRotacioneInterface {
  potreroId: string;
  fecha_inicio: string;
  fecha_fin: string;
  dias_descanso?: number;
  cantidad_animales?: number;
  estado?: EstadoRotacion;
  observaciones?: string;
}
