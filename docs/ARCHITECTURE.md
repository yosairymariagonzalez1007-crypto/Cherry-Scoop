# Cherry Scoop - Arquitectura del sistema

## 1. Introducción

Cherry Scoop es una aplicación web de comercio electrónico enfocada en la venta de helados. Su arquitectura sigue un enfoque full-stack, separando la interfaz de usuario, la lógica del servidor y el almacenamiento de datos.

El sistema está compuesto por un frontend, un backend y una base de datos MongoDB.

## 2. Arquitectura general

La aplicación utiliza una arquitectura cliente-servidor.

Sus componentes principales son:

- **Frontend:** desarrollado con React y Vite. Se encarga de mostrar la interfaz y permitir la interacción de los usuarios.
- **Backend:** desarrollado con Node.js y Express. Gestiona las solicitudes, las rutas de la API, la autenticación y la lógica de la aplicación.
- **Base de datos:** MongoDB almacena la información del sistema y se conecta al backend mediante Mongoose.

## 3. Comunicación entre componentes

El flujo general de comunicación funciona de la siguiente manera:

1. El usuario interactúa con la aplicación desde el navegador.
2. El frontend realiza solicitudes HTTP al backend mediante Axios.
3. El backend recibe las solicitudes a través de sus rutas y controladores.
4. Cuando es necesario, el backend consulta o modifica información en MongoDB mediante Mongoose.
5. El servidor devuelve una respuesta al frontend.
6. El frontend actualiza la información mostrada al usuario.

## 4. Tecnologías utilizadas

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
- Mongoose
- MongoDB
- JSON Web Token (JWT)
- Bcrypt
- CORS
- dotenv

### Infraestructura y automatización

- Docker
- Docker Compose
- Git
- GitHub
- GitHub Actions
- GitHub Container Registry (GHCR)

## 5. Seguridad

El proyecto incorpora mecanismos de seguridad para proteger la aplicación y la información de los usuarios:

- Autenticación mediante JSON Web Tokens.
- Protección de contraseñas mediante Bcrypt.
- Configuración de CORS para controlar el acceso desde el frontend.
- Uso de variables de entorno para gestionar configuraciones sensibles.
- Uso de Helmet para establecer encabezados HTTP de seguridad.

## 6. Infraestructura y despliegue

La aplicación utiliza los siguientes servicios:

- **Frontend:** desplegado en Vercel.
- **Backend:** desplegado en Render.
- **Base de datos:** MongoDB.
- **Repositorio:** GitHub.
- **Automatización:** GitHub Actions.

## 7. Diagrama general

```text
                 USUARIO
                    |
                    v
              NAVEGADOR WEB
                    |
                    v
             FRONTEND (REACT)
               VERCEL
                    |
               HTTP / API
                    |
                    v
             BACKEND (EXPRESS)
                 RENDER
                    |
                    v
              MONGODB
              DATABASE
```

## 8. Conclusión

La arquitectura de Cherry Scoop permite separar las responsabilidades de cada componente, facilitando el mantenimiento, la organización y la evolución de la aplicación. La integración de tecnologías modernas permite desarrollar, probar y desplegar el sistema de manera organizada.