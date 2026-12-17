---
title: "CLI 및 구조 출력"
last_update:
  date: '2026-12-17'
---

import PlatformGuide, {PlatformContent} from '@site/src/components/PlatformGuide';

# CLI 및 구조 출력 {/* #cli-and-structured-output */}

`open-science`을 사용하여 애플리케이션 상태를 검사하고 작업을 실행하고 커넥터 및 자격 증명을 관리하고 로컬 서비스를 운영합니다. 설치 실행기로 시작하고 로컬 인스턴스가 연결되도록 확인합니다.

<PlatformGuide />

**신청 updater는 제거했습니다:** v1.0.0 더 이상 `open-science update`를 받아 `--json` 양식을 포함. 데스크탑 업데이트 컨트롤 또는 원래 설치자 / 패키지 관리자를 사용하십시오. 이전 업데이트자 전용 출구 코드 5 및 6는 현재 CLI 테이블의 일부가 아닙니다. [업그레이드 안내](../guides/installation.md#version-compatibility) 참조.

## 터미널에서 설정 {/* #terminal-setup */}

데스크톱 실행기를 설치하고 v1.4.5 독립 아카이브를 사용하거나 [npm 설치 단계](../guides/installation.md#npm-cli)을 따르십시오. 독립 아카이브 번들 노드, 백엔드 및 웹 UI; 아래 추출 단계는 그 아카이브에 적용.

1. macOS 또는 Linux arm64/x64 또는 Windows x64를 선택하여 호스트와 일치합니다.
2. 완전한 아카이브를 writable 위치로 추출하십시오. 발사기, `backend` 및 `node-runtime`를 함께 유지하십시오; 시작자만 복사하면 스타트가 시작됩니다.
3. 그 디렉토리에서 `./open-science --help`을 macOS/Linux 또는 PowerShell에서 `./open-science.cmd --help`에서 실행합니다. PATH에 그 디렉토리를 추가 한 후 새로운 터미널을 열고 아래 `open-science`을 사용하십시오.
4. 현지 백엔드를 시작하고 readiness를 확인합니다. 혼자서 모델을 구성하지 않습니다.

```bash
open-science init
open-science start --no-open
open-science runtime list --json
open-science doctor --json
```

`init`은 응용 프로그램을 시작하지 않고 구성 디렉토리를 만듭니다. `--profile` aliases `--config-root` 휴대용 CLI 프로파일. init, start 및 then commands에 대한 동일한 절대 구성 디렉토리를 사용하십시오. 별도의 프로파일은 자체 설정이 있습니다. `runtime list`는 실행 실행 가능한 경로 없이 프레임 워크 읽기, 버전 및 관리/외부 소스를 검출합니다.

선택 사항: 별도의 Codex 런타임을 사용하려면:

```bash
open-science runtime install codex --json
open-science codex login
open-science doctor --json
```

로그인 흐름을 따르십시오. 이 옵션 명령은 관리 된 Codex 실행 시간을 준비하거나 복구하고 구독을 등록합니다. 외부 Codex 로그인 파일을 가져올 수 없습니다. 내장 에이전트는 청소 설치 기본 유지 하 고이 외부 실행 시간을 요구 하지 않습니다. 내장 에이전트와 Codex 구독을 사용하려면 **Settings → Model**에서 구독을 선택하고 구성하십시오. 기존 구성을 대체하는 것은 오히려 보고됩니다.

대신 OpenAI API 키를 사용하는 경우, 지원된 모델 ID와 함께 `provider add --type official --vendor openai --model MODEL_ID --api-key-env OPENAI_API_KEY --json`을 사용하며, 비밀 관리 환경을 통해 이미 공급된 키입니다. OpenAlex를 위해, `connector configure literature --openalex-key-env OPENALEX_API_KEY --json`를 사용하십시오. `open-science`과 명령을 모두 접목합니다. 명령의 인수에서 키 자체를 넣지 마십시오. 성공적인 자격 검사는 연구 쿼리 완료 또는 할당량은 유지되지 않습니다.

**뚱 베어**, 개별 **....**을 읽고 `doctor`에서 **이름 &#42;** 작업을 제안했습니다. `ready`이 false인 경우 보고서를 성공적으로 종료할 수 있습니다. 백엔드가 복부되면 의사가 3을 종료합니다. 보고된 우선권을 완료하고, 다시 확인한 후, [작업 실행](#run-input-and-control-flags)은 예정된 프로젝트에서 확인할 수 있습니다.

Homebrew 또는 Linux `.deb`/`.rpm` 임명을 위해, [포장 지침](../guides/installation.md#standalone-cli)를 따르십시오. Linux 배급 포장은 `open-science-cli`를 제공합니다; 이 페이지의 예제에서 명령을 대체하여 다른 데스크탑 실행기를 선택하지 않도록합니다.

## 관련 항목 {/* #entry-points */}

| 이름 &#42; | 자주 묻는 질문 | 명령 |
| --- | --- | --- |
| Installed 응용 프로그램 실행기 | **Settings → General → Command line tool → Install command** | `open-science --help` |
| 소스 체크 아웃 | 내장된 응용 및 저장소 의존성 | `node packages/open-science/cli.mjs --help` |
| 독립 CLI 아카이브 | 일치 OS/architecture; 완전한 추출 된 디렉토리를 보존 | `./open-science --help` 또는 `./open-science.cmd --help` |
| npm 클라이언트 / SDK | Node.js 22.13+ 및 실행 호환 백엔드; 설치하기 전에 패키지 요구 사항 확인 | 패키지 식별자 `@aipoch/open-science` |

설치된 발사기는 신청의 번들된 런타임을 사용합니다. 그 디렉토리가 PATH에서 absent 인 경우, 일반 패널의 표시 명령을 따르고 새로운 터미널을 엽니 다. 표시 브랜딩과 일치하는 실행할 수 없습니다.

<PlatformContent platform="windows">

**Install command** 후, 새로운 PowerShell 창을 열고 실행:

```powershell
Get-Command open-science | Select-Object Name, Source
open-science --help
open-science status --json
```

**Source**이 일반에 표시된 발사기에 해당되는 포인트를 확인하려면, 보통 사용자 프로필에서 `open-science.cmd`이 표시됩니다. 성공적인 도움 산출은 발사기 뛰기를 확인합니다. 상태가 `{"running":false}`을 반환하면 CLI은 실행 된 백엔드를보고하지 않았습니다. 이것은 데스크탑 창이 닫히지 않습니다. 작업 또는 다운로드 파일을 제출하기 전에 [서버 모드](server.md)을 사용하여 의도한 인스턴스를 확인합니다.

</PlatformContent>

## 작은 명령 줄 작업을 완료 {/* #complete-a-small-command-line-task */}

<p className="example-label"><strong>예시</strong> 명령줄에서 주의를 저장</p>

1. 위의 입력을 사용하여 명령을 설치합니다. 작업 모델과 함께 백엔드 실행을 유지, 데스크탑 또는 `start --no-open`을 통해.
2. `open-science status --json`을 실행하고 `open-science project list --json`을 실행합니다. 예정된 인스턴스를 확인하고 반환된 프로젝트 ID를 복사합니다.
3. 저장 `task.md` 와: **간단한 연결 체크 메모를 포함하는 프로젝트-note.md를 저장하십시오. 다른 파일을 읽거나 네트워크를 사용하지 마십시오.**
4. [입력 및 제어 플래그를 실행](#run-input-and-control-flags)에서 명령을 실행합니다. 우선순위 결과에서 ID를 취득한 후 각 위주를 대체합니다.
5. 허가를 위한 실행 일시 정지가 있는 경우, 해당 데스크탑 또는 인증된 브라우저 대화에 응답합니다. `--wait`은 작업이 계속되는 동안 시간을 할 수 있습니다. 다시 제출하기 전에 `run status RUN_ID --json`을 검사합니다.
6. 반환된 Markdown artifact ID를 선택하고, 새로운 로컬 파일명에 다운로드하고, 그것을 엽니다. 요청 된 artifact없이 완료 된 실행은 그 세션에서 후속을 요구합니다. artifact가 존재하지만 다운로드가 실패하면 [artifact 다운로드 복구](./api.md#a-completed-task-whose-file-will-not-download)을 따르십시오.

계획 첫 번째 작업을 위해 `--return-on-attention`을 사용하여 반품 된 계획을 검사하고 응용 프로그램 또는 플랜 명령을 통해 응답합니다. JSON 통합을 위해, 달리기, 완료, 실패 및 완료된 작업으로 모든 성공적인 HTTP 응답을 대우 대신 취소.

## 명령 가족 {/* #command-families */}

| 명령 | Arguments / 플래그 | 제품 정보 |
| --- | --- | --- |
| `project list` | `--json` | 자주 묻는 질문 |
| `project create` | 이름, 선택 `--description`, 중 하나 `--agent-context` / `--agent-context-file` | 프로젝트 만들기 |
| `project update` | ID 또는 정확한 이름, 공급된 metadata/context 분야 | 공급된 분야만 개조하십시오; `--clear-agent-context` 명시적으로 Clears context |
| `project session-defaults show` | 프로젝트 ID 또는 정확한 이름 | 새로운 세션에 대한 기본 읽기 |
| `project session-defaults update` | Project plus 세션 옵션 | concurrent-edit 보호와 기본 업데이트 |
| `run` | `--project`, 신속한 입력, 선택 `--session`, `--wait` | 시작 또는 계속 작업 |
| `run status` / `run cancel` | ID를 실행 | Inspect 또는 명시적으로 실행 취소 |
| `session status` | 세션 ID | 세션 상태 읽기 |
| `session config show` | 세션 ID | persisted/효과적인 구성 및 개정을 읽으십시오 |
| `session config update` | 세션 ID, `--revision`, 공급된 선택권 | 세션이 업데이트 될 때 변경 미래 회전 |
| `settings agent-routing show/update` | Framework 및 Reviewer/Subagent 라우팅 옵션 | 읽거나 atomically 업데이트 글로벌 라우팅 |
| `plan show/approve/reject/revise` | 세션 ID; 결정은 정확한 artifact 버전과 개정을 요구합니다 | 활동 계획에 대해 읽거나 응답 |
| `artifacts list` | 세션 ID | 저장된 artifacts를 읽으십시오 |
| `artifacts download` | Artifact ID는, `--output` | 외부 복사 저장 |

스크립트에서 프로젝트 ID를 사용합니다. CLI은 독특한 정확한 프로젝트 이름을 해결할 수 있습니다. 중복된 이름은 주변입니다. SDK/HTTP 여정은 ID를 직접 요구합니다. 프로젝트 컨텍스트는 16,000 문자까지 허용하며, 목록/create/update 결과는 `hasAgentContext`을 프라이빗 컨텍스트 바디보다 노출시킵니다.

`artifacts download`이 HTTP 500로 실패하면 이전 응용 프로그램을 업데이트하고 동일한 반환 된 Artifact ID를 재발시킵니다. [다운로드 복구 단계](api.md#a-completed-task-whose-file-will-not-download)은 실패한 파일 전송에서 완료된 작업을 구별합니다. 기존 출력을 얻기 위해 연구 작업을 다시 실행하지 마십시오.

## 커넥터 및 자격 관리 {/* #manage-connectors-and-credentials */}

이 명령은 실행 백엔드 및 저장된 설정을 사용합니다. 편집하기 전에 의도한 인스턴스를 확인합니다. 사용자 정의 Connector 및 자격 쓰기는 로컬 인증 연결이 필요합니다. 서버의 경우, SSH를 통해 해당 서버에서 CLI을 실행합니다.

| 명령 | 입력/결과 |
| --- | --- |
| 개방 과학 커넥터 목록 --json | 사용 가능한 커넥터의 안전한 설정보기 |
| 열린 과학 연결관 쇼 CONNECTOR_ID --json | 반환된 ID를 위한 Configuration/status |
| CONNECTOR_ID를 사용할 수 있는 개방 과학 커넥터 | 사용 가능한 설정 |
| 열린 과학 연결관 disable CONNECTOR_ID | 사용 가능한 환경 설정 |
| 개방 과학 커넥터 추가 --json | JSON stdin의 새로운 사용자 정의 MCP 정의 읽기 |
| open-science 연결관 갱신 CONNECTOR_ID --json | JSON stdin의 설정 업데이트 읽기 |
| 열린 과학 연결관은 CONNECTOR_ID를 제거합니다 | 사용자 정의 MCP 정의 제거 |
| 열린 과학 연결관 시험 CONNECTOR_ID --json | 별도의 연결을 통해 도구 발견, 다음 닫습니다. |
| 개방 과학 자격 목록 --json | raw secrets 없이 credential metadata를 읽으십시오 |
| 개방 과학 자격 추가 --json | JSON stdin의 새로운 자격 읽기 |
| 열린 과학 자격 갱신 CREDENTIAL_ID --json | JSON stdin에서 displayName 및/또는 secret를 업데이트하십시오 |

<p className="example-label"><strong>예시</strong> 로컬 Connector 구성 제출</p>

준비된 로컬 구성 파일을 제출하십시오:

~~~bash
open-science connector add --json < connector.json
~~~

| 구성 분야 | 자주 묻는 질문 |
| --- | --- |
| 이름 / displayName | 새로운 사용자 정의 Connector에 필요한; name/ID는 업데이트 중 안정적 유지 |
| (주)태국 | stdio, streamable_http 또는 sse; 또한 업데이트에 필요한 |
| 명령 / args | stdio에 대한 로컬 실행 및 옵션 인수 |
| 이름 &#42; | HTTP/SSE를 위한 엔드포인트 |
| envCredentialIds / 헤더CredentialIds | Bind 환경/헤더는 credential ID를 저장했습니다 |
| oauthCredentialId의 특징 | 기존 공유 OAuth credential |
| Omitted credential 바인딩 | 업데이트에 저장 된 값; 빈 환경/헤더 바인딩 객체는 맵을 명확하게합니다. |

사용자 정의 MCP 정의만 추가, 편집 또는 제거 할 수 있습니다. **Enabled**은 Specialist 액세스의 연결 또는 글로벌 재발급의 선택적 선호도입니다.

**제품정보**은 Connector을 활성화하거나 비즈니스 도구를 실행하지 않습니다. 그것은 성공, 옵션 도구 및 메시지; 발견은 10 초 및 실패 출구 비제로 경계됩니다. 번들된 Connector 살아있는 진단은 지원되지 않습니다. 테스트는 기존의 OAuth 토큰을 재생할 수 있지만, 첫 번째 버전의 브라우저 서명을 수행하지 않습니다.

Credential는 JSON stdin을 통해 비밀을 받아들입니다. 명령의 인수와 쉘 역사에서 그들을 유지하십시오. 토큰 입력 사용 displayName, 종류: 토큰 및 비밀; api_key도 지원됩니다. 반환된 createdCredential.id를 Connector에 Bind. 이 endpoints없이 이전 백엔드는 직접 설정 파일 편집에 떨어지지 않고 오류를 반환합니다.

## 입력 및 제어 플래그를 실행 {/* #run-input-and-control-flags */}

```bash
open-science project list --json
open-science run --project PROJECT_ID --prompt-file ./task.md --wait --json
open-science artifacts list SESSION_ID --json
open-science artifacts download ARTIFACT_ID --output ./result.csv --json
```

반환된 ID를 가진 자본화 된 위주자를 대체하십시오. 예를 들어, 설치에 존재하는 Skill 또는 공급자를 발명하지 않습니다.

| 팟캐스트 | 회사연혁 |
| --- | --- |
| `--prompt` / `--prompt-file` | 인라인 텍스트 또는 UTF-8 파일; stdin는 omitted 때 신속한 제공할 수 있습니다 |
| `--session` | 지정된 세션을 계속 |
| `--cwd` | 외부 작업 디렉토리; CLI은 상대적인 경로, 서버 canonicalizes를 해결하고 그것을 검증합니다 |
| `--approval-profile` | `ask`, `auto`, `full`; 기본 정보 `ask` |
| `--provider` + `--model` / `--provider-default-model` | 구성 공급자 및 명시적 또는 공급자 소유의 기본 모델을 선택하십시오. |
| `--reasoning-effort` | CLI 도움말 목록 `default`, `low`, `medium`, `high`, `xhigh`, `max`; UI 모델 선택은 다를 수 있습니다 |
| `--skill` | 반복 가능한 설치 Skill ID; 누락된 Skill을 설치하지 않습니다. |
| `--plan-first` | 실행하기 전에 계획 응답 필요 |
| `--auto-review` / `--no-auto-review` | 세션 자동 검토 |
| `--memory` / `--no-memory` | 세션 메모리 설정; 상호 독점 |
| `--specialist` | UUID 또는 안정적인 프로필 이름에 의해 새로운 세션을 확산; 프레젠테이션 디스플레이 이름은 routing ID가 아닙니다. |
| `--delegation allow/deny` | 새로운 delegated 일의 통제 입학; deny는 기존의 아이들을 취소하지 않습니다 |
| `--compute-host` | 반복 가능한 구성 호스트 ID; 실행 대상을 선택하면 SSH를 구성하지 않습니다. |
| `--enable-compute-host` / `--clear-compute-hosts` | 새로운 소유자 접근/과태 통제; 기존의 세션 액세스 변경 사용 구성 업데이트 |

외부 `cwd`은 콜러 소유 남아 있습니다. `--cwd`과 `--session`을 재사용하면 동일한 Canonical 디렉토리가 필요합니다. 실행 요청은 세션을 다시 찾을 수 없습니다. 호스트 옵션을 유지 기존 선택; 의도할 때 명시된 clearing operation을 사용한다.

## 대기, 주의 및 취소 {/* #waiting-attention-and-cancellation */}

| 옵션/state | 결과 |
| --- | --- |
| 이름 &#42; `--wait` | 입학 후 반환; 은둔 `id` 그리고, `sessionId` 나중에 투표하기 |
| `--wait` | 터미널 실행 상태의 대기 |
| `--wait --return-on-attention` | 구조화 된 계획 승인이 필요한 경우도 반환; 권한 프롬프트는 동일한 주의 조건이 아닙니다. |
| `--timeout-ms` | 종료 후 클라이언트 대기 중지; 서버가 계속 실행됩니다 |
| `--cancel-on-timeout` | 타임 아웃 후 Explicitly 취소; 명령은 여전히 timeout을보고 |
| `run cancel RUN_ID` | 취소 / 취소에 대 한 대기; 이미 완성 된 artifacts를 유지 |

계획 승인의 경우, 먼저 `plan show`을 읽고, 다음 `--artifact-version`과 `--revision`를 모두 공급합니다. stale 계획 결정은 더 새로운 계획에 적용 할 수 없습니다. 세션 구성 업데이트는 `session config show`에 의해 반환된 개정이 필요합니다. stale 업데이트 반환 `session_revision_conflict`. 활동적인 루트 시약, 시약 또는 Notebook 일은 `session_busy`를 가진 갱신을 막을 수 있습니다.

## Structured 산출과 출구 부호 {/* #structured-output-and-exit-codes */}

`--json`는 1개의 결과를 방출합니다. `--jsonl`는 `run --wait`, 스트림 이벤트와 실행 결과와 함께 사용할 수 있습니다. 두 가지를 결합하지 마십시오. 오류는 요청할 때 stderr에 구조화됩니다. `error.code`을 파고, 프로세스 종료 코드가 아닌.

다음과 같은 잘못된 옵션 응답은 로컬로 재현되었습니다.

```json
{"error":{"code":"invalid_cli_usage","message":"Use only one of --json or --jsonl."},"exitCode":2}
```

| 종료 코드 | 이름 &#42; |
| ---: | --- |
| 0 | 명령은 성공; 반환된 run/attention 상태를 검사합니다. |
| 1 | 일반/실행 실패, 타임아웃, 충돌, 또는 상태 보고 없음 실행 서비스 |
| 2 | 잘못된 CLI 사용 |
| 3 | 지역 daemon 사용 가능 |
| 4 | 프로젝트/런/session/artifact/Specialist는 찾을 수 없습니다 |

JSONL은 `run.progress` 및 `stream.resync-required`을 포함 할 수 있습니다. 재전송 후 재전송이 불가능한 경우, 재전송이 실행 상태; 이벤트 스트림은 영구적 인 역사를 가정하지 마십시오. Lifecycle 명령은 [헤드리스 서비스](./server.md)에 설명된 별도의 플래그 제한이 있습니다.

[CLI 구현](https://github.com/aipoch/open-science/blob/v1.4.5/packages/open-science/cli.mjs), [upstream 명령 가이드](https://github.com/aipoch/open-science/blob/v1.4.5/packages/open-science/CLI.md).

기술적인 참고: [CLI 계약](https://github.com/aipoch/open-science/blob/v1.4.5/packages/open-science/CLI.md).

## 무력한 실행 {/* #unattended-runs */}

`--permission-prompts none`을 `run`에 추가하여 무한하게 대기중인 인간 상호 작용을 중단하십시오. 선택한 승인 프로필 및 기억 보조금은 여전히 적용됩니다; 나머지 허가 요청은 거부되며, 사용자 질문은 쇠퇴하고, 인간 검토가 거부되는 계획입니다. 이것은 모든 작업을 승인하지 않습니다.

```bash
open-science run --project "Sequence and PDF Research" \
  --prompt "Summarize the existing public-data result. Do not request user input." \
  --approval-profile ask --permission-prompts none --wait --jsonl
```

옵션은 이 주장에만 적용되며 세션 선호도로 저장되지 않습니다. `--plan-first`과 결합할 수 없습니다. 최종 상태와 오류를 검사: 인간의 대기를 피하는 것은 작업 완료를 보장하지 않습니다. 호스트 기능 `permission-prompts-none`에 대한 클라이언트 체크; 이전 호스트가 `unsupported_capability`을 반환하면 일치하는 클라이언트와 앱을 업데이트합니다.

## Windows 발사기 경로 {/* #windows-launcher-paths */}

v1.3.5부터 Windows 데스크톱 설치 프로그램은 자동 설치 모드에서도 `open-science` 명령 실행기를 설치합니다. 새 PowerShell에서 `Get-Command open-science`, 이어서 `open-science --help`를 실행하세요. 명령이 없거나 이전 설치를 가리키면 **Settings → General → Command line tool → Install command**와 화면의 PATH 안내를 따릅니다. 작업을 제출하기 전에 백엔드와 모델 준비 상태도 확인하세요.

## 서비스를 시작하지 않고 CLI 정보 확인 {/* #local-information */}

```bash
open-science version --json
open-science help run
open-science paths --json
open-science paths --profile /ABSOLUTE/PATH/TO/PROFILE --json
```

이 명령들은 백엔드가 실행 중이 아니어도 작동합니다. `version` 은 연결된 서비스가 아닌 호출한 설치본의 버전을 표시합니다. `paths` 이 표시하는 값은 `cliPath`, `nodePath`, `startupConfigRoot` 및 `discoveryConfigRoots`이며 실행 중인 서비스나 연구 데이터 폴더를 식별하지 않습니다. 명시적 프로필은 시작·검색 위치만 선택하며 생성하지 않습니다. 경로에는 로컬 사용자 이름이 포함될 수 있으므로 공유 전에 검토하세요.

## 외부 MCP 클라이언트 연결 {/* #external-mcp */}

같은 프로필에 세 개의 로컬 **stdio** 항목을 구성합니다. **core**는 설정과 전달, **research**는 프로젝트·세션·실행·결정, **literature**는 문헌 작업을 담당합니다. v1.4.1 초기화는 프로필만 등록하며 백엔드를 시작하지 않습니다. 실행 파일과 프로필 경로를 실제 경로로 바꾸세요:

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

초기화 후 **get_service_status**를 확인합니다. 대상 프로필의 서비스가 꺼져 있고 시작이 필요할 때 **start_service**를 명시적으로 호출합니다. 새 서비스는 기본적으로 운영체제가 포트를 지정하며 기존 서비스는 포트를 유지합니다. 백엔드가 꺼져 있어도 로컬 안내와 기능 목록을 읽을 수 있습니다. MCP 클라이언트를 닫아도 명시적으로 시작한 서비스는 종료되지 않으므로 작업 후 직접 중지합니다.

클라이언트에서 각 항목의 도구를 검색합니다. 작업 전에 **list_capabilities**, **describe_capability**와 **get_agent_guide** 또는 `openscience://agent/guide`를 확인하세요. 추측한 이름이 아닌 반환된 리소스 ID를 사용합니다. 해당 CLI 검색 명령은 다음과 같습니다.

```bash
open-science tools list --json
open-science tools list setup --check-service --profile /absolute/path/to/profile --json
open-science tools describe doctor --json
open-science tools call get_agent_guide --json
```

`tools list`와 `tools describe`는 기능 목록을 확인합니다. `--check-service`는 기존 서비스를 조회하며 시작하지 않습니다. `tools call`은 표준 입력으로 JSON 객체를 받고 선택한 기능에 따라 쓰기를 수행할 수 있습니다. 재시도 전에 원래 접수 기록과 Run 상태를 확인하세요. 클라이언트 요청 취소는 수락된 Run을 취소하지 않습니다. **cancel_run**을 사용해야 합니다. 이 연결은 로컬 stdio이며 원격 MCP URL이 아닙니다.

클라이언트는 프로파일의 기존 허가를 수행한다. 그것은 지속적 프로젝트를 만들 수 있습니다, 구성 변경 및 파일을 작성하는 작업을 시작 또는 incurs 모델 비용. 승인은 여전히 Open-Science에서 동작을 필요로 할 수 있습니다. 쓰기 반복하기 전에 timeout 후에 현재 국가를 검열하십시오. 클라이언트를 닫거나 요청을 취소하지 않는 것은 허용되지 않습니다 연구 : **cancel_run**을 명시적으로 사용합니다. [공식 MCP 도구 및 권한 참조](https://github.com/aipoch/open-science/blob/v1.4.5/packages/open-science/CLI.md#external-agents-through-mcp) 참조.

패키지 명령의 경우 [CLI 수입 및 수출](../guides/research-packages.md#local-package-transfer)을 따르십시오.

### 호스트 내장 브라우저에서 열기 {/* #builtin-browser */}

Codex Desktop 또는 Doubao Work에서 Core MCP의 `open_in_builtin_browser`를 씁니다. 예시는 홈, 모델, Notebook 런타임, 프로젝트 세션 순서입니다. 한 번에 객체 하나를 보내고 마지막 두 ID는 바꾸세요.

- `{}`
- `{"section":"model"}`
- `{"section":"notebook"}`
- `{"projectId":"<id>","sessionId":"<id>"}`

`host_open_required`는 호스트가 아직 열어야 함을 뜻합니다. 로컬 인스턴스 접근 링크는 일회용이고 60초간 유효합니다. 기록, 미리 가져오기, 공유 없이 내장 브라우저에 바로 전달하고 탭을 확인하세요. 내장 브라우저가 없으면 `open_setup` 또는 `open_session`으로 시스템 브라우저를 엽니다.

### 연구 영상 {/* #session-film */}

[터미널에서 연구 영상 관리](../guides/research-films.md#film-cli) · [SDK / MCP](api.md#film-api)

### CLI 패키지 복구 {/* #mcp-installation-recovery */}

MCP이 `Cannot find package '@modelcontextprotocol/sdk'`로 종료되거나 CLI는 `Missing @aipoch/open-science-<platform>`를 보고하고 클라이언트와 플랫폼 패키지를 수리합니다. 일치하는 현재 방출을 옵션 의존성 포함:

```bash
npm install --global --include=optional @aipoch/open-science@1.4.5
```

`startup_unconfirmed`의 경우 `open-science status --config-root /absolute/path/to/profile --json`을 검사하고 `open-science start --no-open --config-root /absolute/path/to/profile`를 실행하여 실제 시작 오류를 읽습니다. 포트가 이미 점유된 경우, 프로파일이 모든 것을 중지하기 전에 그것을 소유 한 체크. 보고된 원인을 해결한 후 재량 **list_projects**. Tool discovery alone는 작업 백엔드를 확인하지 않습니다.

## 자동화를 위해 서비스 유지 {/* #persistent-service */}

데스크톱 종료 후에도 CLI, 브라우저 또는 SDK 작업을 계속하려면 대상 프로필에서 `open-science start --no-open --json`을 실행합니다. v1.0.6에서는 하나의 지속 실행 설정을 만들며 반복해도 늘지 않습니다. 일반 `stop`은 이를 해제하지만 App이 연결되어 있으면 서비스는 유지됩니다. [수명 주기 결과](server.md#lifecycle-commands)를 읽고 성공 종료 코드만으로 중지 완료를 판단하지 마세요.

## 문학 도서관 작업 {/* #literature-library */}

데스크탑 앱과 같은 실행 프로파일에 대해 CLI를 사용합니다. `literature search` 그 라이브러리에서 이미 참조를 검색; 그것은 온라인 종이 발견 쿼리가 아닙니다.

```bash
open-science literature search "single-atom catalyst" --limit 20 --json
open-science literature show <item-id> --json
open-science literature styles
open-science literature format <item-id> --style apa --locale en-US
open-science literature lookup 10.1038/s41467-018-08136-3 --json
```

`lookup` metadata 소스에 문의; 그것은 기록 또는 PDF를 다운로드하지 않습니다. 제품 정보 `literature add <identifier>` 해결 된 참조를 저장합니다. bibliography 파일에 대 한, 커밋 하기 전에 미리보기:

```bash
open-science literature import ./references.bib --json
open-science literature import ./references.bib --commit --duplicates reuse --json
open-science literature link <item-id> --project "My project"
open-science literature status read <item-id>
```

없음 **--조금**, `import` 단지 미리보기. 지원된 파일은 BibTeX, RIS 및 NBIB를 포함합니다. 중복 정책은 `reuse`, `separate` · `fill-missing`. `link` 프로젝트와 기존 참조를 연결; 그것은 PDF를 복사하지 않습니다. 수입은 참고를 저장하지만 프로젝트 연결이 실패하면 다시 수입 대신 다시 링크하는 반환 ID를 사용합니다.

제품 정보 `literature collection create`, `collection add` · `collection remove` 레코드를 구성합니다. `literature trash` 쓰레기에 참조 이동; `literature restore` 그들을 복구. 작성하기 전에 선택한 ID를 확인합니다. 읽기 / 쓰기 라이브러리 도구도 통해 노출 [사이트맵](#external-mcp); 그들의 권한 및 입력 schemas 여전히 적용.

## 깨끗한 임명에 있는 과태 대리인 {/* #default-agent */}

v1.3.3는 내장 Open-Science 에이전트와 깨끗한 CLI 설치를 시작합니다. 프로필을 초기화하고 서비스를 시작하고 로컬 웹 작업 공간에서 **Settings → Agent**을 검사; 외부 대리인 SDK는 선택적입니다. 작업을 실행하기 전에 모델을 연결합니다. 기존의 런타임 선택은 이 Clean-install 디폴트에서 분리됩니다. [에이전트 선택](../guides/frameworks.md#default-runtime).
## Trace 한 내장 에이전트 실행 {/* #otel-traces */}

백엔드의 [OTLP 수신기 및 캡처 세부 사항](diagnostics.md#agent-tracing)을 구성하고, 한 번의 실행을 위해 명시적으로 선택:

```bash
open-science run --project <project-id> --prompt-file ./task.md --otel-traces --wait
```

`--otel-traces`는 `--session <session-id>`로 대화를 이어갈 때도 사용할 수 있습니다. 프로젝트 스위치가 꺼져 있어도 해당 Run에만 추적을 켭니다. 저장된 프로젝트나 세션 설정은 바꾸지 않습니다. 이 플래그를 생략하면 실행을 전달하는 시점의 프로젝트 설정을 따릅니다.

호스트가 `run-otel-traces` 기능을 지원하고, 내장 Agent와 유효한 내보내기 설정을 사용해야 합니다. 외부 프레임워크를 선택했거나 수신 대상 설정이 없으면 Run 준비가 실패합니다. 실행 시작 후 전송에 실패하면 업로드 진단에 기록되며, Run은 계속될 수 있습니다. 실행 결과와 별도로 수신 대상에서 데이터 도착 여부를 확인하세요.

## 확장된 로컬 기능 확인 {/* #local-controls */}

**list_capabilities** 다음 **describe_capability**로 설치 버전의 정확한 인수를 확인합니다. v1.4.1은 세션 열기와 분기 기록, 프로젝트 파일 버전·업로드, Notebook 실행 기록·출력 페이지, 제공자 설정과 SSH 호스트 관리를 지원합니다. 분기 전환 전 현재 리비전을 읽고 후속 호출에는 반환된 ID를 사용하세요.

`.science` 전달은 [가져오기 → 검토 → 승인된 Fork](../guides/research-packages.md#cli-package-transfer)를 따릅니다. 설치 변경 전에는 서비스를 중지하기 전에 [업그레이드 사전 점검](server.md#guarded-upgrade)을 실행합니다. SSH 비밀번호는 자격 증명 전달 절차의 숨겨진 로컬 입력창에 입력하며 채팅, 명령 인수나 로그에 넣지 않습니다.
