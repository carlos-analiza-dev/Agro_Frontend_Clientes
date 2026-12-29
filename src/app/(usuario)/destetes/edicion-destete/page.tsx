"use client";
import SkeletonCard from "@/components/generics/SkeletonCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import useGetDesteteById from "@/hooks/destetes/useGetDesteteById";
import { useRouter, useSearchParams } from "next/navigation";
import FormAddDestete from "../ui/FormAddDestete";
import { useTranslations } from "next-intl";

const DesteteEditPage = () => {
  const t = useTranslations("desteteEditPage");
  const router = useRouter();
  const searchParams = useSearchParams();
  const desteteId = searchParams.get("id") ?? "";
  const { data: destete, isLoading, isError } = useGetDesteteById(desteteId);

  if (!desteteId) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p className="text-sm text-destructive">{t("missingId")}</p>
      </div>
    );
  }

  if (isLoading) {
    return <SkeletonCard />;
  }

  if (isError || !destete) {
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
            <FormAddDestete
              destete={destete}
              isEdit={true}
              onClose={() => router.back()}
              onSuccess={() => router.back()}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DesteteEditPage;
