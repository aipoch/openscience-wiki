---
title: "Crear y compartir una película de investigación"
last_update:
  date: '2026-12-17'
---

import Screenshot from '@site/src/components/Screenshot';

# Crear y compartir una película de investigación

Open-Science crea un vídeo narrado a partir de una copia de la conversación terminada. El modelo escribe el guion sin repetir el análisis ni validar conclusiones. Por defecto usa una voz inglesa local. Puedes elegir una voz externa.

## Preparar la sesión y narración {/* #prepare-film */}

1. Utilice la aplicación de escritorio o la aplicación web local autenticada y abra la sesión y rama que desea presentar. Terminar la respuesta actual primero. Una sesión en blanco o uno que todavía está esperando una respuesta no puede generar una película.
2. Compruebe los insumos, resultados y limitaciones registrados. Eliminar material sensible de la fuente que pretende compartir antes de comenzar; revisar la película generada por separado antes de distribuirla.
3. In **Settings → Model**, confirme un modelo principal compatible y credenciales de trabajo. Una suscripción Codex existente puede permanecer seleccionada con el tiempo de ejecución Codex.
4. Para **Local Kokoro · English**, elige **Local capabilities → Research narration → Install** y espera a **Installed**, o usa **Install and generate** en el diálogo del vídeo.

Cada rama guarda su vídeo. Comprueba la rama y mantén el equipo encendido. El guion consume tokens del modelo.

## Elegir el idioma y la voz {/* #speech-services */}

1. Abre **Settings → Model → Conversation models**. En **Scenario models**, despliega **Text to speech**. Conserva la voz local o abre **Speech services → Add speech service**.

   <Screenshot src="/img/open-science/v145/scenario.webp" alt="Selección de voz en Scenario models" width={1440} height={1000} windowBounds={[437, 154, 762, 685]} href="/docs/img/open-science/v145/scenario.webp" linkLabel="Selección de voz en Scenario models" />

2. Nombra el servicio Audio Speech/WAV. Usa la URL base HTTPS sin `/audio/speech`, credenciales ni parámetros. Introduce la clave API aparte. Solo la interfaz de bucle local admite HTTP y clave vacía. Se rechazan las redirecciones.

   <Screenshot src="/img/open-science/v145/config.webp" alt="Servicio, modelo, voz e idioma" width={1440} height={1000} windowBounds={[437, 154, 762, 690]} href="/docs/img/open-science/v145/config.webp" linkLabel="Servicio, modelo, voz e idioma" />

3. Indica **Model ID**, **Voice ID** y **Voice language**. **Test voice** envía una muestra. Tras **Save**, elige la voz en **Text to speech**. Los tres modos envían al servicio el texto de nuevas narraciones y pueden generar cargos. Los vídeos existentes conservan su audio.

## Generar y ver {/* #generate-film */}

