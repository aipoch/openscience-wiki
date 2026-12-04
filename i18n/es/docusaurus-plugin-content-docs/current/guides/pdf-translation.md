---
title: "Traducir un PDF completo"
last_update:
  date: '2026-12-03'
---

# Traducir un PDF completo {/* #translate-a-full-pdf */}

Lea un papel en otro idioma mientras retiene el original para la comparación. **Full-text translation** prepara el texto del documento, guarda los párrafos traducidos a medida que avanza el trabajo, y mantiene traducciones guardadas con el PDF. No reemplaza el PDF original ni verifica los hallazgos del papel.

## Traducir solo el pasaje seleccionado {/* #translate-selection */}

1. Seleccione un pasaje corto del PDF y pulse **Translate selection** en la barra de selección. Abrir el control inicia inmediatamente una solicitud con el modelo y el idioma de destino actuales.
2. Lea el resultado en la ventana flotante. Cambiar **Target language** o **Model** envía otra solicitud. Los modelos Agent y API disponibles aparecen por separado.
3. Compare terminología, negaciones, cifras y unidades con el original. Si aparece **Translation failed**, compruebe la conexión y use **Retry**. Cierre la ventana al terminar.

El texto seleccionado se envía al modelo elegido. Esto no crea una edición completa guardada ni un PDF traducido exportado; para ello use el procedimiento inferior. En v1.3.5, un PDF bibliográfico de una página compuesta solo por una imagen puede ofrecer una capa OCR. Compare el texto reconocido con la imagen antes de traducir.

## Preparar el papel y el modelo {/* #prepare-translation */}

1. Obtenga el PDF completo y ábrelo desde [Biblioteca](library.md), Reading, Inbox, un accesorio cargado o un archivo guardado. Una referencia con metadatos o un resumen no es un PDF de texto completo.
2. Agrandar la vista previa si es necesario, luego elegir **Full-text translation** en la barra de herramientas PDF.
3. Elige **Prepare full text**. Espera a **Full text prepared** antes de comenzar una traducción. Inspeccione las páginas originales si falta texto o se escanea el PDF; la preparación no garantiza que se extraiga cada etiqueta de figura o tabla.
4. Elija **Target language**, luego **Translation method** y **Model**. Utilice un modelo ofrecido como está disponible por el selector.

| Método | Qué configurar |
| --- | --- |
| **Agent** | Un modelo de agente disponible, o **Main model** cuando se apoya. En v0.37.1, los modelos de suscripción Codex no pueden ejecutar esta operación de traducción PDF. Seleccione un modelo de traducción compatible sin reemplazar el modelo Main de la conversación. |
| **Direct API** | Un modelo API configurado. El registro de suscripción no se puede utilizar como una credencial directa API. Véase [Configuración del proveedor](providers.md). |
| **Local model**, cuando se ofrece | Instale el modelo a través de los controles mostrados y espere hasta que esté listo. La traducción local lleva un párrafo a la vez. |

Para el agente y el API directo, el texto de documento y el glosario se envían al modelo seleccionado. Compruebe el servicio elegido antes de traducir material restringido. La captura de pantalla muestra los controles de preparación y modelo; la suscripción Codex seleccionada hace que **Translate document** no esté disponible.

![Texto completo preparado, con lenguaje de traducción, método y controles modelo](/img/open-science/v0360/translation-settings.webp)

