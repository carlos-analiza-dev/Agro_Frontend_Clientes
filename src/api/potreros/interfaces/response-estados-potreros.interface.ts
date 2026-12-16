import { EstadoPotrero } from "@/interfaces/enums/potreros/estado-potrero.enum";

export interface ResponseEstadisticasEstadosPotreros {
  total: number;
  estados: Estado[];
}

export interface Estado {
  estado: EstadoPotrero;
  nombre: string;
  cantidad: number;
  porcentaje: number;
}
