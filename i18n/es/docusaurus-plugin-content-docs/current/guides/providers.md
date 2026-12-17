---
title: "Proveedor y configuración del modelo local"
last_update:
  date: '2026-12-17'
---

import Screenshot from '@site/src/components/Screenshot';

import ToolOperationGroup from '@site/src/components/ToolOperationGroup';

# Proveedor y configuración del modelo local {/* #provider-and-local-model-setup */}

## Elija un método de acceso {/* #choose-an-access-method */}

![Opciones de modelos locales y en la nube de Open-Science v1.3.5](/img/open-science/v1.3.5/provider-picker.webp)

En **Settings → Model → Add provider**, elija una suscripción, API oficial, pasarela en la nube, preajuste local o **Custom Gateway**. Las opciones dependen del Agent activo. Use el preajuste correspondiente cuando exista y compruebe la compatibilidad del protocolo antes de guardar.

| Elección | Lo que necesitas | Verificación antes de continuar |
| --- | --- | --- |
| Suscripción de Codex | Un registro Codex compatible | Inspección de la `Codex authentication` elección; importando la autenticación de copias de acceso existentes en Open-Science |
| API oficial | Acceso al proveedor y al modelo elegido | Compruebe el proveedor, la región y la clave API cuando sea necesaria; Kilo también admite acceso anónimo |
| Puerta de enlace personalizada | Un punto final compatible, un ID de modelo exacto y una tecla API cuando sea necesario | Confirme el formato API y las características de modelo compatibles con el operador de la puerta de entrada |

Elija **Import existing Codex sign-in** para copiar un registro local de trabajo en Open-Science. La importación puede incluir una ruta de retroceso no secreta compatible; otra configuración global, Skills y sesiones permanecen separadas. Bajo **Advanced settings → Transport**, mantenga **Auto (recommended)** a menos que su conexión requiera un transporte diferente.

## Elija una región proveedor o un modelo de catálogo gratuito {/* #provider-regions */}

Para **SenseNova**, seleccione **China** o **Global** en el formulario del proveedor antes de elegir un modelo. Utilice la tecla API para esa región, revise la lista de modelos resultante, seleccione **Save**, y espere la validación de la conexión antes de que el cambio se cometa. Las regiones de conmutación pueden cambiar tanto el punto final como los modelos disponibles; un nombre clave o modelo de la otra región puede no funcionar.

Para pasarelas como **OpenRouter** o **OpenCode Zen**, seleccione un modelo gratuito sólo cuando se ofrece la entrada exacta para el marco activo. Utilice la cuenta y la credenciales requeridas por el servicio. Una entrada de catálogo libre no elimina los límites de uso o establece soporte para cada herramienta o entrada de imagen. No anexione `:free` a un ID de modelo arbitrario. Enviar una pequeña solicitud y comprobar el modelo devuelto y el resultado antes de usar la conexión para la investigación.

## Conectar una suscripción Codex existente {/* #connect-an-existing-codex-subscription-verified-procedure */}

1. Abre **Settings → Model → Add provider**.
2. Establecer **Provider type** a **Codex subscription**.
3. En **Codex authentication**, elija **Import existing Codex sign-in**. Esto requiere un registro usable en este ordenador. Copia la autenticación en el perfil de la aplicación; no importa sus otras sesiones Codex o Skills.
4. Seleccione **Save**. Espere mientras que la fila del proveedor muestra **Testing…**; una fila guardada sola no es el cheque de éxito.
5. Confirme **Connection verified** y **Autenticación importada en Open-Science** en la fila del proveedor. La interfaz liberada puede mostrar el nombre del producto sin un himno.
6. En **Main model**, seleccione un modelo de suscripción disponible. Por ejemplo, seleccione una entrada **gpt-5.6-sol** disponible si su cuenta lo ofrece. Compruebe el nombre del modelo y el proveedor juntos, especialmente cuando múltiples proveedores ofrecen modelos similares.
7. Abra un proyecto y envíe una solicitud encuadernada. Una prueba de conexión verifica la autenticación, mientras que una respuesta real verifica el camino de solicitud. Confirme la respuesta y cualquier solicitud de permiso de herramientas aparece en ese período de sesiones.

![Suscripción Codex verificada y modelo principal seleccionado](/img/open-science/walkthrough-2026-09-08/70-codex-subscription-connected.webp)

