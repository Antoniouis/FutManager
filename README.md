# FUT Manager

FUT Manager es una aplicación Full Stack moderna para la gestión de equipos, jugadores y cartas de fútbol (estilo EA Sports FC Ultimate Team).

## 🚀 Tecnologías

### Backend
- **Java 21**
- **Spring Boot 3**
- **Spring Data JPA**
- **MySQL**
- **Lombok**

### Frontend
- **React 18**
- **Vite**
- **React Router DOM**
- **Axios**
- **Modern CSS**

## 📂 Estructura del Proyecto

El proyecto está dividido en dos partes principales:
- `/backend`: API REST en Spring Boot.
- `/frontend`: Aplicación SPA en React.

## ⚙️ Configuración Inicial

### Base de Datos MySQL
La aplicación requiere una base de datos MySQL local corriendo en el puerto `3306`.
- **Usuario:** `root`
- **Contraseña:** `rootpassword`

El backend (Spring Boot) creará automáticamente la base de datos `FutManager_BD` si no existe, y poblará las tablas con datos reales de LaLiga EA Sports en su primer arranque, utilizando el `DataLoader`.

### Ejecutar el Backend

1. Navega a la carpeta del backend:
   ```bash
   cd backend
   ```
2. Ejecuta con Maven:
   ```bash
   mvn spring-boot:run
   ```
El backend se ejecutará en `http://localhost:8081`.

### Ejecutar el Frontend

Dado que el frontend fue creado como un proyecto puro, necesitas instalar las dependencias:

1. Navega a la carpeta del frontend:
   ```bash
   cd frontend
   ```
2. Instala las dependencias:
   ```bash
   npm install
   ```
3. Ejecuta el servidor de desarrollo Vite:
   ```bash
   npm run dev
   ```
El frontend se ejecutará en `http://localhost:5173`.

## ✨ Funcionalidades Principales

- **Dashboard de Inicio:** Estadísticas globales de los registros.
- **CRUD Completo:** Gestión total de Equipos, Jugadores y Cartas FUT (Crear, Editar, Listar, Eliminar).
- **Diseño de Cartas FUT Premium:** Renderizado CSS avanzado utilizando clip-path para emular el estilo de las cartas de Ultimate Team con sus distintas rarezas (Gold Rare, Gold, Silver).
- **Agentes IA Locales:** Tres agentes (PlayerAgent, TeamAgent, FutCardAgent) implementados en el backend que evalúan jugadores, plantillas y sugieren valoraciones de forma inteligente sin depender de APIs externas.
- **Visualización de Tests:** Página dedicada para ver el estado de las pruebas unitarias directamente desde la interfaz.

## 🧪 Tests Unitarios

Para ejecutar los tests unitarios en el backend:
```bash
cd backend
mvn clean test
```
