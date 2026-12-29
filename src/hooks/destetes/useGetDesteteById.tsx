import { obtenerDesteteById } from "@/api/destetes/accions/obtener-destetes-by-id";
import { useQuery } from "@tanstack/react-query";

const useGetDesteteById = (id: string) => {
  return useQuery({
    queryKey: ["destete-id", id],
    queryFn: () => obtenerDesteteById(id),
    enabled: !!id,
    retry: 1,
  });
};

export default useGetDesteteById;