1. Abre **Session actions → Generate research film**. En la repetición, la misma acción está disponible bajo **Más acciones**.
2. Elija **Film mode → Research explanation** para la pregunta, métodos y hallazgos, **Operation replay** para las acciones de conversación, o **Scene video** para una escena 3D preparada. Lea la explicación de uso del modelo, resuelva los requisitos enumerados, luego seleccione **Start generation**. Prepare la escena primero para [Video de escena](#scene-video).
3. Siga las etapas de escritura y generación de medios. Puede cerrar el diálogo mientras la generación continúa, luego reabrir **View generation progress**. **Cancel** detiene el trabajo cinematográfico, no la conversación fuente.
4. Cuando aparezca **Research film ready**, inspeccione el título y la duración, luego elija **Play research film**.
5. Mira toda la película. Compruebe los números, unidades, explicaciones, imágenes, narración y los límites declarados contra la sesión de origen. Preste especial atención a si los ejemplos hipotéticos o los resultados preliminares todavía se describen como tales.

Revisa columnas, filtros, orden y valores. Arriba aparece el idioma de la conversación y abajo el de la narración. Si coinciden o la traducción queda incompleta, solo verás subtítulos de la narración.

<Screenshot src="/img/open-science/v141/film-mode.webp" alt="Modos Research explanation, Operation replay y Scene video" width={1440} height={1000} windowBounds={[360, 140, 720, 411]} href="/docs/img/open-science/v141/film-mode.webp" linkLabel="Modos Research explanation, Operation replay y Scene video" />

<p className="example-label"><strong>Ejemplo trabajado</strong> Explicar un ejemplo de enseñanza de cinco números</p>

Iniciar una conversación con Codex y enviar:

```text
In English, explain a small hypothetical teaching example: observations
are 2, 4, 6, 8, 10. Compute their mean and median, then explain in no more
than 200 words why this five-number example does not support a claim
about a real population. Do not use tools or create files.
Keep the numerical result explicit.
```

La respuesta completa da una mediana y mediana de **6** y explica la ausencia de una población definida o diseño de muestreo. Compruebe esos puntos antes de seleccionar **Generate research film**. Este es un ejemplo de enseñanza, no un estudio empírico.

![Generación de investigación de una conversación docente completa](/img/open-science/v120/film-progress.webp)

![Película de investigación lista con narración en inglés y acción de reproducción](/img/open-science/v120/film-ready.webp)

En v1.2.1, cambiar a otra sesión no detiene la generación de cine. Mantenga la aplicación funcionando y regresa a la sesión de origen **View generation progress** o **View research film** para inspeccionar el resultado. Cancelación explícita del trabajo de la película todavía detiene la generación.

## Exportar una película revisada {/* #export-film */}

Abra el reproductor generado en la vista previa. Seleccione **More actions → Download** para guardar el reproductor portátil HTML. Para un archivo de vídeo, seleccione **Export MP4**; si se solicita, seleccione **Install and export**. Guarde mediante del diálogo de escritorio o el flujo de descarga del navegador, a continuación, compruebe el archivo resultante. Los recursos de Narración y el componente de exportación MP4 son descargas separadas.

Al guardar la misma película desde el menú de vista previa o de la pestaña se mantiene la misma narración sin pérdida.

Espera a que la exportación termine, y luego vuelve a abrir el archivo guardado fuera de Open-Science. Compruebe la reproducción, el sonido, las leyendas y el final. Cancelar un diálogo de ahorro no produce un archivo exportado. Mantener la sesión original o [`.science` paquete de investigación](research-packages.md) cuando los receptores necesitan inspeccionar las pruebas subyacentes; solo un MP4 es una presentación.

![Reproductor de películas de investigación y control de exportación MP4](/img/open-science/v120/film-player.webp)

## Preparar una película de escena 3D {/* #scene-video */}

1. En la rama prevista, pida al Agent que utilice **3D Assets** para preparar una escena lista para películas de las salidas de investigación existentes y publicarla como un artefacto. Estado que figura, modelos y explicaciones que debe utilizar. Inspeccione la escena y evidencia fuente antes de continuar.
2. Termina esa respuesta, y luego abre **Generate research film → Film mode → Scene video**.
3. Si aparece **This branch needs a film-ready 3D scene.**, vuelva a la misma rama y prepare o corrija la escena. La selección de este modo por sí sola no crea la escena previa.
4. Generación de inicio cuando se cumplen los requisitos. Revise el reproductor completo, narración y navegación de escena antes de exportar. Una presentación de 3D no añade ninguna nueva evidencia experimental. Comprueba el nombre, los objetos y los controles de la escena. Si permite proyectar una figura en 3D, prueba esa opción antes de compartirla.

Si falta la escena, elige **Copy prompt → Go to conversation** en una rama editable. Pega el texto y comprueba la mención de la habilidad **/3D Assets** antes de enviarlo. La película sigue la conversación visible desde el primer mensaje e incorpora los últimos cambios de escena.

<Screenshot src="/img/open-science/v144/scene-original.webp" alt="Copy prompt y Go to conversation en Scene video" width={1440} height={1000} windowBounds={[360, 140, 720, 551]} href="/docs/img/open-science/v144/scene-original.webp" linkLabel="Copy prompt y Go to conversation en Scene video" />

## Generar y compartir desde un navegador {/* #web-film */}

La aplicación web local autenticada es compatible con la generación de películas y la exportación. En primer lugar, el renderizado necesita un componente del navegador de aproximadamente **100 MB**, descargado y grabado en el ordenador anfitrión. Mantenga el host en línea para esa descarga y funcionamiento durante la generación/exportación.

Un navegador pareado puede generar y reproducir una película sin tomar la vista de la sesión de escritorio. Playback utiliza un documento aislado sin solicitudes de red externas, formularios, pop-ups o control de aplicaciones. Exportar el reproductor portátil HTML cuando los receptores necesitan una copia independiente, y reabrir esa copia antes de compartir. Estos controles de película no permiten funciones únicas de escritorio en el acceso remoto a la web.

## Gestionar un vídeo de investigación desde la terminal {/* #film-cli */}

[Prepara la sesión y la narración](#prepare-film). Sustituye los identificadores del proyecto, la sesión y la rama. Mantén la misma rama y el mismo modo en cada comando. Elige **research-explanation**, **operation-replay** o **scene-video**.

```bash
open-science session film generate SESSION_ID --project PROJECT_ID --branch BRANCH_ID --mode operation-replay --json
open-science session film status SESSION_ID --project PROJECT_ID --branch BRANCH_ID --mode operation-replay --json
```

Repite **status** hasta que termine la tarea actual. El vídeo anterior puede seguir disponible mientras se genera otro. Para detener la tarea, cambia **status** por **cancel**. Sustituye **FILM_ID** por el **result.filmId** de la versión elegida.

```bash
open-science session film export SESSION_ID --project PROJECT_ID --branch BRANCH_ID --mode operation-replay --film-id FILM_ID --output ./film.mp4 --resolution 1080p --json
```

Para el reproductor HTML, usa **./film.html** en **--output** y omite **--resolution**. Comprueba **bytes** y **sha256** en el resultado y reproduce el archivo. [SDK / MCP](../reference/api.md#film-api)

## Regenerar o recuperarse {/* #film-recovery */}

Mientras una película de investigación está generando, su conversación permanece en **Active** con el estado de la película visible. Si un diálogo de película está bloqueado por la generación de otra conversación, seleccione **Go to conversation** para abrir ese propietario e inspeccionar el progreso antes de comenzar otro trabajo.

Cuando se interrumpe una película y el diálogo ofrece **Retry**, vuelva a usar escenas validadas, narración y fechas. Los puntos de control sobreviven a un reinicio de proceso. **Generate again** comienza un nuevo intento en su lugar; utilizarlo al cambiar el contenido previsto o descartar deliberadamente el intento anterior. Inspeccione el progreso y la película completa después de cualquier acción.

- Si la generación le pide que seleccione un modelo o verifique las credenciales, corrija ese requisito en **Settings → Model**, luego vuelva a la sesión.
- Si la descarga de la narración falla, use **Retry** y espere a **Installed** antes de generar de nuevo.
- Use **View research film → Generate again** después de cambiar la sesión o cuando el resultado necesite otro intento. Confirma la nueva generación; puede tardar varios minutos y utilizar la capacidad del modelo de nuevo.
- Utilice el cuadro de diálogo de la película **More actions → Delete research film** sólo cuando desea eliminar los archivos de la película local de esta rama. La confirmación explica que el contenido de la conversación y copias guardadas por separado se guardan.

Véase [sesión de reproducción](session-replay.md) para inspeccionar los pasos retenidos y [reproducibilidad](reproducibility.md) para ejecutar una verificación separada.

## Narración remota para integraciones {/* #remote-narration */}

En integraciones, la [biblioteca de películas de investigación](https://github.com/aipoch/open-science/blob/v1.3.5/packages/research-film/README.md#remote-speech-backends) admite ajustes audio-speech o chat-completions por solicitud y requiere WAV. Sin ellos usa la voz local.
