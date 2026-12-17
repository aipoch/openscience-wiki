---
title: "First-time setup"
last_update:
  date: '2026-12-17'
---


# First-time setup

From v1.4.0, a new installation follows **Welcome → connect a provider → ready to explore**. Use **Advanced options** only when you want to choose a data folder, Agent or Notebook environment before entering the workspace. Those settings remain available later.

## Welcome and connect {/* #welcome */}

1. On **Welcome to Open-Science.**, wait for the animation to finish, then select **Next**.
2. On **Bring the AI you already use.**, choose your provider and its available authentication method. For Codex, use **Import existing Codex sign-in** if this computer is already signed in, or **Sign in with Open-Science** to authenticate. Hover over or focus a provider card to reveal its actions. Wait if runtime preparation is shown.
3. For API access, choose **Have an API key?**, enter the key in its dedicated field and continue. Use **Advanced mode** for other services or custom gateways. Keep credentials out of screenshots and conversations.
4. After the connection succeeds, check the provider shown on **You’re ready to explore.**, then choose **Start exploring**. Open your [first project](first-project.md) and confirm the selected main model before sending a request.

For a regional subscription, choose the **CodeBuddy** card and follow [Connect CodeBuddy during setup](providers.md#codebuddy-welcome).

![Provider connection choices during first-time setup](/img/open-science/v1.4.0/onboarding-connect.webp)

If authentication or connection fails, read the displayed error and retry that connection. A saved provider or active Agent alone is not proof of successful inference. [Provider setup](providers.md) explains the available methods.


## Advanced options {/* #1-environment */}

Choose **Advanced options** on the connection page to open **Data location → Agent runtime → Model provider → Notebook runtime**. Environment readiness is checked as part of setup; it is no longer a separate first page for the normal welcome flow. If a required check fails, resolve its displayed storage, credential-vault or runtime requirement and recheck. This check does not replace a model connection test.

## Data location {/* #2-data-location */}

Choose a stable disk with enough free space. **Browse…** selects a parent folder; inspect the complete managed path shown afterward. Artifacts, notebooks and environments use this data location. Application settings and conversation history stay in the configuration location.

Keeping the current location and choosing **Continue** opens Agent runtime. A changed location requires the **Restart to set up your data?** confirmation: **Restart** activates it and resumes setup; **Keep default** discards the proposed change. Do not manually move the app-managed folder. See [Storage](storage.md) for relocation and repair.

### Adopt an existing data folder

A recognized existing data folder can be adopted without moving its files. Read the displayed destination before confirming the restart, then reopen representative files. Adoption does not import another installation’s settings, conversation database or credentials.

### Recover when the location cannot be saved

For **EACCES: permission denied**, inspect the path in the error: the configuration folder also needs write access. Restore access, retry, or use **Use default location instead**. Check the effective path before trying another move.

## Agent runtime {/* #3-agent-runtime */}

The built-in **Open-Science Agent** is included and is the default for new setups. In Advanced options, confirm the intended runtime is **Active** and the required checks pass, then choose **Continue**. Use **Re-detect** after resolving a reported requirement.

Choose an external **Codex**, **Claude Agent**, **OpenCode**, **CodeBuddy** or **Pi** runtime only when you need it. Its installation or detection must finish before continuing. **Active** identifies the selected Agent, not a successful model connection. [Agent frameworks](frameworks.md).

![Advanced setup with the built-in Agent](/img/open-science/v1.4.0/onboarding-agent.webp)

## Model provider {/* #4-model-provider */}

In the advanced **Model provider** page, choose a provider and complete its required authentication or API fields. Use **Test & continue** or the displayed sign-in action; an already configured connection may offer **Continue**. Resolve errors before proceeding with that connection. The built-in Agent supports **Codex subscription**; choosing this provider does not mean you must switch to the separate Codex Agent.

## Notebook runtime {/* #5-notebook-runtime */}

**Notebook runtime (optional)** offers the runtime settings. You can leave app-managed Python preparation for first Notebook use, or configure a detected Python/R environment now. If setup is already running, wait for it to finish or cancel it before leaving. **Finish** leads to the ready confirmation; select **Start exploring** to enter the workspace. Configure [Runtimes](runtimes.md) before work requiring another interpreter.

## Final setup checklist

Confirm the intended provider and main model, a ready Agent, and the correct data folder. For code execution, also check the required Notebook runtime. Then send a small request and inspect its actual output; finishing onboarding alone does not verify a research workflow.

## Change the setup later

Use **Settings → Model**, **Agent**, **Runtimes** and **Storage** to change these choices. You do not need to repeat first-time setup.

## Source reference

[v1.4.0 onboarding](https://github.com/aipoch/open-science/blob/v1.4.0/src/renderer/src/pages/onboarding/OnboardingWizard.tsx).

## Check the model after Skip {/* #skip-provider */}

**Skip to access free Kilo models.** is an optional shortcut that saves free Kilo Gateway access and completes setup. It does not test inference. If saving fails, the connection page remains available for retry or **Advanced options**. Before your first request, inspect **Settings → Model → Main model** and select your intended connection, such as Codex subscription. [Kilo Gateway](providers.md#kilo).
