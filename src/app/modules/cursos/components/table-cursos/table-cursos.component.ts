import { Component, Input } from '@angular/core';
import { BadgeType } from '../../../shared/interfaces/badge.interface';
import { Course, CourseArea } from '../../interfaces/cursos.interface';

/**
 * Componente de tabla de cursos.
 *
 * Se utiliza para mostrar un listado de cursos en una tabla,
 * mostrando información como nombre, créditos, docente y un badge
 * visual que indica el área de cada curso.
 *
 * @remarks
 * Este componente recibe los cursos desde un componente padre
 * a través del Input `courses` y utiliza el mapeo `areaMap`
 * para asignar colores a los badges según el área.
 *
 * @example
 * ```html
 * <app-table-cursos [courses]="coursesList"></app-table-cursos>
 * ```
 */
@Component({
  selector: 'app-table-cursos',
  templateUrl: './table-cursos.component.html',
  standalone: false,
})
export class TableCursosComponent {
  /**
   * Listado de cursos que se mostrarán en la tabla.
   * @type {Course[]}
   */
  @Input() courses: Course[] = [];

  /**
   * Mapeo de áreas de cursos a tipos de Badge.
   * @type {Record<CourseArea, BadgeType>}
   */
  areaMap: Record<CourseArea, BadgeType> = {
    'Sistemas': 'success',
    'Redes': 'primary',
    'Bases de Datos': 'warning',
    'Software': 'danger',
  }
}