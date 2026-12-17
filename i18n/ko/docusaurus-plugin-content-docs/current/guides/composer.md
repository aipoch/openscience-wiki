---
title: "대화와 대기 중인 요청"
last_update:
  date: '2026-12-17'
---

import Screenshot from '@site/src/components/Screenshot';

# 대화와 대기 중인 요청 {/* #conversations-and-queued-requests */}

Composer는 현재 세션에 대한 지침 및 입력 참조를 보내고 실행 중 후속을 준비 할 수 있습니다. **Queue · 저장되지 않음**은 누락된 요청이 아직 저장되지 않았습니다.

## 연구 아이디어에서 시작 {/* #research-starters */}

**Find literature**, **Deep paper reading**, **Statistical analysis**, **Scientific plotting** 등에서 요청 템플릿을 선택할 수 있습니다.

1. 대상 프로젝트에서 **New**를 엽니다. 작업을 클릭하면 현재 초안을 대체하므로 필요한 초안은 먼저 보관합니다.
2. 마우스를 올리면 전체 요청을 미리 봅니다. 벗어나면 초안으로 돌아가며 아무 요청도 전송하지 않습니다.
3. 클릭하여 템플릿을 넣고 강조된 항목을 입력합니다. **Tab / Shift+Tab**으로 항목을 이동하고 나머지 문장도 편집합니다.
4. 실제 논문이나 데이터를 첨부하고 업로드 완료를 기다립니다. 질문, 방법과 출력 요구를 조정합니다.
5. 모델, 요청과 첨부 파일을 확인한 뒤 전송합니다. 반환된 출처와 파일도 검토합니다.

**Import previous research**는 `.science`를 가져오는 별도 기능입니다. 템플릿 자체는 데이터나 증거를 제공하지 않습니다.

<Screenshot src="/img/open-science/v141/quick-task.webp" alt="Find literature의 편집 가능한 주제와 기간" width={1440} height={1000} windowBounds={[460, 360, 770, 365]} href="/docs/img/open-science/v141/quick-task.webp" linkLabel="Find literature의 편집 가능한 주제와 기간" />

## checkable outcome와 요청을 준비하십시오. {/* #prepare-a-request-with-a-checkable-outcome */}

**New**을 선택한 후 **Ask anything**의 요청을 입력합니다. 입력, 원한 산출 및 어떤 방법 constraints를 이름. 완전한 시작 예시, [첫 번째 프로젝트](first-project.md)을 따르십시오.

| 이름 &#42; | (주) | 자주 묻는 질문 |
| --- | --- | --- |
| + → 첨부 파일 | 로컬 파일을 선택하고 업로드를 기다립니다. | 출석 칩 현재; 전송은 유효하다 |
| 부착 칩 | 단계 입력을 미리보기 | 이름과 내용 일치한 자료 |
| 첨부 파일 제거 | 그것의 초안 참고를 제거 | 원래 로컬 파일을 삭제하지 않습니다. |
| + → 파일 | 기존 프로젝트 파일 선택 | 부정확한 artifact/version, 다만 유사한 이름 |
| `@` | 파일/artifact 또는 유효한 문학 참고를 선정하십시오 | 참조를 바인딩하는 실제 제안을 선택하십시오. |
| `/` | 사용 가능한 Skill 선택 | 방법은 관련 및 필수품입니다. |
| `#` | 이 차례의 세션 성적표 | 그 세션의 파일/커널을 포함할 것을 약속하지 않습니다 |
| + → 기술로 저장 | [완료된 지점을 재사용할 수 있는 Skill로 설정](../skills/create.md) | 끝 현재 활동; unavailable가 없는 경우에 tooltip를 검열하고 저장된 포장을 확인하십시오 |
| + → 콘텍스트 | Inspect 현재 컨텍스트 사용 | 새로운 무결성 세션은 장애인 입장이 가능합니다. |
| + → 검토 | 자격이 된 업무가 존재하는 경우의 요청 검토 | 결과 및 호환 리뷰 경로가 필요합니다. |

