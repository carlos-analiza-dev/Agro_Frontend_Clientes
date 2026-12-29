"use client";
import SkeletonCard from "@/components/generics/SkeletonCard";
import FormPotrerosRotacion from "@/components/potreros-rotaciones/FormPotrerosRotacion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import useGetRotacionPotreroById from "@/hooks/potreros-rotaciones/useGetRotacionPotrero";
import { useRouter, useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";

const EditarAsignacionPage = () => {
  const t = useTranslations("editarRotacionPage");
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
        <p className="text-sm text-destructive">{t("missingId")}</p>
      </div>
    );
  }

  if (isLoading) {
    return <SkeletonCard />;
  }

  if (isError || !rotacion) {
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
