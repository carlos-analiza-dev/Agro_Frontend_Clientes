import { Animal } from "@/api/animales/interfaces/response-animales.interface";
import { Potrero } from "@/api/potreros/interfaces/obtener-potreros.interface";

export interface ResponseAsignacionPotrerosInterface {
  data: PotreroAsignacion[];
  meta: Meta;
}

export interface PotreroAsignacion {
  id: string;
  potreroId: string;
  animalId: string;
  fecha_entrada: string;
  fecha_salida: null | string;
  activo: boolean;
  observaciones: string;
  createdAt: Date;
  potrero: Potrero;
  animal: Animal;
}

export interface Meta {
  total: number;
  offset: number;
  limit: number;
  totalPages: number;
}
