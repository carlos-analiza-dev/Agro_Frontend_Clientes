import { obtenerRotacionesPotreros } from "@/api/potreros-rotaciones/accions/obtener-rotaciones-potrero";
import { PaginationInterface } from "@/interfaces/filtros/paginacion/paginacion.interface";
import { useQuery } from "@tanstack/react-query";

const useGetPotrerosRotaciones = (filters?: PaginationInterface) => {
  return useQuery({
    queryKey: ["potreros-rotaciones", filters],
    queryFn: () => obtenerRotacionesPotreros(filters),
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
};

export default useGetPotrerosRotaciones;
