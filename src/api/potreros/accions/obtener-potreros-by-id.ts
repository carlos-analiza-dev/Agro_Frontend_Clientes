import { veterinariaAPI } from "@/helpers/api/veterinariaAPI";
import { Potrero } from "../interfaces/obtener-potreros.interface";

export const obtenerPotreroById = async (id: string) => {
  try {
    const url = `${process.env.NEXT_PUBLIC_API_URL}/potreros/${id}`;

    const response = await veterinariaAPI.get<Potrero>(url);

    return response.data;
  } catch (error) {
    throw error;
  }
};