| Control de la capacidad de los proveedores | Utilízalo cuando | Verificación de éxito |
| --- | --- | --- |
| **Check Codex login** | La conexión guardada puede haber expirado. | El cheque pendiente se asienta en el estado verificado o fallido mostrado. |
| **Re-import Codex login** | Usted ha refrescado el registro externo y desea actualizar la copia de la aplicación. | La autenticación es importada y verificada de nuevo. |
| **Edit** | Necesita revisar la configuración de autenticación o transporte. | Seleccione Guardar y esperar a una validación exitosa antes de que se cometa la edición. |
| **Delete** | Un proveedor no utilizado debe ser eliminado. | La disponibilidad depende de si el proveedor sigue siendo necesario; una dependencia activa puede prevenir la eliminación. |

Si la importación reporta que falta un inicio de sesión Codex respaldado por archivos, regístrese a través del flujo Codex compatible y vuelva a iniciar **Re-import Codex login**. Un login celebrado sólo en una tienda credencial externa no es necesariamente un archivo importable.

No interprete **Testing…** como fallo, o **Connection verified** como prueba de que cada modelo y herramienta lista puede funcionar. Si la importación falla, complete el flujo de señalización Codex compatible y reingrese; no pega la autenticación JSON en un aviso o documentación.


El agente de tiempo de ejecución maneja el trabajo; el proveedor del modelo suministra el modelo. Instalar Codex no conecta automáticamente a un proveedor. En la configuración de primera vez, esta página sigue el tiempo de ejecución del agente. Después de la configuración, abra **Settings → Model** para administrar el acceso de los proveedores.

## Actualizar o eliminar una credencial API {/* #update-or-remove-an-api-credential */}

Después de cambiar una clave en el servicio, encuentre su proveedor en **Settings → Model**, seleccione **Edit**, introduzca el reemplazo en **API key**, y seleccione **Save**. Dejar este campo en blanco mantiene la clave existente; no lo aclara. La conexión se prueba antes de que se cometa la edición. Si la autenticación falla, compruebe el punto final, la cuenta que la clave pertenece, y su validez antes de volver a iniciar.

Después de **Connection verified**, complete una pequeña solicitud con ese proveedor. Retire un proveedor no utilizado con **Delete**, comprueba su nombre en la confirmación. La eliminación de la configuración de la aplicación no revoca la clave en el servicio.

## Puerta de entrada personalizada: cada campo visible {/* #custom-gateway-every-visible-field */}

![Errores de campo obligatorio en el formulario de entrada personalizado](/img/open-science/walkthrough-2026-09-08/08-model-required-fields.webp)

Empieza seleccionando `Custom Gateway`. Cambiar el tipo de proveedor puede preservar el nombre de la pantalla de la selección anterior, así que revise el nombre en lugar de asumir que fue reajustado.

| Campo o control | Entrada y comportamiento |
| --- | --- |
| `Provider type` | Selecciona la familia proveedora y cambia la forma visible |
| `Name` / `Provider name` | Nombre de la pantalla opcional, como `Research gateway`; no un identificador modelo |
| `Base URL` | Dirección base obligatoria. Prefiera HTTPS. HTTP remoto validado se admite para proveedores personalizados, con aviso de texto sin cifrar y acceso Agent/Notebook compartido al guardar. Use la dirección real del operador. |
| `API format` | Seleccione Compleciones de Chat, Mensajes o Respuestas; la ruta mostrada ayuda a identificar el protocolo correspondiente |
| `API key` | Requerido para pasarelas remotas; opcional para una puerta de vuelta local que no necesita autenticación. Ingrese una verdadera credencial si su servidor local requiere uno |
| Ojo `Show API key` | Toggles visibilidad of the current key input; mantenerlo escondido antes de capturar o compartir la pantalla |
| `Model` | Identificador de modelo exacto requerido aceptado por el punto final; la captura de pantalla `demo-model` es sólo un marcador de posición |
| `Context window` | - Limitación del contexto del modelo facultativo; solicitudes en blanco del proveedor por defecto |
| Context presets | `32K`, `64K`, `128K`, `200K`, `256K`, `1M`; seleccionando `128K` rellenos `128000` |
| `Advanced settings` | Expande o desploma la capacidad y los campos de límite de token |
| `More information` (`i`) | Abre ayuda contextual junto a la etiqueta asociada |
| `Back` | Regresa al agente a tiempo de ejecución; el mago posee el borrador de forma para sobrevivir navegando de nuevo |
| `Test & continue` | Valida los campos requeridos, luego prueba al proveedor antes de comprometer la configuración válida; anticipos después de una validación aplicable exitosa |

Los tres formatos API mostrados en el menú son:

