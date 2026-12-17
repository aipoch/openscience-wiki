---
title: "Provider and local model setup"
last_update:
  date: '2026-12-17'
---

import Screenshot from '@site/src/components/Screenshot';

import ToolOperationGroup from '@site/src/components/ToolOperationGroup';

# Provider and local model setup

## Choose an access method

![Cloud and local provider choices in Open-Science v1.3.5](/img/open-science/v1.3.5/provider-picker.webp)

In **Settings → Model → Add provider**, choose a subscription, official API, cloud gateway, local preset or **Custom Gateway**. The available choices depend on the active Agent. Use the matching preset when one exists, and check protocol compatibility before saving.

| Choice | What you need | Check before continuing |
| --- | --- | --- |
| Codex subscription | A compatible Codex sign-in | Inspect the `Codex authentication` choice; importing existing access copies authentication into Open-Science |
| Official API | Access to the provider and requested model | Confirm the provider, applicable region and any required API key; Kilo also supports anonymous access |
| Custom Gateway | A compatible endpoint, exact model ID, and an API key when required | Confirm the API format and supported model features with the gateway operator |

Choose **Import existing Codex sign-in** to copy a working local sign-in into Open-Science. The import can include a compatible non-secret loopback route; other global configuration, Skills and sessions stay separate. Under **Advanced settings → Transport**, keep **Auto (recommended)** unless your connection requires a different transport.

## Choose a provider region or a free catalog model {/* #provider-regions */}

For **SenseNova**, select **China** or **Global** in the provider form before choosing a model. Use the API key for that region, review the resulting model list, select **Save**, and wait for connection validation before the change is committed. Switching regions can change both the endpoint and available models; a key or model name from the other region may not work.

For gateways such as **OpenRouter** or **OpenCode Zen**, select a free model only when that exact entry is offered for the active framework. Use the account and credential required by the service. A free catalog entry does not remove usage limits or establish support for every tool or image input. Do not append `:free` to an arbitrary model ID. Send a small request and check the returned model and result before using the connection for research.

## Connect an existing Codex subscription {/* #connect-an-existing-codex-subscription-verified-procedure */}

1. Open **Settings → Model → Add provider**.
2. Set **Provider type** to **Codex subscription**.
3. In **Codex authentication**, choose **Import existing Codex sign-in**. This requires a usable sign-in on this computer. It copies authentication into the application profile; it does not import your other Codex sessions or Skills.
4. Select **Save**. Wait while the provider row shows **Testing…**; a saved row alone is not the success check.
5. Confirm **Connection verified** and **Authentication imported into Open-Science** in the provider row. The released interface may display the product name without a hyphen.
6. In **Main model**, select an available subscription model. For example, select an available **gpt-5.6-sol** entry if your account offers it. Check the model name and provider together, especially when multiple providers offer similarly named models.
7. Open a project and send a bounded request. A connection test verifies authentication, while an actual response verifies the request path. Confirm the response and any tool-permission request appear in that session.

![Codex subscription verified and main model selected](/img/open-science/walkthrough-2026-09-08/70-codex-subscription-connected.webp)

| Provider-row control | Use it when | Success check |
| --- | --- | --- |
| **Check Codex login** | The saved connection may have expired. | The pending check settles into the displayed verified or failed state. |
| **Re-import Codex login** | You have refreshed the external sign-in and want to update the application copy. | Authentication is imported and checked again. |
| **Edit** | You need to review authentication or transport settings. | Select Save and wait for successful validation before the edit is committed. |
| **Delete** | An unused provider should be removed. | Availability depends on whether the provider is still required; an active dependency can prevent deletion. |

If import reports that a file-backed Codex login is missing, sign in through the supported Codex flow and retry **Re-import Codex login**. A login held only in an external credential store is not necessarily an importable file.

Do not interpret **Testing…** as failure, or **Connection verified** as proof that every listed model and tool can run. If import fails, complete the supported Codex sign-in flow and retry; do not paste authentication JSON into a prompt or documentation.


The agent runtime runs the work; the model provider supplies the model. Installing Codex does not automatically connect a provider. In first-time setup, this page follows Agent runtime. After setup, open **Settings → Model** to manage provider access.

## Update or remove an API credential

After changing a key at the service, find its provider in **Settings → Model**, select **Edit**, enter the replacement in **API key**, and select **Save**. Leaving this field blank keeps the existing key; it does not clear it. The connection is tested before the edit is committed. If authentication fails, check the endpoint, the account the key belongs to, and its validity before retrying.

