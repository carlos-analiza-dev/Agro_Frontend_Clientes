import { Potrero } from "@/api/potreros/interfaces/obtener-potreros.interface";
import { EstadoPotrero } from "@/interfaces/enums/potreros/estado-potrero.enum";

import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Pencil, MapPin, Ruler, PawPrint, Trees } from "lucide-react";

import SelectorEstadoPotrero from "./SelectorEstadoPotrero";
import EstadosPotrerosBadge from "./EstadosPotrerosBadge";

interface Props {
  potreros: Potrero[] | undefined;
  handleEditPotrero: (potrero: Potrero) => void;
  onChangeEstado: (
    potrero: Potrero,
    estado: EstadoPotrero,
  ) => void | Promise<void>;
}

const CardsPotreros = ({
  potreros,
  handleEditPotrero,
  onChangeEstado,
}: Props) => {
  const potrerosFiltrados = potreros ?? [];

  if (potrerosFiltrados.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed py-12 text-center">
        <Trees className="mb-3 h-10 w-10 text-muted-foreground" />

        <p className="font-medium">No se encontraron potreros</p>

        <p className="mt-1 text-sm text-muted-foreground">
          No hay potreros registrados para mostrar.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-3">
      {potrerosFiltrados.map((potrero) => (
        <div
          key={potrero.id}
          className="rounded-xl border bg-card p-4 shadow-sm"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3 className="truncate font-semibold text-base">
                {potrero.nombre}
              </h3>

              <p className="mt-1 text-sm text-muted-foreground">
                {potrero.tipo_pastura || "Sin pastura registrada"}
              </p>
            </div>

            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9 shrink-0"
              onClick={() => handleEditPotrero(potrero)}
            >
              <Pencil className="h-4 w-4" />
              <span className="sr-only">Editar potrero</span>
            </Button>
          </div>

          <div className="mt-4 flex items-center gap-2">
            <MapPin className="h-4 w-4 shrink-0 text-muted-foreground" />

            <div className="min-w-0">
              <p className="truncate text-sm font-medium">
                {potrero.finca?.nombre_finca ?? "Sin finca"}
              </p>

              {potrero.finca?.abreviatura && (
                <p className="text-xs text-muted-foreground">
                  {potrero.finca.abreviatura}
                </p>
              )}
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-lg bg-muted/50 p-3">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Ruler className="h-4 w-4" />
                <span className="text-xs">Área</span>
              </div>

              <p className="mt-1 font-semibold">
                {Number(potrero.area_hectareas).toFixed(2)} ha
              </p>
            </div>

            <div className="rounded-lg bg-muted/50 p-3">
              <div className="flex items-center gap-2 text-muted-foreground">
                <PawPrint className="h-4 w-4" />
                <span className="text-xs">Animales</span>
              </div>

              <p className="mt-1 font-semibold">
                {potrero.finca?.cantidad_animales ?? 0}
              </p>
            </div>
          </div>

          {/* Especies */}
          <div className="mt-4">
            <p className="mb-2 text-xs font-medium text-muted-foreground">
              Especies manejadas
            </p>

            <div className="flex flex-wrap gap-1.5">
              {potrero.finca?.especies_maneja?.length ? (
                potrero.finca.especies_maneja.map((item) => (
                  <Badge key={item.especie} variant="secondary">
                    {item.especie}
                  </Badge>
                ))
              ) : (
                <span className="text-xs text-muted-foreground">
                  Sin especies registradas
                </span>
              )}
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between border-t pt-3">
            <span className="text-sm text-muted-foreground">Estado actual</span>

            <div>{EstadosPotrerosBadge(potrero.estado)}</div>
          </div>

          <div className="mt-3 border-t pt-3">
            <p className="mb-2 text-xs font-medium text-muted-foreground">
              Cambiar estado del potrero
            </p>

            <SelectorEstadoPotrero
              potrero={potrero}
              onChangeEstado={onChangeEstado}
            />
          </div>
        </div>
      ))}
    </div>
  );
};

export default CardsPotreros;
