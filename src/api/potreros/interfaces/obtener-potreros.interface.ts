import { EstadoPotrero } from "@/interfaces/enums/potreros/estado-potrero.enum";
import {
  GeometriaPotreroInterface,
  MarcadorPotreroInterface,
} from "./crete-potrero.interface";

export interface ResponsePotrerosInterface {
  data: Potrero[];
  total: number;
  offset: number;
  limit: number;
  totalPages: number;
}

export interface Potrero {
  id: string;
  nombre: string;
  descripcion: string;
  fincaId: string;
  area_hectareas: number;
  tipo_pastura: string;
  capacidad_carga: number;
  unidad_capacidad: string;
  dias_descanso_recomendado: number;
  estado: EstadoPotrero;
  activo: boolean;
  observaciones: string;
  geometria: GeometriaPotreroInterface;
  marcadores: MarcadorPotreroInterface[];
  finca: Finca;
}

export interface Finca {
  id: string;
  nombre_finca: string;
  abreviatura: string;
  ubicacion: string;
  tamaño_total: number;
  area_ganaderia: number;
  medida_finca: string;
  cantidad_animales: number;
  tipo_explotacion: string[];
  especies_maneja: EspeciesManeja[];
}

export interface EspeciesManeja {
  especie: string;
  cantidad: number;
}
