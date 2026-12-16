import { veterinariaAPI } from "@/helpers/api/veterinariaAPI";
import { CreatePotreroInterface } from "../interfaces/crete-potrero.interface";

export const ingresarPotrero = async (data: CreatePotreroInterface) => {
  const url = `${process.env.NEXT_PUBLIC_API_URL}/potreros`;

  const response = await veterinariaAPI.post(url, data);
  return response;
};