10,000 문자 또는 300 라인 위의 긴 일반 텍스트 페이스트가 관리 된 첨부 파일이됩니다. **Show in text field**는 에디터에 텍스트를 제공 할 때 복원합니다. 빈 작곡가의 시작에서, Up/Down는 신속한 역사를 찾아냅니다; 복원 된 첨부 파일을 resending 전에 검사합니다.

## 어떻게 작업 시작을 선택 {/* #select-how-work-begins */}

모델 선택기는 형성된 모델 중 선택한다. 그것의 reasoning 선택권은 모형/framework에 달려 있습니다. 변경은 다음 요청에 적용, 이미 실행되지 않습니다. **Agent controls**는 허가 형태, 자동 검토, Specialist 선택 및 위임을 드러냅니다; 각에는 별도의 효력이 있습니다.

| 관련 제품 | 제품 정보 | 결과/바운드 |
| --- | --- | --- |
| 메시지 보내기 | Idle 세션, 준비 요청 | 사용자 메시지를 저장하고 실행 시작 |
| 더 많은 전송 옵션 → 계획 먼저 | 실행하기 전에 단계 검토 | 승인 된 작업이 진행되기 전에 계획에 응답 |
| 사이드 채팅 | 제한된 도구와 독립적 인 탭에 대한 토론 | 새로운 초안은 대화 모델을 상속하고 노력하는 것을 상속합니다. 전송하기 전에 Side Chat 선택을 확인합니다. 이름 &#42; [Side Chat](delegation.md) |
| 팟캐스트 | 자주 묻는 질문 | 상속된 역사/파일을 검사하십시오; 은 은 [세션](sessions.md) |
| 대기열에 메시지 추가 | 실행 중에 후속을 준비하십시오. | 대출 요청은 배달 될 때까지 저장되지 않습니다 |
| 실행 취소 | 현재 실행 중지 | 취소에 대 한 대기; 이미 저장된 결과는 자동으로 undone이 아닙니다. |

## 오프라인으로 초안 받아쓰기 {/* #dictation */}

1. macOS 또는 Windows x64에서 초안이나 템플릿 필드에 커서를 놓고 **Send** 옆의 **Voice input**을 선택하세요. 처음에는 음성 엔진과 표준 중국어, 영어, 광둥어, 일본어, 한국어용 기본 모델을 다운로드합니다. 프랑스어와 스페인어 공용 모델은 **Settings → Model → Local capabilities**에서 설치하세요.
2. 마이크를 허용하고 안내가 나오면 **Start dictation**을 누르세요. **Recording…**이 표시되면 말하세요. 음성은 이 컴퓨터에서 텍스트로 변환됩니다. 미리보기를 확인하고 **Stop dictation**으로 보관하거나 **Esc**로 버리세요. 어느 쪽도 메시지를 전송하지 않습니다.
3. 대화를 바꿨다면 원래 초안이나 필드로 돌아가세요. 수정하지 않았다면 원래 커서 위치에 들어갑니다. 초안을 수정했다면 내용을 확인하고 **Insert dictation**을 선택하세요. 전송 전에 이름과 숫자를 확인하세요.

### 로컬 웹 앱에서 받아쓰기 {/* #web-dictation */}

1. Open-Science를 실행하는 컴퓨터에서 로컬 웹 앱에 로그인하고 **Send** 옆의 **Voice input**을 누르세요. **Enable offline dictation** 또는 **Update available**이 표시되면 **Open Settings**로 **Model → Local capabilities**를 확인하세요. 웹 마이크에서는 모델 다운로드를 시작할 수 없습니다.

   <Screenshot src="/img/open-science/v144/voice.webp" alt="음성 모델을 설치하기 전 표시되는 Open Settings" width={1440} height={1000} windowBounds={[452, 500, 782, 304]} href="/docs/img/open-science/v144/voice.webp" linkLabel="음성 모델을 설치하기 전 표시되는 Open Settings" />

