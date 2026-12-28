import { veterinariaAPI } from "@/helpers/api/veterinariaAPI";
import { PaginationInterface } from "@/interfaces/filtros/paginacion/paginacion.interface";
import { ResponseDestetesInterface } from "../interfaces/obtener-destetes.interface";

export const obtenerDestetes = async (filters?: PaginationInterface) => {
  const url = `${process.env.NEXT_PUBLIC_API_URL}/destete-animal`;
  const respose = await veterinariaAPI.get<ResponseDestetesInterface>(url, {
    params: filters,
  });
  return respose.data;
};
