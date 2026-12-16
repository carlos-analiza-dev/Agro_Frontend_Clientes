import { obtenerPotrerosByFinca } from "@/api/potreros/accions/obtener-potreros-finca";
import { useQuery } from "@tanstack/react-query";

const useGetPotrerosByFinca = (fincaId?: string) => {
  return useQuery({
    queryKey: ["potreros-finca", fincaId],
    queryFn: () => obtenerPotrerosByFinca(fincaId!),
    enabled: Boolean(fincaId?.trim()),
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
};
export default useGetPotrerosByFinca;
