# Cherry Scoop

### A little scoop of happiness

![CI](https://github.com/yosairymariagonzalez1007-crypto/Cherry-Scoop/actions/workflows/ci.yml/badge.svg?branch=main)
![CD](https://github.com/yosairymariagonzalez1007-crypto/Cherry-Scoop/actions/workflows/cd.yml/badge.svg?branch=main)

Cherry Scoop es una aplicación web de comercio electrónico enfocada en la venta de helados. Fue desarrollada como un proyecto full-stack con el objetivo de implementar una plataforma que permita a los usuarios explorar productos, consultar categorías, personalizar sus pedidos y gestionar sus cuentas.

La aplicación cuenta con un frontend desarrollado en React y un backend basado en Node.js y Express, conectado a una base de datos MongoDB mediante Mongoose.

## Aplicación desplegada

Cherry Scoop se encuentra disponible en producción:

- **Frontend:** https://cherry-scoop.vercel.app/
- **Backend:** https://cherry-scoop-api.onrender.com/
- **API Health Check:** https://cherry-scoop-api.onrender.com/health

El servicio backend cuenta con un endpoint de monitoreo que permite comprobar su disponibilidad y la conexión con la base de datos.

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
- GitHub Actions
- GitHub Container Registry

## Integración y despliegue continuo (CI/CD)

El proyecto utiliza GitHub Actions para automatizar la validación del código y la publicación de las imágenes Docker.

### Integración continua (CI)

El workflow `ci.yml` se ejecuta cuando se crea o actualiza un Pull Request dirigido a `main` y cuando se realiza un push a dicha rama.

Durante la integración continua se ejecutan las siguientes validaciones:

- **API:** instalación de dependencias, análisis de código con ESLint y ejecución de pruebas automatizadas.
- **Frontend:** instalación de dependencias, análisis con ESLint, ejecución de pruebas y compilación de producción.
- **Docker:** construcción de las imágenes mediante Docker Compose, después de completar correctamente las validaciones de API y frontend.

Se utiliza Node.js 22 y caché de npm para optimizar las ejecuciones.

### Protección de la rama principal

La rama `main` está protegida para exigir la creación de un Pull Request antes de fusionar cambios.

Los checks de `api`, `web` y `docker` deben completarse correctamente antes de permitir el merge. También se bloquean los force pushes para proteger el historial del repositorio.

### Despliegue continuo (CD)

El workflow `cd.yml` se ejecuta cuando se realiza un push a `main` o se publica un tag de versión con el formato `v*.*.*`.

Después de un merge exitoso, GitHub Actions construye y publica las imágenes Docker de la API y del frontend en GitHub Container Registry (GHCR).

Las imágenes publicadas son:

- `ghcr.io/yosairymariagonzalez1007-crypto/cherry-scoop-api`
- `ghcr.io/yosairymariagonzalez1007-crypto/cherry-scoop-web`

### Estrategia de etiquetas

Las imágenes utilizan las siguientes etiquetas:

- `sha-...`: identifica el commit asociado a la imagen.
- `latest`: identifica la última publicación de la rama principal.
- `1.0.0`: identifica una versión específica.
- `1.0`: identifica la versión mayor y menor.

Las versiones se generan utilizando tags de Git, por ejemplo `v1.0.0`.

### Secrets y variables

La configuración del pipeline utiliza los mecanismos de seguridad de GitHub Actions:

- `GITHUB_TOKEN`: credencial proporcionada automáticamente por GitHub para autenticar la publicación en GHCR.
- `VITE_API_URL`: variable de repositorio utilizada durante la construcción del frontend.

Las credenciales y configuraciones no se escriben directamente en los workflows ni se exponen en el repositorio.

## Estructura del proyecto

```text
Cherry-Scoop/
│
├── .github/
│   └── workflows/
│       ├── ci.yml
│       └── cd.yml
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

Para ejecutar el proyecto localmente se necesitan las siguientes herramientas:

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

No se deben publicar credenciales, contraseñas ni claves privadas en el repositorio.

### Ejecutar con Docker Compose

Construir e iniciar los servicios:

```bash
docker compose up -d --build
```

Verificar el estado de los contenedores:

```bash
docker compose ps
```

### Acceso a la aplicación local

- **Frontend:** http://localhost:8080
- **Backend:** http://localhost:3000
- **MongoDB:** puerto interno 27017.

### Detener los servicios

Para detener los servicios:

```bash
docker compose down
```

Para detener los servicios y eliminar también los volúmenes de datos:

```bash
docker compose down -v
```

**Importante:** este último comando elimina los datos persistentes almacenados en los volúmenes de Docker.

## Pruebas automatizadas

El proyecto incorpora herramientas de pruebas para verificar el funcionamiento de sus componentes.

- Jest para la ejecución de pruebas.
- Supertest para realizar pruebas de los endpoints de la API.

Las pruebas forman parte del proceso de integración continua mediante GitHub Actions.

## Monitoreo

El backend cuenta con un endpoint de verificación de estado:

```text
https://cherry-scoop-api.onrender.com/health
```

Este endpoint permite comprobar la disponibilidad del servicio y el estado de conexión con MongoDB.

Además, se utiliza UptimeRobot para supervisar periódicamente la disponibilidad del backend.

## Repositorio

El código fuente y los archivos de configuración del proyecto se encuentran disponibles en GitHub:

https://github.com/yosairymariagonzalez1007-crypto/Cherry-Scoop

## Autoría

Proyecto desarrollado como parte de un trabajo académico, aplicando conocimientos de desarrollo web full-stack, bases de datos, contenedores, automatización e integración y despliegue continuo.