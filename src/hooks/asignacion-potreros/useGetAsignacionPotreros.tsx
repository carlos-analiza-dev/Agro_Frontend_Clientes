import { obtenerAsignacionPotreros } from "@/api/potreros-asignaciones/accions/obtener-asignaciones-potrero";
import { PaginationInterface } from "@/interfaces/filtros/paginacion/paginacion.interface";
import { useQuery } from "@tanstack/react-query";

const useGetAsignacionPotreros = (filters?: PaginationInterface) => {
  return useQuery({
    queryKey: ["asignacion-potreros", filters],
    queryFn: () => obtenerAsignacionPotreros(filters),
    retry: 1,
    staleTime: 1000 * 60 * 5,
  });
};

export default useGetAsignacionPotreros;
