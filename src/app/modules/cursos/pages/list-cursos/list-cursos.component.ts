import { Component, inject, OnInit } from '@angular/core';
import { Course } from '../../interfaces/cursos.interface';
import { CursosService } from '../../services/cursos.service';

/**
 * Componente contenedor de cursos.
 *
 * Se utiliza para gestionar y mostrar un listado de cursos
 * utilizando el componente `TableCursosComponent`.
 *
 * @remarks
 * Este componente se encarga de consumir el servicio `CursosService`
 * para obtener los cursos y pasarlos al componente de tabla.
 *
 * @example
 * ```html
 * <app-list-cursos></app-list-cursos>
 * ```
 */
@Component({
  selector: 'app-list-cursos',
  template: `<app-table-cursos [courses]="courses"></app-table-cursos>`,
  standalone: false,
})
export class ListCursosComponent implements OnInit {
  /**
   * Listado de cursos obtenidos desde el servicio.
   * @type {Course[]}
   */
  courses: Course[] = [];

  /**
   * Servicio para obtener cursos.
   */
  private cursosService = inject(CursosService);

  /**
   * Inicializa el componente y carga los cursos.
   */
  ngOnInit(): void {
    this.cursosService.getAllCourses().subscribe({
      next: (courses) => this.courses = courses,
      error: (error) => console.error(error),
    });
  } 
}