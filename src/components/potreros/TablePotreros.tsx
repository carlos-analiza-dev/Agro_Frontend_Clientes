import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import EstadosPotrerosBadge from "./EstadosPotrerosBadge";
import { Button } from "../ui/button";
import { Eye, MoreHorizontal, Pencil } from "lucide-react";
import { Badge } from "../ui/badge";
import { Potrero } from "@/api/potreros/interfaces/obtener-potreros.interface";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import CardsPotreros from "./CardsPotreros";

interface Props {
  potreros: Potrero[] | undefined;
  handleEditPotrero: (potrero: Potrero) => void;
  isMobile: boolean;
}

const TablePotreros = ({ potreros, handleEditPotrero, isMobile }: Props) => {
  if (isMobile) {
    return (
      <CardsPotreros
        potreros={potreros}
        handleEditPotrero={handleEditPotrero}
      />
    );
  }

  const potrerosFiltrados = potreros ?? [];

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Potrero</TableHead>
          <TableHead>Finca</TableHead>
          <TableHead>Área</TableHead>
          <TableHead>Especies</TableHead>
          <TableHead>Animales</TableHead>
          <TableHead>Estado</TableHead>
          <TableHead className="text-right">Acciones</TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        {potrerosFiltrados.length > 0 ? (
          potrerosFiltrados.map((potrero) => (
            <TableRow key={potrero.id}>
              <TableCell className="font-medium">
                <div>
                  <p>{potrero.nombre}</p>
                  <p className="text-xs text-muted-foreground">
                    {potrero.tipo_pastura || "Sin pastura registrada"}
                  </p>
                </div>
              </TableCell>

              <TableCell>
                <div>
                  <p className="font-medium">
                    {potrero.finca?.nombre_finca ?? "Sin finca"}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {potrero.finca?.abreviatura}
                  </p>
                </div>
              </TableCell>

              <TableCell>{potrero.area_hectareas} ha</TableCell>

              <TableCell>
                <div className="flex flex-wrap gap-1">
                  {potrero.finca?.especies_maneja?.length ? (
                    potrero.finca.especies_maneja.map((item) => (
                      <Badge key={item.especie} variant="secondary">
                        {item.especie}
                      </Badge>
                    ))
                  ) : (
                    <span className="text-xs text-muted-foreground">
                      Sin especies
                    </span>
                  )}
                </div>
              </TableCell>

              <TableCell>{potrero.finca?.cantidad_animales ?? 0}</TableCell>

              <TableCell>{EstadosPotrerosBadge(potrero.estado)}</TableCell>

              <TableCell className="text-right">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <MoreHorizontal className="h-4 w-4" />
                      <span className="sr-only">Abrir acciones</span>
                    </Button>
                  </DropdownMenuTrigger>

                  <DropdownMenuContent align="end">
                    <DropdownMenuItem
                      onClick={() => handleEditPotrero(potrero)}
                      className="cursor-pointer"
                    >
                      <Pencil className="mr-2 h-4 w-4" />
                      Editar potrero
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))
        ) : (
          <TableRow>
            <TableCell
              colSpan={7}
              className="h-24 text-center text-muted-foreground"
            >
              No se encontraron potreros.
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
};

export default TablePotreros;
