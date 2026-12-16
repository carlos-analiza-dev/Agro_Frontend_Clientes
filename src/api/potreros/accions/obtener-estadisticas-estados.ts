import { veterinariaAPI } from "@/helpers/api/veterinariaAPI";
import { ResponseEstadisticasEstadosPotreros } from "../interfaces/response-estados-potreros.interface";

export const obtenerEstadisticasEstadosPotreros = async () => {
  const url = `${process.env.NEXT_PUBLIC_API_URL}/potreros/estadisticas/estados`;
  const response =
    await veterinariaAPI.get<ResponseEstadisticasEstadosPotreros>(url);

  return response.data;
};
