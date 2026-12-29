"use client";
import FormPotrerosAsignacion from "@/components/asignaciones-potreros/FormPotrerosAsignacion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuthStore } from "@/providers/store/useAuthStore";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";

const IngresarAsignacionPage = () => {
  const t = useTranslations("ingresarAsignacionPage");
  const { cliente } = useAuthStore();
  const propietarioId = cliente?.id ?? "";
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center gap-3 mb-6">
          <h1 className="text-2xl font-bold">{t("title")}</h1>
        </div>

        <Card className="shadow-lg border-t-4 border-t-primary">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg">{t("cardTitle")}</CardTitle>
            <p className="text-sm text-muted-foreground">
              {t("cardDescription")}
            </p>
          </CardHeader>
          <CardContent>
            <FormPotrerosAsignacion
              onClose={() => router.back()}
              onSuccess={() => router.back()}
              propietarioId={propietarioId}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default IngresarAsignacionPage;