El papel es Lang et al., [catalizador de un solo átomo térmicamente estable para defectos](https://doi.org/10.1038/s41467-018-08136-3), licenciado bajo [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## Traducir y reanudar {/* #translate-resume */}

1. Abrir **Translation glossary** cuando un término técnico necesita una redacción consistente. Añadir un **Source term** y su **Preferred translation** con **Add term**. Revise estos términos antes de comenzar.
2. Deje **Advanced → Concurrent translations** en el predeterminado para una primera ejecución. Más solicitudes simultáneas pueden encontrar límites de proveedores.
3. Elige **Translate document**. Vea el recuento del párrafo traducido; un recuento parcial no es un documento completado.
4. Para interrumpir, elija **Cancel**. Se mantienen los párrafos completos. Utilice **Continue translation** para reanudar el trabajo guardado, o **Retry** cuando un error ofrece esa acción. Lea el error de un párrafo antes de usar **Skip and continue**, que deja una brecha a revisar.
5. Reabrir el mismo PDF gestionado y elegir su edición en **Saved translations**. Compruebe **Saved translation parameters** para confirmar el idioma y el modelo. Para cambiarlos, elija **New translation**, en lugar de mezclar diferentes configuraciones en una retry.

Copias verificadas del mismo PDF comparten ediciones guardadas a través de Literatura, Lectura, Inbox y Workspace. Combinar un nombre de archivo o DOI por sí solo no establece contenido idéntico. Este intercambio local no sincroniza las traducciones a otro ordenador.

## Comparación y exportación {/* #compare-export */}

Utilice **Original**, **Translation** y **Compare** para inspeccionar la fuente y las páginas traducidas cuando esté disponible. Verifique términos técnicos, negaciones, cantidades, unidades y referencias de figuras contra el original. Revise **Translation issues** y cualquier pasaje que retenga el texto original; un recuento de párrafo traducido no garantiza que cada pasaje se ajuste a la página renderizada.

Elija **Export translated PDF**, guardar una copia separada, luego volver a abrirla en un lector PDF. Verifique el recuento de la página y varias páginas de texto y números. El contenido no traducido permanece en su idioma original; algunos pasajes conservan el texto original en el PDF mientras sus traducciones permanecen legibles en la barra lateral. Mantenga el original disponible para citas e interpretación científica.

| Si lo ves | Paso siguiente |
| --- | --- |
| **Prepare el texto completo antes de traducir.** | Preparación completa e inspeccione si se encuentran los párrafos elegibles. |
| **Este modelo de suscripción no admite la traducción de PDF. Seleccione otro modelo.** | Elija un modelo de traducción compatible; cambiar el idioma de destino no fijar la compatibilidad del modelo. |
| Límite de la tasa de proveedor o falta de disponibilidad temporal | Espera, luego vuelve a entrar con la misma configuración guardada. Evite comenzar ediciones duplicadas para la misma interrupción. |
| No se puede salvar el progreso | Reabrir el PDF para cargar el último resultado guardado antes de continuar. |

Utilice [Anotaciones PDF y notas de documentos](pdf-notes.md) para grabar preguntas de lectura. Traducción y anotación son herramientas separadas.

## Recuperar la maquetación sin volver a traducir {/* #layout-recovery */}

Si el texto traducido se guarda, pero el diseño de PDF falla, use la retry de diseño ofrecido y exporte de nuevo antes de iniciar **New translation**. Larecuperación de diseño puede reutilizar traducciones guardadas sin otra solicitud de modelo; crear una nueva edición o traducir texto perdido puede todavía hacer solicitudes.

Compare el orden de lectura, tablas, capciones de figuras y código con el original. En v1.4.1, un enlace insustituible, marcador o destino se omite como un objetivo de clic en lugar de reemplazar una página traducida entera con la prosa original. Verifique tanto el texto traducido como la navegación sobreviviente en el archivo exportado; un enlace perdido no implica que su traducción circundante está desaparecida.

## Comprobar el diseño científico {/* #scientific-layout */}

Antes de utilizar una traducción exportada, compare una figura multipanel y una tabla con el original. Mantener leyendas con sus paneles, verificar cabeceras agrupadas y etiquetas de fila, y comprobar fórmulas, superscripts, símbolos y unidades. v0.37.1 mejora estas relaciones de origen y acepta diferencias válidas de nombre de glifo incrustado durante la regeneración, pero el original sigue siendo la evidencia de una cita o reclamación científica. Si una exportación anterior perdió contenido, actualice la aplicación y exporte de nuevo de la traducción guardada; conservar el original y comparar el nuevo archivo.

En v1.0.0, **New translation** prepara texto de fuente nueva antes de comenzar la nueva edición. Úsalo cuando necesites intencionadamente nuevas opciones de extracción o diferentes configuraciones de traducción; una retícula ordinaria mantiene la configuración de la edición existente. Esperar la preparación de fuentes y revisar el orden de lectura, fórmulas y contenido agrupado antes de exportar. Iniciar una nueva edición puede hacer nuevas solicitudes de modelos.

## Elija un diseño de primer contenido {/* #content-first */}

Antes de empezar **New translation**, ampliar **Advanced** y permitir **Content first** si prefiere un diseño de lectura de un solo alumno. Está apagado por defecto y guardado con esa edición de traducción; sus ajustes se bloquean al traducir. Para cambiar el diseño, crear una nueva edición en lugar de tratar Retry como un cambio de configuración.

Este diseño refluye texto corporal traducido y capciones preservando imágenes originales, tablas, fórmulas y bibliografía. Compare el mapeo de la página fuente a salida, y luego vuelva a abrir el PDF exportado e inspeccionar las figuras y leyendas. Los números de página de salida pueden diferir del original: cite y verifique reclamaciones contra el PDF fuente.

### Cuando una página no puede ser renderizada {/* #partial-page-recovery */}

La traducción de la copia fija en v1.2.0 se mantiene con éxito en las páginas cuando otra página falla. Examen **Translation issues**, identificar la página afectada y compararla con el original. Mantenga cualquier texto no traducido visible como tal; no describir un PDF parcialmente renderizado como una traducción completa. Retratar el trabajo afectado cuando el lector lo ofrece, luego volver a abrir el archivo exportado y volver a comprobar esa página. Una página sana que se mantiene no verifica su terminología o interpretación científica.

## Recheck older fixed-layout exports {/* #native-boundaries */}

v1.3.2 y v1.3.3 mejoran la reconstrucción de texto nativo en torno a las roturas de línea, los límites de columna, las subtítulos y las fórmulas de inline. También mantienen el texto traducido del desplazamiento de notación nativa, etiquetas de formularios y gráficos adyacentes. Para una exportación problemática más antigua, mantenga el PDF original y guarde la traducción, actualice la aplicación, luego exporte y compare las páginas afectadas de nuevo. Si la fuente extraída en sí misma es incompleta, utilice **New translation** para la preparación fresca; esto puede hacer nuevas solicitudes de modelo.

Verifique el orden de lectura a través de columnas, pares de figura/capción, símbolos matemáticos y referencias clicables. Un diseño reparado no valida la traducción o la reclamación científica subyacente.

v1.3.5 mejora la segmentación científica y la escritura en el diseño original, y separa la verificación de la vista previa de la generación. Revise las columnas, leyendas y fórmulas afectadas anteriormente en el PDF exportado. Una traducción terminada aún requiere comparación con el original.
