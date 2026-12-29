"use client";
import FormPotrerosAsignacion from "@/components/asignaciones-potreros/FormPotrerosAsignacion";
import SkeletonCard from "@/components/generics/SkeletonCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import useGetAsignacionPotreroById from "@/hooks/asignacion-potreros/useGetAsignacionPotreroById";
import { useAuthStore } from "@/providers/store/useAuthStore";
import { useRouter, useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";

const EditarAsignacionPage = () => {
  const t = useTranslations("editarAsignacionPage");
  const { cliente } = useAuthStore();
  const propietarioId = cliente?.id ?? "";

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
        <p className="text-sm text-destructive">{t("missingId")}</p>
      </div>
    );
  }

  if (isLoading) {
    return <SkeletonCard />;
  }

  if (isError || !asingacion) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p className="text-sm text-destructive">{t("notFound")}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 py-4">
        <div className="mb-6 flex items-center gap-3">
          <h1 className="text-2xl font-bold">{t("title")}</h1>
        </div>

        <Card className="border-t-4 border-t-primary shadow-lg">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg">{t("cardTitle")}</CardTitle>
            <p className="text-sm text-muted-foreground">
              {t("cardDescription")}
            </p>
          </CardHeader>

          <CardContent>
            <FormPotrerosAsignacion
              propietarioId={propietarioId}
              asignacion={asingacion}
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
