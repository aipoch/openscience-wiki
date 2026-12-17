---
title: "Conversaciones y solicitudes en cola"
last_update:
  date: '2026-12-17'
---

import Screenshot from '@site/src/components/Screenshot';

# Conversaciones y solicitudes en cola {/* #conversations-and-queued-requests */}

El Compositor envía instrucciones y referencias de entrada a la sesión actual y le permite preparar seguimiento durante la ejecución. **Queue · No guardada** significa que una solicitud solicitada aún no se ha convertido en una instrucción de transcripción guardada.

## Empieza por una idea de investigación {/* #research-starters */}

**Find literature**, **Deep paper reading**, **Statistical analysis** y **Scientific plotting** ofrecen plantillas de solicitudes.

1. Abra **New** en el proyecto correcto. Guarde cualquier borrador que quiera conservar: al elegir una tarea se sustituye el borrador actual.
2. Pase el cursor sobre una tarea para leer la solicitud completa. Al retirarlo reaparece el borrador. La vista previa no envía nada.
3. Haga clic para insertar la plantilla y complete los campos resaltados. **Tab / Shift+Tab** permite recorrerlos; también puede editar el resto del texto.
4. Adjunte los datos o artículos reales y espere a que termine la carga. Adapte la pregunta, los métodos y los resultados esperados.
5. Revise el modelo, la solicitud y los adjuntos antes de enviar. Después, compruebe las fuentes y los archivos recibidos.

**Import previous research** es una entrada independiente para paquetes `.science`. Las plantillas no aportan datos ni evidencia.

<Screenshot src="/img/open-science/v141/quick-task.webp" alt="Solicitud Find literature con tema y periodo editables" width={1440} height={1000} windowBounds={[460, 360, 770, 365]} href="/docs/img/open-science/v141/quick-task.webp" linkLabel="Solicitud Find literature con tema y periodo editables" />

## Prepare una solicitud con un resultado verificable {/* #prepare-a-request-with-a-checkable-outcome */}

Seleccione **New** en el proyecto previsto e ingrese una solicitud en **Ask anything**. Nombra la entrada, la salida deseada y cualquier limitación de método. Para un ejemplo de inicio completo, siga [Su primer proyecto](first-project.md).

| Entrada | Medida | Compruebe antes de enviar |
| --- | --- | --- |
| + → Adjuntar archivos | Elija un archivo local y espere a subir | chip intended presente; no se mantiene ninguna transferencia activa |
| Acoplamiento | Vista previa de la entrada escenificada | El nombre y el contenido coinciden con los datos previstos |
| Eliminar adjunto | Eliminar su proyecto de referencia | No elimina el archivo local original |
| + → Tus archivos | Seleccione un archivo de proyecto existente | Artefacto/versión correcto, no sólo un nombre similar |
| `@` | Seleccione una referencia de archivo/artifacto o literatura disponible | Elija una sugerencia real para atar la referencia |
| `/` | Seleccione un Skill disponible | El método es pertinente y se dispone de requisitos previos |
| `#` | Referencia una transcripción de sesión para este turno | No promete incluir todos los archivos/paneles de esa sesión |
| + → Guardar como habilidad | [Convierta una rama completa en un Skill reutilizable](../skills/create.md) | Finalizar la actividad actual; inspeccionar la punta de la herramienta si no está disponible y verificar el paquete guardado |
| + → Contexto | Inspeccionar el uso actual del contexto | Nuevas sesiones insensatas pueden tener una entrada discapacitada |
| + → Repaso | Solicitud de revisión cuando existe el trabajo elegible | Se requiere un resultado y una ruta de revisión compatible |

Los pasados de texto largo por encima de los caracteres 10,000 o las líneas 300 se convierten en apegos gestionados. **Show in text field** restaura ese texto al editor cuando se ofrece. Al comienzo de un Composer vacío, Up/Down navega por la historia rápida; inspeccionar los archivos adjuntos restaurados antes de reenviar.

## Seleccione cómo comienza el trabajo {/* #select-how-work-begins */}

