"use client";

import { ingresarDesteteAnimal } from "@/api/destetes/accions/ingresar-destete";
import { CreateDesteteAnimalInterface } from "@/api/destetes/interfaces/create-destete-animal.interface";
import useGetAnimalesPropietario from "@/hooks/animales/useGetAnimalesPropietario";
import {
  EstadoDestete,
  TipoDestete,
} from "@/interfaces/enums/destetes/destetes.enum";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

import {
  Baby,
  CalendarDays,
  CheckCircle2,
  Loader2,
  PawPrint,
  Search,
  X,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { Animal } from "@/api/animales/interfaces/response-animales.interface";
import { ESPECIES_EXCLUIDAS } from "@/helpers/data/especies/especiesData";
import { Destete } from "@/api/destetes/interfaces/obtener-destetes.interface";
import { editarDesteteAnimal } from "@/api/destetes/accions/editar-destete";
import { useTranslations } from "next-intl";

interface Props {
  onSuccess?: () => void;
  onClose: () => void;
  isEdit: boolean;
  destete: Destete | undefined;
}

const FormAddDestete = ({ onSuccess, destete, isEdit, onClose }: Props) => {
  const t = useTranslations("formAddDestete");
  const queryClient = useQueryClient();

  const [busquedaAnimal, setBusquedaAnimal] = useState("");
  const [mostrarAnimales, setMostrarAnimales] = useState(false);
  const [errorGeneral, setErrorGeneral] = useState("");

  const {
    register,
    reset,
    handleSubmit,
    setValue,
    watch,
    setError,
    clearErrors,
    formState: { errors },
  } = useForm<CreateDesteteAnimalInterface>({
    defaultValues: {
      animalId: destete?.animalId ?? "",
      fecha_destete_programada:
        destete?.fecha_destete_programada ??
        new Date().toLocaleDateString("en-CA"),
      tipo_destete: destete?.tipo_destete,
      estado: destete?.estado ?? EstadoDestete.PROGRAMADO,
      observaciones: destete?.observaciones ?? "",
      responsable: destete?.responsable ?? "",
    },
  });

  useEffect(() => {
    if (isEdit && destete) {
      reset({
        animalId: destete.animalId,
        fecha_destete_programada: destete.fecha_destete_programada,
        tipo_destete: destete.tipo_destete,
        estado: destete.estado,
        observaciones: destete.observaciones ?? "",
        responsable: destete.responsable ?? "",
      });
    }
  }, [isEdit, destete, reset]);

  const { data: animales, isLoading } = useGetAnimalesPropietario({});

  const animalId = watch("animalId");
  const tipoDesteteActual = watch("tipo_destete");

  const animalesMamiferos = (animales ?? []).filter((animal: Animal) => {
    const especie =
      typeof animal.especie === "string"
        ? animal.especie
        : animal.especie?.nombre;

    const especieNormalizada = especie
      ?.toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");

    const especiesExcluidas = ESPECIES_EXCLUIDAS.map((item) =>
      item
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, ""),
    );

    return especie && !especiesExcluidas.includes(especieNormalizada);
  });

  const animalesFiltrados = animalesMamiferos.filter((animal: any) => {
    const termino = busquedaAnimal.toLowerCase().trim();

    if (!termino) return true;

    return (
      animal.identificador?.toLowerCase().includes(termino) ||
      animal.nombre_animal?.toLowerCase().includes(termino)
    );
  });

  const animalSeleccionado = animalesMamiferos.find(
    (animal: any) => animal.id === animalId,
  );

  const createMutation = useMutation({
    mutationFn: ingresarDesteteAnimal,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["destetes"],
      });

      reset({
        animalId: "",
        fecha_destete_programada: new Date().toLocaleDateString("en-CA"),
        tipo_destete: undefined,
        estado: EstadoDestete.PROGRAMADO,
        observaciones: "",
        responsable: "",
      });

      setBusquedaAnimal("");
      setMostrarAnimales(false);
      setErrorGeneral("");

      toast.success(t("toasts.createSuccess"));
      onSuccess?.();
    },

    onError: (error) => {
      if (isAxiosError(error)) {
        const messages = error.response?.data?.message;

        const mensajes = Array.isArray(messages)
          ? messages
          : typeof messages === "string"
            ? [messages]
            : [t("errors.createDefault")];

        const campos = [
          "animalId",
          "fecha_destete_programada",
          "fecha_destete",
          "peso_destete",
          "tipo_destete",
          "estado",
          "observaciones",
          "responsable",
        ] as const;

        mensajes.forEach((mensaje: string) => {
          const campo = campos.find((campo) =>
            mensaje.toLowerCase().includes(campo.toLowerCase()),
          );

          if (campo) {
            setError(campo, {
              type: "server",
              message: mensaje,
            });
          } else {
            setErrorGeneral((actual) =>
              actual ? `${actual}\n${mensaje}` : mensaje,
            );
          }
        });
      } else {
        setErrorGeneral(t("errors.createUnexpected"));
      }
    },
  });

  const editMutation = useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: Partial<CreateDesteteAnimalInterface>;
    }) => editarDesteteAnimal(id, data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["destetes"],
      });

      setErrorGeneral("");
      toast.success(t("toasts.updateSuccess"));

      onSuccess?.();
      onClose();
    },

    onError: (error) => {
      if (isAxiosError(error)) {
        const messages = error.response?.data?.message;

        const mensajes = Array.isArray(messages)
          ? messages
          : typeof messages === "string"
            ? [messages]
            : [t("errors.updateDefault")];

        mensajes.forEach((mensaje: string) => {
          const campos = [
            "fecha_destete_programada",
            "tipo_destete",
            "estado",
            "observaciones",
            "responsable",
          ] as const;

          const campo = campos.find((campo) =>
            mensaje.toLowerCase().includes(campo.toLowerCase()),
          );

          if (campo) {
            setError(campo, {
              type: "server",
              message: mensaje,
            });
          } else {
            setErrorGeneral((actual) =>
              actual ? `${actual}\n${mensaje}` : mensaje,
            );
          }
        });
      } else {
        setErrorGeneral(t("errors.updateUnexpected"));
      }
    },
  });

  const seleccionarAnimal = (id: string) => {
    setValue("animalId", id, {
      shouldValidate: true,
    });

    clearErrors("animalId");
    setErrorGeneral("");

    setBusquedaAnimal("");
    setMostrarAnimales(false);
  };

  const limpiarAnimal = () => {
    setValue("animalId", "", {
      shouldValidate: true,
    });

    clearErrors("animalId");
    setErrorGeneral("");
    setBusquedaAnimal("");
  };

  const onSubmit = (data: CreateDesteteAnimalInterface) => {
    setErrorGeneral("");

    if (isEdit && destete) {
      editMutation.mutate({
        id: destete.id,
        data: {
          fecha_destete_programada: data.fecha_destete_programada,
          tipo_destete: data.tipo_destete,
          observaciones: data.observaciones,
          responsable: data.responsable,
        },
      });

      return;
    }

    createMutation.mutate({
      ...data,
      estado: EstadoDestete.PROGRAMADO,
    });
  };

  const isPending = createMutation.isPending || editMutation.isPending;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-10">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="space-y-4">
        <div className="flex items-center gap-2 border-b pb-2">
          <PawPrint className="h-5 w-5 text-green-600" />
          <h3 className="font-semibold">
            {isEdit
              ? t("sections.editSchedule")
              : t("sections.programSchedule")}
          </h3>
        </div>

        <div className="space-y-2">
          <Label htmlFor="animalSearch">
            {t("animal.label")} <span className="text-red-500">*</span>
          </Label>

          {isEdit ? (
            <div className="rounded-md border bg-muted/40 p-3">
              <div className="flex items-center gap-2">
                <PawPrint className="h-4 w-4 text-green-600" />

                <p className="text-sm font-medium">
                  {destete?.animal?.nombre_animal || t("animal.noName")}
                </p>
              </div>

              <p className="mt-1 text-xs text-muted-foreground">
                {t("animal.identifierLabel")}: {destete?.animal?.identificador}
              </p>

              <p className="mt-1 text-xs text-muted-foreground">
                {typeof destete?.animal?.especie === "string"
                  ? destete.animal.especie
                  : destete?.animal?.especie?.nombre}
              </p>

              <p className="mt-2 text-xs text-muted-foreground">
                {t("animal.cannotChange")}
              </p>
            </div>
          ) : (
            <>
              <div className="relative">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                  <Input
                    id="animalSearch"
                    placeholder={
                      animalSeleccionado
                        ? `${animalSeleccionado.nombre_animal || animalSeleccionado.identificador}`
                        : t("animal.searchPlaceholder")
                    }
                    value={busquedaAnimal}
                    onChange={(e) => {
                      setBusquedaAnimal(e.target.value);
                      setMostrarAnimales(true);
                    }}
                    onFocus={() => setMostrarAnimales(true)}
                    className={cn(
                      "pl-9 pr-10",
                      animalSeleccionado && "border-green-300 bg-green-50",
                      errors.animalId && "border-red-500",
                    )}
                  />

                  {animalSeleccionado && (
                    <button
                      type="button"
                      onClick={limpiarAnimal}
                      className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1 hover:bg-gray-100"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>

                {mostrarAnimales && (
                  <div className="absolute z-50 mt-1 max-h-60 w-full overflow-y-auto rounded-md border bg-white shadow-lg">
                    {animalesFiltrados.length > 0 ? (
                      animalesFiltrados.map((animal: Animal) => (
                        <button
                          type="button"
                          key={animal.id}
                          onClick={() => seleccionarAnimal(animal.id)}
                          className={cn(
                            "flex w-full items-center justify-between gap-3 px-3 py-3 text-left hover:bg-gray-50",
                            animalId === animal.id && "bg-green-50",
                          )}
                        >
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-medium">
                              {animal.nombre_animal || t("animal.noName")}
                            </p>

                            <p className="text-xs text-muted-foreground">
                              {t("animal.identifierLabel")}:{" "}
                              {animal.identificador}
                            </p>

                            <p className="text-xs text-muted-foreground">
                              {typeof animal.especie === "string"
                                ? animal.especie
                                : animal.especie?.nombre}
                            </p>
                          </div>

                          {animalId === animal.id && (
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-green-600" />
                          )}
                        </button>
                      ))
                    ) : (
                      <div className="py-6 text-center text-sm text-muted-foreground">
                        {t("animal.noMammals")}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </>
          )}

          <input
            type="hidden"
            {...register("animalId", {
              required: t("validation.animalRequired"),
            })}
          />

          {errors.animalId && (
            <p className="text-sm text-red-500">{errors.animalId.message}</p>
          )}
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center gap-2 border-b pb-2">
          <CalendarDays className="h-5 w-5 text-green-600" />
          <h3 className="font-semibold">{t("sections.schedule")}</h3>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="fecha_destete_programada">
              {t("schedule.scheduledDateLabel")}{" "}
              <span className="text-red-500">*</span>
            </Label>

            <Input
              id="fecha_destete_programada"
              type="date"
              {...register("fecha_destete_programada", {
                required: t("validation.scheduledDateRequired"),
              })}
              className={
                errors.fecha_destete_programada ? "border-red-500" : ""
              }
            />

            {errors.fecha_destete_programada && (
              <p className="text-sm text-red-500">
                {errors.fecha_destete_programada.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="tipo_destete">
              {t("schedule.weaningTypeLabel")}
            </Label>

            <Select
              value={tipoDesteteActual || ""}
              onValueChange={(value) =>
                setValue("tipo_destete", value as TipoDestete, {
                  shouldValidate: true,
                })
              }
            >
              <SelectTrigger
                id="tipo_destete"
                className={errors.tipo_destete ? "border-red-500" : ""}
              >
                <SelectValue
                  placeholder={t("schedule.weaningTypePlaceholder")}
                />
              </SelectTrigger>

              <SelectContent>
                {Object.values(TipoDestete).map((tipo) => (
                  <SelectItem key={tipo} value={tipo}>
                    {t(`weaningTypes.${tipo}`)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.tipo_destete && (
              <p className="text-sm text-red-500">
                {errors.tipo_destete.message}
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center gap-2 border-b pb-2">
          <Baby className="h-5 w-5 text-green-600" />
          <h3 className="font-semibold">{t("sections.additionalDetails")}</h3>
        </div>

        <div className="space-y-2">
          <Label htmlFor="responsable">{t("details.responsibleLabel")}</Label>

          <Input
            id="responsable"
            placeholder={t("details.responsiblePlaceholder")}
            {...register("responsable", {
              maxLength: {
                value: 150,
                message: t("validation.responsibleMaxLength"),
              },
            })}
          />

          {errors.responsable && (
            <p className="text-sm text-red-500">{errors.responsable.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="observaciones">
            {t("details.observationsLabel")}
          </Label>

          <Textarea
            id="observaciones"
            placeholder={t("details.observationsPlaceholder")}
            className="min-h-[100px] resize-y"
            {...register("observaciones", {
              maxLength: {
                value: 500,
                message: t("validation.observationsMaxLength"),
              },
            })}
          />

          {errors.observaciones && (
            <p className="text-sm text-red-500">
              {errors.observaciones.message}
            </p>
          )}
        </div>
      </div>

      <div className="rounded-lg border border-amber-200 bg-amber-50 p-3">
        <div className="flex items-center gap-2">
          <CalendarDays className="h-4 w-4 text-amber-700" />
          <p className="text-sm font-medium text-amber-800">
            {isEdit ? t("statusNote.currentStatus") : t("statusNote.initial")}
          </p>
        </div>

        <p className="mt-1 text-xs text-amber-700">{t("statusNote.hint")}</p>
      </div>

      {errorGeneral && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3">
          <div className="flex items-start gap-2">
            <X className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />

            <div className="min-w-0">
              <p className="text-sm font-semibold text-red-800">
                {t("errorBox.title")}
              </p>

              <p className="mt-1 whitespace-pre-line text-sm text-red-700">
                {errorGeneral}
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="mt-4 flex justify-end gap-4">
        <Button variant={"outline"} type="button" onClick={onClose}>
          {t("buttons.cancel")}
        </Button>
        <Button type="submit" disabled={isPending}>
          {isPending ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              {isEdit ? t("buttons.updating") : t("buttons.programming")}
            </>
          ) : (
            <>
              <Baby className="mr-2 h-4 w-4" />
              {isEdit ? t("buttons.saveChanges") : t("buttons.program")}
            </>
          )}
        </Button>
      </div>
    </form>
  );
};

export default FormAddDestete;
