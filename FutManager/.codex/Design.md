# Design.md

# Objetivo

Definir la identidad visual y la experiencia de usuario de FUT Manager.

La aplicación debe inspirarse visualmente en EA Sports FC Ultimate Team y ofrecer una apariencia moderna, profesional y atractiva.

El diseño debe diferenciarse claramente de un CRUD académico tradicional.

---

# Estilo General

La aplicación debe transmitir:

* Modernidad
* Tecnología
* Videojuego deportivo
* Profesionalidad
* Claridad visual

Evitar interfaces básicas o sin personalidad.

---

# Identidad Visual

Nombre:

FUT Manager

Subtítulo:

Sistema de Gestión de Equipos, Jugadores y Cartas FUT

---

# Paleta de Colores

Color principal:

#1A237E

Azul oscuro

---

Color secundario:

#1976D2

Azul brillante

---

Color éxito:

#2E7D32

Verde

---

Color advertencia:

#F9A825

Amarillo

---

Color error:

#C62828

Rojo

---

Fondo principal:

#F5F7FA

---

Color tarjetas:

#FFFFFF

---

Texto principal:

#212121

---

Texto secundario:

#616161

---

# Tipografía

Prioridad:

* Inter
* Roboto
* Sans-serif

---

# Layout General

La aplicación debe ocupar toda la pantalla.

Estructura:

Navbar

Contenido Principal

Footer

---

# Navbar

Características:

* Fija en la parte superior
* Fondo azul oscuro
* Texto blanco
* Sombra ligera

Opciones:

* Inicio
* Equipos
* Jugadores
* Cartas FUT
* Tests
* Agentes IA

Hover:

* Cambio de color
* Transición suave

---

# Footer

Mostrar:

FUT Manager

Spring Boot + React + MySQL

Año actual

---

# Página Inicio

Diseño Dashboard.

Mostrar:

Hero principal

Tarjetas de estadísticas

Información del proyecto

---

# Hero Principal

Título:

FUT Manager

Subtítulo:

Sistema de gestión de jugadores, equipos y cartas FUT.

Botón:

Explorar Equipos

---

# Tarjetas de Estadísticas

Mostrar:

* Total Equipos
* Total Jugadores
* Total Cartas FUT
* Estado de Tests

Diseño:

Cards modernas

Bordes redondeados

Sombras suaves

---

# Tablas

Características:

* Cabecera fija
* Hover sobre filas
* Responsive
* Diseño limpio

---

# Formularios

Características:

* Cards centradas
* Campos amplios
* Etiquetas claras
* Espaciado uniforme

---

# Inputs

Diseño:

* Border radius 8px
* Padding 12px
* Focus azul
* Sombra ligera

---

# Botones

Primario:

Azul

Acciones:

Guardar

Crear

Editar

---

Secundario:

Gris

Cancelar

---

Peligro:

Rojo

Eliminar

---

Todos los botones deben tener:

* Hover
* Transiciones suaves
* Cursor pointer

---

# Página Equipos

Mostrar:

* Tabla
* Búsqueda
* Crear equipo
* Editar equipo
* Eliminar equipo

---

# Página Jugadores

Mostrar:

* Tabla
* Búsqueda
* Crear jugador
* Editar jugador
* Eliminar jugador

Opcional:

Mostrar escudo del club.

---

# Página Tests

Diseño tipo Dashboard.

Mostrar:

* Tests ejecutados
* Tests correctos
* Tests fallidos
* Estado general

SUCCESS:

Color verde.

FAILED:

Color rojo.

---

# Página Agentes IA

Mostrar:

PlayerAgent

TeamAgent

FutCardAgent

Cada agente dentro de una tarjeta independiente.

---

# Diseño Avanzado de Cartas FUT

Las cartas FUT son el elemento visual principal de la aplicación.

Deben inspirarse claramente en EA Sports FC Ultimate Team.

No deben mostrarse únicamente como registros de una tabla.

Además del CRUD tradicional, debe existir una visualización completa en formato carta.

---

# Forma de la Carta

Características:

