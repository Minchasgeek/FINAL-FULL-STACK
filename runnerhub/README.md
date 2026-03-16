# RunnerHub

RunnerHub es una aplicación web Full Stack orientada a corredores que buscan zapatillas adecuadas según su disciplina, terreno y tipo de uso. La plataforma permite consultar un catálogo de zapatillas, filtrar resultados, ver detalles de cada modelo, leer y publicar reseñas, y gestionar marcas y zapatillas desde un panel de administración.

Este proyecto ha sido desarrollado como entrega final del ciclo DAW, utilizando React en el frontend y Node.js con Express en el backend.

---

## Índice

- [Descripción del proyecto](#descripción-del-proyecto)
- [Objetivo](#objetivo)
- [Público objetivo](#público-objetivo)
- [Tecnologías utilizadas](#tecnologías-utilizadas)
- [Arquitectura del proyecto](#arquitectura-del-proyecto)
- [Modelo de datos](#modelo-de-datos)
- [Carga inicial de datos desde CSV](#carga-inicial-de-datos-desde-csv)
- [Funcionalidades principales](#funcionalidades-principales)
- [Sistema de usuarios y roles](#sistema-de-usuarios-y-roles)
- [Estructura de carpetas](#estructura-de-carpetas)
- [Instalación y ejecución en local](#instalación-y-ejecución-en-local)
- [Variables de entorno](#variables-de-entorno)
- [Endpoints principales](#endpoints-principales)
- [Frontend](#frontend)
- [Estado actual del proyecto](#estado-actual-del-proyecto)
- [Mejoras futuras](#mejoras-futuras)
- [Autor](#autor)

---

## Descripción del proyecto

RunnerHub nace con la idea de ofrecer una plataforma útil para runners que quieren encontrar zapatillas adecuadas en función de distintos criterios como:

- disciplina
- terreno
- tipo de uso
- marca
- características del modelo

Además de consultar el catálogo, los usuarios pueden registrarse, iniciar sesión y publicar reseñas sobre las zapatillas. Por otro lado, los administradores pueden gestionar marcas y zapatillas desde un panel privado.

---

## Objetivo

El objetivo principal del proyecto es desarrollar una aplicación Full Stack con sentido funcional y una estructura realista, aplicando los conocimientos adquiridos durante el curso en:

- desarrollo backend con Node.js y Express
- desarrollo frontend con React
- conexión con base de datos MongoDB
- autenticación y autorización con JWT
- lectura de archivos con `fs`
- carga masiva de datos a partir de CSV
- organización de proyecto y arquitectura de carpetas
- creación de una interfaz usable y clara

---

## Público objetivo

La aplicación está dirigida a:

- corredores principiantes que buscan orientación
- runners intermedios que quieren comparar opciones
- usuarios que desean consultar información de distintos modelos
- personas interesadas en leer reseñas de otros corredores

---

## Tecnologías utilizadas

### Frontend
- React
- Vite
- React Router DOM
- Axios
- CSS

### Backend
- Node.js
- Express
- MongoDB
- Mongoose
- JWT
- bcrypt
- dotenv
- cors
- csv-parser
- fs

### Base de datos
- MongoDB Atlas

---

## Arquitectura del proyecto

El proyecto está dividido en dos partes principales:

- `backend/` → API REST desarrollada con Express
- `frontend/` → interfaz desarrollada con React y Vite

La aplicación consume una API propia para gestionar usuarios, marcas, zapatillas y reseñas.

---

## Modelo de datos

La base de datos está compuesta por las siguientes colecciones principales:

### Users
Representa a los usuarios registrados en la aplicación.

Campos principales:
- `name`
- `email`
- `password`
- `role`

### Brands
Representa las marcas de zapatillas.

Campos principales:
- `name`
- `country`
- `description`
- `logo`

### Shoes
Representa los modelos de zapatillas del catálogo.

Campos principales:
- `model`
- `brand`
- `discipline`
- `terrain`
- `useType`
- `drop`
- `weight`
- `price`
- `description`
- `image`

### Reviews
Representa las reseñas publicadas por los usuarios.

Campos principales:
- `user`
- `shoe`
- `rating`
- `comment`

### Relaciones entre colecciones
- una marca tiene muchas zapatillas
- una zapatilla pertenece a una marca
- un usuario puede escribir varias reseñas
- una reseña pertenece a un usuario
- una reseña pertenece a una zapatilla

---

## Carga inicial de datos desde CSV

Uno de los requisitos del proyecto es generar la base de datos a partir de un Excel exportado como CSV.

Para ello se han utilizado varios archivos CSV:

- `brands.csv`
- `users.csv`
- `shoes.csv`
- `reviews.csv`

En el backend se ha implementado una seed que:

1. lee los archivos CSV usando `fs`
2. parsea los datos con `csv-parser`
3. transforma los encabezados del CSV al modelo de MongoDB
4. inserta los datos en el orden correcto
5. crea mapas de relaciones entre identificadores del CSV y ObjectId de MongoDB

Esto permite poblar la base de datos de forma automática y reproducible.

---

## Funcionalidades principales

### Funcionalidades públicas
- ver página de inicio
- consultar catálogo de zapatillas
- filtrar zapatillas por marca, disciplina, terreno y tipo de uso
- ver detalle de una zapatilla
- leer reseñas

### Funcionalidades para usuarios registrados
- registrarse
- iniciar sesión
- cerrar sesión
- publicar reseñas en zapatillas
- visualizar su sesión en la interfaz

### Funcionalidades para administradores
- acceder al panel de administración
- crear marcas
- editar marcas
- borrar marcas
- crear zapatillas
- editar zapatillas
- borrar zapatillas

---

## Sistema de usuarios y roles

La aplicación incorpora autenticación basada en JWT y autorización por roles.

### Roles disponibles
- `user`
- `admin`

### Comportamiento
- cualquier usuario autenticado puede publicar reseñas
- solo los administradores pueden acceder al panel de administración
- solo los administradores pueden crear, editar o borrar marcas y zapatillas

---

## Estructura de carpetas

### Backend

```bash
backend/
├── src/
│   ├── api/
│   │   ├── controllers/
│   │   ├── models/
│   │   └── routes/
│   ├── config/
│   ├── data/
│   ├── middlewares/
│   ├── seeds/
│   ├── utils/
│   ├── app.js
│   └── index.js
├── .env
├── package.json

```

### Frontend

```bash
frontend/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── admin/
│   │   ├── common/
│   │   ├── reviews/
│   │   └── shoes/
│   ├── context/
│   ├── hooks/
│   ├── pages/
│   ├── router/
│   ├── services/
│   ├── styles/
│   ├── App.jsx
│   └── main.jsx
├── .env
├── package.json
├── vite.config.js

```
### Clonar el repositorio

```bash
git clone TU_REPOSITORIO
cd runnerhub

```
### Instalar dependencias del backend
```bash
cd backend
npm install

```
### Instalar dependencias del frontend

```bash
cd ../frontend
npm install
```
### Configurar variables de entorno
```bash
Crear archivo .env en backend/ y en frontend/ siguiendo el ejemplo del apartado correspondiente.
```
### Ejecutar la seed
```bash
npm run seed
```
### Inciar backend
```bash
npm run dev
```
### Iniciar frontend
```bash
npm run dev
```
### Abrir navegador

```bash
http://localhost:5173
```
# Varibales entorno
## Backend
```bash
PORT=3000
MONGODB_URI=TU_URI_DE_MONGODB_ATLAS
JWT_SECRET=TU_SECRETO
```
## Frontend
```bash
VITE_API_URL=http://localhost:3000/api/v1
```

# Endpoints principales
```bash
Users

POST /api/v1/users/register

POST /api/v1/users/login

GET /api/v1/users/profile

GET /api/v1/users

DELETE /api/v1/users/:id

Brands

GET /api/v1/brands

GET /api/v1/brands/:id

POST /api/v1/brands

PUT /api/v1/brands/:id

DELETE /api/v1/brands/:id

Shoes

GET /api/v1/shoes

GET /api/v1/shoes/:id

POST /api/v1/shoes

PUT /api/v1/shoes/:id

DELETE /api/v1/shoes/:id

Reviews

GET /api/v1/reviews

GET /api/v1/reviews/shoe/:shoeId

POST /api/v1/reviews

PUT /api/v1/reviews/:id

DELETE /api/v1/reviews/:id
```
### Estado actual del proyecto

Actualmente el proyecto permite:

- autenticación de usuarios

- gestión de roles

- catálogo funcional de zapatillas

- filtrado de zapatillas

- visualización de detalle

- creación y visualización de reseñas

- panel de administración funcional

- creación de la base de datos a partir de CSV

- integración completa entre frontend y backend

### Mejoras futuras

Actualmente el proyecto permite:

- autenticación de usuarios

- gestión de roles

- catálogo funcional de zapatillas

- filtrado de zapatillas

- visualización de detalle

- creación y visualización de reseñas

- panel de administración funcional

- creación de la base de datos a partir de CSV

- integración completa entre frontend y backend

### Autor

Proyecto desarrollado por Pedro como entrega final del ciclo DAW.

