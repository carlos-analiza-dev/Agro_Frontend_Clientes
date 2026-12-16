"use client";
import { useState } from "react";
import {
  Activity,
  CalendarDays,
  Clock3,
  Fence,
  Map,
  MapPinned,
  PawPrint,
  Plus,
  Search,
  TrendingUp,
  Users,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { StatCard } from "@/components/generics/StatCard";
import PotrerosStatusCard from "@/components/potreros/PotrerosStatusCard";
import EstadosPotrerosBadge from "@/components/potreros/EstadosPotrerosBadge";
import { EstadoPotrero } from "@/interfaces/enums/potreros/estado-potrero.enum";
import ProximasRotacionesPotrerosCard from "@/components/potreros/ProximasRotacionesPotrerosCard";
import useGetPotreros from "@/hooks/potreros/useGetPotreros";
import TablePotreros from "@/components/potreros/TablePotreros";
import { useFincasPropietarios } from "@/hooks/fincas/useFincasPropietarios";
import { useAuthStore } from "@/providers/store/useAuthStore";
import Paginacion from "@/components/generics/Paginacion";
import useGetEstadoPotrerosEstadisticas from "@/hooks/potreros/useGetEstadoPotrerosEstadisticas";
import {
  estilosEstados,
  iconosEstados,
} from "@/helpers/funciones/partos/estilos";
import Modal from "@/components/generics/Modal";
import FormPotreros from "@/components/potreros/FormPotreros";

const rotaciones = [
  {
    nombre: "Rotación Potrero Norte",
    potrero: "Potrero Norte",
    fechaInicio: "15/12/2026",
    fechaFin: "22/12/2026",
    estado: "EN_CURSO",
  },
  {
    nombre: "Descanso Potrero Sur",
    potrero: "Potrero Sur",
    fechaInicio: "10/12/2026",
    fechaFin: "25/12/2026",
    estado: "PROGRAMADA",
  },
];

const historial = [
  {
    evento: "Ingreso de animales",
    potrero: "Potrero Norte",
    detalle: "15 bovinos asignados",
    fecha: "15/12/2026",
  },
  {
    evento: "Inicio de descanso",
    potrero: "Potrero Sur",
    detalle: "Potrero liberado",
    fecha: "14/12/2026",
  },
  {
    evento: "Salida de animales",
    potrero: "Potrero Este",
    detalle: "10 ovinos trasladados",
    fecha: "12/12/2026",
  },
];

export default function PotrerosPage() {
  const [offset, setOffset] = useState(1);
  const [limit] = useState(10);
  const [openModalPotero, setOpenModalPotero] = useState(false);
  const [busqueda, setBusqueda] = useState("");
  const [finca, setFinca] = useState("todas");
  const [estado, setEstado] = useState<EstadoPotrero | "todos">("todos");

  const { cliente } = useAuthStore();
  const propietarioId = cliente?.id ?? "";

  const { data: fincas } = useFincasPropietarios(propietarioId);

  const { data: potrerosData } = useGetPotreros({
    fincaId: finca === "todas" ? undefined : finca,
    limit,
    offset,
    estadoPotrero: estado === "todos" ? undefined : estado,
  });

  const { data: estadosData } = useGetEstadoPotrerosEstadisticas();

  const handleFincaChange = (value: string) => {
    setFinca(value);
    setOffset(1);
  };

  const handleEstadoChange = (value: string) => {
    setEstado(value as EstadoPotrero | "todos");
    setOffset(1);
  };

  const handleBusquedaChange = (value: string) => {
    setBusqueda(value);
    setOffset(1);
  };

  const potrerosFiltrados = (potrerosData?.data ?? []).filter((potrero) =>
    potrero.nombre.toLowerCase().includes(busqueda.toLowerCase().trim()),
  );

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight">
            Gestión de potreros
          </h1>
          <p className="text-sm text-muted-foreground">
            Administra tus áreas de pastoreo, animales y rotaciones.
          </p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {estadosData?.estados.map((item) => {
          const estilo = estilosEstados[item.estado];

          return (
            <StatCard
              key={item.estado}
              title={item.nombre}
              value={item.cantidad}
              icon={iconosEstados[item.estado]}
              gradientFrom={estilo.gradientFrom}
              gradientTo="to-white"
              iconColor={estilo.iconColor}
              textColor={estilo.textColor}
            />
          );
        })}
      </div>

      <Tabs defaultValue="resumen" className="space-y-5">
        <div className="overflow-x-auto">
          <TabsList className="h-auto w-max justify-start">
            <TabsTrigger value="resumen">
              <Activity className="mr-2 h-4 w-4" />
              Resumen
            </TabsTrigger>

            <TabsTrigger value="potreros">
              <Fence className="mr-2 h-4 w-4" />
              Potreros
            </TabsTrigger>

            <TabsTrigger value="mapa">
              <Map className="mr-2 h-4 w-4" />
              Mapa
            </TabsTrigger>

            <TabsTrigger value="rotaciones">
              <CalendarDays className="mr-2 h-4 w-4" />
              Rotaciones
            </TabsTrigger>

            <TabsTrigger value="asignaciones">
              <Users className="mr-2 h-4 w-4" />
              Asignaciones
            </TabsTrigger>

            <TabsTrigger value="historial">
              <Clock3 className="mr-2 h-4 w-4" />
              Historial
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="resumen" className="space-y-5">
          <div className="grid gap-5 lg:grid-cols-2">
            <PotrerosStatusCard estados={estadosData} />

            <ProximasRotacionesPotrerosCard rotaciones={rotaciones} />
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Potreros recientes</CardTitle>
              <CardDescription>
                Consulta rápida de tus últimos potreros registrados.
              </CardDescription>
            </CardHeader>

            <CardContent>
              <div className="space-y-3">
                {potrerosData?.data.slice(0, 3).map((potrero) => (
                  <div
                    key={potrero.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-lg border p-3"
                  >
                    <div className="space-y-1">
                      <p className="font-medium">{potrero.nombre}</p>
                      <p className="text-xs text-muted-foreground">
                        {potrero.finca.nombre_finca}
                      </p>
                    </div>
                    {EstadosPotrerosBadge(potrero.estado)}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="potreros" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <CardTitle>Listado de potreros</CardTitle>
                  <CardDescription>
                    Administra los espacios de pastoreo de tus fincas.
                  </CardDescription>
                </div>

                <Button onClick={() => setOpenModalPotero(true)}>
                  <Plus className="mr-2 h-4 w-4" />
                  Registrar potrero
                </Button>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="grid gap-3 md:grid-cols-3">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />

                  <Input
                    placeholder="Buscar potrero..."
                    className="pl-9"
                    value={busqueda}
                    onChange={(e) => handleBusquedaChange(e.target.value)}
                  />
                </div>

                <Select value={finca} onValueChange={handleFincaChange}>
                  <SelectTrigger>
                    <SelectValue placeholder="Filtrar por finca" />
                  </SelectTrigger>

                  <SelectContent>
                    <SelectItem value="todas">Todas las fincas</SelectItem>

                    {fincas?.data.fincas.map((item) => (
                      <SelectItem key={item.id} value={item.id}>
                        {item.nombre_finca}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={estado} onValueChange={handleEstadoChange}>
                  <SelectTrigger>
                    <SelectValue placeholder="Filtrar por estado" />
                  </SelectTrigger>

                  <SelectContent>
                    <SelectItem value="todos">Todos los estados</SelectItem>
                    <SelectItem value="DISPONIBLE">Disponible</SelectItem>
                    <SelectItem value="OCUPADO">En ocupación</SelectItem>
                    <SelectItem value="DESCANSO">En descanso</SelectItem>
                    <SelectItem value="MANTENIMIENTO">
                      En mantenimiento
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-4">
                <div className="overflow-x-auto rounded-md border">
                  <TablePotreros potreros={potrerosFiltrados} />
                </div>

                {potrerosFiltrados.length > 0 && (
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm text-muted-foreground">
                      Página {potrerosData?.offset ?? 1} de{" "}
                      {potrerosData?.totalPages ?? 1}
                      {" · "}
                      {potrerosData?.total ?? 0} potreros registrados
                    </p>

                    <Paginacion
                      currentPage={offset}
                      totalPages={potrerosData?.totalPages ?? 1}
                      onPageChange={setOffset}
                    />
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="mapa">
          <Card>
            <CardHeader>
              <CardTitle>Mapa de potreros</CardTitle>
              <CardDescription>
                Visualiza las áreas delimitadas de tus fincas.
              </CardDescription>
            </CardHeader>

            <CardContent>
              <div className="flex min-h-[400px] flex-col items-center justify-center rounded-xl border border-dashed bg-muted/30 p-6 text-center">
                <MapPinned className="mb-4 h-12 w-12 text-muted-foreground" />

                <h3 className="font-semibold">Mapa geográfico de potreros</h3>

                <p className="mt-2 max-w-md text-sm text-muted-foreground">
                  Aquí podrás visualizar los polígonos de cada potrero,
                  consultar su superficie y conocer qué animales están
                  asignados.
                </p>

                <Button variant="outline" className="mt-5">
                  <Map className="mr-2 h-4 w-4" />
                  Configurar mapa
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ROTACIONES */}
        <TabsContent value="rotaciones" className="space-y-4">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-semibold">Rotaciones de pastoreo</h2>
              <p className="text-sm text-muted-foreground">
                Planifica períodos de ocupación y recuperación.
              </p>
            </div>

            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Nueva rotación
            </Button>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {rotaciones.map((rotacion) => (
              <Card key={rotacion.nombre}>
                <CardHeader>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <CardTitle className="text-base">
                        {rotacion.nombre}
                      </CardTitle>
                      <CardDescription>{rotacion.potrero}</CardDescription>
                    </div>
                    {rotacion.estado}
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <p className="text-xs text-muted-foreground">
                        Fecha de inicio
                      </p>
                      <p className="text-sm font-medium">
                        {rotacion.fechaInicio}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">
                        Fecha de finalización
                      </p>
                      <p className="text-sm font-medium">{rotacion.fechaFin}</p>
                    </div>
                  </div>

                  <Button variant="outline" className="w-full">
                    Ver rotación
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* ASIGNACIONES */}
        <TabsContent value="asignaciones">
          <Card>
            <CardHeader>
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <CardTitle>Asignación de animales</CardTitle>
                  <CardDescription>
                    Consulta los animales que ocupan cada potrero.
                  </CardDescription>
                </div>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Asignar animales
                </Button>
              </div>
            </CardHeader>

            <CardContent>
              <div className="rounded-lg border border-dashed p-8 text-center">
                <PawPrint className="mx-auto mb-3 h-10 w-10 text-muted-foreground" />
                <h3 className="font-semibold">Gestión de asignaciones</h3>
                <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
                  Aquí podrás consultar y administrar los animales asignados,
                  registrar ingresos y traslados entre potreros.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* HISTORIAL */}
        <TabsContent value="historial">
          <Card>
            <CardHeader>
              <CardTitle>Historial de movimientos</CardTitle>
              <CardDescription>
                Registro de eventos y actividades de tus potreros.
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-5">
              {historial.map((item, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal-50">
                    <TrendingUp className="h-5 w-5 text-teal-700" />
                  </div>

                  <div className="flex-1 space-y-1 border-b pb-4 last:border-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-sm font-semibold">{item.evento}</p>
                      <span className="text-xs text-muted-foreground">
                        {item.fecha}
                      </span>
                    </div>

                    <p className="text-sm">{item.potrero}</p>
                    <p className="text-xs text-muted-foreground">
                      {item.detalle}
                    </p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
      <Modal
        open={openModalPotero}
        onOpenChange={setOpenModalPotero}
        title="Agregar Nuevo Potrero"
        description="Aqui podras ingresar un nuveo potrero para tus fincas."
        size="2xl"
        height="auto"
      >
        <FormPotreros
          fincas={fincas?.data.fincas}
          onSuccess={() => setOpenModalPotero(false)}
        />
      </Modal>
    </div>
  );
}
