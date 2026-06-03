# Configuración de Base de Datos

La aplicación debe utilizar MySQL como sistema gestor de base de datos.

Configuración obligatoria:

* Base de datos: FutManager_BD
* Usuario: root
* Contraseña: rootpassword
* Puerto: 3306

Configurar application.properties:

spring.datasource.url=jdbc:mysql://localhost:3306/FutManager_BD

spring.datasource.username=root

spring.datasource.password=rootpassword

spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

spring.jpa.hibernate.ddl-auto=update

spring.jpa.show-sql=true

spring.jpa.properties.hibernate.format_sql=true

---

# Creación automática de la Base de Datos

La aplicación debe comprobar al arrancar si la base de datos existe.

Si no existe, debe crear automáticamente:

FutManager_BD

El sistema debe estar preparado para funcionar desde una instalación limpia de MySQL.

---

# DataLoader

Crear una clase:

DataLoader.java

Ubicación recomendada:

config/DataLoader.java

Implementar:

@Component

e implementar:

CommandLineRunner

Objetivo:

Precargar información inicial para que la aplicación pueda utilizarse inmediatamente después del arranque.

---

# Datos Iniciales

Al arrancar la aplicación por primera vez:

* Crear equipos de LaLiga EA Sports.
* Crear jugadores asociados a cada equipo.
* Crear cartas FUT asociadas a cada jugador.

El DataLoader debe ejecutarse únicamente si las tablas están vacías.

Si existen registros previos, no insertar datos nuevamente.

---

# Equipos Iniciales

Crear como mínimo los siguientes equipos:

* Real Madrid
* FC Barcelona
* Atlético de Madrid
* Athletic Club
* Real Sociedad
* Villarreal CF
* Real Betis
* Sevilla FC
* Valencia CF
* Girona FC
* Getafe CF
* Rayo Vallecano
* CA Osasuna
* RCD Mallorca
* Celta de Vigo
* Deportivo Alavés
* UD Las Palmas
* RCD Espanyol
* Leganés
* Real Valladolid

Todos los equipos deben pertenecer a:

Liga = "LaLiga EA Sports"

---

# Jugadores Iniciales

Generar automáticamente jugadores para cada equipo.

Utilizar plantillas reales y actualizadas de LaLiga cuando sea posible.

Si no se dispone de información actualizada, generar una plantilla representativa coherente.

Cada equipo debe tener suficientes jugadores para demostrar correctamente las relaciones JPA.

Se recomienda entre 5 y 25 jugadores por equipo.

Ejemplo:

Real Madrid

* Jude Bellingham
* Vinicius Junior
* Rodrygo
* Federico Valverde
* Thibaut Courtois

FC Barcelona

* Pedri
* Gavi
* Lamine Yamal
* Ronald Araújo
* Raphinha

Atlético de Madrid

* Julián Álvarez
* Antoine Griezmann
* Rodrigo De Paul
* Jan Oblak

---

# Cartas FUT

Por cada jugador generado:

Crear automáticamente una CartaFUT.

Campos:

* Rating
* Rareza

Restricciones:

* Rating entre 70 y 95.
* Rareza coherente con el rating.

Ejemplo:

Rating >= 90

Rareza = "Gold Rare"

Rating entre 80 y 89

Rareza = "Gold"

Rating menor de 80

Rareza = "Silver"

---

# Reglas de Inicialización

Antes de insertar datos:

Comprobar:

* cantidad de equipos
* cantidad de jugadores
* cantidad de cartas FUT

Si ya existen registros:

No ejecutar inserciones.

El DataLoader nunca debe generar duplicados.

---

# Objetivo Final

Tras arrancar la aplicación por primera vez:

* La base de datos debe contener equipos de LaLiga.
* Deben existir jugadores asociados a cada equipo.
* Deben existir cartas FUT asociadas a cada jugador.
* El frontend debe poder utilizar inmediatamente toda la información mediante los endpoints CRUD sin necesidad de insertar datos manualmente.
