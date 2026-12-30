"use client";

import { useState } from "react";
import {
  Activity,
  Baby,
  CheckCircle2,
  Clock3,
  Scale,
  TrendingUp,
  XCircle,
  RotateCcw,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Legend,
} from "recharts";

import useGetAnalisisDestetes from "@/hooks/destetes/useGetAnalisisDestetes";
import useGetPesosPromedioDestete from "@/hooks/destetes/useGetPesosPromedioDestete";
import { useFincasPropietarios } from "@/hooks/fincas/useFincasPropietarios";
import { useAuthStore } from "@/providers/store/useAuthStore";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Finca } from "@/api/fincas/interfaces/response-fincasByPropietario.interface";
import { useTranslations } from "next-intl";

const COLORES_ESTADO: Record<string, string> = {
  PROGRAMADO: "#F59E0B",
  REALIZADO: "#16A34A",
  CANCELADO: "#EF4444",
};

const COLORES_TIPO: Record<string, string> = {
  GRADUAL: "#0D9488",
  NATURAL: "#3B82F6",
  ARTIFICIAL: "#8B5CF6",
};

const EstadisticasDestete = () => {
  const t = useTranslations("estadisticasDestete");
  const { cliente } = useAuthStore();
  const userId = cliente?.id ?? "";

  const [fechaInicio, setFechaInicio] = useState("");
  const [fechaFin, setFechaFin] = useState("");
  const [fincaId, setFincaId] = useState("todas");

  const { data: analisis, isLoading } = useGetAnalisisDestetes({
    fechaInicio: fechaInicio || undefined,
    fechaFin: fechaFin || undefined,
    fincaId: fincaId === "todas" ? undefined : fincaId,
  });

  const { data: analisisPromedio, isLoading: loadingPromedio } =
    useGetPesosPromedioDestete();

  const { data: fincas } = useFincasPropietarios(userId);

  const listaFincas: Finca[] = Array.isArray(fincas?.data?.fincas)
    ? fincas.data.fincas
    : [];

  const resumen = analisis?.resumen;
  const distribucionEstado = analisis?.distribucion?.porEstado ?? [];
  const distribucionTipo = analisis?.distribucion?.porTipo ?? [];
  const tendenciaMensual = analisis?.tendenciaMensual ?? [];

  const pesoPorEspecie = analisisPromedio ?? [];

  const limpiarFiltros = () => {
    setFechaInicio("");
    setFechaFin("");
    setFincaId("todas");
  };

  const tarjetas = [
    {
      titulo: t("stats.total"),
      valor: resumen?.total ?? 0,
      icono: Baby,
      color: "text-blue-600",
      fondo: "bg-blue-50",
    },
    {
      titulo: t("stats.scheduled"),
      valor: resumen?.programados ?? 0,
      icono: Clock3,
      color: "text-amber-600",
      fondo: "bg-amber-50",
    },
    {
      titulo: t("stats.completed"),
      valor: resumen?.realizados ?? 0,
      icono: CheckCircle2,
      color: "text-green-600",
      fondo: "bg-green-50",
    },
    {
      titulo: t("stats.cancelled"),
      valor: resumen?.cancelados ?? 0,
      icono: XCircle,
      color: "text-red-600",
      fondo: "bg-red-50",
    },
  ];

  const formatearMes = (mes: string) => {
    const fecha = new Date(`${mes}-01T12:00:00`);
    return fecha.toLocaleDateString(t("locale"), {
      month: "short",
      year: "2-digit",
    });
  };

  const formatearEstado = (estado: string) =>
    t.has(`estados.${estado}`) ? t(`estados.${estado}`) : estado;

  const formatearTipo = (tipo: string) =>
    t.has(`tipos.${tipo}`) ? t(`tipos.${tipo}`) : tipo;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <Activity className="h-5 w-5 text-teal-600" />
          <h2 className="text-xl font-bold tracking-tight">{t("title")}</h2>
        </div>
        <p className="text-sm text-muted-foreground">{t("description")}</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">{t("filters.title")}</CardTitle>
        </CardHeader>

        <CardContent>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">
                {t("filters.startDate")}
              </label>
              <Input
                type="date"
                value={fechaInicio}
                max={fechaFin || undefined}
                onChange={(e) => setFechaInicio(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">
                {t("filters.endDate")}
              </label>
              <Input
                type="date"
                value={fechaFin}
                min={fechaInicio || undefined}
                onChange={(e) => setFechaFin(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">{t("filters.farm")}</label>
              <Select value={fincaId} onValueChange={setFincaId}>
                <SelectTrigger>
                  <SelectValue placeholder={t("filters.farmPlaceholder")} />
                </SelectTrigger>

                <SelectContent>
                  <SelectItem value="todas">{t("filters.allFarms")}</SelectItem>

                  {listaFincas.map((finca) => (
                    <SelectItem key={finca.id} value={finca.id}>
                      {finca.nombre_finca ?? t("filters.farmFallback")}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-end">
              <Button
                variant="outline"
                className="w-full gap-2"
                onClick={limpiarFiltros}
              >
                <RotateCcw className="h-4 w-4" />
                {t("filters.clear")}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {tarjetas.map((item) => {
          const Icon = item.icono;

          return (
            <Card key={item.titulo}>
              <CardContent className="flex items-center justify-between p-5">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">{item.titulo}</p>
                  <p className="text-2xl font-bold">
                    {isLoading ? "..." : item.valor}
                  </p>
                </div>

                <div className={`rounded-xl p-3 ${item.fondo}`}>
                  <Icon className={`h-6 w-6 ${item.color}`} />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Card>
          <CardContent className="flex items-center gap-4 p-5">
            <div className="rounded-xl bg-teal-50 p-3">
              <Scale className="h-6 w-6 text-teal-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">
                {t("averages.weight")}
              </p>
              <p className="text-2xl font-bold">
                {isLoading
                  ? "..."
                  : t("kg", {
                      weight: Number(resumen?.pesoPromedio ?? 0).toFixed(2),
                    })}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center gap-4 p-5">
            <div className="rounded-xl bg-green-50 p-3">
              <TrendingUp className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">
                {t("averages.compliance")}
              </p>
              <p className="text-2xl font-bold">
                {isLoading
                  ? "..."
                  : `${Number(resumen?.porcentajeCumplimiento ?? 0).toFixed(
                      2,
                    )}%`}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">
              {t("charts.byStatus.title")}
            </CardTitle>
            <p className="text-sm text-muted-foreground">
              {t("charts.byStatus.description")}
            </p>
          </CardHeader>

          <CardContent>
            {isLoading ? (
              <div className="h-[280px] animate-pulse rounded-lg bg-muted" />
            ) : distribucionEstado.length === 0 ? (
              <div className="flex h-[280px] items-center justify-center text-sm text-muted-foreground">
                {t("charts.noData")}
              </div>
            ) : (
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie
                    data={distribucionEstado}
                    dataKey="cantidad"
                    nameKey="estado"
                    cx="50%"
                    cy="50%"
                    outerRadius={90}
                    label={({ name, value }) =>
                      `${formatearEstado(String(name))}: ${value}`
                    }
                  >
                    {distribucionEstado.map((item: any) => (
                      <Cell
                        key={item.estado}
                        fill={COLORES_ESTADO[item.estado] ?? "#94A3B8"}
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value, name) => [
                      value,
                      formatearEstado(String(name)),
                    ]}
                  />
                  <Legend
                    formatter={(value) => formatearEstado(String(value))}
                  />
                </PieChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">
              {t("charts.byType.title")}
            </CardTitle>
            <p className="text-sm text-muted-foreground">
              {t("charts.byType.description")}
            </p>
          </CardHeader>

          <CardContent>
            {isLoading ? (
              <div className="h-[280px] animate-pulse rounded-lg bg-muted" />
            ) : distribucionTipo.length === 0 ? (
              <div className="flex h-[280px] items-center justify-center text-sm text-muted-foreground">
                {t("charts.noData")}
              </div>
            ) : (
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={distribucionTipo}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis
                    dataKey="tipo"
                    tickFormatter={(value) => formatearTipo(String(value))}
                  />
                  <YAxis allowDecimals={false} />
                  <Tooltip
                    formatter={(value) => [value, t("charts.quantity")]}
                    labelFormatter={(label) => formatearTipo(String(label))}
                  />
                  <Bar
                    dataKey="cantidad"
                    name={t("charts.quantity")}
                    radius={[6, 6, 0, 0]}
                  >
                    {distribucionTipo.map((item: any) => (
                      <Cell
                        key={item.tipo}
                        fill={COLORES_TIPO[item.tipo] ?? "#64748B"}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">
            {t("charts.monthly.title")}
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            {t("charts.monthly.description")}
          </p>
        </CardHeader>

        <CardContent>
          {isLoading ? (
            <div className="h-[320px] animate-pulse rounded-lg bg-muted" />
          ) : tendenciaMensual.length === 0 ? (
            <div className="flex h-[320px] items-center justify-center text-sm text-muted-foreground">
              {t("charts.monthly.noData")}
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={320}>
              <LineChart data={tendenciaMensual}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="mes" tickFormatter={formatearMes} />
                <YAxis allowDecimals={false} />
                <Tooltip
                  labelFormatter={(label) => formatearMes(String(label))}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="total"
                  name={t("charts.monthly.total")}
                  stroke="#3B82F6"
                  strokeWidth={3}
                  dot={{ r: 4 }}
                />
                <Line
                  type="monotone"
                  dataKey="realizados"
                  name={t("charts.monthly.completed")}
                  stroke="#16A34A"
                  strokeWidth={3}
                  dot={{ r: 4 }}
                />
                <Line
                  type="monotone"
                  dataKey="programados"
                  name={t("charts.monthly.scheduled")}
                  stroke="#F59E0B"
                  strokeWidth={3}
                  dot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          )}
        </CardContent>
      </Card>

      <div className="space-y-4 pt-2">
        <div>
          <div className="flex items-center gap-2">
            <Scale className="h-5 w-5 text-teal-600" />
            <h3 className="text-lg font-bold">{t("weightBySpecies.title")}</h3>
          </div>
          <p className="text-sm text-muted-foreground">
            {t("weightBySpecies.description")}
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">
              {t("weightBySpecies.chartTitle")}
            </CardTitle>
          </CardHeader>

          <CardContent>
            {loadingPromedio ? (
              <div className="h-[320px] animate-pulse rounded-lg bg-muted" />
            ) : pesoPorEspecie.length === 0 ? (
              <div className="flex h-[320px] items-center justify-center text-sm text-muted-foreground">
                {t("weightBySpecies.noData")}
              </div>
            ) : (
              <ResponsiveContainer width="100%" height={320}>
                <BarChart
                  data={pesoPorEspecie}
                  margin={{ top: 15, right: 20, left: 0, bottom: 10 }}
                >
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="especie" />
                  <YAxis
                    tickFormatter={(value) => t("kg", { weight: value })}
                  />
                  <Tooltip
                    formatter={(value, name) => [
                      name === "pesoPromedio"
                        ? t("kg", {
                            weight: Number(value).toFixed(2),
                          })
                        : value,
                      name === "pesoPromedio"
                        ? t("weightBySpecies.averageWeight")
                        : t("weightBySpecies.totalWeanings"),
                    ]}
                  />
                  <Bar
                    dataKey="pesoPromedio"
                    name={t("weightBySpecies.averageWeight")}
                    fill="#0D9488"
                    radius={[6, 6, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {pesoPorEspecie.map((item: any) => (
            <Card key={item.especie}>
              <CardContent className="space-y-2 p-5">
                <p className="text-sm font-medium text-muted-foreground">
                  {item.especie}
                </p>

                <p className="text-2xl font-bold text-teal-700">
                  {t("kg", {
                    weight: Number(item.pesoPromedio).toFixed(2),
                  })}
                </p>

                <p className="text-xs text-muted-foreground">
                  {t("weightBySpecies.weaningsCount", {
                    count: item.totalDestetes,
                  })}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EstadisticasDestete;
