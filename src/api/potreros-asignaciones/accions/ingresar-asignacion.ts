import { veterinariaAPI } from "@/helpers/api/veterinariaAPI";
import { CreatePotrerosAsignacionInterface } from "../interface/create-potreros-asignacion.interface";

export const ingresarAsignacionPotrero = async (
  data: CreatePotrerosAsignacionInterface,
) => {
  const url = `${process.env.NEXT_PUBLIC_API_URL}/potreros-asignacion`;

  const response = await veterinariaAPI.post(url, data);
  return response;
};
