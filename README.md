# Cherry Scoop
### A little scoop of happiness

Cherry Scoop es una aplicación web de comercio electrónico enfocada en la venta de helados. Fue desarrollada como un proyecto full-stack con el objetivo de implementar una plataforma que permita a los usuarios explorar productos, consultar categorías, personalizar sus pedidos y gestionar sus cuentas.

La aplicación cuenta con un frontend desarrollado en React y un backend basado en Node.js y Express, conectado a una base de datos MongoDB mediante Mongoose.

## Características principales

- Catálogo de helados y productos.
- Organización de productos por categorías.
- Visualización de detalles de cada producto.
- Carrito de compras.
- Personalización de productos.
- Gestión de cuentas de usuario.
- Administración del catálogo de productos.
- Autenticación mediante JSON Web Tokens (JWT).
- Protección de contraseñas con Bcrypt.
- API REST para la comunicación entre frontend y backend.
- Almacenamiento de información en MongoDB.
- Ejecución de servicios mediante Docker Compose.
- Pruebas automatizadas del backend.

## Diseño

La interfaz de Cherry Scoop está diseñada para facilitar la navegación y la exploración del catálogo. Su identidad visual utiliza una estética inspirada en las heladerías, con una presentación enfocada en los productos y una estructura sencilla para mejorar la experiencia del usuario.

## Tecnologías utilizadas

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
- Git
- GitHub

## Estructura del proyecto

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

## Instalación y ejecución

### Requisitos

- Git
- Docker Desktop
- Docker Compose

### Clonar el repositorio

```bash
git clone https://github.com/yosairymariagonzalez1007-crypto/Cherry-Scoop.git
cd Cherry-Scoop
```

### Configurar las variables de entorno

Crear los archivos `.env` necesarios tomando como referencia los archivos `.env.example` del proyecto.

Completar las variables de configuración requeridas para el funcionamiento del backend, la conexión con MongoDB y la autenticación.

### Ejecutar con Docker Compose

Construir e iniciar los servicios:

```bash
docker compose up -d --build
```

Verificar el estado de los contenedores:

```bash
docker compose ps
```

### Acceso a la aplicación

- Frontend: http://localhost:8080
- Backend: http://localhost:3000
- MongoDB: puerto interno 27017.

### Detener los servicios

```bash
docker compose down
```

Para detener los servicios y eliminar también los volúmenes de datos:

```bash
docker compose down -v
```

Este último comando elimina los datos persistentes almacenados