import { obtenerPotreros } from "@/api/potreros/accions/obtener-potreros";
import { PaginationInterface } from "@/interfaces/filtros/paginacion/paginacion.interface";
import { useQuery } from "@tanstack/react-query";

const useGetPotreros = (filters?: PaginationInterface) => {
  return useQuery({
    queryKey: ["potreros", filters],
    queryFn: () => obtenerPotreros(filters),
    retry: 1,
    staleTime: 1000 * 60 * 5,
  });
};

export default useGetPotreros;
