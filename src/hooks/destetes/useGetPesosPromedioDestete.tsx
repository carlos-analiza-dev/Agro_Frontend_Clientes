import { obtenerPesosPromedioDestetes } from "@/api/destetes/accions/obtener-analisis-destetes";
import { useQuery } from "@tanstack/react-query";

const useGetPesosPromedioDestete = () => {
  return useQuery({
    queryKey: ["destete-peso-promedio"],
    queryFn: obtenerPesosPromedioDestetes,
    retry: 1,
    staleTime: 1000 * 60 * 5,
  });
};

export default useGetPesosPromedioDestete;
