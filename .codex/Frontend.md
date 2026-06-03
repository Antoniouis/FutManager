# Frontend.md

## Objetivo

Desarrollar una aplicación frontend moderna utilizando React para gestionar la información de FUT Manager.

La aplicación debe consumir la API REST desarrollada en Spring Boot y permitir realizar todas las operaciones CRUD sobre las entidades:

* Equipo
* Jugador
* CartaFUT

También deberá visualizar los resultados de los tests unitarios y la información generada por los agentes IA.

---

# Tecnologías Obligatorias

Utilizar:

* React 18+
* Vite
* React Router DOM
* Axios
* CSS Modules o CSS tradicional
* React Hooks

No utilizar jQuery.

---

# Configuración del Proyecto

Puerto frontend:

5173

Backend:

http://localhost:8081

Todas las llamadas a la API deben realizarse mediante Axios.

---

# Estructura del Proyecto

src/

* assets/
* components/
* pages/
* services/
* hooks/
* layouts/
* styles/
* router/
* App.jsx
* main.jsx

---

# Navegación

Configurar React Router.

Rutas obligatorias:

/

/equipos

/jugadores

/cartas

/tests

/agentes

/*

La ruta "*" debe mostrar una página 404.

---

# Layout Principal

Crear un layout reutilizable.

Debe contener:

* Navbar superior
* Contenedor principal
* Footer

El Layout debe utilizarse en toda la aplicación.

---

# Navbar

Opciones del menú:

* Inicio
* Equipos
* Jugadores
* Cartas FUT
* Tests
* Agentes IA

Debe permanecer visible durante toda la navegación.

---

# Página Inicio

Ruta:

/

Objetivo:

Presentar la aplicación.

Mostrar:

* Nombre del proyecto
* Descripción
* Tecnologías utilizadas
* Resumen de funcionalidades

Además mostrar:

* Número de equipos registrados
* Número de jugadores registrados
* Número de cartas FUT registradas

Estos datos deben obtenerse desde el backend.

---

# Gestión de Equipos

Ruta:

/equipos

Funcionalidades:

* Ver equipos
* Crear equipo
* Editar equipo
* Eliminar equipo
* Buscar equipo

Campos:

* nombre
* liga

Mostrar resultados en tabla.

Acciones:

* Editar
* Eliminar

---

# Formulario Equipo

Campos:

Nombre

Liga

Validaciones:

* Nombre obligatorio
* Liga obligatoria

Mostrar mensajes de error.

---

# Gestión de Jugadores

Ruta:

/jugadores

Funcionalidades:

* Ver jugadores
* Crear jugador
* Editar jugador
* Eliminar jugador
* Buscar jugador

Campos:

* nombre
* edad
* posicion
* equipo

Mostrar datos en tabla.

---

# Formulario Jugador

Campos:

Nombre

Edad

Posición

Equipo

Equipo debe cargarse desde:

GET /api/equipos

Validaciones:

* Nombre obligatorio
* Edad mayor que 0
* Posición obligatoria
* Equipo obligatorio

---

# Gestión de Cartas FUT

Ruta:

/cartas

Funcionalidades:

* Ver cartas
* Crear carta
* Editar carta
* Eliminar carta

Campos:

* jugador
* rating
* rareza

Mostrar resultados en tabla.

---

# Formulario Carta FUT

Campos:

Jugador

Rating

Rareza

Jugador debe cargarse desde:

GET /api/jugadores

Validaciones:

* Rating entre 1 y 99
* Rareza obligatoria

---

# Página de Tests

Ruta:

/tests

Consumir:

GET /api/tests

Mostrar:

* Total de tests
* Tests correctos
* Tests fallidos
* Estado general

Diseño tipo panel de estadísticas.

Ejemplo:

Estado: SUCCESS

Tests ejecutados: 12

Fallidos: 0

---

# Página Agentes IA

Ruta:

/agentes

Consumir los endpoints de agentes.

Mostrar:

## PlayerAgent

Evaluación de jugadores.

Endpoint:

GET /api/agents/player/{id}

---

## TeamAgent

Análisis de equipos.

Endpoint:

GET /api/agents/team/{id}

---

## FutCardAgent

Valoración FUT automática.

Endpoint:

GET /api/agents/futcard/{id}

---

Mostrar las respuestas obtenidas desde la API.

---

# Servicios Axios

Crear carpeta:

services

Implementar:

EquipoService.js

JugadorService.js

CartaFutService.js

TestService.js

AgentService.js

Todos los servicios deben utilizar:

http://localhost:8081

---

# Componentes Reutilizables

Crear:

Navbar.jsx

Footer.jsx

PageTitle.jsx

LoadingSpinner.jsx

ConfirmDialog.jsx

SearchBar.jsx

DataTable.jsx

StatCard.jsx

---

# Estados de Carga

Mostrar spinner mientras se obtienen datos.

No dejar pantallas vacías.

---

# Gestión de Errores

Capturar errores de Axios.

Mostrar mensajes amigables.

Ejemplos:

"Error al cargar los equipos."

"Error al guardar el jugador."

"Error al conectar con el servidor."

---

# Confirmaciones

Antes de eliminar:

Mostrar cuadro de confirmación.

Ejemplo:

¿Desea eliminar este registro?

Aceptar

Cancelar

---

# Diseño Visual

Inspiración:

EA Sports FC Ultimate Team

Características:

* Diseño limpio
* Interfaz moderna
* Responsive
* Tarjetas visuales
* Tablas organizadas

Paleta recomendada:

* Azul oscuro
* Blanco
* Gris claro

---

# Responsive Design

Compatible con:

* Escritorio
* Tablet
* Móvil

Las tablas deben adaptarse correctamente.

---

# Página 404

Ruta:

*

Mostrar:

404

Página no encontrada

Botón para volver al inicio.

---

# Calidad del Código

Utilizar:

* Componentes reutilizables
* Hooks de React
* Separación entre UI y lógica
* Código limpio y mantenible

Evitar duplicación de código.

---

# Resultado Esperado

El usuario debe poder:

* Gestionar equipos.
* Gestionar jugadores.
* Gestionar cartas FUT.
* Consultar resultados de tests.
* Consultar agentes IA.
* Navegar cómodamente por toda la aplicación.

Toda la aplicación debe funcionar correctamente conectada al backend Spring Boot ejecutándose en:

http://localhost:8081

y consumir los datos precargados por el DataLoader de LaLiga.
