---
title: "Installation and updates"
last_update:
  date: '2026-12-17'
---

import PlatformGuide, {PlatformContent} from '@site/src/components/PlatformGuide';

# Installation and updates

Most users should install the desktop package from GitHub Releases. Contributors, or anyone testing the newest code, can run the app from source. The Electron desktop client connects to a shared Node backend, which also serves the authenticated local browser interface.

<PlatformGuide />

**Current packages:** [v1.4.5 Assets](https://github.com/aipoch/open-science/releases/tag/v1.4.5) include desktop installers, standalone CLI archives and Linux CLI `.deb`/`.rpm` packages. Choose the intended installation type and architecture, then verify the checksum from the same release. The desktop launcher remains available through **Settings → General → Command line tool → Install command**.

## Choose an installation method

### Download a desktop installer {/* #install-the-desktop-app */}

1. Open [Open-Science Releases](https://github.com/aipoch/open-science/releases).
2. Download the package that matches your operating system and CPU architecture.
3. Read the installer license, complete installation and start the app. First run opens the welcome and provider-connection flow; data location, Agent and Notebook settings are available in **Advanced options**.
4. If the operating system blocks an unsigned app, download it again from the official AIPOCH GitHub repository and follow the platform's security prompt only after checking the source.

Choose from the **Assets** attached to the release, not the automatically generated source-code ZIP. Availability depends on that release's published assets.

<PlatformContent platform="macos">

| Computer | Identify the architecture | Package and installation |
| --- | --- | --- |
| macOS, Apple Silicon | About This Mac shows an Apple M-series chip | Choose `mac-arm64.dmg`; open it, drag the app to Applications, then launch it there |
| macOS, Intel | About This Mac shows an Intel processor | Choose `mac-x64.dmg`; install into Applications. The app requires macOS 12 or later |

**Install with Homebrew**

You can also install with Homebrew:

~~~bash
brew install --cask open-science
~~~

Homebrew selects Apple Silicon or Intel automatically. After installation, open **Settings → General** and confirm the installed version; a package manager can resolve a newer release than the documentation baseline. [Tagged installation instructions](https://github.com/aipoch/open-science/blob/v0.27.0/README.md).

</PlatformContent>

<PlatformContent platform="windows">

Official Windows installers are code-signed from v0.33.2; v0.33.3 extends signing to bundled executables. Download from the [official download page](https://aipoch.com/open-science/download) or [GitHub Releases](https://github.com/aipoch/open-science/releases), and follow the official verification notes to check the package source.


| Computer | Identify the architecture | Package and installation |
| --- | --- | --- |
| Windows | Settings → System → About → System type | Choose the matching `win-…-setup.exe`; run the current-user installer and follow its location prompts |

1. Open the downloaded Windows installer and proceed to the installation-location page.
2. Keep the default location or select **Browse…** to choose a folder for the application, then select **Install**.
3. Wait for the completion page. Leave the launch option selected and choose **Finish** to open Open-Science.
4. Follow [First-time setup](onboarding.md) to check the environment and configure the data location, agent and model.

</PlatformContent>

<PlatformContent platform="linux">

| Computer | Identify the architecture | Package and installation |
| --- | --- | --- |
| Ubuntu / Debian | `uname -m`: `x86_64` means x64, `aarch64` means ARM64 | Choose the matching `.deb`, open it with the system package installer, then launch from the application menu |
| Other supported Linux distributions | Check `uname -m` | Choose the matching `.AppImage`, allow execution in the file's permissions, then open it; resolve any dependency error reported by the distribution |

v1.4.5 provides Linux **x64 and ARM64** packages. For ARM64, select `aipoch-open-science-1.4.5-linux-arm64.AppImage` or `aipoch-open-science_1.4.5_arm64.deb`. The x64 counterparts are `aipoch-open-science-1.4.5-linux-x86_64.AppImage` and `aipoch-open-science_1.4.5_amd64.deb`. Download from the selected release's official Assets and match the result of `uname -m`.

</PlatformContent>

The installation location stores the application; **Data location** in the setup wizard stores research files and runtimes. Set them separately. After installation, continue with [First-time setup](onboarding.md).

### Use the standalone CLI {/* #standalone-cli */}

For a terminal/browser installation, download a matching standalone CLI archive from [v1.4.5](https://github.com/aipoch/open-science/releases/tag/v1.4.5). It bundles Node, the backend and Web UI. Extract the complete directory, then follow [CLI setup](../reference/cli.md#terminal-setup). Keep the CLI and backend from the same installation together.

#### Homebrew CLI {/* #homebrew-cli */}

Install or manage the Homebrew CLI with `brew install aipoch/tap/open-science`, separately from the desktop cask. Check the version actually offered by Homebrew; the formula may lag behind a GitHub release. Installation does not start a system service. If launchers conflict, inspect `type -a open-science` and use `"$(brew --prefix aipoch/tap/open-science)/bin/open-science"` for that installation.

#### Linux CLI packages {/* #linux-cli-packages */}

For Linux terminal/browser use, choose **open-science-cli**, separately from the **aipoch-open-science** desktop package. Download the matching package and `CLI-PACKAGE-SHA256SUMS.txt` from [v1.4.5 Assets](https://github.com/aipoch/open-science/releases/tag/v1.4.5), then verify before installing.

| Distribution / architecture | v1.4.5 CLI asset |
| --- | --- |
| Debian / Ubuntu, x64 | `open-science-cli_1.4.5_amd64.deb` |
| Debian / Ubuntu, ARM64 | `open-science-cli_1.4.5_arm64.deb` |
| Fedora, x64 | `open-science-cli-1.4.5-1.x86_64.rpm` |
| Fedora, ARM64 | `open-science-cli-1.4.5-1.aarch64.rpm` |

Install the downloaded file with the appropriate package manager. These examples use x64; use the ARM64 filename when appropriate.

```bash
# Debian / Ubuntu
sudo apt install ./open-science-cli_1.4.5_amd64.deb
# Fedora: use this instead of the apt command
sudo dnf install ./open-science-cli-1.4.5-1.x86_64.rpm
```

Run `open-science-cli start --no-open`, then `open-science-cli status --json`. Once running, use `open-science-cli url` to open the authenticated local Web interface; keep that URL private. Continue with [CLI setup](../reference/cli.md#terminal-setup) for model configuration and `doctor` checks, replacing `open-science` with `open-science-cli` in those commands.

The package bundles Node, the backend and Web UI. It does not install Python/R or create an automatically started system service. The OS credential store and sandbox prerequisites still apply; see [headless Linux credentials](../reference/server.md). Use `open-science-cli` explicitly when a desktop launcher is also installed.

Before upgrading or removing the package, finish work and stop **every profile started by that package**. Install the next downloaded package through apt/dnf; there is no AIPOCH apt/dnf repository configured by this installation. Package removal preserves research data and credentials. The [official package guide](https://github.com/aipoch/open-science/blob/v1.4.5/docs/standalone-runtime.md#linux-cli-distribution-packages) describes command conflicts and platform requirements.

### Run from source

You need Git, Node.js 24, npm, and the platform build prerequisites for Electron. Install or select an agent framework in the application. During installation, the repository generates the Prisma Client, applies app patches, and prepares Electron native dependencies.

For a reproducible source installation, choose the intended release tag from [Changelog](../changelog/v1.4.5.md) before installing dependencies. A default clone follows the branch rather than a fixed release. Record the selected tag, source commit and runtime versions so another person can reproduce the environment.

Replace `RELEASE_TAG` below with the exact tag shown on the selected release (including its leading `v`). To follow ongoing development instead, omit `--branch RELEASE_TAG --depth 1`; that checkout will follow the default branch.

```bash
git clone --branch RELEASE_TAG --depth 1 https://github.com/aipoch/open-science.git
cd open-science
npm install
npm run dev
```

Before packaging a production build, run:

```bash
npm run build
```

Use the selected tag's package.json and [standalone runtime guide](https://github.com/aipoch/open-science/blob/v1.4.5/docs/standalone-runtime.md) for its build targets and dependencies. `npm run dev:web` develops the Node/Web entry point; `npm run dev` also prepares the desktop client. Use an isolated configuration directory to keep test data separate.

## Complete first-time setup

### First-run requirements {/* #external-services-and-runtimes */}

| Capability | Required? | Purpose |
| --- | --- | --- |
| Built-in Open-Science Agent | Included; default for new setups | Runs agent sessions without a separate Agent framework installation |
| Codex / Claude Agent / OpenCode / CodeBuddy / Pi | Optional | Install or detect the runtime only if you choose an external framework |
| Model access | Required for agent requests | A supported subscription or API provider; subscription access does not require a separate API key |
| Python or R | Optional | Runs notebook code; use a detected system environment or an app-managed environment |
| Network access | Recommended | Installs runtimes and connects providers, GitHub, remote services, and MCP Connectors |
| SSH host | Optional | Runs remote jobs and retrieves results through the Compute panel |

### Local data

The setup wizard shows the managed data location for large research files such as artifacts, Notebook files and environments. Application settings and conversation history remain in the configuration location. Moving the research data location is not a complete application backup. Keep it separate from the source repository; use [Storage](storage.md) to relocate it instead of manually moving internal files while the app is running.

## Confirm that the app is ready {/* #installation-is-complete-when */}

The application opens, the required Environment checks pass, the selected Agent is ready and active, and model access is verified. The default Open-Science Agent is included with the app; only an external framework you choose needs separate installation or detection. Python/R setup is additionally required only for work that executes those languages. Opening a CSV or PDF preview does not validate a Notebook runtime. Follow [First-time setup](./onboarding.md), then [Provider and local model setup](./providers.md).

## Check for application updates {/* #choose-a-reproducible-version-and-update-deliberately */}

In **Settings → General**, read the installed version and use **Check now** to check update availability. Inspect the listed version before installing it, and finish active work first. A development source build may report updates differently from a packaged installation. Keep a copy of important exported results before an update; do not rename the application's internal data directories.

From 1.0, `open-science update` is removed. Update the app through its desktop controls or official installer, and update a CLI installation through the installer/package manager that owns it. If **Check now** does not yet offer a published release, check the official release page; deleting configuration or resetting the app will not promote an update channel.

<PlatformContent platform="macos">

If **Install Open-Science before updating** appears, the app is running from a read-only location. Choose **Install in Applications**, or move the app there in Finder. After installation, use **Restart** or quit this copy and reopen the one in Applications, then check for updates again. **Continue using** keeps the current copy open; it does not make that location updateable. If installation fails, follow the displayed error before retrying.

</PlatformContent>

<PlatformContent platform="windows">

Reinstalling retains existing data. If you deliberately need a fresh start after a data problem, see [Reset local Windows data](troubleshooting.md#windows-data-reset). This separate tool deletes data; it is not part of an ordinary update.

</PlatformContent>

## Troubleshoot installation and startup {/* #first-checks-when-startup-fails */}

| Where it fails | First checks |
| --- | --- |
| Desktop installer or app launch | Check the package source, OS and CPU architecture, then read the operating-system prompt. |
| Source installation | Confirm `node --version` and `npm --version`, and that `npm install` completed. Retry an interrupted dependency installation. |
| First-time setup | Read the failed Environment check and resolve its stated requirement before continuing. |
| First agent request | Confirm an Active/Ready Agent and run **Test connection** on the Model page. |
| Provider or local browser connection | Inspect the reported port, proxy or certificate error; see [Troubleshooting](troubleshooting.md). |

## Product naming after v0.31.0 {/* #product-name */}

The current interface and new packages use **Open-Science** consistently. Upgrading preserves existing installation names and locations, research data, credentials and settings. An older installation path containing `Open Science` is not by itself an upgrade failure; do not rename or move its data folders to match the new display name.

## Upgrade to 1.0 and understand compatibility {/* #version-compatibility */}

1. Finish active research and back up the configuration directory plus any separately configured data location. One `.science` export is not a backup of the entire profile.
2. Close desktop/backend instances using the installation, then upgrade through the official installer. Preserve the original profile, data and OS credential store.
3. Reopen and check the version, projects, sessions, files, model and runtimes before continuing. A binary downgrade does not roll back data; older binaries may not read newer saved data.

1.0 retains existing historical upgrade and import paths; the version number does not require a profile reset. The [1.x compatibility policy](https://github.com/aipoch/open-science/blob/v1.3.0/docs/compatibility.md) covers documented CLI/SDK and Task automation interfaces, forward imports of valid `.science` packages, and supported profile upgrades. It does not guarantee identical model answers, third-party availability or deterministic reproduction of a whole research session, or cross-platform transfer of OS-protected credentials. Security fixes target the latest stable release.

## Install the CLI with npm {/* #npm-cli */}

Use Node.js **22.13 or later** for the published CLI/backend package. In a terminal, install and inspect the invoked version:

```bash
npm install --global --include=optional @aipoch/open-science@1.4.5
open-science version --json
open-science help
```

Then follow [terminal setup](../reference/cli.md#terminal-setup) to initialize a profile, start its backend and configure a model. Installation alone does not log you in or install Python/R. If a desktop or Homebrew launcher already uses the same command name, inspect which executable your shell selects before continuing. Stop every backend owned by an installation before upgrading that installation; retain its profile and update through its original package manager.

## Follow an update through to installation {/* #update-progress */}

In **Settings → General**, read the installed version and choose **Check now**. Review the offered release and the update dialog's download and preparation state. Download completion is not installation completion; verify the installed version after relaunch. Windows shows the installer during automatic updates. Wait for it to finish before reopening the app.

On supported packaged stable installations, **Automatically download updates** controls background preparation and is enabled by default. You can turn it off and keep using manual checks and downloads. Automatic downloads require positive evidence of an unrestricted, unmetered network and enough storage. If the network cannot be classified, storage is insufficient or the location is unwritable, follow the manual path.

| Platform | Eligible automatic behavior | When to use manual installation |
| --- | --- | --- |
| macOS | An eligible prepared update can install when you quit the app | Read-only volumes, App Translocation, unwritable installations or unsupported channels |
| Windows | Prepare an update for the next launch once the workspace is ready and the desktop is idle in the background | Preparation is blocked, the channel is unsupported or the installer is offered instead |
| Linux AppImage | Prepare the next-launch update in the background; keep the existing AppImage path | The update cache is unwritable, space is insufficient or the package format is unsupported |

Finish active work and allow Notebook cleanup to complete before quitting or restarting. Use **Restart to update** or **Open installer** according to the dialog, then verify the version and original projects. Linux DEB and standalone CLI installations follow their own [installation channel](#manual-update); a web workspace is not a desktop auto-updater.

If preparation fails or automatic installation is unavailable, use **Installation instructions** and the official package. Do not force the app closed during cleanup.

## Install an update manually {/* #manual-update */}

In the update dialog, open **Installation instructions**. Use **Download from website** if you do not have a package. For a confirmed downloaded installer, choose **Show in Finder**, **Show in File Explorer** or **Show in file manager**, depending on the platform. Keep that folder open while quitting the app.

Save work and wait for active installation or cleanup to finish before starting another installer. On macOS, open the DMG or unzip the package and replace Open-Science in Applications. On Windows, run the installer using the existing installation folder. On Linux, install the matching DEB or replace the AppImage and retain executable permission. Follow the instructions for your actual package format.

If the installer is missing or has changed, download it again; revealing a package does not run it. Reopen Open-Science and check **Settings → General**, then confirm your original projects and data. When upgrading standalone CLI files, first [verify that all affected services have stopped](../reference/server.md#application-update-behavior).

## Check research data after a Windows update {/* #windows-update-data */}

The v1.0.6 Windows installer preserves research data stored beside the application and fixes installation into deep folder paths. Finish active work, keep a backup of important projects, then use the official installer for the update. After reopening, check **Settings → Storage**, open an existing project and confirm that its files are available before resuming a task.

The preservation fix is not a backup or permission to move managed data by hand. Use the [storage controls](storage.md) when changing its location.

## Handle update preparation blockers {/* #update-preparation */}

Finish active work before installing an update. If preparation names a blocking process, close the relevant program normally and retry. Avoid forcing unrelated processes to quit. v1.0.8 corrects several macOS and Windows occupancy checks; the dialog's remaining blocker still needs attention.

If automatic installation is unavailable, use the manual-install help link in **Settings → General**, download the matching official package and check its checksum. After relaunch, confirm the installed version and original projects. If recovery fails, collect the diagnostic log from General; it retains the underlying error for troubleshooting.

### macOS differential downloads {/* #differential-updates */}

From v1.3.5, macOS in-app updates use signed **Sparkle delta** packages instead of ZIP blockmaps. The patch must match the installed version and pass verification. If a delta is missing or cannot be prepared, the updater does not silently download the full package. Read the displayed error, retry a temporary download failure, or use the [official manual installer](#manual-update). After relaunch, confirm the version and original projects. Automatic installation still follows the [platform and channel conditions](#update-progress).

## Update from v1.3.0 when installation is blocked {/* #update-from-130 */}

If v1.3.0 says another process is using the installation even after active work has finished, its updater may have mistaken an app-owned background process for an external blocker. Download the official v1.3.1 package for your platform, fully quit Open-Science and stop its background service, then follow the [manual installation steps](#manual-update). For a CLI-managed profile, check [service status and stopping](../reference/server.md#lifecycle-commands) before replacing files.

Reopen the app, confirm v1.3.1 in **Settings → General**, and check your original projects and data location. Profiles and research data are retained. This fix applies to updates started from v1.3.1; a newly downloaded package cannot change the updater still running in v1.3.0.

## Windows updates from v1.3.4 {/* #windows-134 */}

v1.3.4 recognizes the built-in Agent and image helper as app-owned processes during update preparation. If an older updater still reports one of these as a blocker after work finishes, use the [official manual installer](#manual-update) rather than repeatedly forcing processes to quit. Confirm the version and original projects after relaunch; the new package cannot repair an updater still running in an older version.

Stable Windows updates restore compact installer deltas in v1.3.4. v1.3.3 used a full installer. A full-package download can still be a fallback and does not by itself indicate failure.

## Allow space for a verified macOS update {/* #verified-update-cache */}

macOS reconstructs and verifies an update in an installation-scoped cache before replacing the installed app. Keep extra free disk space available during preparation. If preparation fails, the installed app is left untouched; resolve the displayed storage/download problem and retry. The prepared copy remains cached until a later update replaces it, so finishing the update does not immediately free all preparation space. Do not delete live installation files to recover that space.
