import { veterinariaAPI } from "@/helpers/api/veterinariaAPI";
import { CreateDesteteAnimalInterface } from "../interfaces/create-destete-animal.interface";

export const ingresarDesteteAnimal = async (
  data: CreateDesteteAnimalInterface,
) => {
  const url = `${process.env.NEXT_PUBLIC_API_URL}/destete-animal`;
  const response = await veterinariaAPI.post(url, data);

  return response.data;
};
