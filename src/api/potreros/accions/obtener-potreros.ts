import { veterinariaAPI } from "@/helpers/api/veterinariaAPI";
import { ResponsePotrerosInterface } from "../interfaces/obtener-potreros.interface";
import { PaginationInterface } from "@/interfaces/filtros/paginacion/paginacion.interface";

export const obtenerPotreros = async (filters?: PaginationInterface) => {
  try {
    const url = `${process.env.NEXT_PUBLIC_API_URL}/potreros`;

    const response = await veterinariaAPI.get<ResponsePotrerosInterface>(url, {
      params: filters,
    });

    return response.data;
  } catch (error) {
    throw error;
  }
};
