import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Game } from '../interfaces/juegos.interface';

/**
 * Servicio para consumir la API pública de FreeToGame.
 *
 * @remarks
 * A diferencia de `CursosService` o `ProveedoresService`, este servicio
 * NO usa datos desde `core/config` — consume una API externa real
 * mediante `HttpClient`.
 *
 * @example
 * ```ts
 * constructor(private juegosService: JuegosService) {}
 *
 * ngOnInit() {
 *   this.juegosService.getAllGames().subscribe(games => {
 *     console.log(games);
 *   });
 * }
 * ```
 */
@Injectable({
  providedIn: 'root',
})
export class JuegosService {
  /**
   * Cliente HTTP inyectado para realizar peticiones a la API.
   */
  private http = inject(HttpClient);

  /**
   * URL base de la API de FreeToGame.
   */
  private apiUrl = 'https://www.freetogame.com/api/games';

  /**
   * Obtiene todos los juegos disponibles desde la API de FreeToGame.
   *
   * @returns Observable con el listado de juegos (`Game[]`).
   */
  getAllGames(): Observable<Game[]> {
    return this.http.get<Game[]>(this.apiUrl);
  }
}