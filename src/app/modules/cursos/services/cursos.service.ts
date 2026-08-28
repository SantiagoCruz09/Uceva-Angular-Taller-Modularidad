import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { COURSES } from '../../../core/config/cursos.config';
import { Course } from '../interfaces/cursos.interface';

/**
 * Servicio para gestionar cursos.
 *
 * Se encarga de proporcionar métodos para obtener los cursos de la aplicación.
 * Actualmente devuelve un listado de cursos de ejemplo definidos en `COURSES`.
 *
 * @remarks
 * Este servicio está registrado a nivel raíz (`providedIn: 'root'`) y puede ser
 * inyectado en cualquier componente que necesite acceder a los cursos.
 *
 * @example
 * ```ts
 * constructor(private cursosService: CursosService) {}
 *
 * ngOnInit() {
 *   this.cursosService.getAllCourses().subscribe(courses => {
 *     console.log(courses);
 *   });
 * }
 * ```
 */
@Injectable({
  providedIn: 'root',
})
export class CursosService {
  /**
   * Obtiene todos los cursos disponibles.
   *
   * @returns Observable con el listado de cursos (`Course[]`).
   */
  getAllCourses(): Observable<Course[]> {
    return of(COURSES);
  }
}