"use client";

import { useEffect, useMemo } from "react";
import { useForm, Controller } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { toast } from "react-toastify";

import {
  ArrowRightLeft,
  CalendarDays,
  Fence,
  Loader2,
  MapPin,
  Save,
  X,
} from "lucide-react";

import { PotreroAsignacion } from "@/api/potreros-asignaciones/interface/response-asignacion-potreros.interfaces";
import useGetPotrerosByFinca from "@/hooks/potreros/useGetPotrerosByFinca";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { editarAsignacionPotrero } from "@/api/potreros-asignaciones/accions/editar-asignacion";

interface Props {
  asignacion: PotreroAsignacion;
  onClose: () => void;
  onSuccess: () => void;
}

interface FormValues {
  nuevoPotreroId: string;
  fecha_traslado: string;
  observaciones: string;
}

const obtenerFechaActual = () => {
  const fecha = new Date();
  const year = fecha.getFullYear();
  const month = String(fecha.getMonth() + 1).padStart(2, "0");
  const day = String(fecha.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const FormCambiarPotrero = ({ asignacion, onClose, onSuccess }: Props) => {
  const queryClient = useQueryClient();

  const fincaId = asignacion.potrero?.fincaId ?? "";

  const { data: potrerosData, isLoading: isLoadingPotreros } =
    useGetPotrerosByFinca(fincaId);

  const listaPotreros = potrerosData?.data ?? [];

  const potrerosDestino = useMemo(
    () =>
      listaPotreros.filter((potrero) => potrero.id !== asignacion.potreroId),
    [listaPotreros, asignacion.potreroId],
  );

  const {
    control,
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      nuevoPotreroId: "",
      fecha_traslado: obtenerFechaActual(),
      observaciones: "",
    },
  });

  useEffect(() => {
    reset({
      nuevoPotreroId: "",
      fecha_traslado: obtenerFechaActual(),
      observaciones: "",
    });
  }, [asignacion.id, reset]);

  const mutation = useMutation({
    mutationFn: (data: FormValues) =>
      editarAsignacionPotrero(asignacion.id, {
        potreroId: data.nuevoPotreroId,
        fecha_entrada: data.fecha_traslado,
        observaciones: data.observaciones || undefined,
      }),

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

      queryClient.invalidateQueries({
        queryKey: ["potreros-rotaciones"],
      });

      toast.success("Animal trasladado correctamente.");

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
            : "Error al cambiar el potrero.";

        toast.error(errorMessage);
      } else {
        toast.error("Ocurrió un error. Inténtalo nuevamente.");
      }
    },
  });

  const onSubmit = (data: FormValues) => {
    if (!fincaId) {
      toast.error("No se pudo identificar la finca del animal.");
      return;
    }

    const destinoValido = potrerosDestino.some(
      (potrero) => potrero.id === data.nuevoPotreroId,
    );

    if (!destinoValido) {
      toast.error("Selecciona un potrero válido de la misma finca.");
      return;
    }

    if (data.fecha_traslado < asignacion.fecha_entrada.slice(0, 10)) {
      toast.error(
        "La fecha del traslado no puede ser anterior a la fecha de entrada.",
      );
      return;
    }

    if (
      asignacion.fecha_salida &&
      data.fecha_traslado > asignacion.fecha_salida.slice(0, 10)
    ) {
      toast.error(
        "La fecha del traslado no puede ser posterior a la fecha de salida.",
      );
      return;
    }

    mutation.mutate(data);
  };

  const nombreAnimal =
    asignacion.animal?.nombre_animal?.trim() || "Animal sin nombre";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <div className="rounded-lg bg-teal-50 p-2 text-teal-700">
            <ArrowRightLeft className="h-5 w-5" />
          </div>

          <div>
            <h3 className="text-sm font-semibold">Información del traslado</h3>
            <p className="text-xs text-muted-foreground">
              Selecciona el nuevo potrero al que trasladarás el animal.
            </p>
          </div>
        </div>

        <div className="rounded-lg border bg-muted/30 p-4 space-y-2">
          <div>
            <p className="text-xs text-muted-foreground">Animal</p>
            <p className="font-semibold">{nombreAnimal}</p>
            <p className="text-xs text-muted-foreground">
              Identificador: {asignacion.animal?.identificador ?? "N/A"}
              {asignacion.animal?.sexo ? ` · ${asignacion.animal.sexo}` : ""}
            </p>
          </div>

          <div className="border-t pt-2">
            <p className="text-xs text-muted-foreground">Potrero actual</p>
            <div className="flex items-center gap-2">
              <Fence className="h-4 w-4 text-muted-foreground" />
              <p className="text-sm font-medium">
                {asignacion.potrero?.nombre ?? "Sin potrero"}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-2 border-t pt-5">
        <label className="text-sm font-medium">
          Nuevo potrero <span className="text-destructive">*</span>
        </label>

        <Controller
          name="nuevoPotreroId"
          control={control}
          rules={{ required: "Debes seleccionar el potrero de destino." }}
          render={({ field }) => (
            <Select
              value={field.value}
              onValueChange={field.onChange}
              disabled={isLoadingPotreros || !fincaId}
            >
              <SelectTrigger>
                <SelectValue
                  placeholder={
                    isLoadingPotreros
                      ? "Cargando potreros..."
                      : "Seleccionar nuevo potrero"
                  }
                />
              </SelectTrigger>

              <SelectContent>
                {potrerosDestino.length > 0 ? (
                  potrerosDestino.map((potrero) => (
                    <SelectItem key={potrero.id} value={potrero.id}>
                      {potrero.nombre}
                    </SelectItem>
                  ))
                ) : (
                  <div className="p-3 text-sm text-muted-foreground">
                    No hay otros potreros disponibles en esta finca.
                  </div>
                )}
              </SelectContent>
            </Select>
          )}
        />

        {errors.nuevoPotreroId && (
          <p className="text-xs text-destructive">
            {errors.nuevoPotreroId.message}
          </p>
        )}

        <p className="text-xs text-muted-foreground">
          Solo puedes trasladar el animal a otro potrero de la misma finca.
        </p>
      </section>

      <section className="space-y-4 border-t pt-5">
        <div className="flex items-center gap-2">
          <CalendarDays className="h-5 w-5 text-muted-foreground" />
          <h3 className="text-sm font-semibold">Fecha del traslado</h3>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">
            Fecha de movimiento <span className="text-destructive">*</span>
          </label>

          <Input
            type="date"
            {...register("fecha_traslado", {
              required: "La fecha del traslado es obligatoria.",
            })}
          />

          {errors.fecha_traslado && (
            <p className="text-xs text-destructive">
              {errors.fecha_traslado.message}
            </p>
          )}
        </div>
      </section>

      <section className="space-y-2 border-t pt-5">
        <label className="text-sm font-medium">Observaciones</label>

        <Textarea
          rows={3}
          placeholder="Motivo del traslado, condición del pasto u otras observaciones..."
          {...register("observaciones")}
        />
      </section>

      <div className="rounded-lg border border-blue-200 bg-blue-50 p-3">
        <div className="flex items-start gap-2">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
          <p className="text-xs text-blue-900">
            Al confirmar, se finalizará la asignación actual y se registrará una
            nueva asignación para este animal en el potrero de destino. El
            historial anterior se conservará.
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
          disabled={
            mutation.isPending ||
            isLoadingPotreros ||
            potrerosDestino.length === 0
          }
          className="bg-[#0B2545] hover:bg-[#16385f]"
        >
          {mutation.isPending ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Save className="mr-2 h-4 w-4" />
          )}

          {mutation.isPending ? "Procesando traslado..." : "Confirmar traslado"}
        </Button>
      </div>
    </form>
  );
};

export default FormCambiarPotrero;
