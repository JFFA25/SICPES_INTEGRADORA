# Evaluación de Keycloak en SICPES

## Vista previa

Abre la [vista previa interactiva](https://jffa25.github.io/SICPES_INTEGRADORA/Keycloak/index.html) para leer el resumen, comparar la arquitectura actual con la alternativa evaluada y consultar el PDF original. El [documento fuente](https://jffa25.github.io/SICPES_INTEGRADORA/Keycloak/Keycloak.pdf) es una evaluación técnica de cuatro páginas, versión 1.0, fechada el 6 de diciembre de 2026.

## Decisión

La evaluación recomienda **no adoptar Keycloak por ahora**. No concluye que Keycloak sea inadecuado en general: concluye que, en la etapa descrita, el valor añadido no justifica la nueva infraestructura y el riesgo de cambiar la autenticación de SICPES.

El PDF describe que SICPES ya cuenta con registro, verificación y recuperación por correo, sesiones web, JWT para la app móvil y acceso social con Google, GitHub y Discord. Como el proyecto es un sistema principal, el inicio de sesión único entre aplicaciones no ofrece todavía un beneficio sustancial.

### Razones documentadas

- **Duplicación:** las funciones de autenticación y los proveedores sociales que se necesitan ya están cubiertos por el flujo actual descrito en el informe.
- **Costo operativo:** Keycloak agrega un servicio Java que se debe desplegar, actualizar, proteger, respaldar y monitorear.
- **Persistencia adicional:** el informe señala que TiDB no aparece en la lista de bases de datos de Keycloak y anticipa mantener una base aparte. Esto requiere validar compatibilidad y operar datos y respaldos adicionales.
- **Migración de cuentas:** el cambio toca web, backend y móvil. Las contraseñas actuales no se trasladan sin un plan de migración de hashes o restablecimiento.
- **Disponibilidad:** si el servicio de identidad falla, podría impedir nuevos inicios de sesión aunque el resto del sistema funcione.
- **Discord:** la integración depende de una extensión comunitaria que el PDF considera de mantenimiento incierto y con acceso potencial a datos sensibles.

## Cuándo reevaluarlo

El documento propone reconsiderarlo si SICPES crece a varias aplicaciones con SSO compartido, si se exige 2FA obligatoria o auditoría, si se debe conectar con LDAP/Active Directory, y si existe infraestructura y una persona responsable de operar Keycloak.

Por tanto, Keycloak **no debe mostrarse como componente integrado** en la arquitectura actual. La opción queda evaluada para el futuro; cualquier adopción requiere una decisión nueva, pruebas de compatibilidad y un plan de migración y continuidad.