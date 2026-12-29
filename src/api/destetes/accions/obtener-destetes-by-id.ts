import { veterinariaAPI } from "@/helpers/api/veterinariaAPI";
import { Destete } from "../interfaces/obtener-destetes.interface";

export const obtenerDesteteById = async (id: string) => {
  const url = `${process.env.NEXT_PUBLIC_API_URL}/destete-animal/${id}`;
  const respose = await veterinariaAPI.get<Destete>(url);
  return respose.data;
};
