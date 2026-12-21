"use client";
import SkeletonCard from "@/components/generics/SkeletonCard";
import FormPotrerosRotacion from "@/components/potreros-rotaciones/FormPotrerosRotacion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import useGetRotacionPotreroById from "@/hooks/potreros-rotaciones/useGetRotacionPotrero";
import { useRouter, useSearchParams } from "next/navigation";

const EditarAsignacionPage = () => {
  const searchParams = useSearchParams();
  const rotacionId = searchParams.get("id") ?? "";
  const {
    data: rotacion,
    isLoading,
    isError,
  } = useGetRotacionPotreroById(rotacionId);
  const router = useRouter();

  if (!rotacionId) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p className="text-sm text-destructive">
          No se proporcionó el identificador de la rotacion.
        </p>
      </div>
    );
  }

  if (isLoading) {
    return <SkeletonCard />;
  }

  if (isError || !rotacion) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p className="text-sm text-destructive">
          No se pudo encontrar la rotacion solicitada.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 py-4">
        <div className="mb-6 flex items-center gap-3">
          <h1 className="text-2xl font-bold">Editar Rotacion</h1>
        </div>

        <Card className="border-t-4 border-t-primary shadow-lg">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg">Editando Rotacion</CardTitle>
            <p className="text-sm text-muted-foreground">
              Completa los datos para editar la rotacion.
            </p>
          </CardHeader>

          <CardContent>
            <FormPotrerosRotacion
              rotacion={rotacion}
              onSuccess={() => router.back()}
              onClose={() => router.back()}
              isEdit={true}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default EditarAsignacionPage;
