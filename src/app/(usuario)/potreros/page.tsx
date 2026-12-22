"use client";
import { useState } from "react";
import {
  Activity,
  CalendarDays,
  Fence,
  Map,
  Plus,
  Search,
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
import { Potrero } from "@/api/potreros/interfaces/obtener-potreros.interface";
import dynamic from "next/dynamic";
import { useMediaQuery } from "@/hooks/media_query/useMediaQuery";
import useGetAsignacionPotreros from "@/hooks/asignacion-potreros/useGetAsignacionPotreros";
import ResultsAsignacionesPotreros from "@/components/asignaciones-potreros/ResultsAsignacionesPotreros";
import { PotreroAsignacion } from "@/api/potreros-asignaciones/interface/response-asignacion-potreros.interfaces";
import FormPotrerosAsignacion from "@/components/asignaciones-potreros/FormPotrerosAsignacion";
import useGetPotrerosRotaciones from "@/hooks/potreros-rotaciones/useGetPotrerosRotaciones";
import RotacionesResults from "@/components/potreros-rotaciones/RotacionesResults";
import { Rotacione } from "@/api/potreros-rotaciones/interfaces/response-potreros-rotaciones.interface";
import FormPotrerosRotacion from "@/components/potreros-rotaciones/FormPotrerosRotacion";
import { useRouter } from "next/navigation";
import FormCambiarPotrero from "../../../components/asignaciones-potreros/FormCambiarPotrero";
import { editarRotacion } from "@/api/potreros-rotaciones/accions/editar-rotacion";
import { useQueryClient } from "@tanstack/react-query";
import { EstadoRotacion } from "@/interfaces/enums/rotaciones-potreros/estados-rotacion-potreros.enum";
import { toast } from "react-toastify";
import { editarPotrero } from "@/api/potreros/accions/editar-potrero";

const MapaPotreros = dynamic(
  () => import("@/components/potreros/MapaPotreros"),
  {
    ssr: false,
    loading: () => (
      <div className="h-[520px] animate-pulse rounded-xl bg-muted" />
    ),
  },
);

export default function PotrerosPage() {
  const { cliente } = useAuthStore();
  const propietarioId = cliente?.id ?? "";
  const queryClient = useQueryClient();
  const router = useRouter();
  const [offset, setOffset] = useState(1);
  const [limit] = useState(10);
  const [rotacionesOffset, setRotacionesOffset] = useState(1);
  const [rotacionesLimit] = useState(10);
  const [openModalPotero, setOpenModalPotero] = useState(false);
  const [busqueda, setBusqueda] = useState("");
  const [finca, setFinca] = useState("todas");
  const [estado, setEstado] = useState<EstadoPotrero | "todos">("todos");
  const [selectedPotrero, setSelectedPotrero] = useState<Potrero | undefined>(
    undefined,
  );
  const [potreroMapaId, setPotreroMapaId] = useState<string | null>(null);
  const [tabActiva, setTabActiva] = useState("resumen");
  const isMobile = useMediaQuery("(max-width: 768px)");
  const [isEdit, setIsEdit] = useState(false);
  const [potreroSeleccionado, setPotreroSeleccionado] = useState("todos");
  const [openModalAsignacion, setOpenModalAsignacion] = useState(false);
  const [isEditAsignacion, setIsEditAsignacion] = useState(false);
  const [selectAsignacion, setSelectAsignacion] = useState<
    PotreroAsignacion | undefined
  >(undefined);
  const [selectedRotacion, setSelectedRotacion] = useState<
    Rotacione | undefined
  >(undefined);
  const [isOpenCambioPotrero, setIsOpenCambioPotrero] = useState(false);
  const [isEditRotacion, setIsEditRotacion] = useState(false);
  const [isOpenRotacion, setIsOpenRotacion] = useState(false);
  const [asignacionesOffset, setAsignacionesOffset] = useState(1);
  const [asignacionesLimit] = useState(10);
  const { data: fincas } = useFincasPropietarios(propietarioId);
  const { data: asignaciones } = useGetAsignacionPotreros({
    limit: asignacionesLimit,
    offset: asignacionesOffset,
    potreroId:
      potreroSeleccionado === "todos" ? undefined : potreroSeleccionado,
  });
  const { data: rotaciones } = useGetPotrerosRotaciones({
    offset: rotacionesOffset,
    limit: rotacionesLimit,
  });

  const { data: potrerosMapaData } = useGetPotreros({
    fincaId: finca === "todas" ? undefined : finca,
    limit,
    offset,
    estadoPotrero: estado === "todos" ? undefined : estado,
  });

  const potrerosParaAsignaciones = (potrerosMapaData?.data ?? []).filter(
    (potrero) => finca === "todas" || potrero.fincaId === finca,
  );

  const fincaSeleccionada = fincas?.data.fincas.find(
    (item) => item.id === finca,
  );

  const potrerosMapa = (potrerosMapaData?.data ?? []).filter((potrero) =>
    potrero.nombre.toLowerCase().includes(busqueda.toLowerCase().trim()),
  );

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

  const handleEditPotrero = (potrero: Potrero) => {
    if (isMobile) {
      router.push(`/potreros/editar-potrero?id=${potrero.id}`);
    } else {
      setOpenModalPotero(true);
      setSelectedPotrero(potrero);
      setIsEdit(true);
    }
  };

  const handelEditAsignacion = (asignacion: PotreroAsignacion) => {
    if (isMobile) {
      router.push(`/potreros/editar-asignacion?id=${asignacion.id}`);
    } else {
      setOpenModalAsignacion(true);
      setIsEditAsignacion(true);
      setSelectAsignacion(asignacion);
    }
  };

  const handelEditRotaciones = (rotacion: Rotacione) => {
    if (isMobile) {
      router.push(`/potreros/editar-rotacion?id=${rotacion.id}`);
    } else {
      setIsOpenRotacion(true);
      setSelectedRotacion(rotacion);
      setIsEditRotacion(true);
    }
  };

  const handlePotreroAsignacionesChange = (value: string) => {
    setPotreroSeleccionado(value);
    setAsignacionesOffset(1);
  };

  const handelCambiarPotrero = (asignacion: PotreroAsignacion) => {
    if (isMobile) {
      router.push(`/potreros/cambiar-potrero?id=${asignacion.id}`);
    } else {
      setSelectAsignacion(asignacion);
      setIsOpenCambioPotrero(true);
    }
  };

  const handleAddPotrero = () => {
    if (isMobile) {
      router.push("/potreros/crear-potrero");
    } else {
      setOpenModalPotero(true);
    }
  };

  const handleAddAsignacion = () => {
    if (isMobile) {
      router.push("/potreros/crear-asignacion");
    } else {
      setOpenModalAsignacion(true);
    }
  };

  const handleAddRotacion = () => {
    if (isMobile) {
      router.push("/potreros/crear-rotacion");
    } else {
      setIsOpenRotacion(true);
    }
  };

  const handleChangeEstadoRotacion = async (
    rotacion: Rotacione,
    estado: EstadoRotacion,
  ) => {
    try {
      await editarRotacion(rotacion.id, { estado });

      await queryClient.invalidateQueries({
        queryKey: ["potreros-rotaciones"],
      });
      toast.success("El estado de la rotacion se actualizo con exito.");
    } catch (error) {
      toast.error(
        "Ocurrio un error al momento de cambiar el estado de la rotacion",
      );
    }
  };

  const handleChangeEstadoPotrero = async (
    potrero: Potrero,
    estado: EstadoPotrero,
  ) => {
    try {
      await editarPotrero(potrero.id, { estado });

      await queryClient.invalidateQueries({
        queryKey: ["potreros"],
      });
      await queryClient.invalidateQueries({
        queryKey: ["estadisticas-potreros"],
      });
      toast.success("El estado del potrero se actualizo con exito.");
    } catch (error) {
      toast.error("Error al cambiar el estado del potrero:");
    }
  };

  const potrerosFiltrados = (potrerosMapaData?.data ?? []).filter((potrero) =>
    potrero.nombre.toLowerCase().includes(busqueda.toLowerCase().trim()),
  );

  return (
    <div className="container mx-auto p-4 md:p-6 space-y-6">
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

      <Tabs
        value={tabActiva}
        onValueChange={setTabActiva}
        className="space-y-5"
      >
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
          </TabsList>
        </div>

        <TabsContent value="resumen" className="space-y-5">
          <div className="grid gap-5 lg:grid-cols-2">
            <PotrerosStatusCard estados={estadosData} />

            <ProximasRotacionesPotrerosCard rotaciones={rotaciones?.data} />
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
                {potrerosMapaData?.data.slice(0, 3).map((potrero) => (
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

                <Button onClick={() => handleAddPotrero()}>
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
                  <TablePotreros
                    potreros={potrerosFiltrados}
                    handleEditPotrero={handleEditPotrero}
                    isMobile={isMobile}
                    onChangeEstado={handleChangeEstadoPotrero}
                  />
                </div>

                {potrerosFiltrados.length > 0 && (
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm text-muted-foreground">
                      Página {potrerosMapaData?.offset ?? 1} de{" "}
                      {potrerosMapaData?.totalPages ?? 1}
                      {" · "}
                      {potrerosMapaData?.total ?? 0} potreros registrados
                    </p>

                    <Paginacion
                      currentPage={offset}
                      totalPages={potrerosMapaData?.totalPages ?? 1}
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
              <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <CardTitle>Mapa de potreros</CardTitle>
                  <CardDescription>
                    Visualiza las áreas delimitadas de tus fincas.
                  </CardDescription>
                </div>

                <Select value={finca} onValueChange={handleFincaChange}>
                  <SelectTrigger className="w-full lg:w-64">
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
              </div>
            </CardHeader>

            <CardContent>
              <MapaPotreros
                potreros={potrerosMapa}
                potreroSeleccionadoId={potreroMapaId}
                onSeleccionarPotrero={(p) => setPotreroMapaId(p.id)}
                onEditarPotrero={handleEditPotrero}
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="rotaciones" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <CardTitle>Rotaciones de potreros</CardTitle>
                  <CardDescription>
                    Consulta las rotaciones de tus potreros
                  </CardDescription>
                </div>

                <Button onClick={() => handleAddRotacion()}>
                  <Plus className="mr-2 h-4 w-4" />
                  Asignar rotacion
                </Button>
              </div>
            </CardHeader>

            <CardContent className="space-y-5">
              <RotacionesResults
                rotaciones={rotaciones}
                isMobile={isMobile}
                currentPage={rotacionesOffset}
                onPageChange={setRotacionesOffset}
                handelEditRotaciones={handelEditRotaciones}
                onChangeEstado={handleChangeEstadoRotacion}
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="asignaciones">
          <Card>
            <CardHeader>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <CardTitle>Asignación de animales</CardTitle>
                  <CardDescription>
                    Consulta los animales que ocupan cada potrero.
                  </CardDescription>
                </div>

                <Button onClick={() => handleAddAsignacion()}>
                  <Plus className="mr-2 h-4 w-4" />
                  Asignar animales
                </Button>
              </div>
            </CardHeader>

            <CardContent className="space-y-5">
              {finca !== "todas" && fincaSeleccionada && (
                <div className="flex items-start gap-3 rounded-lg border border-teal-200 bg-teal-50 p-3">
                  <Fence className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" />

                  <div>
                    <p className="text-sm font-semibold text-teal-900">
                      Mostrando potreros de la finca seleccionada
                    </p>

                    <p className="text-sm text-teal-800">
                      {fincaSeleccionada.nombre_finca}
                    </p>
                  </div>
                </div>
              )}

              {finca === "todas" && (
                <div className="rounded-lg border bg-muted/30 p-3">
                  <p className="text-sm text-muted-foreground">
                    Mostrando asignaciones de todas tus fincas.
                  </p>
                </div>
              )}

              <div className="flex flex-col gap-2 sm:max-w-sm">
                <label className="text-sm font-medium">
                  Filtrar por potrero
                </label>

                <Select
                  value={potreroSeleccionado}
                  onValueChange={handlePotreroAsignacionesChange}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona un potrero" />
                  </SelectTrigger>

                  <SelectContent>
                    <SelectItem value="todos">Todos los potreros</SelectItem>

                    {potrerosParaAsignaciones.map((potrero) => (
                      <SelectItem key={potrero.id} value={potrero.id}>
                        {potrero.nombre}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <ResultsAsignacionesPotreros
                asignaciones={asignaciones}
                isMobile={isMobile}
                currentPage={asignacionesOffset}
                onPageChange={setAsignacionesOffset}
                handelEditAsignacion={handelEditAsignacion}
                handelCambiarPotrero={handelCambiarPotrero}
              />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
      <Modal
        open={openModalPotero}
        onOpenChange={setOpenModalPotero}
        title={isEdit ? "Editar Potrero" : "Agregar Nuevo Potrero"}
        description={
          isEdit
            ? "Aqui podras editar el potrero seleccionado"
            : "Aqui podras ingresar un nuevo potrero para tus fincas."
        }
        size="2xl"
        height="auto"
        showCloseButton={false}
      >
        <FormPotreros
          fincas={fincas?.data.fincas}
          onSuccess={() => setOpenModalPotero(false)}
          potrero={selectedPotrero}
          onClose={() => {
            setOpenModalPotero(false);
            setSelectedPotrero(undefined);
            setIsEdit(false);
          }}
          isEdit={isEdit}
        />
      </Modal>

      <Modal
        open={openModalAsignacion}
        onOpenChange={setOpenModalAsignacion}
        title={
          isEditAsignacion ? "Editar Asignacion" : "Agregar Nueva Asignacion"
        }
        description={
          isEditAsignacion
            ? "Aqui podras editar la asignacion seleccionado"
            : "Aqui podras ingresar una nueva asignacion para tus potreros."
        }
        size="2xl"
        height="auto"
        showCloseButton={false}
      >
        <FormPotrerosAsignacion
          propietarioId={propietarioId}
          onClose={() => {
            setOpenModalAsignacion(false);
            setSelectAsignacion(undefined);
            setIsEditAsignacion(false);
          }}
          asignacion={selectAsignacion}
          onSuccess={() => setOpenModalAsignacion(false)}
          isEdit={isEditAsignacion}
        />
      </Modal>

      <Modal
        open={isOpenRotacion}
        onOpenChange={setIsOpenRotacion}
        title={isEditRotacion ? "Editar Rotacion" : "Agregar Nueva Rotacion"}
        description={
          isEditRotacion
            ? "Aqui podras editar la rotacion seleccionado"
            : "Aqui podras ingresar una nueva rotacion para tus potreros."
        }
        size="2xl"
        height="auto"
        showCloseButton={false}
      >
        <FormPotrerosRotacion
          onClose={() => {
            setIsOpenRotacion(false);
            setSelectedRotacion(undefined);
            setIsEditRotacion(false);
          }}
          rotacion={selectedRotacion}
          onSuccess={() => setIsOpenRotacion(false)}
          isEdit={isEditRotacion}
        />
      </Modal>

      <Modal
        open={isOpenCambioPotrero}
        onOpenChange={(open) => {
          setIsOpenCambioPotrero(open);

          if (!open) {
            setSelectAsignacion(undefined);
          }
        }}
        title="Cambiar de potrero"
        description="Registra el traslado del animal hacia otro potrero."
        size="2xl"
        height="auto"
        showCloseButton={false}
      >
        {selectAsignacion && (
          <FormCambiarPotrero
            asignacion={selectAsignacion}
            onClose={() => {
              setIsOpenCambioPotrero(false);
              setSelectAsignacion(undefined);
            }}
            onSuccess={() => {
              setIsOpenCambioPotrero(false);
              setSelectAsignacion(undefined);
            }}
          />
        )}
      </Modal>
    </div>
  );
}
