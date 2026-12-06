# <p align="center">SICPES · Plantillas de trabajo</p>

<p align="center">
  <strong>Sistema Integral de Control de Pensión de Estudiantes</strong><br>
  <em>Documentos formales de SICPES en PDF, en el orden del ciclo del proyecto</em>
</p>

<p align="center">
  <img src="../images/SICPES_Empresa.png" alt="Logo de la empresa SICPES" width="140"/>
  <img src="../images/SICPES_Producto.png" alt="Logo del producto SICPES" width="140"/>
</p>

## Contenido

1. [¿Qué hay en esta carpeta?](#qué-hay-en-esta-carpeta)
2. [Orden de las plantillas](#orden-de-las-plantillas)
3. [Correcciones de la versión 2.0](#correcciones-de-la-versión-20)
4. [Corrección: sin logo de la universidad](#corrección-sin-logo-de-la-universidad)
5. [1 · Acta de constitución (Project Charter)](#1--acta-de-constitución-project-charter)
6. [2 · Requerimientos de software](#2--requerimientos-de-software)
7. [3 · Casos de uso](#3--casos-de-uso)
8. [4 · Estructura de desglose del trabajo (EDT)](#4--estructura-de-desglose-del-trabajo-edt)
9. [5 · Matriz RACI](#5--matriz-raci)
10. [6 · Presupuesto del proyecto](#6--presupuesto-del-proyecto)
11. [7 · Presupuesto de la empresa](#7--presupuesto-de-la-empresa)
12. [8 · Plan de pruebas](#8--plan-de-pruebas)
13. [9 · Casos de prueba](#9--casos-de-prueba)
14. [10 · Informe de ejecución de pruebas](#10--informe-de-ejecución-de-pruebas)
15. [11 · Acta de cierre](#11--acta-de-cierre)
16. [12 · Evaluación interna](#12--evaluación-interna)
17. [13 · Historias de usuario](#13--historias-de-usuario)
18. [14 · Estructura de desglose del trabajo](#14--estructura-de-desglose-del-trabajo)
19. [15 · Registros de decisión de arquitectura](#15--registros-de-decisión-de-arquitectura)
20. [Estructura de la carpeta](#estructura-de-la-carpeta)
21. [Cómo agregar una plantilla nueva](#cómo-agregar-una-plantilla-nueva)

## ¿Qué hay en esta carpeta?

Aquí se guardan las **plantillas de trabajo de SICPES**: los documentos formales que el equipo usa
para planear, probar, presentar y cerrar el proyecto ante el **cliente**, el **M.T.I. Marco Antonio R.**

Cada plantilla tiene su propia subcarpeta con:

- una subcarpeta **`pdf/`** con el documento listo para entregar, imprimir y firmar;
- una subcarpeta **`imagenes/`** con las páginas del PDF, para verlas aquí sin descargar nada.

Todas usan la identidad visual de SICPES: el logo de la empresa a la izquierda y el del producto a la
derecha del encabezado (sin logotipos de la universidad), tipografía Arial, la paleta oficial
(`#2F8A5C` · `#4CAF50` · `#81C784` · `#C7CCB9` · `#FDFBF7`) y el pie de página
"SICPES · *documento* · Página X de Y".
Al final de cada documento firman el **equipo de desarrollo** (elaboró) y el **cliente**, M.T.I. Marco
Antonio R. (aprobó), igual que en el Project Charter.

## Orden de las plantillas

Las plantillas siguen el ciclo de vida del proyecto: primero se **autoriza** el proyecto, luego se
define **qué** se va a construir, después se **planea** el trabajo, se **prueba** y al final se
**cierra** con el cliente.

| # | Plantilla | Etapa | ¿Para qué sirve? | PDF |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Acta de constitución (Project Charter)** | Inicio | Autoriza el arranque: problema, objetivos, entregables, alcance, riesgos, recursos y tiempo. Firmada por el equipo y el cliente. | [project_charter.pdf](project-charter/pdf/project_charter.pdf) |
| 2 | **Requerimientos de software** | Análisis | Qué debe hacer el sistema, con qué calidad y con qué límites. | [Requerimientos_de_Software_SICPES.pdf](requerimientos-de-software/pdf/Requerimientos_de_Software_SICPES.pdf) |
| 3 | **Casos de uso** | Análisis | Cómo usan el sistema el estudiante y el administrador, paso a paso. | [Casos_de_Uso_SICPES.pdf](casos-de-uso/pdf/Casos_de_Uso_SICPES.pdf) |
| 4 | **EDT** | Planeación | En qué paquetes y entregables se divide el trabajo, y quién responde por cada uno. | [EDT_SICPES.pdf](edt/pdf/EDT_SICPES.pdf) |
| 5 | **Matriz RACI** | Planeación | Quién ejecuta, aprueba, opina o se entera de cada actividad. | [Matriz_RACI_SICPES.pdf](matriz-raci/pdf/Matriz_RACI_SICPES.pdf) |
| 6 | **Presupuesto del proyecto** | Planeación | Lo que cuesta desarrollar y operar la plataforma; lo aprueba el cliente. | [Presupuesto_Proyecto_SICPES.pdf](presupuesto-proyecto/pdf/Presupuesto_Proyecto_SICPES.pdf) |
| 7 | **Presupuesto de la empresa** | Planeación | Lo que cuesta operar durante un año la empresa que desarrolla SICPES. | [Presupuesto_Empresa_SICPES.pdf](presupuesto-empresa/pdf/Presupuesto_Empresa_SICPES.pdf) |
| 8 | **Plan de pruebas** | Pruebas | Qué se prueba, cómo, dónde, quién lo hace y cuándo se da por bueno. | [Plan_de_Pruebas_SICPES.pdf](plan-de-pruebas/pdf/Plan_de_Pruebas_SICPES.pdf) |
| 9 | **Casos de prueba** | Pruebas | Cada prueba con su entrada, resultado esperado y estado. | [Casos_de_Prueba_SICPES.pdf](casos-de-prueba/pdf/Casos_de_Prueba_SICPES.pdf) |
| 10 | **Informe de ejecución de pruebas** | Pruebas | Resultados reales de las pruebas, incidencias y conclusión. | [Informe_de_Ejecucion_de_Pruebas_SICPES.pdf](informe-de-ejecucion-de-pruebas/pdf/Informe_de_Ejecucion_de_Pruebas_SICPES.pdf) |
| 11 | **Acta de cierre** | Cierre | Entregables cumplidos, lecciones aprendidas, recomendaciones y firmas de cierre. | [Acta_de_Cierre_SICPES.pdf](acta-de-cierre/pdf/Acta_de_Cierre_SICPES.pdf) |
| 12 | **Evaluación interna** | Cierre | Coevaluación del desempeño del equipo, aportaciones por entregable y concentrado final. | [SICPES_Evaluacion_Interna.pdf](evaluacion-interna/pdf/SICPES_Evaluacion_Interna.pdf) |
| 13 | **Historias de usuario** | Análisis | 25 historias verificables con criterios Dado / Cuando / Entonces y prioridades. | [SICPES_Historias_de_Usuario.pdf](historias-de-usuario/pdf/SICPES_Historias_de_Usuario.pdf) |
| 14 | **Estructura de desglose del trabajo** | Planeación | Trabajo dividido en fases, entregables y paquetes con responsables asignados. | [SICPES_EDT.pdf](estructura-de-desglose-de-trabajo/pdf/SICPES_EDT.pdf) |
| 15 | **Registros de decisión de arquitectura** | Diseño | 10 decisiones técnicas aceptadas: plataformas, lenguajes, datos y despliegue. | [SICPES_ADR.pdf](registros-de-decision-de-arquitectura/pdf/SICPES_ADR.pdf) |

## Correcciones de la versión 2.0

Las plantillas 2 a 5 y 8 a 11 sustituyen a su versión 1.0 del 8 de noviembre de 2026, que estaba
incompleta o no coincidía con el resto del proyecto. Se corrigieron con la información de este
repositorio (README, Matriz RACI, roles de usuario, sketches, arquitectura y workflow). El Project
Charter (1) se conserva tal como se firmó, y los presupuestos (6 y 7) ya estaban corregidos.

| Antes (versión 1.0) | Ahora (versión 2.0) |
| :--- | :--- |
| Firma y datos del **docente**. | El **M.T.I. Marco Antonio R. firma como cliente**, igual que en el Project Charter. Todas las plantillas cierran con "Elaboró: equipo de desarrollo SICPES" y "Aprobó: M.T.I. Marco Antonio R., cliente". |
| Equipo de **5 integrantes**, con Brisa Nallely García Gregorio a cargo de las pruebas. | Equipo de **4 integrantes**, como en el README desde octubre de 2026. Las pruebas manuales las hicieron José Flores y Giovany Pazos. |
| Código de verificación **por WhatsApp (2FA)**. | Código de 6 dígitos **por correo** (Mailtrap), como indica la arquitectura; WhatsApp (Twilio) solo envía avisos. |
| Textos sin terminar: "8 nov 2026", "por confirmar", "falta validarlos con el equipo" y "definir presupuesto real". | Fecha del 3 de diciembre de 2026, datos completos y presupuesto real (versión 2.0) ya aprobado. |
| Requerimientos y casos de uso sin bloqueo de cuenta, comprobantes, adeudos, pisos ni evaluación del servicio. | 15 requerimientos funcionales y 12 casos de uso que cubren las 28 pantallas de los sketches. |
| EDT con 7 paquetes sin numerar ni responsables. | EDT con 8 paquetes numerados, 29 entregables, responsables y diccionario. |
| Matriz RACI de 8 actividades con el líder como aprobador de todas. | Las 30 actividades de la Matriz RACI del proyecto, con un solo aprobador (A) por actividad. |
| Casos de prueba, incidencia de ESLint y app móvil como **pendientes**, **abiertos** o **en desarrollo**. | Todo **completado**: 12 de 12 casos de prueba aprobados, incidencias INC-01 e INC-02 resueltas y 6 de 6 entregables cumplidos. |
| Diseño sencillo, sin pie de página. | Mismo diseño que el presupuesto: logotipos, paleta verde, secciones numeradas y "Página X de Y". |

## Corrección: sin logo de la universidad

**6 de diciembre de 2026.** Las plantillas son documentos de la empresa SICPES, así que ya no llevan
el logo ni las siglas de la Universidad Tecnológica de Xicotepec de Juárez (UTXJ). Se corrigieron los
mismos PDF sin tocar su contenido: textos, tablas, fechas, versión y firmas siguen iguales. La imagen
del logo se eliminó del archivo, así que tampoco queda oculta dentro del PDF.

| Antes | Ahora |
| :--- | :--- |
| Logo de la UTXJ en la esquina superior izquierda del encabezado. | Logo de la **empresa SICPES** a la izquierda y logo del **producto** a la derecha, igual que en el Presupuesto de la empresa. |
| Pie de página "SICPES · *documento* · UTXJ · Página X de Y". | Pie de página "SICPES · *documento* · Página X de Y", centrado. |
| Texto alternativo "UTXJ" en el logo (lo leen los lectores de pantalla). | "Logo de la empresa SICPES" y "Logo del producto SICPES". |

| # | Plantilla | ¿Cambió? |
| :---: | :--- | :--- |
| 1 | Acta de constitución (Project Charter) | No. Es el escaneo firmado y solo lleva el logo de SICPES. |
| 2 a 6 y 8 a 11 | Requerimientos de software, casos de uso, EDT, Matriz RACI, presupuesto del proyecto, plan de pruebas, casos de prueba, informe de ejecución de pruebas y acta de cierre | Sí: encabezado, pie de página y vistas previas de `imagenes/`. |
| 7 | Presupuesto de la empresa | No. Ya usaba solo los logotipos de SICPES. |

## 1 · Acta de constitución (Project Charter)

Documento que **autoriza formalmente el arranque de SICPES**. Define el nombre y las siglas del
proyecto, el equipo y sus roles, el planteamiento del problema, el objetivo general y los objetivos
específicos, los entregables, el alcance, los supuestos y riesgos, los recursos, el tiempo y las
adquisiciones. Es el escaneo del documento con las **firmas del equipo y del cliente**.

<p align="center">
  <a href="project-charter/pdf/project_charter.pdf">
    <img src="./project-charter/imagenes/project-charter-pagina-1.png" alt="Project Charter de SICPES, página 1" width="49%"/>
  </a>
  <a href="project-charter/pdf/project_charter.pdf">
    <img src="./project-charter/imagenes/project-charter-pagina-2.png" alt="Project Charter de SICPES, página 2" width="49%"/>
  </a>
</p>

| Dato | Valor |
| :--- | :--- |
| **Proyecto** | Sistema Integral de Control de Pensión de Estudiantes (**SICPES**) |
| **Equipo** | 4 integrantes y el M.T.I. Marco Antonio R., que firma como cliente |
| **Avance reportado** | 18 de noviembre de 2026 |
| **Entrega final** | Diciembre de 2026 |
| **Costo del proyecto** | Ver [Presupuesto del proyecto](#6--presupuesto-del-proyecto) |
| **Estado** | Firmado por el equipo y el cliente |

## 2 · Requerimientos de software

Define **qué debe hacer SICPES**: 15 requerimientos funcionales ligados a las pantallas de los
sketches (registro, inicio de sesión, bloqueo y desbloqueo, reservas, pagos, adeudos, pisos y tarifas,
evaluación del servicio, contratos en PDF, mapa y avisos), 7 requerimientos no funcionales (seguridad,
disponibilidad, rendimiento, usabilidad, portabilidad, mantenibilidad y privacidad) y las
restricciones de tecnología, tiempo y costo.

<p align="center">
  <a href="requerimientos-de-software/pdf/Requerimientos_de_Software_SICPES.pdf">
    <img src="./requerimientos-de-software/imagenes/requerimientos-de-software-pagina-1.png" alt="Requerimientos de software, página 1" width="32%"/>
  </a>
  <a href="requerimientos-de-software/pdf/Requerimientos_de_Software_SICPES.pdf">
    <img src="./requerimientos-de-software/imagenes/requerimientos-de-software-pagina-2.png" alt="Requerimientos de software, página 2" width="32%"/>
  </a>
  <a href="requerimientos-de-software/pdf/Requerimientos_de_Software_SICPES.pdf">
    <img src="./requerimientos-de-software/imagenes/requerimientos-de-software-pagina-3.png" alt="Requerimientos de software, página 3" width="32%"/>
  </a>
</p>

## 3 · Casos de uso

Lista los **12 casos de uso** con su actor, sus pantallas y el requerimiento que cubren, y detalla los
dos más importantes:

- **CU-05 · Reservar una habitación:** el mismo flujo del [workflow de reserva](../workflow/README.md)
  (pendiente → en revisión → aceptada o rechazada), con sus caminos alternos.
- **CU-10 · Evaluar el servicio:** calificación de 1 a 5 y comentario opcional, según la historia
  de usuario [HU-SIC-05](../RolesDeUsuario/HU-Evaluacion-Servicio.md).

<p align="center">
  <a href="casos-de-uso/pdf/Casos_de_Uso_SICPES.pdf">
    <img src="./casos-de-uso/imagenes/casos-de-uso-pagina-1.png" alt="Casos de uso, página 1" width="49%"/>
  </a>
  <a href="casos-de-uso/pdf/Casos_de_Uso_SICPES.pdf">
    <img src="./casos-de-uso/imagenes/casos-de-uso-pagina-2.png" alt="Casos de uso, página 2" width="49%"/>
  </a>
</p>

## 4 · Estructura de desglose del trabajo (EDT)

Divide el proyecto en **8 paquetes de trabajo y 29 entregables**. Cada paquete tiene un responsable,
que es quien aprueba la mayoría de sus actividades en la [Matriz RACI](../MatrizRACI/README.md).

| Código | Paquete de trabajo | Responsable |
| :---: | :--- | :--- |
| 1 | Gestión del proyecto | José Flores |
| 2 | Análisis y diseño | Edgar Cabrera y Giovany Pazos |
| 3 | Base de datos | Edwin Hernández |
| 4 | Backend y API | Edgar Cabrera |
| 5 | Frontend y PWA | Giovany Pazos |
| 6 | Aplicación móvil | Giovany Pazos |
| 7 | Pruebas y despliegue | Edgar Cabrera y José Flores |
| 8 | Documentación | José Flores |

<p align="center">
  <a href="edt/pdf/EDT_SICPES.pdf">
    <img src="./edt/imagenes/edt-pagina-1.png" alt="EDT, página 1" width="49%"/>
  </a>
  <a href="edt/pdf/EDT_SICPES.pdf">
    <img src="./edt/imagenes/edt-pagina-2.png" alt="EDT, página 2" width="49%"/>
  </a>
</p>

## 5 · Matriz RACI

Resume en PDF las **30 actividades en 6 fases** de la [Matriz RACI interactiva](../MatrizRACI/README.md),
con los 4 integrantes del equipo, el cliente y el estudiante (usuario final). Cumple la regla de oro:
cada actividad tiene **un solo aprobador (A)**. La actividad ACT-28 es la entrega final, que
aprueba el cliente.

| Rol | R | A |
| :--- | :---: | :---: |
| José Flores · Líder | 6 | 8 |
| Edgar Cabrera · Backend | 6 | 11 |
| Edwin Hernández · Base de datos | 9 | 2 |
| Giovany Pazos · Frontend | 9 | 6 |
| Cliente · M.T.I. Marco Antonio R. | 0 | 3 |
| Estudiante · Usuario final | 3 | 0 |

<p align="center">
  <a href="matriz-raci/pdf/Matriz_RACI_SICPES.pdf">
    <img src="./matriz-raci/imagenes/matriz-raci-pagina-1.png" alt="Matriz RACI, página 1" width="49%"/>
  </a>
  <a href="matriz-raci/pdf/Matriz_RACI_SICPES.pdf">
    <img src="./matriz-raci/imagenes/matriz-raci-pagina-2.png" alt="Matriz RACI, página 2" width="49%"/>
  </a>
</p>

## 6 · Presupuesto del proyecto

Presupuesto **versión 2.0**. Sustituye a la versión 1.0, que tenía todos los montos "por definir".
Lo elabora el equipo de desarrollo y lo **aprueba el cliente**, M.T.I. Marco Antonio R. (firma al final
del documento).

<p align="center">
  <a href="presupuesto-proyecto/pdf/Presupuesto_Proyecto_SICPES.pdf">
    <img src="./presupuesto-proyecto/imagenes/presupuesto-proyecto-pagina-1.png" alt="Presupuesto del proyecto, página 1" width="49%"/>
  </a>
  <a href="presupuesto-proyecto/pdf/Presupuesto_Proyecto_SICPES.pdf">
    <img src="./presupuesto-proyecto/imagenes/presupuesto-proyecto-pagina-2.png" alt="Presupuesto del proyecto, página 2" width="49%"/>
  </a>
</p>

| Concepto | Monto (MXN) |
| :--- | ---: |
| Codex (incluido en ChatGPT Plus, US$20/mes) · 4 licencias × 4 meses | $6,131.20 |
| Cuenta de Google Play Console (US$25, pago único) | $479.00 |
| Operación en la nube y dominio (12 meses) | $7,291.52 |
| IVA 16 % sobre servicios digitales extranjeros | $2,102.68 |
| **Desembolso en efectivo · primer año** | **$16,004.40** |
| Trabajo del equipo (960 h × $92/h, costo de referencia) | $88,320.00 |
| **Inversión total del proyecto** | **$104,324.40** |

**Operación mensual de la plataforma: $584.21.** Incluye Render (3 servicios Starter, $402.36),
Twilio WhatsApp (≈300 avisos, $77.60) y PDFmonkey Starter ($104.25). TiDB Cloud Starter, MongoDB
Atlas M0, Mailtrap, Google Maps Embed y OSRM se quedan en sus planes gratuitos.

## 7 · Presupuesto de la empresa

Presupuesto anual del **ejercicio 2027** de la empresa SICPES, constituida como S.A.S., con 4
colaboradores en nómina y trabajo remoto. Lo elabora el equipo y lo **autoriza la dirección general**.

<p align="center">
  <a href="presupuesto-empresa/pdf/Presupuesto_Empresa_SICPES.pdf">
    <img src="./presupuesto-empresa/imagenes/presupuesto-empresa-pagina-1.png" alt="Presupuesto de la empresa, página 1" width="32%"/>
  </a>
  <a href="presupuesto-empresa/pdf/Presupuesto_Empresa_SICPES.pdf">
    <img src="./presupuesto-empresa/imagenes/presupuesto-empresa-pagina-2.png" alt="Presupuesto de la empresa, página 2" width="32%"/>
  </a>
  <a href="presupuesto-empresa/pdf/Presupuesto_Empresa_SICPES.pdf">
    <img src="./presupuesto-empresa/imagenes/presupuesto-empresa-pagina-3.png" alt="Presupuesto de la empresa, página 3" width="32%"/>
  </a>
</p>

| Concepto | Monto anual (MXN) |
| :--- | ---: |
| Personal: 4 sueldos ($68,000/mes), aguinaldo, prima vacacional y cuotas patronales (30 %) | $1,101,600.00 |
| Inversión inicial: 4 laptops Lenovo IdeaPad Slim 5, Google Play y constitución de la S.A.S. | $74,475.00 |
| Herramientas: ChatGPT Plus (Codex), GitHub Team, Figma Professional y Google Workspace | $32,471.04 |
| Plataforma SICPES en producción y dominio | $7,291.52 |
| Servicios generales: internet Telmex y contador externo | $66,672.00 |
| IVA 16 % de servicios y honorarios | $13,997.05 |
| Contingencia (5 %) | $64,825.33 |
| **Presupuesto anual de la empresa** | **$1,361,331.94** |

**Costo mensual de operación: $101,835.97.**

Los precios de los dos presupuestos son **reales**: se consultaron en noviembre de 2026 en las páginas
oficiales de cada servicio o en tiendas y fuentes públicas, y se convirtieron a pesos con el tipo de
cambio FIX de Banxico (US$1 = $19.16 · €1 = $20.85). Cada documento incluye sus supuestos y los
enlaces a sus fuentes.

## 8 · Plan de pruebas

Explica cómo se prueba la **PWA SICPES v1.0.0** antes de entregarla al cliente: 6 tipos de prueba
con responsable y frecuencia (unitarias con Vitest, seguridad del repositorio, ESLint, verificación
posterior al despliegue, pruebas manuales y aceptación del cliente), los entornos (local, GitHub
Actions y Render), los criterios de entrada, salida y suspensión, y los riesgos con su mitigación.

<p align="center">
  <a href="plan-de-pruebas/pdf/Plan_de_Pruebas_SICPES.pdf">
    <img src="./plan-de-pruebas/imagenes/plan-de-pruebas-pagina-1.png" alt="Plan de pruebas, página 1" width="49%"/>
  </a>
  <a href="plan-de-pruebas/pdf/Plan_de_Pruebas_SICPES.pdf">
    <img src="./plan-de-pruebas/imagenes/plan-de-pruebas-pagina-2.png" alt="Plan de pruebas, página 2" width="49%"/>
  </a>
</p>

## 9 · Casos de prueba

**12 casos de prueba** de la PWA, **todos aprobados**: 8 automáticos (7 con Vitest y 1 con
`verify.sh`) y 4 manuales (inicio de sesión de estudiante y de administrador, ruta privada sin sesión
y reserva de una habitación ocupada), ejecutados antes de la entrega.

<p align="center">
  <a href="casos-de-prueba/pdf/Casos_de_Prueba_SICPES.pdf">
    <img src="./casos-de-prueba/imagenes/casos-de-prueba-pagina-1.png" alt="Casos de prueba, página 1" width="49%"/>
  </a>
  <a href="casos-de-prueba/pdf/Casos_de_Prueba_SICPES.pdf">
    <img src="./casos-de-prueba/imagenes/casos-de-prueba-pagina-2.png" alt="Casos de prueba, página 2" width="49%"/>
  </a>
</p>

## 10 · Informe de ejecución de pruebas

Resultado de la ejecución del **2 de noviembre de 2026** en GitHub Actions (commit `efe8c89`):

| Indicador | Resultado |
| :--- | :--- |
| Pruebas automatizadas (Vitest) | 7 de 7 aprobadas |
| Duración del pipeline | 2 min 22 s |
| Análisis ESLint | 25 errores corregidos (INC-02) |
| Incidencias | INC-01 e INC-02 resueltas |
| Pruebas manuales | 4 de 4 aprobadas |

<p align="center">
  <a href="informe-de-ejecucion-de-pruebas/pdf/Informe_de_Ejecucion_de_Pruebas_SICPES.pdf">
    <img src="./informe-de-ejecucion-de-pruebas/imagenes/informe-de-ejecucion-de-pruebas-pagina-1.png" alt="Informe de ejecución de pruebas, página 1" width="49%"/>
  </a>
  <a href="informe-de-ejecucion-de-pruebas/pdf/Informe_de_Ejecucion_de_Pruebas_SICPES.pdf">
    <img src="./informe-de-ejecucion-de-pruebas/imagenes/informe-de-ejecucion-de-pruebas-pagina-2.png" alt="Informe de ejecución de pruebas, página 2" width="49%"/>
  </a>
</p>

## 11 · Acta de cierre

Formaliza el cierre del periodo **septiembre a diciembre de 2026**: **6 de 6 entregables cumplidos**
(incluida la aplicación móvil en Flutter), resultados frente al plan, lecciones aprendidas y
recomendaciones para la operación. La firman los 4 integrantes del equipo y el **cliente**, M.T.I. Marco Antonio R., que acepta
el cierre.

<p align="center">
  <a href="acta-de-cierre/pdf/Acta_de_Cierre_SICPES.pdf">
    <img src="./acta-de-cierre/imagenes/acta-de-cierre-pagina-1.png" alt="Acta de cierre, página 1" width="49%"/>
  </a>
  <a href="acta-de-cierre/pdf/Acta_de_Cierre_SICPES.pdf">
    <img src="./acta-de-cierre/imagenes/acta-de-cierre-pagina-2.png" alt="Acta de cierre, página 2" width="49%"/>
  </a>
</p>

## 12 · Evaluación interna

Documento confidencial de coevaluación del equipo en el periodo de inicio a entrega final de
diciembre de 2026. Los cuatro integrantes evalúan el cumplimiento de tareas, la calidad técnica,
la responsabilidad, la comunicación, el trabajo colaborativo, la iniciativa, la apertura a la
retroalimentación y la documentación y las pruebas.

También registra la aportación principal o de apoyo en los entregables, las fortalezas y los
aspectos a mejorar de cada integrante, y el promedio final de la evaluación interna.

<p align="center">
  <a href="evaluacion-interna/pdf/SICPES_Evaluacion_Interna.pdf">
    <img src="./evaluacion-interna/imagenes/evaluacion-interna-pagina-1.png" alt="Evaluación interna, página 1" width="32%"/>
  </a>
  <a href="evaluacion-interna/pdf/SICPES_Evaluacion_Interna.pdf">
    <img src="./evaluacion-interna/imagenes/evaluacion-interna-pagina-2.png" alt="Evaluación interna, página 2" width="32%"/>
  </a>
  <a href="evaluacion-interna/pdf/SICPES_Evaluacion_Interna.pdf">
    <img src="./evaluacion-interna/imagenes/evaluacion-interna-pagina-3.png" alt="Evaluación interna, página 3" width="32%"/>
  </a>
</p>

## 13 · Historias de usuario

Documento de análisis que describe **25 historias de usuario** en 6 módulos: registro y acceso,
inmuebles y reservas, pagos y adeudos, contratos y recibos, reportes, plataforma y calidad.
Cada historia sigue el formato “Como [actor], quiero [funcionalidad] para [beneficio]” y sus
criterios de aceptación se pueden verificar con escenarios Dado / Cuando / Entonces.

Las historias incluyen prioridad Alta o Media y cubren a los estudiantes, administradores y al
equipo de desarrollo. También definen cuándo una historia está terminada: criterios aprobados,
pruebas realizadas, documentación Swagger actualizada y revisión aceptada.

<p align="center">
  <a href="historias-de-usuario/pdf/SICPES_Historias_de_Usuario.pdf">
    <img src="./historias-de-usuario/imagenes/historias-de-usuario-pagina-1.png" alt="Historias de usuario, página 1" width="49%"/>
  </a>
  <a href="historias-de-usuario/pdf/SICPES_Historias_de_Usuario.pdf">
    <img src="./historias-de-usuario/imagenes/historias-de-usuario-pagina-2.png" alt="Historias de usuario, página 2" width="49%"/>
  </a>
</p>

<p align="center">
  <a href="historias-de-usuario/pdf/SICPES_Historias_de_Usuario.pdf">
    <img src="./historias-de-usuario/imagenes/historias-de-usuario-pagina-3.png" alt="Historias de usuario, página 3" width="49%"/>
  </a>
  <a href="historias-de-usuario/pdf/SICPES_Historias_de_Usuario.pdf">
    <img src="./historias-de-usuario/imagenes/historias-de-usuario-pagina-4.png" alt="Historias de usuario, página 4" width="49%"/>
  </a>
</p>

## 14 · Estructura de desglose del trabajo

Divide el alcance de SICPES en **4 fases**, entregables y paquetes de trabajo con un código
jerárquico y un responsable. Las fases son gestión del proyecto, análisis y diseño,
desarrollo y liberación, y cierre.

La EDT sirve como base para asignar responsables, estimar esfuerzos, elaborar el presupuesto,
definir la Matriz RACI y dar seguimiento al avance. Incluye el backend, las bases de datos,
la PWA, la aplicación móvil, los servicios externos, el pipeline CI/CD y la documentación final.

<p align="center">
  <a href="estructura-de-desglose-de-trabajo/pdf/SICPES_EDT.pdf">
    <img src="./estructura-de-desglose-de-trabajo/imagenes/estructura-de-desglose-de-trabajo-pagina-1.png" alt="EDT, página 1" width="32%"/>
  </a>
  <a href="estructura-de-desglose-de-trabajo/pdf/SICPES_EDT.pdf">
    <img src="./estructura-de-desglose-de-trabajo/imagenes/estructura-de-desglose-de-trabajo-pagina-2.png" alt="EDT, página 2" width="32%"/>
  </a>
  <a href="estructura-de-desglose-de-trabajo/pdf/SICPES_EDT.pdf">
    <img src="./estructura-de-desglose-de-trabajo/imagenes/estructura-de-desglose-de-trabajo-pagina-3.png" alt="EDT, página 3" width="32%"/>
  </a>
</p>

## 15 · Registros de decisión de arquitectura

Recopila **10 registros de decisión de arquitectura** vigentes para SICPES 1.0.0. Cada ADR
explica el problema que originó la decisión, la alternativa elegida, las opciones descartadas
y las consecuencias positivas y negativas.

Las decisiones cubren la PWA, React y TypeScript, Node.js y Express, FastAPI, MySQL con TiDB
Serverless y MongoDB, Docker y Render, Flutter, los servicios externos, la exclusión de una
pasarela de cobro con tarjeta y el pipeline CI/CD con detección de llaves expuestas.

<p align="center">
  <a href="registros-de-decision-de-arquitectura/pdf/SICPES_ADR.pdf">
    <img src="./registros-de-decision-de-arquitectura/imagenes/registros-de-decision-de-arquitectura-pagina-1.png" alt="ADR, página 1" width="49%"/>
  </a>
  <a href="registros-de-decision-de-arquitectura/pdf/SICPES_ADR.pdf">
    <img src="./registros-de-decision-de-arquitectura/imagenes/registros-de-decision-de-arquitectura-pagina-2.png" alt="ADR, página 2" width="49%"/>
  </a>
</p>

<p align="center">
  <a href="registros-de-decision-de-arquitectura/pdf/SICPES_ADR.pdf">
    <img src="./registros-de-decision-de-arquitectura/imagenes/registros-de-decision-de-arquitectura-pagina-3.png" alt="ADR, página 3" width="49%"/>
  </a>
  <a href="registros-de-decision-de-arquitectura/pdf/SICPES_ADR.pdf">
    <img src="./registros-de-decision-de-arquitectura/imagenes/registros-de-decision-de-arquitectura-pagina-4.png" alt="ADR, página 4" width="49%"/>
  </a>
</p>

## Estructura de la carpeta

```text
plantillas/
├── README.md                              # este documento
├── project-charter/                       # 1 · pdf/ + imagenes/ (2 páginas, documento firmado)
├── requerimientos-de-software/            # 2 · pdf/ + imagenes/ (3 páginas)
├── casos-de-uso/                          # 3 · pdf/ + imagenes/ (2 páginas)
├── edt/                                   # 4 · pdf/ + imagenes/ (2 páginas)
├── matriz-raci/                           # 5 · pdf/ + imagenes/ (2 páginas)
├── presupuesto-proyecto/                  # 6 · pdf/ + imagenes/ (2 páginas)
├── presupuesto-empresa/                   # 7 · pdf/ + imagenes/ (3 páginas)
├── plan-de-pruebas/                       # 8 · pdf/ + imagenes/ (2 páginas)
├── casos-de-prueba/                       # 9 · pdf/ + imagenes/ (2 páginas)
├── informe-de-ejecucion-de-pruebas/       # 10 · pdf/ + imagenes/ (2 páginas)
├── acta-de-cierre/                        # 11 · pdf/ + imagenes/ (2 páginas)
├── evaluacion-interna/                    # 12 · pdf/ + imagenes/ (3 páginas)
├── historias-de-usuario/                  # 13 · pdf/ + imagenes/ (4 páginas)
├── estructura-de-desglose-de-trabajo/     # 14 · pdf/ + imagenes/ (3 páginas)
└── registros-de-decision-de-arquitectura/ # 15 · pdf/ + imagenes/ (4 páginas)
```

Cada subcarpeta tiene la misma forma, por ejemplo:

```text
acta-de-cierre/
├── pdf/
│   └── Acta_de_Cierre_SICPES.pdf          # documento para entregar y firmar
└── imagenes/
    ├── acta-de-cierre-pagina-1.png        # páginas del PDF para este README
    └── acta-de-cierre-pagina-2.png
```

## Cómo agregar una plantilla nueva

1. Crea una subcarpeta con el nombre de la plantilla (por ejemplo, `plantillas/acta-de-reunion/`).
2. Guarda el PDF en `pdf/`. Usa solo los logotipos de SICPES (empresa a la izquierda y producto a la
   derecha) y el pie "SICPES · *documento* · Página X de Y"; no incluyas el logo ni las siglas de la
   universidad.
3. Agrega las páginas del PDF como imágenes en `imagenes/` (`acta-de-reunion-pagina-1.png`, …).
4. Añade una fila en la tabla de [orden de las plantillas](#orden-de-las-plantillas), en la etapa que
   le corresponde, y una sección con sus imágenes.

---

<p align="center"><sub>SICPES · Plantillas de trabajo</sub></p>
