import { obtenerEstadisticasEstadosPotreros } from "@/api/potreros/accions/obtener-estadisticas-estados";
import { useQuery } from "@tanstack/react-query";

const useGetEstadoPotrerosEstadisticas = () => {
  return useQuery({
    queryKey: ["estadisticas-potreros"],
    queryFn: obtenerEstadisticasEstadosPotreros,
    retry: 1,
  });
};

export default useGetEstadoPotrerosEstadisticas;
