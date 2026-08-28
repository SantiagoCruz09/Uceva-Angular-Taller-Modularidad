/**
 * Interfaz que representa un videojuego obtenido desde la API de FreeToGame.
 *
 * @remarks
 * Generada a partir de una muestra del JSON real usando quicktype.io.
 * Los campos `genre` y `platform` se tipan como `string` (no como union type)
 * porque los valores provienen de una API externa que no controlamos y puede
 * agregar categorías nuevas en cualquier momento.
 *
 * @example
 * ```ts
 * const juego: Game = {
 *   id: 540,
 *   title: 'Overwatch',
 *   thumbnail: 'https://www.freetogame.com/g/540/thumbnail.jpg',
 *   short_description: 'A hero-focused first-person team shooter.',
 *   game_url: 'https://www.freetogame.com/open/overwatch',
 *   genre: 'Shooter',
 *   platform: 'PC (Windows)',
 *   publisher: 'Activision Blizzard',
 *   developer: 'Blizzard Entertainment',
 *   release_date: '2022-10-04',
 *   freetogame_profile_url: 'https://www.freetogame.com/overwatch'
 * };
 * ```
 */
export interface Game {
  /** Identificador único del juego en FreeToGame */
  id: number;

  /** Título del juego */
  title: string;

  /** URL de la imagen miniatura */
  thumbnail: string;

  /** Descripción corta del juego */
  short_description: string;

  /** URL para jugar directamente */
  game_url: string;

  /** Género del juego (valor libre desde la API externa) */
  genre: string;

  /** Plataforma disponible (valor libre desde la API externa) */
  platform: string;

  /** Publisher (empresa distribuidora) del juego */
  publisher: string;

  /** Desarrollador del juego */
  developer: string;

  /** Fecha de lanzamiento, en formato string (ej. "2022-10-04") */
  release_date: string;

  /** URL del perfil del juego en FreeToGame */
  freetogame_profile_url: string;
}