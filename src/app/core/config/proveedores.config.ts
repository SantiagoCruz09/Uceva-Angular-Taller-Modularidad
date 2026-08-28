import { Proveedor } from "../../modules/proveedores/interfaces/proveedores.interface";

/**
 * Listado de proveedores del sistema.
 *
 * Esta constante representa un conjunto de datos de prueba (mock)
 * que simula la respuesta de un backend REST.
 *
 * @type {Proveedor[]}
 */
export const PROVEEDORES: Proveedor[] = [
  {
    id: 1,
    nombre: 'Distribuciones El Roble',
    contacto: 'Fernando Salas',
    telefono: '311 222 3344',
    categoria: 'Materia Prima'
  },
  {
    id: 2,
    nombre: 'TechSupply SAS',
    contacto: 'Marcela Ortiz',
    telefono: '320 555 1122',
    categoria: 'Tecnologia'
  },
  {
    id: 3,
    nombre: 'Transportes del Valle',
    contacto: 'Julián Rojas',
    telefono: '312 888 9900',
    categoria: 'Logistica'
  },
  {
    id: 4,
    nombre: 'Consultoría Integral S.A.',
    contacto: 'Diana Mora',
    telefono: '300 777 4455',
    categoria: 'Servicios'
  },
  {
    id: 5,
    nombre: 'Agroinsumos del Cauca',
    contacto: 'Wilson Pardo',
    telefono: '315 444 6677',
    categoria: 'Materia Prima'
  },
  {
    id: 6,
    nombre: 'Redes y Cableado JR',
    contacto: 'Camila Vargas',
    telefono: '318 999 2233',
    categoria: 'Tecnologia'
  }
];