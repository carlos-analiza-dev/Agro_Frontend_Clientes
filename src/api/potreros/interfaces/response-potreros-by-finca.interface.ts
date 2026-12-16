import { Potrero } from "./obtener-potreros.interface";

export interface ResponsePotrerosByFinca {
  total: number;
  data: Potrero[];
}
