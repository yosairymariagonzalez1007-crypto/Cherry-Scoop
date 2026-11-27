# 🍒 Cherry Scoop
### A little scoop of happiness

Cherry Scoop es una tienda web de helados desarrollada como proyecto full-stack. Su objetivo es ofrecer una experiencia digital atractiva y sencilla para explorar productos, descubrir diferentes sabores y gestionar el catálogo de la tienda. El proyecto combina una interfaz moderna con una API REST, autenticación y almacenamiento de datos, utilizando tecnologías del ecosistema JavaScript.

---

## ✨ Características

- Catálogo de helados y productos.
- Organización de productos por categorías.
- Presentación visual de sabores y productos.
- Panel de administración para gestionar el catálogo.
- Autenticación de usuarios mediante JWT.
- Protección de contraseñas con Bcrypt.
- API REST para la comunicación entre frontend y backend.
- Almancenamiento de datos MongoDB.
- Contenedores Docker para ejecutar la aplicación.
- Pruebas automatizadas del backend.

## 🎨 Diseño

Cherry Scoop utiliza una identidad visual inspirada en una heladería moderna, con una estética dulce, juvenil y atractiva.
La experiencia está enfocada en presentar los productos de forma visual, facilitar la navegación y mantener una interfaz intuitiva.

## 🛠️ Tecnologías utilizadas

### Frontend
- React
- Vite
- JavaScript
- CSS
- React Router
- Axios  
- Framer Motion 

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- Bcrypt
- CORS
- dotenv

### Herramientas y pruebas
- Docker
- Docker Compose
- Jest
- Supertest
- Git y GitHub

## 📁 Estructura del proyecto

```text
Cherry-Scoop/
│
├── backend/
│   ├── src/
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── public/
│   │   └── images/
│   ├── src/
│   └── package.json
│
├── docker-compose.yml
├── .env.example
├── .gitignore
└── README.md
```

## 🚀 Instalación y ejecución

### Requisitos

- Docker Desktop
- Docker Compose

### Ejecutar con Docker

1. Clona el repositorio.
2. Crea el archivo `.env` tomando como referencia `.env.example`.
3. Configura las variables de entorno.
4. Construye e inicia los contenedores:

```bash
docker compose up -d --build
```

5. Comprueba el estado de los servicios:

```bash
docker compose ps
```

### Acceso a la aplicación

- **Frontend:** http://localhost:8080
- **Backend:** http://localhost:3000
- **MongoDB:** puerto interno 27017 (no expuesto al host).

### Detener los contenedores

```bash
docker compose down
```

### Detener los contenedores y eliminar los datos

```bash
docker compose down -v
```

**Importante:** este último comando elimina también el volumen de MongoDB y, por tanto, los datos almacenados.

### Opción 1: Ejecutar con Docker

1. Configura las variables de entorno utilizando el archivo `.env.example`.
2. Construye e inicia los servicios:

```bash
docker compose up --build
```

3. Carga los datos iniciales:

```bash
docker compose exec backend npm run seed
```

4. Accede a la aplicación en:

http://localhost:3000

### Opción 2: Ejecutar en desarrollo

**Backend**

```bash
cd backend
npm install
```

Crea el archivo `.env` a partir de `backend/.env.example` y configura sus variables.

Después ejecuta:

```bash
npm run seed
npm run dev
```

**Frontend**

En otra terminal:

```bash
cd frontend
npm install
npm run dev
```

La aplicación estará disponible en:
http://localhost:5173


El frontend utiliza el proxy configurado para comunicarse con el backend en el puerto 4000.

## 🧪 Pruebas

Para ejecutar las pruebas automatizadas del backend:

```bash
cd backend
npm test
```

Es necesario configurar `MONGO_URI_TEST` con una base de datos de prueba.

## 🔐 Seguridad

- Las contraseñas se protegen utilizando Bcrypt.
- La autenticación utiliza JSON Web Tokens.
- Las rutas administrativas cuentan con protección de acceso.
- Las credenciales y secretos se configuran mediante variables de entorno.

----

## 👩‍💻 Autora

Proyecto desarrollado por **Yosairy Almonte**.

**Cherry Scoop — A little scoop of happiness.** 🍒