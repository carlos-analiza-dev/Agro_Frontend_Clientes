import { veterinariaAPI } from "@/helpers/api/veterinariaAPI";
import { CreatePotrerosRotacioneInterface } from "../interfaces/create-rotacion-potrero.interface";

export const ingresarRotacion = async (
  data: CreatePotrerosRotacioneInterface,
) => {
  const url = `${process.env.NEXT_PUBLIC_API_URL}/potreros-rotaciones`;

  const response = await veterinariaAPI.post(url, data);
  return response;
};