2. 지원되는 Mac 또는 Windows PC에서 **Offline voice input → Install**을 찾으세요. 다른 기기에서는 이 음성 엔진을 쓸 수 없습니다. Linux 데스크톱에는 마이크 버튼이 없습니다.

   <Screenshot src="/img/open-science/v144/speech.webp" alt="Local capabilities의 오프라인 음성 입력" width={1440} height={1000} windowBounds={[445, 602, 744, 231]} href="/docs/img/open-science/v144/speech.webp" linkLabel="Local capabilities의 오프라인 음성 입력" />

3. 모델이 준비되면 **Voice input**을 다시 누르고 사이트 설정에서 마이크를 허용하세요. 음성은 이 컴퓨터에서 처리합니다. **Stop dictation**을 누르거나 대화를 전환하면 녹음이 끝나고 원래 초안에 텍스트가 들어갑니다. **Cancel** 또는 **Esc**로 녹음을 버리세요. 확인 후 **Send**를 누르세요.

## 질문의 정의 {/* #optimize-question */}

프로젝트에서 초안을 작성 **Ask anything**, 다음 선택 **Optimize question** 에이전트 제어 옆에. 구성 가능한 모델이 필요합니다. 작업은 아래의 작업 모델을 사용합니다. **Settings → Model → Conversation models → Prompt optimization**; **Same as main model** 현재 위치

1. 연구 질문, 실제 입력 및 중요한 제약을 초안에서 유지하십시오. 이름 * **Optimize question** 시작; 혼자 입력 하지 invoke 최적화.
2. rewritten 초안을 기다립니다. 제품 정보 **Cancel optimization** 관련 기사 요청이 실행되는 동안 초안을 변경하면 늦은 결과는 편집에 적용되지 않습니다.
3. 전송하기 전에 결과를 읽으십시오. 번호, 식별자, 범위 및 새로 제안 된 요구 사항을 확인하십시오. Rewritten 텍스트는 초안을 대체합니다. 대화 메시지로 전송되지 않았습니다.
4. 제품정보 **Undo optimization** 원본 초안을 복원하거나 결과를 직접 편집합니다. 수동 편집은 한 단계 Undo 기회를 종료합니다. 제거 된 붙여 넣기 텍스트 첨부는 누락 된 첨부 링크보다 인라인 텍스트로 복원 할 수 있습니다.
5. 제품정보 **Send message** 자주 묻는 질문 최적화가 실패하면 원본 초안을 유지하고 적절한 경우 선택한 모델과 재스트를 확인하십시오.

<p className="example-label"><strong>작업 예</strong> 그 증거 내에서 가르침을 지키십시오.</p>

선택된 Codex로, 이 초안은 모든 5개의 값과 hypothetical 범위를 유지하면서 세련되었습니다.

```text
Explain the mean and median of 2, 4, 6, 8, 10 for a hypothetical
teaching example. Why can we not generalize to a population?
Keep it concise.
```