El selector de modelo elige entre los modelos configurados. Sus opciones de razonamiento dependen del modelo/framework. Los cambios se aplican a las solicitudes posteriores, no a un giro ya en marcha. **Agent controls** expone el modo de permiso, Auto-review, opción Specialist y Delegación; cada uno tiene un efecto separado.

| Enviar control | Uso | Resultado/frontario |
| --- | --- | --- |
| Enviar mensaje | Idle session, ready request | Guarda un mensaje de usuario y comienza la ejecución |
| Más opciones de envío → Plan primero | Medidas de revisión antes de la ejecución | Responder al plan antes de que se aprueben los trabajos |
| Chat lateral | Discos en una pestaña independiente con herramientas restringidas | Los nuevos borradores heredan el modelo de conversación y el esfuerzo de razonamiento; verifique la selección de Side Chat antes de enviar. Véase [Side Chat](delegation.md) |
| Subdivisión | Prosecución independiente cuando se disponga de | Comprobación de la historia o los ficheros heredados; ver [Sesiones](sessions.md) |
| Agregar mensaje a la cola | Preparar un seguimiento mientras se ejecuta | La solicitud pendiente no se guarda hasta que se entrega |
| Cancelar ejecución | Detener la ejecución actual | Esperar la cancelación; los resultados ya guardados no se deshacen automáticamente |

## Dictar un borrador sin conexión {/* #dictation */}

1. En macOS o Windows x64, sitúa el cursor en el borrador o en un campo de la plantilla. Pulsa **Voice input** junto a **Send**. La primera vez descarga el motor y el modelo básico para mandarín, inglés, cantonés, japonés y coreano. Instala el modelo compartido de francés y español en **Settings → Model → Local capabilities**.
2. Permite el acceso al micrófono y pulsa **Start dictation** si se solicita. Habla cuando veas **Recording…**. El audio se transcribe en este equipo. Revisa la vista previa y pulsa **Stop dictation** para conservar el texto o **Esc** para descartarlo. Ninguna acción envía el mensaje.
3. Si cambias de conversación, vuelve al campo original. El texto se inserta donde estaba el cursor. Si has editado el borrador, revísalo antes de pulsar **Insert dictation**. Comprueba los nombres y las cifras antes de enviar.

### Dictar en la aplicación web local {/* #web-dictation */}

1. Inicia sesión en la web local en el equipo que ejecuta Open-Science y pulsa **Voice input** junto a **Send**. Si ves **Enable offline dictation** o **Update available**, pulsa **Open Settings** y revisa **Model → Local capabilities**. El micrófono web no inicia la descarga del modelo.

   <Screenshot src="/img/open-science/v144/voice.webp" alt="Open Settings antes de instalar el modelo de voz" width={1440} height={1000} windowBounds={[452, 500, 782, 304]} href="/docs/img/open-science/v144/voice.webp" linkLabel="Open Settings antes de instalar el modelo de voz" />

2. En un Mac o PC Windows compatible busca **Offline voice input → Install**. Otro dispositivo no puede usar este motor de voz. En el escritorio Linux no hay botón de micrófono.

   <Screenshot src="/img/open-science/v144/speech.webp" alt="Entrada de voz sin conexión en Local capabilities" width={1440} height={1000} windowBounds={[445, 602, 744, 231]} href="/docs/img/open-science/v144/speech.webp" linkLabel="Entrada de voz sin conexión en Local capabilities" />

3. Con el modelo listo, vuelve a pulsar **Voice input** y permite el micrófono en los ajustes del sitio. El audio se queda en el equipo. **Stop dictation** o cambiar de conversación detiene la grabación e inserta el texto en el borrador original. **Cancel** o **Esc** descarta la grabación. Revisa antes de pulsar **Send**.

## Refinar un proyecto de pregunta {/* #optimize-question */}

En un proyecto, escriba un borrador **Ask anything**, entonces seleccione **Optimize question** al lado de los controles del Agente. Se requiere un modelo configurado y disponible. La acción utiliza el modelo de tarea bajo **Settings → Model → Conversation models → Prompt optimization**; **Same as main model** sigue a Main.

