import { obtenerDestetes } from "@/api/destetes/accions/obtener-destetes";
import { PaginationInterface } from "@/interfaces/filtros/paginacion/paginacion.interface";
import { useQuery } from "@tanstack/react-query";

const useGetDestetes = (filters?: PaginationInterface) => {
  return useQuery({
    queryKey: ["destetes", filters],
    queryFn: () => obtenerDestetes(filters),
    retry: 1,
  });
};

export default useGetDestetes;
