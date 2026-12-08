# <p align="center">SICPES</p>
<p align="center">
  <strong>Sistema Integral de Control de Pensión de Estudiantes</strong><br>
  <em>"Conectando estudiantes con hogares seguros, digitalizando la gestión de pensiones."</em>
</p>

<p align="center">
  <img src="images/SICPES_Producto.png" alt="SICPES Logo" width="250"/>
</p>

<p align="center">
  <a href="#tecnologías">
    <img src="https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB" alt="React"/>
  </a>
  <a href="#tecnologías">
    <img src="https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript"/>
  </a>
  <a href="#tecnologías">
    <img src="https://img.shields.io/badge/node.js-6DA55F?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js"/>
  </a>
  <a href="#tecnologías">
    <img src="https://img.shields.io/badge/mysql-4479A1.svg?style=for-the-badge&logo=mysql&logoColor=white" alt="MySQL"/>
  </a>
  <a href="#tecnologías">
    <img src="https://img.shields.io/badge/FastAPI-009688.svg?style=for-the-badge&logo=fastapi&logoColor=white" alt="FastAPI"/>
  </a>
  <a href="#web-services-y-apis-externas">
    <img src="https://img.shields.io/badge/OpenStreetMap-74ACDF?style=for-the-badge&logo=openstreetmap&logoColor=white" alt="OSRM"/>
  </a>
</p>

## Contenido

