import { Component, Input } from '@angular/core';
import { BadgeType } from '../../../shared/interfaces/badge.interface';
import { Proveedor, ProveedorCategoria } from '../../interfaces/proveedores.interface';

/**
 * Componente de tabla de proveedores.
 *
 * Se utiliza para mostrar un listado de proveedores en una tabla,
 * mostrando información como nombre, contacto, teléfono y un badge
 * visual que indica la categoría de cada proveedor.
 *
 * @remarks
 * Este componente recibe los proveedores desde un componente padre
 * a través del Input `proveedores` y utiliza el mapeo `categoriaMap`
 * para asignar colores a los badges según la categoría.
 *
 * @example
 * ```html
 * <app-table-proveedores [proveedores]="proveedoresList"></app-table-proveedores>
 * ```
 */
@Component({
  selector: 'app-table-proveedores',
  templateUrl: './table-proveedores.component.html',
  standalone: false,
})
export class TableProveedoresComponent {
  /**
   * Listado de proveedores que se mostrarán en la tabla.
   * @type {Proveedor[]}
   */
  @Input() proveedores: Proveedor[] = [];

  /**
   * Mapeo de categorías de proveedores a tipos de Badge.
   * @type {Record<ProveedorCategoria, BadgeType>}
   */
  categoriaMap: Record<ProveedorCategoria, BadgeType> = {
    'Materia Prima': 'success',
    'Servicios': 'primary',
    'Tecnologia': 'warning',
    'Logistica': 'danger',
  }
}