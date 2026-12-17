---
title: "첫 번째 시간 설정"
last_update:
  date: '2026-12-17'
---


# 첫 번째 시간 설정 {/* #first-time-setup */}

v1.4.0부터 **환영 → 제공업체 연결 → 준비 확인** 순서로 진행합니다. 시작 전에 데이터 폴더, Agent, Notebook을 바꿔야 할 때만 **Advanced options**를 사용하세요. 나중에도 변경할 수 있습니다.

## 환영 화면에서 연결하기 {/* #welcome */}

1. **Welcome to Open-Science.** 애니메이션이 끝나면 **Next**를 선택합니다.
2. **Bring the AI you already use.** 에서 제공업체를 고릅니다. Codex는 **Import existing Codex sign-in** 또는 **Sign in with Open-Science**를 사용합니다. 카드에 포인터를 올리거나 포커스하면 작업이 표시됩니다. 런타임 준비가 표시되면 기다립니다.
3. API는 **Have an API key?** 에서 전용 칸에 키를 입력합니다. 다른 제공업체는 **Advanced mode**에서 선택합니다. 자격 증명을 캡처나 대화에 넣지 마세요.
4. 연결 성공 후 **You’re ready to explore.** 의 제공업체를 확인하고 **Start exploring**을 누릅니다. [첫 요청](first-project.md) 전에 주 모델을 확인합니다.

지역 구독은 **CodeBuddy** 카드를 선택하세요. 자세한 내용은 다음을 참고하세요. [초기 설정에서 CodeBuddy 연결](providers.md#codebuddy-welcome).

![첫 설정의 제공업체 연결](/img/open-science/v1.4.0/onboarding-connect.webp)

오류가 표시되면 원인을 해결한 뒤 다시 연결합니다. 제공업체 저장이나 Agent 활성화만으로 추론 성공이 확인되지는 않습니다. [인증](providers.md).

## 고급 옵션 {/* #1-environment */}

**Advanced options**는 **Data location → Agent runtime → Model provider → Notebook runtime**을 엽니다. 환경 검사는 여전히 필요하지만 일반 환영 흐름의 별도 첫 페이지는 아닙니다. 표시된 저장 권한, 시스템 자격 증명 저장소, 런타임 문제를 해결하고 다시 확인하세요. 모델 연결 테스트와는 별개입니다.

## 데이터 위치 {/* #2-data-location */}

**Browse…**로 안정적인 상위 폴더를 고르고 전체 관리 경로를 확인합니다. 산출물, Notebook, 환경은 데이터 위치를 사용하며 설정과 대화 기록은 구성 위치에 남습니다. 현재 위치는 **Continue**로 유지합니다. 변경 시 **Restart to set up your data?**에서 **Restart**는 적용 후 설정을 재개하고 **Keep default**는 변경을 취소합니다. 내부 폴더를 직접 이동하지 마세요. [저장소](storage.md).

### 기존 데이터 폴더를 채택 {/* #adopt-an-existing-data-folder */}

인식된 기존 데이터 폴더는 파일 이동 없이 사용할 수 있습니다. 재시작 전에 대상을 확인하고 이후 대표 파일을 열어 보세요. 다른 설치의 설정, 대화 데이터베이스, 자격 증명은 가져오지 않습니다.

### 위치가 저장될 수 없을 때 복구 {/* #recover-when-the-location-cannot-be-saved */}

**EACCES: permission denied**는 표시된 경로를 확인하세요. 구성 폴더에도 쓰기 권한이 필요합니다. 접근을 복구하고 재시도하거나 **Use default location instead**를 선택합니다. 다시 이동하기 전에 실제 경로를 확인하세요.

## 에이전트 런타임 {/* #3-agent-runtime */}

내장 **Open-Science Agent**가 기본 제공됩니다. **Active**와 필수 검사를 확인한 뒤 **Continue**를 선택합니다. 문제 해결 후 **Re-detect**로 다시 검사합니다. Codex, Claude Agent, OpenCode, CodeBuddy, Pi는 선택 사항인 외부 Agent이며 설치나 감지가 끝나야 합니다. **Active**는 모델 연결 성공을 뜻하지 않습니다. [Agent](frameworks.md).

![고급 설정의 내장 Agent](/img/open-science/v1.4.0/onboarding-agent.webp)

## 모델 제공업체 {/* #4-model-provider */}

**Model provider**에서 인증 또는 API 필수 항목을 채우고 **Test & continue**나 표시된 로그인 작업을 사용합니다. 기존 연결에는 **Continue**가 보일 수 있습니다. 오류를 먼저 해결하세요. 내장 Agent의 **Codex subscription**을 쓰기 위해 별도 Codex Agent로 바꿀 필요는 없습니다.

## Notebook 런타임 {/* #5-notebook-runtime */}

**Notebook runtime (optional)**에서 Python/R을 설정하거나 관리 Python 준비를 첫 Notebook 사용으로 미룰 수 있습니다. 설치 중이면 완료되거나 취소한 뒤 이동합니다. **Finish**는 준비 확인으로, **Start exploring**은 작업 공간으로 이동합니다. 코드 실행 전에 필요한 [환경](runtimes.md)을 준비하세요.

## 최종 설정 체크리스트 {/* #final-setup-checklist */}

제공업체, 주 모델, 준비된 Agent, 데이터 경로를 확인합니다. 코드 작업은 Notebook 환경도 확인하세요. 작은 요청을 보내 실제 출력을 살펴봅니다. 첫 설정 완료만으로 연구 흐름을 검증한 것은 아닙니다.

## 나중에 설정 변경 {/* #change-the-setup-later */}

**Settings → Model**, **Agent**, **Runtimes**, **Storage**에서 바꿀 수 있으며 첫 설정을 반복할 필요는 없습니다.

## 소스 참조 {/* #source-reference */}

[v1.4.0 설정 코드](https://github.com/aipoch/open-science/blob/v1.4.0/src/renderer/src/pages/onboarding/OnboardingWizard.tsx).

## Skip 후 모델 선택 확인 {/* #skip-provider */}

**Skip to access free Kilo models.** 는 무료 Kilo Gateway를 저장하고 설정을 완료하지만 추론은 검사하지 않습니다. 실패하면 재시도하거나 **Advanced options**를 사용하세요. 첫 요청 전에 **Settings → Model → Main model**에서 Codex subscription 등 의도한 연결을 선택합니다. [Kilo Gateway](providers.md#kilo).
