import { Component, Input } from '@angular/core';
import { BadgeType } from '../../../shared/interfaces/badge.interface';
import { Game } from '../../interfaces/juegos.interface';

/**
 * Componente de tabla de juegos.
 *
 * Se utiliza para mostrar un listado de videojuegos en una tabla,
 * incluyendo un badge de color según el género de cada juego.
 *
 * @remarks
 * Este componente recibe los juegos desde un componente padre a través
 * del Input `juegos`. Como el género proviene de una API externa (no
 * es un valor fijo controlado por la aplicación), el color del badge
 * se calcula con el método `getGenreBadge`, que aplica un color por
 * defecto para cualquier género no contemplado en `genreMap`.
 *
 * @example
 * ```html
 * <app-table-juegos [juegos]="juegosList"></app-table-juegos>
 * ```
 */
@Component({
  selector: 'app-table-juegos',
  templateUrl: './table-juegos.component.html',
  standalone: false,
})
export class TableJuegosComponent {
  /**
   * Listado de juegos que se mostrarán en la tabla.
   * @type {Game[]}
   */
  @Input() juegos: Game[] = [];

  /**
   * Mapeo de géneros conocidos a tipos de Badge.
   * Los géneros no incluidos aquí usan un color por defecto.
   * @type {Record<string, BadgeType>}
   */
  private genreMap: Record<string, BadgeType> = {
    'Shooter': 'danger',
    'MMORPG': 'primary',
    'MMO': 'primary',
    'MOBA': 'success',
    'Battle Royale': 'warning',
    'Fighting': 'danger',
    'Action': 'success',
    'Dungeon Crawler': 'warning',
  };

  /**
   * Devuelve el color de badge correspondiente a un género.
   *
   * @param genre - Género del juego recibido desde la API.
   * @returns Tipo de badge asociado, o 'secondary' si el género no está mapeado.
   */
  getGenreBadge(genre: string): BadgeType {
    return this.genreMap[genre] ?? 'secondary';
  }
}