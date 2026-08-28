import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { PROVEEDORES } from '../../../core/config/proveedores.config';
import { Proveedor } from '../interfaces/proveedores.interface';

/**
 * Servicio para gestionar proveedores.
 *
 * Se encarga de proporcionar métodos para obtener los proveedores de la aplicación.
 * Actualmente devuelve un listado de proveedores de ejemplo definidos en `PROVEEDORES`.
 *
 * @remarks
 * Este servicio está registrado a nivel raíz (`providedIn: 'root'`) y puede ser
 * inyectado en cualquier componente que necesite acceder a los proveedores.
 *
 * @example
 * ```ts
 * constructor(private proveedoresService: ProveedoresService) {}
 *
 * ngOnInit() {
 *   this.proveedoresService.getAllProveedores().subscribe(proveedores => {
 *     console.log(proveedores);
 *   });
 * }
 * ```
 */
@Injectable({
  providedIn: 'root',
})
export class ProveedoresService {
  /**
   * Obtiene todos los proveedores disponibles.
   *
   * @returns Observable con el listado de proveedores (`Proveedor[]`).
   */
  getAllProveedores(): Observable<Proveedor[]> {
    return of(PROVEEDORES);
  }
}