1. Mantenga la cuestión de la investigación, los aportes reales y las limitaciones importantes en el proyecto. Haga clic **Optimize question** para empezar; escribir solo no invoca la optimización.
2. Espera el borrador reescrito. Uso **Cancel optimization** Parar. Si cambia el borrador mientras se ejecuta la solicitud, su resultado tardío no se aplica sobre sus ediciones.
3. Lea el resultado antes de enviar. Números de comprobación, identificadores, alcance y cualquier requisito sugerido recientemente. El texto reescrito reemplaza el borrador; no ha sido enviado como mensaje de conversación.
4. Seleccione **Undo optimization** para restaurar el borrador original, o editar el resultado usted mismo. La edición manual termina la oportunidad de Undo de un solo paso. Los archivos adjuntos de texto extraídos pueden ser restaurados como texto en línea en lugar de como enlaces adjuntos perdidos.
5. Seleccione **Send message** sólo cuando la pregunta está lista. Si la optimización falla, retenga el borrador original, compruebe el modelo seleccionado y reingrese cuando corresponda.

<p className="example-label"><strong>Ejemplo trabajado</strong> Mantenga una pregunta docente dentro de sus pruebas</p>

Con Codex seleccionado, este proyecto se refinaba manteniendo los cinco valores y el alcance hipotético:

```text
Explain the mean and median of 2, 4, 6, 8, 10 for a hypothetical
teaching example. Why can we not generalize to a population?
Keep it concise.
```