- **Compleciones de chat** — `/v1/chat/completions`.
- **Messages** — `/v1/messages`.
- **Respuestas** — `/v1/responses`.

Estas son opciones de protocolo, no instrucciones para anexar cada ruta lista a la URL Base. Una puerta de entrada puede soportar un formato sin apoyar a los demás.

<ToolOperationGroup>
<summary>Campos avanzados y controles condicionales</summary>

Para HTTP remoto, lea el aviso, valide y guarde el proveedor. Si falta el destino en la lista permitida, revíselo y guárdelo de nuevo. [Alcance y revocación](network.md#model-destinations).

### Campos avanzados y controles condicionales {/* #advanced-fields-and-conditional-controls */}

| Campo o control | Cómo configurarlo |
| --- | --- |
| `Image input` | Permite sólo si tanto la puerta de entrada como el modelo seleccionado aceptan contenido de imagen |
| `Thinking mode` | Permitir sólo si la puerta de entrada/modelo acepta los controles de pensamiento o esfuerzo |
| `Supported effort levels` | Aparece con el pensamiento habilitado; seleccionar los niveles realmente soportados, en lugar de inferirlos de un nombre modelo |
| `Reasoning request format` | Aparece para las compleciones de chat con el pensamiento habilitado; seleccionar cómo la puerta de entrada espera parámetros de esfuerzo |
| `Maximum input tokens` | - El límite de entrada independiente; en blanco utiliza el proveedor predeterminado. Presets: 32K, 64K, 128K, 200K, 256K, 1M |
| `Maximum output tokens` | Límite de salida independiente opcional. Presets: 4K, 8K, 16K, 32K, 64K, 128K |

Permitir **Thinking mode** para configurar los niveles de esfuerzo soportados. Para **Compleciones de chat**, también seleccione el formato de solicitud de razonamiento soportado por su punto final. Estas declaraciones deben coincidir con las capacidades API del proveedor.


</ToolOperationGroup>

### Prueba la configuración de la puerta de entrada {/* #reproduce-the-form-walkthrough */}

1. Seleccione la puerta de entrada personalizada y amplíe los ajustes avanzados.
2. Introduzca la URL de la base y el ID de modelo exacto suministrado por el operador de la puerta de entrada, más una tecla API cuando sea necesario. Faltando campos requeridos producen errores en línea y lo mantienen en esta página.
3. Introduzca un nombre de pantalla reconocible. Para una conexión real, introduzca el punto final real y el modelo suministrado por su proveedor; Los propietarios de lugares de demostración no pueden pasar una prueba de conexión.
4. Elija un preset contextual y confirme el valor numérico.
5. Permitir el modo de pensamiento sólo cuando se admite, luego inspeccionar los campos de esfuerzo recientemente visibles. Cambiar el formato API puede cambiar los campos disponibles.
6. Si se requiere una llave, ingrese en privado y manténgalo oculto. Seleccione `Test & continue` cuando esté listo para una solicitud de proveedor.
7. Espera el resultado. `Testing connection…` indica la validación pendiente; los clics repetidos están deshabilitados. Los flujos de suscripción usan `Sign in & continue`, `Waiting for sign-in…`, y `Cancel sign-in` cuando corresponda.

## Conectar un modelo local {/* #connect-a-local-model-endpoint */}

<p className="example-label"><strong>Ejemplo</strong> Conectar un modelo Qwen local a través de Ollama</p>

El servidor local de modelos se ejecuta por separado de Open-Science. Para una conexión nueva, use el [preajuste correspondiente](#gateway-local-presets). El ejemplo siguiente conserva la configuración **Custom Gateway** con Ollama y OpenCode. Instalar un intérprete Python Notebook no instala un servidor de modelos.

### Iniciar el servidor y descargar el modelo {/* #start-the-server-and-download-the-model */}

Instala [Ollama](https://ollama.com/download), y luego inicia un servidor de pruebas solo local en un terminal:

```sh
OLLAMA_HOST=127.0.0.1:11435 OLLAMA_CONTEXT_LENGTH=32768 ollama serve
```

Mantén la terminal abierta. En otro terminal, descargar el modelo a ese servidor:

```sh
OLLAMA_HOST=127.0.0.1:11435 ollama pull qwen3:0.6b
```

Espera a que la descarga termine. Si el servidor está funcionando pero el modelo solicitado está ausente, Open-Science puede informar **Test failed: the configured model was not found.** Terminar la descarga, confirmar el ID del modelo exacto, y seleccionar **Test connection** de nuevo.

### Introduzca la configuración del proveedor {/* #enter-the-provider-settings */}

Abrir **Settings → Model → Add provider** y entrar:

| Campo | Este ejemplo de conexión local |
| --- | --- |
| Tipo de proveedor | Puerta de enlace personalizada |
| Nombre | Local Qwen demo |
| URL base | `http://127.0.0.1:11435` |
| Formato API | Compleciones de chat (en inglés)`/v1/chat/completions`) |
| Clave API | Deja en blanco para este punto final de retroceso no autenticado; utilizar la credencial real para una puerta de entrada autenticada |
| Modelo | `qwen3:0.6b` |
| Ventana de contexto | `32768`, coincidiendo con el servidor en ejecución |
| Ajustes avanzados → Tokens de salida máximo | `4096` |
| Introducciones de imagen / Modo de pensamiento | Apagado para este cheque de conexión |

![Dirección de modelo local, formato API e ID de modelo exacto](/img/open-science/non-workflow-completion/08-local-provider-form.webp)

El formulario añade `/v1`. Un servidor de bucle local (`localhost`, `127.0.0.1`, `[::1]`) sin autenticación puede omitir la clave API. Los remotos aún requieren clave. Prefiera HTTPS; guardar HTTP remoto tiene un [efecto de acceso compartido](network.md#model-destinations). Elija el formato API compatible.

Establece un presupuesto de salida que deja espacio para la historia de entrada y conversación. OpenCode se reserva un presupuesto de salida cuando este campo está en blanco; una gran reserva puede causar compactación repetida en una pequeña ventana de contexto. La ventana de contexto declarada también necesita coincidir con la asignación del servidor modelo. Cambiar el formulario por sí solo no cambia la configuración de tiempo de ejecución de Ollama.

### Seleccione un agente compatible y compruebe una respuesta {/* #select-a-compatible-agent-and-check-a-reply */}

En **Settings → Agent**, instale **OpenCode → App-managed download** si falta, seleccione su tarjeta y confirme **Switch**. Volver a **Model** y seleccionar el modelo local. Comience una nueva conversación con una breve solicitud de conexión solo antes de utilizarla para la investigación. Revise que la solicitud termina en realidad; un proveedor ahorrado o una prueba de conexión exitosa por sí solo no establece un razonamiento científico confiable, uso de herramientas o soporte de imagen.

El cheque de conexión completado con **Modelo local conectado.** utilizando el endpoint local configurado y OpenCode. Verifica una solicitud de texto, no un análisis biomédico.

![Completo de conexión modelo local](/img/open-science/non-workflow-completion/09-local-model-reply.webp)

Mantenga el servidor funcionando mientras utiliza el modelo. Para un agente en otro host, `localhost` se refiere a ese host. Un navegador que llega a un punto final no prueba que el Agente puede alcanzarlo.

### Compruebe una llamada de herramienta real {/* #check-an-actual-tool-call */}

<p className="example-label"><strong>Ejemplo</strong> Verifique la llamada de la herramienta Notebook de un modelo local</p>

Después de confirmar una conexión, utilice una pequeña tarea con un resultado conocido para probar el camino de la herramienta. Pida al agente que ejecute esto a través del Python Notebook en lugar de regresar a la aritmética mental:

```python
print(8664 + 18515)
print((8664 + 18515) == 27179)
```

Estos son los números de cuenta cero de la primera muestra GSE60450 y detectados. Inspeccione el código propuesto en el panel de permisos, apréguelo, luego abra **Notebook** y verifique **27179 / Verdadero**.

![Código Notebook y salida real de una llamada de herramienta local](/img/open-science/priority-completion/21-local-model-python-result.webp)

`qwen2.5:7b` local completó esta llamada a través del marco Codex y un punto final local de Compleciones de Chat. En su propuesta inicial se hacía referencia a un módulo de ayuda no disponible; el cheque tuvo éxito después de disminuir esa propuesta y especificar el código libre de dependencia arriba. Esto verifica una operación de herramientas atada, no una planificación confiable de un análisis RNA-seq completo o comportamiento equivalente bajo otro marco de Agente.

## Si la configuración no avanza {/* #if-setup-does-not-advance */}

| Síntoma | Siguiente verificación |
| --- | --- |
| Mensajes de campo obligatorio | Completar los campos mencionados; un solo nombre de la pantalla es insuficiente |
| Almacenamiento de clave seguro no disponible | Desbloquear o autorizar la bóveda credencial del sistema operativo; las teclas no se pueden guardar hasta que esté disponible |
| Fallo de conexión/authenticación | Verifique la credencial, el endpoint, el formato y el acceso al modelo específico |
| Proveedor cambiado durante las pruebas | Revisar el proveedor actual y probar de nuevo; un resultado superseded no debe completar la configuración |
| Inscripción cancelada | Comience de nuevo cuando esté listo; cancelación no es una conexión exitosa |
| Tiempo de ejecución instalado pero sin proveedor utilizable | Finalización de la conexión modelo; instalación de tiempo de ejecución y autorización del proveedor son separados |

### Búsqueda de error HTTP {/* #http-error-lookup */}

Para 400, 401, 403, 404, 429 o 5xx, use el [Mesa de solución de problemas HTTP](troubleshooting.md#http-errors-400-403-429-and-5xx). Mantenga el servicio de respuesta y su mensaje detallado con el código de estado.

Fuente: [ProveedorForm.tsx](https://github.com/aipoch/open-science/blob/v0.26.0/src/renderer/src/pages/settings/ProviderForm.tsx), [ProveedorStep.tsx](https://github.com/aipoch/open-science/blob/v0.26.0/src/renderer/src/pages/onboarding/ProviderStep.tsx).

## Guardar un cambio de proveedor en v0.31.0 y más tarde {/* #validated-provider-save */}

Las ediciones del proveedor se prueban antes de que se cometan. Seleccione **Save**, espere el resultado de la conexión y confirme el éxito antes de cerrar el formulario. Una prueba fallida no reemplaza una configuración ahorrada de trabajo. Si se rechaza una conexión previamente guardada durante una solicitud, se actualiza su disponibilidad; verifique el punto final y credencial, y luego vuelva a probar. **Conversation models**, **Classification models** y **Local capabilities** tienen diferentes propósitos; ver [configuración del modelo](models.md#classification-models).

## StepFun y selección de la región {/* #stepfun-regions */}

Elija **StepFun** o **Step Plan**, confirme la región y las credenciales requeridas, luego inspeccione su catálogo modelo. v1.4.1 predetermina nuevas opciones al modelo **Step 5** lanzado, con contexto 1M, salida máxima de 64K, entrada de imagen y cinco esfuerzos de razonamiento. **Step-5 Preview** sigue siendo una opción independiente. El acceso real y las capacidades utilizables dependen de la cuenta, el punto final y el Agent activo.

Guardar y comprobar la conexión antes de elegirla en una conversación. Las configuraciones existentes de los proveedores conservan su punto final anterior; actualizar la aplicación no cambia su región o modelo Main.

## Actualización de catálogos de proveedores {/* #provider-catalog-updates */}

El catálogo v0.33.0 añade modelos **Xiaomi MiMo v2.6** y **xAI Grok 4.7**, y refresca **OpenCode Zen** y **Vamos.**. Nuevas configuraciones MiMo por defecto a `mimo-v2.6-pro`; las opciones v2.5 existentes siguen disponibles. Grok 4.7 se convierte en el nuevo predeterminado de xAI, mientras que los IDs anteriores del modelo siguen en la lista.

Seleccione el modelo exacto ofrecido para su agente activo, revise sus opciones de entrada y razonamiento, y ejecute una pequeña solicitud. Un defecto de catálogo no cambia el modelo en cada sesión existente o garantiza que su cuenta tiene acceso. Codex puede permanecer Main mientras configura un [Servicio de clasificación](models.md#classification-models) por separado.

## Nuevas opciones de catálogo {/* #catalog-models */}

Selecciona **GPT-6.3 Astra** con una clave API de OpenAI o cualquiera de los dos métodos de acceso a la suscripción Codex. Admite 1.050.000 tokens de contexto y hasta 128.000 de salida. Elige el nivel de razonamiento entre **low / medium / high / xhigh / max**. El modelo predeterminado de OpenAI no cambia.

Los catálogos de proveedores v0.33.1 añaden **GPT-6** y **Claude Opus 5.5**. Abra la lista de modelos del proveedor y elija una entrada apoyada por el marco activo y su cuenta. La presencia del catálogo no otorga acceso o cambia el modelo Main guardado. Validar al proveedor y enviar una pequeña solicitud antes de utilizar un modelo cambiado para la investigación.

**MiniMax M3.1 Flash** es el modelo multimodal liberado con un contexto 1M-token, disponible en ambas regiones de MiniMax. Elija la región que emitió su llave, seleccione el modelo y pruebe la configuración guardada. v1.0.2 corrige su conexión integrada a través de Codex. **Claude Sonnet 5.5** permanece en el catálogo del proveedor. Seleccionar una entrada de catálogo no reemplaza automáticamente el modelo principal guardado.

v0.34.1 añade **gpt-6.1-sol** al catálogo modelo Codex. Seleccione explícitamente en el selector modelo, luego envíe una pequeña solicitud para confirmar el acceso a la cuenta. Actualizar la aplicación no reemplaza automáticamente el modelo Main guardado.

v0.35.0 amplía el catálogo **OpenCode Zen** y añade soporte de clasificación Jev. Revise el selector de función específica: un modelo disponible para una tarea de clasificación no es automáticamente el modelo Main. Mantenga su proveedor Main configurado a menos que cambie deliberadamente; La configuración de clasificación está cubierta en [Modelos](models.md#classification-models).

### MiniMax M4 {/* #minimax-m4 */}

Las conexiones nuevas usan **MiniMax M4** por defecto. Comprueba la región y el modelo guardado. M4 admite un millón de tokens de contexto, imágenes y cinco niveles de razonamiento. El Agent integrado también admite vídeo con M4.

## Añadir Requesty {/* #requesty */}

1. Abre **Settings → Model → Add provider**.
2. En **Provider type**, elija **Requesty** bajo **Official API**. Esta entrada incorporada proporciona su punto final; a No se requiere una URL de gateway personalizado.
3. Comprueba **Name** e introduce tu tecla Requesty en **API key**. **Obtener una clave API** abre la página de gestión clave de Requesty. Mantén la llave oculta.
4. Revise **Supported models**, luego seleccione **Test connection** o **Save** y espere la validación. Una llave perdida deja estos controles indisponibles.
5. Después de que el proveedor se guarda con éxito, seleccione un modelo ofrecido en el selector de modelo previsto y envíe una pequeña solicitud. Revise la respuesta real antes de iniciar la investigación.

![Requesty seleccionado en el formulario oficial del proveedor, mostrando la llave API necesaria y los modelos compatibles](/img/open-science/v0351/requesty-form.webp)

Requesty utiliza `https://router.requesty.ai`; el agente activo determina qué protocolo y modelos compatibles se ofrecen. El acceso y la cuota dependen de la cuenta Requesty. Añadiendo a este proveedor no reemplaza automáticamente el modelo Main guardado. v0.35.1 también actualiza el catálogo OpenRouter; use el picker actual en lugar de copiar un ID modelo de una vieja captura de pantalla.

## Recuperar una conexión modelo {/* #credential-recovery */}

Use la acción de recuperación adjunta a una credencial caducada o inválida, actualice la entrada correcta del proveedor, y luego pruebe antes de volver a la misma sesión. El Compositor está bloqueado sólo mientras la recuperación requiere su acción. Preserve el borrador y compruebe si el giro anterior sigue funcionando antes de reenviar. Para los modelos de suscripción de Codex, el uso de contexto refleja la capacidad reportada del modelo seleccionado; puede diferir de una estimación más antigua.

## Seleccione Kimi K3.1 Pro {/* #kimi-k31 */}

v1.0.3 adds Kimi K3.1 Pro models to the provider catalog. Open the intended provider's model picker and select an available entry, then test the connection. Model availability still depends on the active Agent framework, endpoint and account; a catalog entry alone does not establish access.

## Utilice una suscripción a Codex con el agente incorporado {/* #builtin-codex-subscription */}

En v1.2.1, **Open-Science Agent** soporta tanto una entrada de Codex importada como una cuenta firmada a través de Open-Science for Main y Subagent. El separado **Codex** tiempo de ejecución sigue disponible; cambiar el tiempo de ejecución es opcional.

1. In **Settings → Model → Conversation models**, añadir o abrir **Codex subscription** y completar el registro ofrecido o el cheque existente. Si no se encuentra ningún login, inicia sesión a través de la acción de recuperación de ese proveedor.
2. Después de terminar las tareas activas, elija el marco previsto **Settings → Agent**. Esta configuración se aplica en todos los proyectos.
3. Seleccione el proveedor de Codex y modelo para Main. Para **Subagent**, uso **Same as main model** o una opción fija compatible cuando sea necesario.
4. Enviar una solicitud corta y comprobar la respuesta real antes de iniciar la investigación. Detección de entrada importada, configuración guardada y ejecución exitosa son estados separados.

El catálogo Antrópico también incluye **Claude Fable 5.2** con una ventana de contexto 1M. Las entradas del catálogo no conceden acceso a la cuenta o reemplazan automáticamente a Main.


## Conectar una suscripción a CodeBuddy regional {/* #codebuddy-subscription */}

Utilice el tiempo de ejecución CodeBuddy al elegir una suscripción a CodeBuddy. En **Settings → Model**, seleccione la cuenta **CodeBuddy (China)** o **CodeBuddy (International)**. La elección regional debe coincidir con la suscripción que pretende utilizar.

Elija la conexión de inicio existente compatible o el flujo de registro del navegador mostrado por el formulario. Para un login existente, accede al sitio seleccionado en CodeBuddy CLI y luego usa **Connect**. Un perfil de WorkBuddy solo no es el registro obligatorio de CodeBuddy CLI. Para el registro del navegador, termine el flujo de cuenta y vuelva a Open-Science.

Espera la verificación de conexión y los modelos descubiertos de la cuenta. Seleccione un modelo disponible y envíe una solicitud corta antes de una tarea más larga. Si el sitio o el registro es incorrecto, corregir esa conexión de cuenta y refrescarlo; una fila de proveedor ahorrado no prueba que un modelo es accesible.

### Conectar CodeBuddy en la configuración inicial {/* #codebuddy-welcome */}

En la tarjeta **CodeBuddy**, elige el sitio de tu cuenta (**CodeBuddy (China)** / **CodeBuddy (International)**). Si no existe la CLI, Open-Science instala el entorno gestionado desde el registro npm configurado. Inicia sesión en la CLI de CodeBuddy. Se configuran el agente, la suscripción y el modelo predeterminado. Solo CodeBuddy puede usar la suscripción.

## Conectar una cuenta de Team {/* #lab-account */}

Lab ahora se llama **Team**. Tras actualizar, vuelve a introducir la dirección del servidor e inicia sesión una vez. Los casos y Skills siguen en el mismo servidor.

En el equipo que ejecuta Open-Science, abre la aplicación de escritorio o la [web local](../reference/server.md#local-web-tools). En **Settings → Team → Connection** introduce la dirección de tu organización en **Server address**, pulsa **Test connection** y después **Save**. Elige **Sign in with browser**. Mantén abierta la página de origen y vuelve a ella tras autorizar el acceso. Las sesiones web remotas no permiten este inicio de sesión.

<Screenshot src="/img/open-science/v143/team.webp" alt="Dirección de Team y prueba de conexión en la web local" width={1440} height={1000} windowBounds={[240, 156, 960, 323]} href="/docs/img/open-science/v143/team.webp" linkLabel="Dirección de Team y prueba de conexión en la web local" />

Compruebe la cuenta, asignado **Modelos** y **Uso**. Seleccione un modelo de Team disponible en los controles del modelo y envíe una pequeña solicitud. **Refresh models** actualiza la lista asignada; una lista vacía significa que esta cuenta no tiene modelos asignados de Team, no que sus otros proveedores desaparecieron.

Las solicitudes a modelos de Team pasan por tu servidor Team. Consulta [cómo compartir casos en Team](research-packages.md#organization-cases).

[Compartir referencias con el equipo](library.md#team-literature) · [Datos de revistas y estilos de cita del equipo](journal-datasets.md#team-styles)

## Refrescar los modelos de un proveedor {/* #refresh-models */}

En **Settings → Model**, agregue o edite un proveedor oficial. Bajo **Supported models**, elija **Refresh model list** cuando se ofrezca. Introduzca la tecla API requerida, región y cualquier parámetro de catálogo primero. Compruebe la lista devuelta, ahorre la configuración del proveedor previsto, a continuación, seleccione un modelo Main disponible y enviar una pequeña solicitud.

Un refresco fallido mantiene la lista anterior. Lea el error específico: el acceso al catálogo puede necesitar un permiso diferente, una clave regional válida, un parámetro completo del espacio de trabajo, o una reingresación posterior después de un límite de tarifas. El descubrimiento del catálogo no confirma que cada modelo listado puede responder a las solicitudes. Si el proveedor no admite la actualización en línea, utilice su lista de paquetes o un punto final personalizado correctamente configurado.

![Refrescar los modelos de un proveedor](/img/open-science/v1.3.1/provider-model-refresh.webp)

## Conectar Kilo Gateway con o sin llave {/* #kilo */}

1. Abra **Settings → Model → Add provider** y seleccione **Kilo Gateway**.
2. Introduzca su API key si desea usar su cuenta de Kilo. Para el acceso anónimo, deje el campo vacío y seleccione **Refresh model list**. La consulta contacta con Kilo sin credenciales de cuenta y muestra los modelos disponibles para esa conexión. La disponibilidad y los límites pueden cambiar.
3. Revise **Supported models** y seleccione **Save**. Compruebe **Main model** y elija el proveedor y el modelo que desea usar.
4. Envíe una solicitud breve y compruebe que termina antes de investigar. Actualizar el catálogo no prueba la inferencia ni garantiza herramientas, entrada de imágenes o uso gratuito ilimitado.

En **Model provider**, **Skip** añade Kilo Gateway sin API key y continúa a Notebook runtime. Después, **Main model** puede mostrar `kilo-auto/free`. Antes del primer mensaje, abra **Settings → Model**, compruebe el proveedor y el modelo seleccionados y elija la conexión deseada, como Codex subscription. Skip no prueba la inferencia. La actualización conserva las credenciales y la elección de Main existentes.

Las consultas y los materiales enviados a un modelo Kilo llegan al servicio de Kilo. Una consulta de catálogo sin clave también utiliza la red. Si falla la actualización, se conserva la lista anterior. Revise el error y vuelva a intentarlo; no invente identificadores de modelo.

![Kilo Gateway: API key optional and refreshed model catalog](/img/open-science/v1.3.3/kilo-catalog.webp)
## Opciones de razonamiento CodeBuddy Refresh {/* #codebuddy-reasoning */}

CodeBuddy descubre los esfuerzos de razonamiento apoyados por cada modelo durante el inicio de sesión y el actualización de modelo-catalog. Abra el proveedor conectado en **Settings → Model**, utilice **Refresh model list**, luego seleccione el modelo indicado. Su recolector de esfuerzo ofrece sólo los niveles reportados para ese modelo; cambiar modelos puede cambiar las opciones disponibles. Si las opciones esperadas están ausentes, compruebe la conexión y refresque en lugar de asumir que cada modelo soporta el mismo nivel.

El catálogo oficial Zhipu también incluye **GLM-5.4** en v1.3.4. Refrescar el catálogo de ese proveedor y comprobar el modelo disponible en su cuenta. Un modelo listado todavía necesita acceso compatible y una solicitud exitosa.

## Pasarelas en la nube y preajustes locales {/* #gateway-local-presets */}

1. Abra **Settings → Model → Add provider**, busque el servicio y selecciónelo. Las suscripciones aparecen primero; su disponibilidad depende del Agent activo.
2. Para la nube, complete los campos de la tabla. Mantenga las credenciales ocultas y compruebe el destino antes de guardar.
3. Inicie por separado el servidor local y elija **Ollama**, **LM Studio**, **llama.cpp**, **vLLM** o **Magpie**. Verifique **Base URL**. Elegir un preajuste no instala software ni descarga modelos.
4. Use **Refresh model list** cuando esté disponible. Revise el ID exacto, nombre visible, ventana de contexto y opciones de razonamiento. La detección enumera lo que informa el servidor; no garantiza que todos los modelos funcionen con el Agent.
5. Seleccione **Save**, espere la validación y elija el modelo para el rol deseado. Pruebe una solicitud pequeña antes de investigar. Añadir un servicio no exige reemplazar un modelo principal Codex que ya funciona.

| Servicio | Campos que debe comprobar |
| --- | --- |
| Cloudflare AI Gateway | **Connection mode**, **Account ID**, **Gateway ID** y token adecuado. REST requiere Workers AI Read; Anthropic Messages requiere AI Gateway Run y credenciales almacenadas o Unified Billing |
| AWS Bedrock | **Region**, **API format**, credencial API Bedrock e ID de modelo o perfil de inferencia disponible en esa región. No es un formulario para el par de clave de acceso y clave secreta de AWS |
| Microsoft Foundry | **Azure resource name or endpoint**, formato API correspondiente, credencial del recurso e ID del modelo desplegado |
| Vectrust | **Endpoint**, **API format**, credencial y modelo compatible con esa ruta |
| Preajustes locales | Dirección real, ID de modelos y autenticación requerida. La dirección de bucle local corresponde al equipo que ejecuta el backend Open-Science |

Las solicitudes dirigidas por una pasarela en la nube se envían a ese servicio. Un preajuste local también usa la dirección configurada; un servidor en otro equipo no se ejecuta en su dispositivo. Si el modelo no está disponible, lea la causa y resuelva el requisito antes de reintentar.

Para **Magpie**, inspeccione las capacidades devueltas por su catálogo modelo: tamaño de contexto, salida máxima, esfuerzo de razonamiento y entrada de imagen puede diferir por modelo. No infiere esas capacidades del nombre preestablecido. Guardar/prueba la conexión real y verificar el modelo seleccionado antes de enviar trabajo.
