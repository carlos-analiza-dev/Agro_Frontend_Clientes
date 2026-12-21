import { obtenerAsignacionPotreroById } from "@/api/potreros-asignaciones/accions/obtener-asignacion-potrero-by-id";
import { useQuery } from "@tanstack/react-query";

const useGetAsignacionPotreroById = (id: string) => {
  return useQuery({
    queryKey: ["asignacion-id", id],
    queryFn: () => obtenerAsignacionPotreroById(id),
    retry: 1,
    enabled: !!id,
  });
};

export default useGetAsignacionPotreroById;
