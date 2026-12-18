import { veterinariaAPI } from "@/helpers/api/veterinariaAPI";
import { PaginationInterface } from "@/interfaces/filtros/paginacion/paginacion.interface";
import { ResponseAsignacionPotrerosInterface } from "../interface/response-asignacion-potreros.interfaces";

export const obtenerAsignacionPotreros = async (
  filters?: PaginationInterface,
) => {
  try {
    const url = `${process.env.NEXT_PUBLIC_API_URL}/potreros-asignacion`;

    const response =
      await veterinariaAPI.get<ResponseAsignacionPotrerosInterface>(url, {
        params: filters,
      });

    return response.data;
  } catch (error) {
    throw error;
  }
};