* Parte superior rectangular.
* Esquinas superiores redondeadas.
* Parte inferior terminada en pico central.
* Diseño premium.

Implementar mediante:

CSS clip-path

o técnica equivalente.

Ejemplo conceptual:

```
    _________
  /           \
 |             |
 |             |
 |             |
 |             |
  \           /
   \         /
    \_______/
```

---

# Dimensiones

Desktop:

280px x 420px

Tablet:

240px

Mobile:

220px

---

# Información Obligatoria de la Carta

Cada carta debe mostrar:

## Rating

Ubicación:

Superior izquierda.

Ejemplo:

91

Tamaño grande.

---

## Posición

Debajo del rating.

Ejemplos:

MC

DC

EI

ED

DFC

POR

---

## Bandera Nacional

Mostrar bandera real del país del jugador.

Ubicación:

Debajo de la posición.

---

## Escudo del Club

Mostrar escudo oficial del equipo.

Ubicación:

Debajo de la bandera.

---

## Imagen del Jugador

Elemento principal de la carta.

Características:

* Alta calidad.
* Fondo transparente cuando sea posible.
* Ocupa aproximadamente el 60% de la carta.

Ubicación:

Centro.

Debe destacar visualmente.

---

## Nombre del Jugador

Ubicación:

Debajo de la imagen.

Formato:

MAYÚSCULAS

Ejemplos:

BELLINGHAM

VINICIUS JR

LAMINE YAMAL

---

# Estadísticas FUT

Mostrar las 6 estadísticas clásicas.

Distribución:

Dos columnas.

Izquierda:

PAC

SHO

PAS

Derecha:

DRI

DEF

PHY

Ejemplo:

PAC 90

SHO 85

PAS 88

DRI 92

DEF 70

PHY 84

---

# Rarezas

## Gold Rare

Fondo:

Dorado premium.

Aplicar:

* Degradados
* Reflejos
* Acabado metálico

---

## Silver Rare

Fondo plateado.

---

## Bronze Rare

Fondo bronce.

---

## Cartas Especiales

Preparar soporte para:

* TOTW
* TOTS
* ICON
* HERO

Diseños visuales diferenciados.

---

# Fondo de la Carta

Utilizar:

* Degradados modernos
* Líneas decorativas
* Texturas suaves

Inspiración:

EA Sports FC Ultimate Team.

Evitar fondos planos.

---

# Efectos Visuales

Hover:

transform: translateY(-10px)

scale(1.03)

Aplicar:

* Glow ligero
* Elevación
* Sombra moderna

Duración:

300ms

---

# Vista Cartas

La página de Cartas FUT debe incluir:

Modo Tabla

Modo Cartas

Botón para alternar entre ambos modos.

---

# Galería de Cartas

Desktop:

4 cartas por fila.

Tablet:

2 cartas por fila.

Mobile:

1 carta por fila.

---

# Assets Visuales

Preparar soporte para:

players/

clubs/

flags/

Las cartas deben poder mostrar:

* Fotografía del jugador
* Escudo del club
* Bandera nacional

---

# Loading

Spinner centrado.

Texto:

Cargando información...

---

# Mensajes

Éxito:

Registro guardado correctamente.

Color verde.

---

Error:

Ha ocurrido un error.

Color rojo.

---

Advertencia:

Revise los datos introducidos.

Color amarillo.

---

# Responsive Design

Compatible con:

* Desktop
* Tablet
* Mobile

Navbar colapsable en móvil.

Tablas adaptables.

Cards apiladas.

---

# Accesibilidad

* Contraste adecuado
* Etiquetas descriptivas
* Navegación clara
* Botones accesibles

---

# Resultado Esperado

La aplicación debe parecer una plataforma profesional inspirada en EA Sports FC Ultimate Team.

Las cartas FUT deben ser el elemento visual más atractivo de toda la interfaz e incluir:

* Rating
* Posición
* Bandera
* Escudo del club
* Imagen del jugador
* Nombre
* Estadísticas FUT

El resultado final debe transmitir la sensación de un producto moderno y terminado, muy superior a un CRUD tradicional.