1. [Resumen Ejecutivo](#resumen-ejecutivo)
2. [Descarga de la Aplicación Móvil (SICPES)](#-descarga-de-la-aplicación-móvil-sicpes)
3. [Problemática vs Solución](#problemática-vs-solución)
4. [Alcance del sistema](#alcance-del-sistema)
5. [Tecnologías](#tecnologías)
6. [Web services y APIs externas](#web-services-y-apis-externas)
7. [Diagramas del Proyecto / Modelos](#diagramas-del-proyecto--modelos)
8. [Panel de navegación](#panel-de-navegación)
9. [Ver en línea (GitHub Pages)](#ver-en-línea-github-pages)
10. [Identidad Visual](#identidad-visual)
11. [Gestión del Proyecto](#gestión-del-proyecto)
12. [Nuestro Equipo](#nuestro-equipo)
13. [Docente](#docente)


## Descarga de la Aplicación Móvil (SICPES)

Descarga directamente los instaladores compilados de SICPES correspondientes a la versión `v1.0.0`.

| Plataforma | Archivo | Descarga | Nota de instalación |
| :--- | :--- | :--- | :--- |
| ![Android](https://img.shields.io/badge/Android-3DDC84?style=flat-square&logo=android&logoColor=white) | `SICPES_Android.apk` · 56.8 MB | [![Descargar APK](https://img.shields.io/badge/Descargar-APK-3DDC84?style=flat-square&logo=android&logoColor=white)](https://github.com/JFFA25/SICPES_INTEGRADORA/releases/download/v1.0.0/SICPES_Mobile_V2.apk) | Habilitar *"Instalar aplicaciones de orígenes desconocidos"*. |
| ![iOS](https://img.shields.io/badge/iOS-000000?style=flat-square&logo=apple&logoColor=white) | `SICPES_iOS.ipa` · 21.0 MB | [![Descargar IPA](https://img.shields.io/badge/Descargar-IPA-0A84FF?style=flat-square&logo=apple&logoColor=white)](https://github.com/JFFA25/SICPES_INTEGRADORA/releases/download/v1.0.0/SICPES_iOS.ipa) | Paquete sin firma (`--no-codesign`). Instalar con **Sideloadly** o **AltStore**. |


Prueba la aplicación Android directamente en el navegador:

[![Probar SICPES en Appetize](https://img.shields.io/badge/Probar%20app-Appetize-6F42C1?style=for-the-badge&logo=android&logoColor=white)](https://appetize.io/app/b_kp7dti6vbvrdfryei5egrlybqu)

[![Release v1.0.0](https://img.shields.io/badge/Release-v1.0.0-2E6B55?style=flat-square&logo=github&logoColor=white)](https://github.com/JFFA25/SICPES_INTEGRADORA/releases/tag/v1.0.0) Consulta todos los archivos e información de esta versión en la página del release.

## Preview de las interfaces

| Aplicación móvil | PWA |
| :---: | :---: |
| <img src="Screens/imagenes/img22.jpeg" alt="Vista previa de la aplicación móvil SICPES" width="180"> | <img src="Sketches/mockups-pwa.png" alt="Vista previa de la PWA SICPES" width="600"> |

Consulta todas las [capturas de la web y la aplicación móvil](Screens/README.md) o explora los [prototipos interactivos](https://jffa25.github.io/SICPES_INTEGRADORA/Sketches/index.html#prototype/mobile/student/landing).

## Resumen Ejecutivo

**¿Qué es SICPES?** SICPES (Sistema Integral de Control de Pensión de Estudiantes) es una plataforma web y móvil (PWA) que digitaliza la forma en que los estudiantes buscan, reservan y pagan un lugar en una pensión o casa de hospedaje, y la forma en que los responsables de esos inmuebles los administran.

**¿Para quién es?** Para dos grupos principales:
- **Estudiantes** (en especial foráneos) que necesitan encontrar un alojamiento seguro y cercano a su institución, solicitar un cuarto, pagar y dar seguimiento a su estancia.
- **Administradores de pensiones** que hoy controlan cuartos, pagos y adeudos de forma manual y necesitan una herramienta centralizada.

**Objetivo general:** conectar a estudiantes con espacios seguros y accesibles, y darle a los administradores una herramienta eficiente para controlar sus inmuebles, reservaciones, pagos y adeudos.

**Objetivos específicos:**
- Permitir al estudiante registrarse, consultar habitaciones disponibles y solicitar una reservación en línea.
- Dar al administrador un panel para asignar cuartos, validar pagos y consultar adeudos.
- Llevar un historial confiable de pagos y estancias, evitando errores y empalmes de reservaciones.
- Recoger la opinión del estudiante sobre el servicio (calificación de 1 a 5 y comentarios) para mejorar la operación.

### Por qué SICPES

| Beneficio | ¿Qué significa en la práctica? |
| :--- | :--- |
| **Automatización** | La disponibilidad de cuartos se controla de forma centralizada. Ya no hay que preguntar de forma manual si hay lugar ni llevar el conteo en papel. |
| **Seguridad** | Los usuarios inician sesión con una cuenta verificada por correo, y cada rol (estudiante o administrador) solo accede a lo que le corresponde. |
| **Finanzas claras** | Cada pago queda registrado y se compara con lo que se debe, de modo que estudiantes y administradores ven el mismo estado de cuenta y los adeudos. |
| **UX intuitiva** | Pantallas sencillas y paneles pensados para usarse desde el celular o la computadora sin capacitación previa. |

## Problemática vs Solución

Hoy, encontrar y administrar una pensión estudiantil depende de procesos informales: recomendaciones de boca en boca, mensajes sueltos y libretas de papel. Esto genera desorden para el estudiante y errores para quien administra.

| El Problema | ¿Por qué es un problema? | La Solución (SICPES) |
| :--- | :--- | :--- |
| Procesos informales y desorganizados en la búsqueda de pensión. | El estudiante no sabe qué hay disponible, cuánto cuesta ni qué reglas tiene cada lugar, y pierde tiempo comparando. | Plataforma intuitiva para visualizar disponibilidad y solicitar reservaciones desde un solo lugar. |
| Administración manual en libretas propensa a errores y pérdida de datos. | Una libreta se pierde, se daña o se llena de tachaduras; los cobros y fechas se pueden registrar mal. | Administrador digital que estandariza cobros y automatiza registros, con historial consultable. |
| Dificultad para validar pagos y empalme de reservaciones. | Puede asignarse el mismo cuarto a dos personas o darse por pagado algo que no lo está. | Sistema de validación en tiempo real y dashboards administrativos claros, con revisión del administrador antes de confirmar. |

## Tecnologías

| Capa | Herramientas | Uso en SICPES |
| :--- | :--- | :--- |
| **Frontend** | ![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB) ![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat-square&logo=typescript&logoColor=white) ![TailwindCSS](https://img.shields.io/badge/Tailwind-38B2AC?style=flat-square&logo=tailwindcss&logoColor=white) | Interfaz por pantallas reutilizables, código tipado y diseño adaptable a celular y escritorio. |
| **Backend** | ![Node.js](https://img.shields.io/badge/Node.js-6DA55F?style=flat-square&logo=nodedotjs&logoColor=white) ![Express](https://img.shields.io/badge/Express-404D59?style=flat-square&logo=express&logoColor=white) ![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white) | API REST con la lógica de negocio, autenticación y WebSockets (Node + Express); servicios en Python con documentación automática (FastAPI). |
| **Bases de datos** | ![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=flat-square&logo=mysql&logoColor=white) ![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=flat-square&logo=mongodb&logoColor=white) | MySQL para datos estructurados (usuarios, reservas, pagos, adeudos); MongoDB contemplado para datos flexibles. |
| **Infraestructura** | ![Docker](https://img.shields.io/badge/Docker-0DB7ED?style=flat-square&logo=docker&logoColor=white) ![Render](https://img.shields.io/badge/Render-46E3B7?style=flat-square&logo=render&logoColor=white) ![TiDB](https://img.shields.io/badge/TiDB_Serverless-5C5C5C?style=flat-square) | Contenedores con Docker, despliegue con HTTPS en Render y base MySQL cifrada en TiDB Serverless. |
| **Documentación** | ![Swagger](https://img.shields.io/badge/Swagger-85EA2D?style=flat-square&logo=swagger&logoColor=black) ![Markdown](https://img.shields.io/badge/Markdown-000000?style=flat-square&logo=markdown&logoColor=white) | Swagger/OpenAPI describe y permite probar cada endpoint; Markdown documenta el repositorio. |

## Web services y APIs externas

SICPES se apoya en servicios de terceros para capacidades que no conviene construir desde cero. Cada uno se muestra en el [Diagrama de Arquitectura](https://jffa25.github.io/SICPES_INTEGRADORA/DiagramaDeArquitectura/arquitectura.html), con quién lo llama.

| Servicio | Uso en SICPES | Lo llama |
| :--- | :--- | :--- |
| ![HTML5](https://img.shields.io/badge/Geolocation_API-E34F26?style=flat-square&logo=html5&logoColor=white) | Ubicación del dispositivo, solo con consentimiento del usuario. | ![Web](https://img.shields.io/badge/Web-2E6B55?style=flat-square) |
| ![Google Maps](https://img.shields.io/badge/Google_Maps_Embed-4285F4?style=flat-square&logo=googlemaps&logoColor=white) | Mapa interactivo con la ubicación de la pensión. | ![Web](https://img.shields.io/badge/Web-2E6B55?style=flat-square) |
| ![Mailtrap](https://img.shields.io/badge/Mailtrap_API-22D172?style=flat-square&logo=mailtrap&logoColor=white) | Correos transaccionales: confirmación de cuenta y código de verificación en dos pasos. | ![Backend](https://img.shields.io/badge/Backend-1F4739?style=flat-square) |
| ![Twilio](https://img.shields.io/badge/Twilio_API-F22F46?style=flat-square&logo=twilio&logoColor=white) | Mensajes y notificaciones por WhatsApp. | ![Backend](https://img.shields.io/badge/Backend-1F4739?style=flat-square) |
| ![PDFmonkey](https://img.shields.io/badge/PDFmonkey_API-FF6B35?style=flat-square&logo=adobeacrobatreader&logoColor=white) | Contratos de arrendamiento, recibos y reportes en PDF. | ![Backend](https://img.shields.io/badge/Backend-1F4739?style=flat-square) |
| ![OSRM](https://img.shields.io/badge/OSRM_API-3B7DD8?style=flat-square&logo=openstreetmap&logoColor=white) | Ruta a pie y distancia exacta hasta la pensión. | ![API](https://img.shields.io/badge/API_complementaria-5C5C5C?style=flat-square) |

### Diagrama de Arquitectura

SICPES sigue una **arquitectura cliente-servidor en capas**: clientes (Web React, y a futuro app Flutter y PWA) que consumen por HTTPS (REST / JSON) un Backend en Node.js y una API en FastAPI; ambos guardan los datos en MySQL (TiDB Serverless) y MongoDB, e integran seis servicios externos. Todo se despliega con Docker en Render.

<p align="center">
  <a href="https://jffa25.github.io/SICPES_INTEGRADORA/DiagramaDeArquitectura/arquitectura.html">
    <img src="./DiagramaDeArquitectura/arquitectura-sicpes.png" alt="Diagrama de arquitectura de SICPES" width="900"/>
  </a>
</p>

El diagrama es interactivo: al hacer clic en cada componente se abre su detalle, hay flujos animados (registro, búsqueda de pensión y generación de contrato) y se distingue lo existente de lo planeado. Más información en el [README del diagrama](DiagramaDeArquitectura/README.md).



# SICPES - Panel de Navegacion

<p align="center">
  <img src="images/SICPES.png" alt="sicpes" />

</p>

### Ver en línea (GitHub Pages)

- [Página principal del proyecto](https://jffa25.github.io/SICPES_INTEGRADORA/index.html)
- [Práctica 04 · Business Model Canvas](https://jffa25.github.io/SICPES_INTEGRADORA/ModeloCanvas/index.html)
- [Práctica 05 · Diagrama de Roles de Usuario](https://jffa25.github.io/SICPES_INTEGRADORA/RolesDeUsuario/diagrama-roles-usuario-sicpes.html)
- [Práctica 07 · Sketches y navegación](https://jffa25.github.io/SICPES_INTEGRADORA/Sketches/index.html)
- [Diagrama de Arquitectura](https://jffa25.github.io/SICPES_INTEGRADORA/DiagramaDeArquitectura/arquitectura.html)
- [Evaluación técnica de Keycloak](https://jffa25.github.io/SICPES_INTEGRADORA/Keycloak/index.html) · [PDF original](Keycloak/Keycloak.pdf)
- [Diagrama de Gantt interactivo](https://jffa25.github.io/SICPES_INTEGRADORA/gantt/gantt.html)
- [Matriz RACI del Proyecto](https://jffa25.github.io/SICPES_INTEGRADORA/MatrizRACI/index.html)
- [Workflow de reserva de habitación](https://jffa25.github.io/SICPES_INTEGRADORA/workflow/reserva-habitacion.html)
- [Reportes de Grafana, Loki y Prometheus](https://jffa25.github.io/SICPES_INTEGRADORA/ReportesGrafana/Reportes_Grafana.html)

## Identidad Visual

La identidad visual da coherencia a todo el proyecto: los mismos logos y colores se usan en el README, el Canvas, el diagrama de roles y los sketches.

### Logos del Proyecto

- **Logo de la empresa:** monograma "SC" con birrete y pluma, que representa el vínculo entre lo académico y el control del sistema.
- **Logo del producto (app):** un edificio dentro de un círculo, que representa la pensión o residencia que se gestiona.

<p align="center">
  <img src="images/SICPES_Empresa.png" alt="Logo Empresa" width="300"/>
  <img src="images/SICPES_Producto.png" alt="Logo Producto" width="300"/>
</p>

### Paleta de Colores

Se eligieron tonos verdes porque transmiten confianza, calma y hogar, y hacen que la interfaz se sienta segura para un sistema que maneja pagos y datos personales. Los neutros dan descanso visual y mantienen buen contraste en el texto.

| Color | Código | Uso |
| :--- | :--- | :--- |
| Verde bosque | `#2F8A5C` | Color primario oscuro: títulos, bordes y elementos de énfasis. |
| Verde | `#4CAF50` | Acciones principales y botones. |
| Verde claro | `#81C784` | Acentos y estados activos. |
| Salvia | `#C7CCB9` | Textos secundarios y líneas suaves. |
| Crema | `#FDFBF7` | Fondos claros y texto sobre fondos oscuros. |

<p align="center">
  <img src="images/colors_sicpes.png" alt="Colores" width="600"/>
</p>


## Gestión del Proyecto

### Acta de Constitución del Proyecto (Project Charter)

El Project Charter autoriza formalmente el inicio de SICPES: define el equipo y sus roles, el planteamiento del problema, el objetivo general y los objetivos específicos, los entregables, el alcance, los supuestos y riesgos, los recursos, el tiempo y las adquisiciones. Está firmado por el equipo y por el cliente.

<p align="center">
  <a href="plantillas/project-charter/pdf/project_charter.pdf">
    <img src="./plantillas/project-charter/imagenes/project-charter-pagina-1.png" alt="Project Charter de SICPES, página 1" width="49%"/>
  </a>
  <a href="plantillas/project-charter/pdf/project_charter.pdf">
    <img src="./plantillas/project-charter/imagenes/project-charter-pagina-2.png" alt="Project Charter de SICPES, página 2" width="49%"/>
  </a>
</p>

Documento completo: [Project Character.pdf](plantillas/project-charter/pdf/project_charter.pdf) · Más plantillas en el [README.md de plantillas](plantillas/README.md).

### Estructura Organizacional

El organigrama muestra cómo se reparte el trabajo en el equipo: la líder de proyecto coordina, y cada integrante se encarga de un área (backend, base de datos, frontend), mientras que las pruebas, el soporte y la documentación son responsabilidad de todo el equipo.

![Organigrama](images/Organigrama-SIPCES.png)

### Cronograma (Gantt)

El diagrama de Gantt organiza las actividades del proyecto en el tiempo y permite dar seguimiento al avance. La imagen es una vista previa; haz clic en ella o en el enlace para abrir el Gantt interactivo generado desde el historial de Git.

<p align="center">
  <a href="https://jffa25.github.io/SICPES_INTEGRADORA/gantt/gantt.html">
    <img src="images/Gantt.png" alt="Vista previa del cronograma Gantt de SICPES. Abrir el diagrama interactivo publicado en GitHub Pages." width="900"/>
  </a>
</p>

El diagrama interactivo se actualiza automáticamente en cada push a `main`. Para generarlo y visualizarlo en local, ejecuta desde la raíz del repositorio:

```powershell
node gantt/scripts/generar-gantt.js
py -m http.server 8000 --bind 127.0.0.1 --directory gantt
```

Mantén la terminal abierta y abre este enlace en el navegador:
[http://127.0.0.1:8000/gantt.html](http://127.0.0.1:8000/gantt.html).



### Plantillas del proyecto

Los documentos formales de SICPES están en PDF y siguen el ciclo de vida del proyecto: acta de constitución (Project Charter), requerimientos de software, casos de uso, EDT, matriz RACI, presupuestos del proyecto y de la empresa, plan de pruebas, casos de prueba, informe de ejecución de pruebas y acta de cierre. Al final de cada uno firman el equipo de desarrollo y el cliente, M.T.I. Marco Antonio R. Todos llevan solo los logotipos de SICPES (empresa y producto), sin el logo de la universidad.

- Orden, vista previa de cada página, correcciones de la versión 2.0 y retiro del logo de la universidad: [README de las plantillas](plantillas/README.md)

## Nuestro Equipo

| Desarrollador | Rol | GitHub |
| :--- | :--- | :--- |
| **Jose Francisco Flores Amador** | Líder de Proyecto / Fullstack / Documentación | [![JFFA25](https://img.shields.io/badge/@JFFA25-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/JFFA25) |
| **Edgar Cabrera Velázquez** | Backend / Lógica del sistema | [![Edgar-Cbr](https://img.shields.io/badge/@Edgar--Cbr-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/Edgar-Cbr) |
| **Edwin Hernández Campos** | Base de datos / Estructura | [![Edwinhdzcm](https://img.shields.io/badge/@Edwinhdzcm-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/Edwinhdzcm) |
| **Giovany Raul Pazos Cruz** | Frontend / Interfaz | [![giova0412](https://img.shields.io/badge/@giova0412-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/giova0412) |
| **Todos** | Pruebas / Soporte / Documentación | [![Todos](https://img.shields.io/badge/@Todos-181717?style=flat-square&logo=github&logoColor=white)](https://github.com) |

## Docente



| Docente | Rol | GitHub |
| :--- | :--- | :--- |
| **M.T.I Marco Antonio R.** | Asesor / Evaluador del proyecto | [![MTI-MarcoRH](https://img.shields.io/badge/@MTI--MarcoRH-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/MTI-MarcoRH) |

