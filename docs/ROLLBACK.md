# Cherry Scoop - Plan de recuperación y rollback

## 1. Introducción

Este documento establece un procedimiento para recuperar Cherry Scoop cuando una actualización, despliegue o cambio de configuración provoque errores en la aplicación.

El objetivo es restaurar una versión estable del sistema y reducir el impacto de posibles fallos.

## 2. Situaciones que pueden requerir un rollback

Se puede considerar una recuperación cuando ocurran situaciones como:

- El frontend deja de cargar correctamente.
- El backend presenta errores inesperados.
- La conexión con MongoDB deja de funcionar.
- Una actualización introduce errores en funcionalidades existentes.
- Una nueva versión presenta problemas de autenticación.
- Los workflows de CI/CD detectan fallos que afectan la publicación.

## 3. Identificar la última versión estable

Antes de realizar una recuperación:

1. Acceder al repositorio de GitHub.
2. Revisar el historial de commits.
3. Identificar el último commit que funcionaba correctamente.
4. Revisar las ejecuciones de GitHub Actions.
5. Identificar la versión estable que se desea recuperar.

Repositorio:

https://github.com/yosairymariagonzalez1007-crypto/Cherry-Scoop

Historial de cambios:

https://github.com/yosairymariagonzalez1007-crypto/Cherry-Scoop/commits/main

## 4. Recuperación mediante Git

La opción recomendada para revertir un cambio publicado es utilizar `git revert`.

Primero, consultar el historial:

```bash
git log --oneline
```

Identificar el commit que introdujo el problema y ejecutar:

```bash
git revert ID_DEL_COMMIT
```

Sustituir `ID_DEL_COMMIT` por el identificador real del commit que se desea revertir.

Después, subir el cambio:

```bash
git push origin main
```

Este procedimiento crea un nuevo commit que revierte los cambios seleccionados sin eliminar el historial anterior.

Se deben respetar las reglas de protección de la rama principal y utilizar Pull Requests cuando corresponda.

## 5. Recuperación del frontend

Si una actualización provoca errores en el frontend:

1. Identificar la versión estable anterior.
2. Revisar los cambios recientes.
3. Revertir el commit responsable del problema.
4. Integrar el cambio de recuperación.
5. Comprobar el nuevo despliegue en Vercel.
6. Verificar que la aplicación cargue correctamente.

Frontend:

https://cherry-scoop.vercel.app/

## 6. Recuperación del backend

Si el backend presenta errores:

1. Revisar los registros de ejecución en Render.
2. Comprobar las variables de entorno.
3. Verificar la conexión con MongoDB.
4. Identificar el cambio que produjo el fallo.
5. Recuperar una versión estable mediante el procedimiento de Git.
6. Comprobar el estado del servicio.

Backend:

https://cherry-scoop-api.onrender.com/

Health Check:

https://cherry-scoop-api.onrender.com/health

## 7. Recuperación de la base de datos

La recuperación de MongoDB debe realizarse mediante una copia de seguridad válida, cuando esté disponible.

Antes de restaurar:

- Verificar la existencia de una copia de seguridad.
- Identificar la fecha de la copia.
- Comprobar que corresponde a la base de datos correcta.
- Evaluar el impacto sobre los datos actuales.

No se deben eliminar volúmenes ni datos persistentes sin comprobar previamente que existe una copia de seguridad recuperable.

## 8. Verificación posterior al rollback

Después de realizar una recuperación, comprobar:

- Que el frontend cargue correctamente.
- Que el backend responda.
- Que MongoDB esté conectado.
- Que el registro y el inicio de sesión funcionen.
- Que los productos y las categorías estén disponibles.
- Que el carrito funcione correctamente.
- Que los workflows de CI y CD finalicen exitosamente.
- Que UptimeRobot muestre el servicio como disponible.

## 9. Prevención de incidentes

Para reducir la posibilidad de fallos:

- Revisar los cambios antes de integrarlos.
- Ejecutar las pruebas automatizadas.
- Utilizar Pull Requests.
- Mantener protegida la rama principal.
- Revisar los resultados de CI/CD.
- Mantener copias de seguridad de la base de datos.

## 10. Conclusión

El procedimiento de rollback permite recuperar una versión estable de Cherry Scoop ante posibles fallos, conservando el historial de cambios y facilitando la continuidad del servicio.