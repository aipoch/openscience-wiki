---
title: "CLI and structured output"
last_update:
  date: '2026-12-17'
---

import PlatformGuide, {PlatformContent} from '@site/src/components/PlatformGuide';

# CLI and structured output

Use `open-science` to inspect application status, run tasks, manage Connectors and credentials, and operate the local service. Start with the installed launcher and confirm which local instance it connects to.

<PlatformGuide />

**Application updater removed:** v1.0.0 no longer accepts `open-science update`, including its `--json` form. Use the desktop update controls or the original installer/package manager. The former updater-only exit codes 5 and 6 are not part of the current CLI table. See [upgrade guidance](../guides/installation.md#version-compatibility).

## Set up from a terminal {/* #terminal-setup */}

Install the desktop launcher, use a v1.4.5 standalone archive, or follow the [npm installation steps](../guides/installation.md#npm-cli). Standalone archives bundle Node, the backend and Web UI; the extraction steps below apply to those archives.

1. Choose macOS or Linux arm64/x64, or Windows x64, matching the host.
2. Extract the complete archive into a writable location. Keep the launcher, `backend` and `node-runtime` together; copying only the launcher will break startup.
3. From that directory, run `./open-science --help` on macOS/Linux, or `./open-science.cmd --help` in PowerShell. After adding that directory to PATH, open a new terminal and use `open-science` as below.
4. Start the local backend and check readiness. Starting it alone does not configure a model.

```bash
open-science init
open-science start --no-open
open-science runtime list --json
open-science doctor --json
```

`init` creates the configuration directory without starting the application. `--profile` aliases `--config-root` for a portable CLI profile. Use the same absolute configuration directory for init, start and subsequent commands; a separate profile has its own setup. `runtime list` shows detected framework readiness, version and managed/external source without exposing executable paths.

Optional: to use the separate Codex runtime:

```bash
open-science runtime install codex --json
open-science codex login
open-science doctor --json
```

Follow the login flow. These optional commands prepare or repair the managed Codex runtime and register its subscription; they do not import external Codex login files. The built-in Agent remains the clean-install default and does not require this external runtime. To use a Codex subscription with the built-in Agent, keep it selected and configure the subscription in **Settings → Model**. Conflicting existing configuration is reported rather than silently replaced.

If using an OpenAI API key instead, use `provider add --type official --vendor openai --model MODEL_ID --api-key-env OPENAI_API_KEY --json`, with a supported model ID and the key already supplied through your secret-management environment. For OpenAlex, use `connector configure literature --openalex-key-env OPENALEX_API_KEY --json`. Prefix both commands with `open-science`. Never put the key itself in command arguments. A successful credential check does not establish that a research query completed or that quota remains.

Read **ready**, the individual **checks** and suggested **next** actions from `doctor`. A report can exit successfully while `ready` is false; if the backend is absent, Doctor reports it and exits 3. Complete the reported prerequisite, check again, then [run a task](#run-input-and-control-flags) in the intended project.

For Homebrew or Linux `.deb`/`.rpm` installation, follow the [package instructions](../guides/installation.md#standalone-cli). Linux distribution packages provide `open-science-cli`; substitute that command in the examples on this page to avoid selecting a different desktop launcher.

## Entry points

| Entry | Requirement | Command |
| --- | --- | --- |
| Installed application launcher | **Settings → General → Command line tool → Install command** | `open-science --help` |
| Source checkout | Built application and repository dependencies | `node packages/open-science/cli.mjs --help` |
| Standalone CLI archive | Matching OS/architecture; preserve the complete extracted directory | `./open-science --help` or `./open-science.cmd --help` |
| npm client / SDK | Node.js 22.13+ and a running compatible backend; check package requirements before installation | Package identifier `@aipoch/open-science` |

The installed launcher uses the application's bundled runtime. If its directory is absent from PATH, follow the General panel's displayed instruction and open a new terminal. Do not rename the executable to match display branding.

<PlatformContent platform="windows">

After **Install command**, open a new PowerShell window and run:

```powershell
Get-Command open-science | Select-Object Name, Source
open-science --help
open-science status --json
```

Check that **Source** points to the launcher displayed in General, usually an `open-science.cmd` under your user profile. Successful help output confirms the launcher runs. If status returns `{"running":false}`, the CLI has not reported a running backend; this does not mean the desktop window is closed. Check the intended instance using [Server mode](server.md) before submitting tasks or downloading files.

</PlatformContent>

## Complete a small command-line task

<p className="example-label"><strong>Example</strong> Save a note from the command line</p>

1. Install the command using the entry above. Keep a backend running with a working model, either through the desktop or `start --no-open`.
2. Run `open-science status --json`, then `open-science project list --json`. Check the intended instance and copy a returned project ID.
3. Save `task.md` with: **Save project-note.md containing a brief connection-check note. Do not read other files or use the network.**
4. Run the commands under [Run input and control flags](#run-input-and-control-flags). Replace each placeholder only after obtaining its ID from the preceding result.
5. If the run pauses for permission, respond in the corresponding desktop or authenticated browser conversation. `--wait` can time out while the task continues; inspect `run status RUN_ID --json` before submitting again.
6. Select the returned Markdown artifact ID, download it to a new local filename, and open it. A completed run without the requested artifact requires a follow-up in that session. If the artifact exists but download fails, follow [artifact download recovery](./api.md#a-completed-task-whose-file-will-not-download).

For plan-first tasks, use `--return-on-attention`, inspect the returned plan and respond through the application or the plan commands below. For JSON integrations, distinguish running, completed, failed and cancelled instead of treating every successful HTTP response as a finished task.

## Command families

| Command | Arguments / flags | Effect |
| --- | --- | --- |
| `project list` | `--json` | Read available projects |
| `project create` | Name, optional `--description`, one of `--agent-context` / `--agent-context-file` | Create a project |
| `project update` | ID or exact name, supplied metadata/context fields | Modify only supplied fields; `--clear-agent-context` explicitly clears context |
| `project session-defaults show` | Project ID or exact name | Read defaults for new sessions |
| `project session-defaults update` | Project plus session options | Update defaults with concurrent-edit protection |
| `run` | `--project`, prompt input, optional `--session`, `--wait` | Start or continue work |
| `run status` / `run cancel` | Run ID | Inspect or explicitly cancel a run |
| `session status` | Session ID | Read session state |
| `session config show` | Session ID | Read persisted/effective configuration and revision |
| `session config update` | Session ID, `--revision`, supplied options | Change future turns when the session can accept the update |
| `settings agent-routing show/update` | Framework and Reviewer/Subagent routing options | Read or atomically update global routing |
| `plan show/approve/reject/revise` | Session ID; decision requires exact artifact version and revision | Read or respond to the active plan |
| `artifacts list` | Session ID | Read saved artifacts |
| `artifacts download` | Artifact ID, `--output` | Save an external copy |

Use project IDs in scripts. The CLI can resolve a unique exact project name; duplicate names are ambiguous. SDK/HTTP routing requires IDs directly. Project context accepts up to 16,000 characters, and list/create/update results expose `hasAgentContext` rather than the private context body.

If `artifacts download` fails with HTTP 500, update an older application and retry the same returned artifact ID. The [download recovery steps](api.md#a-completed-task-whose-file-will-not-download) distinguish a completed task from a failed file transfer; do not rerun the research task just to obtain its existing output.

## Manage Connectors and credentials

These commands use the running backend and saved Settings. Confirm the intended instance before editing. Custom Connector and credential writes require a local authenticated connection; for a server, run the CLI on that server, including through SSH.

| Command | Input / result |
| --- | --- |
| open-science connector list --json | Safe settings views of the available Connectors |
| open-science connector show CONNECTOR_ID --json | Configuration/status for a returned ID |
| open-science connector enable CONNECTOR_ID | Set its enabled preference |
| open-science connector disable CONNECTOR_ID | Clear its enabled preference |
| open-science connector add --json | Read a new custom MCP definition from JSON stdin |
| open-science connector update CONNECTOR_ID --json | Read the configuration update from JSON stdin |
| open-science connector remove CONNECTOR_ID | Remove a custom MCP definition |
| open-science connector test CONNECTOR_ID --json | Discover tools through a separate connection, then close it |
| open-science credential list --json | Read credential metadata without raw secrets |
| open-science credential add --json | Read a new credential from JSON stdin |
| open-science credential update CREDENTIAL_ID --json | Update displayName and/or secret from JSON stdin |

<p className="example-label"><strong>Example</strong> Submit a local Connector configuration</p>

Submit your prepared local configuration file with:

~~~bash
open-science connector add --json < connector.json
~~~

| Configuration field | Requirement |
| --- | --- |
| name / displayName | Required for a new custom Connector; name/ID remain stable during updates |
| transport | stdio, streamable_http or sse; also required for update |
| command / args | Local executable and optional arguments for stdio |
| url | Endpoint for HTTP/SSE |
| envCredentialIds / headerCredentialIds | Bind environment/header names to saved credential IDs |
| oauthCredentialId | Bind an existing shared OAuth credential |
| Omitted credential bindings | Preserve saved values on update; an empty environment/header binding object clears that map |

Only custom MCP definitions can be added, edited or removed. **Enabled** is a selection preference, not proof of connectivity or global revocation of Specialist access.

**test** does not enable the Connector or execute its business tools. It returns success, optional toolCount and a message; discovery is bounded to ten seconds and failure exits nonzero. Bundled Connector live diagnostics are unsupported. Testing may refresh existing OAuth tokens but does not perform first-time browser sign-in.

Credential writes accept secrets through JSON stdin. Keep them out of command arguments and shell history. A token input uses displayName, kind: token and secret; api_key is also supported. Bind the returned createdCredential.id to the Connector. Older backends without these endpoints return an error rather than falling back to direct Settings-file edits.

## Run input and control flags

```bash
open-science project list --json
open-science run --project PROJECT_ID --prompt-file ./task.md --wait --json
open-science artifacts list SESSION_ID --json
open-science artifacts download ARTIFACT_ID --output ./result.csv --json
```

Replace the capitalized placeholders with returned IDs. The example does not name an invented Skill or provider that must exist on your installation.

| Flag | Contract |
| --- | --- |
| `--prompt` / `--prompt-file` | Inline text or UTF-8 file; stdin can provide a prompt when omitted |
| `--session` | Continue the specified session |
| `--cwd` | External working directory; CLI resolves a relative path, server canonicalizes and validates it |
| `--approval-profile` | `ask`, `auto`, `full`; default `ask` |
| `--provider` + `--model` / `--provider-default-model` | Select a configured provider and an explicit or provider-owned default model |
| `--reasoning-effort` | CLI help lists `default`, `low`, `medium`, `high`, `xhigh`, `max`; UI model choices can differ |
| `--skill` | Repeatable installed Skill ID; does not install a missing Skill |
| `--plan-first` | Require a plan response before execution |
| `--auto-review` / `--no-auto-review` | Set session automatic review |
| `--memory` / `--no-memory` | Set session memory; mutually exclusive |
| `--specialist` | Bind a new session by UUID or stable profile name; presentation display name is not a routing ID |
| `--delegation allow/deny` | Control admission of new delegated work; deny does not cancel existing children |
| `--compute-host` | Repeatable configured host IDs; selects execution targets, does not configure SSH |
| `--enable-compute-host` / `--clear-compute-hosts` | New-session access/default controls; existing-session access changes use configuration update |

An external `cwd` remains caller-owned. Reusing `--session` with `--cwd` requires the same canonical directory; the run request does not relocate the session. Omitting a host option preserves existing selection; use the explicit clearing operation when that is intended.

## Waiting, attention and cancellation

| Option/state | Result |
| --- | --- |
| Without `--wait` | Return after run admission; retain `id` and `sessionId` to poll later |
| `--wait` | Wait for terminal run state |
| `--wait --return-on-attention` | Also return when structured plan approval is required; permission prompts are not the same attention condition |
| `--timeout-ms` | Stop client waiting after the deadline; the server run continues |
| `--cancel-on-timeout` | Explicitly cancel after a timeout; the command still reports the timeout |
| `run cancel RUN_ID` | Wait for cancellation/finalization; preserve already finalized artifacts |

For plan approval, first read `plan show`, then supply both `--artifact-version` and `--revision`. A stale plan decision must not apply to a newer plan. Session configuration updates similarly require the revision returned by `session config show`; stale updates return `session_revision_conflict`. Active root-agent, subagent or Notebook work can block an update with `session_busy`.

## Structured output and exit codes

`--json` emits one result. `--jsonl` is available with `run --wait`, streams events and ends with a run result. Do not combine the two. Errors are structured on stderr when requested; parse the `error.code`, not only the process exit code.

The following invalid-option response was reproduced locally:

```json
{"error":{"code":"invalid_cli_usage","message":"Use only one of --json or --jsonl."},"exitCode":2}
```

| Exit code | Meaning |
| ---: | --- |
| 0 | Command succeeded; inspect the returned run/attention state where applicable |
| 1 | General/run failure, timeout, conflict, or status reporting no running service |
| 2 | Invalid CLI usage |
| 3 | Local daemon unavailable |
| 4 | Requested project/run/session/artifact/Specialist not found |

JSONL can include `run.progress` and `stream.resync-required`. If replay is unavailable after reconnection, reread authoritative run state; do not assume the event stream is a permanent history. Lifecycle commands have separate flag restrictions described in [Headless service](./server.md).

[CLI implementation](https://github.com/aipoch/open-science/blob/v1.4.5/packages/open-science/cli.mjs), [upstream command guide](https://github.com/aipoch/open-science/blob/v1.4.5/packages/open-science/CLI.md).

Technical reference: [CLI contract](https://github.com/aipoch/open-science/blob/v1.4.5/packages/open-science/CLI.md).

## Unattended runs {/* #unattended-runs */}

Add `--permission-prompts none` to `run` to decline unresolved human interactions instead of waiting indefinitely. The selected approval profile and remembered grants still apply; remaining permission requests are denied, user questions are declined, and Plans requiring human review are rejected. This does not approve every action.

```bash
open-science run --project "Sequence and PDF Research" \
  --prompt "Summarize the existing public-data result. Do not request user input." \
  --approval-profile ask --permission-prompts none --wait --jsonl
```

The option applies only to this invocation and is not saved as a session preference. It cannot be combined with `--plan-first`. Inspect the final status and error: avoiding a human wait does not guarantee task completion. The client checks for host capability `permission-prompts-none`; update the matching client and app if an older host returns `unsupported_capability`.

## Windows launcher paths {/* #windows-launcher-paths */}

From v1.3.5, the Windows desktop installer also installs the `open-science` command launcher, including silent installations. Open a new PowerShell window and run `Get-Command open-science` followed by `open-science --help`. If it is missing or resolves to an older installation, use **Settings → General → Command line tool → Install command** and follow the displayed PATH guidance. Check the selected backend and model readiness separately before submitting work.

## Inspect the installed CLI without starting a service {/* #local-information */}

```bash
open-science version --json
open-science help run
open-science paths --json
open-science paths --profile /ABSOLUTE/PATH/TO/PROFILE --json
```

These commands work without a running backend. `version` reports the invoked installation, not the version of a connected service. `paths` reports `cliPath`, `nodePath`, `startupConfigRoot` and `discoveryConfigRoots`; it does not identify an active service or the research-data directory. An explicit profile selects the startup/discovery location without creating it. Paths can reveal local usernames, so review output before sharing it.

## Connect an external MCP client {/* #external-mcp */}

Configure three local **stdio** entries against the same profile: **core** for setup and delivery, **research** for projects, sessions, runs and decisions, and **literature** for library operations. In v1.4.1, initialization registers the profile without starting a backend. Replace the executable and profile paths in each entry:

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

After initialization, call **get_service_status**. If the intended profile has no running service and you want to start it, call **start_service** explicitly. A newly started service uses an OS-assigned port by default; an existing service retains its port. The local agent guide and capability catalog remain available while the backend is stopped. Closing the MCP client does not stop a service you explicitly started; stop it deliberately after work is finished.

Let the client discover each entry's tools. Inspect **list_capabilities** and **describe_capability**, and read **get_agent_guide** or `openscience://agent/guide` before a workflow. Use returned resource IDs, not guessed names. The equivalent CLI discovery commands are:

```bash
open-science tools list --json
open-science tools list setup --check-service --profile /absolute/path/to/profile --json
open-science tools describe doctor --json
open-science tools call get_agent_guide --json
```

`tools list` and `tools describe` inspect the catalog; `--check-service` probes the existing service without starting it. `tools call` accepts a JSON object on standard input and can execute a write when the chosen capability allows one. After submitting work, inspect its original receipt and Run state before retrying. Cancellation of a client request does not cancel an accepted Run; use **cancel_run** for that. These connections are local stdio services, not remote MCP URLs.

The client acts under the profile's existing permissions. It can create persistent projects, change configuration and start work that writes files or incurs model costs. Approvals may still require action in Open-Science. Inspect current state after a timeout before repeating a write. Closing the client or cancelling its request does not cancel accepted research: use **cancel_run** explicitly. See the [official MCP tool and permission reference](https://github.com/aipoch/open-science/blob/v1.4.5/packages/open-science/CLI.md#external-agents-through-mcp).

For package commands, follow [CLI import and export](../guides/research-packages.md#local-package-transfer).

### Open a page in the host’s built-in browser {/* #builtin-browser */}

In Codex Desktop or Doubao Work, ask Core MCP to open the local workspace with `open_in_builtin_browser`. In order, the examples open Home, Model, Notebook Runtimes and a project session. Replace both IDs in the last example. Send one object per call.

- `{}`
- `{"section":"model"}`
- `{"section":"notebook"}`
- `{"projectId":"<id>","sessionId":"<id>"}`

`host_open_required` means the host still needs to open the link. Pass it directly to the host’s browser. The single-use link expires after 60 seconds and grants access to this local instance. Never log, prefetch or share it. Verify the tab opened. Without a built-in browser use `open_setup` or `open_session` in the system browser.

### Research films {/* #session-film */}

[Manage a research film from the terminal](../guides/research-films.md#film-cli) · [SDK / MCP](api.md#film-api)

### CLI package recovery {/* #mcp-installation-recovery */}

If MCP exits with `Cannot find package '@modelcontextprotocol/sdk'`, or the CLI reports `Missing @aipoch/open-science-<platform>`, repair the client and its platform package. Install the matching current release with optional dependencies included:

```bash
npm install --global --include=optional @aipoch/open-science@1.4.5
```

For `startup_unconfirmed`, inspect `open-science status --config-root /absolute/path/to/profile --json`, then run `open-science start --no-open --config-root /absolute/path/to/profile` to read the actual startup error. If the port is already occupied, check which profile owns it before stopping anything. Retry **list_projects** after resolving the reported cause. Tool discovery alone does not confirm a working backend.

## Keep a service running for automation {/* #persistent-service */}

Use `open-science start --no-open --json` on the intended profile before quitting the desktop when CLI, browser or SDK work must continue. From v1.0.6, this creates one persistent hold; repeated starts do not add more. Plain `stop` releases the hold but leaves the service running while an App is connected. Read the [lifecycle results](server.md#lifecycle-commands) before treating a successful stop command as a stopped service.

## Work with the literature library {/* #literature-library */}

Use the CLI against the same running profile as the desktop app. `literature search` searches references already in that library; it is not an online paper-discovery query.

```bash
open-science literature search "single-atom catalyst" --limit 20 --json
open-science literature show <item-id> --json
open-science literature styles
open-science literature format <item-id> --style apa --locale en-US
open-science literature lookup 10.1038/s41467-018-08136-3 --json
```

`lookup` contacts metadata sources; it does not import a record or download its PDF. Use `literature add <identifier>` to save a resolved reference. For bibliography files, preview before committing:

```bash
open-science literature import ./references.bib --json
open-science literature import ./references.bib --commit --duplicates reuse --json
open-science literature link <item-id> --project "My project"
open-science literature status read <item-id>
```

Without **--commit**, `import` only previews. Supported files include BibTeX, RIS and NBIB. The duplicate policies are `reuse`, `separate` and `fill-missing`. `link` associates an existing reference with a project; it does not copy its PDF. If an import saves references but project linking fails, use the returned IDs to retry linking instead of importing again.

Use `literature collection create`, `collection add` and `collection remove` to organize records. `literature trash` moves references to Trash; `literature restore` recovers them. Check the selected IDs before a write. Read/write library tools are also exposed through [MCP](#external-mcp); their permissions and input schemas still apply.

## Default Agent in a clean installation {/* #default-agent */}

v1.3.3 starts a clean CLI installation with the built-in Open-Science Agent. Initialize the profile, start the service and inspect **Settings → Agent** in its local web workspace; an external Agent SDK is optional. Connect a model before running a task. Existing configured runtime choices remain separate from this clean-install default. [Agent choices](../guides/frameworks.md#default-runtime).

## Trace one built-in Agent Run {/* #otel-traces */}

Configure the backend's [OTLP receiver and capture detail](diagnostics.md#agent-tracing), then explicitly opt in for one Run:

```bash
open-science run --project <project-id> --prompt-file ./task.md --otel-traces --wait
```

`--otel-traces` also works when resuming with `--session <session-id>`. It enables tracing for that Run even when the project's switch is off, without changing the saved project or session. Omit the flag to use the project's setting at dispatch time.

The host must advertise `run-otel-traces`, use the built-in Agent and have a valid exporter configuration. An external framework or missing receiver configuration fails Run preparation. After dispatch, a delivery failure is reported through upload diagnostics while the Run can continue. Inspect the receiver separately from the Run result.

## Inspect the expanded local control surface {/* #local-controls */}

Use **list_capabilities**, then **describe_capability** for the exact arguments of your installed version. v1.4.1 covers session opening and branch history, versioned project files and uploads, Notebook runs and bounded output pages, provider setup and SSH-host management. Read the current branch revision before switching branches and use returned IDs for subsequent calls.

For a `.science` handoff, follow [import → inspect → authorized Fork](../guides/research-packages.md#cli-package-transfer). For an installation change, run the [upgrade preflight](server.md#guarded-upgrade) before stopping anything. SSH passwords belong in the hidden local prompt offered by the credential handoff, not in chat, command arguments or logs.
