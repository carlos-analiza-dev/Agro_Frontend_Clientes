import { veterinariaAPI } from "@/helpers/api/veterinariaAPI";
import { PaginationInterface } from "@/interfaces/filtros/paginacion/paginacion.interface";
import { ResponseAnalisisDestete } from "../interfaces/response-analisis-destete.interface";
import { ResponsePesosPromedioInterface } from "../interfaces/response-pesos-promedio.interface";

export const obtenerAnalisisDestetes = async (
  filters?: PaginationInterface,
) => {
  const url = `${process.env.NEXT_PUBLIC_API_URL}/destete-animal/analisis`;
  const respose = await veterinariaAPI.get<ResponseAnalisisDestete>(url, {
    params: filters,
  });
  return respose.data;
};

export const obtenerPesosPromedioDestetes = async () => {
  const url = `${process.env.NEXT_PUBLIC_API_URL}/destete-animal/analisis-peso-promedio`;
  const respose =
    await veterinariaAPI.get<ResponsePesosPromedioInterface[]>(url);
  return respose.data;
};
