---
title: "Configuración de primera vez"
last_update:
  date: '2026-12-17'
---


# Configuración de primera vez {/* #first-time-setup */}

Desde v1.4.0: **bienvenida → conexión del proveedor → confirmación**. Elija carpeta, Agent y Notebook en **Advanced options** solo si necesita configurarlos antes de empezar; también podrá cambiarlos después.

## Bienvenida y conexión {/* #welcome */}

1. Espere a que termine la animación de **Welcome to Open-Science.** y pulse **Next**.
2. En **Bring the AI you already use.**, elija un proveedor. Para Codex, use **Import existing Codex sign-in** o **Sign in with Open-Science**. Pase el puntero o enfoque la tarjeta para mostrar sus acciones. Espere si aparece preparación del runtime.
3. Para API, use **Have an API key?** y el campo específico de clave. Otros proveedores están en **Advanced mode**. No incluya credenciales en capturas ni conversaciones.
4. Tras conectar correctamente, compruebe el proveedor en **You’re ready to explore.** y pulse **Start exploring**. Revise el modelo principal antes de la [primera petición](first-project.md).

Para una suscripción regional elige la tarjeta **CodeBuddy** y consulta [Conectar CodeBuddy en la configuración inicial](providers.md#codebuddy-welcome).

![Conectar un proveedor en el primer inicio](/img/open-science/v1.4.0/onboarding-connect.webp)

Corrija cualquier error mostrado y vuelva a intentar la conexión. Un proveedor guardado o Agent activo no demuestra inferencia correcta. [Autenticación](providers.md).

## Opciones avanzadas {/* #1-environment */}

**Advanced options** abre **Data location → Agent runtime → Model provider → Notebook runtime**. Las comprobaciones del entorno siguen siendo necesarias, pero ya no son la primera página del recorrido habitual. Resuelva el requisito indicado de almacenamiento, credenciales del sistema o runtime y vuelva a comprobar. Esto no sustituye la prueba del modelo.

## Ubicación de datos {/* #2-data-location */}

Con **Browse…**, elija una carpeta principal estable y compruebe la ruta administrada completa. Artefactos, Notebooks y entornos usan esa ubicación; ajustes e historial permanecen en configuración. **Continue** conserva la ruta actual. Un cambio requiere **Restart to set up your data?**: **Restart** lo aplica y reanuda el proceso; **Keep default** lo descarta. No mueva carpetas internas manualmente. [Almacenamiento](storage.md).

### Adoptar una carpeta de datos existente {/* #adopt-an-existing-data-folder */}

Una carpeta reconocida puede adoptarse sin mover sus archivos. Revise el destino antes de reiniciar y abra archivos representativos después. No se importan los ajustes, la base de conversaciones ni las credenciales de otra instalación.

### Recuperar cuando la ubicación no puede ser salvada {/* #recover-when-the-location-cannot-be-saved */}

Con **EACCES: permission denied**, revise la ruta del error: la carpeta de configuración también debe permitir escritura. Restaure el acceso, reintente o use **Use default location instead**. Compruebe la ruta efectiva antes de otra migración.

## Entorno de ejecución del agente {/* #3-agent-runtime */}

El **Open-Science Agent** integrado viene incluido y es el predeterminado. Compruebe **Active** y los requisitos, y pulse **Continue**. Use **Re-detect** tras resolver un problema. Codex, Claude Agent, OpenCode, CodeBuddy y Pi son alternativas externas opcionales; espere su instalación o detección. **Active** no confirma la conexión del modelo. [Agents](frameworks.md).

![Agent integrado en opciones avanzadas](/img/open-science/v1.4.0/onboarding-agent.webp)

## Proveedor de modelo {/* #4-model-provider */}

En **Model provider**, elija proveedor, complete autenticación o campos API y use **Test & continue** o la acción de inicio de sesión. Una conexión existente puede ofrecer **Continue**. Corrija los errores antes de avanzar. **Codex subscription** funciona con el Agent integrado sin exigir cambiar al Agent Codex independiente.

## Entorno de ejecución de Notebook {/* #5-notebook-runtime */}

**Notebook runtime (optional)** permite configurar Python/R o dejar la preparación del Python administrado para el primer uso. Si hay una instalación en curso, espere o cancélela antes de salir. **Finish** abre la confirmación y **Start exploring** entra al espacio de trabajo. Prepare los [runtimes](runtimes.md) necesarios antes de ejecutar código.

## Lista final de verificación de configuración {/* #final-setup-checklist */}

Revise proveedor, modelo principal, Agent preparado y carpeta de datos. Para código, revise también Notebook. Envíe una petición pequeña e inspeccione su resultado real; completar la configuración no valida un flujo científico.

## Cambiar la configuración más tarde {/* #change-the-setup-later */}

Cambie estas opciones en **Settings → Model**, **Agent**, **Runtimes** y **Storage** sin repetir el primer inicio.

## Referencia de origen {/* #source-reference */}

[Configuración de v1.4.0](https://github.com/aipoch/open-science/blob/v1.4.0/src/renderer/src/pages/onboarding/OnboardingWizard.tsx).

## Comprobar el modelo después de Skip {/* #skip-provider */}

**Skip to access free Kilo models.** guarda acceso gratuito a Kilo Gateway y completa la configuración sin probar inferencia. Si falla, reintente o abra **Advanced options**. Antes de una petición, revise **Settings → Model → Main model** y seleccione su conexión, como Codex subscription. [Kilo Gateway](providers.md#kilo).
