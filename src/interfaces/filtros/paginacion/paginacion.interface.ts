import { EstadoPedido } from "@/api/pedidos/interface/crear-pedido.interface";
import { EstadoDestete } from "@/interfaces/enums/destetes/destetes.enum";
import { TipoPublicacion } from "@/interfaces/enums/market/tipo_publicacion.enum";
import { TipoAgroservicio } from "@/interfaces/enums/paquetes/paquetes.enum";
import { EstadoPotrero } from "@/interfaces/enums/potreros/estado-potrero.enum";

export interface PaginationInterface {
  limit?: number;
  offset?: number;
  principal?: boolean;
  mostrar?: boolean;
  name?: string;
  empleado?: string;
  departamento?: string;
  mostrarLight?: boolean;
  municipio?: string;
  sexo?: string;
  nombre?: string;
  categoria?: string;
  tipo_agro?: TipoAgroservicio;
  search?: string;
  subcategoria?: string;
  tipo_producto?: string;
  indicaciones?: string;
  tipo_uso?: string;
  tipo_servicio?: string;
  tipo_publicacion?: TipoPublicacion;
  marca?: string;
  proveedor?: string;
  producto?: string;
  tipo_categoria?: string;
  raza?: string;
  priceMax?: number;
  priceMin?: number;

  estadoDestete?: EstadoDestete;

  estado?: EstadoPedido;

  estadoPotrero?: EstadoPotrero;

  insumo?: string;
  sucursal?: string;

  tipoPago?: string;
  tipoMantenimiento?: string;

  metodoPago?: string;
  metodo_pago?: string;

  numeroFactura?: string;
  servicio?: string;

  rol?: string;
  pais?: string;

  fincaId?: string;
  potreroId?: string;
  fincaNombre?: string;

  especieId?: string;
  especie?: string;

  identificador?: string;

  fecha?: string;
  fechaInicio?: string;
  fechaFin?: string;

  year?: number;

  animalId?: string;

  intensidad?: string;
  mes?: string;

  trabajadorId?: string;

  equipoId?: string;
  actividadId?: string;
  operadorId?: string;

  activos?: boolean;
  activo?: boolean;
  is_market?: boolean;
  destacada?: boolean;

  latitud?: number;
  longitud?: number;

  limite?: number;
  radio?: number;

  usarGoogleMaps?: boolean;

  categoriaId?: string;

  subcategoriaId?: string;

  tipoProductoId?: string;
}
