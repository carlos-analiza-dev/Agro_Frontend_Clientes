import { veterinariaAPI } from "@/helpers/api/veterinariaAPI";
import { PaginationInterface } from "@/interfaces/filtros/paginacion/paginacion.interface";
import { ResponsePotrerosRotacionesInterface } from "../interfaces/response-potreros-rotaciones.interface";

export const obtenerRotacionesPotreros = async (
  filters?: PaginationInterface,
) => {
  try {
    const url = `${process.env.NEXT_PUBLIC_API_URL}/potreros-rotaciones`;

    const response =
      await veterinariaAPI.get<ResponsePotrerosRotacionesInterface>(url, {
        params: filters,
      });

    return response.data;
  } catch (error) {
    throw error;
  }
};
