import { Animal } from "@/api/animales/interfaces/response-animales.interface";
import {
  EstadoDestete,
  TipoDestete,
} from "@/interfaces/enums/destetes/destetes.enum";

export interface ResponseDestetesInterface {
  data: Destete[];
  meta: Meta;
}

export interface Destete {
  id: string;
  animalId: string;
  fecha_destete_programada: string;
  fecha_destete: null;
  peso_destete: null;
  tipo_destete: TipoDestete;
  estado: EstadoDestete;
  observaciones: string;
  responsable: string;
  fecha_registro: string;
  ultima_actualizacion: string;
  creadoPorId: string;
  propietarioId: string;
  animal: Animal;
}

export interface Meta {
  total: number;
  offset: number;
  limit: number;
  totalPages: number;
}
