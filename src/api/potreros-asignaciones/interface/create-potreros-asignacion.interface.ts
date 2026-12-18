export interface CreatePotrerosAsignacionInterface {
  potreroId: string;
  animalesIds: string[];
  fecha_entrada: string;
  fecha_salida?: string;
  observaciones?: string;
  activo?: boolean;
}
