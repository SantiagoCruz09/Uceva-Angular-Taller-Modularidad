import { Course } from "../../modules/cursos/interfaces/cursos.interface";

/**
 * Listado de cursos del sistema.
 *
 * Esta constante representa un conjunto de datos de prueba (mock)
 * que simula la respuesta de un backend REST.
 *
 * Se utiliza principalmente para:
 * - Pruebas unitarias
 * - Prácticas de componentes
 * - Ejercicios de arquitectura modular
 *
 * @type {Course[]}
 */
export const COURSES: Course[] = [
  {
    id: 1,
    name: 'Arquitectura de Software',
    credits: 3,
    professor: 'Juan Pérez',
    area: 'Software'
  },
  {
    id: 2,
    name: 'Redes de Computadores',
    credits: 4,
    professor: 'Ana Torres',
    area: 'Redes'
  },
  {
    id: 3,
    name: 'Bases de Datos I',
    credits: 3,
    professor: 'Carlos Ruiz',
    area: 'Bases de Datos'
  },
  {
    id: 4,
    name: 'Sistemas Operativos',
    credits: 4,
    professor: 'Laura Gómez',
    area: 'Sistemas'
  },
  {
    id: 5,
    name: 'Ingeniería de Software',
    credits: 3,
    professor: 'Pedro Díaz',
    area: 'Software'
  },
  {
    id: 6,
    name: 'Bases de Datos II',
    credits: 3,
    professor: 'María López',
    area: 'Bases de Datos'
  }
];