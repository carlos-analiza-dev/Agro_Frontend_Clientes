"use client";

import { useState } from "react";
import {
  AlertTriangle,
  Baby,
  CalendarDays,
  CheckCircle2,
  Clock3,
  MapPin,
  PawPrint,
  UserRound,
  Weight,
  ClipboardCheck,
  Pencil,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { GetEstadoBadgeDestete } from "./GetEstadoBadgeDestete";
import { Destete } from "@/api/destetes/interfaces/obtener-destetes.interface";
import { Animal } from "@/api/animales/interfaces/response-animales.interface";
import Modal from "@/components/generics/Modal";
import { EstadoDestete } from "@/interfaces/enums/destetes/destetes.enum";
import { useTranslations } from "next-intl";

interface DatosDestete {
  fecha_destete: string;
  peso_destete: number;
}

interface Props {
  destete: Destete;
  animal: Animal;
  isMobile: boolean;
  onMarcarDestete: (id: string, datos: DatosDestete) => Promise<void>;
  handleEditDestete: (destete: Destete) => void;
}

const fechaActual = () => {
  const fecha = new Date();
  const year = fecha.getFullYear();
  const month = String(fecha.getMonth() + 1).padStart(2, "0");
  const day = String(fecha.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const ResultsDestetes = ({
  destete,
  animal,
  isMobile,
  onMarcarDestete,
  handleEditDestete,
}: Props) => {
  const t = useTranslations("resultsDestetes");
  const [openDialog, setOpenDialog] = useState(false);
  const [fechaDestete, setFechaDestete] = useState(fechaActual());
  const [pesoDestete, setPesoDestete] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const formatearFecha = (fecha?: string | null) => {
    if (!fecha) return t("pending");

    const [year, month, day] = fecha.slice(0, 10).split("-");

    return `${day}/${month}/${year}`;
  };

  const calcularEdad = (fechaNacimiento: string, fechaReferencia: string) => {
    if (!fechaNacimiento || !fechaReferencia) return t("pending");

    const nacimiento = new Date(`${fechaNacimiento.slice(0, 10)}T00:00:00`);

    const referencia = new Date(`${fechaReferencia.slice(0, 10)}T00:00:00`);

    if (
      Number.isNaN(nacimiento.getTime()) ||
      Number.isNaN(referencia.getTime()) ||
      referencia < nacimiento
    ) {
      return t("invalidDate");
    }

    let meses =
      (referencia.getFullYear() - nacimiento.getFullYear()) * 12 +
      referencia.getMonth() -
      nacimiento.getMonth();

    if (referencia.getDate() < nacimiento.getDate()) {
      meses--;
    }

    const anios = Math.floor(meses / 12);
    const mesesRestantes = meses % 12;

    if (anios === 0) return t("ageMonths", { count: meses });

    return t("ageYearsMonths", {
      years: anios,
      months: mesesRestantes,
    });
  };

  const puedeMarcarDestete =
    destete.estado === "PROGRAMADO" && !animal.animal_muerte;

  const handleMarcarDestete = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const peso = Number(pesoDestete);

    if (!fechaDestete || !pesoDestete || !Number.isFinite(peso) || peso <= 0) {
      return;
    }

    try {
      setIsSaving(true);

      await onMarcarDestete(destete.id, {
        fecha_destete: fechaDestete,
        peso_destete: peso,
      });

      setOpenDialog(false);
      setPesoDestete("");
      setFechaDestete(fechaActual());
    } catch {
    } finally {
      setIsSaving(false);
    }
  };

  const informacionAnimal = (
    <div className="grid grid-cols-2 gap-3 rounded-lg bg-muted/40 p-4 lg:grid-cols-4">
      <div className="flex items-start gap-2">
        <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
        <div>
          <p className="text-xs text-muted-foreground">{t("animal.birth")}</p>
          <p className="text-sm font-medium">
            {formatearFecha(animal.fecha_nacimiento)}
          </p>
        </div>
      </div>

      <div className="flex items-start gap-2">
        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
        <div>
          <p className="text-xs text-muted-foreground">{t("animal.farm")}</p>
          <p className="text-sm font-medium">
            {animal.finca?.nombre_finca ?? t("noFarm")}
          </p>
        </div>
      </div>

      <div className="flex items-start gap-2">
        <Weight className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
        <div>
          <p className="text-xs text-muted-foreground">
            {t("animal.weaningWeight")}
          </p>
          <p className="text-sm font-medium">
            {destete.peso_destete
              ? t("kg", { weight: destete.peso_destete })
              : t("pending")}
          </p>
        </div>
      </div>
    </div>
  );

  const informacionDestete = (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
      <div>
        <p className="text-xs text-muted-foreground">
          {t("weaning.scheduledDate")}
        </p>
        <p className="mt-1 text-sm font-semibold">
          {formatearFecha(destete.fecha_destete_programada)}
        </p>
      </div>

      <div>
        <p className="text-xs text-muted-foreground">
          {t("weaning.completedDate")}
        </p>
        <p className="mt-1 text-sm font-semibold">
          {formatearFecha(destete.fecha_destete)}
        </p>
      </div>

      <div>
        <p className="text-xs text-muted-foreground">
          {t("weaning.ageAtWeaning")}
        </p>
        <p className="mt-1 text-sm font-semibold">
          {destete.fecha_destete
            ? calcularEdad(animal.fecha_nacimiento, destete.fecha_destete)
            : t("pending")}
        </p>
      </div>

      <div>
        <p className="text-xs text-muted-foreground">
          {t("weaning.weaningType")}
        </p>
        <p className="mt-1 text-sm font-semibold">{destete.tipo_destete}</p>
      </div>

      <div>
        <p className="text-xs text-muted-foreground">
          {t("weaning.responsible")}
        </p>
        <p className="mt-1 flex items-center gap-1 text-sm font-semibold">
          <UserRound className="h-3.5 w-3.5 text-muted-foreground" />
          {destete.responsable || t("notAssigned")}
        </p>
      </div>
    </div>
  );

  return (
    <>
      <Card className="overflow-hidden shadow-sm transition-shadow hover:shadow-md">
        <CardContent className="p-0">
          <div className={isMobile ? "space-y-4 p-4" : "space-y-5 p-5"}>
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-start gap-3">
                <div className="shrink-0 rounded-xl bg-green-50 p-3">
                  <PawPrint className="h-6 w-6 text-green-700" />
                </div>

                <div className="min-w-0">
                  <h3 className="truncate font-semibold">
                    {animal.nombre_animal || animal.identificador}
                  </h3>

                  <p className="mt-1 text-sm text-muted-foreground">
                    {animal.identificador}
                  </p>

                  <div className="mt-2 flex flex-wrap gap-2">
                    <Badge variant="secondary">
                      {animal.especie?.nombre ?? t("noSpecies")}
                    </Badge>

                    <Badge variant="outline">{animal.sexo}</Badge>
                  </div>
                </div>
              </div>

              <GetEstadoBadgeDestete estado={destete.estado} />
            </div>

            {informacionAnimal}

            {informacionDestete}

            {destete.estado === EstadoDestete.PROGRAMADO && (
              <div className="flex flex-col gap-3 border-t pt-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-2">
                  <CalendarDays className="mt-0.5 h-4 w-4 text-muted-foreground" />

                  <div>
                    <p className="text-sm font-medium">
                      {t("management.title")}
                    </p>

                    <p className="text-xs text-muted-foreground">
                      {t("management.description")}
                    </p>
                  </div>
                </div>

                <Button
                  id="destetes-edit-btn"
                  type="button"
                  variant="outline"
                  onClick={() => handleEditDestete(destete)}
                  className="w-full gap-2 sm:w-auto"
                >
                  <Pencil className="h-4 w-4" />
                  {t("management.editButton")}
                </Button>
              </div>
            )}

            {destete.observaciones && (
              <div className="border-t pt-3">
                <p className="text-xs font-medium text-muted-foreground">
                  {t("observations")}
                </p>
                <p className="mt-1 text-sm">{destete.observaciones}</p>
              </div>
            )}

            {animal.animal_muerte && (
              <div className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                <p>{t("deceasedWarning")}</p>
              </div>
            )}

            {puedeMarcarDestete && (
              <div className="flex flex-col gap-3 border-t pt-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-2">
                  <Clock3 className="mt-0.5 h-4 w-4 text-amber-600" />
                  <div>
                    <p className="text-sm font-medium">
                      {t("pendingWeaning.title")}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {t("pendingWeaning.description")}
                    </p>
                  </div>
                </div>

                <Button
                  id="destetes-marcar-btn"
                  onClick={() => setOpenDialog(true)}
                  className="w-full gap-2 bg-green-600 hover:bg-green-700 sm:w-auto"
                >
                  <ClipboardCheck className="h-4 w-4" />
                  {t("pendingWeaning.button")}
                </Button>
              </div>
            )}

            {destete.estado === "REALIZADO" && (
              <div className="flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                {t("completedMessage")}
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <Modal
        open={openDialog}
        onOpenChange={setOpenDialog}
        title={t("modal.title")}
        description={t("modal.description", {
          identifier: animal.identificador,
        })}
      >
        <form onSubmit={handleMarcarDestete}>
          <div className="space-y-4 py-5">
            <div className="space-y-2">
              <Label htmlFor="fecha_destete">{t("modal.dateLabel")}</Label>
              <Input
                id="fecha_destete"
                type="date"
                value={fechaDestete}
                max={fechaActual()}
                onChange={(e) => setFechaDestete(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="peso_destete">{t("modal.weightLabel")}</Label>
              <Input
                id="peso_destete"
                type="number"
                min="0.01"
                step="0.01"
                placeholder={t("modal.weightPlaceholder")}
                value={pesoDestete}
                onChange={(e) => setPesoDestete(e.target.value)}
                required
              />
              <p className="text-xs text-muted-foreground">
                {t("modal.weightHint")}
              </p>
            </div>
          </div>

          <Button
            type="button"
            variant="outline"
            onClick={() => setOpenDialog(false)}
            disabled={isSaving}
          >
            {t("modal.cancel")}
          </Button>

          <Button
            type="submit"
            disabled={isSaving || !pesoDestete || Number(pesoDestete) <= 0}
            className="bg-green-600 hover:bg-green-700"
          >
            {isSaving ? t("modal.saving") : t("modal.confirm")}
          </Button>
        </form>
      </Modal>
    </>
  );
};

export default ResultsDestetes;
