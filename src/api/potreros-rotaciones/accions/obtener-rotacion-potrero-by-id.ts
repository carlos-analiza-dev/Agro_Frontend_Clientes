import { veterinariaAPI } from "@/helpers/api/veterinariaAPI";
import { Rotacione } from "../interfaces/response-potreros-rotaciones.interface";

export const obtenerRotacionPotreroById = async (id: string) => {
  try {
    const url = `${process.env.NEXT_PUBLIC_API_URL}/potreros-rotaciones/${id}`;

    const response = await veterinariaAPI.get<Rotacione>(url);

    return response.data;
  } catch (error) {
    throw error;
  }
};
