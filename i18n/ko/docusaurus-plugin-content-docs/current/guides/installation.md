---
title: "설치 및 업데이트"
last_update:
  date: '2026-12-17'
---

import PlatformGuide, {PlatformContent} from '@site/src/components/PlatformGuide';

# 설치 및 업데이트 {/* #installation-and-updates */}

대부분의 사용자는 GitHub 릴리스에서 데스크탑 패키지를 설치해야 합니다. 기여자 또는 최신 코드를 테스트하는 사람이 소스에서 앱을 실행할 수 있습니다. Electron 데스크톱 클라이언트는 공용 노드 백엔드에 연결되며, 정통 로컬 브라우저 인터페이스를 제공합니다.

<PlatformGuide />

**현재 포장:** [v1.4.5 자산](https://github.com/aipoch/open-science/releases/tag/v1.4.5)에는 데스크탑 설치, 독립 CLI 아카이브 및 Linux CLI `.deb`/`.rpm` 패키지가 포함되어 있습니다. 예정된 설치 유형과 아키텍처를 선택하고, 같은 릴리스에서 체크섬을 확인합니다. 데스크톱 발사기는 **Settings → General → Command line tool → Install command**을 통해 사용할 수 있습니다.

## 설치방법 선택 {/* #choose-an-installation-method */}

### 데스크톱 설치 프로그램 다운로드 {/* #install-the-desktop-app */}

1. [Open-Science 출시](https://github.com/aipoch/open-science/releases)을 엽니다.
2. 운영 체제 및 CPU 아키텍처와 일치하는 패키지를 다운로드하십시오.
3. 라이선스를 읽고 설치를 마친 뒤 앱을 시작합니다. 환영과 제공업체 연결 흐름이 열리며 저장 위치, Agent, Notebook은 **Advanced options**에서 설정합니다.
4. 운영 체제가 서명되지 않은 응용 프로그램을 차단하면 공식 AIPOCH GitHub 저장소에서 다시 다운로드하고 소스를 검사 한 후 플랫폼의 보안 프롬프트를 따르십시오.

릴리스에 첨부된 **투자정보**에서 선택하면 자동으로 생성된 소스 코드 ZIP이 아닙니다. Availability는 그 릴리스의 출판 자산에 달려 있습니다.

<PlatformContent platform="macos">

| (주)디지 | 건축의 식별 | 패키지 및 설치 |
| --- | --- | --- |
| macOS, 애플 실리콘 | 이 맥에 대해 Apple M-series 칩을 보여줍니다. | 제품 정보 `mac-arm64.dmg`; 응용 프로그램에 응용 프로그램을 드래그 한 다음 그것을 실행 |
| macOS, 인텔 | 이 맥에 대해 인텔 프로세서를 보여줍니다 | 제품 정보 `mac-x64.dmg`; 적용분야 응용 프로그램은 macOS 12 이상 필요 |

**Homebrew로 설치**

홈 Brew로도 설치할 수 있습니다:

~~~bash
brew install --cask open-science
~~~

Homebrew는 Apple Silicon 또는 Intel을 자동으로 선택합니다. 설치 후, **Settings → General**을 열고 설치 된 버전을 확인; 패키지 관리자는 문서 기본보다 더 새로운 릴리스를 해결할 수 있습니다. [태그 설치 지침](https://github.com/aipoch/open-science/blob/v0.27.0/README.md).

</PlatformContent>

<PlatformContent platform="windows">

공식 Windows 설치자는 v0.33.2에서 부호 서명됩니다; v0.33.3은 번들로 실행할 수 있는 서명을 확장합니다. [공식 다운로드 페이지](https://aipoch.com/open-science/download) 또는 [GitHub 출시](https://github.com/aipoch/open-science/releases)에서 다운로드하고 패키지 소스를 확인하기위한 공식 검증 노트를 따르십시오.


| (주)디지 | 건축의 식별 | 패키지 및 설치 |
| --- | --- | --- |
| Windows | 설정 → 시스템 → 시스템 유형에 대해 | 일치하는 것을 선택하십시오 `win-…-setup.exe`; 현재 사용자 설치 프로그램을 실행하고 위치 프롬프트를 따르십시오 |

1. 다운로드 Windows 설치 프로그램을 열고 설치 위치 페이지로 이동합니다.
2. 기본 위치를 유지하거나 응용 프로그램에 대한 폴더를 선택하려면 **Browse…**을 선택하십시오. 다음 **Install**을 선택하십시오.
3. 완료 페이지가 기다립니다. **Finish**을 선택하여 Open-Science을 엽니다.
4. [초기 설정](onboarding.md)을 따라 환경을 확인하고 데이터 위치, 에이전트 및 모델을 구성합니다.

</PlatformContent>

<PlatformContent platform="linux">

| (주)디지 | 건축의 식별 | 패키지 및 설치 |
| --- | --- | --- |
| 우분투 / 데비안 | `uname -m`: `x86_64` x64를 의미한다. `aarch64` 의미 ARM64 | 일치하는 것을 선택하십시오 `.deb`, 시스템 패키지 설치 프로그램으로 열고, 응용 프로그램 메뉴에서 실행 |
| 다른 지원 Linux 배급 | 【특전】 `uname -m` | 일치하는 것을 선택하십시오 `.AppImage`, 파일의 권한에서 실행을 허용, 다음 그것을 엽니 다; 배포에 의해보고 된 모든 의존성 오류를 해결 |

v1.4.5는 Linux **x64와 ARM64** 패키지를 제공합니다. ARM64의 경우 `aipoch-open-science-1.4.5-linux-arm64.AppImage` 또는 `aipoch-open-science_1.4.5_arm64.deb`을 선택하십시오. x64는 `aipoch-open-science-1.4.5-linux-x86_64.AppImage` 및 `aipoch-open-science_1.4.5_amd64.deb`입니다. 선택한 릴리스의 공식 자산에서 다운로드하고 `uname -m`의 결과를 일치합니다.

</PlatformContent>

설치 위치에는 애플리케이션을 저장하고, 설정 마법사의 **Data location**에는 연구 파일과 실행 환경을 저장합니다. 두 위치는 별도로 설정합니다. 설치 후 [초기 설정](onboarding.md)을 진행하세요.

### 독립 CLI 사용 {/* #standalone-cli */}

터미널/브라우저 설치를 위해, [v1.4.5](https://github.com/aipoch/open-science/releases/tag/v1.4.5)에서 일치 독립 CLI 아카이브를 다운로드하십시오. 노드, 백엔드 및 웹 UI를 묶습니다. 완전한 디렉토리를 추출 한 다음 [CLI 설정](../reference/cli.md#terminal-setup)을 따르십시오. CLI을 유지하고 같은 설치에서 백엔드를 함께 유지하십시오.

#### 홈 양조장 CLI {/* #homebrew-cli */}

`brew install aipoch/tap/open-science`과 함께 Homebrew CLI을 설치하거나 관리하여 데스크톱 케이스에서 별도로 관리합니다. 실제로 Homebrew에서 제공하는 버전을 확인; 공식은 GitHub 릴리스 뒤에 지연 될 수 있습니다. 설치는 시스템 서비스를 시작하지 않습니다. 발사자 충돌이면 `type -a open-science`을 검사하고 그 설치를 위해 `"$(brew --prefix aipoch/tap/open-science)/bin/open-science"`을 사용하십시오.

#### Linux CLI 패키지 {/* #linux-cli-packages */}

Linux 단자/브로셔 사용을 위해, **개방 과학 - cli**를, **aipoch-open-과학** 탁상용 포장에서 따로따로 선택하십시오. [v1.4.5 자산](https://github.com/aipoch/open-science/releases/tag/v1.4.5)에서 일치하는 패키지 및 `CLI-PACKAGE-SHA256SUMS.txt`을 다운로드하고 설치하기 전에 확인하십시오.

| 유통/건축 | v1.4.5 CLI 자산 |
| --- | --- |
| 데비안 / 우분투, x64 | `open-science-cli_1.4.5_amd64.deb` |
| 데비안 / 우분투, ARM64 | `open-science-cli_1.4.5_arm64.deb` |
| 페도라, x64 | `open-science-cli-1.4.5-1.x86_64.rpm` |
| 페도라, ARM64 | `open-science-cli-1.4.5-1.aarch64.rpm` |

적절한 패키지 관리자로 다운로드 된 파일을 설치합니다. 이 예제는 x64를 사용합니다. 적절한 경우 ARM64 파일명을 사용합니다.

```bash
# Debian / Ubuntu
sudo apt install ./open-science-cli_1.4.5_amd64.deb
# Fedora: use this instead of the apt command
sudo dnf install ./open-science-cli-1.4.5-1.x86_64.rpm
```

`open-science-cli start --no-open`을 실행하고 `open-science-cli status --json`을 실행합니다. 일단 실행되면, 정통 로컬 웹 인터페이스를 열려면 `open-science-cli url`을 사용하십시오. URL을 개인적으로 유지하십시오. [CLI 설정](../reference/cli.md#terminal-setup) 모델 구성 및 `doctor` 체크를 위해 계속하여 `open-science`를 `open-science-cli`로 대체합니다.

패키지 번들 노드, 백엔드 및 웹 UI. Python/R을 설치하지 않거나 자동으로 시스템 서비스를 시작하지 않습니다. OS credential 상점과 sandbox prerequisites는 아직도 적용합니다; [헤드리스 Linux 자격](../reference/server.md) 참조. 데스크톱 발사기가 설치되면 `open-science-cli`을 명시적으로 사용하십시오.

격상시키기 전에 또는 포장을 제거하기 전에, 끝 일 및 정지 **모든 프로파일은 그 패키지에 의해 시작**. apt/dnf를 통해 다음 다운로드 패키지를 설치; 이 설치에 의해 구성 된 AIPOCH apt/dnf 저장소가 없습니다. 포장 제거는 연구 자료와 credentials를 보존합니다. [공식 패키지 가이드](https://github.com/aipoch/open-science/blob/v1.4.5/docs/standalone-runtime.md#linux-cli-distribution-packages)은 명령 충돌과 플랫폼 요구 사항을 설명합니다.

### 소스에서 실행 {/* #run-from-source */}

Git, Node.js 24, npm 및 Electron을 위한 플랫폼 빌드가 필요합니다. 응용 프로그램에서 에이전트 프레임 워크를 설치 또는 선택. 설치 중에 저장소는 Prisma Client를 생성하고 앱 패치를 적용하고 Electron native Dependencies를 준비합니다.

재현 가능한 소스 설치를 위해, 의존성을 설치하기 전에 [관련 링크](../changelog/v1.4.5.md)에서 의도한 릴리스 태그를 선택하십시오. 기본적으로 clone은 고정 릴리스보다는 분기를 따릅니다. 선택된 태그, 소스 커밋 및 런타임 버전을 기록하므로 다른 사람이 환경을 재현 할 수 있습니다.

선택된 릴리즈에 표시된 정확한 태그로 아래 `RELEASE_TAG`을 대체하십시오. (`v`)를 포함합니다. 지속적인 개발을 따르기 위하여 대신, omit `--branch RELEASE_TAG --depth 1`; 체크 아웃은 기본 지점을 따라합니다.

```bash
git clone --branch RELEASE_TAG --depth 1 https://github.com/aipoch/open-science.git
cd open-science
npm install
npm run dev
```

포장하기 전에 생산 빌드, 실행 :

```bash
npm run build
```

선택한 태그의 package.json 및 [독립 실행 시간 안내](https://github.com/aipoch/open-science/blob/v1.4.5/docs/standalone-runtime.md)을 사용하여 빌드 대상과 종속성을 제공합니다. `npm run dev:web`은 Node/Web 항목 포인트를 개발합니다. `npm run dev`은 데스크톱 클라이언트를 준비합니다. 격리된 구성 디렉토리를 사용하여 테스트 데이터를 분리합니다.

## 첫 번째 시간 설정 완료 {/* #complete-first-time-setup */}

### 첫 실행 준비 사항 {/* #external-services-and-runtimes */}

| 공급 능력 | 견적 요청 | 제품정보 |
| --- | --- | --- |
| 내장 Open-Science Agent | 앱에 포함되며 새 설정의 기본값 | 별도 Agent 프레임워크 설치 없이 대화 실행 |
| Codex / Claude Agent / OpenCode / CodeBuddy / Pi | 선택 사항 | 외부 프레임워크를 선택한 경우에만 런타임 설치 또는 감지 |
| 모델 접근 | 에이전트 요청에 필요한 | 지원되는 구독 또는 API 공급자; 구독 액세스는 별도의 API 키가 필요하지 않습니다. |
| Python 또는 R | 옵션 정보 | 노트북 코드를 실행; 감지 시스템 환경 또는 앱 관리 환경 사용 |
| 네트워크 액세스 | (주) | 런타임을 설치하고 공급자, GitHub, 원격 서비스 및 MCP 커넥터를 연결 |
| SSH 호스트 | 옵션 정보 | Compute panel을 통해 원격 작업 및 검색 결과를 실행합니다. |

### 지역 정보 {/* #local-data */}

설정 마법사는 artifacts, Notebook 파일 및 환경과 같은 큰 연구 파일에 대한 관리 된 데이터 위치를 보여줍니다. Application 설정 및 대화 기록은 구성 위치에 남아 있습니다. 연구 데이터 위치가 전체 애플리케이션 백업이 아닙니다. 소스 저장소에서 분리 유지; [저장소](storage.md)을 사용하여 앱이 실행되는 동안 수동으로 내부 파일을 이동 대신 재구성합니다.

## 앱이 준비되어 있는지 확인하십시오. {/* #installation-is-complete-when */}

앱이 열리고 필수 환경 검사를 통과하며, 선택한 Agent가 준비되고 활성화되어 있고 모델 연결이 확인되면 요청을 실행할 수 있습니다. 기본 Open-Science Agent는 앱에 포함됩니다. 외부 프레임워크를 선택한 경우에만 별도 설치 또는 감지가 필요합니다. Python/R 설정은 해당 언어를 실행하는 작업에만 추가적으로 필요합니다. CSV 또는 PDF 미리보기를 열고 Notebook 실행 시간을 유효하지 않습니다. [첫 번째 시간 설정](./onboarding.md), [공급자 및 지역 모델 설정](./providers.md)을 따르십시오.

## 자주 묻는 질문 {/* #choose-a-reproducible-version-and-update-deliberately */}

**Settings → General**에서 설치 된 버전을 읽고 **Check now**을 사용하여 업데이트 가용성을 확인하십시오. 설치하기 전에 나열된 버전을 검사하고 활성 작업을 먼저 완료합니다. 개발 소스 빌드는 패키지 설치에서 다르게 업데이트 할 수 있습니다. 갱신의 앞에 중요한 수출한 결과의 사본을 지키십시오; 애플리케이션의 내부 데이터 디렉토리를 변경하지 마십시오.

1.0에서 `open-science update`이 제거됩니다. 데스크톱 컨트롤 또는 공식 설치 프로그램을 통해 앱을 업데이트하고, 설치자 / 패키지 관리자를 통해 CLI 설치를 업데이트하십시오. **Check now**이 아직 공개된 릴리스를 제공하지 않는 경우, 공식 릴리스 페이지를 확인하십시오. 구성을 삭제하거나 앱을 재설정하지 않습니다 업데이트 채널.

<PlatformContent platform="macos">

**업데이트하기 전에 Open-Science를 설치하세요**이 나타나면 앱이 읽기 전용 위치에서 실행됩니다. **응용 프로그램에 설치**을 선택하거나 Finder에서 앱을 이동하십시오. 설치 후, **다시 시작**을 사용하거나이 복사를 종료하고 응용 프로그램에서 하나를 다시 열면 다시 업데이트를 확인합니다. **계속 사용**는 현재 사본을 엽니다 지킵니다; 그것은 그 위치 업데이 트 할 수 없습니다. 설치가 실패한 경우, 다시 시도하기 전에 표시된 오류를 따르십시오.

</PlatformContent>

<PlatformContent platform="windows">

Reinstalling은 기존 데이터를 유지합니다. 데이터 문제 후 신선한 시작을 거부하면 [로컬 Windows 데이터를 재설정](troubleshooting.md#windows-data-reset)을 참조하십시오. 이 별도의 도구 삭제 데이터; 그것은 일반 업데이트의 일부가 아닙니다.

</PlatformContent>

## 문제 해결 설치 및 시작 {/* #first-checks-when-startup-fails */}

| 그것이 실패하는 곳 | 첫 번째 체크 |
| --- | --- |
| 데스크톱 설치자 또는 앱 출시 | 패키지 소스, OS 및 CPU 아키텍처를 확인 한 다음 운영 체제를 읽습니다. |
| 소스 설치 | 이름 &#42; `node --version` 으로 `npm --version`, 그리고 그 `npm install` 완료. 중단된 의존성 임명을 재기하십시오. |
| 초기 설정 | 실패한 환경 검사를 읽고 계속하기 전에 명시된 요구 사항을 해결하십시오. |
| 첫 번째 에이전트 요청 | Active/Ready Agent를 확인하고 실행하십시오. **Test connection** 모형 페이지에. |
| 공급자 또는 지역 브라우저 연결 | 보고된 항구, 프록시 또는 증명서 과실을 검열하십시오; 은 은 [문제 해결](troubleshooting.md). |

## v0.31.0 후에 제품 naming {/* #product-name */}

현재 인터페이스 및 새로운 패키지 사용 **Open-Science** 지속적으로. Upgrading는 기존의 설치 이름과 위치, 연구 자료, 자격 및 설정을 보존합니다. `Open Science`을 포함하는 오래된 임명 경로는 격상 실패 자체에 의해 아닙니다; 새 디스플레이 이름과 일치하는 데이터 폴더를 변경하지 마십시오.

## 1.0로 업그레이드하고 호환성을 이해 {/* #version-compatibility */}

1. 구성 디렉토리를 다시 완료하고 별도로 구성 된 데이터 위치. 하나의 `.science` 수출은 전체 프로필의 백업이 아닙니다.
2. 설치를 사용하여 데스크톱 / 백엔드 인스턴스를 닫고, 공식 설치 프로그램을 통해 업그레이드합니다. 원본 프로파일, 데이터 및 OS 자격 저장을 보존합니다.
3. 오픈 및 버전, 프로젝트, 세션, 파일, 모델 및 런타임을 계속 확인하십시오. 이진 downgrade는 뒤 자료를 구하지 않습니다; 이전의 binaries는 더 새로운 저장된 데이터를 읽지 않을 수 있습니다.

1.0 기존의 역사적인 업그레이드 및 수입 경로 유지; 버전 번호는 프로필 재설정이 필요하지 않습니다. [1.x 호환성 정책](https://github.com/aipoch/open-science/blob/v1.3.0/docs/compatibility.md)는 CLI/SDK 및 작업 자동화 인터페이스를 문서화하고, 유효한 `.science` 패키지의 수입을 전달하며, 지원된 프로파일 업그레이드를 제공합니다. OS-protected credentials의 동일한 모형 대답, 제삼자 가용성 또는 deterministic 재생산을 보장하지 않습니다. Security Fixes는 최신 안정된 출시를 목표로 합니다.

## npm에 CLI 설치 {/* #npm-cli */}

게시된 CLI/backend 패키지에 Node.js **22.13 이상**을 사용하십시오. 맨끝에서, 설치하고 invoked 버전을 검열하십시오:

```bash
npm install --global --include=optional @aipoch/open-science@1.4.5
open-science version --json
open-science help
```

그런 다음 [터미널 설정](../reference/cli.md#terminal-setup)을 사용하여 프로필을 초기화하고, 백엔드를 시작하고 모델을 구성하십시오. 혼자 설치는 Python/R에 로그인하거나 설치하지 않습니다. 데스크탑 또는 홈 양조장 발사기가 이미 동일한 명령명을 사용한다면, 쉘을 계속 실행할 수 있는지 검사합니다. 설치 전에 설치에 의해 소유 된 모든 백엔드를 중지; 원본 패키지 관리자를 통해 프로필 및 업데이트를 유지합니다.

## 설치를 통한 업데이트 {/* #update-progress */}

**Settings → General**에서 설치 된 버전을 읽고 **Check now**을 선택합니다. 제안 된 릴리스 및 업데이트 대화 상자의 다운로드 및 준비 상태를 검토하십시오. 다운로드 완료는 설치 완료되지 않습니다; relaunch 후에 설치된 버전을 확인합니다. Windows 자동 업데이트 시 설치 진행 상황이 표시됩니다. 완료 후 앱을 다시 여세요.

지원되는 안정판 패키지에서는 **Automatically download updates**가 백그라운드 준비를 제어하며 기본적으로 켜져 있습니다. 끄고 수동 확인과 다운로드를 계속 사용할 수도 있습니다. 자동 다운로드에는 데이터 사용량에 따른 과금이나 제한이 없는 연결임을 확인할 수 있어야 하며, 충분한 저장 공간도 필요합니다. 네트워크 상태를 확인할 수 없거나 공간이 부족하거나 위치에 쓸 수 없으면 수동으로 업데이트합니다.

| 회사연혁 | Eligible 자동 동작 | 수동 설치를 사용할 때 |
| --- | --- | --- |
| macOS | 앱을 종료할 때만 제공되는 앱을 설치할 수 있습니다. | 읽기 전용 볼륨, 앱 전환, 비독성 설치 또는 지원되지 않은 채널 |
| Windows | 작업공간이 준비되면 다음 실행에 대한 업데이트를 준비하고 바탕 화면은 배경에 속합니다. | 준비는 차단되고, 수로는 지원되지 않거나 설치자는 대신 제안됩니다 |
| Linux 앱이미지 | 배경에 다음 발사 업데이트 준비; AppImage 경로 유지 | 업데이트 캐시는 충분하지 않습니다, 공간은 충분하거나 패키지 형식은 지원되지 않습니다 |

Notebook을 제거하거나 재시작하기 전에 완료하기 전에 정리할 수 있습니다. 대화 상자에 따라 **Restart to update** 또는 **Open installer**을 사용하여 버전과 원래 프로젝트를 확인합니다. Linux DEB와 독립 CLI 임명은 그들의 자신의 [설치 수로](#manual-update)를 따릅니다; 웹 작업 공간은 데스크탑 자동 업데이트가 아닙니다.

준비가 실패하거나 자동 설치가 불가능한 경우 **Installation instructions** 및 공식 패키지를 사용하십시오. 앱이 정리 중에 닫히지 마십시오.

## 업데이트 수동 설치 {/* #manual-update */}

업데이트 창에서 **Installation instructions**를 엽니다. 패키지가 없으면 **Download from website**를, 확인된 다운로드가 있으면 운영체제에 맞게 **Show in Finder**, **Show in File Explorer**, **Show in file manager**를 사용합니다. 앱 종료 중에도 해당 폴더를 열어 둡니다.

작업을 저장하고 진행 중인 설치나 정리가 끝날 때까지 기다립니다. macOS는 DMG 또는 압축 파일을 열어 Applications의 Open-Science를 교체합니다. Windows는 기존 설치 폴더를 사용합니다. Linux는 맞는 DEB를 설치하거나 AppImage를 교체하고 실행 권한을 유지합니다. 실제 패키지 형식에 맞는 안내를 따르세요.

파일이 없어지거나 변경되면 다시 다운로드합니다. 위치 표시는 설치 실행이 아닙니다. 다시 실행한 뒤 **Settings → General**에서 버전, 원래 프로젝트와 데이터를 확인합니다. 독립 CLI를 교체하기 전 [대상 서비스가 모두 중지되었는지 확인](../reference/server.md#application-update-behavior)합니다.

## Windows 업데이트 후 연구 데이터 확인 {/* #windows-update-data */}

v1.0.6 Windows 설치 프로그램은 앱 옆에 저장된 연구 데이터를 보존하고 깊은 폴더 경로 설치 문제를 수정합니다. 진행 중인 작업을 마치고 중요한 프로젝트를 백업한 뒤 공식 설치 프로그램으로 업데이트하세요. 다시 열면 **Settings → Storage**와 기존 프로젝트의 파일을 확인한 후 작업을 계속합니다.

이 수정은 백업을 대신하거나 관리 중인 데이터를 수동으로 옮겨도 된다는 뜻이 아닙니다. 위치를 바꾸려면 [저장소 설정](storage.md)을 사용하세요.

## 핸들 업데이트 준비 차단기 {/* #update-preparation */}

업데이트 설치하기 전에 작업 완료. 프로덕션이 블록 프로세스를 이름을 지정하면, 관련 프로그램을 일반적으로 닫고 재스트를 닫습니다. 실패를 방지하기 위해 관련 프로세스를 피하십시오. v1.0.8는 몇몇 macOS와 Windows 점령 체크를 정정합니다; 대화 상자의 나머지 차단제는 여전히주의해야합니다.

자동 설치가 사용할 수없는 경우 **Settings → General**의 수동 설치 도움말 링크를 사용하여 공식 패키지를 다운로드하고 체크섬을 확인하십시오. relaunch 후에, 설치된 버전 및 본래 프로젝트를 확인합니다. 복구가 실패하면 일반에서 진단 로그를 수집합니다. 문제 해결을 위한 underlying 오류를 유지합니다.

### macOS 차동 다운로드 {/* #differential-updates */}

v1.3.5부터 macOS 앱 내 업데이트는 ZIP blockmap 대신 서명된 **Sparkle delta** 패키지를 사용합니다. 설치된 버전에 맞아야 하며 검증을 통과해야 합니다. 델타가 없거나 준비되지 않으면 알림 없이 전체 패키지를 다운로드하지 않습니다. 오류를 읽고 일시적인 다운로드 실패는 재시도하거나 [공식 수동 설치 프로그램](#manual-update)을 사용하세요. 재실행 후 버전과 기존 프로젝트를 확인합니다. 자동 설치에는 여전히 [플랫폼 및 배포 채널 조건](#update-progress)이 적용됩니다.

## 설치가 차단될 때 v1.3.0에서 갱신 {/* #update-from-130 */}

v1.3.0이 또 다른 프로세스가 활성화 된 작업이 완료 된 후에도 설치를 사용하고 있다면, 업데이트자는 외부 차단제에 대한 앱 소유 배경 프로세스를 실수로 할 수 있습니다. 플랫폼을위한 공식 v1.3.1 패키지를 다운로드하고 Open-Science을 완전히 종료하고 배경 서비스를 중지 한 다음 [수동 설치 단계](#manual-update)를 따르십시오. CLI 관리 프로파일의 경우, 파일을 교체하기 전에 [서비스 상태 및 중지](../reference/server.md#lifecycle-commands)을 확인하십시오.

앱을 열고 **Settings → General**에서 v1.3.1을 확인하고 원본 프로젝트와 데이터 위치를 확인하십시오. 프로필 및 연구 자료는 유지됩니다. 이 수정은 v1.3.1에서 시작된 업데이트에 적용됩니다; 새로 다운로드 된 패키지는 v1.3.0에서 여전히 업데이 트를 변경할 수 없습니다.
## Windows 관련 기사 v1.3.4 {/* #windows-134 */}

v1.3.4은 업데이트 준비 중 앱 소유 프로세스로 내장 에이전트 및 이미지  헬퍼를 인식합니다. 이전 업데이트가 여전히 작업 종료 후 차단제로 하나가보고되면 반복적으로 종료 프로세스보다 [공식 매뉴얼 설치자](#manual-update)을 사용하십시오. relaunch 후에 버전과 본래 프로젝트를 확인하십시오; 새 패키지는 이전 버전에서 여전히 업데이트기를 복구 할 수 없습니다.

안정적인 Windows 업데이트는 v1.3.4의 컴팩트 설치 deltas를 복원합니다. v1.3.3는 전체 설치자를 사용했습니다. 풀 패키지 다운로드는 여전히 낙하 될 수 있으며 자체가 실패를 나타냅니다.

## macOS 업데이트 검증에 필요한 공간 {/* #verified-update-cache */}

macOS는 설치된 앱을 교체하기 전에 설치별 캐시에서 업데이트를 재구성하고 검증합니다. 준비 중에는 추가 여유 공간이 필요합니다. 준비에 실패하면 설치된 앱은 유지되므로 표시된 저장 공간·다운로드 문제를 해결하고 재시도하세요. 준비된 사본은 다음 업데이트가 대체할 때까지 남아 있으므로 완료 직후 모든 임시 공간이 반환되는 것은 아닙니다. 공간 확보를 위해 실행 중인 앱의 설치 파일을 삭제하지 마세요.
