import { EstadoPotrero } from "@/interfaces/enums/potreros/estado-potrero.enum";

export interface GeometriaPotreroInterface {
  type: "Polygon";
  coordinates: number[][][];
}

export interface MarcadorPotreroInterface {
  nombre: string;
  latitud: number;
  longitud: number;
  tipo?: string;
}

export interface CreatePotreroInterface {
  nombre: string;
  descripcion?: string;

  fincaId: string;

  area_hectareas: number;
  tipo_pastura?: string;
  capacidad_carga?: number;
  unidad_capacidad?: string;

  dias_descanso_recomendado?: number;

  estado?: EstadoPotrero;

  geometria?: GeometriaPotreroInterface;

  marcadores?: MarcadorPotreroInterface[];

  observaciones?: string;

  activo?: boolean;
}
