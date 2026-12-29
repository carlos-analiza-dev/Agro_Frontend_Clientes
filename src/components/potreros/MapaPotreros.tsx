"use client";

import { useEffect, useMemo } from "react";
import {
  CircleMarker,
  LayersControl,
  MapContainer,
  Polygon,
  Popup,
  TileLayer,
  Tooltip,
  useMap,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { Potrero } from "@/api/potreros/interfaces/obtener-potreros.interface";
import { useTranslations } from "next-intl";

interface Props {
  potreros: Potrero[] | undefined;
  potreroSeleccionadoId?: string | null;
  onSeleccionarPotrero?: (potrero: Potrero) => void;
  onEditarPotrero?: (potrero: Potrero) => void;
  altura?: string;
}

type Punto = [number, number];

const CENTRO_HONDURAS: Punto = [14.5, -86.5];

const COLORES_ESTADO: Record<string, { color: string; relleno: string }> = {
  DISPONIBLE: { color: "#059669", relleno: "#10b981" },
  OCUPADO: { color: "#dc2626", relleno: "#ef4444" },
  DESCANSO: { color: "#d97706", relleno: "#f59e0b" },
  MANTENIMIENTO: { color: "#6b7280", relleno: "#9ca3af" },
};

const COLOR_POR_DEFECTO = { color: "#2563eb", relleno: "#3b82f6" };

const puntosDesdeGeometria = (potrero: Potrero): Punto[] => {
  const anillo = potrero.geometria?.coordinates?.[0];
  if (!anillo || anillo.length < 4) return [];

  return anillo
    .slice(0, -1)
    .map(([longitud, latitud]) => [latitud, longitud] as Punto);
};

const AjustarVista = ({ puntos }: { puntos: Punto[] }) => {
  const mapa = useMap();

  useEffect(() => {
    if (puntos.length === 0) return;

    mapa.fitBounds(L.latLngBounds(puntos), {
      padding: [40, 40],
      maxZoom: 18,
      animate: false,
    });
  }, [puntos, mapa]);

  return null;
};

const EnfocarPotrero = ({ puntos }: { puntos: Punto[] | null }) => {
  const mapa = useMap();

  useEffect(() => {
    if (!puntos || puntos.length === 0) return;

    mapa.flyToBounds(L.latLngBounds(puntos), {
      padding: [60, 60],
      maxZoom: 18,
      duration: 0.8,
    });
  }, [puntos, mapa]);

  return null;
};

const MapaPotreros = ({
  potreros,
  potreroSeleccionadoId,
  onSeleccionarPotrero,
  onEditarPotrero,
  altura = "h-[520px]",
}: Props) => {
  const t = useTranslations("mapaPotreros");

  const potrerosConGeometria = useMemo(
    () =>
      (potreros ?? [])
        .map((potrero) => ({
          potrero,
          posiciones: puntosDesdeGeometria(potrero),
        }))
        .filter(({ posiciones }) => posiciones.length >= 3),
    [potreros],
  );

  const todosLosPuntos = useMemo(
    () => potrerosConGeometria.flatMap(({ posiciones }) => posiciones),
    [potrerosConGeometria],
  );

  const puntosSeleccionado = useMemo(() => {
    if (!potreroSeleccionadoId) return null;
    return (
      potrerosConGeometria.find(
        ({ potrero }) => potrero.id === potreroSeleccionadoId,
      )?.posiciones ?? null
    );
  }, [potrerosConGeometria, potreroSeleccionadoId]);

  const sinGeometria = (potreros?.length ?? 0) - potrerosConGeometria.length;

  return (
    <div className="space-y-3">
      <div
        className={`relative z-0 overflow-hidden rounded-xl border ${altura}`}
      >
        <MapContainer
          center={CENTRO_HONDURAS}
          zoom={7}
          maxZoom={20}
          scrollWheelZoom
          className="h-full w-full"
        >
          <LayersControl position="topright">
            <LayersControl.BaseLayer checked name={t("layers.satellite")}>
              <TileLayer
                url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
                attribution="Tiles &copy; Esri &mdash; Source: Esri, Maxar, Earthstar Geographics"
                maxNativeZoom={18}
                maxZoom={20}
              />
            </LayersControl.BaseLayer>

            <LayersControl.BaseLayer name={t("layers.streets")}>
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution="&copy; OpenStreetMap contributors"
                maxNativeZoom={19}
                maxZoom={20}
              />
            </LayersControl.BaseLayer>

            <LayersControl.Overlay checked name={t("layers.labels")}>
              <TileLayer
                url="https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}"
                maxNativeZoom={18}
                maxZoom={20}
              />
            </LayersControl.Overlay>
          </LayersControl>

          <AjustarVista puntos={todosLosPuntos} />
          <EnfocarPotrero puntos={puntosSeleccionado} />

          {potrerosConGeometria.map(({ potrero, posiciones }) => {
            const colores = COLORES_ESTADO[potrero.estado] ?? COLOR_POR_DEFECTO;
            const seleccionado = potrero.id === potreroSeleccionadoId;

            return (
              <Polygon
                key={potrero.id}
                positions={posiciones}
                pathOptions={{
                  color: seleccionado ? "#ffffff" : colores.color,
                  weight: seleccionado ? 4 : 2,
                  fillColor: colores.relleno,
                  fillOpacity: seleccionado ? 0.55 : 0.35,
                }}
                eventHandlers={{
                  click: () => onSeleccionarPotrero?.(potrero),
                }}
              >
                <Tooltip sticky>{potrero.nombre}</Tooltip>

                <Popup minWidth={220}>
                  <div className="space-y-1 text-sm">
                    <strong className="text-base">{potrero.nombre}</strong>
                    <p className="text-xs text-gray-500">
                      {potrero.finca?.nombre_finca ?? t("sinFinca")}
                    </p>

                    <hr />

                    <p>
                      {t("popup.status")}: {potrero.estado}
                    </p>
                    <p>
                      {t("popup.area")}: {potrero.area_hectareas} ha
                    </p>
                    <p>
                      {t("popup.pasture")}:{" "}
                      {potrero.tipo_pastura || t("popup.pastureNotSpecified")}
                    </p>
                    <p>
                      {t("popup.capacity")}: {potrero.capacidad_carga}{" "}
                      {potrero.unidad_capacidad}
                    </p>
                    <p>
                      {t("popup.recommendedRest", {
                        days: potrero.dias_descanso_recomendado,
                      })}
                    </p>

                    {onEditarPotrero && (
                      <button
                        type="button"
                        onClick={() => onEditarPotrero(potrero)}
                        className="mt-2 w-full rounded-md bg-teal-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-teal-700"
                      >
                        {t("popup.editPaddock")}
                      </button>
                    )}
                  </div>
                </Popup>
              </Polygon>
            );
          })}

          {potrerosConGeometria.flatMap(({ potrero }) =>
            (potrero.marcadores ?? []).map((marcador, index) => (
              <CircleMarker
                key={`${potrero.id}-marcador-${index}`}
                center={[marcador.latitud, marcador.longitud]}
                radius={6}
                pathOptions={{
                  color: "#ffffff",
                  weight: 2,
                  fillColor: "#f59e0b",
                  fillOpacity: 1,
                }}
              >
                <Popup>
                  <strong>{marcador.nombre}</strong>
                  <br />
                  {potrero.nombre}
                  <br />
                  {marcador.tipo || t("markerGeneral")}
                </Popup>
              </CircleMarker>
            )),
          )}
        </MapContainer>

        <div className="absolute bottom-3 left-3 z-[1000] rounded-lg border bg-background/90 p-2 text-xs shadow backdrop-blur">
          {Object.entries(COLORES_ESTADO).map(([estado, { relleno }]) => (
            <div key={estado} className="flex items-center gap-2">
              <span
                className="inline-block h-3 w-3 rounded-sm"
                style={{ backgroundColor: relleno }}
              />
              {t(`estados.${estado}`)}
            </div>
          ))}
        </div>
      </div>

      {sinGeometria > 0 && (
        <p className="text-xs text-muted-foreground">
          {t("sinGeometria", { count: sinGeometria })}
        </p>
      )}
    </div>
  );
};

export default MapaPotreros;