El proyecto revisado pide explícitamente limitaciones sin participantes inventados, mediciones o citas. **Undo optimization** restaura la pregunta original. El ejemplo [plantilla de proyecto](projects.md#optimization-template) suministra esas limitaciones; la optimización no verifica la respuesta eventual.

![Una refinada pregunta en inglés en el Compositor con la optimización Undo disponible](/img/open-science/v121/optimized-question.webp)

## Enviar comentarios precisos {/* #send-precise-feedback */}

<p className="example-label"><strong>Ejemplo</strong> Solicitar entradas y comprobaciones de salida en un plan</p>

Si el plan omite una comprobación de la integridad de la fuente o de la salida, solicitelo antes de aprobarlo. Adapte los requisitos de salida a continuación a su tarea:

```text
Add an explicit before/after SHA-256 check and reopen all three saved
outputs. Use compact sample labels in the plot, and include their exact
original column-name mapping in the CSV/report.
```

Esto se presentó a través de **Respond to Plan → Send Plan feedback**, seguido de la aprobación del plan revisado. No fue una demostración de la entrega de colas. Vea [Planificación](planning.md) para los controles y capturas de pantalla reales.

Para una tarea en ejecución, utilice la cola cuando necesite cambiar la siguiente instrucción. Declarar qué cambios y qué sigue siendo necesario. Una actualización de mensajes no autoriza en sí mismo una instalación de paquete recientemente solicitada o un acceso de archivo más amplio.

## Administrar la cola de una tarea en ejecución {/* #manage-a-running-tasks-queue */}

1. Ingrese el seguimiento en Pregunte cualquier cosa mientras la carrera está activa.
2. Seleccione **Add message to queue**, luego amplíe su cuenta para leer el texto pendiente.
3. Utilice **Edit queued message** para traerlo de vuelta al Compositor. Preserve/clear un borrador existente primero si la aplicación pregunta.
4. **Remove queued message** elimina el elemento pendiente, no una instrucción ya entregada.
5. Arrastre la manija del reorden. Para la reordenación del teclado, concéntrelo, presione **Espacio** para recoger el elemento, **Up/Down** para moverlo, luego **Espacio** para soltarlo.
6. **Send now** solicita la entrega a través de la ruta de seguimiento apoyada por el marco.
7. Comprueba que la respuesta incorpora la corrección.

Lea **Sending…**, **Stopping…** o **Mensaje solicitado se enviará después de los acabados de ejecución actuales**. Algunos estados marco retrasan la entrega. **No se salva** significa que el texto aún no es un mensaje de transcripción duradero; preservar el texto pendiente importante antes de cerrar/recargar. Una advertencia de rama significa que la cola pertenece a otro camino de mensaje. Resolver un error de envío sobre el elemento existente antes de añadir duplicados.

### Corregir la instrucción antes de la próxima llamada {/* #send-now */}

Con el Agent integrado en ejecución, elige **Send now** en la cola. La corrección precede a las llamadas aún pendientes y no deshace acciones realizadas. Cuando el modelo la confirma, aparece como un mensaje independiente. Si se confirma que no llegó, espera al siguiente turno. En caso de duda, copia el texto y revisa la conversación antes de eliminarlo o reenviarlo.

<p className="example-label"><strong>Ejemplo práctico</strong> Corregir la última observación</p>

Pide la media y la mediana de 2, 4, 6, 8, 12. Durante el cálculo, añade a la cola la corrección de 12 a 30 y pulsa **Send now**. La media pasa de 6,4 a 10 y la mediana sigue en 6. Incluye los datos corregidos al entregar el resultado.

<Screenshot src="/img/open-science/v142/queued.webp" alt="Corrección en cola y botón Send now" width={1440} height={1000} windowBounds={[389, 793, 891, 195]} href="/docs/img/open-science/v142/queued.webp" linkLabel="Corrección en cola y botón Send now" />

<Screenshot src="/img/open-science/v142/ack.webp" alt="Corrección visible durante la ejecución" width={1440} height={1000} windowBounds={[400, 84, 862, 228]} href="/docs/img/open-science/v142/ack.webp" linkLabel="Corrección visible durante la ejecución" />

### Recuperar el borrador o reintentar un turno {/* #retry-turn */}

Si el guardado tarda, el mensaje queda pendiente. Espera la confirmación para evitar duplicados. Usa **Stop** para retirar un mensaje aún en preparación. Tras **Message not sent**, revisa el texto y los adjuntos recuperados. Si aparece **Message delivery unconfirmed**, consulta antes la conversación para evitar duplicados.

Si falla el último turno, corrige la causa y comprueba los archivos y las acciones ya realizados. **Retry** retoma el mismo mensaje y turno y conserva los resultados, los detalles del error y el borrador con adjuntos. Para cambiar la petición, [edita el mensaje](sessions.md).

La vista previa, **Retry** y el reenvío tras editar conservan la versión original. Adjunta la nueva versión en otro mensaje.

### Editar y reordenar las medidas de seguimiento mientras se está redactando un informe {/* #edit-and-reorder-follow-ups-while-a-report-is-being-written */}

Para revisar varios mensajes solicitados, editar la solicitud prevista, ajustar su orden, luego eliminar cualquier solicitud que ya no necesite:

1. Seleccione **Edit queued message** al lado del elemento indicado. Se mueve hacia el Compositor y deja temporalmente la cola.
2. Revise el texto y seleccione **Add message to queue**. Revise su posición de nuevo; una solicitud editada puede volver al final.
3. Para mover la solicitud anterior, concentre su mango **Mensaje reordenado**, presione **Espacio**, utilice las teclas de flecha, luego presione **Espacio** de nuevo.
4. Use **Remove queued message** junto a un recordatorio o instrucción que ya no necesita.
5. Después de la entrega, compruebe la transcripción guardada para el texto final y el orden. Las solicitudes eliminadas no deben aparecer como instrucciones entregadas.

![Las dos solicitudes restantes después de la edición y reordenación](/img/open-science/local-todo-batch/14-queue-reordered.webp)

Compruebe que las respuestas entregadas siguen el contenido y el orden editados. Los artículos etiquetados **No se salva** no han entrado en la transcripción guardada; copiar el texto no deseado importante antes de cerrar o reiniciar.

**Exit queued editing** termina el modo de edición de cola y deja el texto en el Compositor. Editar elimina el elemento original de la cola, por lo que salir no lo pone de nuevo. Reteniéndolo, compruebe el borrador y añádalo a la cola de nuevo; para descartarlo, despejar el borrador.

### Preserve archivos adjuntos al editar {/* #preserve-attachments-when-editing */}

Cuando una solicitud queued incluye un archivo, confirme su chip adjunto está todavía presente cada vez que reabrir el editor. Cambia las instrucciones y selecciona **Add message to queue**. Después de la entrega, compare el archivo mostrado en el mensaje de usuario guardado con la entrada prevista. Pida una suma de verificación de archivos cuando importe la identidad exacta de archivo.

![La solicitud de apego editada entregada con su archivo y suma de comprobación](/img/open-science/sept11-completion/queue-result.webp)

### Un apego queued se vuelve indisponible {/* #a-queued-attachment-becomes-unavailable */}

Si un mensaje editado queued se detiene con **El archivo gestionado o su sesión se elimina.**, inspeccione sus chips de apego y el archivo original en Archivos. Preserve el texto de solicitud, reajuste el archivo actual en un nuevo mensaje ordinario, y reingrese. Evite enviar repetidamente la misma referencia de apego a las mismas etapas. Mantenga el error y la identidad de archivo para un informe de diagnóstico si el nuevo adjunto también falla.

## Leer la actividad y la terminación {/* #read-activity-and-completion */}

Ampliar una tarjeta de herramientas para inspeccionar sus argumentos, código y salida. Después de la finalización, abra cada resultado solicitado. Si un paso falló, utilice su primer error para elegir la acción de recuperación en [Solución de problemas](troubleshooting.md).

**Show more** amplía una larga solicitud de usuario. **Copy message** y código Copiar los controles copian su contenido respectivo. **Scroll to end** vuelve al último evento; el tren de los marcadores de escritorio salta entre los impulsos en una larga conversación. La edición de un mensaje de usuario anterior crea una revisión; use [Sesiones](sessions.md) para entender el camino seleccionado.

| Problema | Siguiente verificación |
| --- | --- |
| Enviar deshabilitado | Texto vacío, subida incompleta o estado de sesión no disponible |
| Queue edit refused | El borrador del Compositor existente debe ser preservado/limpio |
| Continuación del análisis original | Confirmación de entrega de actualización versus estado diferido |
| La tarea espera después de la aprobación del plan | Un permiso de herramienta separado puede estar pendiente |
| Modelo dice Hecho pero una herramienta falló | Inspeccione el primer fracaso y los artefactos salvados reales antes de la aceptación |

## Copiar, descargar o ampliar una tabla de respuesta {/* #copy-download-or-enlarge-an-answer-table */}

Agitar o enfocar la tabla de respuesta para revelar **Copiar la mesa** (Markdown, CSV o TSV), **Descargar mesa** (CSV o Markdown), y **Ver pantalla completa**. Elija el formato necesario, confirme el destino y vuelva a abrir el archivo para comprobar filas y encabezados. Estas acciones exportan una respuesta existente; no reimprimen un Connector ni crean una versión de artefacto gestionado.

![La tabla de metadatos devuelta en su vista de pantalla completa](/img/open-science/guides-walkthrough/60-response-table.webp)

Para trabajos de larga duración, utilice [Tareas en segundo plano](notebook.md#background-tasks-and-result-delivery) para abrir o cancelar la ejecución específica. Un seguimiento frustrado es una instrucción pendiente; una tarea de antecedentes ya se admite trabajo. Cerrar la lista de tareas no detiene la ejecución.

Fuentes: [Controles de las colas](https://github.com/aipoch/open-science/blob/v0.26.0/src/renderer/src/pages/workspace/ComposerMessageQueue.tsx), [Controlador de entrega](https://github.com/aipoch/open-science/blob/v0.26.0/src/renderer/src/pages/workspace/workspace-message-queue-controller.ts).

## Suelta archivos en una conversación {/* #conversation-drop */}

Arrastra archivos a la conversación para adjuntarlos sin enviar el mensaje. Para [importar un paquete](research-packages.md#import-and-inspect-a-package), arrastra o pega un único archivo `.science` sin otros adjuntos.

Tras la carga, comprueba el orden de los archivos. El modelo recibe referencias ordenadas a las versiones adjuntas. Si modificas el original, adjunta la nueva versión e indica cuál usar. Las imágenes compatibles se envían directamente al modelo de visión. Si un aviso identifica una imagen ilegible, los demás adjuntos siguen disponibles. Sustituye esa imagen antes de analizarla.

## Mención de un archivo arrastrandolo {/* #drag-file-mention */}

Arrastre una tarjeta de archivo de **Files**, o el encabezado de archivo del artefacto abierto, en el Compositor. Confirme que el borrador contiene una mención para el archivo deseado, agregue su pregunta, luego envíe. b) El contexto de la supresión de los insertos en el proyecto; no inicia una solicitud. En una nueva conversación, el panel Archivos también puede proporcionar una mención. Compruebe el proyecto y el archivo seleccionados antes de enviar.

## Responder a una pregunta de aclaración {/* #clarification-questions */}

Lea la etiqueta en cada pregunta: **Single select** permite una opción; **Multi select** permite varios. Seleccione las opciones que respondan a esa pregunta. Las listas de opciones más largas se desplazan dentro de la tarjeta. Después de la presentación, amplíe una respuesta anterior para inspeccionar su lista completa de preguntas, respuestas y opciones.

Utilice **Escriba su propia respuesta** para una respuesta diferente, **Dejar que el agente decida** para delegar esa opción, o **Skip** para dejarlo sin respuesta. Una respuesta tipoada reemplaza la selección de opciones. Utilice **Siguiente** y **Back** para revisar un conjunto de preguntas, luego **Finish** para someterlo. La simple selección de una opción ahorra un borrador; no termina la respuesta. Espere a que la tarjeta se resuelva y la tarea de continuar antes de enviar la misma respuesta de nuevo.

Estas tarjetas aclaran la solicitud de investigación. No otorgan permisos de herramientas ni aprueban un plan separado.

## Preserve un borrador al resolver un bloque {/* #draft-recovery */}

Si un mensaje preguntado reporta un error, lee y utilice la acción deshacer ofrecida antes de editar o reenviar. Una advertencia de renuncia/recarga puede significar un borrador sin sentido; volver al proyecto o descartarlo deliberadamente. Dejar una carpeta ahora le pide que seleccione los archivos dentro de ella: abra la carpeta, seleccione los archivos previstos y espere sus chips de acceso.

Para un modelo expirado o Credencial Connector, siga la acción de recuperación mostrada para ese servicio, luego vuelva a la conversación original y compruebe su estado. No vuelva a enviar la misma solicitud mientras su respuesta anterior aún esté en curso. Artifact `@` menciones también están disponibles en conversaciones web remotas; seleccione el archivo/versión deseado antes de enviar.

## Skip a clarification question {/* #skip-question */}

Uso **Skip** para dejar la pregunta actual sin respuesta, o su menú **Skip all** para las preguntas restantes. **Let the agent decide** delegados la elección en su lugar; es una respuesta diferente. Compruebe la historia de la respuesta guardada y si la conversación se reanudará antes de enviar otra respuesta después de un error.

## Recuperar una solicitud de su aviso de error {/* #request-recovery */}

Lea el aviso junto al Compositor y use su acción de recuperación. Las fallas del proveedor exigen comprobar la cuenta o modelo seleccionados; las fallas ambientales requieren comprobar el tiempo de ejecución nombrado; las fallas de entrada requieren revisar el borrador o adjunto. La sesión y los fracasos internos tienen sus propias acciones de recuperación. Preserve el borrador e inspeccione el giro actual antes de enviarlo de nuevo.

Si una tarea de fondo todavía está terminando, un seguimiento puede permanecer apagado. Compruebe su estado visible en lugar de presionar repetidamente Enviar. Después de la recuperación, confirme la nueva solicitud y su resultado en el período de sesiones previsto.
