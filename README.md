<<<<<<< HEAD
# Cherry Scoop — A little scoop of happiness

Tienda web full-stack: React + Vite (frontend), Node + Express + Mongoose + MongoDB (backend), JWT + Bcrypt, Docker Compose, Jest + Supertest.

## Con Docker
1. `cp .env.example .env` y cambia JWT_SECRET y la clave del admin.
2. `docker compose up --build`
3. En otra terminal: `docker compose exec backend npm run seed` (carga categorías, productos y el usuario admin).
4. Abre http://localhost:3000

## Sin Docker (desarrollo)
- Backend: `cd backend && cp .env.example .env && npm install && npm run seed && npm run dev`
- Frontend: `cd frontend && npm install && npm run dev` (http://localhost:5173, proxy a :4000)
- Pruebas: `cd backend && npm test` (necesita MongoDB en MONGO_URI_TEST)

## Fotos
Pon tus fotos reales en `frontend/public/images/`. Nombres que usa el seed:
hero, artesanal, nosotros, vainilla-clasica, fresa-cereza, chocolate-fudge, menta-chip, mango-tropical, cherry-sundae, banana-split, batida-vainilla, batida-chocolate, brownie-helado, galleta-crema, limon-cremoso (todas .jpg).
Si falta una foto se muestra un marcador. Los productos nuevos del admin usan la ruta que escribas en "Imagen".

## Pendiente
Reseñas (el modelo existe, falta la interfaz), subida de imágenes desde el admin, pasarela de pago, edición de productos existentes y estadísticas del dashboard.
=======

