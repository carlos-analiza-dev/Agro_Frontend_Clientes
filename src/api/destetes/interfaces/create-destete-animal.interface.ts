import {
  EstadoDestete,
  TipoDestete,
} from "@/interfaces/enums/destetes/destetes.enum";

export interface CreateDesteteAnimalInterface {
  animalId: string;
  fecha_destete_programada: string;
  fecha_destete?: string;
  peso_destete?: number;
  tipo_destete?: TipoDestete;
  estado?: EstadoDestete;
  observaciones?: string;
  responsable?: string;
}
