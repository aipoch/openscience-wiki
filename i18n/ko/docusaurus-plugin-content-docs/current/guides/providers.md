---
title: "공급자 및 지역 모델 설정"
last_update:
  date: '2026-12-17'
---

import Screenshot from '@site/src/components/Screenshot';

import ToolOperationGroup from '@site/src/components/ToolOperationGroup';

# 공급자 및 지역 모델 설정 {/* #provider-and-local-model-setup */}

## 액세스 방법 선택 {/* #choose-an-access-method */}

![Open-Science v1.3.5의 클라우드 및 로컬 모델 선택 항목](/img/open-science/v1.3.5/provider-picker.webp)

**Settings → Model → Add provider**에서 구독, 공식 API, 클라우드 게이트웨이, 로컬 프리셋 또는 **Custom Gateway**를 선택합니다. 항목은 현재 Agent에 따라 달라집니다. 해당 프리셋이 있으면 우선 사용하고 저장 전에 프로토콜 호환성을 확인하세요.

| 제품 정보 | 당신이 필요로 하는 무엇을 | 자주 묻는 질문 |
| --- | --- | --- |
| Codex 구독 | 호환 Codex 로그인 | 검사하기 `Codex authentication` 선택; 기존의 액세스 복사 인증 Open-Science로 가져 오기 |
| 공식 API | 제공자와 선택한 모델에 대한 이용 권한 | 제공자, 해당 지역, 필요한 API key를 확인합니다. Kilo는 익명 접속도 지원합니다 |
| 커스텀 게이트웨이 | 호환 엔드포인트, 정확한 모델 ID 및 API 키 필요시 | 게이트웨이 운영자와 API 형식 및 지원 모델 기능 확인 |

**Import existing Codex sign-in**을 선택하여 Open-Science로 작업 로컬 서명을 복사합니다. 수입은 호환되지 않는 비 secret 루프백 노선을 포함 할 수 있습니다; 다른 글로벌 구성, Skills 및 세션은 별도 유지. **Advanced settings → Transport**의 밑에, 당신의 연결이 다른 수송을 필요로 하지 않는 한 **Auto (recommended)**를 지킵니다.

## 공급자 지역 또는 무료 카탈로그 모델을 선택하십시오. {/* #provider-regions */}

**SenseNova**의 경우 모델 선택 전에 공급자 형태로 **담당자: Mr. Li** 또는 **Global**를 선택하십시오. 해당 지역의 API 키를 사용하여 결과 모델 목록을 검토하고 **Save**을 선택하고 변경 전에 연결 검증을 기다립니다. 전환 지역은 endpoint와 유효한 모형을 둘 다 바꿀 수 있습니다; 다른 지역의 주요 또는 모델 이름은 작동하지 않을 수 있습니다.

**OpenRouter** 또는 **OpenCode 젠**과 같은 게이트웨이의 경우, 정확한 입력이 활성 프레임 워크를 위해 제공 될 때만 무료 모델을 선택하십시오. 서비스에 의해 요구되는 계정 및 자격. 무료 카탈로그 항목은 사용 제한을 제거하거나 모든 도구 또는 이미지 입력에 대한 지원을 설정하지 않습니다. `:free` 을 임의 모델 ID에 추가하지 마십시오. 작은 요청을 보내고 반환 된 모델을 확인하고 연구에 대한 연결을 사용하기 전에 결과를 확인합니다.

## 기존 Codex 구독 연결 {/* #connect-an-existing-codex-subscription-verified-procedure */}

1. **Settings → Model → Add provider**을 엽니다.
2. **Provider type**을 **Codex subscription**로 설정하십시오.
3. **Codex authentication**에서 **Import existing Codex sign-in**을 선택합니다. 이 컴퓨터에서 사용 가능한 로그인이 필요합니다. 응용 프로그램 프로필에 인증 복사; 다른 Codex 세션 또는 Skills을 가져올 수 없습니다.
4. **Save**을 선택합니다. 공급자 행이 **Testing…**를 보여줍니다 동안 대기; 혼자 저장된 행은 성공 체크가 아닙니다.
5. 공급자 줄에 있는 **Connection verified**와 **Open-Science에 수입된 인증**를 확인하십시오. 풀어 놓인 공용영역은 hyphen 없이 제품 이름을 표시할지도 모릅니다.
6. **Main model**에서 사용 가능한 구독 모델을 선택하십시오. 예를 들어, 계정이 제공하는 경우 **gpt-5.6 솔** 항목을 선택하십시오. 모형 이름과 공급자를 함께 검사하십시오, 특히 다수 공급자가 유사한 지명한 모형을 제안할 때.
7. 프로젝트를 열고 경계 요청을 보냅니다. 연결 테스트는 인증이 검증된 반면, 실제 응답은 요청 경로를 지정합니다. 응답을 확인하고 모든 도구 권한 요청은 해당 세션에 나타납니다.

![Codex 구독 확인 및 메인 모델 선택](/img/open-science/walkthrough-2026-09-08/70-codex-subscription-connected.webp)

