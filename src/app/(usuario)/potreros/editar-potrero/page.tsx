"use client";

import SkeletonCard from "@/components/generics/SkeletonCard";
import FormPotreros from "@/components/potreros/FormPotreros";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useFincasPropietarios } from "@/hooks/fincas/useFincasPropietarios";
import useGetPotrerosById from "@/hooks/potreros/useGetPotrerosById";
import { useAuthStore } from "@/providers/store/useAuthStore";
import { useRouter, useSearchParams } from "next/navigation";

const EditarPotreroPage = () => {
  const { cliente } = useAuthStore();
  const propietarioId = cliente?.id ?? "";

  const searchParams = useSearchParams();
  const potreroId = searchParams.get("id") ?? "";

  const router = useRouter();

  const { data: fincas } = useFincasPropietarios(propietarioId);
  const { data: potrero, isLoading, isError } = useGetPotrerosById(potreroId);

  if (!potreroId) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p className="text-sm text-destructive">
          No se proporcionó el identificador del potrero.
        </p>
      </div>
    );
  }

  if (isLoading) {
    return <SkeletonCard />;
  }

  if (isError || !potrero) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p className="text-sm text-destructive">
          No se pudo encontrar el potrero solicitado.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 py-4">
        <div className="mb-6 flex items-center gap-3">
          <h1 className="text-2xl font-bold">Editar Potrero</h1>
        </div>

        <Card className="border-t-4 border-t-primary shadow-lg">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg">Editando Potrero</CardTitle>
            <p className="text-sm text-muted-foreground">
              Completa los datos para editar el potrero.
            </p>
          </CardHeader>

          <CardContent>
            <FormPotreros
              fincas={fincas?.data.fincas}
              onSuccess={() => router.back()}
              onClose={() => router.back()}
              potrero={potrero}
              isEdit={true}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default EditarPotreroPage;
