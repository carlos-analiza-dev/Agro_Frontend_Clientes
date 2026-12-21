"use client";

import { useEffect, useMemo } from "react";
import { Controller, useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { toast } from "react-toastify";

import { useFincasPropietarios } from "@/hooks/fincas/useFincasPropietarios";
import useGetAnimalesPropietario from "@/hooks/animales/useGetAnimalesPropietario";
import useGetPotrerosByFinca from "@/hooks/potreros/useGetPotrerosByFinca";

import { CreatePotrerosAsignacionInterface } from "@/api/potreros-asignaciones/interface/create-potreros-asignacion.interface";
import { UpdatePotrerosAsignacionInterface } from "@/api/potreros-asignaciones/interface/update-potreros-asignacion.interface";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import {
  Loader2,
  Save,
  X,
  Users,
  MapPin,
  CalendarDays,
  Search,
} from "lucide-react";

import { useState } from "react";
import { PotreroAsignacion } from "@/api/potreros-asignaciones/interface/response-asignacion-potreros.interfaces";
import { editarAsignacionPotrero } from "@/api/potreros-asignaciones/accions/editar-asignacion";
import { ingresarAsignacionPotrero } from "@/api/potreros-asignaciones/accions/ingresar-asignacion";

interface Props {
  propietarioId: string;
  asignacion?: PotreroAsignacion;
  onClose: () => void;
  onSuccess: () => void;
  isEdit?: boolean;
}

interface FormValues {
  fincaId: string;
  potreroId: string;
  animalesIds: string[];
  animalId: string;
  fecha_entrada: string;
  fecha_salida: string;
  observaciones: string;
  activo: boolean;
}

const obtenerFechaActual = () => {
  const fecha = new Date();
  const year = fecha.getFullYear();
  const month = String(fecha.getMonth() + 1).padStart(2, "0");
  const day = String(fecha.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const FormPotrerosAsignacion = ({
  propietarioId,
  asignacion,
  onClose,
  onSuccess,
  isEdit,
}: Props) => {
  const queryClient = useQueryClient();

  const [busquedaAnimal, setBusquedaAnimal] = useState("");

  const { data: fincasData } = useFincasPropietarios(propietarioId);

  const {
    register,
    reset,
    handleSubmit,
    control,
    watch,
    setValue,
    getValues,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      fincaId: "",
      potreroId: "",
      animalesIds: [],
      animalId: "",
      fecha_entrada: obtenerFechaActual(),
      fecha_salida: "",
      observaciones: "",
      activo: true,
    },
  });

  const fincaId = watch("fincaId");
  const potreroId = watch("potreroId");
  const animalesIds = watch("animalesIds") ?? [];

  const { data: potrerosData } = useGetPotrerosByFinca(fincaId);
  const { data: animalesData } = useGetAnimalesPropietario();

  const listaFincas = fincasData?.data?.fincas ?? [];
  const listaPotreros = potrerosData?.data ?? [];

  const potrerosOpciones = useMemo(() => {
    const actual = asignacion?.potrero;

    if (!isEdit || !actual) return listaPotreros;

    const yaEsta = listaPotreros.some((p) => p.id === actual.id);

    return yaEsta ? listaPotreros : [actual, ...listaPotreros];
  }, [isEdit, asignacion?.potrero, listaPotreros]);

  useEffect(() => {
    if (!isEdit || !asignacion?.potreroId) return;

    if (!getValues("potreroId")) {
      setValue("potreroId", asignacion.potreroId);
    }
  }, [isEdit, asignacion?.potreroId, potrerosOpciones, getValues, setValue]);

  const listaAnimales = animalesData ?? [];

  const animalEdicion = useMemo(
    () =>
      isEdit
        ? listaAnimales.find((animal) => animal.id === asignacion?.animalId)
        : undefined,
    [isEdit, listaAnimales, asignacion?.animalId],
  );

  useEffect(() => {
    if (!isEdit || !animalEdicion?.fincaId) return;

    if (fincaId !== animalEdicion.fincaId) {
      setValue("fincaId", animalEdicion.fincaId);
    }
  }, [isEdit, animalEdicion?.fincaId, fincaId, setValue]);

  const animalesDisponibles = useMemo(() => {
    return listaAnimales.filter(
      (animal) => animal.fincaId === fincaId && animal.id !== undefined,
    );
  }, [listaAnimales, fincaId]);

  const animalesFiltrados = useMemo(() => {
    const termino = busquedaAnimal.trim().toLowerCase();

    if (!termino) return animalesDisponibles;

    return animalesDisponibles.filter((animal) => {
      const nombre = animal.nombre_animal?.toLowerCase() ?? "";
      const identificador = animal.identificador?.toLowerCase() ?? "";

      return nombre.includes(termino) || identificador.includes(termino);
    });
  }, [animalesDisponibles, busquedaAnimal]);

  useEffect(() => {
    if (isEdit && asignacion) {
      reset({
        fincaId: asignacion.potrero?.fincaId ?? "",
        potreroId: asignacion.potreroId,
        animalesIds: [],
        animalId: asignacion.animalId,
        fecha_entrada: asignacion.fecha_entrada?.slice(0, 10) ?? "",
        fecha_salida: asignacion.fecha_salida?.slice(0, 10) ?? "",
        observaciones: asignacion.observaciones ?? "",
        activo: asignacion.activo,
      });
    } else {
      reset({
        fincaId: "",
        potreroId: "",
        animalesIds: [],
        animalId: "",
        fecha_entrada: obtenerFechaActual(),
        fecha_salida: "",
        observaciones: "",
        activo: true,
      });
    }
  }, [asignacion, isEdit, reset]);

  const handleFincaChange = (value: string) => {
    setValue("fincaId", value, {
      shouldValidate: true,
      shouldDirty: true,
    });

    setValue("potreroId", "");
    setValue("animalesIds", []);
    setValue("animalId", "");

    setBusquedaAnimal("");
  };

  const handleSeleccionAnimal = (animalId: string, checked: boolean) => {
    const seleccionActual = watch("animalesIds") ?? [];

    const nuevaSeleccion = checked
      ? [...seleccionActual, animalId]
      : seleccionActual.filter((id) => id !== animalId);

    setValue("animalesIds", nuevaSeleccion, {
      shouldValidate: true,
      shouldDirty: true,
    });
  };

  const seleccionarTodos = () => {
    const todosSeleccionados =
      animalesFiltrados.length > 0 &&
      animalesFiltrados.every((animal) => animalesIds.includes(animal.id));

    const nuevosIds = todosSeleccionados
      ? animalesIds.filter(
          (id) => !animalesFiltrados.some((animal) => animal.id === id),
        )
      : Array.from(
          new Set([
            ...animalesIds,
            ...animalesFiltrados.map((animal) => animal.id),
          ]),
        );

    setValue("animalesIds", nuevosIds, {
      shouldValidate: true,
      shouldDirty: true,
    });
  };

  const mutation = useMutation({
    mutationFn: async (data: FormValues) => {
      if (isEdit && asignacion?.id) {
        const payload: UpdatePotrerosAsignacionInterface = {
          potreroId: data.potreroId,
          fecha_entrada: data.fecha_entrada,
          fecha_salida: data.fecha_salida || undefined,
          observaciones: data.observaciones || undefined,
          activo: data.activo,
        };

        return editarAsignacionPotrero(asignacion.id, payload);
      }

      const payload: CreatePotrerosAsignacionInterface = {
        potreroId: data.potreroId,
        animalesIds: data.animalesIds,
        fecha_entrada: data.fecha_entrada,
        fecha_salida: data.fecha_salida || undefined,
        observaciones: data.observaciones || undefined,
        activo: data.activo,
      };

      return ingresarAsignacionPotrero(payload);
    },

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["asignacion-potreros"],
      });

      queryClient.invalidateQueries({
        queryKey: ["potreros"],
      });

      queryClient.invalidateQueries({
        queryKey: ["estadisticas-potreros"],
      });

      toast.success(
        isEdit
          ? "Asignación actualizada correctamente."
          : "Asignación registrada correctamente.",
      );

      reset();
      onSuccess();
      onClose();
    },

    onError: (error) => {
      if (isAxiosError(error)) {
        const messages = error.response?.data?.message;

        const errorMessage = Array.isArray(messages)
          ? messages[0]
          : typeof messages === "string"
            ? messages
            : "Error al guardar la asignación.";

        toast.error(errorMessage);
      } else {
        toast.error("Ocurrió un error. Inténtalo nuevamente.");
      }
    },
  });

  const onSubmit = (data: FormValues) => {
    if (isEdit) {
      const potreroValido = potrerosOpciones.some(
        (p) => p.id === data.potreroId,
      );

      if (!potreroValido) {
        toast.error("El potrero debe pertenecer a la finca del animal.");
        return;
      }
    } else if (data.animalesIds.length === 0) {
      toast.error("Debes seleccionar al menos un animal.");
      return;
    }
    mutation.mutate(data);
  };

  const todosSeleccionados =
    animalesFiltrados.length > 0 &&
    animalesFiltrados.every((animal) => animalesIds.includes(animal.id));

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="rounded-lg bg-teal-50 p-2 text-teal-700">
            <MapPin className="h-5 w-5" />
          </div>

          <div>
            <h3 className="text-sm font-semibold">
              Información de la asignación
            </h3>
            <p className="text-xs text-muted-foreground">
              Selecciona la finca y el potrero donde estarán los animales.
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label className="text-sm font-medium">
              Finca <span className="text-destructive">*</span>
            </label>

            <Controller
              name="fincaId"
              control={control}
              rules={{ required: "Debes seleccionar una finca." }}
              render={({ field }) => (
                <Select
                  value={field.value}
                  onValueChange={handleFincaChange}
                  disabled={isEdit}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccionar finca" />
                  </SelectTrigger>

                  <SelectContent>
                    {listaFincas.map((finca) => (
                      <SelectItem key={finca.id} value={finca.id}>
                        {finca.nombre_finca}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />

            {isEdit && (
              <p className="text-xs text-muted-foreground">
                La finca no se puede modificar al editar una asignación. El
                nuevo potrero debe pertenecer a esta finca.
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">
              Potrero <span className="text-destructive">*</span>
            </label>

            <Controller
              name="potreroId"
              control={control}
              rules={{ required: "Debes seleccionar un potrero." }}
              render={({ field }) => (
                <Select
                  key={`${fincaId}-${potrerosOpciones.length}`}
                  value={field.value}
                  onValueChange={field.onChange}
                  disabled={!fincaId}
                >
                  <SelectTrigger>
                    <SelectValue
                      placeholder={
                        fincaId
                          ? "Seleccionar potrero"
                          : "Primero selecciona una finca"
                      }
                    />
                  </SelectTrigger>

                  <SelectContent>
                    {potrerosOpciones && potrerosOpciones.length > 0 ? (
                      potrerosOpciones.map((potrero) => (
                        <SelectItem key={potrero.id} value={potrero.id}>
                          {potrero.nombre}
                          {potrero.id === asignacion?.potreroId
                            ? " (actual)"
                            : ""}
                        </SelectItem>
                      ))
                    ) : (
                      <p>No se encontraron potreros</p>
                    )}
                  </SelectContent>
                </Select>
              )}
            />

            {errors.potreroId && (
              <p className="text-xs text-destructive">
                {errors.potreroId.message}
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="space-y-4 border-t pt-5">
        <div className="flex items-center gap-2">
          <div className="rounded-lg bg-blue-50 p-2 text-blue-700">
            <Users className="h-5 w-5" />
          </div>

          <div>
            <h3 className="text-sm font-semibold">
              {isEdit ? "Animal asignado" : "Selección de animales"}
            </h3>

            <p className="text-xs text-muted-foreground">
              {isEdit
                ? "Estás editando la asignación de este animal."
                : "Puedes seleccionar un animal individual o varios animales para asignarlos por lote."}
            </p>
          </div>
        </div>

        {!fincaId ? (
          <div className="rounded-lg border border-dashed p-6 text-center">
            <MapPin className="mx-auto mb-2 h-7 w-7 text-muted-foreground" />
            <p className="text-sm font-medium">Selecciona una finca primero</p>
            <p className="text-xs text-muted-foreground">
              Aquí aparecerán los animales registrados en esa finca.
            </p>
          </div>
        ) : isEdit ? (
          <div className="rounded-lg border bg-muted/30 p-4">
            <p className="text-xs text-muted-foreground">Animal</p>

            <p className="text-sm font-semibold">
              {animalEdicion?.nombre_animal || "Animal sin nombre"}
            </p>

            <p className="text-xs text-muted-foreground">
              ID: {animalEdicion?.identificador ?? "—"}
              {animalEdicion?.sexo ? ` · ${animalEdicion.sexo}` : ""}
            </p>

            <p className="mt-2 text-xs text-muted-foreground">
              El animal no se puede cambiar. Solo puedes moverlo a otro potrero
              de su finca o modificar las fechas y observaciones.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

              <Input
                value={busquedaAnimal}
                onChange={(e) => setBusquedaAnimal(e.target.value)}
                placeholder="Buscar por nombre o identificador..."
                className="pl-9"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border bg-muted/30 p-3">
              <div>
                <p className="text-sm font-medium">Animales seleccionados</p>
                <p className="text-xs text-muted-foreground">
                  {animalesIds.length} animal(es)
                </p>
              </div>

              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={seleccionarTodos}
                disabled={animalesFiltrados.length === 0}
              >
                {todosSeleccionados
                  ? "Deseleccionar visibles"
                  : "Seleccionar visibles"}
              </Button>
            </div>

            <div className="max-h-64 overflow-y-auto rounded-lg border">
              {animalesFiltrados.length > 0 ? (
                <div className="divide-y">
                  {animalesFiltrados.map((animal) => {
                    const seleccionado = animalesIds.includes(animal.id);

                    return (
                      <label
                        key={animal.id}
                        className={`flex cursor-pointer items-center gap-3 p-3 transition-colors hover:bg-muted/50 ${
                          seleccionado ? "bg-teal-50/70" : ""
                        }`}
                      >
                        <Checkbox
                          checked={seleccionado}
                          onCheckedChange={(checked) =>
                            handleSeleccionAnimal(animal.id, checked === true)
                          }
                        />

                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-medium">
                            {animal.nombre_animal || "Animal sin nombre"}
                          </p>

                          <p className="text-xs text-muted-foreground">
                            ID: {animal.identificador} · {animal.sexo}
                          </p>
                        </div>

                        {seleccionado && (
                          <span className="text-xs font-medium text-teal-700">
                            Seleccionado
                          </span>
                        )}
                      </label>
                    );
                  })}
                </div>
              ) : (
                <div className="p-6 text-center">
                  <Users className="mx-auto mb-2 h-7 w-7 text-muted-foreground" />
                  <p className="text-sm font-medium">
                    No se encontraron animales
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Verifica que existan animales registrados en esta finca.
                  </p>
                </div>
              )}
            </div>

            {animalesIds.length === 0 && (
              <p className="text-xs text-muted-foreground">
                Selecciona al menos un animal para continuar.
              </p>
            )}
          </div>
        )}
      </section>

      <section className="space-y-4 border-t pt-5">
        <div className="flex items-center gap-2">
          <div className="rounded-lg bg-amber-50 p-2 text-amber-700">
            <CalendarDays className="h-5 w-5" />
          </div>

          <div>
            <h3 className="text-sm font-semibold">Periodo de ocupación</h3>
            <p className="text-xs text-muted-foreground">
              Registra las fechas de entrada y salida del potrero.
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label className="text-sm font-medium">
              Fecha de entrada <span className="text-destructive">*</span>
            </label>

            <Input
              type="date"
              {...register("fecha_entrada", {
                required: "La fecha de entrada es obligatoria.",
              })}
            />

            {errors.fecha_entrada && (
              <p className="text-xs text-destructive">
                {errors.fecha_entrada.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Fecha de salida</label>

            <Input type="date" {...register("fecha_salida")} />

            <p className="text-xs text-muted-foreground">
              Déjala vacía si los animales permanecen en el potrero.
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-2 border-t pt-5">
        <label className="text-sm font-medium">Observaciones</label>

        <Textarea
          placeholder="Agrega información sobre esta asignación..."
          rows={3}
          {...register("observaciones")}
        />
      </section>

      <div className="flex items-center gap-3 rounded-lg border p-3">
        <Controller
          name="activo"
          control={control}
          render={({ field }) => (
            <Checkbox
              checked={field.value}
              onCheckedChange={(checked) => field.onChange(checked === true)}
            />
          )}
        />

        <div>
          <p className="text-sm font-medium">Asignación activa</p>
          <p className="text-xs text-muted-foreground">
            Indica si esta asignación se encuentra vigente.
          </p>
        </div>
      </div>

      <div className="flex flex-col-reverse gap-2 border-t pt-4 sm:flex-row sm:justify-end">
        <Button
          type="button"
          variant="outline"
          onClick={onClose}
          disabled={mutation.isPending}
        >
          <X className="mr-2 h-4 w-4" />
          Cancelar
        </Button>

        <Button
          type="submit"
          disabled={mutation.isPending}
          className="bg-[#0B2545] hover:bg-[#16385f]"
        >
          {mutation.isPending ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Save className="mr-2 h-4 w-4" />
          )}

          {mutation.isPending
            ? "Guardando..."
            : isEdit
              ? "Actualizar asignación"
              : "Registrar asignación"}
        </Button>
      </div>
    </form>
  );
};

export default FormPotrerosAsignacion;
