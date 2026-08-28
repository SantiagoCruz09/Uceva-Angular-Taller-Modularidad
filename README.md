# 🧪 Taller: Módulos en Angular

- Este proyecto fue generado utilizando [Angular CLI](https://github.com/angular/angular-cli) 20.3.14.

- El objetivo del taller es practicar la creación y organización de módulos y componentes en una aplicación Angular.

## 📋 Requisitos Previos

Antes de iniciar, asegúrate de tener instaladas las siguientes herramientas:

- Node.js
- npm
- Angular CLI
- Git
- Visual Studio Code

Puedes verificar Angular CLI en consola con: ```ng version```

## ▶️ Iniciar el Proyecto en Modo Desarrollo

Sigue estos pasos para ejecutar el proyecto localmente:

### 1️⃣ Abrir la consola

Ubícate en la raíz del proyecto (donde se encuentra el archivo package.json).

### 2️⃣ Instalar dependencias

```npm i```

### 3️⃣ Ejecutar el proyecto

```npm run start``` o ```ng serve```

### 4️⃣ Abrir en el navegador

Cuando el servidor esté en ejecución, abre un navegador y accede a: `http://localhost:4200/`


## 🧪 Pruebas Unitarias

El proyecto utiliza Jest para la ejecución de pruebas unitarias.

### ▶️ Ejecutar pruebas una sola vez

```npm run test```

### 🔁 Ejecutar pruebas en modo watch

Este modo vuelve a ejecutar las pruebas cada vez que se detecta un cambio en el código.

```npm run test:watch```

### 🔁 Ejecutar coverage de pruebas

Este modo permite ejecutar todas las pruebas unitarias del proyecto y generar un reporte de cobertura, el cual muestra qué porcentaje del código fuente está siendo validado por las pruebas.

```npm run test:coverage```

### 📘 Generar documentación con Compodoc

Este modo permite generar la documentación técnica del proyecto a partir de los comentarios JSDoc en el código fuente, facilitando la visualización de la API del Design System y sus componentes.

El comando genera un sitio estático con la documentación del proyecto, incluyendo componentes, interfaces, tipos, módulos y diagramas de dependencias.

```npm run compodoc```

## ⚙️ Generación de Archivos con Angular CLI
A continuación se presentan los comandos más utilizados para generar módulos y componentes.

### 📦 Generar un módulo con archivo de rutas

```ng g m [ruta]/[nombre-modulo] --routing```

#### Ejemplo:

```ng g m modules/users --routing```

#### Archivos Generados

```
src/app/modules/users
├──users.module.ts
└──users-routing.module.ts
```

### 🧩 Generar un componente (con carpeta propia)

```ng g c [ruta]/[nombre-componente] --standalone=false```

#### Ejemplo:

```ng g c modules/users/components/table-users --standalone=false```

#### Archivos Generados

```
src/app/modules/users/components/table-users/
├── table-users.html
├── table-users.scss
├── table-users.spec.ts
└── table-users.ts
```

### 📄 Generar un componente sin carpeta (--flat)

```ng g c [ruta]/[nombre-componente] --standalone=false --flat```

#### Ejemplo:

```ng g c modules/users/components/table-users/table-users.component --standalone=false --flat```

#### Archivos Generados

```
src/app/modules/users/components/table-users/
├──table-users.component.html
├──table-users.component.scss
├──table-users.component.spec.ts
└──table-users.component.ts
```

### 🎓 Observaciones Importantes

- En este taller NO se utilizan componentes standalone
- Todos los componentes deben pertenecer a un NgModule
- Mantener una estructura clara favorece la escalabilidad y mantenibilidad
- Usar Angular CLI evita errores de configuración manual


                            Documentacón consumo de api consultada

Integrantes 
Santiago Alejandro Santacruz Cuellar
Juan Felipe Castro Marulanda


# Módulos desarrollados

Como parte del Taller 2 - Modularidad, se agregaron 3 módulos nuevos sobre la base del proyecto original:

### Sección 1 — Datos desde Core Config

- **Cursos** (`/cursos`): listado de cursos académicos, con datos definidos en `core/config/cursos.config.ts`.
- **Proveedores** (`/proveedores`): listado de proveedores, con datos definidos en `core/config/proveedores.config.ts`.

### Sección 2 — Consumo de API externa

- **Juegos** (`/juegos`): listado de videojuegos gratuitos, obtenido en tiempo real desde una API pública.

## 📡 API consultada

**Nombre:** FreeToGame API (Free-To-Play Games Database API)

**Documentación oficial:** https://www.freetogame.com/api-doc

**Endpoint utilizado:**

GET https://www.freetogame.com/api/games


**Autenticación:** No requiere API key ni registro.

**Descripción:** Devuelve un listado de videojuegos gratuitos (free-to-play), incluyendo título, género, plataforma, desarrollador, publisher, fecha de lanzamiento y enlaces a imagen y perfil del juego.

**Uso en el proyecto:** El módulo `Juegos` consume este endpoint mediante `HttpClient` desde `JuegosService`, y muestra los resultados en una tabla con badges de color según el género de cada juego (los géneros no contemplados en el mapa de colores reciben un color por defecto, ya que la API puede agregar nuevas categorías sin previo aviso).

**Interface generada con:** [quicktype.io](https://app.quicktype.io/), a partir de una muestra real del JSON devuelto por la API.

## 📘 Documentación técnica

El proyecto cuenta con documentación generada mediante Compodoc, con 100% de cobertura. Para generarla y visualizarla:

```bash
npm run compodoc
npx compodoc -p tsconfig.doc.json -s
```

Luego abre `http://localhost:8080` en el navegador.

## 🤖 Uso de Inteligencia Artificial

Durante el desarrollo de este taller se utilizó Claude (Anthropic) como herramienta de apoyo y guía de aprendizaje, principalmente para:

- Explicar el funcionamiento de NgModules, Angular CLI y el patrón contenedor/presentación (page + table) usado en el proyecto base.
- Resolver errores de compilación y configuración encontrados durante el desarrollo (por ejemplo, el manejo de sufijos de archivo en Angular CLI 20, y la migración de RestCountries a FreeToGame tras la deprecación de la API original).
- Guiar el proceso de generación de interfaces con quicktype.io a partir de datos reales de la API.
- Reforzar buenas prácticas de documentación (JSDoc/Compodoc) y control de versiones con Git.

Todo el código fue escrito, revisado, probado y ajustado manualmente, verificando su funcionamiento en el navegador y en consola en cada paso. La IA se usó como apoyo para entender la lógica y los conceptos de Angular (módulos, servicios, interfaces, HttpClient), no como sustituto del aprendizaje ni del desarrollo propio.## 🤖 Uso de Inteligencia Artificial


## 🔗 Repositorio

https://github.com/SantiagoCruz09/Uceva-Angular-Taller-Modularidad
