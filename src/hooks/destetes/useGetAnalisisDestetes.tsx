import { obtenerAnalisisDestetes } from "@/api/destetes/accions/obtener-analisis-destetes";
import { PaginationInterface } from "@/interfaces/filtros/paginacion/paginacion.interface";
import { useQuery } from "@tanstack/react-query";

const useGetAnalisisDestetes = (filters: PaginationInterface = {}) => {
  return useQuery({
    queryKey: ["analisis-destete", filters],
    queryFn: () => obtenerAnalisisDestetes(filters),
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
};

export default useGetAnalisisDestetes;
