---
title: "Paquetes de investigación .science"
description: "Exportar una sesión con sus archivos y pruebas, luego importar e inspeccionar el registro de investigación en otro proyecto."
last_update:
  date: '2026-12-17'
---

import Screenshot from '@site/src/components/Screenshot';

import ExampleDownload from '@site/src/components/ExampleDownload';

# Paquetes de investigación .science {/* #science-research-packages */}

Un paquete **.science** contiene ramas de conversación, archivos y evidencias. Se importa en modo de solo lectura. Usa **Fork** en escritorio, en la web local o mediante [CLI/MCP](#cli-package-transfer) para crear una copia editable.

## Elija qué compartir {/* #choose-what-to-share */}

| Lo que el destinatario necesita | Exportación a uso |
| --- | --- |
| Leer o editar el texto de la conversación | [Conversación PDF o Markdown](sessions.md). |
| Usar archivos originales seleccionados | [Descargas de archivos o un artefacto ZIP](files.md). |
| Inspeccione las ramas de conversación, archivos y evidencia juntos | A `.science` paquete de investigación. |

Un paquete puede contener materiales de investigación subidos, texto de conversación y resultados generados. Revise su contenido antes de compartir. Es una copia independiente: eliminar el trabajo local no elimina los paquetes ya enviados a otros.

Las conversaciones Side Chat, [marcadores de lectura](bookmarks.md) privado y sus notas están excluidas del paquete. Ponga información que el destinatario necesita en un informe guardado o en la conversación antes de exportar.

## Verifique la versión del destinatario {/* #package-compatibility */}

Los paquetes exportados por **v0.33.0** incluyen metadatos **RO-Crate 1.1** en `ro-crate-metadata.json`. Describe la instantánea final exportada y los archivos inmutables seleccionados, incluyendo nombres de archivo, tipos de medios y sus relaciones. Re-exporta esas referencias para la nueva instantánea.

Utilice **v0.33.0 o un lector compatible más tarde** para abrir estas nuevas exportaciones: declaran la capacidad necesaria de `ro-crate`. Actualizar una aplicación receptora anterior antes de importar; renombrar o eliminar los metadatos no es una solución de compatibilidad. Los paquetes antiguos existentes siguen siendo legibles sin migración.

Si añades archivos, pide al destinatario que use v1.4.4 o una versión compatible. El paquete del [ejemplo de lectura](#package-files) requiere tanto `attachment` como `ro-crate`.

Para carpetas de recursos usa v1.4.4 en ambos equipos. El lector debe admitir `attachment-resources-v1`. **Files** acepta hasta 1.000 archivos normales. Siguen vigentes los límites de tamaño y recursos.

Este metadato viaja dentro del paquete `.science`. No reequilibra los cálculos, otorga credenciales o reemplaza el [verificación de la reproducibilidad en una versión del artefacto](reproducibility.md).

## Exportar un paquete de investigación {/* #export-the-session */}

Antes de exportar la sesión o subir un caso a Team, revisa los archivos y la investigación web. Pueden incluirse consultas, enlaces, extractos de proveedores y textos de páginas recuperadas. Detén el envío si hay contenido confidencial.

1. Terminar o dejar de trabajar en la sesión. Abra su menú y elija **Export → Export Session package**.
2. Revise el alcance de la exportación y cualquier contenido omitido o límites de tamaño.
3. Confirme la exportación y guarde el archivo `.science` a la carpeta deseada.
4. Siga el progreso hasta que se complete, luego utilice **Show in folder** para localizar el archivo.

| Opción de exportación | Cómo elegir |
| --- | --- |
| Exportación esencial | Mantener los metadatos de registro y literatura esenciales; omitir la literatura opcional PDFs. |
| Exportación completa | Incluya la literatura disponible PDFs y el contenido adicional mostrado en la vista previa. |
| Personalizar contenido | Seleccione PDFs de literatura individual, archivos opcionales y versiones; Quedan incluidas las pruebas necesarias. |

Los metadatos de literatura siempre están incluidos. Si una literatura PDF es necesaria evidencia, **Essential export** no está disponible; use **Full export** o **Customize contents** y retenga el archivo requerido. El exportador no recupera textos completos perdidos. Verifique los PDFs y el tamaño de la lista antes de confirmar; **Full export** no elimina cada tamaño o límite de contenido.

<p className="example-label"><strong>Ejemplo práctico</strong> Entregar una muestra de sesión QC</p>

Este ejemplo en Open-Science v0.31.1 exporta una sesión que resume el [GSE60450 muestra tabla QC](../reference/example-data.md), lo importa en otro proyecto en el mismo Mac, y continúa desde un Fork usando **Codex subscription**. Iniciar con la sesión completa que contiene `gse60450-qc-summary.csv`; la tabla de entrada por sí sola no es el paquete de investigación.

Elija **Essential export**, compruebe el contenido y el tamaño estimado, luego **Export**. La vista previa estimada de esta sesión **805.6 KiB**. Espere a **Package operation completed** antes de importar el archivo guardado; el tamaño de su sesión difiere.

![Opciones de exportación y tamaño estimado del período de sesiones](/img/open-science/v0311/package-export.webp)

### Añadir archivos complementarios {/* #package-files */}

1. En el cuadro de exportación abre **Attachments → Files**. Elige **Upload files** o **Upload folder** en el menú. Separa entradas y resultados con **New category** y **Move to category**. Comprueba qué archivos se omitieron.
2. En **introduction.md**, explica el orden de lectura en Markdown. Escribe **@** para enlazar un archivo y comprueba **Preview**. Espera a que se guarden los adjuntos antes de elegir el destino.
3. Tras importar, filtra los archivos del proyecto por **Science package attachments**. Abre la vista previa de solo lectura o copia el archivo en un chat. Los adjuntos se conservan al crear una bifurcación o volver a exportar.

<p className="example-label"><strong>Ejemplo práctico</strong> Compartir el orden de lectura de PRISMA</p>

Para los [dos artículos de PubMed](library.md#pubmed-search), añade **reading-order.md** a **Reading notes**. Junto con **introduction.md** aparecen dos archivos.

<Screenshot src="/img/open-science/v143/package.webp" alt="Introducción y archivo de Reading notes al exportar" width={1440} height={1000} windowBounds={[220, 100, 1000, 295]} href="/docs/img/open-science/v143/package.webp" linkLabel="Introducción y archivo de Reading notes al exportar" />

<Screenshot src="/img/open-science/v143/readonly.webp" alt="Adjuntos importados y vista previa de introduction.md" width={1440} height={1000} windowBounds={[267, 49, 1168, 295]} href="/docs/img/open-science/v143/readonly.webp" linkLabel="Adjuntos importados y vista previa de introduction.md" />

### Añadir una introducción HTML {/* #html-introduction */}

Para HTML usa v1.4.5 o una versión compatible. Puedes cargar un HTML local e insertar enlaces o imágenes de adjuntos con **@**.

<p className="example-label"><strong>Ejemplo práctico</strong> Guiar la lectura de la lista PRISMA</p>

1. Descarga <ExampleDownload path="/examples/prisma/core-reading-list.md">core-reading-list.md</ExampleDownload>. En una sesión terminada, abre la exportación del paquete y añade el archivo con **Attachments → Files → Upload files**.
2. Elige **html** junto al nombre de la introducción. Pega el código, escribe **@** en otra línea y selecciona **core-reading-list.md**.

   ```html
   <h1>PRISMA handoff</h1>
   <p>Read the 2020 statement first. Compare its checklist with the 2009 version.</p>
   ```

   <Screenshot src="/img/open-science/v145/menu.webp" alt="Insertar enlace en HTML con @" width={1440} height={1000} windowBounds={[221, 100, 998, 338]} href="/docs/img/open-science/v145/menu.webp" linkLabel="Insertar enlace en HTML con @" />

3. Comprueba el enlace en **Preview**. Cuando se guarde, pulsa **Choose save location…**. Solo se exporta el formato elegido. El HTML (UTF-8, máximo 8 MiB) se abre en un entorno aislado. Actualiza las versiones incompatibles.
4. En la sesión importada, sigue el enlace de la introducción. La lista se abre en el centro y **Session package guide** la resalta a la derecha. Los archivos abiertos se activan en su panel. Comprueba el estado de los recursos antes de instalar.

   <Screenshot src="/img/open-science/v145/guide.webp" alt="Introducción importada junto a la guía" width={1440} height={1000} windowBounds={[245, 8, 1189, 309]} href="/docs/img/open-science/v145/guide.webp" linkLabel="Introducción importada junto a la guía" />

   <Screenshot src="/img/open-science/v145/reading.webp" alt="Lista PRISMA en el panel central" width={1440} height={1000} windowBounds={[245, 8, 1189, 458]} href="/docs/img/open-science/v145/reading.webp" linkLabel="Lista PRISMA en el panel central" />

Arrastra categorías para ordenarlas o anidarlas hasta cuatro niveles. **Flatten all files** elimina la jerarquía. Revisa los enlaces tras mover archivos. El texto de **?** incluye rutas de adjuntos. Revísalo antes de enviarlo.

**Fork** conserva búsquedas web, fuentes, extractos y texto recuperado. El agente recibe los nombres de los adjuntos en cada turno.

### Compartir una carpeta de habilidad, conector o especialista {/* #resource-folders */}

<p className="example-label"><strong>Ejemplo práctico</strong> Compartir una lista de lectura con su habilidad</p>

Descomprime <ExampleDownload path="/examples/research-workflows/reading-check.zip">reading-check.zip</ExampleDownload> en la carpeta **reading-check** sin cambiar la subcarpeta **templates**.

1. En la exportación abre **Attachments → Skills**. Pulsa la flecha junto a **Upload local file** y elige **Upload folder**. Para especialistas usa **Specialists**.

   <Screenshot src="/img/open-science/v144/folder.webp" alt="Upload folder en Skills" width={1440} height={1000} windowBounds={[795, 210, 380, 155]} href="/docs/img/open-science/v144/folder.webp" linkLabel="Upload folder en Skills" />

2. Elige la carpeta **reading-check** con **SKILL.md** y **templates/checklist.md**. Espera a ver **Folder packaged as reading-check.zip.** y termina la exportación con la casilla marcada.

   <Screenshot src="/img/open-science/v144/attached.webp" alt="Carpeta seleccionada empaquetada como reading-check.zip" width={1440} height={1000} windowBounds={[795, 210, 380, 211]} href="/docs/img/open-science/v144/attached.webp" linkLabel="Carpeta seleccionada empaquetada como reading-check.zip" />

3. Tras [importar la conversación](#import-and-inspect-a-package), abre **Session package guide → Skills → reading-check**. Despliega **templates** y contrasta la lista con **SKILL.md**. Abrir el ZIP solo muestra una vista previa.

   <Screenshot src="/img/open-science/v144/archive.webp" alt="SKILL.md y lista en templates tras la importación" width={1440} height={1000} windowBounds={[258, 44, 1177, 252]} href="/docs/img/open-science/v144/archive.webp" linkLabel="SKILL.md y lista en templates tras la importación" />

En la vista previa de escritorio compara el contenido en **Import details**. Si ves **Not imported**, comprueba el origen antes de **Import**. Con **Different version installed**, revisa los cambios locales. **This Skill has been imported** indica que ya está instalada.

En **Connectors** elige una carpeta con una sola plantilla JSON en la raíz. Revisa la definición del servidor antes de instalarla con **Trust and import**. La exportación sustituye las credenciales por marcadores. Vuelve a introducirlas tras importar.

## Importar en un proyecto {/* #import-and-inspect-a-package */}

En **New conversation** elige **Import previous research** o arrastra o pega un solo archivo `.science`. Si no hay destino asignado, elige un proyecto existente o **New project** en **Destination project**. Revisa el resumen y confirma con **Import**. Puedes cerrar el panel de progreso y volver a abrirlo sin interrumpir la importación.

![Importar investigación previa en la página de conversación vacía](/img/open-science/v0341/package-entry.webp)

1. Abra el menú de destino y seleccione **Import Session package…**, o suelte un archivo `.science` en ese proyecto. Abrir un archivo asociado le pide directamente que elija el proyecto de destino.
2. Revise la vista previa del paquete, el destino y el contenido incluido o omitido, a continuación, confirme la importación.
3. Espera a completar y elegir **Open imported Session**.
4. Inspeccione las ramas de conversación y abra los archivos necesarios para la entrega. Comprueba que puedes encontrar las entradas y los resultados relevantes para tu próxima tarea.

Por este ejemplo, seleccione el proyecto de destino **Public Genomics Examples**. La lista de vista previa de importación **Sucursal 1, mensajes 3 y archivos 13**. También dice que se excluyen las credenciales de la cuenta, las subvenciones de permiso y las identidades de continuación del proveedor. Compruebe estos detalles antes de seleccionar **Import**.

![Previsualización del paquete QC antes de importar en el proyecto de destino](/img/open-science/v0311/package-import-preview.webp)

Abra la sesión importada y su resumen CSV. El aviso **Imported research history** confirma que esta copia es sólo de lectura y no puede ejecutar código o continuar una conversación directamente.

![Registro QC importado con su resumen heredado y Fork para continuar botón](/img/open-science/v0311/package-import-readonly.webp)

## Discuta un paso importado sin cambiar el registro {/* #linked-discussions */}

Uso **Ask about this research** o una repetición **Ask about this step** iniciar una discusión relacionada con el padre importado. Inspeccione la evidencia adjunta y envíe su pregunta con un modelo disponible. La discusión infantil conserva la identidad del padre mientras que el registro importado permanece solo leído.

La barra lateral coloca las sesiones importadas bajo **Imported research** y muestra sus discusiones relacionadas. Archivar al padre conserva la relación. Eliminar a los padres deja sus discusiones infantiles como conversaciones ordinarias; no depender de ellos como sustituto de un paquete completo de fuente retenida.

Para un nuevo análisis, elija el prominente **Fork to continue** acción. **View replay**, **Ask about this research** y **Ver archivos** quedan disponibles para inspeccionar el registro recibido. Una discusión vinculada no es un tenedor y no reedita su Notebook.

## Use el registro de investigación recibido {/* #use-the-received-research-record */}

1. Seleccione **Fork to continue** en la sesión importada, o **Fork** en su menú de sesión. Espera a **Fork completed** y abre la nueva sesión. El código no funciona automáticamente.
2. Inspeccione el resumen heredado, elija un modelo disponible y confirme que el tiempo de ejecución Python está listo. Este ejemplo usó **Codex subscription / gpt-5.6-sol**. Las credenciales y permisos importados no proporcionan autorización en la instalación receptora.
3. Envíe el siguiente aviso. Si aparece una aprobación Python, inspeccione el cálculo solicitado y apruebe que continúe.

```text
Use Python in Session Notebook with the standard library only.
Read the inherited gse60450-qc-summary.csv. Do not modify inherited files.
Compute total_raw_counts_sum divided by sample_count using decimal.Decimal
with precision 28. Save research-package-continuation.csv with metric,value
rows in this order: sample_count, total_raw_counts_sum,
mean_raw_counts_per_sample. Save research-package-continuation.md with the
input filename, calculation and result. Do not use the network or delegate.
Keep everything in English and return links to both new files.
```

4. Abre ambos nuevos archivos. Esta ejecución devolvió muestras **12**, un total de cuenta cruda de **269027617**, y una media de **22418968.08333333333333333333**. La media resume la tabla QC suministrada; no es una expresión normalizada o un resultado de la expresión diferencial.

![Fork completado y los nuevos archivos de cálculo creados con Codex](/img/open-science/v0311/package-continued.webp)

<ExampleDownload path="/examples/v0311/gse60450-qc-summary.csv">Resumen heredado</ExampleDownload> · <ExampleDownload path="/examples/v0311/research-package-continuation.csv">Nuevo cálculo</ExampleDownload> · <ExampleDownload path="/examples/v0311/research-package-continuation.md">Notas de cálculo</ExampleDownload>

Los dos archivos nuevos se guardan en el Fork; los archivos de resumen de la sesión original y de la sesión importada permanecen sin cambios. Consulta [Crear un Fork de una sesión existente](sessions.md#fork-session). El uso importado queda excluido de los totales de actividad local.

Un registro de verificación recibido describe los cheques suministrados por el remitente. Esto no significa que este equipo haya vuelto a ejecutar las comprobaciones. Lea la versión del archivo, los criterios de comparación y el resultado; ver [Reproducibilidad](reproducibility.md) para cómo funcionan esos cheques.

## Ajuste la velocidad de transferencia y siga el progreso de los antecedentes {/* #transfer-settings */}

Antes de exportar, elija **Customize contents → Transfer settings**. Durante una exportación o importación, expanda **Detalles de la transferencia**. Establecer **Límite de actividad del disco** a **Auto** para el ajuste automático o elegir un límite fijo. Los límites inferiores reducen la actividad del disco y tardan más. Las lecturas y escritos comparten este límite; no es una velocidad de carga de Internet.

Elija **Run in background** para continuar la operación con el diálogo oculto. Reabrir detalles de la entrada de progreso de fondo en la ventana para inspeccionar el archivo actual, progreso y actividad de disco. Esperar la terminación antes de comprobar el archivo exportado o abrir la sesión importada.

![Limite de actividad de disco en la configuración de transferencia de paquetes de investigación](/img/open-science/v0333/package-transfer.webp)

## Cuando la exportación marca contenido sensible {/* #sensitive-export */}

Si la exportación se detiene en el control de contenido sensible, amplíe **Evidencia de contenido sensible** e inspeccione los archivos marcados. Eliminar las credenciales o el material privado de la fuente, y luego comenzar una nueva exportación cuando no deben ser compartidos.

Si el material marcado es parte intencionalmente de una entrega autorizada, la exportación fallida ofrece **Comprendo el riesgo y quiero exportar de todos modos**, seguido por **Exportar de todos modos**. Esto incluye el contenido marcado **sin la redacción**; no es un filtro de privacidad. El reconocimiento pertenece a ese intento de exportación y debe ser seleccionado de nuevo después de un fracaso. Revise el paquete resultante antes de compartirlo. Para resolver problemas en su lugar, use [Exportar diagnósticos](troubleshooting.md#session-diagnostics).

## Cancelar o reiniciar una transferencia {/* #cancel-or-retry-a-transfer */}

**Run in background** esconde la ventana de progreso mientras la transferencia continúa. Use **Cancel** para detenerse; ocultar la ventana no cancela la operación.

Si la limpieza es incompleta, use **Retry cleanup** antes de intentarlo de nuevo. Después de un fallo, **Try again** vuelve a registrar el mismo archivo y destino. Elige otro paquete por separado si esa es tu intención. Compruebe la operación existente antes de comenzar una segunda importación, a continuación, inspeccione la sesión importada y los archivos cuando se complete.

## Replay a received research record {/* #replay-import */}

Después de que la importación termine, elija **View replay** para inspeccionar los pasos registrados o **Discuss** para preguntar sobre ellos en una conversación ridícula. La fuente importada sigue siendo de sólo lectura. Una referencia de discusión no recrea su tiempo de ejecución original; use **Fork to continue** para una copia de trabajo. Ver [Repetición de sesión](session-replay.md).

## Importar en un nuevo proyecto {/* #new-project-import-recovery */}

Si una versión anterior falla al adoptar un paquete en el catálogo de un nuevo proyecto, actualice a v0.37.0 o posterior, inspeccione si el destino ya existe, y utilice la acción de recuperación del diálogo de importación antes de iniciar otra importación. Compruebe la sesión y los archivos resultantes. La solución no hace que las sesiones importadas sean útiles: use **Fork** para continuar el análisis.

## Importar un paquete de un sitio web {/* #browser-import */}

Utilice una aplicación de escritorio instalada en la **mismo ordenador** como el navegador. El sitio web debe ofrecer la transferencia de paquetes Open-Science; un enlace de descarga ordinario por sí solo no lo proporciona.

1. En una página de paquete de confianza, seleccione su acción de importación/abierto de Open-Science. Permite que el navegador abra la aplicación de escritorio. Si se le pide acceso a redes locales, concédelo sólo al sitio que desea utilizar.
2. Mantenga la página abierta mientras la aplicación muestra **Receiving package…** y **Validating package…**. Un mensaje de recibo del sitio web sólo confirma la entrega a la aplicación.
3. En la aplicación, revise el paquete, seleccione el proyecto de destino y confirme la importación. Esperar la terminación, luego abrir la sesión importada.
4. Inspeccione sus archivos y pruebas. El registro de investigación sigue siendo sólo leído; uso **Fork to continue** para nuevas investigaciones. Editar su título no hace que la investigación importada sea obligatoria.

Si el handoff no está disponible o bloqueado, descargar el `.science` archivar y utilizar el control de importación existente. También puede dejarla en casa del proyecto. Una carpeta normal caer en el Compositor no importa un paquete. Si una importación reporta un fracaso parcial, compruebe el destino para una sesión existente antes de reintentar; no cree otro proyecto sólo para repetir la misma transferencia.

Para los autores del sitio web, [guía SDK navegador-import](https://github.com/aipoch/open-science/blob/v1.0.2/packages/open-science/BROWSER_IMPORT.md) requiere HTTPS (o un origen de desarrollo de loopback), un manual de escritorio del mismo ordenador y un paquete no vacío no superior a 2 GiB. La recepción local nunca reemplaza la confirmación final de importación del usuario.

## Utilice paquetes de la aplicación CLI o web local {/* #local-package-transfer */}

De v1.0.5, el autentificado **local Web** utiliza los controles del navegador para subir y descargar los `.science` paquetes. Las sesiones web remotas no obtienen esta capacidad. El [sitio web a escritorio](#browser-import) sigue siendo un flujo separado.

### Importar, descargar y crear una copia en la web local {/* #web-package-transfer */}

1. Abra el espacio de trabajo local y espere a que la sesión de origen esté inactiva. En su menú, seleccione **Export → Export Session package**, elija el contenido y pulse **Choose save location…** para preparar el paquete.
2. Espera a que el paquete termine de prepararse. Seleccione **Download** junto al nombre de archivo del paquete completo, a continuación, guardarlo a través del navegador. Un paquete de backend preparado todavía no es una descarga del navegador guardado; comprobar el descargado `.science` archivo antes de compartirlo.
3. En una conversación nueva, elige **Import previous research** y el archivo `.science`. Revisa el destino y los avisos. Tras **Session imported**, comprueba el proyecto y pulsa **Open imported Session**.
4. En la web local, revisa el registro y pulsa **Fork to continue**. Tras **Fork completed**, comprueba el nuevo número de sesión y el modelo antes de continuar. Se mantiene el propietario y el original sigue siendo de solo lectura. También puedes usar la [CLI](#cli-package-transfer) local.

![Paquete preparado con el botón Download del navegador](/img/open-science/v105/package-download.webp)

Si la carga, descarga o importación falla, inspeccione el resultado mostrado y el destino antes de reintentar. No trate un archivo recibido o una carga exitosa como una importación completa.

<p className="example-label"><strong>Ejemplo práctico</strong> Verificar los datos en la copia</p>

En el [ejemplo de corrección](composer.md#send-now), el mensaje inicial termina en 12 y la respuesta usa 30. En la copia, compara las series 2, 4, 6, 8, 12 y 2, 4, 6, 8, 30 en una tabla para explicar la media de 10.

<Screenshot src="/img/open-science/v142/imported.webp" alt="Fork to continue bajo el registro importado" width={1440} height={1000} windowBounds={[270, 876, 579, 114]} href="/docs/img/open-science/v142/imported.webp" linkLabel="Fork to continue bajo el registro importado" />

<Screenshot src="/img/open-science/v142/fork-checked.webp" alt="Comparación de las medias 6,4 y 10 en la copia" width={1440} height={1000} windowBounds={[406, 131, 862, 291]} href="/docs/img/open-science/v142/fork-checked.webp" linkLabel="Comparación de las medias 6,4 y 10 en la copia" />

### Use el CLI {/* #cli-package-transfer */}

Inicie el perfil local correcto. Las herramientas reciben una ruta de origen absoluta; el navegador remoto no obtiene acceso de importación al sistema de archivos.

1. Llame a **check_session_import** con `sourcePath` y, si procede, `expectedProfile`. Revise `automaticImportReady` y el perfil devuelto. Comprueba capacidades, servicio y acceso al archivo, **no el contenido del paquete**.
2. Tras autorizar la importación y su destino, use **import_session** o el comando siguiente. La importación automática exige `automatic.profile` coincidente con la comprobación. Conserve los identificadores devueltos.
3. Inspeccione el historial importado de **solo lectura** con **get_session**, **list_artifacts** o la aplicación. Compruebe archivos y omisiones.
4. Cree un Fork únicamente después de autorizar la continuación. Use los nuevos identificadores dentro de `session`; los identificadores de origen y `forkOrigin` pueden señalar el historial original.

```bash
open-science session import /absolute/path/received.science --new-project "Restored session" --non-interactive --json
open-science session fork IMPORTED_SESSION_ID --project PROJECT_ID --json
```

Si vence el plazo sin confirmar el resultado, consulte **get_package_operation** con el `operationId` o los datos de correlación originales e inspeccione el destino antes de repetir. Perder la respuesta no significa que no se haya guardado.

El contenido del paquete no autoriza instalaciones, inicios de sesión, ejecución de código, Fork, exportaciones ni cargas. No transfiere proveedores, modelos, claves API ni sesiones OAuth. Configure su propia conexión para continuar.

Para exportar una sesión inactiva, indique el destino `.science`:

```bash
open-science session export SESSION_ID --project PROJECT_ID --output ./session.science --json
```

El plazo predeterminado es una hora; **--timeout-ms** permite ampliarlo. Compruebe la ruta y el archivo guardado.

Consulte los parámetros en el [contrato CLI de v1.4.5](https://github.com/aipoch/open-science/blob/v1.4.5/packages/open-science/CLI.md).

## Encontrar un caso de investigación en Compartir mercado {/* #use-case-gallery */}

1. Abierto **Centro de recursos** desde Home o el espacio de trabajo de conversación, luego abre su biblioteca de casos de investigación. El hogar también proporciona **Use Case Gallery → Browse all examples**. Versiones más antiguas llamadas el navegador de caso **Compartir el mercado**.
2. Elige una categoría e introduce una palabra clave en el campo de búsqueda. Limpiar la palabra clave o volver a todas las categorías cuando la lista de resultados es demasiado estrecha.
3. Abrir un caso para leer su descripción e inspeccionar la acción de paquete disponible. Revise su tema, los insumos y los productos previstos antes de descargarlo o importarlo.
4. Utilice la acción del paquete que se ofrece en los detalles del caso. Seguir los progresos en la preparación, descarga y verificación; utilizar **Cancel** para detener una transferencia no deseada. Los bytes descargados aún no son un proyecto importado.
5. Revisa el destino de importación y confirma. Abrir el registro de investigación resultante, inspeccionar sus archivos y utilizar **Fork to continue** en la aplicación de escritorio cuando desea ejecutar su propio análisis.

![Keyword search and category filters in the research-case marketplace](/img/open-science/v107/marketplace-search.webp)

**Back to Project** o **Back to Home** regresa a su espacio de trabajo. Volver al mercado conserva su estado de navegación, incluyendo filtros y posición de desplazamiento. Los casos de investigación son diferentes de los [Mercado de habilidades](../skills/marketplace.md): a `.science` paquete lleva una sesión de investigación registrada; una Habilidad proporciona instrucciones reutilizables.

Si un paquete está esperando un destino, **Continue** reabre el diálogo de importación. Revise cualquier transferencia existente antes de comenzar otra. Descargar verificación comprueba la transferencia, no las conclusiones científicas del caso, y no proporciona sus credenciales modelo.

## Exportar una larga historia con repetidas computaciones {/* #compact-evidence */}

Notebook y Compute ejecuta reutilizar el contenido de evidencia idéntico en el paquete de investigación al tiempo que conserva los digestes verificados y ejecuta referencias. Esto reduce los bytes repetidos cuando un largo período de sesiones utiliza los mismos archivos muchas veces; la primera exportación también puede preparar pruebas de registros antiguos.

Exportar a través del flujo normal del paquete de sesión y esperar a la terminación. Importar el resultado en un proyecto separado e inspeccionar las carreras y archivos retenidos. Un archivo más pequeño no prueba que cada archivo requerido está presente, y la importación exitosa no es una repetición computacional. Uso [cheques de reproducción](reproducibility.md) cuando necesites probar la ejecución de nuevo.


## Comprobar una importación interrumpida {/* #import-recovery */}

Si se cancela una importación, no la trate como completada. Si un tiempo deja sin confirmar el resultado, busque el proyecto de destino y la sesión importada antes de comenzar otra importación. Abrir cualquier sesión resultante e inspeccionar sus archivos. Para un paquete perdido o inválido, seleccione el archivo `.science` intacto y mantenga el identificador de error o correlación mostrado al solicitar ayuda. No importa en repetidas ocasiones el mismo paquete sin comprobar si un intento anterior ya creó la sesión.

## Compartir e importar casos de Team {/* #organization-cases */}

[Inicia sesión en Team](providers.md#lab-account). Comprueba tu organización. En la página de inicio **Casos de uso**, elija **Team**. Búsqueda por nombre de caso o su código de participación de ocho caracteres. Abra el caso, inspeccione a su autor, resumen de paquetes, incluye archivos y omisiones, luego elija **Importar** y revise el proyecto de destino. Esperar a que la importación termine antes de abrir el registro recibido; use **Fork to continue** para un nuevo análisis.

Para compartir su propia sesión, abra su diálogo de exportación de paquetes de investigación y revise el contenido seleccionado. Elija **Export and upload**, entre **Case name** y **Description**, luego **Confirm and upload**. Esto envía el paquete seleccionado directamente al servidor Team configurado para su organización. Espera a **Session package uploaded** antes de copiar su **Share code**. Revise el paquete para el material que no debe compartir antes de confirmar; Firmar solo no sube una sesión.

## Recuperar una descarga casera {/* #case-download-recovery */}

Lea el fallo específico antes de reintentar **Use Cases → Import**. Un paquete que falta de manifiesto o no está disponible necesita un paquete de fuente válido; descargas repetidas no crean una. Para un tiempo de salida, error de red o servidor, revise la conexión y vuelva a entrar más tarde. Una falla de verificación requiere un paquete oficial nuevo. Para errores de disco-full o almacenamiento, consulte el espacio libre y el acceso al destino mostrado.

Después de una importación interrumpida, inspeccione la lista de proyectos antes de importar de nuevo. Abra la sesión recibida y sus archivos después de su terminación. Para un fracaso de exportación, espere a que Notebook lea u otro trabajo llamado para establecerse, y luego vuelva a entrar en la exportación; un archivo parcial no es un paquete de investigación completado.

Desde v1.3.5, los archivos temporales de los paquetes se ubican bajo la raíz de datos configurada. Antes de transferir un paquete grande, compruebe el espacio en ese volumen y en el destino; el espacio libre del disco del sistema puede no ser suficiente.

Si bien se está importando otro caso, el botón lee **Importing another case** y la importación original mantiene su indicador de progreso. Volver a esa importación e inspeccionar su resultado antes de comenzar otro.
