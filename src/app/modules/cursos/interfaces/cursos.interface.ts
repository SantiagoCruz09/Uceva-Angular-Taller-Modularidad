/**
 * Interfaz que representa un curso del sistema.
 *
 * @remarks
 * Cada curso debe tener un `id` único, un `name`, los `credits`
 * (créditos académicos), el `professor` a cargo y un `area`
 * que indica a qué área académica pertenece.
 *
 * @example
 * ```ts
 * const curso: Course = {
 *   id: 1,
 *   name: 'Arquitectura de Software',
 *   credits: 3,
 *   professor: 'Juan Pérez',
 *   area: 'Software'
 * };
 * ```
 */
export interface Course {
  /** Identificador único del curso */
    id: number;

  /** Nombre del curso */
    name: string;

  /** Créditos académicos del curso */
    credits: number;

  /** Docente encargado del curso */
    professor: string;

  /** Área académica del curso */
    area: CourseArea;
}

/**
 * Área académica de un curso.
 *
 * @remarks
 * Este tipo restringe el área a los valores predefinidos:
 * - 'Sistemas'
 * - 'Redes'
 * - 'Bases de Datos'
 * - 'Software'
 *
 * Se utiliza principalmente para mapear badges de colores en la UI.
 *
 * @example
 * ```ts
 * const area: CourseArea = 'Software';
 * ```
 */
export type CourseArea = 'Sistemas' | 'Redes' | 'Bases de Datos' | 'Software';