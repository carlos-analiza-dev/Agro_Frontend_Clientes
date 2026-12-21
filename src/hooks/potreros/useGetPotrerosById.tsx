import { obtenerPotreroById } from "@/api/potreros/accions/obtener-potreros-by-id";
import { useQuery } from "@tanstack/react-query";

const useGetPotrerosById = (id: string) => {
  return useQuery({
    queryKey: ["potrero-id", id],
    queryFn: () => obtenerPotreroById(id),
    retry: 1,
    enabled: !!id,
  });
};

export default useGetPotrerosById;