After **Connection verified**, complete a small request with that provider. Remove an unused provider with **Delete**, checking its name in the confirmation. Removing the application configuration does not revoke the key at the service.

## Custom Gateway: every visible field

![Required-field errors in the custom gateway form](/img/open-science/walkthrough-2026-09-08/08-model-required-fields.webp)

Start by selecting `Custom Gateway`. Changing the provider type can preserve the display name from the previous selection, so review the name instead of assuming it was reset.

| Field or control | Input and behavior |
| --- | --- |
| `Provider type` | Selects the provider family and changes the visible form |
| `Name` / `Provider name` | Optional display name, such as `Research gateway`; not a model identifier |
| `Base URL` | Required gateway base address. Prefer HTTPS. Remote HTTP is supported for a validated custom provider, with a plaintext warning and shared Agent/Notebook access after saving. Use the service operator’s actual address. |
| `API format` | Select Chat Completions, Messages, or Responses; the displayed route helps identify the corresponding protocol |
| `API key` | Required for remote gateways; optional for a local loopback gateway that needs no authentication. Enter a real credential if your local server requires one |
| Eye / `Show API key` | Toggles visibility of the current key input; keep it hidden before capturing or sharing the screen |
| `Model` | Required exact model identifier accepted by the endpoint; the screenshot's `demo-model` is only a placeholder |
| `Context window` | Optional model context limit; blank requests the provider default |
| Context presets | `32K`, `64K`, `128K`, `200K`, `256K`, `1M`; selecting `128K` fills `128000` |
| `Advanced settings` | Expands or collapses capability and token-limit fields |
| `More information` (`i`) | Opens contextual help beside the associated label |
| `Back` | Returns to Agent runtime; the wizard owns the form draft so it can survive navigating back |
| `Test & continue` | Validates required fields, then tests the provider before committing valid settings; advances after a successful applicable validation |

The three API formats shown in the menu are:

- **Chat Completions** — `/v1/chat/completions`.
- **Messages** — `/v1/messages`.
- **Responses** — `/v1/responses`.

These are protocol choices, not instructions to append every listed route to the Base URL. A gateway can support one format without supporting the others.

<ToolOperationGroup>
<summary>Advanced fields and conditional controls</summary>