수정 된 초안은 참가자, 측정 또는 인용없이 제한을 명시적으로 요청합니다. **Undo optimization** 원래 질문을 복원합니다. 예의 [프로젝트 템플릿](projects.md#optimization-template) 이러한 제약을 공급; 최적화는 eventual 응답을 확인하지 않습니다.

![Composer의 세련된 영어 질문은 Undo 최적화를 제공합니다.](/img/open-science/v121/optimized-question.webp)

## 정확한 의견 보내기 {/* #send-precise-feedback */}

<p className="example-label"><strong>예시</strong> 계획에서 입력 및 출력 체크 요청</p>

플랜 omits가 소스-integrity 또는 출력 체크를 받으면 승인하기 전에 요청하십시오. 작업의 밑에 산출 필요조건을 적응시키십시오:

```text
Add an explicit before/after SHA-256 check and reopen all three saved
outputs. Use compact sample labels in the plot, and include their exact
original column-name mapping in the CSV/report.
```

**Respond to Plan → Send Plan feedback**을 통해 제출 된 개정 계획의 승인에 따라. 그것은 큐 납품의 데모 되지 않았습니다.. 실제 제어 및 스크린 샷에 [회사연혁](planning.md)을 참조하십시오.

실행 작업의 경우 다음 명령을 변경해야 할 때 큐를 사용하십시오. 어떤 변화와 어떤 남아 있는지. 메시지 업데이트는 새로 요청된 패키지 설치 또는 더 넓은 파일 액세스를 승인하지 않습니다.

## 실행 작업의 큐를 관리 {/* #manage-a-running-tasks-queue */}

1. 실행이 활성화되어있는 동안 Ask에서 후속을 입력하십시오.
2. **Add message to queue**을 선택하면 보류 텍스트를 읽을 수 있습니다.
3. **Edit queued message**을 사용하여 Composer로 돌아갑니다. 앱이 요청한 경우 Preserve/clear가 기존의 초안을 먼저 지웁니다.
4. **Remove queued message**는 이미 전달된 지시가 아닙니다.
5. 주문 손잡이를 드래그하십시오. 키보드 주문에 대 한, 초점을 맞추고, **- 연혁** 항목을 선택 하기 위해, **위/아래** 이동, 그 다음 **- 연혁** 그것을 드롭.
6. **Send now**는 프레임 워크의 지원된 후속 경로를 통해 배송을 요청합니다.
7. 답변에 수정 사항이 반영되었는지 확인하세요.

**Sending…**, **Stopping…** 또는 **Queued 메시지는 현재 뛰기 끝 후에 보낼 것입니다**를 읽으십시오. 일부 프레임 워크는 배달을 중단합니다. **저장되지 않음**은 텍스트가 아직 튼튼한 성적표 메시지가 아닙니다. 닫히기 전에 중요한 종료 텍스트를 보존하십시오. 분기 경고는 큐가 다른 메시지 경로에 속한다는 것을 의미합니다. 중복을 추가하기 전에 기존 항목에 보내는 오류를 해결합니다.

### 다음 도구 호출 전 지시 수정 {/* #send-now */}

내장 Agent가 실행 중이면 대기열에서 수정 지시 옆의 **Send now**를 누르세요. 아직 시작하지 않은 도구 호출보다 우선하며 이미 실행한 작업은 되돌리지 않습니다. 모델이 수신하면 별도 사용자 메시지로 표시됩니다. 미전달이 확정되면 다음 턴까지 대기합니다. 불분명하면 내용을 복사하고 대화를 확인한 뒤 삭제하거나 다시 보내세요.

<p className="example-label"><strong>실습 예시</strong> 마지막 관측값 수정</p>

2, 4, 6, 8, 12의 평균과 중앙값을 요청하세요. 계산 중 12를 30으로 바꾸는 지시를 대기열에 넣고 **Send now**를 누르세요. 평균은 6.4에서 10으로 바뀌고 중앙값은 6입니다. 결과와 함께 수정된 입력도 전달하세요.

<Screenshot src="/img/open-science/v142/queued.webp" alt="수정 지시와 Send now 버튼" width={1440} height={1000} windowBounds={[389, 793, 891, 195]} href="/docs/img/open-science/v142/queued.webp" linkLabel="수정 지시와 Send now 버튼" />

<Screenshot src="/img/open-science/v142/ack.webp" alt="실행 중 표시되는 수정 메시지" width={1440} height={1000} windowBounds={[400, 84, 862, 228]} href="/docs/img/open-science/v142/ack.webp" linkLabel="실행 중 표시되는 수정 메시지" />

### 초안 복구 또는 턴 재시도 {/* #retry-turn */}

저장이 느리면 메시지는 대기 상태로 남습니다. 중복 전송을 피하려면 저장 확인을 기다리세요. 준비 중인 후속 메시지는 **Stop**으로 취소할 수 있습니다. **Message not sent**라면 복원된 내용과 첨부를 확인한 뒤 다시 보내세요. **Message delivery unconfirmed**라면 먼저 대화를 확인해 중복을 피하세요.

마지막 턴이 실패했다면 원인을 해결하고 이미 수행된 작업과 파일을 확인하세요. **Retry**는 같은 메시지와 턴을 사용하며 기존 출력, 오류 정보, 미전송 초안과 첨부를 유지합니다. 요청을 바꾸려면 [원래 메시지를 수정](sessions.md)하세요.

미리보기, **Retry** 및 수정 후 재전송은 원래 첨부 버전을 씁니다. 새 버전은 새 메시지에 첨부하세요.

### 보고서가 작성된 동안 편집 및 주문 후속 조치 {/* #edit-and-reorder-follow-ups-while-a-report-is-being-written */}

몇 가지 누적 된 메시지를 수정하려면, 예정된 요청을 편집하고, 주문을 조정하고, 더 이상 필요한 모든 요청을 제거하십시오.

1. **Edit queued message** 을 선택하여 대상 아이템에 따라 선택해주세요. 그것은 Composer로 이동하고 일시적으로 큐를 나눕니다.
2. 텍스트를 개정하고 **Add message to queue**을 선택합니다. 그 위치를 다시 검사하십시오; 편집된 요청은 끝에서 반환할 수 있습니다.
3. 요청을 이전으로 이동하려면 **주문 수량 메시지** 핸들을 집중시키려면 **- 연혁**을 눌러 화살표 키를 사용하여 **- 연혁**를 다시 누릅니다.
4. 더 이상 필요로 하지 않는 알림 또는 지시 옆에 **Remove queued message**를 사용하십시오.
5. 납품 후, 최종 텍스트 및 주문에 대한 저장된 성적표를 확인합니다. 제거된 요청은 전달된 지시로 나타나지 않아야 합니다.

![편집 및 재주문 후 두 가지 나머지 요청](/img/open-science/local-todo-batch/14-queue-reordered.webp)

전달 된 답변 확인은 편집 된 내용과 순서를 따릅니다. **저장되지 않음**은 저장된 성적표에 입력하지 않았습니다; 닫히거나 재시작하기 전에 중요한 필수 텍스트를 복사합니다.

**Exit queued editing**는 큐 편집 모드를 종료하고 Composer의 텍스트를 나눕니다. 편집은 큐에서 원래 항목을 제거, 그래서 종료는 다시 넣어하지 않습니다. 그것을 유지하려면 초안을 확인하고 다시 큐에 추가하십시오. 그것을 discard에, 초안을 지우십시오.

### 편집할 때 첨부 파일 {/* #preserve-attachments-when-editing */}

누적 요청이 파일을 포함 할 때, 첨부 파일 칩이 여전히 편집기를 다시 열 때마다 존재한다는 것을 확인합니다. 지침을 변경하면 **Add message to queue**을 선택합니다. 납품 후, 지정된 입력으로 저장된 사용자 메시지에 표시된 파일을 비교합니다. 정확한 파일 정체성 사정이 있을 때 파일 체크섬을 요청합니다.

![파일 및 체크섬으로 전달된 편집된 첨부 요청](/img/open-science/sept11-completion/queue-result.webp)

### 할당된 첨부 파일은 사용할 수 없습니다. {/* #a-queued-attachment-becomes-unavailable */}

편집 된 누적 된 메시지가 **관리 파일 또는 세션은 삭제됩니다.**로 중지되면 첨부 파일 칩과 파일에 원본 파일을 검사합니다. 요청 텍스트를 보존하고 새로운 정규 메시지 및 재스트에 현재 파일을 다시 배치하십시오. 반복적으로 동일한 stale 부착 참고를 보내지 마십시오. 새로운 첨부 파일이 실패한 경우 진단 보고서의 오류 및 파일 ID를 유지하십시오.

## 활동 및 완료 {/* #read-activity-and-completion */}

도구 카드를 확장하여 인수, 코드 및 출력을 검사합니다. 완료 후, 각 요청한 결과를 엽니다. 단계가 실패한 경우, [문제 해결](troubleshooting.md)에서 복구 작업을 선택하기 위해 첫 번째 오류를 사용합니다.

**Show more**은 긴 사용자 요청을 확장합니다. **Copy message** 및 코드 복사 컨트롤은 해당 콘텐츠를 복사합니다. **Scroll to end**는 최신 이벤트로 돌아갑니다; 데스크탑 런 마크 레일은 긴 대화에서 프롬프트 중 점프합니다. 이전 사용자 메시지 편집은 개정을 만듭니다; 선택된 경로를 이해하기 위해 [세션](sessions.md)을 사용합니다.

| 문제 | 다음 검증 |
| --- | --- |
| 사용 방법 | 빈 텍스트, incomplete 업로드 또는 사용할 수없는 세션 상태 |
| Queue 편집 거부 | 기존의 Composer 초안은 보존 / 취소되어야 합니다. |
| Original analysis는 계속됩니다. | 갱신 납품 versus deferred 국가를 확인하십시오 |
| 계획 승인 후 작업 대기 | 별도의 도구 권한은 여전히 종료 될 수 있습니다. |
| 모형은 Done 그러나 공구 실패합니다 | 합격 전에 첫번째 실패 및 실제적인 저장된 artifacts를 검열하십시오 |

## 복사, 다운로드 또는 답변 테이블 확대 {/* #copy-download-or-enlarge-an-answer-table */}

Hover 또는 **복사 테이블** (Markdown, CSV 또는 TSV), **다운로드 테이블** (CSV 또는 Markdown) 및 **전체 화면보기**를 계시하는 응답 테이블을 초점. 필요한 형식을 선택하고 목적지를 확인하고 줄과 헤더를 확인하기 위해 파일을 다시 엽니다. 이 작업은 기존의 대답을 수출; 그들은 Connector을 다시 실행하지 않거나 관리 된 artifact 버전을 만들 수 없습니다.

![전체 화면보기에서 반환 된 메타 데이터 테이블](/img/open-science/guides-walkthrough/60-response-table.webp)

긴 실행 작업을 위해 [백그라운드 작업](notebook.md#background-tasks-and-result-delivery)을 열고 특정 실행을 취소합니다. 누적된 후속은 구속 명령입니다. 배경 작업은 이미 인정 된 작품입니다. 작업 목록은 실행을 중지하지 않습니다.

출처: [queue 통제](https://github.com/aipoch/open-science/blob/v0.26.0/src/renderer/src/pages/workspace/ComposerMessageQueue.tsx), [납품 관제사](https://github.com/aipoch/open-science/blob/v0.26.0/src/renderer/src/pages/workspace/workspace-message-queue-controller.ts).

## 드롭 파일로 대화 {/* #conversation-drop */}

일반 파일을 대화에 끌어 놓으면 전송 없이 첨부됩니다. [패키지를 가져오려면](research-packages.md#import-and-inspect-a-package) 다른 파일을 섞지 말고 `.science` 파일 하나만 끌어 놓거나 붙여넣으세요.

업로드 후 파일명을 순서대로 확인하세요. 모델은 첨부 당시 버전을 가리키는 참조를 순서대로 받습니다. 원본을 수정했다면 새 버전을 첨부하고 사용할 버전을 명시하세요. 지원되는 이미지는 시각 모델로 직접 전달됩니다. 읽을 수 없는 이미지가 표시되어도 다른 첨부 파일은 사용할 수 있습니다. 해당 이미지를 분석하려면 먼저 교체하세요.

## 파일 삭제 {/* #drag-file-mention */}

**Files**, 또는 열린 artifact의 파일 헤더에서 파일 카드를 드래그하여 Composer로 이동합니다. 초안이 의도한 파일에 대한 언급을 포함, 귀하의 질문을 추가, 다음 보내. Dropping 인서트는 초안으로 바꾸어줍니다. 요청을 시작하지 않습니다. 새로운 대화에서, 파일 패널은 또한 언급을 공급할 수 있습니다. 제출하기 전에 선택한 프로젝트 및 파일을 확인합니다.

## 질문 답변 {/* #clarification-questions */}

각 질문의 라벨을 확인하세요: **Single select** 는 하나를, **Multi select** 는 여러 개를 선택할 수 있습니다. 해당 질문에 맞는 답을 선택하세요. 긴 선택지 목록은 카드 안에서 스크롤합니다. 제출 후 이전 답변을 펼쳐 질문·답변·선택지 전체를 확인할 수 있습니다.

다른 응답을 위해 **자신만의 답변을 입력하세요**를 사용, **에이전트가 결정하게 하세요**는 선택, 또는 **Skip** 그것을 unanswered 남겨두는 delegate. Typed 응답은 옵션 선택을 대체합니다. **다음** 및 **Back**을 사용하여 질문 세트를 검토하고 **Finish**를 제출하십시오. Merely selecting the option 득점방해 a 초안; 그것은 응답을 완료하지 않습니다. 해결하기 위해 카드를 기다리고 작업은 다시 동일한 대답을 보내기 전에 계속합니다.

이 카드는 연구 요청을 명확하게합니다. 그들은 도구 권한을 부여하거나 별도의 계획을 승인하지 않습니다.

## 복구하는 동안 초안 유지 {/* #draft-recovery */}

대기 메시지에 오류가 표시되면 내용을 읽고 제공된 실행 취소를 사용한 뒤 수정하거나 재전송하세요. 종료·새로고침 경고는 보내지 않은 초안이 남았다는 뜻일 수 있으므로 초안으로 돌아가거나 의도적으로 삭제합니다. 폴더를 끌어 놓으면 내부 파일을 선택하라는 창이 열립니다. 대상 파일을 선택하고 첨부 표시를 기다리세요.

모델이나 Connector 인증 정보가 만료되면 해당 서비스의 복구 안내를 따른 뒤 원래 대화 상태를 확인하세요. 이전 응답이 진행 중일 수 있는 동안 같은 요청을 다시 보내지 마세요. 산출물의 `@` 멘션은 원격 웹 대화에서도 사용할 수 있습니다. 보내기 전에 파일과 버전을 선택하세요.

## 확인 질문 건너뛰기 {/* #skip-question */}

**Skip**은 현재 질문을 답하지 않고 건너뛰며, 메뉴의 **Skip all**은 남은 질문도 건너뜁니다. **Let the agent decide**는 선택을 에이전트에게 맡기는 다른 답변입니다. 오류 후 다시 답하기 전에 저장된 답변 기록과 대화 재개 상태를 확인하세요.

## 오류 알림에 따라 요청 복구하기 {/* #request-recovery */}

Composer 옆의 알림을 읽고 복구 동작을 사용하세요. 제공업체 오류는 선택한 계정이나 모델, 환경 오류는 표시된 런타임, 입력 오류는 초안이나 첨부를 확인해야 합니다. 세션 및 내부 오류에도 대응하는 복구 동작이 있습니다. 다시 보내기 전에 초안을 보존하고 현재 턴의 상태를 확인하세요.

백그라운드 작업이 마무리 중이면 후속 질문이 대기열에 남을 수 있습니다. Send를 반복해서 누르기 전에 표시된 상태를 확인하세요. 복구 후에는 의도한 세션에서 새 요청과 결과를 확인하세요.
