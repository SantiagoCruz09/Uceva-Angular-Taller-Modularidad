import { Component, inject, OnInit } from '@angular/core';
import { Game } from '../../interfaces/juegos.interface';
import { JuegosService } from '../../services/juegos.service';

/**
 * Componente contenedor de juegos.
 *
 * Se utiliza para gestionar y mostrar un listado de videojuegos
 * utilizando el componente `TableJuegosComponent`.
 *
 * @remarks
 * Este componente se encarga de consumir el servicio `JuegosService`
 * para obtener los juegos desde la API de FreeToGame y pasarlos al
 * componente de tabla.
 *
 * @example
 * ```html
 * <app-list-juegos></app-list-juegos>
 * ```
 */
@Component({
  selector: 'app-list-juegos',
  template: `<app-table-juegos [juegos]="juegos"></app-table-juegos>`,
  standalone: false,
})
export class ListJuegosComponent implements OnInit {
  /**
   * Listado de juegos obtenidos desde la API.
   * @type {Game[]}
   */
  juegos: Game[] = [];

  /**
   * Servicio para obtener juegos desde la API de FreeToGame.
   */
  private juegosService = inject(JuegosService);

  /**
   * Inicializa el componente y carga los juegos.
   */
  ngOnInit(): void {
    this.juegosService.getAllGames().subscribe({
      next: (juegos) => this.juegos = juegos,
      error: (error) => console.error(error),
    });
  }
}