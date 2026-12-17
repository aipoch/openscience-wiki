---
title: "연구 필름 만들기"
last_update:
  date: '2026-12-17'
---

import Screenshot from '@site/src/components/Screenshot';

# 연구 필름 만들기

Open-Science는 완료된 대화의 스냅샷으로 해설 영상을 만듭니다. 모델은 분석을 재실행하거나 결론을 검증하지 않고 대본을 작성합니다. 기본은 로컬 영어 음성이며 외부 음성도 선택할 수 있습니다.

## 세션과 달 준비 {/* #prepare-film */}

1. 데스크톱 앱 또는 인증된 로컬 웹 앱에서 대상 세션과 분기를 엽니다. 현재 응답이 완료될 때까지 기다리세요. 빈 세션이나 응답 중인 세션에서는 영상을 생성할 수 없습니다.
2. 기록된 입력, 결과 및 제한을 확인합니다. 시작 전에 공유하려는 소스에서 민감한 자료를 제거하십시오. 배포하기 전에 생성 된 필름을 별도로 검토하십시오.
3. 내 계정 **Settings → Model**, 호환성 주요 모형 및 작동 credentials를 확인하십시오. Codex 구독은 Codex runtime으로 선택될 수 있습니다.
4. **Local Kokoro · English**는 **Local capabilities → Research narration → Install**를 누르고 **Installed**를 기다리거나 영상 창에서 **Install and generate**를 선택합니다.

브랜치마다 영상을 저장합니다. 브랜치를 확인하고 생성 중 컴퓨터를 켜 두세요. 대본 작성에 모델 토큰이 사용됩니다.

## 내레이션 언어와 음성 선택 {/* #speech-services */}

1. **Settings → Model → Conversation models**에서 **Scenario models**의 **Text to speech**를 펼칩니다. 로컬 음성을 유지하거나 **Speech services → Add speech service**를 엽니다.

   <Screenshot src="/img/open-science/v145/scenario.webp" alt="시나리오 모델의 음성 선택" width={1440} height={1000} windowBounds={[437, 154, 762, 685]} href="/docs/img/open-science/v145/scenario.webp" linkLabel="시나리오 모델의 음성 선택" />

2. Audio Speech/WAV 서비스 이름을 정합니다. `/audio/speech`, 인증 정보, 쿼리를 제외한 HTTPS 기본 URL을 입력하고 API 키는 별도로 넣습니다. HTTP와 빈 키는 루프백에서만 허용되며 리디렉션은 차단됩니다.

   <Screenshot src="/img/open-science/v145/config.webp" alt="음성 서비스, 모델, 음성 ID와 언어" width={1440} height={1000} windowBounds={[437, 154, 762, 690]} href="/docs/img/open-science/v145/config.webp" linkLabel="음성 서비스, 모델, 음성 ID와 언어" />

3. **Model ID**, **Voice ID**, **Voice language**를 설정합니다. **Test voice**는 예문을 보냅니다. **Save** 후 **Text to speech**에서 음성을 선택합니다. 세 모드 모두 새 영상의 해설을 서비스에 보내며 요금이 발생할 수 있습니다. 기존 음성은 유지됩니다.

## 생성 및 시계 {/* #generate-film */}

