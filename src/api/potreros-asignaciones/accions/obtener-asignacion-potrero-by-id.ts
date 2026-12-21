import { veterinariaAPI } from "@/helpers/api/veterinariaAPI";
import { PotreroAsignacion } from "../interface/response-asignacion-potreros.interfaces";

export const obtenerAsignacionPotreroById = async (id: string) => {
  try {
    const url = `${process.env.NEXT_PUBLIC_API_URL}/potreros-asignacion/${id}`;

    const response = await veterinariaAPI.get<PotreroAsignacion>(url);

    return response.data;
  } catch (error) {
    throw error;
  }
};
