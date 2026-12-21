import { veterinariaAPI } from "@/helpers/api/veterinariaAPI";
import { CreatePotrerosRotacioneInterface } from "../interfaces/create-rotacion-potrero.interface";

export const editarRotacion = async (
  id: string,
  data: Partial<CreatePotrerosRotacioneInterface>,
) => {
  const url = `${process.env.NEXT_PUBLIC_API_URL}/potreros-rotaciones/${id}`;

  const response = await veterinariaAPI.patch(url, data);
  return response;
};
