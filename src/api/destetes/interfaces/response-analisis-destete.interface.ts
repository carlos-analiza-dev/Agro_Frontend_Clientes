export interface ResponseAnalisisDestete {
  resumen: Resumen;
  distribucion: Distribucion;
  tendenciaMensual: TendenciaMensual[];
}

export interface Distribucion {
  porTipo: PorTipo[];
  porEstado: PorEstado[];
}

export interface PorEstado {
  estado: string;
  cantidad: number;
}

export interface PorTipo {
  tipo: string;
  cantidad: number;
}

export interface Resumen {
  total: number;
  programados: number;
  realizados: number;
  cancelados: number;
  vencidos: number;
  pesoPromedio: number;
  porcentajeCumplimiento: number;
}

export interface TendenciaMensual {
  mes: string;
  total: number;
  realizados: number;
  programados: number;
}
