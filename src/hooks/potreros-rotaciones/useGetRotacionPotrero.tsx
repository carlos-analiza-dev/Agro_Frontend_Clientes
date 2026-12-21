import { obtenerRotacionPotreroById } from "@/api/potreros-rotaciones/accions/obtener-rotacion-potrero-by-id";
import { useQuery } from "@tanstack/react-query";

const useGetRotacionPotreroById = (id: string) => {
  return useQuery({
    queryKey: ["rotacion-id", id],
    queryFn: () => obtenerRotacionPotreroById(id),
    retry: 1,
    enabled: !!id,
  });
};

export default useGetRotacionPotreroById;
