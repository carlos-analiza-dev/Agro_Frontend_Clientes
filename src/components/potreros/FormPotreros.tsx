"use client";

import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { Finca } from "@/api/fincas/interfaces/response-fincasByPropietario.interface";
import { CreatePotreroInterface } from "@/api/potreros/interfaces/crete-potrero.interface";
import { ingresarPotrero } from "@/api/potreros/accions/ingresar-potrero";
import { editarPotrero } from "@/api/potreros/accions/editar-potrero";

import { EstadoPotrero } from "@/interfaces/enums/potreros/estado-potrero.enum";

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

import { Loader2, Save } from "lucide-react";
import dynamic from "next/dynamic";
import { Potrero } from "@/api/potreros/interfaces/obtener-potreros.interface";
import { isAxiosError } from "axios";
import { toast } from "react-toastify";
import { useTranslations } from "next-intl";

interface Props {
  fincas: Finca[] | undefined;
  potrero?: Potrero;
  onSuccess?: () => void;
  onClose: () => void;
  isEdit?: boolean;
}

const PotreroMapa = dynamic(() => import("@/components/potreros/PotreroMapa"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[400px] items-center justify-center rounded-xl border">
      Cargando mapa...
    </div>
  ),
});

const FormPotreros = ({
  fincas,
  potrero,
  onSuccess,
  onClose,
  isEdit,
}: Props) => {
  const t = useTranslations("formPotreros");
  const queryClient = useQueryClient();

  const esEdicion = Boolean(potrero?.id);

  const {
    register,
    reset,
    handleSubmit,
    control,
    watch,
    setValue,
    formState: { errors },
  } = useForm<CreatePotreroInterface>({
    defaultValues: {
      nombre: "",
      descripcion: "",
      fincaId: "",
      area_hectareas: 0,
      tipo_pastura: "",
      capacidad_carga: undefined,
      unidad_capacidad: "UA",
      dias_descanso_recomendado: undefined,
      estado: EstadoPotrero.DISPONIBLE,
      geometria: undefined,
      marcadores: [],
      observaciones: "",
      activo: true,
    },
  });

  const geometria = watch("geometria");
  const marcadores = watch("marcadores") ?? [];

  const fincaIdSeleccionada = watch("fincaId");

  const fincaSeleccionada = fincas?.find(
    (finca) => finca.id === fincaIdSeleccionada,
  );

  useEffect(() => {
    if (potrero) {
      reset({
        nombre: potrero.nombre,
        descripcion: potrero.descripcion ?? "",
        fincaId: potrero.fincaId,
        area_hectareas: Number(potrero.area_hectareas),
        tipo_pastura: potrero.tipo_pastura ?? "",
        capacidad_carga:
          potrero.capacidad_carga != null
            ? Number(potrero.capacidad_carga)
            : undefined,
        unidad_capacidad: potrero.unidad_capacidad ?? "UA",
        dias_descanso_recomendado:
          potrero.dias_descanso_recomendado ?? undefined,
        estado: potrero.estado ?? EstadoPotrero.DISPONIBLE,
        observaciones: potrero.observaciones ?? "",
        activo: potrero.activo ?? true,
        geometria: potrero.geometria ?? undefined,
        marcadores: potrero.marcadores ?? [],
      });
    } else {
      reset({
        nombre: "",
        descripcion: "",
        fincaId: "",
        area_hectareas: undefined,
        tipo_pastura: "",
        capacidad_carga: undefined,
        unidad_capacidad: "UA",
        dias_descanso_recomendado: undefined,
        estado: EstadoPotrero.DISPONIBLE,
        geometria: undefined,
        marcadores: [],
        observaciones: "",
        activo: true,
      });
    }
  }, [potrero, reset]);

  const mutation = useMutation({
    mutationFn: (data: CreatePotreroInterface) => {
      if (esEdicion && potrero?.id) {
        return editarPotrero(potrero.id, data);
      }

      return ingresarPotrero(data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["potreros"],
      });

      queryClient.invalidateQueries({
        queryKey: ["potreros-finca"],
      });

      queryClient.invalidateQueries({
        queryKey: ["asignacion-potreros"],
      });

      queryClient.invalidateQueries({
        queryKey: ["estadisticas-potreros"],
      });

      reset();
      onSuccess?.();
      toast.success(t("toasts.success"));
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

  const onSubmit = (data: CreatePotreroInterface) => {
    mutation.mutate(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="space-y-4">
        <div>
          <h3 className="font-semibold text-sm">{t("general.title")}</h3>
          <p className="text-xs text-muted-foreground">
            {t("general.description")}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label className="text-sm font-medium">
              {t("general.nameLabel")}
            </label>

            <Input
              placeholder={t("general.namePlaceholder")}
              {...register("nombre", {
                required: t("validation.nameRequired"),
                maxLength: {
                  value: 150,
                  message: t("validation.nameMaxLength"),
                },
              })}
            />

            {errors.nombre && (
              <p className="text-xs text-destructive">
                {errors.nombre.message}
              </p>
            )}
          </div>

          {!isEdit && (
            <div className="space-y-2">
              <label className="text-sm font-medium">
                {t("general.farmLabel")}
              </label>

              <Controller
                name="fincaId"
                control={control}
                rules={{ required: t("validation.farmRequired") }}
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger>
                      <SelectValue placeholder={t("general.farmPlaceholder")} />
                    </SelectTrigger>

                    <SelectContent>
                      {fincas?.map((finca) => (
                        <SelectItem key={finca.id} value={finca.id}>
                          {finca.nombre_finca}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />

              {errors.fincaId && (
                <p className="text-xs text-destructive">
                  {errors.fincaId.message}
                </p>
              )}
            </div>
          )}
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">
            {t("general.descriptionLabel")}
          </label>

          <Textarea
            placeholder={t("general.descriptionPlaceholder")}
            {...register("descripcion")}
          />
        </div>
      </div>

      <div className="space-y-4 border-t pt-6">
        <div>
          <h3 className="text-lg font-semibold">{t("map.title")}</h3>
          <p className="text-sm text-muted-foreground">
            {t("map.description")}
          </p>
        </div>

        <PotreroMapa
          geometria={geometria}
          marcadores={marcadores}
          centro={{
            latitud: fincaSeleccionada?.latitud,
            longitud: fincaSeleccionada?.longitud,
            nombre: fincaSeleccionada?.nombre_finca,
          }}
          fincaId={fincaIdSeleccionada}
          potreroId={potrero?.id}
          onGeometriaChange={(value) =>
            setValue("geometria", value, {
              shouldDirty: true,
              shouldValidate: true,
            })
          }
          onMarcadoresChange={(value) =>
            setValue("marcadores", value, {
              shouldDirty: true,
              shouldValidate: true,
            })
          }
        />
      </div>

      <div className="space-y-4">
        <div>
          <h3 className="font-semibold text-sm">{t("land.title")}</h3>
          <p className="text-xs text-muted-foreground">
            {t("land.description")}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label className="text-sm font-medium">{t("land.areaLabel")}</label>

            <Input
              type="number"
              step="0.01"
              min="0.01"
              placeholder={t("land.areaPlaceholder")}
              {...register("area_hectareas", {
                required: t("validation.areaRequired"),
                valueAsNumber: true,
                min: {
                  value: 0.01,
                  message: t("validation.areaMin"),
                },
              })}
            />

            {errors.area_hectareas && (
              <p className="text-xs text-destructive">
                {errors.area_hectareas.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">
              {t("land.pastureLabel")}
            </label>

            <Input
              placeholder={t("land.pasturePlaceholder")}
              {...register("tipo_pastura")}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">
              {t("land.capacityLabel")}
            </label>

            <Input
              type="number"
              min="0"
              step="0.01"
              placeholder={t("land.capacityPlaceholder")}
              {...register("capacidad_carga", {
                setValueAs: (value) =>
                  value === "" ? undefined : Number(value),
                min: {
                  value: 0,
                  message: t("validation.capacityMin"),
                },
              })}
            />

            {errors.capacidad_carga && (
              <p className="text-xs text-destructive">
                {errors.capacidad_carga.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">
              {t("land.capacityUnitLabel")}
            </label>

            <Controller
              name="unidad_capacidad"
              control={control}
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger>
                    <SelectValue
                      placeholder={t("land.capacityUnitPlaceholder")}
                    />
                  </SelectTrigger>

                  <SelectContent>
                    <SelectItem value="UA">{t("land.units.UA")}</SelectItem>
                    <SelectItem value="ANIMALES">
                      {t("land.units.ANIMALES")}
                    </SelectItem>
                    <SelectItem value="UGM">{t("land.units.UGM")}</SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">
              {t("land.restDaysLabel")}
            </label>

            <Input
              type="number"
              min="0"
              placeholder={t("land.restDaysPlaceholder")}
              {...register("dias_descanso_recomendado", {
                setValueAs: (value) =>
                  value === "" ? undefined : Number(value),
                min: {
                  value: 0,
                  message: t("validation.restDaysMin"),
                },
              })}
            />

            {errors.dias_descanso_recomendado && (
              <p className="text-xs text-destructive">
                {errors.dias_descanso_recomendado.message}
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <h3 className="font-semibold text-sm">{t("status.title")}</h3>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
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
                    <SelectItem value={EstadoPotrero.DISPONIBLE}>
                      {t("status.estados.DISPONIBLE")}
                    </SelectItem>
                    <SelectItem value={EstadoPotrero.OCUPADO}>
                      {t("status.estados.OCUPADO")}
                    </SelectItem>
                    <SelectItem value={EstadoPotrero.DESCANSO}>
                      {t("status.estados.DESCANSO")}
                    </SelectItem>
                    <SelectItem value={EstadoPotrero.MANTENIMIENTO}>
                      {t("status.estados.MANTENIMIENTO")}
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

            <Input
              placeholder={t("status.observationsPlaceholder")}
              {...register("observaciones")}
            />
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-3 border-t pt-4">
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
        <Button
          type="button"
          variant="outline"
          onClick={onClose}
          disabled={mutation.isPending}
        >
          {t("buttons.cancel")}
        </Button>
      </div>

      {mutation.isError && (
        <p className="text-sm text-destructive">{t("errorSave")}</p>
      )}
    </form>
  );
};

export default FormPotreros;
