"use client";

import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { toast } from "react-toastify";
import { editarRotacion } from "@/api/potreros-rotaciones/accions/editar-rotacion";
import { ingresarRotacion } from "@/api/potreros-rotaciones/accions/ingresar-rotacion";
import { CreatePotrerosRotacioneInterface } from "@/api/potreros-rotaciones/interfaces/create-rotacion-potrero.interface";
import { Rotacione } from "@/api/potreros-rotaciones/interfaces/response-potreros-rotaciones.interface";
import { EstadoRotacion } from "@/interfaces/enums/rotaciones-potreros/estados-rotacion-potreros.enum";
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

import {
  CalendarDays,
  ChevronDown,
  Fence,
  Loader2,
  PawPrint,
  Save,
  Sprout,
} from "lucide-react";
import useGetPotreros from "@/hooks/potreros/useGetPotreros";
import { Potrero } from "@/api/potreros/interfaces/obtener-potreros.interface";
import { useTranslations } from "next-intl";

interface Props {
  onClose: () => void;
  rotacion?: Rotacione | undefined;
  onSuccess: () => void;
  isEdit?: boolean;
}

const FormPotrerosRotacion = ({
  rotacion,
  onSuccess,
  onClose,
  isEdit,
}: Props) => {
  const t = useTranslations("formPotrerosRotacion");
  const queryClient = useQueryClient();
  const [offset, setOffset] = useState(1);
  const [potrerosCargados, setPotrerosCargados] = useState<Potrero[]>([]);
  const esEdicion = Boolean(isEdit && rotacion?.id);
  const limit = 5;

  const { data: potreros, isFetching } = useGetPotreros({
    limit,
    offset,
  });
  const {
    register,
    reset,
    handleSubmit,
    control,
    getValues,
    formState: { errors },
  } = useForm<CreatePotrerosRotacioneInterface>({
    defaultValues: {
      potreroId: "",
      fecha_inicio: "",
      fecha_fin: "",
      dias_descanso: undefined,
      cantidad_animales: 0,
      estado: EstadoRotacion.PROGRAMADA,
      observaciones: "",
    },
  });

  useEffect(() => {
    if (rotacion && esEdicion) {
      reset({
        potreroId: rotacion.potreroId,
        fecha_inicio: rotacion.fecha_inicio?.slice(0, 10) ?? "",
        fecha_fin: rotacion.fecha_fin?.slice(0, 10) ?? "",
        dias_descanso: rotacion.dias_descanso ?? undefined,
        cantidad_animales: rotacion.cantidad_animales ?? 0,
        estado: rotacion.estado ?? EstadoRotacion.PROGRAMADA,
        observaciones: rotacion.observaciones ?? "",
      });
    } else {
      reset({
        potreroId: "",
        fecha_inicio: "",
        fecha_fin: "",
        dias_descanso: undefined,
        cantidad_animales: 0,
        estado: EstadoRotacion.PROGRAMADA,
        observaciones: "",
      });
    }
  }, [rotacion, esEdicion, reset]);

  useEffect(() => {
    if (!potreros?.data) return;

    setPotrerosCargados((anteriores) => {
      if (offset === 1) {
        return potreros.data;
      }

      const idsExistentes = new Set(anteriores.map((potrero) => potrero.id));

      const nuevos = potreros.data.filter(
        (potrero) => !idsExistentes.has(potrero.id),
      );

      return [...anteriores, ...nuevos];
    });
  }, [potreros?.data, offset]);

  const hayMasPotreros =
    (potreros?.offset ?? offset) < (potreros?.totalPages ?? 0);

  useEffect(() => {
    if (!esEdicion || !rotacion?.potreroId) return;

    setPotrerosCargados((anteriores) => {
      const yaExiste = anteriores.some(
        (potrero) => potrero.id === rotacion.potreroId,
      );

      if (yaExiste) return anteriores;

      if (rotacion.potrero) {
        return [rotacion.potrero as Potrero, ...anteriores];
      }

      return anteriores;
    });
  }, [esEdicion, rotacion, potrerosCargados.length]);

  const mutation = useMutation({
    mutationFn: (data: CreatePotrerosRotacioneInterface) => {
      if (esEdicion && rotacion?.id) {
        return editarRotacion(rotacion.id, data);
      }

      return ingresarRotacion(data);
    },

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["potreros-rotaciones"],
      });

      queryClient.invalidateQueries({
        queryKey: ["estadisticas-potreros"],
      });

      queryClient.invalidateQueries({
        queryKey: ["potreros"],
      });

      reset();
      onSuccess();
      onClose();

      toast.success(
        esEdicion ? t("toasts.updateSuccess") : t("toasts.createSuccess"),
      );
    },

    onError: (error) => {
      if (isAxiosError(error)) {
        const messages = error.response?.data?.message;

        const errorMessage = Array.isArray(messages)
          ? messages[0]
          : typeof messages === "string"
            ? messages
            : t("toasts.errorDefault");

        toast.error(errorMessage);
      } else {
        toast.error(t("toasts.errorGeneric"));
      }
    },
  });

  const onSubmit = (data: CreatePotrerosRotacioneInterface) => {
    const datos = {
      ...data,
      potreroId: esEdicion ? rotacion!.potreroId : data.potreroId,
    };

    mutation.mutate(datos);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="space-y-4">
        <div>
          <h3 className="text-sm font-semibold">{t("general.title")}</h3>
          <p className="text-xs text-muted-foreground">
            {t("general.description")}
          </p>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">
            {t("general.paddockLabel")}
          </label>

          <Controller
            name="potreroId"
            control={control}
            rules={{
              required: esEdicion ? false : t("validation.paddockRequired"),
            }}
            render={({ field }) => (
              <Select
                value={field.value}
                onValueChange={field.onChange}
                disabled={esEdicion}
              >
                <SelectTrigger>
                  <SelectValue placeholder={t("general.paddockPlaceholder")} />
                </SelectTrigger>

                <SelectContent>
                  {potrerosCargados
                    .filter(
                      (potrero) =>
                        potrero.activo || potrero.id === rotacion?.potreroId,
                    )
                    .map((potrero) => (
                      <SelectItem key={potrero.id} value={potrero.id}>
                        {potrero.nombre}
                      </SelectItem>
                    ))}

                  {isFetching && (
                    <div className="flex items-center justify-center gap-2 py-3 text-xs text-muted-foreground">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      {t("general.loadingPaddocks")}
                    </div>
                  )}

                  {hayMasPotreros && !isFetching && (
                    <div className="border-t p-2">
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="w-full gap-2 text-[#0D9488] hover:bg-teal-50 hover:text-teal-700"
                        onPointerDown={(event) => event.preventDefault()}
                        onClick={() => setOffset((prev) => prev + 1)}
                      >
                        <ChevronDown className="h-4 w-4" />
                        {t("general.loadMore")}
                      </Button>
                    </div>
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

          {esEdicion && (
            <p className="text-xs text-muted-foreground">
              {t("general.cannotChangePaddock")}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-4 border-t pt-5">
        <div>
          <h3 className="flex items-center gap-2 text-sm font-semibold">
            <CalendarDays className="h-4 w-4 text-[#0D9488]" />
            {t("schedule.title")}
          </h3>
          <p className="text-xs text-muted-foreground">
            {t("schedule.description")}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label className="text-sm font-medium">
              {t("schedule.startLabel")}
            </label>

            <Input
              type="date"
              {...register("fecha_inicio", {
                required: t("validation.startRequired"),
                validate: (value) => {
                  const fechaFin = getValues("fecha_fin");

                  if (fechaFin && value > fechaFin) {
                    return t("validation.startAfterEnd");
                  }

                  return true;
                },
              })}
            />

            {errors.fecha_inicio && (
              <p className="text-xs text-destructive">
                {errors.fecha_inicio.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">
              {t("schedule.endLabel")}
            </label>

            <Input
              type="date"
              {...register("fecha_fin", {
                required: t("validation.endRequired"),
                validate: (value) => {
                  const fechaInicio = getValues("fecha_inicio");

                  if (fechaInicio && value < fechaInicio) {
                    return t("validation.endBeforeStart");
                  }

                  return true;
                },
              })}
            />

            {errors.fecha_fin && (
              <p className="text-xs text-destructive">
                {errors.fecha_fin.message}
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="space-y-4 border-t pt-5">
        <div>
          <h3 className="flex items-center gap-2 text-sm font-semibold">
            <Sprout className="h-4 w-4 text-[#0D9488]" />
            {t("livestock.title")}
          </h3>
          <p className="text-xs text-muted-foreground">
            {t("livestock.description")}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-medium">
              <PawPrint className="h-4 w-4 text-muted-foreground" />
              {t("livestock.animalCountLabel")}
            </label>

            <Input
              type="number"
              min="0"
              step="1"
              placeholder={t("livestock.animalCountPlaceholder")}
              {...register("cantidad_animales", {
                setValueAs: (value) => (value === "" ? 0 : Number(value)),
                min: {
                  value: 0,
                  message: t("validation.animalCountMin"),
                },
                validate: (value) =>
                  Number.isInteger(value) || t("validation.animalCountInteger"),
              })}
            />

            {errors.cantidad_animales && (
              <p className="text-xs text-destructive">
                {errors.cantidad_animales.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-medium">
              <Sprout className="h-4 w-4 text-muted-foreground" />
              {t("livestock.restDaysLabel")}
            </label>

            <Input
              type="number"
              min="0"
              step="1"
              placeholder={t("livestock.restDaysPlaceholder")}
              {...register("dias_descanso", {
                setValueAs: (value) =>
                  value === "" ? undefined : Number(value),
                min: {
                  value: 0,
                  message: t("validation.restDaysMin"),
                },
                validate: (value) =>
                  value === undefined ||
                  Number.isInteger(value) ||
                  t("validation.restDaysInteger"),
              })}
            />

            {errors.dias_descanso && (
              <p className="text-xs text-destructive">
                {errors.dias_descanso.message}
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="space-y-4 border-t pt-5">
        <div>
          <h3 className="flex items-center gap-2 text-sm font-semibold">
            <Fence className="h-4 w-4 text-[#0D9488]" />
            {t("status.title")}
          </h3>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">
            {t("status.statusLabel")}
          </label>

          <Controller
            name="estado"
            control={control}
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger>
                  <SelectValue placeholder={t("status.statusPlaceholder")} />
                </SelectTrigger>

                <SelectContent>
                  <SelectItem value={EstadoRotacion.PROGRAMADA}>
                    {t("status.estados.programada")}
                  </SelectItem>

                  <SelectItem value={EstadoRotacion.EN_CURSO}>
                    {t("status.estados.enCurso")}
                  </SelectItem>

                  <SelectItem value={EstadoRotacion.COMPLETADA}>
                    {t("status.estados.completada")}
                  </SelectItem>

                  <SelectItem value={EstadoRotacion.CANCELADA}>
                    {t("status.estados.cancelada")}
                  </SelectItem>
                </SelectContent>
              </Select>
            )}
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">
            {t("status.observationsLabel")}
          </label>

          <Textarea
            placeholder={t("status.observationsPlaceholder")}
            rows={3}
            maxLength={2000}
            {...register("observaciones")}
          />

          {errors.observaciones && (
            <p className="text-xs text-destructive">
              {errors.observaciones.message}
            </p>
          )}
        </div>
      </div>

      <div className="flex justify-end gap-3 border-t pt-4">
        <Button
          type="button"
          variant="outline"
          onClick={onClose}
          disabled={mutation.isPending}
        >
          {t("buttons.cancel")}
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
            ? t("buttons.saving")
            : esEdicion
              ? t("buttons.update")
              : t("buttons.register")}
        </Button>
      </div>
    </form>
  );
};

export default FormPotrerosRotacion;
