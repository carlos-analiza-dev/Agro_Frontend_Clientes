import { veterinariaAPI } from "@/helpers/api/veterinariaAPI";
import { ResponsePotrerosByFinca } from "../interfaces/response-potreros-by-finca.interface";

export const obtenerPotrerosByFinca = async (id: string) => {
  try {
    const url = `${process.env.NEXT_PUBLIC_API_URL}/potreros/finca/${id}`;

    const response = await veterinariaAPI.get<ResponsePotrerosByFinca>(url);

    return response.data;
  } catch (error) {
    throw error;
  }
};
