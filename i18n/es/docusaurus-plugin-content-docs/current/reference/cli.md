---
title: "CLI y salida estructurada"
last_update:
  date: '2026-12-17'
---

import PlatformGuide, {PlatformContent} from '@site/src/components/PlatformGuide';

# CLI y salida estructurada {/* #cli-and-structured-output */}

Utilice `open-science` para inspeccionar el estado de aplicación, ejecutar tareas, gestionar conectores y credenciales, y operar el servicio local. Comience con el lanzador instalado y confirme a qué instancia local se conecta.

<PlatformGuide />

**Actualizador de aplicación eliminado:** v1.0.0 ya no acepta `open-science update`, incluyendo su forma `--json`. Utilice los controles de actualización de escritorio o el administrador original del instalador/paquete. Los antiguos códigos de salida sólo de actualización 5 y 6 no forman parte de la tabla actual CLI. Ver [Orientación para mejorar las mejoras](../guides/installation.md#version-compatibility).

## Configuración desde una terminal {/* #terminal-setup */}

Instala el lanzador de escritorio, utiliza un archivo independiente v1.4.5 o sigue el [npm pasos de instalación](../guides/installation.md#npm-cli). Paquete de archivos independientes Node, el backend y la interfaz de usuario web; los pasos de extracción a continuación se aplican a esos archivos.

1. Elija macOS o Linux arm64/x64, o Windows x64, que coincida con el host.
2. Extraiga el archivo completo en un lugar de trabajo. Mantenga el lanzador, `backend` y `node-runtime` juntos; copiar sólo el lanzador romperá el arranque.
3. Desde ese directorio, ejecuta `./open-science --help` en macOS/Linux, o `./open-science.cmd --help` en PowerShell. Después de añadir ese directorio a PATH, abra un nuevo terminal y utilice `open-science` como abajo.
4. Comience el backend local y compruebe la preparación. Comenzar solo no configura un modelo.

```bash
open-science init
open-science start --no-open
open-science runtime list --json
open-science doctor --json
```

`init` crea el directorio de configuración sin iniciar la aplicación. `--profile` alias `--config-root` para un perfil CLI portátil. Utilice el mismo directorio de configuración absoluta para los comandos init, start y subsequent; un perfil separado tiene su propia configuración. `runtime list` muestra la preparación del marco detectado, versión y fuente administrada/external sin exponer caminos ejecutables.

Opcional: utilizar el tiempo de ejecución Codex separado:

```bash
open-science runtime install codex --json
open-science codex login
open-science doctor --json
```

Siga el flujo de inicio de sesión. Estos comandos opcionales preparan o reparan el tiempo de ejecución gestionado Codex y registran su suscripción; no importan archivos de inicio de sesión externos Codex. El agente incorporado sigue siendo el predeterminado de instalación limpia y no requiere este tiempo de ejecución externo. Para utilizar una suscripción Codex con el agente incorporado, manténgalo seleccionado y configura la suscripción en **Settings → Model**. Se informa de que la configuración existente está en conflicto en lugar de sustituirla en silencio.

Si utiliza una llave de OpenAI API, utilice `provider add --type official --vendor openai --model MODEL_ID --api-key-env OPENAI_API_KEY --json`, con un ID de modelo compatible y la clave ya suministrada a través de su entorno de gestión secreta. Para OpenAlex, utilice `connector configure literature --openalex-key-env OPENALEX_API_KEY --json`. Prefijo ambos comandos con `open-science`. Nunca ponga la clave en los argumentos de mando. Un cheque crédencial exitoso no establece que una consulta de investigación completó o que la cuota sigue siendo.

Lea **Listo**, el **cheques** individual y sugirió acciones **siguiente** de `doctor`. Un informe puede salir con éxito mientras `ready` es falso; Si el backend está ausente, el Doctor lo reporta y sale de 3. Complete el requisito reportado, compruebe de nuevo, luego [ejecutar una tarea](#run-input-and-control-flags) en el proyecto previsto.

Para la instalación Homebrew o Linux `.deb`/`.rpm`, siga la instalación [Instrucciones del paquete](../guides/installation.md#standalone-cli). Los paquetes de distribución Linux proporcionan `open-science-cli`; sustituir ese comando en los ejemplos en esta página para evitar seleccionar un lanzador de escritorio diferente.

## Puntos de entrada {/* #entry-points */}

| Entrada | Requisitos | Comando |
| --- | --- | --- |
| El lanzador de aplicaciones instalado | **Settings → General → Command line tool → Install command** | `open-science --help` |
| Comprobación de fuentes | Dependencias de aplicación y repositorio construidas | `node packages/open-science/cli.mjs --help` |
| Archivo CLI independiente | Coincidiendo con OS/arquitectura; preservar el directorio completo extraído | `./open-science --help` o `./open-science.cmd --help` |
| npm cliente / SDK | Node.js 22.13+ y un backend compatible con el funcionamiento; check package requirements before installation | Identificador del paquete `@aipoch/open-science` |

El lanzador instalado utiliza el tiempo de ejecución de la aplicación. Si su directorio está ausente de PATH, siga la instrucción mostrada del panel General y abra un nuevo terminal. No renombrar el ejecutable para que coincida con la marca de visualización.

<PlatformContent platform="windows">

Después de **Install command**, abra una nueva ventana PowerShell y ejecute:

```powershell
Get-Command open-science | Select-Object Name, Source
open-science --help
open-science status --json
```

Compruebe que **Source** apunta al lanzador mostrado en General, por lo general un `open-science.cmd` bajo su perfil de usuario. La salida de ayuda exitosa confirma las carreras del lanzador. Si el estado devuelve `{"running":false}`, el CLI no ha reportado un backend en ejecución; esto no significa que la ventana de escritorio está cerrada. Comprueba la instancia indicada usando [Modo de servidor](server.md) antes de enviar tareas o descargar archivos.

</PlatformContent>

## Completa una pequeña tarea de línea de comandos {/* #complete-a-small-command-line-task */}

<p className="example-label"><strong>Ejemplo</strong> Guardar una nota de la línea de comandos</p>

1. Instala el comando usando la entrada anterior. Mantenga un backend funcionando con un modelo de trabajo, ya sea a través del escritorio o `start --no-open`.
2. Corre `open-science status --json`, luego `open-science project list --json`. Revise la instancia prevista y copie un ID de proyecto devuelto.
3. Guardar `task.md` con: **Guardar proyecto-note.md que contenga una breve nota de conexión. No lea otros archivos ni use la red.**
4. Ejecute los comandos bajo [Ejecutar banderas de entrada y control](#run-input-and-control-flags). Reemplazar cada marcador de posición sólo después de obtener su identificación del resultado anterior.
5. Si la ejecución se detiene para el permiso, responda en el escritorio correspondiente o en la conversación del navegador autenticado. `--wait` puede pasar tiempo mientras la tarea continúa; inspeccionar `run status RUN_ID --json` antes de enviar de nuevo.
6. Seleccione el ID de artefactos Markdown devueltos, descarguelo a un nuevo nombre de archivo local, y abralo. Una ejecución completa sin el artefacto solicitado requiere un seguimiento en esa sesión. Si el artefacto existe pero la descarga falla, siga [recuperación de la descarga del artefacto](./api.md#a-completed-task-whose-file-will-not-download).

Para tareas de planificación, utilice `--return-on-attention`, inspeccione el plan devuelto y responda a través de la aplicación o los comandos del plan a continuación. Para las integraciones de JSON, distinguir correr, completar, fallar y cancelar en lugar de tratar cada respuesta HTTP exitosa como una tarea terminada.

## Familias de mando {/* #command-families */}

| Comando | Argumentos / banderas | Efecto |
| --- | --- | --- |
| `project list` | `--json` | Leer los proyectos disponibles |
| `project create` | Nombre, opcional `--description`, uno de los `--agent-context` / `--agent-context-file` | Crear un proyecto |
| `project update` | ID o nombre exacto, metadatos suministrados/campos contextos | Modificar únicamente los campos suministrados; `--clear-agent-context` explícitamente aclara el contexto |
| `project session-defaults show` | ID del proyecto o nombre exacto | Lea predeterminados para nuevas sesiones |
| `project session-defaults update` | Opciones de proyecto más período de sesiones | Actualizar los defectos con la protección concurrent-edit |
| `run` | `--project`, entrada rápida, opcional `--session`, `--wait` | Iniciar o continuar el trabajo |
| `run status` / `run cancel` | Identificación de ejecución | Inspeccionar o cancelar explícitamente una carrera |
| `session status` | ID de sesión | Leer el estado de sesión |
| `session config show` | ID de sesión | Lee la configuración y la revisión persistentes/eficaces |
| `session config update` | ID de sesión, `--revision`, opciones suministradas | Cambiar el futuro cuando la sesión puede aceptar la actualización |
| `settings agent-routing show/update` | Marco y opciones de revisión/rutamiento subagente | Lea o actualice atómicamente el enrutamiento global |
| `plan show/approve/reject/revise` | ID de sesión; decisión requiere la versión exacta del artefacto y la revisión | Lea o responda al plan activo |
| `artifacts list` | ID de sesión | Leer artefactos salvados |
| `artifacts download` | ID de artefactos, `--output` | Guardar una copia externa |

Use IDs de proyecto en scripts. El CLI puede resolver un nombre de proyecto exacto único; los nombres duplicados son ambiguos. El enrutamiento SDK/HTTP requiere IDs directamente. El contexto del proyecto acepta hasta caracteres 16,000, y los resultados de lista/crear/actualizar exponen `hasAgentContext` en lugar del cuerpo de contexto privado.

Si `artifacts download` falla con HTTP 500, actualice una aplicación anterior y vuelva a introducir el mismo ID de artefacto devuelto. El [Pasos de recuperación](api.md#a-completed-task-whose-file-will-not-download) distingue una tarea completa de una transferencia de archivos fallida; no vuelva a ejecutar la tarea de investigación sólo para obtener su salida existente.

## Gestionar conectores y credenciales {/* #manage-connectors-and-credentials */}

Estos comandos utilizan el backend de ejecución y Ajustes guardados. Confirme el caso indicado antes de editarlo. Los escritos personalizados Connector y credencial requieren una conexión autenticada local; para un servidor, ejecute el CLI en ese servidor, incluso a través de SSH.

| Comando | Entrada / resultado |
| --- | --- |
| lista de conectores de ciencia abierta --json | Vistas seguras de los conectores disponibles |
| open-science connector show CONNECTOR_ID -json | Configuración/establecimiento para un ID devuelto |
| conector de ciencia abierta permite CONNECTOR_ID | Establecer su preferencia habilitada |
| conector de ciencia abierta deshabilitado CONNECTOR_ID | Limpiar su preferencia habilitada |
| conector de ciencia abierta añadir --json | Lea una nueva definición personalizada de MCP de JSON stdin |
| actualización del conector de ciencia abierta CONNECTOR_ID -json | Lea la actualización de configuración de JSON stdin |
| conector de ciencia abierta eliminar CONNECTOR_ID | Eliminar una definición personalizada MCP |
| prueba de conexión de ciencia abierta CONNECTOR_ID -json | Descubre herramientas a través de una conexión separada, luego cierrala |
| open-science credential list --json | Lea metadatos credenciales sin secretos crudos |
| open-science credential add --json | Lea una nueva credencial de JSON stdin |
| open-science credential update CREDENTIAL_ID --json | Actualizar pantallaName y/o secreto de JSON stdin |

<p className="example-label"><strong>Ejemplo</strong> Presentar una configuración local Connector</p>

Presenta tu archivo de configuración local preparado con:

~~~bash
open-science connector add --json < connector.json
~~~

| Campo de configuración | Requisitos |
| --- | --- |
| nombre / displayName | Se requiere para un nuevo Connector personalizado; nombre/ID permanecen estables durante las actualizaciones |
| transporte | stdio, streamable_http o sse; también es necesario para actualizar |
| comando / args | Discusiones locales ejecutables y opcionales para stdio |
| url | Punto final para HTTP/SSE |
| envCredentialIds / headerCredentialIds | Medio ambiente/cabeza nombres para guardar identificaciones credenciales |
| oauthCredentialId | Ajustar una credencial OAuth compartida existente |
| Omitted credential bindings | Preserve salvó valores en la actualización; un ambiente vacío/objeto de unión de encabezado aclara que mapa |

Sólo las definiciones personalizadas de MCP pueden ser agregadas, editadas o eliminadas. **Enabled** es una preferencia de selección, no prueba de conectividad o revocación global del acceso Specialist.

**prueba** no habilita el Connector ni ejecuta sus herramientas de negocio. Devuelve el éxito, la herramienta opcionalCount y un mensaje; El descubrimiento está atado a diez segundos y el fracaso sale sin cero. Los diagnósticos en vivo de Connector Bundled no son compatibles. Pruebas pueden refrescar las fichas OAuth existentes pero no realiza el inicio del navegador.

Credencial escribe aceptar secretos a través de JSON stdin. Mantenerlos fuera de los argumentos de mando y la historia de los proyectiles. Una entrada token utiliza displayName, amable: token y secreto; api_key también es compatible. Encuad al devuelto creadoCredential.id al Connector. Los backends más antiguos sin estos endpoints devuelven un error en lugar de volver a las ediciones directas del archivo Settings.

## Ejecutar banderas de entrada y control {/* #run-input-and-control-flags */}

```bash
open-science project list --json
open-science run --project PROJECT_ID --prompt-file ./task.md --wait --json
open-science artifacts list SESSION_ID --json
open-science artifacts download ARTIFACT_ID --output ./result.csv --json
```

Sustitúyase a los titulares de puestos capitalizados con IDs devueltos. El ejemplo no nombre un Skill inventado o proveedor que debe existir en su instalación.

| Bandera | Contrato |
| --- | --- |
| `--prompt` / `--prompt-file` | Texto en línea o archivo UTF-8; stdin puede proporcionar un aviso cuando se omite |
| `--session` | Continuar el período de sesiones especificado |
| `--cwd` | Directorio de trabajo externo; CLI resuelve un camino relativo, el servidor canonicaliza y lo valida |
| `--approval-profile` | `ask`, `auto`, `full`; por defecto `ask` |
| `--provider` + `--model` / `--provider-default-model` | Seleccione un proveedor configurado y un modelo predeterminado explícito o de propiedad del proveedor |
| `--reasoning-effort` | Listas de ayuda CLI `default`, `low`, `medium`, `high`, `xhigh`, `max`; Las opciones de modelo UI pueden diferir |
| `--skill` | ID Skill instalado repetible; no instala un Skill perdido |
| `--plan-first` | Requiere una respuesta del plan antes de la ejecución |
| `--auto-review` / `--no-auto-review` | Revisión automática de la sesión |
| `--memory` / `--no-memory` | Establecer la memoria del período de sesiones; mutuamente excluyentes |
| `--specialist` | Ajustar una nueva sesión por UUID o nombre de perfil estable; nombre de presentación no es un ID de enrutamiento |
| `--delegation allow/deny` | Control de la admisión de nuevos trabajos delegados; negar no cancela a los niños existentes |
| `--compute-host` | IDs de host configurados repetibles; selecciona objetivos de ejecución, no configura SSH |
| `--enable-compute-host` / `--clear-compute-hosts` | Controles de acceso o incumplimiento de la nueva sesión; los cambios de acceso existentes utilizan la actualización de configuración |

Un `cwd` externo sigue siendo de propiedad de un llamante. Reutilizar `--session` con `--cwd` requiere el mismo directorio canónico; la solicitud de ejecución no reubica la sesión. Omitir una opción host preserva la selección existente; utilizar la operación de aclaración explícita cuando se desee.

## Espera, atención y cancelación {/* #waiting-attention-and-cancellation */}

| Opción/estado | Resultado |
| --- | --- |
| Sin `--wait` | Regresar después de la admisión en ejecución; retenimiento `id` y `sessionId` a la encuesta más tarde |
| `--wait` | Espera a un estado de ejecución terminal |
| `--wait --return-on-attention` | Retorno también cuando se requiere la aprobación del plan estructurado; los avisos de permiso no son la misma condición de atención |
| `--timeout-ms` | Dejar de esperar al cliente después de la fecha límite; el servidor continúa |
| `--cancel-on-timeout` | Cancelación explícita después de un tiempo; el comando sigue informando el tiempo fuera |
| `run cancel RUN_ID` | Esperar la cancelación/finalización; preservar ya terminados los artefactos |

Para la aprobación del plan, primero lea `plan show`, luego provea `--artifact-version` y `--revision`. Una decisión del plan básico no debe aplicarse a un plan más nuevo. Las actualizaciones de la configuración de sesión requieren igualmente la revisión devuelta por `session config show`; las actualizaciones de establos devuelven `session_revision_conflict`. El trabajo activo root-agent, subagent o Notebook puede bloquear una actualización con `session_busy`.

## Códigos de salida y salida estructurados {/* #structured-output-and-exit-codes */}

`--json` emite un resultado. `--jsonl` está disponible con `run --wait`, streams eventos y fines con un resultado de ejecución. No combinar los dos. Los errores se estructuran en el stderr cuando se solicita; parse el `error.code`, no sólo el código de salida del proceso.

Se reprodujo localmente la siguiente respuesta inválida:

```json
{"error":{"code":"invalid_cli_usage","message":"Use only one of --json or --jsonl."},"exitCode":2}
```

| Código de salida | Significado |
| ---: | --- |
| 0 | El mando tuvo éxito; inspeccionar el estado de ejecución/atención devuelto cuando sea aplicable |
| 1 | Fallo general/corriente, tiempo de salida, conflicto o estado que no reporte ningún servicio de funcionamiento |
| 2 | Uso inválido CLI |
| 3 | Daemon local no disponible |
| 4 | No se ha encontrado el proyecto/run/session/artifact/Specialist solicitado |

JSONL puede incluir `run.progress` y `stream.resync-required`. Si la repetición no está disponible después de la reconexión, vuelva a leer el estado de funcionamiento autorizado; no asuma que el flujo del evento es una historia permanente. Los comandos de ciclo de vida tienen restricciones de bandera separadas descritas en [Servicio sin cabeza](./server.md).

[Ejecución de la CLI](https://github.com/aipoch/open-science/blob/v1.4.5/packages/open-science/cli.mjs), [Guía de comandos](https://github.com/aipoch/open-science/blob/v1.4.5/packages/open-science/CLI.md).

Referencia técnica: [Contrato CLI](https://github.com/aipoch/open-science/blob/v1.4.5/packages/open-science/CLI.md).

## Carreras no solicitadas {/* #unattended-runs */}

Añadir `--permission-prompts none` a `run` para rechazar interacciones humanas sin resolver en lugar de esperar indefinidamente. El perfil de aprobación seleccionado y las becas recordadas siguen siendo aplicables; Se niegan las solicitudes de permiso restantes, se declinan las preguntas de los usuarios y se rechazan los planes que requieren revisión humana. Esto no aprueba todas las acciones.

```bash
open-science run --project "Sequence and PDF Research" \
  --prompt "Summarize the existing public-data result. Do not request user input." \
  --approval-profile ask --permission-prompts none --wait --jsonl
```

La opción sólo se aplica a esta invocación y no se guarda como una preferencia de sesión. No se puede combinar con `--plan-first`. Inspeccione el estado final y el error: evitar una espera humana no garantiza la terminación de la tarea. El cliente comprueba la capacidad de acogida `permission-prompts-none`; actualizar el cliente y la aplicación que coincida si un host antiguo devuelve `unsupported_capability`.

## Rutas de lanzamiento Windows {/* #windows-launcher-paths */}

Desde v1.3.5, el instalador de Windows incluye el lanzador `open-science`, también en modo silencioso. En una ventana nueva de PowerShell, ejecute `Get-Command open-science` y después `open-science --help`. Si falta o apunta a una instalación antigua, use **Settings → General → Command line tool → Install command** y siga las indicaciones de PATH. Compruebe por separado el backend y el modelo antes de enviar trabajo.

## Inspeccione el CLI instalado sin iniciar un servicio {/* #local-information */}

```bash
open-science version --json
open-science help run
open-science paths --json
open-science paths --profile /ABSOLUTE/PATH/TO/PROFILE --json
```

Estos comandos funcionan sin un backend. `version` reporta la instalación invocada, no la versión de un servicio conectado. `paths` informes `cliPath`, `nodePath`, `startupConfigRoot` y `discoveryConfigRoots`; no identifica un servicio activo o el directorio de datos de investigación. Un perfil explícito selecciona la ubicación de inicio/descubrimiento sin crearlo. Los caminos pueden revelar nombres de usuario locales, así que revise la salida antes de compartirla.

## Conectar un cliente MCP externo {/* #external-mcp */}

Configure tres entradas locales de **stdio** contra el mismo perfil: **core** para la configuración y entrega, **research** para proyectos, sesiones, carreras y decisiones, y **literature** para operaciones de biblioteca. En v1.4.1, la inicialización registra el perfil sin iniciar un backend. Reemplazar las trayectorias ejecutables y de perfil en cada entrada:

```json
{
  "mcpServers": {
    "open-science-core": {
      "command": "/absolute/path/to/open-science",
      "args": [
        "mcp",
        "--group",
        "core",
        "--config-root",
        "/absolute/path/to/profile"
      ]
    },
    "open-science-research": {
      "command": "/absolute/path/to/open-science",
      "args": [
        "mcp",
        "--group",
        "research",
        "--config-root",
        "/absolute/path/to/profile"
      ]
    },
    "open-science-literature": {
      "command": "/absolute/path/to/open-science",
      "args": [
        "mcp",
        "--group",
        "literature",
        "--config-root",
        "/absolute/path/to/profile"
      ]
    }
  }
}
```

Después de la inicialización, llame a **get_service_status**. Si el perfil previsto no tiene servicio de funcionamiento y desea iniciarlo, llame explícitamente a **start_service**. Un servicio recién iniciado utiliza un puerto asignado a OS por defecto; un servicio existente conserva su puerto. La guía de agente local y el catálogo de capacidad permanecen disponibles mientras se detiene el backend. Cerrar el cliente de MCP no detiene un servicio que comenzó explícitamente; detenerlo deliberadamente después de que el trabajo está terminado.

Deje que el cliente descubra las herramientas. Consulte **list_capabilities**, **describe_capability** y **get_agent_guide** o `openscience://agent/guide` antes de un flujo. Use los ID de recursos devueltos, no nombres supuestos. Los comandos CLI equivalentes son:

```bash
open-science tools list --json
open-science tools list setup --check-service --profile /absolute/path/to/profile --json
open-science tools describe doctor --json
open-science tools call get_agent_guide --json
```

`tools list` y `tools describe` consultan el catálogo; `--check-service` comprueba el servicio existente sin iniciarlo. `tools call` acepta un objeto JSON por la entrada estándar y puede realizar escrituras si la capacidad lo permite. Antes de reintentar, consulte el recibo original y el estado del Run. Cancelar la solicitud del cliente no cancela un Run aceptado: use **cancel_run**. Estas conexiones son servicios stdio locales, no URL MCP remotas.

El cliente actúa bajo los permisos existentes del perfil. Puede crear proyectos persistentes, cambiar la configuración y comenzar el trabajo que escribe archivos o incurre en costos de modelo. Las aprobaciones todavía pueden requerir acción en Open-Science. Inspeccione el estado actual después de un tiempo fuera antes de repetir una escritura. Cerrar el cliente o cancelar su solicitud no cancela la investigación aceptada: use **cancel_run** explícitamente. Vea el [herramienta MCP oficial y referencia de permiso](https://github.com/aipoch/open-science/blob/v1.4.5/packages/open-science/CLI.md#external-agents-through-mcp).

Para los comandos del paquete, siga [Importación y exportación de CLI](../guides/research-packages.md#local-package-transfer).

### Abrir una página en el navegador integrado {/* #builtin-browser */}

En Codex Desktop o Doubao Work, usa `open_in_builtin_browser` de Core MCP. Los ejemplos abren inicio, modelos, entornos Notebook y una sesión de proyecto. Envía un objeto por llamada y cambia ambos ID del último ejemplo.

- `{}`
- `{"section":"model"}`
- `{"section":"notebook"}`
- `{"projectId":"<id>","sessionId":"<id>"}`

`host_open_required` indica que el cliente aún debe abrir el enlace. El enlace de un solo uso da acceso a esta instancia local y caduca a los 60 segundos. Pásalo al navegador sin registrarlo, precargarlo ni compartirlo. Comprueba la pestaña. Sin navegador integrado, usa `open_setup` o `open_session` en el del sistema.

### Vídeos de investigación {/* #session-film */}

[Gestionar un vídeo de investigación desde la terminal](../guides/research-films.md#film-cli) · [SDK / MCP](api.md#film-api)

### Recuperación del paquete CLI {/* #mcp-installation-recovery */}

Si MCP sale con `Cannot find package '@modelcontextprotocol/sdk'`, o el CLI reporta `Missing @aipoch/open-science-<platform>`, reparar el cliente y su paquete de plataforma. Instala la versión actual con dependencias opcionales incluidas:

```bash
npm install --global --include=optional @aipoch/open-science@1.4.5
```

Para `startup_unconfirmed`, inspeccione `open-science status --config-root /absolute/path/to/profile --json`, ejecute `open-science start --no-open --config-root /absolute/path/to/profile` para leer el error de inicio real. Si el puerto ya está ocupado, compruebe qué perfil lo posee antes de detener cualquier cosa. Retry **list_projects** después de resolver la causa reportada. El descubrimiento de herramientas por sí solo no confirma un backend de trabajo.

## Mantenga un servicio funcionando para la automatización {/* #persistent-service */}

Uso `open-science start --no-open --json` en el perfil previsto antes de cerrar el escritorio si el trabajo CLI, navegador o SDK debe continuar. Desde v1.0.6 activa una sola ejecución persistente; las repeticiones no se acumulan. El comando simple `stop` desactiva esa ejecución persistente, pero el servicio continúa mientras haya una App conectada. Consulte los [resultados del ciclo de vida](server.md#lifecycle-commands) antes de tratar un exitoso comando stop como un servicio detenido.

## Trabajar con la biblioteca de literatura {/* #literature-library */}

Utilice el CLI contra el mismo perfil de funcionamiento que la aplicación de escritorio. `literature search` busca referencias ya en esa biblioteca; no es una consulta en línea de descubrimiento de papel.

```bash
open-science literature search "single-atom catalyst" --limit 20 --json
open-science literature show <item-id> --json
open-science literature styles
open-science literature format <item-id> --style apa --locale en-US
open-science literature lookup 10.1038/s41467-018-08136-3 --json
```

`lookup` contactos fuentes de metadatos; no importa un registro o descarga su PDF. Uso `literature add <identifier>` para guardar una referencia resuelta. Para archivos de bibliografía, previsualizar antes de comprometer:

```bash
open-science literature import ./references.bib --json
open-science literature import ./references.bib --commit --duplicates reuse --json
open-science literature link <item-id> --project "My project"
open-science literature status read <item-id>
```

Sin **--commit**, `import` sólo previsualizaciones. Los archivos compatibles incluyen BibTeX, RIS y NBIB. Las políticas duplicadas son `reuse`, `separate` y `fill-missing`. `link` asocia una referencia existente con un proyecto; no copia su PDF. Si una importación ahorra referencias pero la vinculación del proyecto falla, utilice los ID devueltos para volver a conectar en lugar de importar de nuevo.

Uso `literature collection create`, `collection add` y `collection remove` para organizar registros. `literature trash` mueve referencias a la basura; `literature restore` Los recupera. Compruebe los ID seleccionados antes de escribir. Las herramientas de biblioteca de lectura/escritura también están expuestas [MCP](#external-mcp); sus permisos y esquemas de entrada todavía se aplican.

## Agente predeterminado en una instalación limpia {/* #default-agent */}

v1.3.3 inicia una instalación CLI limpia con el agente Open-Science incorporado. Iniciar el perfil, iniciar el servicio e inspeccionar **Settings → Agent** en su espacio de trabajo web local; un agente externo SDK es opcional. Conecta un modelo antes de ejecutar una tarea. Las opciones de tiempo de ejecución configuradas existentes permanecen separadas de este predeterminado de instalación limpia. [Opciones de agente](../guides/frameworks.md#default-runtime).
## Trace one built-in Agent Run {/* #otel-traces */}

Configure el [OTLP receptor y detalle de captura](diagnostics.md#agent-tracing) del backend, luego opte explícitamente por una Ejecución:

```bash
open-science run --project <project-id> --prompt-file ./task.md --otel-traces --wait
```

`--otel-traces` también funciona al continuar con `--session <session-id>`. Activa el trazado para ese Run aunque el interruptor del proyecto esté apagado, sin cambiar las preferencias guardadas del proyecto ni de la sesión. Si se omite, se aplica el ajuste del proyecto en el momento de enviar el Run.

El host debe admitir `run-otel-traces`, usar el Agent integrado y tener una configuración de exportación válida. Un framework externo o la falta de configuración del receptor impiden preparar el Run. Tras el envío, un fallo de transferencia se registra en los diagnósticos de carga y el Run puede continuar. Compruebe la recepción por separado del resultado del Run.

## Inspeccione la superficie de control local ampliada {/* #local-controls */}

Utilice **list_capabilities**, luego **describe_capability** para los argumentos exactos de su versión instalada. v1.4.1 cubre la apertura de sesión y la historial de ramas, archivos de proyecto versionados y subidas, ejecuciones de Notebook y páginas de salida enmarcadas, configuración de proveedores y gestión de SSH-host. Lea la revisión de la rama actual antes de cambiar ramas y utilice IDs devueltos para llamadas posteriores.

Para un handoff de `.science`, siga [importación → Inspección → Fork autorizado](../guides/research-packages.md#cli-package-transfer). Para un cambio de instalación, ejecute el [actualización preflight](server.md#guarded-upgrade) antes de detener cualquier cosa. Las contraseñas de SSH pertenecen al impulso local oculto ofrecido por el handoff credential, no en chat, argumentos de comandos o registros.
