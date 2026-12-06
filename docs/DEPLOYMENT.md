# Cherry Scoop - Guía de despliegue

## 1. Introducción

Este documento describe el proceso de configuración, ejecución y despliegue de Cherry Scoop en entornos locales y de producción.

La aplicación está compuesta por un frontend desarrollado con React y Vite, un backend desarrollado con Node.js y Express y una base de datos MongoDB.

## 2. Requisitos previos

Para ejecutar el proyecto localmente se necesitan:

- Git.
- Docker Desktop.
- Docker Compose.
- Acceso al repositorio de GitHub.

## 3. Obtener el código fuente

Clonar el repositorio:

```bash
git clone https://github.com/yosairymariagonzalez1007-crypto/Cherry-Scoop.git
```

Entrar en la carpeta del proyecto:

```bash
cd Cherry-Scoop
```

## 4. Configuración del entorno

El proyecto utiliza variables de entorno para gestionar la configuración de sus servicios.

1. Revisar los archivos `.env.example`.
2. Crear los archivos `.env` correspondientes.
3. Configurar las variables requeridas para el backend, frontend y conexión con MongoDB.
4. Configurar las credenciales necesarias sin publicarlas en GitHub.

Los nombres y valores de las variables deben corresponder con la configuración real del proyecto.

## 5. Ejecución mediante Docker Compose

Desde la carpeta principal del proyecto, ejecutar:

```bash
docker compose up -d --build
```

Este comando construye las imágenes necesarias e inicia los servicios definidos en Docker Compose.

Comprobar el estado de los contenedores:

```bash
docker compose ps
```

Para consultar los registros de ejecución:

```bash
docker compose logs
```

Para detener los servicios:

```bash
docker compose down
```

## 6. Acceso local

Una vez iniciados los servicios, la aplicación puede consultarse mediante las direcciones configuradas en Docker Compose.

- **Frontend:** http://localhost:8080
- **Backend:** http://localhost:3000
- **MongoDB:** puerto interno 27017.

## 7. Despliegue en producción

Cherry Scoop utiliza los siguientes servicios para su publicación:

### Frontend - Vercel

URL de producción:

https://cherry-scoop.vercel.app