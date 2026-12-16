import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";

interface Props {
  rotaciones: {
    nombre: string;
    potrero: string;
    fechaInicio: string;
    fechaFin: string;
    estado: string;
  }[];
}

const ProximasRotacionesPotrerosCard = ({ rotaciones }: Props) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Próximas rotaciones</CardTitle>
        <CardDescription>Planificación de movimientos.</CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        {rotaciones.map((rotacion) => (
          <div
            key={rotacion.nombre}
            className="flex items-center justify-between gap-3 border-b pb-3 last:border-0"
          >
            <div className="space-y-1">
              <p className="text-sm font-medium">{rotacion.nombre}</p>
              <p className="text-xs text-muted-foreground">
                {rotacion.fechaInicio} - {rotacion.fechaFin}
              </p>
            </div>
            {rotacion.estado}
          </div>
        ))}
      </CardContent>
    </Card>
  );
};

export default ProximasRotacionesPotrerosCard;
