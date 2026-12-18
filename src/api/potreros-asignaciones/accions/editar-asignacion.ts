import { veterinariaAPI } from "@/helpers/api/veterinariaAPI";
import { UpdatePotrerosAsignacionInterface } from "../interface/update-potreros-asignacion.interface";

export const editarAsignacionPotrero = async (
  id: string,
  data: UpdatePotrerosAsignacionInterface,
) => {
  const url = `${process.env.NEXT_PUBLIC_API_URL}/potreros-asignacion/${id}`;

  const response = await veterinariaAPI.patch(url, data);
  return response;
};