| 공급자 줄 통제 | 그것을 때 사용 | 성공 사례 |
| --- | --- | --- |
| **Check Codex login** | 저장된 연결은 만료될 수 있습니다. | 보류 검사는 표시된 확인 또는 실패한 상태로 정착합니다. |
| **Re-import Codex login** | 외부 로그인을 새로 고침하고 응용 프로그램 복사를 업데이트하고 싶습니다. | 인증은 수입되고 다시 검사됩니다. |
| **Edit** | 인증 또는 운송 설정을 검토해야합니다. | Save를 선택하고 편집하기 전에 성공적인 검증을 기다립니다. |
| **Delete** | 사용되지 않는 공급자는 제거되어야 합니다. | Availability는 공급자가 아직도 요구된다는 것을에 달려 있습니다; 활성 의존도는 삭제를 방지 할 수 있습니다. |

파일 백업 Codex 로그인이 누락되었는지 확인한 경우 지원된 Codex 흐름과 리트리 **Re-import Codex login**를 통해 로그인하십시오. 외부 자격 증명 저장소에서만 열린 로그인은 반드시 수입 가능한 파일이 아닙니다.

실패로 **Testing…**를 해석하지 마십시오, 또는 **Connection verified**는 각 목록으로 만들어진 모형 및 공구가 실행할 수 있는 증거로. 수입이 실패하면 지원되는 Codex 서명에서 흐름과 재시동을 완료하십시오. 인증 JSON을 프롬프트 또는 문서로 붙여넣지 마십시오.


에이전트 런타임은 작업을 실행; 모형 공급자는 모형을 공급합니다. Codex 설치는 자동으로 공급자를 연결하지 않습니다. 처음 설정에서이 페이지는 Agent runtime을 따릅니다. 설정 후, **Settings → Model**을 열고 공급자 액세스를 관리합니다.

## 업데이트 또는 API 자격 제거 {/* #update-or-remove-an-api-credential */}

서비스에서 키 변경 후 **Settings → Model**의 공급자를 찾아 **Edit**을 선택하고 **API key**의 교체를 입력하고 **Save**를 선택하십시오. 이 필드 공백을 Leaving 기존의 키를 유지; 그것은 그것을 명확하지 않습니다. 연결은 수정하기 전에 테스트됩니다. 인증이 실패한 경우, 엔드포인트를 확인한 후, 키가 속한 상태이며, 복원하기 전에 유효성을 확인합니다.

**Connection verified** 후, 그 공급자와 작은 요청을 완료합니다. **Delete**과 사용하지 않는 공급자를 제거하고 확인의 이름을 확인하십시오. 애플리케이션 구성 제거는 서비스에서 키를 수정하지 않습니다.

## 사용자 정의 게이트웨이: 모든 눈에 보이는 필드 {/* #custom-gateway-every-visible-field */}

![사용자 정의 게이트웨이 양식의 필수 필드 오류](/img/open-science/walkthrough-2026-09-08/08-model-required-fields.webp)

`Custom Gateway`을 선택하여 시작하십시오. 공급자 유형을 바꾸는 것은 이전 선택에서 표시 이름을 보존할 수 있으므로 assuming 대신 이름을 검토하십시오.

| 분야 또는 통제 | 입력 및 동작 |
| --- | --- |
| `Provider type` | 공급자 가족을 선택하고 눈에 보이는 양식을 변경하십시오. |
| `Name` / `Provider name` | 선택적인 전시 이름과 같은 `Research gateway`; 모델 식별자가 아닌 |
| `Base URL` | 필수 게이트웨이 기본 주소입니다. HTTPS를 권장합니다. 검증한 원격 HTTP 사용자 지정 제공업체는 평문 경고와 함께 허용되며 저장 후 Agent/Notebook 접근을 공유합니다. 운영자의 실제 주소를 쓰세요. |
| `API format` | 채팅 완료, 메시지, 또는 응답을 선택하십시오. 표시된 경로는 해당 프로토콜을 식별하는 데 도움이됩니다. |
| `API key` | 원격 게이트에 필요한; 인증이 필요없는 로컬 루프백 게이트웨이에 대한 선택. 로컬 서버가 1개가 필요한 경우 실제 자격 증명을 입력하십시오. |
| 눈 / `Show API key` | 현재 키 입력의 가시성; 화면을 캡처하거나 공유하기 전에 숨겨진 유지 |
| `Model` | endpoint에 의해 허용되는 정확한 모델 식별자; 스크린 샷 `demo-model` 단지 placeholder |
| `Context window` | 선택적인 모형 상황 한계; blank 요청 공급자 기본값 |
| Context의 사전 설정 | `32K`, `64K`, `128K`, `200K`, `256K`, `1M`; 제품정보 `128K` 제품정보 `128000` |
| `Advanced settings` | 확장 또는 붕괴 기능 및 토큰 제한 필드 |
| `More information` (`i`) | 관련 라벨 옆에 컨텍스트 도움말을 엽니다. |
| `Back` | 에이전트 실행에 반환; 마법사는 양식 초안을 소유하므로 다시 항해 할 수 있습니다. |
| `Test & continue` | 필수 필드를 유효하게, 다음 유효한 설정을 커밋하기 전에 공급자를 테스트; 성공적인 적용 가능한 검증 후 사전 |

