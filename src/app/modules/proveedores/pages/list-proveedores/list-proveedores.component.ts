import { Component, inject, OnInit } from '@angular/core';
import { Proveedor } from '../../interfaces/proveedores.interface';
import { ProveedoresService } from '../../services/proveedores.service';

/**
 * Componente contenedor de proveedores.
 *
 * Se utiliza para gestionar y mostrar un listado de proveedores
 * utilizando el componente `TableProveedoresComponent`.
 *
 * @remarks
 * Este componente se encarga de consumir el servicio `ProveedoresService`
 * para obtener los proveedores y pasarlos al componente de tabla.
 *
 * @example
 * ```html
 * <app-list-proveedores></app-list-proveedores>
 * ```
 */
@Component({
  selector: 'app-list-proveedores',
  template: `<app-table-proveedores [proveedores]="proveedores"></app-table-proveedores>`,
  standalone: false,
})
export class ListProveedoresComponent implements OnInit {
  /**
   * Listado de proveedores obtenidos desde el servicio.
   * @type {Proveedor[]}
   */
  proveedores: Proveedor[] = [];

  /**
   * Servicio para obtener proveedores.
   */
  private proveedoresService = inject(ProveedoresService);

  /**
   * Inicializa el componente y carga los proveedores.
   */
  ngOnInit(): void {
    this.proveedoresService.getAllProveedores().subscribe({
      next: (proveedores) => this.proveedores = proveedores,
      error: (error) => console.error(error),
    });
  }
}