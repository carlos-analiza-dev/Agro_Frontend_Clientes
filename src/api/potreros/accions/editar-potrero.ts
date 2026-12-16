import { veterinariaAPI } from "@/helpers/api/veterinariaAPI";
import { CreatePotreroInterface } from "../interfaces/crete-potrero.interface";

export const editarPotrero = async (
  id: string,
  data: Partial<CreatePotreroInterface>,
) => {
  const url = `${process.env.NEXT_PUBLIC_API_URL}/potreros/${id}`;

  const response = await veterinariaAPI.patch(url, data);
  return response;
};
