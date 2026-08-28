import { Component, Input } from '@angular/core';
import { BadgeType } from '../../../shared/interfaces/badge.interface';
import { Game } from '../../interfaces/juegos.interface';

@Component({
  selector: 'app-table-juegos',
  templateUrl: './table-juegos.component.html',
  standalone: false,
})
export class TableJuegosComponent {
  @Input() juegos: Game[] = [];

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
   * Devuelve el color de badge según el género.
   * Si el género no está en el mapa, retorna un color por defecto.
   */
  getGenreBadge(genre: string): BadgeType {
    return this.genreMap[genre] ?? 'secondary';
  }
}