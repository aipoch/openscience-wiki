---
title: "Abrir y previsualizar archivos"
last_update:
  date: '2026-12-03'
---

import ExampleDownload from '@site/src/components/ExampleDownload';

# Abrir y previsualizar archivos {/* #opening-and-previewing-files */}

Abra un resultado guardado para inspeccionar su versión seleccionada. Esta página cubre los controles de visualización compartidos y los formatos de documentos ordinarios. Utilice [Cuadros](../tools/tables.md) para la interpretación de datos y [Visores científicos](../tools/viewers.md) para controles de secuencia y estructura.


## Buscar el pasaje seleccionado {/* #search-selection */}

Seleccione una palabra o frase de una línea en **Original PDF**, el PDF traducido o el panel de traducción. Pulse **⌘F** (macOS) o **Ctrl+F** (Windows/Linux); **Enter** avanza al siguiente resultado. Puede editar el campo de búsqueda.

También se encuentran frases partidas entre líneas. Sin resultados, revise la superficie activa y la disponibilidad de texto buscable. Encontrar palabras no valida una afirmación científica.

![Buscar texto seleccionado en PDF](/img/open-science/v1.4.0/pdf-selection-search.webp)

[Lang et al., 2019](https://doi.org/10.1038/s41467-018-08136-3) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## Abre, agranda y regresa {/* #open-enlarge-and-return */}

Una tarjeta de archivo generada abre su vista previa. **Abierto ... en visión dividida al lado de la sesión** mantiene la conversación visible. Seleccione otra pestaña para cambiar archivos, **Abrir vista previa de pantalla completa de ...** para ampliar uno, y **Cerrar vista previa de ...** para cerrar esa superficie. **Collapse preview panel** esconde el panel sin borrar sus archivos abiertos. Una vista previa de pantalla completa y una biblioteca de archivos de pantalla completa son diferentes vistas.

| Control de cabecera | Significado |
| --- | --- |
| Nombre de archivo y versión | Confirme el resultado seleccionado antes de descargarlo o citarlo |
| Descargar | Guardar una copia de ese resultado |
| Acciones de archivos → Provenance | Inspeccionar evidencia adjunta a una versión del artefacto gestionado |
| Ver en contexto | Volver a la sesión que produjo el artefacto |
| Anterior / Siguiente versión del archivo | Navigate immutable guarda revisiones cuando esté disponible |
| Editar / comparar | Disponible sólo para el contenido gestionado con soporte; ver [Archivos](files.md) |
| Cerrar | desestimar la opinión; esto no es Borrar |

El comportamiento de cierre de arriba se aplica a las previsiones de archivo. Un [Side Chat pestaña](delegation.md) tiene una confirmación separada: el cierre detiene esa discusión lateral y elimina su conversación. Un reinicio completo de la aplicación también aclara los chats secundarios restantes. Los mensajes ya enviados a Main permanecen salvados.

Para guardar una ubicación de lectura para usted, seleccione texto o una región PDF y seleccione **For me**; ver [Marcas de lectura](bookmarks.md).

## Leer archivos por formato {/* #read-files-by-format */}

### Lea una tabla de resultados {/* #read-a-result-table */}

<p className="example-label"><strong>Ejemplo práctico</strong> Lea la tabla RNA-seq QC, figura e informe</p>

Abre `rnaseq-sample-qc.csv`. En este ejemplo, muestra **filas 12 · columnas 6** y utiliza la primera fila como encabezados. El desplazamiento horizontal expone nombres de columna de larga fuente y las métricas a su derecha. Los números de fila de la mesa son posiciones de visualización, no identificaciones de genes o muestras.

![La mesa QC de doce muestras](/img/open-science/guides-walkthrough/42-rnaseq-table.webp)

Compruebe que las etiquetas de la columna y los identificadores completos son legibles. Las definiciones de campo y los controles contra la base de referencia compartida están en [Cuadros y conjuntos de datos](../tools/tables.md).

La fuente `.txt` es una matriz separada de pestañas; un visor de texto puede mostrarlo como texto en lugar de la cuadrícula CSV. No renombrar la extensión de un archivo y asumir su delimitador o significado científico cambiado. Las previsiones muy grandes pueden ser atadas; leer cualquier límite de fila/column mostrado antes de tratar el subconjunto visible como el conjunto de datos completo. Los límites de formato están en [Referencia](../reference/formats.md).

### Inspeccione la figura {/* #inspect-the-figure */}

Abre `rnaseq-library-sizes.png`. Use **Zoom in**, **Zoom out** y **Reset zoom**; abrir pantalla completa cuando las etiquetas de eje son demasiado pequeñas. El zoom cambia sólo la vista. No remueva la matriz de origen ni actualiza un resultado estadístico.

![El número total real de la cuenta en bruto figura en la vista previa de pantalla completa](/img/open-science/guides-walkthrough/54-rnaseq-figure.webp)

Lea el eje de cuenta cruda, las doce etiquetas de muestra y su asignación en el CSV/report. Las diferentes alturas de barras por sí solas no establecen expresión diferencial. El ejemplo es un control de preanálisis descriptivo, sin pruebas de normalización o hipótesis.

### Lea métodos y probabilidad juntos {/* #read-methods-and-provenance-together */}

Markdown renders headings, lists, code and links. Lea la suma de comprobación y el método del informe antes de aceptar el resultado trazado. Un enlace autorizado abre su destino a través de la acción de previsión de fuentes o de navegador externo aplicable; inspeccionar el nombre completo antes de tratarlo como evidencia. Una vista previa de fuente fallida o bloqueada no es la confirmación de que su contenido fue leído.

Utilice **Provenance** para inspeccionar el código seleccionado del artefacto, el registro de ejecución, los mensajes, el medio ambiente y la revisión. Lea cualquier etiqueta **partial**, **atado** o **No review for this version** usando [Notebook y pruebas de ejecución](notebook.md).

### Leer archivos de Office y cifras de varias páginas {/* #read-office-files-and-multi-page-figures */}

<p className="example-label"><strong>Ejemplo práctico</strong> Inspect Office and TIFF reading copies of the QC results</p>

El <ExampleDownload path="/examples/gse60450/office/GSE60450-qc-reading.docx">Informe de Word</ExampleDownload>, <ExampleDownload path="/examples/gse60450/office/GSE60450-sample-qc.xlsx">Libro de trabajo de Excel</ExampleDownload>, <ExampleDownload path="/examples/gse60450/office/GSE60450-qc-overview.pptx">diapositivas de PowerPoint</ExampleDownload> y <ExampleDownload path="/examples/gse60450/office/GSE60450-qc-figures.tiff">TIFF de dos páginas</ExampleDownload> presentan los mismos resultados de GSE60450 QC guardados. Estas son copias de lectura, no nuevos análisis.

| Formato | Pasos y qué revisar |
| --- | --- |
| DOCX | Abre el informe. Uso **Anterior / Siguiente** para visitar ambas páginas o **Esquema** para saltar a una partida. Pulse solubleF (macOS) o Ctrl+F (Windows/Linux), busque `raw-count` y comprobar sus partidos y los métodos. La vista previa de pantalla completa da más habitación; no hay cinta de edición de Word. |
| XLSX | Abra el libro de trabajo, luego elija **Resumen** o **Muestras** en el fondo. Desplazarse horizontalmente para la última columna. Muestras contiene 12 hileras de datos más su cabecera, espaciamiento y notas de origen; el espectador reporta 17 hileras usadas, no 17 muestras biológicas. Los valores son una vista previa del libro de trabajo guardado, no evidencia de un cálculo fresco. |
| PPTX | Abre las diapositivas, elige las **Página 2** miniatura o **Siguiente**, y comprobar **2 / 2**. Uso **Encontrar** para buscar `normalization` en los métodos deslizarse. **Notes** pantallas de altavoces embebidos; utilizar el [editor de presentación](presentation-editing.md) para cambiar el texto de diapositivas y el formato. |
| TIFF | Abrir la figura y utilizar **Página siguiente / Página anterior**. Las dos páginas muestran tamaños de bibliotecas crudas y medianas de genes detectados. **Zoom / Zoom out / Reset zoom** cambiar la vista; comprobar **Página 1 de 2** o **Página 2 de 2** antes de interpretar la figura. |
| JSON | Abierto <ExampleDownload path="/examples/gse60450/office/GSE60450-qc-summary.json">el resumen</ExampleDownload> para inspeccionar el texto fuente, identificadores y valores. Se muestra como código en lugar de un árbol de objeto expandible. |
| HTML | Abierto <ExampleDownload path="/examples/gse60450/office/GSE60450-qc-summary.html">la tabla de lectura</ExampleDownload>. **Source** muestra el HTML; **Render** restaura el documento formateado. Ninguno de los dos modos vuelve al QC. |

![Controles de página y partidos de texto reales en la copia de lectura de Word](/img/open-science/v0333/word-search.webp)

![La segunda página de PowerPoint, las miniaturas de navegación y el partido de búsqueda](/img/open-science/v0333/powerpoint-pages.webp)

![Selección de muestras en la vista previa del libro de trabajo real](/img/open-science/local-todo-batch/47-workbook-samples.webp)

![La segunda página del TIFF real](/img/open-science/local-todo-batch/50-tiff-second-page.webp)

Si **Preview unavailable → Open this Office file in your default app to view it.** aparece, use **Open** para un archivo local, o **Download** para una carga gestionada, a continuación, abra en una aplicación compatible. Este inconveniente mantiene el archivo original disponible cuando la vista previa incorporada no puede mostrarlo.

### Otros espectadores apoyados {/* #other-supported-viewers */}

Las siguientes listas de tablas previsualizan modos y controles para los tipos de archivos soportados.

| Familia | Qué inspeccionar | Controles y límites |
| --- | --- | --- |
| PDF | Número de página, texto legible, fuente PDF | Thumbnails, esquema, búsqueda de documentos, navegación de páginas, zoom y regiones seleccionables; las páginas escaneadas pueden carecer de texto |
| Código / texto llano | Completo bloque y idioma relevantes | Números de línea, visualización de sintaxis, copia/descarga; el contenido sobresize puede ser limitado |
| JSON / HTML | Estructura o documento renderizado | Rendering no es permiso para ejecutar código con privilegios de aplicación |
| Imágenes / TIFF | Resolución y imagen seleccionada | Ampliar imagen/pan; TIFF tiene una ruta de renderización dedicada |
| Archivos de oficina | Si el renderizador gestionado tiene éxito | Descargar / abrir externamente si la vista previa DOCX/XLSX/PPTX no está disponible; soportes PPTX [edición de diapositivas](presentation-editing.md); DOCX/XLSX vista previa no es un editor de Office completo |
| Secuencias biológicas | Identidad y alcance de la secuencia | Vista orientada hacia la secuencia para los insumos de FASTA soportados |
| Estructuras moleculares | Modelo pareado y representación elegida | Rotación, zoom, sartén y apoyo Cartoon/Stick/Sphere/Surface/Line representaciones; datos estructurales faltantes pueden deshabilitar una representación |
| Archivo desconocido o no compatible | Nombre, tamaño y mensaje de retroceso | Descarga para un visor externo adecuado; no inferir contenido válido de la extensión |

Para el contexto PDF, vincule únicamente los documentos pertinentes a la tarea actual y desvincularlos cuando la próxima tarea no debe utilizarlos. La aplicación soporta hasta tres PDFs enlazados por sesión. Un registro de literatura sin un PDF adjunto proporciona metadatos, no prueba de que se leyó el texto completo; ver [Biblioteca](library.md).

### Controles de fuente y formato específicos {/* #diagram-source-and-format-specific-controls */}

Para un diagrama de sirena renderizado en una conversación, seleccione **View source** en su barra de acción para leer el texto del diagrama subyacente; **View diagram** vuelve a la renderización. La toggle se pone disponible después de renderizar y está deshabilitada mientras que un error reemplaza el diagrama. Cambia la vista, no el análisis o el archivo fuente.

<p className="example-label"><strong>Ejemplo</strong> Interruptor entre un diagrama de sirena y su fuente</p>

En una nueva conversación, pregunte: **Show a Mermaid flowchart with three steps: Attach a file → Inspect the preview → Save a report. Do not include file links.** Una vez renderizado, arrastre sobre el diagrama, seleccione **View source**, y confirme los tres nodos. Seleccione **View diagram** para regresar; use **Ver pantalla completa** si las etiquetas son demasiado pequeñas.

El diagrama muestra los pasos solicitados. Para inspeccionar un archivo guardado, abra su tarjeta de archivo real; un nodo de diagrama por sí solo no es una referencia de artefacto.

| Formato | Qué hacer para comprobar |
| --- | --- |
| PDF de una sola página | No hay entrada de lectura multipágina; utilizar los controles de vista previa ordinario de PDF |
| CSV | Inspeccione el rango mostrado; una vista previa fija no debe ser tratado como la entrada completa / exportación |
| Manual de trabajo de la Oficina | Revise la hoja de trabajo visible seleccionada y el error del renderizador; utilizar el archivo original para la edición sin soporte |
| TIFF | Compruebe la página seleccionada y el resultado de renderización antes de interpretar los valores de píxel/sample |
| JSON | Consulte el texto de la fuente preservada cuando formatee asuntos |
| Cuadros de marcado | Enfóquese las acciones de la tabla para utilizar los controles de copia/descarga/lleno de pantalla con el teclado |

Referencias de implementación: [Controles de sirenas](https://github.com/aipoch/open-science/commit/5f6e7995), [Condición PDF](https://github.com/aipoch/open-science/commit/2722da2a), [CSV](https://github.com/aipoch/open-science/commit/9275c2c0), [Oficina](https://github.com/aipoch/open-science/commit/0291871f), [TIFF](https://github.com/aipoch/open-science/commit/52152ed4).

## Extraer las figuras y tablas PDF {/* #pdf-extraction */}

Use esto cuando necesite una figura o una tabla reutilizable de un PDF. Abra un PDF conectado a una conversación, un PDF, generado o un PDF legible en [Biblioteca](library.md). Los metadatos bibliográficos por sí solos no son una entrada de extracción. Los PDF cargados soportan el mismo análisis **Figures & Tables**; no tiene que añadir un registro de la Biblioteca primero.

1. Abra la vista previa PDF y seleccione **Figures & Tables** al lado de **Original PDF**.
2. La primera vez, elija **Download and continue**. Espere la descarga del modelo y la comprobación de integridad; el análisis comenzará automáticamente. Si los recursos ya están instalados y aparece **Analyze PDF**, seleccione ese botón.
3. Siga el progreso de la página. Después de la finalización, seleccione un candidato y utilice **Show in PDF** para compararlo con la página de origen, la capción y el texto circundante.
4. Para una figura, abra su vista previa de imagen y use **Copy image** o **Download image**. Para una tabla, seleccione **Table**, seleccione **TSV**, **HTML** o **Markdown**, luego utilice la acción de copia/descarga. Elige **Image** cuando necesite inspeccionar el cultivo de origen.
5. Abra el archivo exportado. Verifique la alineación de filas/columnas, encabezados fusionados, unidades, notas de pie y contenido de página cruzada antes de utilizarlo en un análisis o informe.

La extracción se ejecuta localmente después de que los recursos modelo se descargan. La reapertura del mismo PDF puede reutilizar los resultados de caché; **Analyze again** reimprime la extracción cuando es necesario. Cancele el control de progreso si necesita parar. Si el análisis es incompleto, inspeccione el aviso de página fallida en lugar de tratar a los candidatos visibles como el documento completo.

**Unplaced table text** y **Table notes** conservan contenido que necesita revisión. Si las células estructuradas no están disponibles, utilice el cultivo fuente y el PDF original; no inferir las células perdidas. Las páginas escaneadas y rotadas no son compatibles con este flujo de trabajo de extracción. Un PDF puede permanecer legible incluso cuando la extracción no está disponible.

### Extraiga una figura de un papel subido {/* #uploaded-pdf-extraction */}

<p className="example-label"><strong>Ejemplo práctico</strong> Inspect Figure 1 from Lang et al., 2019</p>

Utilice el editor PDF para [catalizador de un solo átomo térmicamente estable para defectos](https://doi.org/10.1038/s41467-018-08136-3), por Lang et al., bajo [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Las capturas de pantalla muestran la figura de papel como muestra Open-Science.

1. Añadir el PDF a través de **+ → Attach files** en una conversación. Después de enviar el mensaje, abra la tarjeta de acceso subida.
2. Seleccione **Figures & Tables**. En primer lugar, **Download and continue** completo; espera hasta que la página reporte **Analysis complete**.
3. Seleccione **Fig. 1** en el índice. Esta copia subida coloca la figura en **PDF página 3**. Compare sus paneles de imagen y capción; la imagen extraída es evidencia para inspeccionar, no un nuevo hallazgo.

![Extracción de figuras locales completadas del papel de Lang cargado](/img/open-science/v0371/pdf-extraction.webp)

4. Elige **Show in PDF**. Confirme **3 / 10** en la vista previa original y compare etiquetas de panel, barras de escala y curvas. Utilice la página original para resolver un desajuste de número de página o capción antes de citar la figura.

![Mostrar en PDF vuelve a la figura original en la página 3 de 10](/img/open-science/v0350/uploaded-pdf-source.webp)

### Pregúntele al agente sobre una figura o tabla extraída {/* #pdf-agent-evidence */}

1. Abra el PDF previsto, utilice **Read with agent** para vincularlo a la sesión actual, y complete el análisis **Figures & Tables** para las páginas pertinentes. Antes de enviar su pregunta, confirme que el PDF permanece en el contexto de lectura del Compositor. Un registro de la Biblioteca por sí mismo no es un PDF vinculado, y vincularse solo no funciona este análisis.
2. Pregunte sobre una figura específica, tabla o algoritmo. Incluya su etiqueta o página y la pregunta que necesita respuesta.
3. Inspeccione la actividad de la herramienta: **list_pdf_elements** encuentra los elementos extraídos disponibles; **read_pdf_element** lee las pruebas seleccionadas. Pida la página de origen y cualquier contenido perdido o incierto en la respuesta.
4. Compare la respuesta con la figura o tabla original, incluyendo encabezados, unidades y notas. Si la extracción está ausente o incompleta, analice las páginas desaparecidas y vuelva a entrar; a caption alone cannot establish a trend or an exact table value.

<p className="example-label"><strong>Ejemplo</strong> Solicitar pruebas de tabla de un documento enlazado</p>

> Lea la tabla 1 de los elementos extraídos de PDF vinculados. Informar la página física PDF, encabezados de columna y valores relevantes para mi pregunta. Preserve unidades y notas de pie de página, e identificar cualquier célula desaparecida o extracción incompleta.

Estos instrumentos leyeron los resultados de extracción existentes; no inician el análisis de PDF. La salida de la tabla puede llegar a varios lotes, y la evidencia figura/algoritmo puede ser entregada como imagen. Compruebe que el modelo seleccionado admite la entrada de imagen requerida; una imagen entregada por sí sola no prueba que fue interpretada correctamente.

## Cargar medios remotos deliberadamente {/* #remote-media */}

Imágenes, audio y vídeo ligados a una respuesta modelo esperan que usted active la carga. Lea los nombres de destino mostrados por el control antes de proceder. La aprobación se aplica a ese elemento mostrado y sus URLs, no a cada respuesta futura o a todo el dominio. Cerrar la vista previa no deshacer una solicitud ya enviada.

Los diagramas de sirenas que contienen imágenes remotas pueden ser bloqueados antes de cargar; solicitar un diagrama ordinario sin imágenes incrustadas cuando sea necesario. Para las imágenes enviadas a un modelo, Open-Science elimina los metadatos auxiliares de la copia de entrada modelo mientras preserva el archivo original. Esto no elimina el contenido sensible visiblemente presente en la imagen.

Las imágenes estáticas grandes se redimensionan en la copia enviada al modelo. Conserve el original para medidas que requieran toda su resolución.

## Verificar el archivo descargado {/* #verify-the-downloaded-file */}

Abra la vista previa prevista, seleccione **Download**, confirme el nombre de archivo y la ubicación en el sistema guardar diálogo, a continuación, guardar. Abra la copia descargada y compruebe su contenido. Descargar guarda el archivo original; cambiar la página TIFF o la hoja Excel no restringe la descarga a esa página o hoja.

## Cuando una vista previa falla {/* #when-a-preview-fails */}

Confirme el archivo guardado con éxito, luego compruebe la versión exacta y el formato. Pruebe Descargar para distinguir una limitación del espectador de un archivo no disponible. Para un archivo local cambiado fuera de la aplicación, utilice Reload donde se ofrece. No sobreescribir la entrada para reparar un problema de renderización. Informar el nombre de archivo, tipo, tamaño, versión de la aplicación y el error mostrado; excluir contenido de archivo privado a menos que sean necesarios para el diagnóstico.

## Anotar un PDF {/* #annotate-a-pdf */}

Abrir **Notes & Annotations** para gestionar los puntos de interés, las marcas de área, las notas de página y las notas de documentos. **Show notes sidebar** guarda notas al lado de la página original. El menú de descarga separa **Download original PDF** de **Download PDF with annotations**. Siga [Anotaciones PDF y notas de documentos](pdf-notes.md) para una completa lectura, búsqueda y exportación.

Para **Figuras y tablas**, la primera instalación del modelo local puede probar espejos de descarga aprobados cuando la fuente principal es inalcanzable. Espere a que se descarguen e integren los cheques antes de elegir **Analyze PDF**. Los espejos no eliminan la necesidad de instalar estos recursos; un resultado caché puede reabrir sin un análisis fresco.

## Lea un PDF en el primer mensaje {/* #first-message-pdf */}

1. Abra un papel con un PDF legible en **Library** y elija **Read with agent**.
2. Seleccione el proyecto de destino y **New conversation**. Compruebe que el compositor muestra el PDF bajo **Lectura** y la vista previa muestra **In session context**.
3. Haga una pregunta inmediatamente. Usted no necesita enviar un mensaje introductorio separado antes de vincular el papel.

<p className="example-label"><strong>Ejemplo práctico</strong> Pregunte por el mecanismo en Lang et al., 2019</p>

El ejemplo utiliza [catalizador de un solo átomo térmicamente estable para defectos](https://doi.org/10.1038/s41467-018-08136-3), un documento de acceso abierto bajo CC BY 4.0, con **Codex subscription**.

![Una nueva conversación con el PDF enlazado bajo lectura antes de su primer mensaje](/img/open-science/v0331/pdf-first-message.webp)

```text
Using the linked PDF, explain how Lang et al. distinguish non-defect
stabilization from defect trapping. Give the paper title and DOI,
two specific findings with PDF page or figure locations, and one
limitation. Keep the answer in English and cite only evidence you
can actually read.
```

La respuesta recupera pasajes del PDF enlazado e identifica el papel, el mecanismo y las ubicaciones para comprobar. Abra las páginas citadas junto con la respuesta y verifique cada reclamación contra el original. Una referencia a una figura en el texto no significa que la imagen figura haya sido extraída o interpretada visualmente; use [Figuras y tablas](#pdf-extraction) cuando se necesite evidencia de imagen.

![Una respuesta en inglés junto al PDF original, con el contexto de lectura retenido](/img/open-science/v0331/pdf-first-response.webp)

Para los aspectos más destacados y las notas a nivel de documentos, continúe con [Anotaciones de PDF](pdf-notes.md).

## Mantenga un sitio web de origen firmado en {/* #persistent-source-preview */}

La vista previa del navegador incorporado para los sitios web de origen en vivo conserva su sesión del sitio a través de visitas y aplicaciones reinicia. Si una fuente requiere una cuenta existente, ingrese en la página de esa fuente y continúe leyendo. Cerrar la vista previa no se registra en el sitio web; utilizar la acción de registro de la página web cuando sea necesario. Retener un login no da automáticamente al agente acceso a texto completo o cambiar las reglas de acceso a la red.

## Pregunte por un PDF recién subido {/* #uploaded-first-message */}

<p className="example-label"><strong>Ejemplo práctico</strong> Localizar evidencia de estabilidad térmica en un papel subido</p>

Este ejemplo utiliza el mismo acceso abierto Lang et al. papel arriba, subido como un PDF local en una nueva conversación con **Codex subscription**.

1. Seleccione **New**, luego **+ → Attach files** y elija el PDF. Espera a que termine la carga.
2. Abra el PDF adjunto y compruebe el contexto **Lectura** antes de enviar la primera solicitud.
3. Haga la siguiente pregunta, luego amplíe los resultados de lectura-herramienta e inspeccione las referencias de la página de la respuesta.

```text
Read the attached paper. Identify its title and DOI, and tell me which
figure shows the experimental evidence for thermal stability. Give the
PDF page and distinguish the paper text from any figure image you can
inspect. Keep the response in English.
```

![El contexto de PDF y Reading subido antes de la primera solicitud](/img/open-science/v0351/first-pdf-draft.webp)

La respuesta identificó **Figura 1 en la página PDF 3** del texto y la capción del papel, junto con DOI `10.1038/s41467-018-08136-3`. Abra la página 3 y compare los paneles citados con la fuente. La búsqueda de texto por sí sola no proporcionó imágenes de figuras extraídas: la respuesta distinguió explícitamente texto legible de imágenes que no podía inspeccionar. Para la interpretación visual, use primero [Figuras y tablas](#pdf-extraction) e inspeccione la región extraída.

![La respuesta completa del primer mensaje con el PDF original y los límites del acceso a la imagen declarados](/img/open-science/v0351/first-pdf-answer.webp)

## Traducir el documento {/* #full-text-translation */}

Abrir **Full-text translation** en la barra de herramientas PDF para preparar texto, elegir un modelo compatible y guardar una traducción resumible. Siga [Traducir un PDF completo](pdf-translation.md) para requisitos modelo, comparación original/traducida y exportación PDF. Mantenga el original para comprobar las cifras, tablas y citas.

## Verificación de la estructura científica extraída {/* #scientific-structure-check */}

Después de **Analyze PDF**, abra una figura y tabla junto a la página original. Confirme que los cultivos de figuras incluyen cada panel y sus capciones/legendas, y que las tablas conservan cabeceras agrupadas, grupos de filas, unidades y notas de pie de página. Una fórmula o párrafo cercano no debe convertirse en una celda de mesa o en una capción de figuras. v0.37.1 mejora estos límites y referencias de las células fuente; la extracción sigue siendo algo para comprobar antes de reutilizar los valores. Si una extracción salvada mayor es incompleta, use reanálisis cuando el lector lo ofrezca, compare los elementos resultantes antes de reemplazar una tabla de aguas abajo.

En v0.37.2, la extracción corrige aún más la figura/propiedad estable y los símbolos de matemáticas PDF heredados. Compare menos signos, letras griegas, superscriptos, subscriptos y operadores con la fuente renderizada antes de copiar un valor de fórmula o tabla. Una extracción limpia no es un sustituto para comprobar la expresión científica.

v1.0.0 mejora aún más la propiedad de tablas y figuras nativas, incluyendo registros repetidos, columnas escasas y fracciones científicas. Al revisar una tabla, mantenga repetidas filas como registros separados a menos que la fuente los identifique como duplicados. Compare numeradores/denominadores de fracciones, etiquetas agrupadas y células vacías con la página original; no llenan una célula vacía de la prosa vecina.

## Consultar la cobertura de búsqueda en PDF {/* #pdf-search-coverage */}

Si la búsqueda PDF indica cobertura incompleta, interprete las coincidencias solo como resultados del texto que pudo buscar. La ausencia de coincidencias no demuestra que la frase no aparezca en el artículo completo. Revise las páginas pertinentes del PDF original, especialmente páginas escaneadas, figuras, ecuaciones y tablas. Aunque la extracción y traducción conserven mejor la estructura, el PDF original sigue siendo la referencia.

Para las previsiones DOCX, compruebe la numeración de lista continua y las fronteras de tabla contra el documento descargado antes de citar o compartir el resultado.

## Preserve una plantilla de Word al generar DOCX {/* #docx-templates */}

Adjuntar el `.docx` plantilla para la sesión y pedir al Agente que cree un informe separado preservando su diseño, formato de tabla, fronteras y estructura de página. El estado que el contenido para reemplazar y qué elementos de plantilla para retener. v1.0.5 mejora esta preservación; no hace que cada plantilla sea idéntica a todos los espectadores compatibles con Word.

Abra el archivo generado en su vista previa, luego descarguelo e inspeccione en la aplicación Word que utilizará para la entrega. Compruebe los anchos de la tabla, las pausas de página, los encabezados, los pies y el texto largo antes de compartir. Mantenga la plantilla original para que la salida pueda ser comparada y revisada.

## Orden de lectura en PDF {/* #automatic-pdf-reading-order */}

Desde v1.0.6, PDFs enlazados utilizan el orden de texto automático. Abrir el accesorio y el uso **Read with agent** cuando desea preguntar sobre ello; ya no necesita configurar regiones de lectura persistentes por encima del PDF. Los mensajes más antiguos con las regiones manuales también utilizan el orden automático.

Las etiquetas lógicas completas y válidas tienen prioridad. El texto sin etiquetas, sin rotación y de izquierda a derecha puede usar el orden basado en el diseño; las etiquetas incompletas o los diseños sin soporte se remontan a la orden de texto nativa del PDF. Estas alternativas no garantizan que cada página, tabla o fórmula multicolumna lea correctamente.

Mantenga la fuente abierta al revisar una respuesta. Compruebe la página citada, columna y figura o tabla contra el PDF, especialmente si las oraciones parecen entrelazadas. Usar el [herramientas de extracción de figuras y tablas](#pdf-extraction) cuando el material visual es el tema de la pregunta.

En v1.0.8, el orden automático también utiliza texto posicionado para distinguir las columnas de prosa de las filas de mesa. Los cheques de extracción de PDF recortan fronteras contra la fuente nativa. Cuando una célula de mesa es ambigua, mantenga su texto original y advertencia de fiabilidad con el resultado extraído; compare con la imagen de la página antes de utilizar el valor en un análisis.

## Lea un PDF escaneado con OCR {/* #scanned-pdf-ocr */}

OCR es un componente local opcional para páginas sin texto utilizable. Reconoce texto de imágenes de página; no traduce el papel, valida una tabla o prueba que cada página fue leída.

1. Abierto **Settings → Model → Local capabilities** y encontrar **Text recognition (OCR)**.
2. Sigue. **English**, que siempre se selecciona, y elegir los idiomas realmente utilizados en el documento. Otras opciones son chino simplificado, chino tradicional, alemán, español, francés, japonés, coreano y ruso.
3. Seleccione **Install** y esperar **Installed**. Después de añadir un idioma, utilice el ofrecido **Install** o **Update** acción para descargar sus datos de reconocimiento. Elegir un idioma por sí solo no lo descarga.
4. Abrir el PDF y elegir **Read with agent**. Pregunte primero sobre un pequeño rango de página especificado. Si una herramienta de lectura ofrece la instalación de OCR porque el texto está desaparecido, complete y pida al agente que lea esas páginas de nuevo.
5. Ampliar el resultado de la lectura e inspeccionar **Pages with text** y cualquier advertencia perdida de página. **OCR was used. Verify recognized text against the PDF.** identifica contenido reconocido. Compare nombres, números, unidades y citas con la imagen original antes de utilizarlos.

![OCR language choices and installed local recognition component](/img/open-science/v107/ocr-settings.webp)

OCR tiene límites de página y tiempo. Una página con texto reconocido todavía puede contener figuras, ecuaciones o estructura de mesa, por lo que una lectura exitosa no es evidencia de la extracción completa. Si una descarga falla, resuelva el problema de descarga / almacenamiento mostrado y el uso **Retry**; texto ordinario PDFs todavía se puede leer sin esperar indefinidamente para OCR. Véase [Anotaciones PDF](pdf-notes.md) para guardar notas de lectura al lado de la fuente.

## Ver una figura desde su referencia {/* #inline-figure-preview */}

1. En el PDF original, active una referencia reconocida como **Fig. 1** o **Table 1** para abrir la vista previa junto al pasaje. También se admiten referencias con solo el número enlazado y algunas sin enlace PDF.
2. Compruebe el número y la leyenda. La vista muestra el recorte correspondiente o la página de destino si no hay un recorte exacto. Amplíe o desplace la vista si hace falta.
3. Seleccione **Show in PDF** para consultar la página original y su contexto. Cierre la vista o pulse **Escape** para volver a leer.

Si no hay vista previa, vaya a la página original o use [Figures & Tables](#pdf-extraction). Antes de citar, compruebe las etiquetas de los paneles, las unidades y la leyenda.

![La referencia Fig. 2 abre la vista previa de la página 4 junto al texto original](/img/open-science/v1.3.5/inline-figure-preview.webp)

## Extraer figuras desde el navegador remoto {/* #remote-pdf-extraction */}

En el [navegador emparejado](remote-access.md), abra **Figures & Tables**. Hay extracción, cancelación, idioma OCR, gestión de recursos y borrado de caché. Descargas y procesamiento ocurren en el equipo anfitrión; manténgalo encendido y conectado. Cancelar afecta a la sesión solicitante. Revise página original y archivos exportados antes de usarlos.
