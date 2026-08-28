/**
 * Interfaz que representa un proveedor del sistema.
 *
 * Contiene la información básica necesaria para mostrar un proveedor
 * en la tabla o en cualquier componente de listado.
 *
 * @remarks
 * Cada proveedor debe tener un `id` único, un `nombre`, una persona
 * de `contacto`, un `telefono` y una `categoria` que indica el tipo
 * de producto o servicio que ofrece.
 *
 * @example
 * ```ts
 * const proveedor: Proveedor = {
 *   id: 1,
 *   nombre: 'Distribuciones El Roble',
 *   contacto: 'Fernando Salas',
 *   telefono: '311 222 3344',
 *   categoria: 'Materia Prima'
 * };
 * ```
 */
export interface Proveedor {
  /** Identificador único del proveedor */
  id: number;

  /** Nombre o razón social del proveedor */
  nombre: string;

  /** Persona de contacto del proveedor */
  contacto: string;

  /** Teléfono de contacto del proveedor */
  telefono: string;

  /** Categoría del proveedor */
  categoria: ProveedorCategoria;
}

/**
 * Categoría de un proveedor.
 *
 * @remarks
 * Este tipo restringe la categoría a los valores predefinidos:
 * - 'Materia Prima'
 * - 'Servicios'
 * - 'Tecnologia'
 * - 'Logistica'
 *
 * Se utiliza principalmente para mapear badges de colores en la UI.
 *
 * @example
 * ```ts
 * const categoria: ProveedorCategoria = 'Tecnologia';
 * ```
 */
export type ProveedorCategoria = 'Materia Prima' | 'Servicios' | 'Tecnologia' | 'Logistica';