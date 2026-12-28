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
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { GetEstadoBadgeDestete } from "./GetEstadoBadgeDestete";
import { Destete } from "@/api/destetes/interfaces/obtener-destetes.interface";
import { Animal } from "@/api/animales/interfaces/response-animales.interface";

interface DatosDestete {
  fecha_destete: string;
  peso_destete: number;
}

interface Props {
  destete: Destete;
  animal: Animal;
  isMobile: boolean;
  onMarcarDestete: (id: string, datos: DatosDestete) => Promise<void>;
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
}: Props) => {
  const [openDialog, setOpenDialog] = useState(false);
  const [fechaDestete, setFechaDestete] = useState(fechaActual());
  const [pesoDestete, setPesoDestete] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const formatearFecha = (fecha?: string | null) => {
    if (!fecha) return "Pendiente";

    const [year, month, day] = fecha.slice(0, 10).split("-");

    return `${day}/${month}/${year}`;
  };

  const calcularEdad = (fechaNacimiento: string, fechaReferencia: string) => {
    if (!fechaNacimiento || !fechaReferencia) return "Pendiente";

    const nacimiento = new Date(`${fechaNacimiento.slice(0, 10)}T00:00:00`);

    const referencia = new Date(`${fechaReferencia.slice(0, 10)}T00:00:00`);

    if (
      Number.isNaN(nacimiento.getTime()) ||
      Number.isNaN(referencia.getTime()) ||
      referencia < nacimiento
    ) {
      return "Fecha inválida";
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

    if (anios === 0) return `${meses} meses`;

    return `${anios} año(s) y ${mesesRestantes} meses`;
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
    } finally {
      setIsSaving(false);
    }
  };

  const informacionAnimal = (
    <div className="grid grid-cols-2 gap-3 rounded-lg bg-muted/40 p-4 lg:grid-cols-4">
      <div className="flex items-start gap-2">
        <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
        <div>
          <p className="text-xs text-muted-foreground">Nacimiento</p>
          <p className="text-sm font-medium">
            {formatearFecha(animal.fecha_nacimiento)}
          </p>
        </div>
      </div>

      <div className="flex items-start gap-2">
        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
        <div>
          <p className="text-xs text-muted-foreground">Finca</p>
          <p className="text-sm font-medium">
            {animal.finca?.nombre_finca ?? "Sin finca"}
          </p>
        </div>
      </div>

      <div className="flex items-start gap-2">
        <Weight className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
        <div>
          <p className="text-xs text-muted-foreground">Peso al destete</p>
          <p className="text-sm font-medium">
            {destete.peso_destete ? `${destete.peso_destete} kg` : "Pendiente"}
          </p>
        </div>
      </div>
    </div>
  );

  const informacionDestete = (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
      <div>
        <p className="text-xs text-muted-foreground">Fecha programada</p>
        <p className="mt-1 text-sm font-semibold">
          {formatearFecha(destete.fecha_destete_programada)}
        </p>
      </div>

      <div>
        <p className="text-xs text-muted-foreground">Fecha de realización</p>
        <p className="mt-1 text-sm font-semibold">
          {formatearFecha(destete.fecha_destete)}
        </p>
      </div>

      <div>
        <p className="text-xs text-muted-foreground">Edad al destete</p>
        <p className="mt-1 text-sm font-semibold">
          {destete.fecha_destete
            ? calcularEdad(animal.fecha_nacimiento, destete.fecha_destete)
            : "Pendiente"}
        </p>
      </div>

      <div>
        <p className="text-xs text-muted-foreground">Tipo de destete</p>
        <p className="mt-1 text-sm font-semibold">{destete.tipo_destete}</p>
      </div>

      <div>
        <p className="text-xs text-muted-foreground">Responsable</p>
        <p className="mt-1 flex items-center gap-1 text-sm font-semibold">
          <UserRound className="h-3.5 w-3.5 text-muted-foreground" />
          {destete.responsable || "No asignado"}
        </p>
      </div>
    </div>
  );

  return (
    <>
      <Card className="overflow-hidden shadow-sm transition-shadow hover:shadow-md">
        <CardContent className="p-0">
          <div className={isMobile ? "space-y-4 p-4" : "space-y-5 p-5"}>
            {/* Información principal */}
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
                      {animal.especie?.nombre ?? "Sin especie"}
                    </Badge>

                    <Badge variant="outline">{animal.sexo}</Badge>
                  </div>
                </div>
              </div>

              <GetEstadoBadgeDestete estado={destete.estado} />
            </div>

            {/* Información del animal */}
            {informacionAnimal}

            {/* Información del destete */}
            {informacionDestete}

            {/* Observaciones */}
            {destete.observaciones && (
              <div className="border-t pt-3">
                <p className="text-xs font-medium text-muted-foreground">
                  Observaciones
                </p>
                <p className="mt-1 text-sm">{destete.observaciones}</p>
              </div>
            )}

            {/* Advertencia de animal fallecido */}
            {animal.animal_muerte && (
              <div className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                <p>
                  Este animal aparece registrado como fallecido. No es posible
                  marcar su destete.
                </p>
              </div>
            )}

            {/* Acción para marcar destete */}
            {puedeMarcarDestete && (
              <div className="flex flex-col gap-3 border-t pt-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-2">
                  <Clock3 className="mt-0.5 h-4 w-4 text-amber-600" />
                  <div>
                    <p className="text-sm font-medium">
                      Destete pendiente de realizar
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Registra la fecha y el peso obtenido.
                    </p>
                  </div>
                </div>

                <Button
                  onClick={() => setOpenDialog(true)}
                  className="w-full gap-2 bg-green-600 hover:bg-green-700 sm:w-auto"
                >
                  <ClipboardCheck className="h-4 w-4" />
                  Marcar destete
                </Button>
              </div>
            )}

            {destete.estado === "REALIZADO" && (
              <div className="flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                Destete realizado correctamente.
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Dialog para registrar el destete */}
      <Dialog open={openDialog} onOpenChange={setOpenDialog}>
        <DialogContent className="sm:max-w-md">
          <form onSubmit={handleMarcarDestete}>
            <DialogHeader>
              <DialogTitle>Registrar destete</DialogTitle>
              <DialogDescription>
                Ingresa la fecha en que se realizó el destete y el peso obtenido
                del animal <strong>{animal.identificador}</strong>.
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4 py-5">
              <div className="space-y-2">
                <Label htmlFor="fecha_destete">Fecha de realización</Label>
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
                <Label htmlFor="peso_destete">Peso al destete (kg)</Label>
                <Input
                  id="peso_destete"
                  type="number"
                  min="0.01"
                  step="0.01"
                  placeholder="Ej. 85.50"
                  value={pesoDestete}
                  onChange={(e) => setPesoDestete(e.target.value)}
                  required
                />
                <p className="text-xs text-muted-foreground">
                  Registra el peso del animal al momento del destete.
                </p>
              </div>
            </div>

            <DialogFooter className="flex-col gap-2 sm:flex-row">
              <Button
                type="button"
                variant="outline"
                onClick={() => setOpenDialog(false)}
                disabled={isSaving}
              >
                Cancelar
              </Button>

              <Button
                type="submit"
                disabled={isSaving || !pesoDestete || Number(pesoDestete) <= 0}
                className="bg-green-600 hover:bg-green-700"
              >
                {isSaving ? "Guardando..." : "Confirmar destete"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default ResultsDestetes;