메뉴에서 보이는 3개의 API 체재는:

- **채팅 완료** — `/v1/chat/completions`.
- **Messages** — `/v1/messages`.
- **응답** — `/v1/responses`.

이 프로토콜 선택은 기본 URL에 나열된 모든 경로에 추가하는 지침이 아닙니다. 게이트웨이는 다른 사람을 지원하지 않고 하나의 형식을 지원할 수 있습니다.

<ToolOperationGroup>
<summary>고급 필드 및 조건 제어</summary>

원격 HTTP는 경고를 확인하고 연결을 검증한 뒤 저장하세요. 대상이 허용 목록에 없다면 다시 확인하고 저장합니다. [범위와 취소](network.md#model-destinations).

### 고급 필드 및 조건 제어 {/* #advanced-fields-and-conditional-controls */}

| 분야 또는 통제 | 그것을 설정하는 방법 |
| --- | --- |
| `Image input` | 두 개의 게이트웨이와 선택한 모델이 이미지 콘텐츠를 수락하는 경우에만 사용 가능 |
| `Thinking mode` | Gateway/model가 생각이나 노력 통제를 받아들일 경우만 사용 가능 |
| `Supported effort levels` | 생각을 가진 Appears는 가능하게 합니다; 레벨을 실제로 지원, 오히려 모델 이름에서 그들을 삽입하는 것보다 |
| `Reasoning request format` | UXPA(사용자경험전문가협회)는 제품 및 서비스 UX를 리서치, 디자인, 평가한다. 게이트웨이가 어떻게 노력하는지 선택 |
| `Maximum input tokens` | 선택적인 분리되는 입력 한계; blank는 공급자를 기본으로 사용합니다. 전 세트: 32K, 64K, 128K, 200K, 256K, 1M |
| `Maximum output tokens` | 선택적인 분리되는 산출 한계. 전 세트: 4K, 8K, 16K, 32K, 64K, 128K |

지원되는 노력 수준을 구성하기 위해 **Thinking mode**을 활성화하십시오. **채팅 완료**의 경우, 또한 당신의 endpoint에 의해 지원되는 소싱 요청 형식을 선택합니다. 이 선언은 공급자의 API 기능과 일치해야 합니다.


</ToolOperationGroup>

### Gateway 설정 테스트 {/* #reproduce-the-form-walkthrough */}

1. Custom Gateway를 선택하고 고급 설정을 확장하십시오.
2. 게이트웨이 연산자에 의해 공급되는 기본 URL과 정확한 모델 ID를 입력하고 API 키가 필요한 경우. 필수 필드는 인라인 오류를 생산하고이 페이지에서 당신을 유지.
3. 인식 가능한 표시 이름을 입력합니다. 실제 연결을 위해, 당신의 공급자에 의해 공급된 실제적인 endpoint 및 모형을 입력하십시오; 시그널 홀더는 연결 테스트를 통과할 수 없습니다.
4. 컨텍스트 프리셋을 선택하고 숫자 값을 확인합니다.
5. 지원할 때만 생각 모드를 활성화할 수 있고, 새로 볼 수 있는 노력 필드를 검사합니다. API 형식을 변경할 수 있습니다.
6. 키가 필요한 경우, 개인적으로 입력하고 숨겨져 보관하십시오. `Test & continue`을 선택하면 공급자 요청을 준비할 수 있습니다.
7. 결과에 대한 기대. `Testing connection…`은 유효성 검사를 나타냅니다; 반복된 클릭은 비활성화됩니다. 대신 `Sign in & continue`, `Waiting for sign-in…` 및 `Cancel sign-in`를 사용할 수 있습니다.

## 로컬 모델 endpoint 연결 {/* #connect-a-local-model-endpoint */}

<p className="example-label"><strong>예시</strong> Ollama를 통해 로컬 Qwen 모델을 연결</p>

로컬 모델 서버는 Open-Science와 별도로 실행됩니다. 새 연결에는 해당 [로컬 프리셋](#gateway-local-presets)을 사용하세요. 아래에는 Ollama와 OpenCode의 **Custom Gateway** 연결 사례가 유지되어 있습니다. Python Notebook 인터프리터를 설치해도 모델 서버는 설치되지 않습니다.

### 서버를 시작하고 모델을 다운로드 {/* #start-the-server-and-download-the-model */}

[오라마](https://ollama.com/download)을 설치하면 터미널에서 로컬 전용 테스트 서버를 시작합니다.

```sh
OLLAMA_HOST=127.0.0.1:11435 OLLAMA_CONTEXT_LENGTH=32768 ollama serve
```

터미널을 엽니다. 다른 터미널에서, 그 서버에 모델을 다운로드:

```sh
OLLAMA_HOST=127.0.0.1:11435 ollama pull qwen3:0.6b
```

다운로드를 완료합니다. 서버가 실행되는 경우, 요청된 모델은 absent, Open-Science 보고서 제출 **Test failed: the configured model was not found.** 다운로드 완료, 정확한 모델 ID를 확인, 선택 **Test connection** 다시.

### 공급자 설정 입력 {/* #enter-the-provider-settings */}

**Settings → Model → Add provider**을 열고 입력:

| (주) | 이 로컬 연결 예제 |
| --- | --- |
| 모델 제공업체 유형 | 커스텀 게이트웨이 |
| 이름 | 로컬 Qwen 데모 |
| 기본 URL | `http://127.0.0.1:11435` |
| API 형식 | 채팅 완료 (Chat Completions)`/v1/chat/completions`) |
| API 키 | 이 unauthenticated 루프백 엔드 포인트에 대한 공백을 남겨; 인증된 게이트웨이에 대한 실제 자격 증명을 사용 |
| 모델 | `qwen3:0.6b` |
| 컨텍스트 창 | `32768`, 실행 서버 일치 |
| 고급 설정 → 최대 출력 토큰 | `4096` |
| 이미지 입력/씽크 모드 | 이 연결 체크를 위해 떨어져 |

![로컬 모델 주소, API 형식 및 정확한 모델 ID](/img/open-science/non-workflow-completion/08-local-provider-form.webp)

양식은 루트에 `/v1`을 추가합니다. 인증 없는 `localhost`, `127.0.0.1`, `[::1]`은 API 키를 비울 수 있습니다. 원격 게이트웨이는 여전히 키가 필요합니다. HTTPS를 우선하고 HTTP 저장 시 [공유 접근](network.md#model-destinations)을 확인하세요. 서버가 지원하는 API 형식을 고릅니다.

입력 및 대화 기록을 위한 방을 나타낸 산출 예산을 놓으십시오. OpenCode는 이 분야가 공백일 때 산출 예산을 예약합니다; 큰 예비는 작은 컨텍스트 창에서 반복된 조밀함을 일으킬 수 있습니다. 선언 된 컨텍스트 창은 또한 모델 서버의 할당과 일치해야합니다. 혼자서 양식을 변경하지 않습니다 Ollama의 실행 설정.

### 호환 에이전트를 선택하고 답장을 확인 {/* #select-a-compatible-agent-and-check-a-reply */}

**Settings → Agent**에서 **OpenCode → App-managed download**을 누락하면 카드를 선택하고 **Switch**를 확인합니다. **Model**로 돌아가서 로컬 모델을 선택하십시오. 연구를 위해 사용하기 전에 짧은 연결 전용 요청으로 새로운 대화를 시작하십시오. 요청이 실제로 완료되도록 확인; 저장된 공급자 또는 성공적인 연결 시험 혼자는 믿을 수 있는 과학적인 reasoning, 공구 사용 또는 이미지 지원을 설치하지 않습니다.

구성 로컬 엔드포인트와 OpenCode을 사용하여 **연결된 현지 모델.**과 함께 완료된 연결 체크. 그것은 텍스트 요청, 바이오 의학 분석이 아닙니다.

![로컬 모델 연결 체크 완료](/img/open-science/non-workflow-completion/09-local-model-reply.webp)

모델을 사용하면서 서버 실행을 유지하십시오. 다른 호스트에 에이전트를 들어, `localhost`은 그 호스트를 나타냅니다. endpoint에 도달하는 브라우저는 에이전트가 도달 할 수 없다는 것을 증명하지 않습니다.

### 실제 도구 호출 확인 {/* #check-an-actual-tool-call */}

<p className="example-label"><strong>예시</strong> 로컬 모델의 Notebook 도구 호출 확인</p>

연결 확인 후, 도구 경로를 테스트하기 위해 알려진 결과와 작은 작업을 사용합니다. Python Notebook을 통해 이 작업을 수행하려면 정신적 arithmetic을 반환합니다.

```python
print(8664 + 18515)
print((8664 + 18515) == 27179)
```

이것은 첫번째 GSE60450 표본의 제로 표이고 검출된 유전자 조사입니다. 허가 패널에서 제안 된 코드를 검사, 그것을 승인, 다음 **Notebook**을 열고 **27179 / 진정한**을 확인합니다.

![Notebook 코드 및 로컬 모델 도구 호출에서 실제 출력](/img/open-science/priority-completion/21-local-model-python-result.webp)

로컬 `qwen2.5:7b`은 Codex 프레임 워크와 로컬 채팅 컴플릿 엔드포인트를 통해이 호출을 완료했습니다. 초기 제안은 사용할 수없는 돕기 모듈을 참조; 확인은 제안을 결정한 후 성공하고 위의 의존성없는 코드를 지정합니다. 이것은 다른 에이전트 프레임 워크에서 완전한 RNA-seq 분석 또는 동등한 행동의 신뢰할 수있는 계획이 아닌 경계 도구 작동을 검증합니다.

## 설정이 사전 작동하지 않는 경우 {/* #if-setup-does-not-advance */}

| 관련 기사 | 다음 검증 |
| --- | --- |
| 필수 필드 메시지 | 이름 필드를 완료; 혼자 표시 이름은 충분하다 |
| 보안 키 저장 가능 | 잠금 해제 또는 운영 체제 자격 증명 취약점; 키는 사용할 때까지 저장 될 수 없습니다 |
| 연결/오존 실패 | credential, endpoint, 형식 및 특정 모델에 대한 액세스 확인 |
| 공급자는 시험 도중 변화했습니다 | 현재 공급자를 검토하고 다시 시험하십시오; superseded 결과가 설정 완료하지 않아야합니다. |
| 로그인 취소 | 다시 시작 할 때 준비; 취소는 성공적인 연결이 되지 않습니다. |
| 설치 런타임하지만 사용 가능한 공급자 없음 | 끝 모형 연결; runtime 설치 및 공급자 허가는 분리됩니다 |

### HTTP 오류 조회 {/* #http-error-lookup */}

400, 401, 403, 404, 429 또는 5xx 응답을 위해, [HTTP 문제 해결 테이블](troubleshooting.md#http-errors-400-403-429-and-5xx)를 사용하십시오. 응답 서비스 및 상태 코드와 상세한 메시지 유지.

출처: [공급자Form.tsx](https://github.com/aipoch/open-science/blob/v0.26.0/src/renderer/src/pages/settings/ProviderForm.tsx), [공급자Step.tsx](https://github.com/aipoch/open-science/blob/v0.26.0/src/renderer/src/pages/onboarding/ProviderStep.tsx).

## v0.31.0과 나중에의 공급자 변경을 저장하십시오. {/* #validated-provider-save */}

공급자는 그들이 투입되기 전에 시험됩니다. **Save** 선택, 연결 결과를 기다립니다, 양식을 닫기 전에 성공을 확인합니다. 실패한 시험은 작업 저장된 윤곽을 대체하지 않습니다. 이전에 저장된 연결이 요청 중에 거부되면, 그 가용성이 업데이트됩니다. credential 및 endpoint를 확인한 다음 다시 테스트하십시오. **Conversation models**, **Classification models** 및 **Local capabilities**에는 다른 목적이 있습니다; [모델 설정](models.md#classification-models) 참조.

## StepFun 및 지역 선택 {/* #stepfun-regions */}

**StepFun** 또는 **Step Plan**에서 지역과 자격 증명을 확인하고 모델 목록을 읽습니다. v1.4.1의 새 선택 기본값은 정식 **Step 5**이며 1M 컨텍스트, 최대 64K 출력, 이미지 입력과 다섯 단계의 추론 강도를 제공합니다. **Step-5 Preview**는 별도 선택지입니다. 실제 이용 범위는 계정·엔드포인트·활성 Agent에 따라 달라집니다.

대화에서 선택하기 전에 연결을 저장하고 확인합니다. 기존의 엔드포인트를 유지합니다. 앱을 업데이트하면 지역 또는 Main 모델을 전환하지 않습니다.

## 업데이트 된 공급자 카탈로그 {/* #provider-catalog-updates */}

v0.33.0 카탈로그는 **샤오 미모 v2.6** 모델과 **XAI Grok 4.7의 장점**를 추가하고 **OpenCode 젠** 및 **으로 이동**를 새로 고침합니다. 새로운 MiMo 구성은 `mimo-v2.6-pro`에 기본 설정; 기존 v2.5 선택이 가능합니다. Grok 4.7은 이전 모델 ID가 나열된 동안 xAI의 새로운 기본이 됩니다.

활성 에이전트에 제공 된 정확한 모델을 선택, 입력 및 이유 옵션을 확인, 작은 요청을 실행. 카탈로그 기본은 모든 기존 세션에서 모델을 변경하지 않거나 계정을 보장하는 것은 액세스가 있습니다. Codex은 Main을 유지하면서 [분류 서비스](models.md#classification-models)를 별도로 구성할 수 있습니다.

## 새로운 카탈로그 선택 {/* #catalog-models */}

OpenAI API 키 또는 두 가지 Codex 구독 로그인 방식에서 **GPT-6.3 Astra**를 선택할 수 있습니다. 컨텍스트는 1,050,000토큰, 최대 출력은 128,000토큰입니다. 추론 강도는 **low / medium / high / xhigh / max**이며 OpenAI 기본 모델은 그대로입니다.

v0.33.1 공급자 카탈로그는 **GPT-6에** 및 **클로드 오푸스 5.5**를 추가합니다. 공급자의 모델 목록을 열고 Active Framework 및 계정에서 지원하는 항목을 선택하십시오. 카탈로그 존재는 접근 권한을 부여하지 않거나 저장된 Main 모델을 전환하지 않습니다. 공급자를 검증하고 연구에 대한 변경 된 모델을 사용하기 전에 작은 요청을 보냅니다.

**MiniMax M3.1 Flash** 는 100만 토큰 컨텍스트를 갖춘 정식 멀티모달 모델이며 두 MiniMax 리전 모두에서 제공됩니다. 키를 발급한 리전과 모델을 선택하고 저장된 구성을 테스트하세요. v1.0.2는 Codex를 통한 내장 연결을 수정합니다. **Claude Sonnet 5.5** 도 모델 목록에 남아 있습니다. 목록에서 선택하는 것만으로 저장된 Main 모델이 자동 교체되지는 않습니다.

v0.34.1은 **gpt-6.1 솔**을 Codex 모델 카탈로그에 추가합니다. 모델 선택기에서 명시적으로 선택한 다음 계정 액세스를 확인하기 위해 작은 요청을 보냅니다. 앱을 업데이트하면 저장된 Main 모델을 자동 교체하지 않습니다.

v0.35.0은 **OpenCode 젠** 카탈로그를 확장하고 Jev 분류 지원을 추가합니다. 역할별 선택기 확인: 분류 작업에 사용할 수있는 모델은 Main 모델이 자동으로 없습니다. 설정된 Main 공급자를 유지하십시오. 분류 설정은 [모델](models.md#classification-models)에 덮여있다.

### MiniMax M4 {/* #minimax-m4 */}

새 연결의 기본값은 **MiniMax M4**입니다. 지역과 저장된 모델을 확인하세요. M4는 100만 토큰 컨텍스트, 이미지 입력, 추론 5단계를 지원하고 내장 Agent에서는 동영상도 받습니다.

## Requesty 추가 {/* #requesty */}

1. **Settings → Model → Add provider**을 엽니다.
2. **Provider type**에서 **Requesty**을 **Official API**에서 선택합니다. 이 내장 항목 공급 그것의 endpoint; Custom Gateway URL은 필요하지 않습니다.
3. **Name**을 확인하고 Requesty 키를 **API key**로 입력하세요. **API 키 받기**는 Requesty의 키 관리 페이지를 엽니다. 숨겨지는 열쇠를 유지하십시오.
4. **Supported models**을 검토하고 **Test connection** 또는 **Save**를 선택하고 유효성을 기다리십시오. 누락 된 키는 이러한 컨트롤을 사용할 수 없습니다.
5. 공급자가 성공적으로 저장된 후에, 예정된 모형 피커에 있는 제안한 모형을 선정하고 작은 요구를 보냅니다. 연구 시작 전에 실제적인 응답을 검사하십시오.

![Requesty 공식 공급자 형태로 선정, 필요한 API 키와 지원 모델 표시](/img/open-science/v0351/requesty-form.webp)

Requesty는 `https://router.requesty.ai`를 사용합니다; Active Agent는 호환되는 프로토콜과 모델이 제공된 것을 결정합니다. 액세스 및 할당량은 Requesty 계정에 따라 다릅니다. 이 공급자를 추가하면 자동으로 저장된 Main 모델을 대체하지 않습니다. v0.35.1 또한 OpenRouter 카탈로그를 새로 고침; 이전 스크린 샷에서 모델 ID를 복사하는 것보다 현재 피커를 사용합니다.

## 모델 연결 복구 {/* #credential-recovery */}

만료되거나 잘못된 인증 정보에 표시되는 복구 작업을 사용해 해당 공급자 설정을 갱신하고 테스트한 후 원래 세션으로 돌아가세요. 복구에 사용자 조치가 필요한 동안에만 Composer가 차단됩니다. 초안을 유지하고 재전송 전 이전 요청이 아직 실행 중인지 확인하세요. Codex 구독 모델의 컨텍스트 사용량은 선택한 모델이 보고한 용량을 반영하므로 이전 표시와 다를 수 있습니다.

## Kimi K3.1 Pro 선택하기 {/* #kimi-k31 */}

v1.0.3은 제공자 카탈로그에 Kimi K3.1 Pro를 추가합니다. 대상 제공자의 모델 선택에서 사용 가능한 항목을 고르고 연결을 테스트하세요. 실제 사용 가능 여부는 활성 Agent 프레임워크, 엔드포인트, 계정에 따라 달라집니다. 목록에 있다고 접근 권한이 보장되는 것은 아닙니다.

## Codex 구독을 내장 에이전트로 사용 {/* #builtin-codex-subscription */}

v1.2.1에서, **Open-Science Agent** 수입된 Codex 로그인 및 계정 모두 Main 및 Subagent의 Open-Science를 통해 서명했습니다. 별도의 **프로젝트** runtime는 유효합니다; 변경 가동 시간은 선택적입니다.

1. 내 계정 **Settings → Model → Conversation models**, 추가 또는 열기 **Codex subscription** 로그인 및 기존 로그인 확인을 완료합니다. 로그인이 발견되지 않은 경우, 해당 공급자의 복구 작업을 통해 로그인하십시오.
2. 활성 작업을 완료 한 후, 아래의 의도 된 프레임 워크를 선택하십시오. **Settings → Agent**· 이 설정은 프로젝트 전체에 적용됩니다.
3. Codex 공급자 및 모델 선택 제품 정보 **Subagent**, 사용 **Same as main model** 또는 필요한 경우 호환 고정 선택.
4. 짧은 요청을 보내고 연구 시작 전에 실제 응답을 확인합니다. Imported login detection, 저장된 구성 및 성공적인 실행은 별도의 상태입니다.

Anthropic 카탈로그는 또한 포함합니다 **Claude Fable 5.2** 1M 컨텍스트 윈도우로. 카탈로그 항목은 계정 액세스를 부여하지 않거나 자동으로 메인을 대체합니다.


## 지역 CodeBuddy 구독 연결 {/* #codebuddy-subscription */}

CodeBuddy 구독을 선택할 때 CodeBuddy 실행 시간을 사용하십시오. **Settings → Model**에서 **CodeBuddy (China)** 또는 **CodeBuddy (International)** 계정과 일치하는 것을 선택하십시오. 지역 선택은 사용하려는 구독과 일치해야합니다.

지원되는 기존 로그인 연결 또는 브라우저 로그인 흐름을 양식으로 선택하십시오. 기존 로그인을 위해 CodeBuddy CLI에서 선택한 사이트에 로그인한 다음 **Connect**를 사용합니다. WorkBuddy 프로필은 필수 CodeBuddy CLI 로그인이 아닙니다. 브라우저에서 계정 흐름을 완료하고 Open-Science로 돌아갑니다.

연결 검증 및 계정의 발견 모델에 대한 대기. 가능한 모델을 선택하고 더 긴 작업 전에 짧은 요청을 보냅니다. 사이트 또는 로그인이 잘못되면 계정 연결과 새로 고침하십시오. 저장된 공급자 행은 모델이 접근 할 수 없다는 것을 증명하지 않습니다.

### 초기 설정에서 CodeBuddy 연결 {/* #codebuddy-welcome */}

**CodeBuddy** 카드에서 계정 사이트(**CodeBuddy (China)** / **CodeBuddy (International)**)를 선택하세요. 기존 CLI가 없으면 설정된 npm 레지스트리에서 관리형 런타임을 설치합니다. CodeBuddy CLI에서 로그인하면 에이전트, 구독, 기본 모델이 함께 설정됩니다. 이 구독은 CodeBuddy 전용입니다.

## Team 계정 연결 {/* #lab-account */}

Lab이 **Team**으로 바뀌었습니다. 업데이트 후 서버 주소를 다시 입력하고 한 번 로그인하세요. 기존 사례와 스킬은 같은 서버에 남습니다.

Open-Science를 실행하는 컴퓨터에서 데스크톱 앱이나 [로컬 웹 앱](../reference/server.md#local-web-tools)을 여세요. **Settings → Team → Connection**의 **Server address**에 조직 주소를 입력하고 **Test connection**, **Save**를 차례로 누르세요. **Sign in with browser**를 선택한 페이지를 열어 두고 인증 후 돌아오세요. 원격 웹 세션에서는 시작할 수 없습니다.

<Screenshot src="/img/open-science/v143/team.webp" alt="로컬 웹 앱의 Team 서버 주소 및 연결 테스트" width={1440} height={1000} windowBounds={[240, 156, 960, 323]} href="/docs/img/open-science/v143/team.webp" linkLabel="로컬 웹 앱의 Team 서버 주소 및 연결 테스트" />

**모델** 및 **사용량**을 할당한 계정을 확인합니다. 모델 컨트롤에서 사용할 수 있는 Team 모델을 선택하고 작은 요청을 보냅니다. **Refresh models**는 할당된 명부를 업데이트합니다; 빈 목록은이 계정이 할당 된 Team 모델이 없다는 것을 의미합니다. 다른 공급자가 사라지지 않습니다.

Team 모델 요청은 Team 서버를 거칩니다. [Team 사례 공유](research-packages.md#organization-cases)를 참고하세요.

[팀과 문헌 공유하기](library.md#team-literature) · [팀 저널 데이터 세트와 인용 스타일](journal-datasets.md#team-styles)

## 공급자의 모델을 새로 고침 {/* #refresh-models */}

**Settings → Model**에서 공식 공급자를 추가하거나 편집하십시오. **Supported models**의 밑에, 제안될 때 **Refresh model list**를 선택합니다. 필요한 API 열쇠, 지역 및 어떤 카탈로그 모수를 첫째로 입력하십시오. 반환된 목록을 확인, 의도 된 공급자 구성을 저장, 다음 사용할 수 Main 모델을 선택하고 작은 요청을 보냅니다.

실패한 새로 고침은 이전 목록을 유지합니다. 특정 오류를 읽으십시오 : 카탈로그 액세스는 다른 권한을 필요로 할 수 있습니다, 유효한 지역 키, 완전한 작업 공간 매개 변수, 또는 속도 제한 후 나중에 다시. 카탈로그 discovery는 모든 목록 모델이 요청에 응답 할 수 있다는 것을 확인하지 않습니다. 공급자가 온라인 새로 고침을 지원하지 않는 경우, 번들 목록 또는 제대로 구성된 사용자 정의 엔드포인트를 사용하십시오.

![공급자의 모델을 새로 고침](/img/open-science/v1.3.1/provider-model-refresh.webp)

## Kilo Gateway를 키 없이 연결 {/* #kilo */}

1. **Settings → Model → Add provider**를 열고 **Kilo Gateway**를 선택합니다.
2. Kilo 계정을 사용할 경우 API key를 입력합니다. 익명으로 접속하려면 비워 두고 **Refresh model list**를 선택합니다. 계정 인증 정보 없이 Kilo에 접속하여 해당 연결에서 사용할 수 있는 모델을 가져옵니다. 모델과 사용 제한은 변경될 수 있습니다.
3. **Supported models**를 확인한 뒤 **Save**를 선택합니다. **Main model**을 확인하고 사용할 제공업체와 모델을 선택합니다.
4. 연구를 시작하기 전에 짧은 요청을 보내 완료되는지 확인합니다. 모델 목록 갱신은 추론 테스트가 아니며, 도구나 이미지 입력 또는 무제한 무료 사용을 보장하지 않습니다.

**Model provider**에서 **Skip**을 선택하면 API key 없는 Kilo Gateway가 추가되고 Notebook runtime으로 넘어갑니다. 설정 후 **Main model**에 `kilo-auto/free`가 표시될 수 있습니다. 첫 메시지를 보내기 전에 **Settings → Model**에서 선택된 제공업체와 모델을 확인하고, Codex subscription 등 원하는 연결로 바꾸세요. Skip은 모델의 요청 처리 기능을 테스트하지 않습니다. 업그레이드는 기존 인증 정보와 Main 선택을 유지합니다。

Kilo 모델에 보내는 질문과 대화 자료는 Kilo 서비스로 전송됩니다. 키 없는 목록 조회도 네트워크 요청입니다. 갱신 실패 시 이전 목록을 유지합니다. 오류를 확인한 후 다시 시도하고 모델 ID를 임의로 만들지 마세요.

![Kilo Gateway: API key optional and refreshed model catalog](/img/open-science/v1.3.3/kilo-catalog.webp)
## CodeBuddy 이유 선택 새로 고침 {/* #codebuddy-reasoning */}

CodeBuddy은 Sign-in 및 model-catalog 상쾌한 동안 각 모델의 지원되는 이유를 발견합니다. **Settings → Model**에 연결된 공급자를 열고, **Refresh model list**을 사용하며, 그 후 의도한 모델을 선택하십시오. 그것의 노력 피커는 그 모형을 위해 보고된 수준만 제안합니다; 변화 모형은 유효한 선택을 바꿀 수 있습니다. 예상된 선택이 결석되면 연결과 새로 고침을 체크하십시오. 모든 모델은 동일한 수준을 지원합니다.

공식 Zhipu 카탈로그는 또한 포함합니다 **GLM-5.4에** 으로 v1.3.4... 공급자의 카탈로그를 새로 고침하고 귀하의 계정에 사용할 수있는 모델을 확인하십시오. 나열된 모델은 여전히 호환 액세스 및 성공적인 요청을 필요로합니다.

## 클라우드 게이트웨이와 로컬 프리셋 {/* #gateway-local-presets */}

1. **Settings → Model → Add provider**에서 서비스 이름을 검색하고 선택합니다. 구독이 먼저 표시되지만 사용 가능 여부는 현재 Agent에 따라 달라집니다.
2. 클라우드 연결은 아래 전용 필드를 입력합니다. 인증 정보를 공개하지 말고 저장 전에 요청 목적지를 확인하세요.
3. 로컬 모델 서버를 별도로 실행한 뒤 **Ollama**, **LM Studio**, **llama.cpp**, **vLLM**, **Magpie** 중에서 선택하고 **Base URL**을 확인합니다. 프리셋 선택은 소프트웨어 설치나 모델 다운로드를 수행하지 않습니다.
4. 제공되는 경우 **Refresh model list**로 목록을 갱신합니다. 정확한 모델 ID, 표시 이름, 컨텍스트 길이, 추론 설정을 확인하세요. 검색 결과는 엔드포인트가 보고한 목록이며 모든 모델의 Agent 호환성을 보장하지 않습니다.
5. **Save** 후 연결 검증을 기다리고 필요한 역할의 모델을 선택합니다. 연구에 사용하기 전에 짧은 요청을 시험하세요. 서비스를 추가해도 정상 작동 중인 Codex 주 모델을 바꿀 필요는 없습니다.

| 서비스 | 확인 항목 |
| --- | --- |
| Cloudflare AI Gateway | **Connection mode**, **Account ID**, **Gateway ID**, 해당 토큰. REST에는 Workers AI Read 권한이, Anthropic Messages에는 AI Gateway Run 토큰과 저장된 인증 정보 또는 Unified Billing이 필요합니다 |
| AWS Bedrock | **Region**, **API format**, Bedrock API 인증 정보, 해당 리전의 모델 또는 추론 프로필 ID. AWS 액세스 키·비밀 키 쌍을 입력하는 양식이 아닙니다 |
| Microsoft Foundry | **Azure resource name or endpoint**, 일치하는 API 형식, 리소스 인증 정보, 배포된 모델 ID |
| Vectrust | **Endpoint**, **API format**, 인증 정보, 해당 경로와 호환되는 모델 |
| 로컬 프리셋 | 실제 서버 주소, 모델 ID, 서버에서 요구하는 인증 정보. 루프백은 Open-Science 백엔드가 실행되는 컴퓨터를 가리킵니다 |

클라우드 게이트웨이를 거치는 요청은 해당 서비스로 전송됩니다. 로컬 프리셋도 설정된 주소로 요청을 보내므로 다른 컴퓨터의 서버는 기기 내부 실행이 아닙니다. 모델을 사용할 수 없다면 표시된 원인을 해결한 뒤 재시도하세요.

**Magpie**의 컨텍스트 크기, 최대 출력, 추론 강도와 이미지 입력 지원은 모델 카탈로그를 확인하세요. 사전 설정 이름만으로 기능을 추정하지 않습니다. 연결을 저장·테스트하고 실제 선택된 모델을 확인한 뒤 작업을 보냅니다.
