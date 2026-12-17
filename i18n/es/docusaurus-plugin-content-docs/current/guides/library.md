---
title: "Biblioteca de literatura y citas"
last_update:
  date: '2026-12-17'
---

import Screenshot from '@site/src/components/Screenshot';
import ExampleDownload from '@site/src/components/ExampleDownload';

import ToolOperationGroup from '@site/src/components/ToolOperationGroup';

# Biblioteca de literatura y citas {/* #literature-library-and-citations */}

Para buscar por tu cuenta, abre **Add → Search databases and import** en la biblioteca completa y sigue el [ejemplo de PubMed](#pubmed-search). Para pedir sugerencias al agente, describe el tema y los criterios en una conversación y revisa **Library → Inbox**, como en el [club de lectura](../workflows/journal-club.md). **Search references** filtra los registros existentes.

La Biblioteca es una bibliografía local compartida. Los proyectos y las colecciones se vinculan con sus registros; añadir el mismo papel a otra colección no requiere otra copia. Esta guía utiliza los tres documentos PRISMA reales de la [Core-reading workflow](../workflows/core-reading-list.md). Ese flujo de trabajo posee la meta de investigación y la lista de verificación de aceptación; esta página explica los controles de la Biblioteca y graba el ciclo de vida.

Para reutilizar una figura o tabla de un PDF adjunto, siga [Extracción PDF](previews.md#pdf-extraction). La importación de metadatos y la recuperación automática de texto completo no extraen figuras ni tablas.

## Elija la vista correcta {/* #choose-the-correct-view */}

La apertura **Library** de Home entra en la bibliografía completa. En un espacio de trabajo del proyecto, el **Library** de la barra lateral abre una vista previa compacta a la derecha.

1. Elija **Bandeja de entrada**, **Proyecto actual**, **All references**, o un **Colección**, luego utilice **Search references** para encontrar los registros existentes.
2. Seleccione **Resumen** para leer un resumen y **Show more** para ampliarlo. **No PDF conectado** significa que el registro no tiene PDF; un resumen no es texto completo.
3. Para colecciones inteligentes, importaciones y gestión de registros, elija **Abrir en Literatura**, o **Ver en Literatura** en un registro.

![Leyendo un resumen del proyecto actual junto a la conversación de investigación literaria](/img/open-science/v0333/library-preview.webp)

En la biblioteca completa, **Volver al proyecto / Volver a casa** vuelve al contexto anterior. Su **Settings** abre estilos de citación.

| Ver | Contains | Úsalo para |
| --- | --- | --- |
| Bandeja de entrada | Los candidatos descubiertos por agentes esperando su revisión | Comprobar identidades y fuentes antes de la aceptación |
| Todas las referencias | Registros activos aceptados | Buscar, editar y organizar su bibliografía |
| Duplicados | Grupos de identificación/metadatos sospechosos | Compare antes de fusionarse |
| Papelera | Registros de referencia eliminados | Restaurar o eliminar deliberadamente permanentemente |
| Proyecto | Referencias vinculadas a ese proyecto | Mantener la bibliografía relevante para una pregunta de investigación |
| Colección | Un grupo temático, incluyendo colecciones anidadas | Reutilizar un conjunto de lectura en proyectos |

![Tres documentos aceptados en la colección PRISMA real](/img/open-science/guides-walkthrough/51-library-collection.webp)

### Añádase una referencia a un proyecto de conversación {/* #add-reference-to-chat */}

En el espacio de trabajo **Library** vista previa, seleccione el **Add to chat** de un registro para poner su referencia en el Compositor actual. Utilice **Elija otra conversación** a su lado para buscar otras conversaciones por título o número, o iniciar una nueva conversación. Compruebe el proyecto de destino y la conversación, agregue su pregunta, y luego envíelo usted mismo. **Añadir al chat no envía un mensaje automáticamente.**

Para varios documentos, primero active **Batch actions**, seleccione los registros, compruebe el recuento seleccionado y utilice la acción de lote **Add to chat**. **Clear selection** aclara esa selección; **Done** sale del modo de lote. Este modo opt-in pertenece a la vista previa compacta del espacio de trabajo; la Biblioteca completa mantiene sus propios controles de mesa-selección.

![Una referencia de papel existente agregada al borrador de conversación, listo para una pregunta y manual de envío](/img/open-science/v0340/library-add-to-draft.webp)

**Datos de referencia** abre metadatos y apegos; **Ver en Literatura** abre el registro completo de la Biblioteca. Agregar una referencia no descarga su texto completo. Un registro marcado **No PDF conectado** todavía tiene sólo sus metadatos disponibles, abstracto y otro contenido existente.

### Repasar candidatos junto a la conversación {/* #workspace-inbox */}

1. Abra el espacio de trabajo **Library → Inbox**, o elija **Abrir bandeja de entrada** en la tarjeta de referencia guardada del agente. La conversación sigue abierta al lado de la cola de revisión.
2. Chequee **All projects** y **Examen pendiente**: esta cola contiene candidatos pendientes en todos los proyectos. Utilice **Search references** para reducir los candidatos existentes, e inspeccione cada título, DOI, fuente y destino propuesto antes de aceptarlo.
3. Elija **Accept** para un candidato comprobado, o **Dismiss** para eliminarlo de la cola. **Undo** restablece a un candidato despedido a revisión pendiente; no deshacer una aceptación.
4. Para varios candidatos, gire en **Batch actions**, seleccione explícitamente filas en la página actual, verifique **Seleccionado**, y luego elija **Accept**. La selección se limita a la página actual; cambiar la consulta o la página lo aclara. Utilice **Clear selection** o **Done** antes de elegir un conjunto diferente.
5. Confirmación de los registros aceptados en **Proyecto actual** o **All references**. La aceptación salva los registros bibliográficos; no recupera archivos PDF perdidos. Si necesita la vista de gestión completa o los registros previamente desestimados, elija **Abrir en Literatura**.

<p className="example-label"><strong>Ejemplo práctico</strong> Revisar dos candidatos PRISMA</p>

La conversación a continuación utiliza Codex para buscar las declaraciones PRISMA 2020 y 2009 y guardar sus metadatos en Inbox. Después de comprobar sus DOIs, desestime a un candidato, luego utilice **Undo** para restaurarlo; la cola va de dos candidatos a uno y de vuelta a dos.

![Dos candidatos pendientes al lado de la conversación con Aceptar y desestimar acciones](/img/open-science/v0341/inbox-review.webp)

Activar **Batch actions**, seleccione ambos registros, verifique **Seleccionado: 2**, y luego elija **Accept**.

![Dos candidatos seleccionados explícitamente con seleccionados: 2](/img/open-science/v0341/inbox-batch.webp)

La caja muestra **Inbox is clear**. Cambia a **Proyecto actual** para ver **Referencias 2**, ambos marcados con **No PDF conectado**. El año de publicación real de la declaración PRISMA 2020 es **2021**.

![Ambos registros aceptados en el proyecto, sin PDF adjuntos](/img/open-science/v0341/inbox-accepted.webp)

### Ver datos de revistas {/* #journal-attributes */}

**Library → Journals** importa conjuntos de datos de revistas con una fuente y año y muestra atributos coincidentes en detalles de referencia y tablas. Siga [Conjuntos de datos de revistas y atributos de referencia](journal-datasets.md) para los pasos completos, muestre CSV y capturas de pantalla.

## Compartir referencias con el equipo {/* #team-literature */}

1. En la aplicación de escritorio, [inicia sesión en Team](providers.md#lab-account). Abre **Team → All team literature** en la biblioteca para crear o editar referencias y organizarlas en colecciones anidadas.
2. Selecciona referencias personales y pulsa **Share to team library**. Si coinciden los identificadores, usa **Fill missing fields** para rellenar huecos o **Keep separate** para artículos distintos. Revisa los conflictos antes de **Overwrite with my changes**.

Todo el equipo puede descargar el material. El servidor recibe los metadatos, enlaces depurados y los PDF, anexos y resúmenes de IA seleccionados. Comprueba las notas incrustadas en los originales. El estado de lectura, las valoraciones, las notas privadas y las anotaciones de Open-Science quedan en local.

Elige **Save to personal library** o **Link to project**. Envía los campos completados al registro correspondiente con **Sync local bibliographic details**. Recupera elementos desde **Team trash**. El borrado definitivo afecta a todo el equipo.

[Datos de revistas y estilos de cita del equipo](journal-datasets.md#team-styles)

## Agregar o importar un registro {/* #add-or-import-a-record */}

Seleccione **Add** y elija la fuente. Seleccionar un PDF abre su editor de metadatos; seleccionando varios abre **Import PDFs**.

| Entrada | Entrada | Compruebe antes de guardar |
| --- | --- | --- |
TENIDO Añádase la referencia ¦ Campos bibliográficos o un identificador como DOI o PMID TEN En v1.2.0 se puede omitir un título cuando se suministra un identificador; revise el título generado y complete los metadatos antes de citar TEN
| Importar PDF | Uno o varios PDF locales | - Metadatos extraídos en cada documento; selección multi-file utiliza el flujo de lotes debajo |
| Importar referencias | BibTeX, RIS o NBIB | Entradas válidas/inválidas, destino y coincidencias de identificador |
| Import from Zotero | Biblioteca o colección local de Zotero 10+ | Revisar coincidencias, colecciones y PDF locales; véase [Importar desde Zotero](#zotero-import) |
| Search databases and import | Palabras clave o consulta de PubMed | [Búsqueda en PubMed](#pubmed-search) |

### Buscar en PubMed e importar referencias {/* #pubmed-search */}

<p className="example-label"><strong>Ejemplo práctico</strong> Crear una lista de lectura de PRISMA</p>

1. En **Library**, usa **New collection** junto a **Collections** para crear **PRISMA reading list**. Abre **All references → Add → Search databases and import**. Puedes empezar con palabras clave sin descargar artículos.

   <Screenshot src="/img/open-science/v143/menu.webp" alt="Búsqueda de bases en el menú Add" width={1440} height={1000} windowBounds={[787, 46, 312, 360]} href="/docs/img/open-science/v143/menu.webp" linkLabel="Búsqueda de bases en el menú Add" />

2. Elige **PubMed**, escribe la consulta siguiente y pulsa **Search**. Abre **Abstract** y compara la declaración de [Page et al. (2021)](https://pubmed.ncbi.nlm.nih.gov/33782057/) con la extensión para revisiones vivas de [Akl et al. (2024)](https://pubmed.ncbi.nlm.nih.gov/39562017/). Los resultados cambian, así que revisa la revista y el año.

   `PRISMA 2020 statement[Title] AND BMJ[Journal]`

3. Marca ambas referencias. La selección se conserva al cambiar de página. En **Import to** elige **PRISMA reading list** y pulsa **Import 2 references**. Cuando ambas indiquen **Already in this collection**, cierra la ventana y abre la colección.

<Screenshot src="/img/open-science/v143/abstract.webp" alt="Dos artículos de BMJ seleccionados para la colección PRISMA" width={1440} height={1000} windowBounds={[350, 50, 740, 900]} href="/docs/img/open-science/v143/abstract.webp" linkLabel="Dos artículos de BMJ seleccionados para la colección PRISMA" />

Aquí **Attachment** está vacío en ambas referencias. Busca el texto completo con **Find full-text PDF**. Para artículos ya guardados usa **Add to this collection**. Restaura primero los marcados **In Trash**. Revisa los conflictos de identificadores antes de importar.

<Screenshot src="/img/open-science/v143/collection.webp" alt="Dos referencias guardadas sin adjuntos" width={1440} height={1000} windowBounds={[248, 18, 1183, 342]} href="/docs/img/open-science/v143/collection.webp" linkLabel="Dos referencias guardadas sin adjuntos" />

<ToolOperationGroup>
<summary>Importar los PDF seleccionados de una carpeta</summary>

### Importar los PDF seleccionados de una carpeta {/* #import-a-folders-selected-pdfs */}

1. Seleccione los PDF para el conjunto de lectura. Esperar la extracción de metadatos; un DOI detectado se puede utilizar para completar los campos bibliográficos. Revise el resultado contra el papel.
2. Compruebe el destino mostrado al lado de **Import to**; viene de la vista de la Biblioteca donde comenzó la importación. Bajo **When identifiers match**, elija una política de la tabla de abajo.
3. Utilice cada casilla de verificación o **Select all** para elegir este lote. **Show more** revela archivos adicionales listados.
4. Seleccione **Import selected**. Lea el progreso general y el estado de cada archivo; un archivo fallido no es una importación completa.
5. Para detenerse, seleccione **Stop** y espere a que **Stopping…** se resuelva. Quedan por hacer referencias ya comprometidas; una operación en vuelo puede terminar.
6. Después de parar, seleccione los archivos restantes Listos y utilice **Import selected**. Si el diálogo ofrece **Retry unfinished** después de un fallo, utilícelo para la selección sin terminar. Inspeccione cualquier referencia retenida antes de comenzar una nueva importación, especialmente si su carga PDF fue interrumpida.
7. Utilice **Done** o **Close** cuando el diálogo lo ofrece, luego abra el destino y verifique sus registros y archivos PDF. **Cancel** abandona la preparación antes de la importación.

| Política de identificación-objetivo | Resultado |
| --- | --- |
| Reutilizar la referencia existente | Reutilizar el registro coincidente en lugar de crear otra entrada de bibliografía |
| Conservar como referencia independiente | Mantenga un registro distinto para la comparación posterior y la revisión duplicada |
| Completar los campos vacíos | Rellene los campos perdidos y mantenga los valores existentes/conflictos |

El lote puede mostrar **Pending**, **Reading…**, **Ready**, **Importing…**, **Completed**, **Failed** o **Skipped**. La selección, la preparación de metadatos y la finalización de las importaciones son estados separados. Si la aplicación reporta **PDF upload cancelled. The reference was kept.**, compruebe los archivos adjuntos del registro retenido; cancelar la subida no eliminar la entrada de bibliografía.

![Dos PDFs PRISMA reales listos para importar](/img/open-science/v0.27.0/02-pdf-batch-ready.webp)

Con **Reuse existing reference**, un PDF cuyo título extraído o DOI no coincide todavía puede crear un registro separado. Después de importar, abra cada papel y confirme su título y DOI. Desigualdad correcta antes de [duplicados de fusión](#resolve-duplicates-and-recover-references). **Completed** confirma la importación, no la identificación exacta.

![Resultados completos de lote y per-file](/img/open-science/v0.27.0/03-pdf-batch-completed.webp)


</ToolOperationGroup>

<ToolOperationGroup>
<summary>Pare un lote sin perder el trabajo terminado</summary>

### Pare un lote sin perder el trabajo terminado {/* #stop-a-batch-without-losing-completed-work */}

Una solicitud **Stop** permite que el artículo actual termine. Inspeccione cada fila: los elementos **Completed** se conservan y no pueden ser seleccionados de nuevo; seleccione las filas **Ready** restantes y utilice **Import selected** para continuar. Si los fallos exponen **Retry unfinished**, corrige la causa reportada antes de volver a iniciar y comprobar que los registros completados no fueron duplicados.

![La importación PDF suspendida conserva su fila completa](/img/open-science/local-todo-batch/09-pdf-import-stopped.webp)

**The reference was kept. Retry to finish adding its PDF.** significa que la entrada de bibliografía fue salvada pero su apego es inacabado. Compruebe que el PDF original todavía está disponible en la ubicación seleccionada y se abre normalmente, a continuación, seleccione **Retry unfinished**. Después de reiniciar, vuelva a la colección de destinos y abra el PDF para comprobar su contenido. Si el resultado no puede ser confirmado, inspeccione su biblioteca antes de comenzar otra importación.


</ToolOperationGroup>

<ToolOperationGroup>
<summary>Traiga una bibliografía de otro gestor de referencia</summary>

### Traiga una bibliografía de otro gestor de referencia {/* #bring-a-bibliography-from-another-reference-manager */}

<p className="example-label"><strong>Ejemplo práctico</strong> Importar archivos PRISMA con tres políticas coincidentes</p>

Abra la colección de destinos primero, luego elija **Import references** y un archivo `.bib`, `.ris` o `.nbib`. La vista previa reporta el formato detectado, destino, cuenta nueva/existiendo/desactivado y registros coincidentes. Ampliar **View details** para inspeccionar títulos y autores antes de importar. Las importaciones bibliográficas no descargan PDFs.

| Elección | Resultado comprobado con la declaración PRISMA |
| --- | --- |
| Conservar como referencia independiente | BibTeX creó un registro; Duplicados entonces contenían un grupo que coincidía-DOI |
| Reutilizar la referencia existente | RIS reutiliza un registro, con cero creado, saltado o fallado |
| Completar los campos vacíos | El [PubMed NBIB record](https://pubmed.ncbi.nlm.nih.gov/19621072/) añadido PMID `19621072` and PMCID `PMC2707599`; el título existente y cinco creadores seguían siendo |

Haga clic en **Import selected**, espere a **Import complete**, inspeccionar Creado/Reutilizado/Skipped/Failed, luego seleccione **Done**. Reabrir el registro: un recuento de importación por sí solo no establece metadatos correctos. Filling campos vacíos puede añadir identificadores y un nombre de revista abreviado sin reemplazar el título completo de la revista.

![Importación BibTeX con una política explícita duplicada](/img/open-science/local-todo-batch/02-bibtex-import.webp)

![Importación NBIB llena los campos bibliográficos desaparecidos](/img/open-science/local-todo-batch/05-nbib-fill-fields.webp)


</ToolOperationGroup>

## Añadir referencias de identificadores o enlaces {/* #doi-link-import */}

**View examples** muestra los formatos de enlace DOI, DOI, identificador arXiv, PMID y PMCID. Revisa el estado de cada fila. **Retry** repite solo esa consulta. Filtra los conflictos y las entradas no válidas antes de importar. Identifica la fuente. Si Crossref no encuentra coincidencias, comprueba el DOI. Ante un tiempo de espera agotado o un límite de solicitudes, repite solo esa fila más tarde.


1. **Library → All references → Add → Add from identifiers or links**
2. Introduzca un identificador o enlace por línea. Las entradas soportadas incluyen enlaces DOI, doi.org, IDs arXiv o enlaces abstractos/PDF, PMID, PMCID y enlaces oficiales de artículo PubMed/PMC. Use prefijos explícitos como `PMID: 19621072` para una identificación PubMed. Las URLs comunes de editor no son aceptadas por esta entrada.
3. Seleccione **Find references**. Cada lote permite hasta **100 non-empty lines**, contado antes de la deduplicación. Dividir una lista más larga en lotes más pequeños. La búsqueda normaliza los identificadores y combina entradas equivalentes.
4. Con varias entradas, inspeccionar los resultados y seleccionar **Review references**. Resolver las búsquedas fallidas o dejarlos fuera; no han sido salvados. In **Import references**, inspeccionar registros seleccionados y **When identifiers match**, entonces seleccione **Import selected**.
5. Para una sola entrada, use **Review reference details**, comprobar o editar los metadatos, elegir la política duplicada y seleccionar **Save** en lugar de eso.
6. Leer **Import complete** y su cuenta Creado/Reutilizado/Skipped/Failed, luego reabrir las referencias guardadas. **Reuse existing reference** mantiene los metadatos existentes; utilizar otra política ofrecida sólo después de comparar los registros. Recuperar PDFs por separado con **Find full-text PDF** o **Agregar archivos**.

<p className="example-label"><strong>Ejemplo trabajado</strong> Importar dos declaraciones de PRISMA sin registros duplicados</p>

Pruebe estas tres líneas:

```text
10.1136/bmj.n71
https://doi.org/10.1136/bmj.n71
PMID: 19621072
```

<Screenshot src="/img/open-science/v108/batch-input.webp" alt="Entradas mezcladas DOI y PubMed en el diálogo de importación de lotes" width={1280} height={720} windowBounds={[320, 206, 640, 310]} href="/docs/img/open-science/v108/batch-input.webp" linkLabel="Entradas mezcladas DOI y PubMed en el diálogo de importación de lotes" />

El enlace DOI y DOI identifican el mismo papel, por lo que la búsqueda devuelve dos referencias: la declaración PRISMA 2020 en BMJ y la declaración PRISMA 2009 en PLoS Medicine. Revise sus títulos y identificadores en la revisión.

<Screenshot src="/img/open-science/v108/batch-review.webp" alt="Revisar dos referencias resueltas de PRISMA y elegir cómo manejar los registros existentes" width={1280} height={720} windowBounds={[270, 16, 740, 688]} href="/docs/img/open-science/v108/batch-review.webp" linkLabel="Revisar dos referencias resueltas de PRISMA y elegir cómo manejar los registros existentes" />

En este ejemplo ya existían ambos registros. Elegir **Reuse existing reference** terminado con **0 Created, 2 Reused, 0 Skipped, 0 Failed**, dejando la biblioteca sin copias extras. Una nueva biblioteca creará los registros seleccionados.

<Screenshot src="/img/open-science/v108/batch-complete.webp" alt="La importación completa reutiliza dos referencias existentes" width={1280} height={720} windowBounds={[270, 124, 740, 474]} href="/docs/img/open-science/v108/batch-complete.webp" linkLabel="La importación completa reutiliza dos referencias existentes" />

Un enlace arXiv versionado resuelve los metadatos actuales, que pueden diferir de una revisión PDF anterior. Compare el PDF que adjunta. Para un identificador no resuelto, corrija la entrada y reingrese, o utilice una importación de archivo bibliográfico. La búsqueda de metadatos por sí sola no obtiene el texto completo.

## Generar una visión general del estudio {/* #study-overview */}

1. Configurar una disponible **Main model** dentro **Settings → Model** y comprobar la conexión del proveedor. Abrir una referencia con un resumen o un PDF adjunto legible.
2. En sus detalles, encontrar **Paper overview** y seleccionar **Generate overview**. Mantenga la referencia abierta mientras la generación corre.
3. Lea la etiqueta de origen antes de usar el resultado: **Based on abstract**, **Based on full text** o **Based on selected passages**. Las cinco secciones abarcan **Research question**, **Study population**, **Research methods**, **Main findings** y **Study limitations**. La información ausente de la fuente está marcada **Not reported in the available source**.
4. Comprobar importantes reclamaciones, resultados numéricos y limitaciones contra el papel original. Un resumen basado en abstractos no establece que el documento completo fue leído.
5. Abra la referencia para volver a su visión general guardada. Uso **Regenerate** después de cambiar la fuente o cuando se necesita una nueva visión general. Los resultados utilizan el lenguaje de interfaz actual; cambiar ese idioma o la fuente subyacente puede requerir otra generación.

Si se solicita una fuente, añada un resumen o un PDF legible. En el navegador, una solicitud larga puede mostrar un error antes de que se guarde la síntesis. Espere un poco, cierre y vuelva a abrir la referencia para comprobar el resultado antes de repetir la generación. Si no aparece, revise el modelo principal y la sesión del proveedor. Un PDF guardado pero ilegible no es una fuente de texto completo utilizable.

<p className="example-label"><strong>Ejemplo práctico</strong> Leer el resumen de un artículo sobre un catalizador de átomos individuales</p>

Añada el DOI `10.1038/s41467-018-08136-3` mediante **Add from identifiers or links**. Abra **Non defect-stabilized thermally stable single-atom catalyst**, compruebe **Abstract** y seleccione **Generate overview**. Este ejemplo usa Codex con `gpt-6-astra`, sin ningún PDF adjunto.

<Screenshot src="/img/open-science/v108/study-overview.webp" alt="Síntesis guardada en inglés con cinco campos, fuente basada en el resumen y modelo Codex" width={2082} height={1239} windowBounds={[661, 200, 760, 664]} href="/docs/img/open-science/v108/study-overview.webp" linkLabel="Síntesis guardada en inglés con cinco campos, fuente basada en el resumen y modelo Codex" />

El resultado guardado lleva la etiqueta **Based on abstract**. **Study limitations** muestra **Not reported in the available source** porque el resumen proporcionado no describe limitaciones; eso no significa que el estudio no las tenga. Cierre y vuelva a abrir la referencia para leer la síntesis guardada sin generarla de nuevo.


## Explore una visión general como un mapa mental {/* #overview-mind-map */}

1. Abra **Paper overview** y compruebe **Based on abstract**, **Based on full text** o **Based on selected passages**.
2. Cambie de **Text** a **Mind map** sin otra solicitud al modelo. Las categorías son **Research question**, **Study population**, **Research methods**, **Main findings** y **Study limitations**.
3. Seleccione un tema o categoría. Lea la cita y su ubicación y verifíquelas en el resumen o página PDF original. Una información ausente no es un resultado negativo. En un panel estrecho, la explicación aparece debajo del tema elegido. El nodo enfocado con el teclado se desplaza a la vista.
4. Use el zoom y **Export full overview as SVG**. Reabra el SVG completo y revise texto y fuentes.

Un resumen antiguo puede carecer de temas específicos del artículo. **Regenerate** crea uno nuevo con el modelo seleccionado; cambiar de vista o exportar el guardado no lo regenera.

El mapa usa el mismo artículo de Lang con su PDF adjunto: **Based on selected passages**. El tema seleccionado cita el resumen; revise la fuente de cada tema por separado.

<Screenshot src="/img/open-science/v141/overview-mind-map.webp" alt="Mapa del resumen con tema, cita y fuente" width={1440} height={1000} windowBounds={[340, 80, 760, 840]} href="/docs/img/open-science/v141/overview-mind-map.webp" linkLabel="Mapa del resumen con tema, cita y fuente" />

## Generar varios panoramas juntos {/* #batch-overviews */}

1. En la Biblioteca, seleccione **1 a 5 referencias** con un texto completo abstracto o legible. Configure Main antes de comenzar; la generación de visión general utiliza ese modelo.
2. Seleccione **More actions → Generate overviews** y seguir **Batch overviews**. Inspeccione cada fila, no sólo el recuento terminado.
3. Seleccione **Pause** cuando sea necesario. Permitir solicitudes en el progreso para resolver; el lote guardado conserva el trabajo completado.
4. Volver a **Batch overviews** y elegir **Continue remaining** después de una interrupción, o **Retry failed overviews** después de resolver el problema denunciado. Se mantienen los resultados completados.
5. Abierto **View details** para una fila guardada, comprueba su etiqueta de origen y compara importantes afirmaciones con el original. Una descripción abstracta terminada no es evidencia de lectura de texto completo.

Mantenga la Biblioteca abierta mientras el lote avanza. Cierre su vista se detiene más programación; el trabajo completado permanece disponible cuando regresa. Si un artículo carece de evidencia usable, agregue el resumen o un PDF legible antes de reintentar. Una fuente modificada puede requerir una nueva visión general.

![Reseñas completas de lotes y una visión general de estudio basada en abstractos](/img/open-science/v120/batch-overviews.webp)

## Importar desde Zotero {/* #zotero-import */}

Use **Zotero 10 or later** en el mismo ordenador que el servicio Open-Science. En Zotero, abra **Settings → Advanced** y active **Allow other applications on this computer to communicate with Zotero**. Mantenga a Zotero abierto. Una cuenta de Zotero o clave de API de nube no es necesaria para esta importación local; una ventana de Zotero en un dispositivo de navegador diferente no es la fuente.

### Vista previa y elegir registros {/* #zotero-preview */}

1. Abra **Library → All references → Add → Import from Zotero**.
2. Elija **All references** o una colección. La selección de una colección de padres incluye a sus descendientes. Uso **Search collections** para estrechar la lista.
3. Mantenga **Copy local PDF attachments** seleccionado para copiar archivos ya disponibles en este ordenador. Abre primero los PDFs en Zotero si sólo se almacenan en la nube. Limpiar la opción para una importación de metadatos solo.
4. Seleccione **Preview Zotero library**. Revise títulos, autores, fechas e identificadores. **New reference** y **Reuse existing** identificar la manipulación propuesta; ampliar **Needs review** o **Identifier conflict** filas antes de seleccionarlas.
5. Para un registro coincidente, use **When identifiers match** elegir si reutilizarlo, rellenar campos vacíos o mantener una referencia separada. Reutilizar conserva los metadatos existentes. No fusiones diferentes papeles sólo porque un campo coincide.
6. Compruebe la cuenta seleccionada y elegir **Import N references**. Para las grandes bibliotecas, utilice colecciones para mantener cada importación dentro de 1.000 referencias. Una colección seleccionada vacía se puede importar con **Import collections**.

<p className="example-label"><strong>Ejemplo práctico</strong> Importar dos registros PRISMA y sus PDF locales</p>

La vista previa a continuación contiene un nuevo registro y un registro existente que requiere una comparación de metadatos. Ambos fueron seleccionados después de revisar la coincidencia; el registro existente fue reutilizado.

![Zotero preview with two selected PRISMA references and local PDF attachments](/img/open-science/v106/zotero-preview.webp)

### Compruebe la biblioteca importada {/* #zotero-result */}

Espere a **Import complete**, inspeccionar los recuentos de referencia, PDF y colección, luego seleccionar **Done**. Abra la colección importada y sus archivos adjuntos. Compare el título de cada PDF, DOI y la publicación con el registro: importar copias de la asociación de archivo de Zotero, por lo que una versión de publicación diferente o un PDF asociado incorrectamente todavía necesita su revisión.

![Zotero import complete with two references, two PDFs and one collection](/img/open-science/v106/zotero-complete.webp)

Los metadatos, las etiquetas, el anidamiento de la colección y los enlaces fuente se llevan a cabo. Las notas de Zotero y las anotaciones no son importadas, y las ediciones posteriores no sincronizan de nuevo a Zotero. Para llevar a cabo adiciones posteriores, prevea otra importación y revise los coincidencias con referencias existentes.

Si un PDF no puede ser copiado, las referencias guardadas permanecen. Restaurar el archivo perdido en Zotero y utilizar **Retry PDFs**. Si Zotero cambia después de la vista previa, refresca la vista previa antes de importar. Un error de conexión requiere comprobar la versión de Zotero, el estado de funcionamiento y la comunicación local; las importaciones repetidas no fijarán esa conexión.

## Repaso de la caja de pruebas {/* #review-inbox-evidence */}

<p className="example-label"><strong>Ejemplo práctico</strong> Revisar tres candidatos PRISMA</p>

Abra el título de candidato o **View details**. Inspeccione su proveedor, enlace fuente y DOI/otros identificadores, luego compare año, orden de autor y publicación con el editor. **Accept** lo promueve en la Biblioteca; **Dismiss** lo elimina de la cola de revisión. Compruebe la selección de filas antes de las acciones de lote.

![Tres candidatos PRISMA genuinos en espera de revisión](/img/open-science/prisma-walkthrough/04-inbox-three-papers.webp)

En este ejemplo, los tres candidatos fueron aceptados individualmente, y Inbox quedó claro. Un emparejamiento de proveedor es un registro inicial, no una validación bibliográfica completa. El año de publicación de la declaración 2020 es **2021**. Los dos documentos 2009 tienen distintos DOIs y listas de autores.

## Inspeccionar y corregir metadatos {/* #inspect-and-correct-metadata */}

Desde v0.33.3, la terminación de metadatos Crossref también importa un resumen cuando la fuente suministra uno. Inspeccione **Resumen** contra el registro original después de la terminación. Esto no genera un resumen perdido o recupera texto completo.

Abre una referencia, luego **More actions → Edit metadata**. Revise los valores actuales antes de usar **Complete metadata**, que realiza una búsqueda en lugar de una edición puramente local.

Si el ahorro es rechazado porque el conflicto de identificadores, vuelva a abrir la referencia actual y compare su DOI, PMID, arXiv ID y otros identificadores con la publicación original. No combinar identificadores de diferentes obras o eliminar un identificador simplemente para forzar un ahorro. Corregir el registro previsto, guardar de nuevo y reabrirlo para confirmar el cambio. Si otro cliente lo editó mientras trabajaba, compare con el último estado guardado antes de reintentar.

![Reabierto de la organización-autor](/img/open-science/v0.27.0/04-organization-author.webp)

| Campo/control | Entrada y efecto |
| --- | --- |
| Tipo de referencia | Seleccione el tipo bibliográfico: artículo, revisión, preimpresión, libro, dataset y otros tipos compatibles |
| Título | Necesario; preservar el título publicado |
| Año / Publicación | Año de publicación y revista/container; un año incrustado en el título puede diferir |
| Configuración avanzada | Volumen, Edición, Páginas, Editor, Lugar y Edición |
| Agregar creador / Eliminar creador | Añadir o eliminar una fila creador en el borrador |
| Función del colaborador | Elija Autor, Editor o Traductor para que coincida con la fuente |
| Tipo de nombre → Persona | Entrar Nombre y apellido |
| Tipo de nombre → Organización | Ingrese el nombre completo de la organización; no lo dividir en nombres de personas inventados |
| Añadir identificador | Tipo y valor: DOI, PMID, PMCID, ARXIV, ISBN, ISSN u otros |
| Preferido para DOI / ISSN, etc. | Elija el identificador preferido dentro de ese tipo; la elección no es una bandera global en todo tipo |
| Eliminar identificador | Quitar el borrador de la fila de identificador |
| URL / Resumen | Dirección y resumen bibliográfico |
| Guardar | Editoriales válidas Persist |
| Cancelar / Cerrar | Rechazar el proyecto |

<p className="example-label"><strong>Ejemplo práctico</strong> Preserve The PRISMA Group as an organization author</p>

Para añadir **El Grupo PRISMA**, seleccione **Add creator → Creator role: Author → Name type: Organization**, introduzca el nombre completo y **Save**. Repita el registro y compruebe que la organización sigue a sus cuatro autores personales. Compare la cita generada con el [lista de autores del editor](https://journals.plos.org/plosmedicine/article?id=10.1371/journal.pmed.1000097).

![APA reference preserves the organization author](/img/open-science/v0.27.0/05-organization-citation.webp)

v0.30.2 corrige la persiana de nombre de autor PubMed, incluyendo apellidos, iniciales y sufijos. Al importar o completar los metadatos, inspeccionar los campos creadores y generar cita contra la fuente vinculada. No asuma que instalar la actualización reescriba metadatos ya almacenados en su Biblioteca.

## Colecciones inteligentes {/* #smart-collections */}

Gire **Smart collection** en **New collection** para ver los registros de la Biblioteca contra reglas explícitas. Seleccione **Scope** (todas las referencias, un proyecto o una colección), agregue **Inclusion criteria** requerido y **Exclusion criteria** opcional, luego elija las opciones de evidencia y actualización. A diferencia de una descripción común de la colección, las descripciones de la recopilación inteligente proporcionan contexto para la evaluación del modelo.

Configure **Settings → Model → Classification models → Smart collections** primero; esta característica no tiene un modelo predeterminado. **Included**, **Needs review**, **Excluded** y **Not evaluated** distinguen los registros emparejados, inciertos, rechazados y no valorados. Abra **Evaluation details** y revise la fuente actual antes de elegir **Include** o **Exclude**. Las decisiones manuales sobreviven a las actualizaciones hasta que restablezca la decisión modelo.

**Trial run (up to 20 references)** ahorra resultados. **Live rule preview** evalúa un borrador sin guardarlos. **Update automatically** se aplica a los registros nuevos o modificados en el ámbito seleccionado; es opt-in y puede incurrir en costos de clasificación. No descubre nuevos papeles fuera de la Biblioteca. Siga a [el flujo de trabajo de proyección ilustrado](../workflows/screen-literature.md) de la búsqueda a la exportación revisada.

Durante una carrera, abra **Screening process** para inspeccionar el progreso y utilice **Análisis de pausas / Resumen** para pausar o continuar. Los cambios en las reglas, los documentos o el progreso guardado pueden hacer que una ejecución anterior no sea resumible. **Volver a los resultados** vuelve a la lista de decisiones. Los marcadores de alcance **Project** y **Colección** distinguen los tipos de fuente y el vínculo con la fuente; no son permisos multiusuarios para compartir.

### Termina una carrera de detección que ya no necesitas {/* #abandon-screening */}

Cuando **Abandonar ejecución** se ofrece junto a una evaluación pausada o interrumpida, seleccione y lea la confirmación. Confirmación mantiene los resultados completados, pero evita que se produzcan resumidos; no elimina los papeles ni vacía la colección. Utilice **Análisis de pausas / Resumen** cuando sólo necesita un descanso temporal.

Si las actualizaciones automáticas permanecen activadas, los registros nuevos o cambiados posteriores pueden desencadenar una nueva evaluación. Abandonar una carrera no apaga **Update automatically**. Vea [Modo automático](approval-modes.md#library-auto) para el comportamiento de aprobación de la biblioteca de rutina.

## Organizar los registros aceptados {/* #organize-the-accepted-records */}

Crear una colección ordinaria con **New collection** y **Smart collection** apagado, rellenar **Name** y **Description** opcional, luego **Create collection**. La descripción es el texto organizativo, no el agente Context. Cancelar/Cerrar descarta el borrador. Seleccione registros en todas las referencias y utilice **Add to collection** o **Add to project**. La selección se despeja después de la operación; reelegir si agrega otro destino.

En una vista detallada, las casillas de verificación de proyecto y colección muestran los enlaces. **Manage Tags** añade etiquetas de organización. La calificación de una a cinco estrellas de la mesa es su anotación, no una puntuación automática de calidad de evidencia. **Clear selection** deja los registros sin cambios.

| Control de la mesa | Ámbito |
| --- | --- |
| Buscar referencias | Campos bibliográficos incluyendo título, creadores, publicación, identificadores, abstracto y notas |
| Ordenar referencias | Elija el orden mostrado |
| Filtros | Limitación por el tipo disponible, año, etiqueta y condiciones de texto completo |
| Personalizar | Elija/reorden columnas mostradas |
| Referencias por página | filas 25, 50 o 100 |
| Lista de comprobación de filas / Seleccione todo | Establecer los objetivos para las acciones a granel disponibles |
| Exportar | Exportar registros bibliográficos seleccionados; no empaqueta automáticamente todos los PDF |

El recuento total de la biblioteca es independiente del resultado actual de búsqueda/filtro. Lea la vista mostrada y la selección cuenta antes de una acción por lotes; un resultado filtrado más pequeño no significa que se eliminaron los registros.

Despejado búsqueda y filtros antes de concluir un registro ha desaparecido. Los enlaces de proyecto/colección no crean versiones independientes de metadatos para cada destino.

## Añadir y leer texto completo {/* #add-and-read-full-text */}

**Find full-text PDF** comprueba los proveedores públicos aplicables: Europa PMC/PMC, OpenAlex, Unpaywall y arXiv. Los identificadores disponibles y los contactos configurados/credenciales determinan la aplicabilidad. Inspeccione la fuente, la etiqueta de la versión y la URL antes de **Add attachment**. Si la editorial rechaza la descarga, Open-Science puede buscar el mismo artículo en réplicas oficiales de acceso abierto. Revisa la versión del PDF.

<p className="example-label"><strong>Ejemplo práctico</strong> Adjuntar el editor PDF al registro PRISMA 2020</p>

Si **Add attachment** falla después de que se encuentra una fuente, descargue el PDF disponible públicamente desde el fabricante y use **Add PDF** en el mismo registro. Abra el PDF adjunto y compare su título y DOI con el registro de la editorial. En este ejemplo, **Avance prisma-2020-statement.pdf** muestra el papel PRISMA 2020 que coincide: **806.1 KB y 15 páginas**.

![Publicador exitoso PDF](/img/open-science/prisma-walkthrough/10-publisher-pdf-preview.webp)

Un resultado fuente no es un apego salvado. Un PDF adjunto no es prueba de lectura de agente. **Read with agent** proporciona contexto para una solicitud posterior. Una referencia de Composer `@` puede seleccionar un registro exacto, una biblioteca de proyecto o una colección: una colección otorga margen de recuperación, no la inclusión automática del texto completo de cada papel. Los controles de lectura PDF están en [Avances](previews.md).

Si no se encuentra ninguna copia pública, retenga los metadatos comprobados y utilice un PDF local legítimamente disponible cuando sea apropiado. Las tareas de búsqueda/descarga de antecedentes pueden exponer los controles de pausa después de la corriente, reanudar, revisar y cancelar; cancelación no implica que los artículos anteriores completados sean deshechos.

<ToolOperationGroup>
<summary>Recuperar texto completo en lotes y reanudar más tarde</summary>

### Recuperar texto completo en lotes y reanudar más tarde {/* #retrieve-full-text-in-batches-and-resume-later */}

1. Seleccione los registros previstos en la Biblioteca y abra el **More actions → Find full-text PDF** de la selección.
2. Después de iniciar la búsqueda, elija **Pause** cuando sea necesario. El artículo actual termina antes de que la tarea se detenga.
3. Compruebe **Comprobado** y **Pending**, a continuación, seleccione **Continue search**. Después de cerrar el panel, vuelva a la misma tarea a través de **Background tasks → Open**.
4. Revise cada fuente de candidatos y advertencia antes de seleccionar los elementos y haga clic en **Add selected**.
5. La descarga también admite pausa y **Continue download**. Inspeccione los estados finales **Añadido / Failed / Skipped** y reabrir cualquier accesorio añadido con éxito.
6. Para descartar una tarea no deseada, utilice **Remove task** en **Background tasks**. Después de la eliminación, confirme que la tarea se ha ido y que sus referencias y apegos aún están abiertos. La eliminación de la tarea no los elimina.

![La búsqueda se detuvo después del tema actual, conservando los registros pendientes](/img/open-science/priority-completion/14-literature-batch-paused.webp)

Una búsqueda pausada conserva sus registros comprobados y pendientes. Después de continuar o reabrir la tarea, inspeccione los recuentos finales y el resultado de cada tema. El descubrimiento de Candidato y el apego PDF exitoso son resultados separados.

![Reapertura de la búsqueda completa de cinco discos de las tareas de fondo](/img/open-science/priority-completion/15-literature-batch-resumed.webp)


</ToolOperationGroup>

<ToolOperationGroup>
<summary>Existe una fuente pero el PDF no puede ser añadido</summary>

### Existe una fuente pero el PDF no puede ser añadido {/* #a-source-exists-but-the-pdf-cannot-be-added */}

Para **PDF could not be added**, verifique los requisitos de registro de origen, validez de enlace, límite de tamaño mostrado y configuración proxy/DNS actual. Evite crear referencias duplicadas como mecanismo de reingreso.

Si la descarga del texto completo indica un error de validación de dirección, consulte la [solución de problemas del proxy](troubleshooting.md#full-text-proxy). Desde v1.0.7 se admiten proxies configurados con DNS Fake-IP; no desactive las comprobaciones de dirección. Para añadir una copia obtenida legítimamente, use **Add files** y compruebe el título, DOI y número de páginas.


</ToolOperationGroup>

## Formato y copia de citas {/* #format-and-copy-citations */}

Abre **More actions → Citation**. Seleccione **Citation style**, inspeccione el formulario de referencia y en texto, luego elija **Copy reference**, **Copy in-text citation**, **Copy BibTeX** o **Copy RIS** según sea necesario. Compruebe los nombres, año, puntuación y DOI contra la fuente antes de reutilizar. La representación correspondiente no repara un registro incompleto.

**Manage citation styles…** abre la gestión del estilo. El conjunto incluido incluye APA, MLA, Chicago fecha de autor, Vancouver, IEEE, Nature, AMA y Harvard. **Preview** muestra una muestra de estilo, **Browse styles** abre el catálogo de estilo externo, y **Import CSL** importa un archivo de estilo local. La importación de PLOS CSL y su aplicación se verifican a continuación. Copia y exportación son operaciones separadas; comprueba ambos al mover una bibliografía.

<ToolOperationGroup>
<summary>Compruebe una cita real después de importar un estilo de revista</summary>

### Compruebe una cita real después de importar un estilo de revista {/* #check-a-real-citation-after-importing-a-journal-style */}

<p className="example-label"><strong>Ejemplo práctico</strong> Aplicar el estilo de citación PLOS a un registro PRISMA</p>

En **Library → Settings → Import CSL**, elija el archivo `plos.csl` independiente del [Repositorio de estilos CSL](https://github.com/citation-style-language/styles/blob/master/plos.csl). En este ejemplo, **Imported styles** aumentó de cero a uno y mostró **Public Library of Science**. Regrese al panel PRISMA real de registro **Citation** y seleccione ese estilo bajo **Citation style**. Compruebe la referencia numerada y la cita en texto de `[1]`. La vista previa de la gestión de estilo utiliza un artículo de muestra; inspeccionar su registro real antes de copiar una citación.

![Estilo de PLOS importado aplicado al registro PRISMA real](/img/open-science/v0.27.0/06-imported-csl-citation.webp)


</ToolOperationGroup>

<ToolOperationGroup>
<summary>Copiar una cita o exportar registros reutilizables</summary>

### Copiar una cita o exportar registros reutilizables {/* #copy-a-citation-or-export-reusable-records */}

<p className="example-label"><strong>Ejemplo práctico</strong> Copia y ida y vuelta de los registros de citas PRISMA</p>

Los cuatro botones de copia de Citación escriben diferentes representaciones al portapapeles. Pruebe en su editor previsto e inspeccione el resultado antes de salir del panel.

| Button | Resultado comprobado para PRISMA 2009 |
| --- | --- |
| Copiar referencia | APA refirieron a los cuatro autores personales, The PRISMA Group, year and DOI |
| Copiar cita en el texto | `(Moher et al., 2009)` |
| Copiar BibTeX | An `@article` entrada con el autor de la organización encerrado en |
| Copiar RIS | A `TY  - JOUR` con autor, título, año y DOI campos |

![Controles de copia de citación para el registro PRISMA real](/img/open-science/local-todo-batch/01-citation-copy.webp)

Para un archivo, cierre Citación, seleccione las filas de mesa requeridas y seleccione **Export → BibTeX** o **RIS**. Elija la ubicación en el sistema guardar diálogo y esperar a **Saved**. Estos archivos contienen registros bibliográficos, no un paquete de archivos PDF. Reimportar el archivo guardado en una colección de pruebas con **Reuse existing reference** y comprobar su cuenta de coincidencia. Ambos archivos PRISMA exportados fueron reimportados y reutilizados el DOI existente sin crear otro registro.

BibTeX almacena año y mes aquí, por lo que su viaje de ida y vuelta regresó `2009-7`; RIS retenía `2009-07-21`. Compruebe la precisión de la fecha cuando se fusiona. Los campos de autor de Plain RIS no pueden preservar un tipo de organización independiente en otro administrador; inspeccionar al editor creador importado cuando esa distinción importa.


</ToolOperationGroup>

## Exportar metadatos bibliográficos a CSV {/* #bibliography-csv */}

Use CSV para revisar o compartir una lista de referencia en una hoja de cálculo. Exporta únicamente campos bibliográficos: se excluyen los apegos, las decisiones de selección y las notas personales. Use BibTeX o RIS cuando necesite un archivo de intercambio de citación-administrador.

1. Abierto **Library**, entonces el proyecto o colección previsto. Seleccione las referencias requeridas. La selección de páginas cruzadas puede incluir más que la página visible; comprobar el recuento seleccionado y excluir registros no deseados.
2. Seleccione **More actions → Export → CSV**. Para todo un proyecto o colección, utilice su acción de exportación y elija **CSV**.
3. Guardar el archivo a través del diálogo de escritorio o el flujo de descarga del navegador. Espera a que la exportación termine; un ahorro cancelado no produce un archivo.
4. Abra el CSV como UTF-8 en una hoja de cálculo. Compare el recuento con la selección y marcar títulos, autores e identificadores contra la Biblioteca. Un campo vacío significa metadatos desaparecidos, no una ausencia verificada.

Los 16 nombres de las columnas permanecen en inglés a través de los idiomas de la interfaz:

```text
item_id, title, authors, year, item_type, publication, volume, issue,
pages, doi, pmid, pmcid, arxiv_id, url, abstract, language
```

![Exportación CSV ofrecida junto a BibTeX y RIS en la Biblioteca](/img/open-science/v121/library-csv.webp)

## Resolver duplicados y recuperar referencias {/* #resolve-duplicates-and-recover-references */}

<p className="example-label"><strong>Ejemplo práctico</strong> Combinar y restaurar un registro PRISMA con sus archivos adjuntos</p>

<ToolOperationGroup>
<summary>Mantenga un registro y sus archivos adjuntos</summary>

### Mantenga un registro y sus archivos adjuntos {/* #keep-one-record-and-its-attachments */}

1. Abre **Duplicates → Review duplicates**. La vista escanea registros activos de la Biblioteca, no sólo la colección actual.
2. Bajo **Keep reference**, elija el registro con la identidad verificada. Compare DOI, creadores, conteos de apegos y fecha agregada. **Show all fields** revela campos ocultos por la visión centrada en el conflicto.
3. Para cada campo conflictivo, seleccione su fuente. En la comparación PRISMA BibTeX, elija la fecha completa de publicación `2009-07-21` sobre `2009-7`. Los campos vacíos se pueden rellenar del otro registro.
4. Lea **After merging** y su adjunto, colección y cuenta de proyecto. Sólo entonces seleccione **Merge references**; **Cancel** deja los registros separados.
5. Reabrir el sobreviviente y verificar los metadatos, enlaces y contenidos PDF. El registro de fusión aparece en Trash como **Merged duplicate**.

![Compara las fechas de publicación sobreviviente y conflictiva](/img/open-science/local-todo-batch/03-merge-bibtex.webp)

Un PDF con un nombre de archivo extraído en lugar de su título puede no entrar en un grupo duplicado. Corregir su título y DOI utilizando el registro de la editorial, y luego revisar el grupo de coincidencias. Después de fusionarse, confirme que las asociaciones retenidas PDF abren y colectan/proyectos todavía están presentes.

![El registro fusionado conserva sus PDF y sus vínculos organizativos](/img/open-science/local-todo-batch/06-merged-attachment-links.webp)


</ToolOperationGroup>

<ToolOperationGroup>
<summary>Restaurar una referencia eliminada accidentalmente</summary>

### Restaurar una referencia eliminada accidentalmente {/* #restore-an-accidentally-removed-reference */}

Usa el **More actions → Move to Trash** de la fila. Desaparece de la Biblioteca activa, las vistas de proyecto y colección. En **Trash**, busque por título o identificador, abra su menú de fila y elija **Restore**. Restaurar antes de editar, previsualizar o exportar: estos controles están deshabilitados en Trash. Repita el proyecto original y las colecciones para verificar los enlaces restaurados. En este ejemplo, restaurar el registro PRISMA retenía su PDF y los tres enlaces.

![Restaurar una referencia de su menú de la fila de Trash](/img/open-science/local-todo-batch/07-trash-restore.webp)


</ToolOperationGroup>

<ToolOperationGroup>
<summary>Eliminar permanentemente un duplicado no deseado</summary>

### Eliminar permanentemente un duplicado no deseado {/* #permanently-remove-an-unwanted-duplicate */}

En Trash, elija **More actions → Delete permanently** y lea la confirmación. **Cancel** conserva la fila. La confirmación elimina las referencias y metadatos seleccionados; los archivos adjuntos no compartidos se limpian después. Los productos históricos se conservan y los índices de búsqueda caducan por separado, por lo que esto no es una era segura. Exportar todo lo necesario antes de eliminarlo.

Después de la eliminación, compruebe que el registro seleccionado ha dejado Trash y que la referencia retenida todavía se abre con sus apegos. Eliminando un enlace de colección, moviendo un registro a Trash y eliminando permanentemente tiene diferentes ámbitos.

![Lea el alcance preciso de la eliminación permanente](/img/open-science/local-todo-batch/08-reference-delete-scope.webp)


</ToolOperationGroup>

## Cambios de acoplamiento y ediciones concurrentes {/* #attachment-changes-and-concurrent-edits */}

Antes de eliminar un archivo adjunto, lea su confirmación de eliminación y verifique el archivo/versión que está siendo objeto de ataque. Utilice el historial de versiones disponibles para inspeccionar versiones anteriores de archivos adjuntos. La eliminación de un PDF, moviendo su referencia a la basura y eliminando permanentemente una referencia tienen diferentes ámbitos; Las pruebas de conversación retenidas pueden restringir la limpieza.

Si otro cliente cambia una colección mientras que su editor está abierto, un ahorro de establo puede ser rechazado. Reabrir la última colección, comparar sus valores guardados con su cambio deseado y reingresar contra ese estado. Un error de actualización o limpieza después de guardar no significa automáticamente el ahorro fallado: inspeccionar el registro actual antes de repetir la acción.


Fuentes: [importación por lotes](https://github.com/aipoch/open-science/blob/v0.27.0/src/renderer/src/pages/literature/LiteraturePdfBatchImportDialog.tsx), [metadatos editor](https://github.com/aipoch/open-science/blob/v0.27.0/src/renderer/src/pages/literature/LiteratureMetadataEditor.tsx), [historial de apego/deleción](https://github.com/aipoch/open-science/commit/f4a82d4a), [ediciones concurrentes](https://github.com/aipoch/open-science/commit/dbb9560a).

## Mantenga notas de lectura PDF {/* #keep-pdf-reading-notes */}

Abra el accesorio PDF de referencia y utilice **Notes & Annotations** para anotaciones, preguntas de página y notas de documentos. La misma versión de archivo de biblioteca comparte estas notas en proyectos y sesiones. Busque una nota bajo **Library** en la búsqueda global, y luego elija **Show annotation source** para volver al PDF. Vea [Anotaciones PDF y notas de documentos](pdf-notes.md) para pasos y exportaciones.

## Seleccione una página cargada para una acción por lotes {/* #loaded-page-selection */}

Utilice la casilla de verificación selecta en la biblioteca o la bandeja de entrada para seleccionar los registros ya cargados en esa vista. Compruebe el recuento seleccionado y las filas visibles antes de elegir una acción de lote. Seleccionar esta casilla reemplaza la selección con las filas cargadas; despejar la selección.

Cuando existen registros adicionales de la Biblioteca, una acción **Select all matching references** separada puede extender la selección más allá de la página cargada. Inspeccione sus filtros totales y activos antes de utilizarlo. La casilla de verificación de página por sí sola no hace esto. Utilice **Clear selection** para empezar de nuevo. La selección de registros no acepta candidatos de Inbox o archivos de exportación hasta que elija esa acción.

<p className="example-label"><strong>Ejemplo práctico</strong> Revisar tres referencias PRISMA</p>

1. En **All references**, abre <ExampleDownload path="/examples/prisma/reading.ris">reading.ris</ExampleDownload> con **Add → Import references**. Revisa los tres registros y sus identificadores antes de pulsar **Import selected**. Omite la importación si ya los tienes.
2. Pulsa la primera fila y con Mayús la última fila o casilla. Ctrl o ⌘ alterna una fila. Haz clic derecho, revisa el total y usa **Copy** para títulos, DOI o referencias formateadas, o **Export**. Esc cierra el menú y al pulsarlo de nuevo borra la selección.

   <Screenshot src="/img/open-science/v145/select.webp" alt="Menú contextual de tres referencias" width={1440} height={1000} windowBounds={[254, 8, 1172, 581]} href="/docs/img/open-science/v145/select.webp" linkLabel="Menú contextual de tres referencias" />

3. Haz clic derecho sobre los tres artículos seleccionados y elige **Find full-text PDF**. Compara el total con los registros por revisar, completados, omitidos, pendientes y fallidos. Aquí hay tres candidatos pendientes de revisión. Si una fuente falla, comprueba las demás. Abre cada PDF tras añadirlo. **Retry** solo repite los fallos admisibles y **Search again** inicia otra búsqueda.

   <Screenshot src="/img/open-science/v145/batch.webp" alt="Tres posibles PDF por revisar" width={1440} height={1000} windowBounds={[303, 168, 834, 664]} href="/docs/img/open-science/v145/batch.webp" linkLabel="Tres posibles PDF por revisar" />

## Recuperar un lote de cuello inteligente fallido {/* #smart-collection-retry */}

Cuando una evaluación de recopilación inteligente se detiene en un lote fallido, inspeccione su error y el progreso restante antes de utilizar la reingresación ofrecida. Desde v0.37.0, la reingresación reanuda el lote fallido al tiempo que preserva el trabajo de evaluación completado. Mantenga el alcance y los criterios inalterados para esa reingresación, a continuación, revise Incluido, Repaso de las necesidades y resultados no incluidos. No cree una colección duplicada para recuperar una evaluación interrumpida.

## Explore el gráfico de citas {/* #citation-discovery */}

1. Abre un papel en **Library**. Bajo **Explorar citas**, elija **Referencias** o **Citado por**, luego cambie de **Lista** a **Citation graph**. Revise el título y los identificadores del papel original.
2. Elija la fuente: **Europe PMC**, **OpenCitations · Index v2** o **OpenCitations · SKG-IF**. El defecto es Europa PMC; la cobertura y las relaciones disponibles difieren entre las fuentes.
3. Utilice **All**, **Referencias** o **Citado por** para filtrar el gráfico. Arrows señala desde el papel citante hasta el papel que cita. Seleccione un nodo o una fila en **Lista de artículos** para inspeccionar sus detalles.
4. Elija **Set as center** para explorar un papel relacionado. **Back** retrata su exploración; **Original paper** vuelve al registro inicial. Cambiar el centro de gráficos no reemplaza el registro de la Biblioteca.
5. Utilice **Añadir a la bandeja de entrada** para un candidato que desee mantener, luego revise en Inbox antes de aceptarlo. Esto ahorra un registro de candidatos, no su texto completo.

El gráfico representa los resultados cargados, no un censo completo de citas. Utilice la fuente mostrada y los avisos de cobertura al interpretar un gráfico vacío o parcial. Si una búsqueda no está disponible, vuelva a entrar más tarde o seleccione otra fuente apropiada. Un enlace de citación no establece que un papel apoye la reclamación del otro.

![Explore el gráfico de citas](/img/open-science/v1.3.1/citation-graph.webp)

## Importar archivos y materiales complementarios {/* #supplementary-materials */}

Dejar archivos PDF o bibliografía compatibles en la Biblioteca y revisar los resultados de importación. Para los archivos de soporte de un papel, abra sus detalles y elija **Find supplementary materials**. Compruebe la fuente, relación con el papel, nombre de archivo y licencia antes de descargar. Búsquedas de descubrimiento Figshare, DataCite y Europa PMC; un enlace fuente o una búsqueda vacía no es prueba de que cada suplemento se ha encontrado.

Siga el progreso de descarga de cada adjunto. Para un archivo, seleccione los archivos para extraer. Abra el accesorio resultante usando su previsualización tipo archivo; Los archivos de Word pueden ser previsualizados también. Mantenga el artículo principal y los adjuntos suplementarios distintos, y retry sólo descargas fallidas después de comprobar lo que ya está presente.

## Compruebe las retracciones y correcciones {/* #publication-checks */}

1. Abra una referencia con un DOI válido. Elija **More actions → Retractions and corrections**Entonces **Check now**. Uso **Check again** para refrescar un resultado salvado, o **Retry** después de un error.
2. La comprobación envía ese DOI a Crossref. Lea el tipo, la fuente, la fecha y el enlace DOI de cada aviso; abra el aviso antes de decidir cómo utilizar el artículo.
3. Leer **Last checked** al lado del resultado salvado. La reapertura del panel muestra la observación anterior, no una nueva consulta.

**No related notices found** significa que la consulta no devolvió avisos, no que el artículo esté libre de problemas. La cobertura de Crossref es incompleta. La comprobación no cambia los metadatos ni las decisiones de selección. Si falla la actualización, revise la fecha del último resultado correcto e inténtelo más tarde.

![Resultado de Crossref guardado y fecha Last checked](/img/open-science/v105/publication-check.webp)

## Seguimiento de su progreso de lectura {/* #reading-status */}

El estado de lectura es su propia anotación. Abrir un PDF, adjuntarlo o pedirle al Agente que lo lea no marca el papel como leído.

1. En la Biblioteca, uso **Customize** para mostrar el **Status** columna si está oculta. Seleccione el estado de una fila, o abra los detalles de la referencia y su **Reading status** control.
2. Elija **Unread**, **Reading** o **Read**. Los registros sin un estado guardado comienzan como **Unread**.
3. Para varios papeles, seleccione las filas deseadas y elija **Set reading status** en las acciones masivas. Compruebe el recuento seleccionado; uso [selección all-matching](#loaded-page-selection) sólo cuando se pretende incluir registros más allá de la página cargada.
4. Uso **Filters → Reading status** para encontrar papeles en la misma etapa. Si un registro cambiado deja la vista filtrada actual, despeja el filtro para encontrarlo de nuevo.

El estado se aplica a la referencia, incluyendo sus opiniones de proyecto y colección. Está separado de las decisiones de selección inteligente y la calidad de las pruebas. Si el ahorro falla, mantenga el estado existente y vuelva a entrar después de comprobar el registro actual.

![Filtrar la biblioteca por Reading status](/img/open-science/v105/reading-filter.webp)

## Encontrar un artículo mediante una nota propia {/* #personal-note-search */}

1. En la tabla completa de la Library, abra **Customize** y muestre **Notes**.
2. Escriba un recordatorio en la celda **Notes** del artículo. Pulse **Enter** o salga del campo para guardarlo.
3. Escriba una frase distintiva de la nota en **Search references**. Use **All references** para buscar fuera de la colección actual y quite otros filtros si hace falta.

<p className="example-label"><strong>Ejemplo práctico</strong> Encontrar un artículo para la próxima reunión del laboratorio</p>

La nota **Discuss at next lab meeting.** permite encontrar el registro PRISMA 2020 con **lab meeting**, aunque esas palabras no aparezcan en su título. Borre la búsqueda para volver a la lista completa.

![Registro PRISMA encontrado mediante una nota personal guardada](/img/open-science/v106/personal-note-search.webp)

La búsqueda incluye notas personales guardadas en la Library. No busca en la web, no importa notas de Zotero ni sustituye la [búsqueda de anotaciones PDF](pdf-notes.md).