1. **Session actions → Generate research film**를 엽니다. 재생에서는, 동일한 활동은 **더 많은 작업**의 밑에 유효합니다.
2. 연구 질문·방법·결과를 설명하려면 **Film mode → Research explanation**, 대화의 작업 과정을 재생하려면 **Operation replay**, 준비된 3D 장면을 사용하려면 **Scene video**를 선택합니다. 모델 사용 안내와 준비 조건을 확인한 뒤 **Start generation**을 누릅니다. [3D 장면 준비](#scene-video)를 참고하세요.
3. 글과 미디어 세대를 따르십시오. 당신은 계속 세대 동안 대화를 닫을 수 있습니다, 다음 **View generation progress**를 다시 열 수 있습니다. **Cancel**는 영화 작업을 중지, 소스 대화.
4. **Research film ready**가 나타나면 제목과 기간을 검사하고 **Play research film**를 선택하십시오.
5. 전체 영화보기. 번호, 단위, 설명, 시각, 문헌 및 소스 세션에 대한 명시된 한계를 확인합니다. 갑상선 예제 또는 예비 결과가 여전히 같은 것과 같이 설명되는지 여부에 대한 특정주의를 지불하십시오.

차트의 열, 필터, 행 순서와 값을 확인하세요. 위에는 대화 언어, 아래에는 해설 언어가 표시됩니다. 언어가 같거나 번역이 불완전하면 해설 자막만 표시됩니다.

<Screenshot src="/img/open-science/v141/film-mode.webp" alt="Research explanation·Operation replay·Scene video 모드" width={1440} height={1000} windowBounds={[360, 140, 720, 411]} href="/docs/img/open-science/v141/film-mode.webp" linkLabel="Research explanation·Operation replay·Scene video 모드" />

<p className="example-label"><strong>작업 예</strong> 다섯 숫자 가르침 예제 설명</p>

Codex와 대화를 시작해서:

```text
In English, explain a small hypothetical teaching example: observations
are 2, 4, 6, 8, 10. Compute their mean and median, then explain in no more
than 200 words why this five-number example does not support a claim
about a real population. Do not use tools or create files.
Keep the numerical result explicit.
```

완료된 답변은 의미와 미디어를 제공합니다. **6** 정의 된 인구 또는 샘플링 디자인의 부재를 설명합니다. 선택하기 전에 그 점을 확인 **Generate research film**· 이것은 교육 예입니다, empirical 연구.

![완성된 교육 대화에서 연구 필름 생성](/img/open-science/v120/film-progress.webp)

![English narration 및 playback 액션을 가진 준비된 연구 영화](/img/open-science/v120/film-ready.webp)

v1.2.1에서 다른 세션으로 전환하는 것은 영화 발생을 멈추지 않습니다. 앱 실행을 유지하고 소스 세션의 반환 **View generation progress** 또는 **View research film** 결과 검사. 영화 작업은 여전히 세대를 중지.

## 검토 된 필름 수출 {/* #export-film */}

예시에서 생성한 플레이어를 열고 **More actions → Download**로 독립 실행 HTML 플레이어를 저장합니다. 동영상 파일은 **Export MP4**를 선택하고 필요한 경우 **Install and export**를 누릅니다. 데스크톱 저장 창 또는 브라우저 다운로드로 저장한 뒤 결과 파일을 확인하세요. 내레이션 리소스와 MP4 내보내기 구성 요소는 별도 다운로드입니다.

미리보기와 탭 메뉴 중 어디에서 같은 영상을 저장해도 동일한 무손실 내레이션이 유지됩니다.

수출을 위해 끝내기 위하여, 그 후에 저장한 파일을 Open-Science 밖에 다시 엽니다. 재생, 소리, 캡션 및 종료를 확인합니다. 저장 대화 상자를 취소하면 수출 된 파일을 생성하지 않습니다. 원래 세션을 유지하거나 [`.science` 연구 패키지](research-packages.md) 수의자는 불완전한 증거를 검사해야 할 때; MP4 혼자는 발표입니다.

![연구 영화 선수와 MP4 수출 통제](/img/open-science/v120/film-player.webp)

## 3D 장면 영상 준비 {/* #scene-video */}

1. 대상 분기에서 Agent에게 **3D Assets**로 기존 연구 산출물을 활용한 영상용 장면을 만들고 산출물로 게시하도록 요청합니다. 사용할 그림·모델·설명을 지정하고 장면과 근거를 확인하세요.
2. 응답이 끝나면 **Generate research film → Film mode → Scene video**를 엽니다.
3. **This branch needs a film-ready 3D scene.**이 표시되면 같은 분기에서 장면을 준비하거나 수정합니다. 모드 선택만으로 장면이 만들어지지는 않습니다.
4. 조건을 충족한 뒤 생성합니다. 전체 재생·내레이션·장면 탐색을 확인하고 내보내세요. 3D 표현은 새로운 실험 근거를 추가하지 않습니다. 플레이어에서 장면 이름, 전시물과 조작 기능을 확인하고 그림을 3D로 투영할 수 있으면 공유 전에 시험하세요.

장면이 없으면 편집 가능한 분기에서 **Copy prompt → Go to conversation**을 선택하세요. 붙여넣은 뒤 **/3D Assets** 스킬 참조를 확인하고 보내세요. 영상은 현재 대화의 첫 메시지부터 시작하며 생성 시 장면 수정 사항을 반영합니다.

<Screenshot src="/img/open-science/v144/scene-original.webp" alt="Scene video의 Copy prompt와 Go to conversation" width={1440} height={1000} windowBounds={[360, 140, 720, 551]} href="/docs/img/open-science/v144/scene-original.webp" linkLabel="Scene video의 Copy prompt와 Go to conversation" />

## 브라우저에서 생성하고 공유하기 {/* #web-film */}

인증된 로컬 웹 앱은 연구 영상 생성과 내보내기를 지원합니다. 처음 사용할 때 약 **100 MB**의 렌더링용 브라우저 구성 요소를 호스트 컴퓨터에 다운로드하고 캐시합니다. 다운로드할 때 인터넷 연결이 필요하며 생성·내보내기 중에는 호스트가 실행 중이어야 합니다. 이 다운로드는 세션을 업로드하지 않습니다. 영상 내용 작성에는 구성된 모델 제공자를 사용합니다.

페어링한 브라우저에서도 데스크톱 세션 화면을 바꾸지 않고 생성·재생할 수 있습니다. 격리된 플레이어는 외부 네트워크 요청, 폼, 팝업과 앱 제어를 허용하지 않습니다. 독립적인 사본이 필요하면 HTML 플레이어를 내보내고 공유 전에 다시 열어 확인하세요. 연구 영상 지원이 다른 데스크톱 전용 기능까지 웹에 제공하는 것은 아닙니다.

## 터미널에서 연구 영상 관리 {/* #film-cli */}

[세션과 내레이션을 준비](#prepare-film)하고 프로젝트, 세션, 브랜치 ID를 실제 값으로 바꾸세요. 모든 명령에서 같은 브랜치와 모드를 사용하세요. **research-explanation**, **operation-replay**, **scene-video** 중 선택하세요.

```bash
open-science session film generate SESSION_ID --project PROJECT_ID --branch BRANCH_ID --mode operation-replay --json
open-science session film status SESSION_ID --project PROJECT_ID --branch BRANCH_ID --mode operation-replay --json
```

현재 작업이 끝날 때까지 **status**로 확인하세요. 다시 생성하는 동안 이전 영상이 표시될 수 있습니다. 중단하려면 **status**를 **cancel**로 바꾸세요. 내보낼 버전의 **result.filmId**를 **FILM_ID**에 넣으세요.

```bash
open-science session film export SESSION_ID --project PROJECT_ID --branch BRANCH_ID --mode operation-replay --film-id FILM_ID --output ./film.mp4 --resolution 1080p --json
```

HTML 플레이어는 **--output**에 **./film.html**을 지정하고 **--resolution**을 생략하세요. 결과에서 **bytes**와 **sha256**을 확인한 후 재생하세요. [SDK / MCP](../reference/api.md#film-api)

## 재생 또는 복구 {/* #film-recovery */}

연구 영화가 생성되는 동안, 영화 상태가 눈에 보이는 **Active**의 대화 체재. 다른 대화의 세대에 의해 차단 된 영화 대화 상자가 있다면, **Go to conversation**을 선택하여 소유자를 열고 다른 일을 시작하기 전에 진행 상황을 검사합니다.

영화가 중단되고 대화 상자가 **Retry**을 제공 할 때, 유효 장면을 재사용 할 수 있습니다, 달레이션 및 타이밍. Checkpoints는 프로세스 재시작을 살아남습니다. **Generate again**는 대신 신선한 시도를 시작합니다; 의도한 내용을 변경하거나 이전 시도를 무시할 때 그것을 사용하십시오. 진행 상황을 검사하고 완료 한 후 영화.

- 세대가 모델을 선택하거나 자격 증명을 확인하려면 **Settings → Model**의 요구 사항을 수정 한 다음 세션으로 돌아갑니다.
- narration 다운로드가 실패하면 **Retry**을 사용하고 다시 생성하기 전에 **Installed**을 기다립니다.
- 세션 변경 후 **View research film → Generate again**을 사용하거나 결과가 다른 시도를 필요로 할 때. 새로운 세대를 확인; 그것은 몇 분을 가지고 다시 모델 용량을 사용할 수 있습니다.
- 이 지점의 로컬 필름 파일을 제거 할 때만 영화 대화 상자의 **More actions → Delete research film**을 사용하십시오. 확인은 대화 내용과 별도로 저장된 사본이 보관된다는 것을 설명합니다.

유지된 단계와 [관련 제품](reproducibility.md)를 검사하기 위해 [세션 재생](session-replay.md)을 참조하십시오.

## 통합 호스트를 위한 원격 내레이션 {/* #remote-narration */}

통합용 [연구 영상 라이브러리](https://github.com/aipoch/open-science/blob/v1.3.5/packages/research-film/README.md#remote-speech-backends)에서는 요청별 audio-speech 또는 chat-completions 설정과 WAV 출력이 필요합니다. 생략하면 로컬 음성을 씁니다.
