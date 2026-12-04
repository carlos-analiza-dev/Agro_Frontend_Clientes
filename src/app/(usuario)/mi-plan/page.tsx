"use client";

import { useTranslations, useLocale } from "next-intl";
import useGetPaqueteByCliente from "@/hooks/paquetes/useGetPaqueteByCliente";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Crown,
  Calendar,
  AlertCircle,
  TrendingUp,
  Building2,
  PawPrint,
  Users,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Gift,
  Sparkles,
} from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import { MiPlanSkeleton } from "./ui/MiPlanSkeleton";
import {
  getBadgeColor,
  getPlanColor,
  getPlanIcon,
} from "@/helpers/funciones/paquetes/get-infos";

const MiPlanPage = () => {
  const t = useTranslations("miPlanPage");
  const locale = useLocale();

  const { data: paquete, isLoading } = useGetPaqueteByCliente();
  const router = useRouter();

  if (isLoading) {
    return <MiPlanSkeleton />;
  }

  if (!paquete) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
        <div className="container mx-auto px-4 py-12">
          <Card className="max-w-2xl mx-auto text-center">
            <CardHeader>
              <div className="w-20 h-20 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                <Crown className="h-10 w-10 text-gray-400" />
              </div>
              <CardTitle className="text-2xl">{t("empty.title")}</CardTitle>
              <CardDescription>{t("empty.description")}</CardDescription>
            </CardHeader>
          </Card>
        </div>
      </div>
    );
  }

  const { fechaInicio, fechaFin, activo, paquete: plan } = paquete;

  const fechaInicioDate = new Date(fechaInicio);
  const fechaFinDate = fechaFin ? new Date(fechaFin) : null;
  const ahora = new Date();

  const diasTotales = fechaFinDate
    ? Math.ceil(
        (fechaFinDate.getTime() - fechaInicioDate.getTime()) /
          (1000 * 60 * 60 * 24),
      )
    : 30;

  const diasTranscurridos = fechaFinDate
    ? Math.min(
        Math.ceil(
          (ahora.getTime() - fechaInicioDate.getTime()) / (1000 * 60 * 60 * 24),
        ),
        diasTotales,
      )
    : Math.min(
        Math.ceil(
          (ahora.getTime() - fechaInicioDate.getTime()) / (1000 * 60 * 60 * 24),
        ),
        diasTotales,
      );

  const diasRestantes = Math.max(diasTotales - diasTranscurridos, 0);
  const progreso = (diasTranscurridos / diasTotales) * 100;

  const estaPorVencer = diasRestantes <= 7 && diasRestantes > 0;
  const estaVencido = fechaFinDate && fechaFinDate < ahora;

  const formatDate = (date: Date) => {
    return date.toLocaleDateString(locale === "es" ? "es-HN" : "en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            {t("header.title")}
          </h1>
          <p className="text-gray-600 mt-2">{t("header.description")}</p>
        </div>

        {estaVencido && (
          <Alert variant="destructive" className="mb-6">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>{t("alerts.expired.title")}</AlertTitle>
            <AlertDescription>
              {t("alerts.expired.description")}
            </AlertDescription>
          </Alert>
        )}

        {estaPorVencer && !estaVencido && (
          <Alert className="mb-6 bg-yellow-50 border-yellow-200">
            <AlertCircle className="h-4 w-4 text-yellow-600" />
            <AlertTitle className="text-yellow-800">
              {t("alerts.expiring.title")}
            </AlertTitle>
            <AlertDescription className="text-yellow-700">
              {t("alerts.expiring.description", {
                days: diasRestantes,
              })}
            </AlertDescription>
          </Alert>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card
              className={`overflow-hidden border-2 ${getPlanColor(plan.tipo)}`}
            >
              <CardHeader className="relative">
                <div className="absolute top-4 right-4">
                  <Badge className={getBadgeColor(plan.tipo)}>
                    {plan.tipo}
                  </Badge>
                </div>
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-full bg-white shadow-md">
                    {getPlanIcon(plan.tipo)}
                  </div>
                  <div>
                    <CardTitle className="text-2xl">{plan.nombre}</CardTitle>
                    <CardDescription>
                      {t("dates.start", {
                        date: formatDate(fechaInicioDate),
                      })}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-6">
                <div className="flex items-center justify-between p-4 bg-white rounded-lg">
                  <div className="flex items-center gap-2">
                    {activo && !estaVencido ? (
                      <CheckCircle2 className="h-5 w-5 text-green-500" />
                    ) : (
                      <XCircle className="h-5 w-5 text-red-500" />
                    )}
                    <span className="font-medium">
                      {activo && !estaVencido
                        ? t("status.active")
                        : t("status.inactive")}
                    </span>
                  </div>

                  {fechaFinDate && (
                    <div className="flex items-center gap-2 text-gray-600">
                      <Calendar className="h-4 w-4" />
                      <span className="text-sm">
                        {t("dates.expires", {
                          date: formatDate(fechaFinDate),
                        })}
                      </span>
                    </div>
                  )}
                </div>

                {!estaVencido && fechaFinDate && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">
                        {t("progress.title")}
                      </span>
                      <span className="font-medium">
                        {t("progress.days", {
                          elapsed: diasTranscurridos,
                          total: diasTotales,
                        })}
                      </span>
                    </div>
                    <Progress value={progreso} className="h-2" />
                    <div className="flex justify-between text-xs text-gray-500">
                      <span>
                        {t("progress.start", {
                          date: formatDate(fechaInicioDate),
                        })}
                      </span>
                      <span>
                        {t("progress.end", {
                          date: formatDate(fechaFinDate),
                        })}
                      </span>
                    </div>
                  </div>
                )}

                <Separator />

                <div>
                  <h3 className="font-semibold text-gray-900 mb-4">
                    {t("features.title")}
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="flex items-center gap-3 p-3 bg-white rounded-lg">
                      <Building2 className="h-5 w-5 text-blue-500" />
                      <div>
                        <p className="text-sm text-gray-600">
                          {t("features.farms")}
                        </p>
                        <p className="font-semibold">
                          {t("features.upTo", {
                            count: plan.maxFincas,
                          })}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 p-3 bg-white rounded-lg">
                      <PawPrint className="h-5 w-5 text-green-500" />
                      <div>
                        <p className="text-sm text-gray-600">
                          {t("features.animals")}
                        </p>
                        <p className="font-semibold">
                          {t("features.upTo", {
                            count: plan.maxAnimales,
                          })}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 p-3 bg-white rounded-lg">
                      <Users className="h-5 w-5 text-purple-500" />
                      <div>
                        <p className="text-sm text-gray-600">
                          {t("features.workers")}
                        </p>
                        <p className="font-semibold">
                          {t("features.upTo", {
                            count: plan.maxTrabajadores,
                          })}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">
                  {t("nextSteps.title")}
                </CardTitle>
                <CardDescription>{t("nextSteps.description")}</CardDescription>
              </CardHeader>

              <CardContent className="space-y-3">
                <button
                  onClick={() => router.push("/fincas")}
                  className="w-full text-left p-3 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <Building2 className="h-4 w-4 text-blue-500" />
                    <span className="text-sm">
                      {t("nextSteps.registerFarm")}
                    </span>
                  </div>
                  <ArrowRight className="h-4 w-4 text-gray-400 group-hover:text-blue-500 transition-colors" />
                </button>

                <Separator />

                <button
                  onClick={() => router.push("/animales")}
                  className="w-full text-left p-3 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <PawPrint className="h-4 w-4 text-green-500" />
                    <span className="text-sm">{t("nextSteps.addAnimals")}</span>
                  </div>
                  <ArrowRight className="h-4 w-4 text-gray-400 group-hover:text-green-500 transition-colors" />
                </button>

                <Separator />
              </CardContent>
            </Card>

            {plan.tipo !== "FREE" && (
              <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-yellow-500" />
                    {t("benefits.title")}
                  </CardTitle>
                </CardHeader>

                <CardContent className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    <span>{t("benefits.prioritySupport")}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    <span>{t("benefits.advancedReports")}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    <span>{t("benefits.integrationApi")}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    <span>{t("benefits.multipleUsers")}</span>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MiPlanPage;
