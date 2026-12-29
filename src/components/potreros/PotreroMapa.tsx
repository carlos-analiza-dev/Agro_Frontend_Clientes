"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  CircleMarker,
  LayersControl,
  MapContainer,
  Polygon,
  Polyline,
  Popup,
  TileLayer,
  useMap,
  useMapEvents,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";

import {
  GeometriaPotreroInterface,
  MarcadorPotreroInterface,
} from "@/api/potreros/interfaces/crete-potrero.interface";
import type { Map as LeafletMap } from "leaflet";
import useGetPotrerosByFinca from "@/hooks/potreros/useGetPotrerosByFinca";
import { useMemo } from "react";
import { booleanIntersects } from "@turf/boolean-intersects";
import { lineString, point, polygon } from "@turf/helpers";
import type { Feature, Polygon as GeoPolygon, Position } from "geojson";
import { useTranslations } from "next-intl";

interface Props {
  geometria?: GeometriaPotreroInterface;
  marcadores?: MarcadorPotreroInterface[];
  centro?: {
    latitud?: number | string | null;
    longitud?: number | string | null;
    nombre?: string;
  };
  fincaId: string;
  potreroId?: string;
  onGeometriaChange: (value: GeometriaPotreroInterface | undefined) => void;
  onMarcadoresChange: (value: MarcadorPotreroInterface[]) => void;
}

type ModoMapa = "POLIGONO" | "MARCADOR";
type Punto = [number, number];

const CENTRO_HONDURAS: Punto = [14.5, -86.5];

const puntosDesdeGeometria = (
  geometria?: GeometriaPotreroInterface,
): Punto[] => {
  if (!geometria?.coordinates?.[0]) return [];

  return geometria.coordinates[0]
    .slice(0, -1)
    .map(([longitud, latitud]) => [latitud, longitud] as Punto);
};

const coordenadaValida = (lat: number, lng: number) =>
  Number.isFinite(lat) &&
  Number.isFinite(lng) &&
  lat >= -90 &&
  lat <= 90 &&
  lng >= -180 &&
  lng <= 180 &&
  (lat !== 0 || lng !== 0);

const ManejadorClics = ({
  onClick,
}: {
  onClick: (lat: number, lng: number) => void;
}) => {
  useMapEvents({
    click: (event) => onClick(event.latlng.lat, event.latlng.lng),
  });

  return null;
};

const Recentrar = ({
  centro,
  omitirInicial,
}: {
  centro: Punto | null;
  omitirInicial: boolean;
}) => {
  const mapa = useMap();
  const ultimo = useRef<string | null>(null);

  useEffect(() => {
    if (!centro) return;

    const clave = centro.join(",");

    if (ultimo.current === null && omitirInicial) {
      ultimo.current = clave;
      return;
    }

    if (ultimo.current === clave) return;

    ultimo.current = clave;
    mapa.setView(centro, 15, { animate: false });
  }, [centro, omitirInicial, mapa]);

  return null;
};

