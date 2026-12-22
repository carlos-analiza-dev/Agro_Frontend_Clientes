"use client";
import FormCambiarPotrero from "@/components/asignaciones-potreros/FormCambiarPotrero";
import SkeletonCard from "@/components/generics/SkeletonCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import useGetAsignacionPotreroById from "@/hooks/asignacion-potreros/useGetAsignacionPotreroById";
import { useRouter, useSearchParams } from "next/navigation";

const CambiarPotrero = () => {
  const searchParams = useSearchParams();
  const asignacionId = searchParams.get("id") ?? "";
  const {
    data: asingacion,
    isLoading,
    isError,
  } = useGetAsignacionPotreroById(asignacionId);
  const router = useRouter();

  if (!asignacionId) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p className="text-sm text-destructive">
          No se proporcionó el identificador de la asignacion.
        </p>
      </div>
    );
  }

  if (isLoading) {
    return <SkeletonCard />;
  }

  if (isError || !asingacion) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p className="text-sm text-destructive">
          No se pudo encontrar la asignacion solicitada.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 py-4">
        <div className="mb-6 flex items-center gap-3">
          <h1 className="text-2xl font-bold">Cambiar Potrero</h1>
        </div>

        <Card className="border-t-4 border-t-primary shadow-lg">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg">Editando Potrero Asignado</CardTitle>
            <p className="text-sm text-muted-foreground">
              Completa los datos para editar la asignacion del potrero.
            </p>
          </CardHeader>

          <CardContent>
            <FormCambiarPotrero
              asignacion={asingacion}
              onSuccess={() => router.back()}
              onClose={() => router.back()}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default CambiarPotrero;