For a remote HTTP custom gateway, review the warning, validate the connection and save the provider. If its destination is missing from the allowlist, review and save it again before retrying. See [shared model destinations](network.md#model-destinations) for access scope and revocation.

### Advanced fields and conditional controls

| Field or control | How to set it |
| --- | --- |
| `Image input` | Enable only if both gateway and selected model accept image content |
| `Thinking mode` | Enable only if the gateway/model accept thinking or effort controls |
| `Supported effort levels` | Appears with thinking enabled; select the levels actually supported, rather than inferring them from a model name |
| `Reasoning request format` | Appears for Chat Completions with thinking enabled; select how the gateway expects effort parameters |
| `Maximum input tokens` | Optional separate input limit; blank uses the provider default. Presets: 32K, 64K, 128K, 200K, 256K, 1M |
| `Maximum output tokens` | Optional separate output limit. Presets: 4K, 8K, 16K, 32K, 64K, 128K |

Enable **Thinking mode** to configure supported effort levels. For **Chat Completions**, also select the reasoning request format supported by your endpoint. These declarations must match the provider's API capabilities.


</ToolOperationGroup>

### Test the gateway configuration {/* #reproduce-the-form-walkthrough */}

1. Select Custom Gateway and expand Advanced settings.
2. Enter the Base URL and exact model ID supplied by the gateway operator, plus an API key when required. Missing required fields produce inline errors and keep you on this page.
3. Enter a recognizable display name. For a real connection, enter the actual endpoint and model supplied by your provider; demonstration placeholders cannot pass a connection test.
4. Choose a context preset and confirm the numeric value.
5. Enable Thinking mode only when supported, then inspect the newly visible effort fields. Changing API format may change the available fields.
6. If a key is required, enter it privately and keep it hidden. Select `Test & continue` when you are ready for a provider request.
7. Wait for the result. `Testing connection…` indicates pending validation; repeated clicks are disabled. Subscription flows instead use `Sign in & continue`, `Waiting for sign-in…`, and `Cancel sign-in` where applicable.

## Connect a local model endpoint

<p className="example-label"><strong>Example</strong> Connect a local Qwen model through Ollama</p>

A local model server runs separately from Open-Science. For a new connection, use the matching [local preset](#gateway-local-presets). The example below retains a compatible **Custom Gateway** setup with Ollama and OpenCode. Installing a Python Notebook interpreter does not install a model server.

### Start the server and download the model

Install [Ollama](https://ollama.com/download), then start a local-only test server in a terminal:

```sh
OLLAMA_HOST=127.0.0.1:11435 OLLAMA_CONTEXT_LENGTH=32768 ollama serve
```

Keep that terminal open. In another terminal, download the model to that server:

```sh
OLLAMA_HOST=127.0.0.1:11435 ollama pull qwen3:0.6b
```

Wait for the download to finish. If the server is running but the requested model is absent, Open-Science can report **Test failed: the configured model was not found.** Finish the download, confirm the exact model ID, and select **Test connection** again.

### Enter the provider settings

Open **Settings → Model → Add provider** and enter:

| Field | This local connection example |
| --- | --- |
| Provider type | Custom Gateway |
| Name | Local Qwen demo |
| Base URL | `http://127.0.0.1:11435` |
| API format | Chat Completions (`/v1/chat/completions`) |
| API key | Leave blank for this unauthenticated loopback endpoint; use the actual credential for an authenticated gateway |
| Model | `qwen3:0.6b` |
| Context window | `32768`, matching the running server |
| Advanced settings → Maximum output tokens | `4096` |
| Image input / Thinking mode | Off for this connection check |

![Local model address, API format and exact model ID](/img/open-science/non-workflow-completion/08-local-provider-form.webp)

The form appends `/v1` to the gateway root. A loopback server such as `localhost`, `127.0.0.1` or `[::1]` may leave the API key blank if it needs no authentication. Remote gateways still require an API key. Prefer HTTPS; saving validated remote HTTP has the [shared network effect](network.md#model-destinations). Choose the API format your server supports.

Set an output budget that leaves room for input and conversation history. OpenCode reserves an output budget when this field is blank; a large reserve can cause repeated compaction in a small context window. The declared context window also needs to match the model server’s allocation. Changing the form alone does not change Ollama’s runtime configuration.

### Select a compatible Agent and check a reply

In **Settings → Agent**, install **OpenCode → App-managed download** if it is missing, then select its card and confirm **Switch**. Return to **Model** and select the local model. Start a new conversation with a short connection-only request before using it for research. Check that the request actually finishes; a saved provider or a successful connection test alone does not establish reliable scientific reasoning, tool use or image support.

The connection check completed with **Local model connected.** using the configured local endpoint and OpenCode. It verifies a text request, not a biomedical analysis.

![Completed local model connection check](/img/open-science/non-workflow-completion/09-local-model-reply.webp)

Keep the server running while using the model. For an Agent on another host, `localhost` refers to that host. A browser reaching an endpoint does not prove the Agent can reach it.

### Check an actual tool call

<p className="example-label"><strong>Example</strong> Check a local model’s Notebook tool call</p>

After confirming a connection, use a small task with a known result to test the tool path. Ask the agent to execute this through the Python Notebook instead of returning mental arithmetic:

```python
print(8664 + 18515)
print((8664 + 18515) == 27179)
```

These are the first GSE60450 sample's zero-count and detected-gene counts. Inspect the proposed code in the permission panel, approve it, then open **Notebook** and verify **27179 / True**.

![Notebook code and actual output from a local-model tool call](/img/open-science/priority-completion/21-local-model-python-result.webp)

Local `qwen2.5:7b` completed this call through the Codex framework and a local Chat Completions endpoint. Its initial proposal referenced an unavailable helper module; the check succeeded after declining that proposal and specifying the dependency-free code above. This verifies a bounded tool operation, not reliable planning of a complete RNA-seq analysis or equivalent behavior under another Agent framework.

## If setup does not advance

| Symptom | Next check |
| --- | --- |
| Required-field messages | Complete the named fields; a display name alone is insufficient |
| Secure key storage unavailable | Unlock or authorize the operating-system credential vault; keys cannot be saved until it is available |
| Connection/authentication failure | Check the credential, endpoint, format, and access to the specific model |
| Provider changed during testing | Review the current provider and test again; a superseded result must not complete setup |
| Sign-in canceled | Start again when ready; cancellation is not a successful connection |
| Installed runtime but no usable provider | Finish model connection; runtime installation and provider authorization are separate |

### HTTP error lookup

For 400, 401, 403, 404, 429 or 5xx responses, use the [HTTP troubleshooting table](troubleshooting.md#http-errors-400-403-429-and-5xx). Keep the responding service and its detailed message with the status code.

Source: [ProviderForm.tsx](https://github.com/aipoch/open-science/blob/v0.26.0/src/renderer/src/pages/settings/ProviderForm.tsx), [ProviderStep.tsx](https://github.com/aipoch/open-science/blob/v0.26.0/src/renderer/src/pages/onboarding/ProviderStep.tsx).

## Save a provider change in v0.31.0 and later {/* #validated-provider-save */}

Provider edits are tested before they are committed. Select **Save**, wait for the connection result, and confirm success before closing the form. A failed test does not replace a working saved configuration. If a previously saved connection is rejected during a request, its availability is updated; check the credential and endpoint, then test again. **Conversation models**, **Classification models** and **Local capabilities** have different purposes; see [model settings](models.md#classification-models).

## StepFun and region selection {/* #stepfun-regions */}

Choose **StepFun** or **Step Plan**, confirm the required region and credentials, then inspect its model catalog. v1.4.1 defaults new choices to the released **Step 5** model, with 1M context, 64K maximum output, image input and five reasoning efforts. **Step-5 Preview** remains a separate choice. Actual access and usable capabilities depend on the account, endpoint and active Agent.

Save and check the connection before choosing it in a conversation. Existing provider configurations retain their previous endpoint; updating the app does not switch their region or Main model.

## Updated provider catalogs {/* #provider-catalog-updates */}

The v0.33.0 catalog adds **Xiaomi MiMo v2.6** models and **xAI Grok 4.7**, and refreshes **OpenCode Zen** and **Go**. New MiMo configurations default to `mimo-v2.6-pro`; existing v2.5 choices remain available. Grok 4.7 becomes xAI’s new default while previous model IDs remain listed.

Select the exact model offered for your active Agent, check its input and reasoning options, and run a small request. A catalog default does not change the model in every existing session or guarantee your account has access. Codex can remain Main while you configure a [classification service](models.md#classification-models) separately.

## New catalog choices {/* #catalog-models */}

Choose **GPT-6.3 Astra** with an OpenAI API key or either Codex subscription sign-in. Context is 1,050,000 tokens and output is capped at 128,000. Reasoning levels are **low / medium / high / xhigh / max**. The OpenAI default stays unchanged.

The v0.33.1 provider catalogs add **GPT-6** and **Claude Opus 5.5**. Open the provider's model list and choose an entry supported by the active framework and your account. Catalog presence does not grant access or switch the saved Main model. Validate the provider and send a small request before using a changed model for research.

**MiniMax M3.1 Flash** is the released multimodal model with a 1M-token context, available in both MiniMax regions. Choose the region that issued your key, select the model and test the saved configuration. v1.0.2 fixes its built-in connection through Codex. **Claude Sonnet 5.5** remains in the provider catalog. Selecting a catalog entry does not automatically replace the saved Main model.

v0.34.1 adds **gpt-6.1-sol** to the Codex model catalog. Select it explicitly in the model picker, then send a small request to confirm account access. Updating the app does not automatically replace the saved Main model.

v0.35.0 expands the **OpenCode Zen** catalog and adds Jev classification support. Check the role-specific picker: a model available for a classification task is not automatically the Main model. Keep your configured Main provider unless you deliberately change it; classification setup is covered in [Models](models.md#classification-models).

### MiniMax M4 {/* #minimax-m4 */}

New MiniMax connections default to **MiniMax M4**. Check the region and saved model before sending. M4 offers a 1M-token context, images and five reasoning levels. The built-in Agent also accepts video with M4.

## Add Requesty {/* #requesty */}

1. Open **Settings → Model → Add provider**.
2. In **Provider type**, choose **Requesty** under **Official API**. This built-in entry supplies its endpoint; a Custom Gateway URL is not required.
3. Check **Name** and enter your Requesty key in **API key**. **Get an API key** opens Requesty's key-management page. Keep the key hidden.
4. Review **Supported models**, then select **Test connection** or **Save** and wait for validation. A missing key leaves these controls unavailable.
5. After the provider is saved successfully, select an offered model in the intended model picker and send a small request. Check the actual response before starting research.

![Requesty selected in the official provider form, showing the required API key and supported models](/img/open-science/v0351/requesty-form.webp)

Requesty uses `https://router.requesty.ai`; the active Agent determines which compatible protocol and models are offered. Access and quota depend on the Requesty account. Adding this provider does not automatically replace the saved Main model. v0.35.1 also refreshes the OpenRouter catalog; use the current picker rather than copying a model ID from an old screenshot.

## Recover a model connection {/* #credential-recovery */}

Use the recovery action attached to an expired or invalid credential, update the correct provider entry, then test it before returning to the same session. The Composer is blocked only while recovery requires your action. Preserve the draft and check whether the previous turn is still running before resending. For Codex subscription models, context usage reflects the selected model's reported capacity; it can differ from an older displayed estimate.

## Select Kimi K3.1 Pro {/* #kimi-k31 */}

v1.0.3 adds Kimi K3.1 Pro models to the provider catalog. Open the intended provider's model picker and select an available entry, then test the connection. Model availability still depends on the active Agent framework, endpoint and account; a catalog entry alone does not establish access.

## Use a Codex subscription with the built-in Agent {/* #builtin-codex-subscription */}

In v1.2.1, **Open-Science Agent** supports both an imported Codex login and an account signed in through Open-Science for Main and Subagent. The separate **Codex** runtime remains available; changing runtime is optional.

1. In **Settings → Model → Conversation models**, add or open **Codex subscription** and complete the offered sign-in or existing-login check. If no login is found, sign in through that provider's recovery action.
2. After finishing active tasks, choose the intended framework under **Settings → Agent**. This setting applies across projects.
3. Select the Codex provider and model for Main. For **Subagent**, use **Same as main model** or a compatible fixed choice when needed.
4. Send a short request and check the actual response before starting research. Imported login detection, saved configuration and successful execution are separate states.

The Anthropic catalog also includes **Claude Fable 5.2** with a 1M context window. Catalog entries do not grant account access or automatically replace Main.

## Connect a regional CodeBuddy subscription {/* #codebuddy-subscription */}

Use the CodeBuddy runtime when choosing a CodeBuddy subscription. In **Settings → Model**, select the matching **CodeBuddy (China)** or **CodeBuddy (International)** account. The regional choice must match the subscription you intend to use.

Choose the supported existing-login connection or browser sign-in flow shown by the form. For an existing login, sign in to the selected site in CodeBuddy CLI, then use **Connect**. A WorkBuddy profile alone is not the required CodeBuddy CLI sign-in. For browser sign-in, finish the account flow and return to Open-Science.

Wait for connection verification and the account's discovered models. Select an available model and send a short request before a longer task. If the site or sign-in is wrong, correct that account connection and refresh it; a saved provider row does not prove that a model is accessible.

### Connect CodeBuddy during setup {/* #codebuddy-welcome */}

On the **CodeBuddy** card, select the site for your account (**CodeBuddy (China)** / **CodeBuddy (International)**). Open-Science reuses the installed CLI or installs a managed runtime from the configured npm registry. Complete sign-in through the CodeBuddy CLI. This sets the Agent, subscription and default model together. Only CodeBuddy can use this subscription.

## Connect a Team account {/* #lab-account */}

Lab is now **Team**. After upgrading, enter the server address and sign in again once. Existing cases and skills stay on the same server.

Use the desktop app or the [local web app](../reference/server.md#local-web-tools) on the computer running Open-Science. In **Settings → Team → Connection**, enter your organization’s **Server address**, choose **Test connection**, then **Save**. Select **Sign in with browser**. Keep the initiating page open and return to it after authorization. Remote web sessions cannot start this sign-in.

<Screenshot src="/img/open-science/v143/team.webp" alt="Team server address and connection test in the local web app" width={1440} height={1000} windowBounds={[240, 156, 960, 323]} href="/docs/img/open-science/v143/team.webp" linkLabel="Team server address and connection test in the local web app" />

Check the account, assigned **Models** and **Usage**. Select an available Team model in the model controls and send a small request. **Refresh models** updates the assigned list; an empty list means this account has no assigned Team models, not that your other providers disappeared.

Team model requests go through your Team server. See [sharing Team cases](research-packages.md#organization-cases).

[Share references with your team](library.md#team-literature) · [Team journal datasets and citation styles](journal-datasets.md#team-styles)

## Refresh a provider's models {/* #refresh-models */}

In **Settings → Model**, add or edit an official provider. Under **Supported models**, choose **Refresh model list** when offered. Enter the required API key, region and any catalog parameters first. Check the returned list, save the intended provider configuration, then select an available Main model and send a small request.

A failed refresh keeps the previous list. Read the specific error: catalog access may need a different permission, a valid regional key, a complete workspace parameter, or a later retry after a rate limit. Catalog discovery does not confirm that every listed model can answer requests. If the provider does not support online refresh, use its bundled list or a correctly configured custom endpoint.

![Refresh a provider's models](/img/open-science/v1.3.1/provider-model-refresh.webp)

## Connect Kilo Gateway with or without a key {/* #kilo */}

1. Open **Settings → Model → Add provider**, then select **Kilo Gateway**.
2. Enter your Kilo API key if you want to use that account. For anonymous access, leave it blank and select **Refresh model list**. This contacts Kilo without an account credential and lists models eligible for that connection; availability and limits can change.
3. Inspect **Supported models**, then select **Save**. Check **Main model** and choose the provider and model you intend to use.
4. Send a small request and check that it completes before starting research. A catalog refresh does not test inference or guarantee tools, image input or unlimited free usage.

On **Model provider**, **Skip** adds Kilo Gateway without an API key and continues to Notebook runtime. After setup, **Main model** may display `kilo-auto/free`. Before your first message, open **Settings → Model**, check the selected provider and model, and switch to your intended connection, such as Codex subscription. Skip does not test inference. Upgrading preserves existing credentials and Main choices.

Queries and conversation material sent to a Kilo model go to Kilo's service. A catalog request without a key is still a network request. A failed refresh keeps the previous list; inspect the error and retry without inventing a model ID.

![Kilo Gateway: API key optional and refreshed model catalog](/img/open-science/v1.3.3/kilo-catalog.webp)

## Refresh CodeBuddy reasoning choices {/* #codebuddy-reasoning */}

CodeBuddy discovers each model's supported reasoning efforts during sign-in and model-catalog refresh. Open the connected provider in **Settings → Model**, use **Refresh model list**, then select the intended model. Its effort picker offers only the levels reported for that model; changing models can change the available choices. If the expected choices are absent, check the connection and refresh rather than assuming every model supports the same level.

The official Zhipu catalog also includes **GLM-5.4** in v1.3.4. Refresh that provider's catalog and check the model available to your account. A listed model still needs compatible access and a successful request.

## Cloud gateways and local presets {/* #gateway-local-presets */}

1. Open **Settings → Model → Add provider**. Search for the service name and choose its entry. Subscription choices are shown first; an entry's availability still depends on the active Agent.
2. For a cloud connection, fill the service-specific fields below. Keep credentials hidden and verify the destination before saving.
3. For a local preset, start the model server separately, choose **Ollama**, **LM Studio**, **llama.cpp**, **vLLM** or **Magpie**, and check **Base URL** against that running server. Choosing a preset does not install its software or download a model.
4. Use **Refresh model list** when offered. Review the exact model ID, display name, context window and reasoning settings. Discovery lists what the endpoint reports; it does not prove that each model can run with your Agent.
5. Select **Save**, wait for connection validation, then choose the saved model for the intended role. Send a small request before using a new connection for research. Adding a service does not require replacing a working Codex Main model.

| Service | Fields to check |
| --- | --- |
| Cloudflare AI Gateway | **Connection mode**, **Account ID**, **Gateway ID** and the matching token. REST uses a token with Workers AI Read; Anthropic Messages uses an AI Gateway Run token and configured stored credentials or Unified Billing |
| AWS Bedrock | **Region**, **API format**, a Bedrock API credential and a model/inference-profile ID available in that region; this form is not an AWS access-key/secret-key pair |
| Microsoft Foundry | **Azure resource name or endpoint**, the matching API format, resource credential and deployed model ID |
| Vectrust | **Endpoint**, **API format**, credential and an offered model compatible with that route |
| Local presets | Actual server address, available model IDs and any credential required by that server; loopback refers to the machine running the Open-Science backend |

Cloud gateways receive the model requests routed through them. A local preset sends requests to the address you configure; a server on another machine is not an on-device connection. If a model is unavailable, read its stated cause and fix that requirement before retrying.

For **Magpie**, inspect the capabilities returned by its model catalog: context size, maximum output, reasoning effort and image input can differ by model. Do not infer those capabilities from the preset name. Save/test the actual connection and verify the selected model before sending work.