const PotreroMapa = ({
  geometria,
  marcadores = [],
  centro,
  onGeometriaChange,
  onMarcadoresChange,
  fincaId,
  potreroId,
}: Props) => {
  const t = useTranslations("potreroMapa");

  const [latitudManual, setLatitudManual] = useState("");
  const [longitudManual, setLongitudManual] = useState("");
  const { data: potreros } = useGetPotrerosByFinca(fincaId);

  const potrerosExistentes = useMemo(() => {
    return (potreros?.data ?? [])
      .filter(
        (potrero) =>
          potrero.id !== potreroId &&
          potrero.geometria?.coordinates?.[0]?.length >= 4,
      )
      .map((potrero) => ({
        ...potrero,
        feature: polygon(
          potrero.geometria!.coordinates as Position[][],
        ) as Feature<GeoPolygon>,
      }));
  }, [potreros, potreroId]);

  const [errorGeometria, setErrorGeometria] = useState("");
  const [modo, setModo] = useState<ModoMapa>("POLIGONO");
  const [puntos, setPuntos] = useState<Punto[]>(() =>
    puntosDesdeGeometria(geometria),
  );
  const [tieneGeometriaInicial] = useState(
    () => puntosDesdeGeometria(geometria).length > 0,
  );
  const mapaRef = useRef<LeafletMap | null>(null);
  const [nombreMarcador, setNombreMarcador] = useState("");
  const [tipoMarcador, setTipoMarcador] = useState("GENERAL");

  const lat = Number(centro?.latitud);
  const lng = Number(centro?.longitud);

  const [centroFinca, setCentroFinca] = useState<Punto | null>(
    coordenadaValida(lat, lng) ? [lat, lng] : null,
  );

  useEffect(() => {
    setCentroFinca(coordenadaValida(lat, lng) ? [lat, lng] : null);
  }, [lat, lng]);

  const [posicionInicial] = useState<Punto>(() => {
    const existentes = puntosDesdeGeometria(geometria);
    if (existentes.length > 0) return existentes[0];

    if (coordenadaValida(lat, lng)) return [lat, lng];

    if (marcadores.length > 0) {
      return [marcadores[0].latitud, marcadores[0].longitud];
    }

    return CENTRO_HONDURAS;
  });

  const hayUbicacion =
    coordenadaValida(lat, lng) ||
    puntosDesdeGeometria(geometria).length > 0 ||
    marcadores.length > 0;

  const puntosRef = useRef(puntos);
  const modoRef = useRef(modo);
  const nombreRef = useRef(nombreMarcador);
  const tipoRef = useRef(tipoMarcador);
  const marcadoresRef = useRef(marcadores);
  const callbacksRef = useRef({ onGeometriaChange, onMarcadoresChange });

  useEffect(() => {
    modoRef.current = modo;
    nombreRef.current = nombreMarcador;
    tipoRef.current = tipoMarcador;
    marcadoresRef.current = marcadores;
    callbacksRef.current = { onGeometriaChange, onMarcadoresChange };
  });

  useEffect(() => {
    const nuevosPuntos = puntosDesdeGeometria(geometria);

    puntosRef.current = nuevosPuntos;
    setPuntos(nuevosPuntos);
  }, [geometria]);

  const actualizarPoligono = useCallback((nuevos: Punto[]) => {
    puntosRef.current = nuevos;
    setPuntos(nuevos);

    if (nuevos.length < 3) {
      callbacksRef.current.onGeometriaChange(undefined);
      return;
    }

    const coordenadas = nuevos.map(([latitud, longitud]) => [
      longitud,
      latitud,
    ]);

    coordenadas.push([...coordenadas[0]]);

    callbacksRef.current.onGeometriaChange({
      type: "Polygon",
      coordinates: [coordenadas],
    });
  }, []);

  const eliminarMarcador = (index: number) => {
    callbacksRef.current.onMarcadoresChange(
      marcadoresRef.current.filter((_, i) => i !== index),
    );
  };

  const deshacerPunto = () => {
    const nuevos = puntosRef.current.slice(0, -1);
    actualizarPoligono(nuevos);
    setErrorGeometria("");
  };

  const limpiarPoligono = () => {
    actualizarPoligono([]);

    setLatitudManual("");
    setLongitudManual("");

    setErrorGeometria("");
  };

  const agregarVertice = useCallback(
    (latitud: number, longitud: number) => {
      setErrorGeometria("");

      if (!coordenadaValida(latitud, longitud)) {
        setErrorGeometria(t("errors.invalidCoords"));
        return false;
      }

      const nuevoPunto: Punto = [latitud, longitud];
      const puntosActuales = puntosRef.current;

      const puntoGeo = point([longitud, latitud]);

      const puntoOcupado = potrerosExistentes.some((potrero) =>
        booleanIntersects(puntoGeo, potrero.feature),
      );

      if (puntoOcupado) {
        setErrorGeometria(t("errors.pointOccupied"));
        return false;
      }

      if (puntosActuales.length > 0) {
        const ultimoPunto = puntosActuales[puntosActuales.length - 1];

        const segmento = lineString([
          [ultimoPunto[1], ultimoPunto[0]],
          [longitud, latitud],
        ]);

        const segmentoOcupado = potrerosExistentes.some((potrero) =>
          booleanIntersects(segmento, potrero.feature),
        );

        if (segmentoOcupado) {
          setErrorGeometria(t("errors.segmentOccupied"));
          return false;
        }
      }

      const nuevos = [...puntosActuales, nuevoPunto];

      if (nuevos.length >= 3) {
        const coordenadas = nuevos.map(([la, lo]) => [lo, la]);
        coordenadas.push([...coordenadas[0]]);

        const nuevoPoligono = polygon([coordenadas]);

        const existeInterseccion = potrerosExistentes.some((potrero) =>
          booleanIntersects(nuevoPoligono, potrero.feature),
        );

        if (existeInterseccion) {
          setErrorGeometria(t("errors.polygonOverlap"));
          return false;
        }
      }

      actualizarPoligono(nuevos);

      return true;
    },
    [actualizarPoligono, potrerosExistentes, t],
  );

  const manejarClic = useCallback(
    (latitud: number, longitud: number) => {
      if (modoRef.current === "POLIGONO") {
        agregarVertice(latitud, longitud);
        return;
      }

      setErrorGeometria("");

      const nombre = nombreRef.current.trim();

      if (!nombre) return;

      callbacksRef.current.onMarcadoresChange([
        ...marcadoresRef.current,
        {
          nombre,
          latitud,
          longitud,
          tipo: tipoRef.current,
        },
      ]);

      setNombreMarcador("");
    },
    [agregarVertice],
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setModo("POLIGONO")}
          className={`rounded-md px-4 py-2 text-sm font-medium transition ${
            modo === "POLIGONO"
              ? "bg-teal-600 text-white"
              : "border bg-background hover:bg-muted"
          }`}
        >
          {t("buttons.drawPerimeter")}
        </button>

        <button
          type="button"
          onClick={() => setModo("MARCADOR")}
          className={`rounded-md px-4 py-2 text-sm font-medium transition ${
            modo === "MARCADOR"
              ? "bg-teal-600 text-white"
              : "border bg-background hover:bg-muted"
          }`}
        >
          {t("buttons.addMarkers")}
        </button>

        <button
          type="button"
          disabled={puntos.length === 0}
          onClick={deshacerPunto}
          className="rounded-md border px-3 py-2 text-sm disabled:opacity-40"
        >
          {t("buttons.undoPoint")}
        </button>

        <button
          type="button"
          disabled={puntos.length === 0}
          onClick={limpiarPoligono}
          className="rounded-md border border-red-200 px-3 py-2 text-sm text-red-600 disabled:opacity-40"
        >
          {t("buttons.clearPerimeter")}
        </button>
      </div>

      <div className="rounded-lg border bg-muted/30 p-3">
        {modo === "POLIGONO" ? (
          <p className="text-sm text-muted-foreground">{t("hints.polygon")}</p>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              value={nombreMarcador}
              onChange={(event) => setNombreMarcador(event.target.value)}
              placeholder={t("marker.namePlaceholder")}
              className="h-10 rounded-md border bg-background px-3 text-sm"
            />

            <select
              value={tipoMarcador}
              onChange={(event) => setTipoMarcador(event.target.value)}
              className="h-10 rounded-md border bg-background px-3 text-sm"
            >
              <option value="GENERAL">{t("marker.types.GENERAL")}</option>
              <option value="BEBEDERO">{t("marker.types.BEBEDERO")}</option>
              <option value="COMEDERO">{t("marker.types.COMEDERO")}</option>
              <option value="ENTRADA">{t("marker.types.ENTRADA")}</option>
              <option value="SALIDA">{t("marker.types.SALIDA")}</option>
              <option value="AGUA">{t("marker.types.AGUA")}</option>
              <option value="OTRO">{t("marker.types.OTRO")}</option>
            </select>

            {!nombreMarcador.trim() && (
              <p className="text-xs text-muted-foreground sm:col-span-2">
                {t("hints.markerNameRequired")}
              </p>
            )}
          </div>
        )}
      </div>

      {modo === "POLIGONO" && (
        <div className="space-y-3 rounded-lg border p-4">
          <div>
            <h4 className="text-sm font-semibold">{t("manual.title")}</h4>
            <p className="text-xs text-muted-foreground">
              {t("manual.description")}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
            <div className="space-y-1">
              <label className="text-xs font-medium">
                {t("manual.latitude")}
              </label>
              <input
                type="number"
                step="any"
                min="-90"
                max="90"
                value={latitudManual}
                onChange={(event) => setLatitudManual(event.target.value)}
                placeholder={t("manual.latitudePlaceholder")}
                className="h-10 w-full rounded-md border bg-background px-3 text-sm"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-medium">
                {t("manual.longitude")}
              </label>
              <input
                type="number"
                step="any"
                min="-180"
                max="180"
                value={longitudManual}
                onChange={(event) => setLongitudManual(event.target.value)}
                placeholder={t("manual.longitudePlaceholder")}
                className="h-10 w-full rounded-md border bg-background px-3 text-sm"
              />
            </div>

            <button
              type="button"
              disabled={!latitudManual.trim() || !longitudManual.trim()}
              onClick={() => {
                const agregado = agregarVertice(
                  Number(latitudManual),
                  Number(longitudManual),
                );

                if (agregado) {
                  setLatitudManual("");
                  setLongitudManual("");
                }
              }}
              className="h-10 rounded-md bg-teal-600 px-4 text-sm font-medium text-white hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {t("manual.addPoint")}
            </button>
          </div>

          <p className="text-xs text-muted-foreground">{t("manual.hint")}</p>
        </div>
      )}

      {errorGeometria && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {errorGeometria}
        </div>
      )}

      <div className="relative z-0 h-[450px] overflow-hidden rounded-xl border">
        <MapContainer
          center={posicionInicial}
          zoom={hayUbicacion ? 15 : 7}
          maxZoom={20}
          scrollWheelZoom
          className="h-full w-full"
          ref={mapaRef}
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

          <Recentrar
            centro={centroFinca}
            omitirInicial={tieneGeometriaInicial}
          />
          <ManejadorClics onClick={manejarClic} />

          {potrerosExistentes.map((potrero) => {
            const posiciones = puntosDesdeGeometria(potrero.geometria);

            if (posiciones.length < 3) return null;

            return (
              <Polygon
                key={potrero.id}
                positions={posiciones}
                pathOptions={{
                  color: "#2563eb",
                  weight: 2,
                  fillColor: "#3b82f6",
                  fillOpacity: 0.25,
                }}
              >
                <Popup>
                  <div className="space-y-1">
                    <strong>{potrero.nombre}</strong>
                    <p>
                      {t("popup.area")}: {potrero.area_hectareas} ha
                    </p>
                    <p>
                      {t("popup.status")}: {potrero.estado}
                    </p>
                    <p>
                      {t("popup.pasture")}:{" "}
                      {potrero.tipo_pastura || t("popup.pastureNotSpecified")}
                    </p>
                  </div>
                </Popup>
              </Polygon>
            );
          })}

          {centroFinca && (
            <CircleMarker
              center={centroFinca}
              radius={8}
              pathOptions={{
                color: "#ffffff",
                weight: 2,
                fillColor: "#2563eb",
                fillOpacity: 1,
              }}
            >
              <Popup>
                <strong>{centro?.nombre || t("popup.farm")}</strong>
                <br />
                {t("popup.referenceLocation")}
                <br />
                {centroFinca[0].toFixed(6)}, {centroFinca[1].toFixed(6)}
              </Popup>
            </CircleMarker>
          )}

          {puntos.length >= 3 ? (
            <Polygon
              positions={puntos}
              pathOptions={{
                color: "#0d9488",
                weight: 3,
                fillColor: "#14b8a6",
                fillOpacity: 0.35,
              }}
            />
          ) : puntos.length >= 2 ? (
            <Polyline
              positions={puntos}
              pathOptions={{
                color: "#0d9488",
                weight: 3,
              }}
            />
          ) : null}

          {puntos.map((punto, index) => (
            <CircleMarker
              key={`vertice-${index}`}
              center={punto}
              radius={6}
              pathOptions={{
                color: "#ffffff",
                weight: 2,
                fillColor: "#0d9488",
                fillOpacity: 1,
              }}
            >
              <Popup>
                <div className="space-y-1">
                  <strong>
                    {t("popup.vertex")} {index + 1}
                  </strong>

                  <p>
                    {t("popup.latitude")}: {punto[0].toFixed(7)}
                  </p>
                  <p>
                    {t("popup.longitude")}: {punto[1].toFixed(7)}
                  </p>
                </div>
              </Popup>
            </CircleMarker>
          ))}

          {potrerosExistentes.flatMap((potrero) =>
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
                  {marcador.tipo || t("marker.types.GENERAL")}
                </Popup>
              </CircleMarker>
            )),
          )}

          {marcadores.map((marcador, index) => (
            <CircleMarker
              key={`${marcador.nombre}-${index}`}
              center={[marcador.latitud, marcador.longitud]}
              radius={9}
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
                {marcador.tipo || t("marker.types.GENERAL")}
                <br />
                {marcador.latitud.toFixed(6)}, {marcador.longitud.toFixed(6)}
              </Popup>
            </CircleMarker>
          ))}
        </MapContainer>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-lg border p-3">
          <p className="text-sm text-muted-foreground">{t("stats.vertices")}</p>
          <p className="text-xl font-semibold">{puntos.length}</p>
          <p className="text-xs text-muted-foreground">
            {puntos.length >= 3
              ? t("stats.validPerimeter")
              : t("stats.minPoints")}
          </p>
        </div>

        <div className="rounded-lg border p-3">
          <p className="text-sm text-muted-foreground">{t("stats.markers")}</p>
          <p className="text-xl font-semibold">{marcadores.length}</p>
        </div>

        <div className="rounded-lg border p-3">
          <p className="text-sm text-muted-foreground">
            {t("stats.referenceLocation")}
          </p>
          <p className="text-sm font-semibold">
            {centro?.nombre || t("stats.defaultLocation")}
          </p>
          <p className="text-xs text-muted-foreground">
            {(centroFinca ?? posicionInicial)[0].toFixed(5)},{" "}
            {(centroFinca ?? posicionInicial)[1].toFixed(5)}
          </p>
        </div>
      </div>

      {marcadores.length > 0 && (
        <div className="space-y-2">
          <h4 className="text-sm font-semibold">{t("markersList.title")}</h4>

          {marcadores.map((marcador, index) => (
            <div
              key={`${marcador.nombre}-${index}`}
              className="flex items-center justify-between gap-3 rounded-lg border p-3"
            >
              <div>
                <p className="text-sm font-medium">{marcador.nombre}</p>
                <p className="text-xs text-muted-foreground">
                  {marcador.tipo} · {marcador.latitud.toFixed(5)},{" "}
                  {marcador.longitud.toFixed(5)}
                </p>
              </div>

              <button
                type="button"
                onClick={() => eliminarMarcador(index)}
                className="text-sm text-red-600 hover:underline"
              >
                {t("markersList.delete")}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PotreroMapa;
