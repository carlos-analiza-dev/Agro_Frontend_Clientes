"use client";
import FormPotrerosRotacion from "@/components/potreros-rotaciones/FormPotrerosRotacion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useRouter } from "next/navigation";

const IngresarRotacionPage = () => {
  const router = useRouter();
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center gap-3 mb-6">
          <h1 className="text-2xl font-bold">Ingresar Rotacion</h1>
        </div>

        <Card className="shadow-lg border-t-4 border-t-primary">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg">Ingresar Nueva Rotacion</CardTitle>
            <p className="text-sm text-muted-foreground">
              Completa los datos para ingresar la nueva rotacion
            </p>
          </CardHeader>
          <CardContent>
            <FormPotrerosRotacion
              onClose={() => router.back()}
              onSuccess={() => router.back()}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default IngresarRotacionPage;
