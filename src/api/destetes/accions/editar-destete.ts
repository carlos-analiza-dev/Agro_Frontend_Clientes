import { veterinariaAPI } from "@/helpers/api/veterinariaAPI";
import { CreateDesteteAnimalInterface } from "../interfaces/create-destete-animal.interface";

export const editarDesteteAnimal = async (
  id: string,
  data: Partial<CreateDesteteAnimalInterface>,
) => {
  const url = `${process.env.NEXT_PUBLIC_API_URL}/destete-animal/${id}`;
  const response = await veterinariaAPI.patch(url, data);

  return response.data;
};
