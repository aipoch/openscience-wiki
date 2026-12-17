---
title: ".science 연구 패키지"
description: "파일 및 증거와 함께 세션을 내보내고 다른 프로젝트에 대한 연구 기록을 검사합니다."
last_update:
  date: '2026-12-17'
---

import Screenshot from '@site/src/components/Screenshot';

import ExampleDownload from '@site/src/components/ExampleDownload';

# .science 연구 패키지 {/* #science-research-packages */}

**.science**는 대화 분기, 파일과 근거를 담습니다. 읽기 전용으로 가져온 뒤 데스크톱, 로컬 웹 또는 [CLI/MCP](#cli-package-transfer)에서 **Fork**로 작업 사본을 만듭니다.

## 공유하기 {/* #choose-what-to-share */}

| 수신자는 무엇을 필요로합니까? | 수출입 |
| --- | --- |
| 대화 텍스트 읽기 또는 편집 | [대화 PDF 또는 Markdown](sessions.md). |
| 선택된 원본 파일 사용 | [파일 다운로드 또는 artifact ZIP](files.md). |
| 대화 지점, 파일 및 증거를 검사 | ₢ 킹 `.science` 연구 패키지. |

패키지는 업로드 된 연구 자료, 대화 텍스트 및 생성 된 결과를 포함 할 수 있습니다. 공유하기 전에 내용을 검토하십시오. 그것은 독립적 인 사본입니다 : 로컬 작업을 삭제하는 것은 다른 사람에게 이미 전송 된 패키지를 제거하지 않습니다.

Side Chat 대화, 개인 [독서 bookmarks](bookmarks.md) 및 메모는 패키지에서 제외됩니다. 수신자는 저장된 보고서 또는 수출하기 전에 대화에 필요한 정보를 입력합니다.

## 수신자의 버전 확인 {/* #package-compatibility */}

**v0.33.0**에 의해 수출된 포장은 `ro-crate-metadata.json`에 있는 **RO 크레이트 1.1** 메타데이터를 포함합니다. 그것은 최종 수출된 스냅 샷 및 선택한 immutable 파일, 파일 이름, 미디어 유형 및 그들의 관계를 포함. Re-export는 새로운 스냅 샷에 대한 그 참조를 재구성합니다.

**v0.33.0 또는 나중에 호환 리더**을 사용하여이 새로운 수출을 엽니 다. 그들은 필요한 `ro-crate` 기능을 선언합니다. 수입하기 전에 오래된 수신 앱을 업데이트하십시오. metadata를 renaming 또는 제거하면 호환성 수정이 없습니다. 이전 패키지는 이전없이 읽을 수 있습니다.

보충 파일이 있으면 받는 쪽에서 v1.4.4 또는 호환 버전을 사용하세요. [읽기 목록 예시](#package-files)의 패키지에는 `attachment`와 `ro-crate`가 모두 필요합니다.

리소스 폴더 공유 시 양쪽에서 v1.4.4를 권장합니다. 받는 쪽은 `attachment-resources-v1`을 지원해야 합니다. **Files**에는 일반 파일을 최대 1,000개 담을 수 있으며 크기와 리소스 수 제한은 별도입니다.

이 메타데이터는 `.science` 패키지 안에 여행합니다. 계산, 보조 자격 증명 또는 [artifact 버전의 재현성 검사](reproducibility.md)을 다시 실행하지 않습니다.

## 연구 패키지 수출 {/* #export-the-session */}

세션을 내보내거나 Team 사례를 올리기 전에 첨부 파일과 웹 조사 기록을 검토하세요. 검색어, 출처 링크, 제공자의 발췌문과 가져온 웹 본문도 포함될 수 있습니다. 비공개 자료가 있다면 공유를 보류하세요.

1. 종료 또는 세션에서 작업을 중지합니다. 메뉴를 열고 **Export → Export Session package**을 선택합니다.
2. 수출 범위와 어떤 omitted 내용 또는 크기 제한을 검토하십시오.
3. 수출을 확인하고 `.science` 파일을 임의 폴더에 저장하십시오.
4. 완료 될 때까지 진행 상황을 따라 **Show in folder** 파일을 찾습니다.

| 수출 옵션 | 선택 방법 |
| --- | --- |
| 필수 항목 내보내기 | 필수 기록과 문학 메타데이터 유지; omit 옵션 문학 PDF. |
| 전체 내보내기 | 사용할 수 있는 문학 PDF 및 미리보기에 표시된 추가 내용이 포함되어 있습니다. |
| 콘텐츠 사용자 지정 | 개별 문학 PDF, 옵션 파일 및 버전 선택; 필수 증거가 포함되어 있습니다. |

문학 메타데이터는 항상 포함되어 있습니다. 문학 PDF이 필요한 경우 **Essential export**은 사용할 수 없습니다. **Full export** 또는 **Customize contents**을 사용하며 필요한 파일을 유지합니다. 수출업자는 전체 텍스트를 검색하지 않습니다. 확인하기 전에 나열된 PDF 및 크기를 확인합니다; **Full export**은 모든 크기 또는 콘텐츠 제한을 제거하지 않습니다.

<p className="example-label"><strong>실습 예제</strong> 표본 QC 회의에 손</p>

Open-Science v0.31.1의 이 예는 [GSE60450 샘플 QC 테이블](../reference/example-data.md)를 합산하는 세션을 내보내고 동일한 Mac에서 다른 프로젝트로 가져올 수 있으며, **Codex subscription**를 사용하여 포크에서 계속됩니다. `gse60450-qc-summary.csv`을 포함하는 완료된 세션으로 시작; 입력 테이블은 혼자 연구 패키지가 아닙니다.

**Essential export**을 선택하면 내용과 예상 크기, **Export**을 확인하십시오. 이 세션의 미리보기 추정 **805.6 키B**. 저장 된 파일을 가져 오기 전에 **Package operation completed**에 대한 대기; 세션의 크기는 다를 것입니다.

![실제 QC 세션 수출 옵션 및 예상 크기](/img/open-science/v0311/package-export.webp)

### 보충 파일 추가 {/* #package-files */}

1. 내보내기 창에서 **Attachments → Files**를 열고 **Upload files** 또는 업로드 메뉴의 **Upload folder**를 선택하세요. **New category**와 **Move to category**로 입력과 결과를 구분하고 건너뛴 파일을 확인하세요.
2. **introduction.md**에 Markdown으로 읽을 순서를 적고 **@ 기호**로 파일을 연결한 후 **Preview**에서 확인하세요. 첨부 파일이 저장된 후 내보낼 위치를 선택하세요.
3. 가져온 후 프로젝트에서 **Science package attachments**로 필터링하세요. 파일을 읽기 전용으로 미리 보거나 대화로 복사할 수 있습니다. 포크하거나 다시 내보내도 파일이 유지됩니다.

<p className="example-label"><strong>실습 예시</strong> PRISMA 읽기 순서 공유</p>

[PubMed 문헌 두 건](library.md#pubmed-search)의 읽는 순서를 **reading-order.md**에 적고 **Reading notes**에 넣으세요. **introduction.md**를 포함해 두 파일이 표시됩니다.

<Screenshot src="/img/open-science/v143/package.webp" alt="내보낼 소개문과 Reading notes 파일" width={1440} height={1000} windowBounds={[220, 100, 1000, 295]} href="/docs/img/open-science/v143/package.webp" linkLabel="내보낼 소개문과 Reading notes 파일" />

<Screenshot src="/img/open-science/v143/readonly.webp" alt="가져온 첨부 파일과 introduction.md 미리보기" width={1440} height={1000} windowBounds={[267, 49, 1168, 295]} href="/docs/img/open-science/v143/readonly.webp" linkLabel="가져온 첨부 파일과 introduction.md 미리보기" />

### HTML 소개 페이지 추가 {/* #html-introduction */}

HTML은 v1.4.5 또는 호환 버전이 필요합니다. 로컬 HTML을 불러오고 **@ 기호**로 첨부 링크나 이미지를 삽입할 수 있습니다.

<p className="example-label"><strong>실습 예시</strong> PRISMA 읽기 목록 안내하기</p>

1. <ExampleDownload path="/examples/prisma/core-reading-list.md">core-reading-list.md</ExampleDownload> 파일을 다운로드합니다. 완료된 세션의 패키지 내보내기 창에서 **Attachments → Files → Upload files**로 추가합니다.
2. 소개 이름 옆에서 **html**을 선택합니다. 다음 코드를 붙여 넣고 새 줄에서 **@ 기호**를 입력한 뒤 **core-reading-list.md**를 선택합니다.

   ```html
   <h1>PRISMA handoff</h1>
   <p>Read the 2020 statement first. Compare its checklist with the 2009 version.</p>
   ```

   <Screenshot src="/img/open-science/v145/menu.webp" alt="HTML에서 @로 첨부 링크 삽입" width={1440} height={1000} windowBounds={[221, 100, 998, 338]} href="/docs/img/open-science/v145/menu.webp" linkLabel="HTML에서 @로 첨부 링크 삽입" />

3. **Preview**에서 링크를 확인합니다. 저장 후 **Choose save location…** 를 누릅니다. 선택한 형식만 내보냅니다. HTML은 UTF-8, 최대 8 MiB이며 샌드박스에서 엽니다. 구버전은 업데이트가 필요할 수 있습니다.
4. 가져온 세션에서 소개 링크를 누르면 중앙에 목록이 열리고 오른쪽 **Session package guide**에 강조됩니다. 열린 파일은 원래 창에서 활성화됩니다. 설치 전에 리소스 상태를 확인하세요.

   <Screenshot src="/img/open-science/v145/guide.webp" alt="가져온 소개와 패키지 안내서" width={1440} height={1000} windowBounds={[245, 8, 1189, 309]} href="/docs/img/open-science/v145/guide.webp" linkLabel="가져온 소개와 패키지 안내서" />

   <Screenshot src="/img/open-science/v145/reading.webp" alt="중앙에 열린 PRISMA 목록" width={1440} height={1000} windowBounds={[245, 8, 1189, 458]} href="/docs/img/open-science/v145/reading.webp" linkLabel="중앙에 열린 PRISMA 목록" />

끌어서 순서를 바꾸거나 4단계까지 분류합니다. **Flatten all files**으로 계층을 없앨 수 있습니다. 이동 후 링크를 확인하세요. **? 도움말**의 프롬프트에는 첨부 경로가 포함되므로 전송 전에 확인하세요.

**Fork**는 웹 검색, 출처, 발췌문과 가져온 본문을 유지합니다. 매 차례 에이전트에 첨부 이름이 전달됩니다.

### 스킬, 커넥터 또는 전문가 폴더 공유 {/* #resource-folders */}

<p className="example-label"><strong>실습 예시</strong> 읽기 체크리스트와 스킬 함께 공유</p>

<ExampleDownload path="/examples/research-workflows/reading-check.zip">reading-check.zip</ExampleDownload>을 **reading-check** 폴더에 풀고 **templates** 하위 폴더를 유지하세요.

1. 내보내기 창에서 **Attachments → Skills**를 열고 **Upload local file** 옆 화살표에서 **Upload folder**를 선택하세요. 전문가는 **Specialists**를 사용하세요.

   <Screenshot src="/img/open-science/v144/folder.webp" alt="Skills의 Upload folder 메뉴" width={1440} height={1000} windowBounds={[795, 210, 380, 155]} href="/docs/img/open-science/v144/folder.webp" linkLabel="Skills의 Upload folder 메뉴" />

2. **SKILL.md**와 **templates/checklist.md**가 있는 **reading-check** 폴더 전체를 선택하세요. **Folder packaged as reading-check.zip.** 이 보이면 선택한 채 내보내세요.

   <Screenshot src="/img/open-science/v144/attached.webp" alt="선택한 스킬이 reading-check.zip으로 압축된 상태" width={1440} height={1000} windowBounds={[795, 210, 380, 211]} href="/docs/img/open-science/v144/attached.webp" linkLabel="선택한 스킬이 reading-check.zip으로 압축된 상태" />

3. [대화를 가져온](#import-and-inspect-a-package) 뒤 **Session package guide → Skills → reading-check**를 여세요. **templates**를 펼쳐 **SKILL.md**와 대조하세요. ZIP을 열면 미리보기만 표시됩니다.

   <Screenshot src="/img/open-science/v144/archive.webp" alt="가져온 SKILL.md와 templates의 체크리스트" width={1440} height={1000} windowBounds={[258, 44, 1177, 252]} href="/docs/img/open-science/v144/archive.webp" linkLabel="가져온 SKILL.md와 templates의 체크리스트" />

데스크톱 미리보기의 **Import details**에서 내용을 비교하세요. **Not imported**이면 출처를 확인하고 **Import**를 누르세요. **Different version installed**이면 로컬 변경을 먼저 확인하세요. **This Skill has been imported**이면 다시 설치할 필요가 없습니다.

**Connectors**에서 루트에 JSON 템플릿 하나만 있는 폴더를 선택하세요. **Trust and import**로 설치하기 전에 서버 정의를 확인하세요. 자격 증명은 자리표시자로 바뀌므로 가져온 후 로컬에서 다시 입력하세요.

## 프로젝트로 가져 오기 {/* #import-and-inspect-a-package */}

**New conversation**에서 **Import previous research**를 선택하거나 `.science` 파일 하나를 끌어 놓거나 붙여넣으세요. 대상이 지정되지 않았다면 **Destination project**에서 기존 프로젝트 또는 **New project**를 선택하세요. 요약을 확인하고 **Import**를 누르세요. 진행 창을 닫아도 가져오기는 계속됩니다. 다시 열어 결과를 확인하세요.

![빈 대화 페이지에 이전 연구 가져 오기](/img/open-science/v0341/package-entry.webp)

1. 대상 프로젝트 메뉴를 열고 **Import Session package…** 을 선택하거나 그 프로젝트에 하나의 `.science` 파일을 드롭합니다. 관련 파일을 직접 방문하면 대상 프로젝트를 선택할 수 있습니다.
2. 패키지 미리보기, 목적지 및 포함 또는 omitted 내용을 검토 한 다음 수입을 확인합니다.
3. 완료 및 **Open imported Session**을 선택하십시오.
4. 대화 지점을 검사하고 handover에 필요한 파일을 엽니 다. 다음 작업과 관련된 입력 및 결과를 확인할 수 있습니다.

이 예제의 경우 대상 프로젝트 **Public Genomics Examples**을 선택하십시오. 수입 미리보기 목록 **1 지점, 3 메시지 및 13 파일**. 그것은 또한 계정 자격 증명, 권한 부여 및 공급자 오염 식별은 제외됩니다. **Import**을 선택하기 전에 해당 정보를 확인하십시오.

![대상 프로젝트로 가져 오기 전에 QC 패키지 미리보기](/img/open-science/v0311/package-import-preview.webp)

수입된 세션을 열고 요약 CSV. **Imported research history** 통지는 이 복사본이 읽기 전용이며 코드를 실행하거나 직접 대화를 계속할 수 없다는 것을 확인합니다.

![그 상속 요약과 Fork를 가진 수입된 QC 기록은 단추를 계속합니다](/img/open-science/v0311/package-import-readonly.webp)

## 기록 변경 없이 수입된 단계 토론 {/* #linked-discussions */}

제품 정보 **Ask about this research** 또는 재생 **Ask about this step** 수입된 부모와 관련된 토론을 시작합니다. 첨부된 증거를 검사하고 유효한 모형을 가진 당신의 질문을 보내십시오. 아이 토론은 부모의 정체성을 유지하면서 수입 된 기록은 읽기 전용을 유지합니다.

사이드바는 아래 세션을 수입 **Imported research** 그리고 관련 토론을 보여줍니다. 부모는 관계를 유지. 부모가 일반 대화로 자녀 토론을 나타낸다. 완전한 유지 소스 패키지에 대한 교체로 그들에 의존하지 마십시오.

새로운 분석을 위해, 눈에 띄는 것을 선택하십시오 **Fork to continue** 활동. **View replay**, **Ask about this research** · **파일 보기** 수신된 기록 검사를 위해 유효한 남아 있습니다. 연결된 토론은 포크가 아니며 노트북을 다시 실행하지 않습니다.

## 수신된 연구 기록 사용 {/* #use-the-received-research-record */}

1. **Fork to continue**을 수입 세션에서 선택하거나 세션 메뉴에서 **Fork**을 선택합니다. **Fork completed**을 기다리며 새로운 세션을 엽니다. 코드는 자동으로 실행되지 않습니다.
2. 상속 요약 검사, 사용 가능한 모델을 선택하고 Python 런타임을 확인합니다. 이 예제는 **Codex subscription / gpt-5.6-sol**을 사용했습니다. 수입된 자격 및 권한은 수신 임명에 허가를 제공하지 않습니다.
3. 다음 프롬프트를 보냅니다. Python 승인이 나타나면 요청된 계산을 검사하고 계속 진행할 수 있습니다.

```text
Use Python in Session Notebook with the standard library only.
Read the inherited gse60450-qc-summary.csv. Do not modify inherited files.
Compute total_raw_counts_sum divided by sample_count using decimal.Decimal
with precision 28. Save research-package-continuation.csv with metric,value
rows in this order: sample_count, total_raw_counts_sum,
mean_raw_counts_per_sample. Save research-package-continuation.md with the
input filename, calculation and result. Do not use the network or delegate.
Keep everything in English and return links to both new files.
```

4. 새 파일을 엽니다. **12** 샘플, **269027617**의 총 원시 카운트 및 **22418968.08333333333333333333**의 의미를 반환합니다. 의미는 공급된 QC 테이블을 요약합니다; 그것은 정상화한 표식 또는 차별 압축 결과 아닙니다.

![포크 완료 및 Codex을 사용하여 생성 된 새로운 계산 파일](/img/open-science/v0311/package-continued.webp)

<ExampleDownload path="/examples/v0311/gse60450-qc-summary.csv">자주 묻는 질문</ExampleDownload> · <ExampleDownload path="/examples/v0311/research-package-continuation.csv">새로운 계산</ExampleDownload> · <ExampleDownload path="/examples/v0311/research-package-continuation.md">계산 노트</ExampleDownload>

새 파일 두 개는 Fork에 저장되며, 원본 세션과 가져온 세션의 요약 파일은 변경되지 않습니다. 일반적인 사용 방법은 [기존 세션 Fork](sessions.md#fork-session)를 참고하세요. 가져온 사용량은 로컬 활동 합계에 포함되지 않습니다.

수신 확인 기록은 sender에 의해 공급된 검사를 설명합니다. 이 컴퓨터에서 검증을 다시 실행했다는 뜻은 아닙니다. 파일 버젼, 비교 기준 및 결과 읽기; [재현성](reproducibility.md)을 참조하여 확인 작업을 수행하는 방법.

## 전송 속도를 조정하고 배경 진도를 따르십시오 {/* #transfer-settings */}

수출의 앞에, **Customize contents → Transfer settings**를 선택하십시오. 수출 또는 수입 중, **전송 세부 정보** 확장. 자동 조정을 위해 **디스크 활동 제한**에 **Auto**를 놓거나 조정 한계를 선택하십시오. 더 낮은 한계는 디스크 활동을 감소시키고 더 긴 가지고 갑니다. 이 제한을 공유하고 쓰기; 그것은 인터넷 업로드 속도가 아닙니다.

**Run in background**을 선택하여 대화 상자가 숨겨져있는 작업을 계속하십시오. 현재 파일, 진행 상황 및 디스크 활동을 검사하기 위해 창의 배경 진도 항목에서 세부 정보를 엽니다. 수출된 파일을 검사하기 전에 완료를 기다리거나 수입 된 세션을 열어보십시오.

![연구-패키지 전송 설정에서 Disk activity limit](/img/open-science/v0333/package-transfer.webp)

## 수출 플래그가 민감한 콘텐츠 {/* #sensitive-export */}

민감한 콘텐츠 검사에서 내보내기 중지하면 **민감한 콘텐츠 증거**을 확장하고 파일들을 검사합니다. 소스에서 credentials 또는 개인 자료를 제거하고 공유하지 않을 때 새로운 수출을 시작합니다.

파열 재료가 의도적으로 허가 된 복부의 일부인 경우, 실패한 수출은 **위험을 이해했으며 내보내기를 계속합니다**, **위험을 감수하고 내보내기**에 의해 따랐습니다. 이것은 조각된 내용 **적색 없이**를 포함합니다; 그것은 개인 정보 보호 필터가 아닙니다. acknowledgment는 그 수출 시도에 속하고 실패 후에 다시 선정되어야 합니다. 공유하기 전에 결과 패키지를 검토하십시오. 문제 해결 증거 대신 [진단 정보 내보내기](troubleshooting.md#session-diagnostics)을 사용하십시오.

## 취소 또는 송금 {/* #cancel-or-retry-a-transfer */}

**Run in background**은 이동이 계속되는 동안 진행되는 창을 숨깁니다. 정지에 **Cancel**를 사용하십시오; 창을 숨기는 것은 가동을 취소하지 않습니다.

청소가 불완전한 경우에, 다시 시도하기 전에 **Retry cleanup**를 사용하십시오. 실패 후, **Try again**는 동일한 파일과 목적지를 나타냅니다. 다른 패키지를 별도로 선택하면 intent. 두 번째 수입을 시작하기 전에 기존의 작업을 확인한 다음 완료시 수입된 세션 및 파일을 검사합니다.

## 수신된 연구 기록 재생 {/* #replay-import */}

수입 완료 후, 기록 된 단계 또는 **Discuss**을 검사하기 위해 **View replay**을 선택하여 쓸 수있는 대화에서 묻습니다. 수입된 근원은 읽기 전용 남아 있습니다. 토론 참조는 원래 실행 시간을 재 작성하지 않습니다; **Fork to continue**을 사용하여 작업 복사본을 사용할 수 있습니다. [세션 재생](session-replay.md) 참조.

## 새로운 프로젝트로 가져 오기 {/* #new-project-import-recovery */}

이전 버전이 새로운 프로젝트 카탈로그로 패키지를 채택하는 동안 실패하면 v0.37.0 또는 나중에 업데이트하면 목적지가 이미 존재 여부를 검사하고 다른 수입을 시작하기 전에 import 대화 상자의 복구 작업을 사용합니다. 결과 세션 및 파일 확인. 수정은 수입된 세션을 writable하지 않습니다: **Fork**을 사용하여 분석을 계속합니다.

## 웹사이트에서 패키지 가져오기 {/* #browser-import */}

브라우저와 **같은 컴퓨터** 에 데스크톱 앱을 설치하세요. 웹사이트가 Open-Science 패키지 전송을 제공해야 합니다. 일반 다운로드 링크만으로는 이 기능을 사용할 수 없습니다.

1. 신뢰하는 패키지 페이지에서 Open-Science로 가져오기·열기를 선택하고 데스크톱 앱 실행을 허용하세요. 로컬 네트워크 접근을 요청하면 사용하려는 사이트에만 허용합니다.
2. 앱에 다음 표시가 나오는 동안 페이지를 열어 두세요: **Receiving package…** 및 **Validating package…**. 웹사이트의 수신 확인은 앱으로 전달되었다는 의미일 뿐입니다.
3. 앱에서 패키지를 검토하고 대상 프로젝트를 선택한 뒤 가져오기를 확정합니다. 완료될 때까지 기다렸다가 가져온 세션을 여세요.
4. 파일과 근거를 확인합니다. 연구 기록은 읽기 전용이며, 새 연구에는 **Fork to continue** 를 사용합니다. 제목을 편집해도 가져온 연구를 수정할 수 있게 되지는 않습니다.

전달을 사용할 수 없거나 차단되면 `.science` 파일을 다운로드해 기존 가져오기 기능을 사용하세요. 프로젝트 홈에 끌어 놓아도 됩니다. Composer에 일반 폴더를 끌어 놓는 것은 패키지 가져오기가 아닙니다. 일부 실패가 보고되면 재시도 전에 대상 프로젝트에 세션이 이미 생겼는지 확인하세요. 같은 전송을 반복하려고 새 프로젝트를 만들지 마세요.

웹사이트 개발자를 위한 [브라우저 가져오기 SDK 가이드](https://github.com/aipoch/open-science/blob/v1.0.2/packages/open-science/BROWSER_IMPORT.md) 는 HTTPS(개발용 루프백 주소 허용), 같은 컴퓨터의 데스크톱 앱, 비어 있지 않은 2 GiB 이하 패키지를 요구합니다. 로컬 수신은 사용자의 최종 가져오기 확인을 대신하지 않습니다.

## CLI 또는 로컬 Web에서 패키지 사용 {/* #local-package-transfer */}

v1.0.5부터 인증된 **local Web**에서 `.science` 패키지를 브라우저로 업로드하고 다운로드합니다. 원격 Web에는 이 기능이 추가되지 않습니다. [웹사이트에서 데스크톱으로 전달](#browser-import)하는 기능과는 별도입니다.

### 로컬 웹에서 가져오기, 다운로드 및 Fork {/* #web-package-transfer */}

1. 대상 로컬 작업 공간을 열고 원본 세션이 유휴 상태가 될 때까지 기다립니다. 메뉴에서 **Export → Export Session package**를 선택하고 포함할 내용을 정한 뒤 **Choose save location…** 을 눌러 패키지를 준비합니다.
2. 준비가 완료되면 파일명 옆 **Download**를 선택하고 브라우저에서 저장합니다. 백엔드 준비 완료만으로 다운로드가 저장되지는 않습니다. 공유 전 실제 `.science` 파일을 확인합니다.
3. 새 대화에서 **Import previous research**로 `.science` 파일을 선택합니다. 대상과 안내를 확인하세요. **Session imported**가 표시되면 프로젝트명을 확인하고 **Open imported Session**을 누르세요.
4. 로컬 웹에서 기록을 확인하고 **Fork to continue**를 누르세요. **Fork completed** 후 새 세션 번호와 모델을 확인하고 요청을 보내세요. 소유자는 같고 원본은 읽기 전용입니다. 로컬 [CLI](#cli-package-transfer)도 사용할 수 있습니다.

![준비된 연구 패키지와 브라우저 Download 버튼](/img/open-science/v105/package-download.webp)

실패하면 표시 결과와 대상을 확인한 뒤 다시 시도합니다. 파일 수신 또는 업로드 성공을 가져오기 완료로 해석하지 마세요.

<p className="example-label"><strong>실습 예시</strong> 사본에서 입력값 확인</p>

[수정 사례](composer.md#send-now)에서 원래 질문의 마지막 값은 12지만 답변은 30을 사용합니다. 사본에서 2, 4, 6, 8, 12와 2, 4, 6, 8, 30을 표로 비교해 평균 10의 근거를 확인하세요.

<Screenshot src="/img/open-science/v142/imported.webp" alt="가져온 기록 아래의 Fork to continue" width={1440} height={1000} windowBounds={[270, 876, 579, 114]} href="/docs/img/open-science/v142/imported.webp" linkLabel="가져온 기록 아래의 Fork to continue" />

<Screenshot src="/img/open-science/v142/fork-checked.webp" alt="사본의 평균 6.4와 10 비교" width={1440} height={1000} windowBounds={[406, 131, 862, 291]} href="/docs/img/open-science/v142/fork-checked.webp" linkLabel="사본의 평균 6.4와 10 비교" />

### CLI 사용 {/* #cli-package-transfer */}

대상 로컬 프로필을 시작하고 도구 호출에는 파일의 절대 경로를 사용합니다. 원격 브라우저에 파일 시스템 가져오기 권한이 생기는 것은 아닙니다.

1. **check_session_import**에 `sourcePath`와 필요한 경우 `expectedProfile`을 전달합니다. `automaticImportReady`와 반환된 프로필을 확인합니다. 이 검사는 기능, 서비스 준비 상태와 파일 접근을 확인하며, **패키지 내부 내용은 검증하지 않습니다**.
2. 가져오기와 대상 프로젝트를 승인한 뒤 **import_session** 또는 아래 명령을 실행합니다. 자동 호출에는 사전 검사 결과와 일치하는 `automatic.profile`이 필요합니다. 실제 반환된 프로젝트와 세션 ID를 사용합니다.
3. **get_session**, **list_artifacts** 또는 앱에서 가져온 읽기 전용 기록의 파일, 누락 사항과 주장을 확인합니다.
4. 계속 진행하기로 승인한 뒤 Fork를 만듭니다. 새로 쓰기 가능한 세션 ID는 `session` 안에 있습니다. 최상위 원본 ID와 `forkOrigin`은 이전 기록을 가리킬 수 있습니다.

```bash
open-science session import /absolute/path/received.science --new-project "Restored session" --non-interactive --json
open-science session fork IMPORTED_SESSION_ID --project PROJECT_ID --json
```

시간 초과로 결과가 불명확하면 원래 `operationId`나 상관 정보를 사용하여 **get_package_operation**을 조회하고 대상을 확인한 뒤 재시도합니다. 응답을 받지 못했다고 저장되지 않은 것은 아닙니다.

패키지 내용은 설치, 로그인, 코드 실행, Fork, 내보내기 또는 업로드를 승인하지 않습니다. 제공자, 모델, API 키와 OAuth 로그인은 수신 프로필로 복사되지 않습니다. 새 작업에는 자신의 모델 연결을 설정합니다.

유휴 세션을 명시적인 `.science` 경로로 내보냅니다:

```bash
open-science session export SESSION_ID --project PROJECT_ID --output ./session.science --json
```

기본 제한은 한 시간이며 **--timeout-ms**로 늘릴 수 있습니다. 반환 경로와 저장된 파일을 확인하세요.

도구 인수는 [v1.4.5 CLI 계약](https://github.com/aipoch/open-science/blob/v1.4.5/packages/open-science/CLI.md)을 참고하세요.

## 공유 마켓에서 연구 사례 찾기 {/* #use-case-gallery */}

1. 기타 **회사연혁** 홈 또는 대화 작업 공간에서 다음 연구 사례 라이브러리를 엽니다. 홈 또한 제공 **Use Case Gallery → Browse all examples**· 브라우저의 이전 버전 **공유 시장**.
2. 범주를 선택하고 검색어를 입력하세요. 결과가 너무 적으면 검색어를 지우거나 모든 범주로 돌아가세요.
3. 사례를 열어 설명과 패키지 동작을 확인하세요. 다운로드하거나 가져오기 전에 주제, 입력 자료 및 예상 출력을 검토하세요.
4. 케이스 세부 사항에서 제공되는 패키지 동작을 사용합니다. 준비, 다운로드 및 검증 진행; 사용 **Cancel** 로 불필요한 전송을 중지하세요. 다운로드가 끝났다고 프로젝트에 가져온 것은 아닙니다.
5. 수입 목적지를 검토하고 확인. 결과 연구 기록을 열고, 파일을 검사하고 사용 **Fork to continue** 데스크탑 앱에서 자신의 분석을 실행할 때.

![Keyword search and category filters in the research-case marketplace](/img/open-science/v107/marketplace-search.webp)

**Back to Project** 또는 **Back to Home** 로 작업 화면에 돌아갑니다. 마켓에 다시 들어가면 필터와 스크롤 위치가 유지됩니다. 연구 사례는 다음과 용도가 다릅니다: [기술 시장](../skills/marketplace.md): 아 `.science` 패키지는 연구 세션 기록을 담고, Skill은 재사용할 수 있는 지침을 제공합니다.

패키지가 목적지를 기다리고 있다면, **Continue** 로 가져오기 창을 다시 여세요. 새 전송을 시작하기 전에 기존 전송을 확인하세요. 다운로드 검증은 전송의 무결성을 확인하며 사례의 과학적 결론을 검증하거나 모델 자격 증명을 제공하지 않습니다.

## 반복된 계산을 가진 긴 역사 수출 {/* #compact-evidence */}

노트북 및 Compute는 검증 된 제스처를 유지하면서 연구 패키지에 동일한 증거 콘텐츠를 재사용하고 참조를 실행합니다. 긴 세션이 같은 파일을 여러 번 사용 할 때 반복 된 바이트를 감소시킵니다. 첫 번째 수출은 이전 레코드에서 증거를 준비 할 수도 있습니다.

일반 세션 패키지 흐름을 통해 수출하고 완료를 기다립니다. 별도의 프로젝트로 결과를 가져 와서 유지 된 실행 및 파일을 검사합니다. 더 작은 아카이브는 모든 필요한 파일이 존재한다는 것을 증명하지 않으며 성공적인 수입은 computational rerun이 아닙니다. 제품 정보 [reproducibility 검사](reproducibility.md) 다시 실행을 테스트 할 때.


## 자주 묻는 질문 {/* #import-recovery */}

수입이 취소되면 완료된대로 취급하지 마십시오. 타임 아웃이 확정되지 않은 경우, 다른 수입을 시작하기 전에 대상 프로젝트 및 수입 세션을 찾습니다. 어떤 결과 세션을 열고 파일을 검사합니다. 누락되거나 잘못된 패키지를 위해, intact `.science` 파일을 선택하고 도움을 요청할 때 표시된 오류 또는 상관 관계 식별자를 유지합니다. 이전 시도가 이미 세션을 생성했는지 검사하지 않고 동일한 패키지를 반복하지 마십시오.

## 팀 사례 공유 및 가져오기 {/* #organization-cases */}

[Team 로그인](providers.md#lab-account). 소속 조직을 확인하세요. 홈 페이지의 **사용 사례**에서 **Team**을 선택하십시오. 케이스 이름 또는 8문자 공유 코드로 검색합니다. 케이스를 열고, 저자, 패키지 요약, 포함 된 파일 및 배출을 검사, 다음 **가져오기**을 선택하고 대상 프로젝트를 검토합니다. 주어진 기록을 열기 전에 끝내기 위하여 수입품을 기다리십시오; 새로운 분석에 **Fork to continue**을 사용합니다.

자신의 세션을 공유하려면 연구 패키지 내보내기 대화 상자를 열고 선택한 내용을 검토하십시오. **Export and upload**을 선택하면 **Case name** 및 **Description**를 입력하고 **Confirm and upload**를 입력합니다. 선택된 패키지를 직접 구성한 Team 서버에 전달합니다. **Share code**을 복사하기 전에 **Session package uploaded**에 대한 대기. 확인하기 전에 자료를 위한 포장을 검사하십시오; 혼자서 가입은 세션을 업로드하지 않습니다.

## 홈 페이지 케이스 다운로드 복구 {/* #case-download-recovery */}

**Use Cases → Import**을 재출발하기 전에 특정 실패를 읽으십시오. 누락된 표시 또는 사용 가능한 패키지는 유효한 소스 패키지를 필요로 합니다. 반복된 다운로드는 하나 만들지 않습니다. timeout, 네트워크 또는 서버 오류를 위해 연결 및 재시동을 확인하십시오. 검증 실패는 신선한 공식 패키지를 요구합니다. 디스크 전체 또는 저장 오류에 대한, 표시된 목적지에 무료 공간 및 액세스를 확인합니다.

중단된 수입품 후에, 다시 수입하기 전에 프로젝트 명부를 검사하십시오. 수신된 세션과 그 파일을 완료 후 엽니다. 수출 실패를 위해, Notebook를 위해 기다리거나 다른 지명한 일은 결산하기 위하여, 그 후에 수출을 재기합니다; 일부 파일은 완료된 연구 패키지가 아닙니다.

v1.3.5부터 연구 패키지 작업의 임시 파일은 설정된 데이터 루트 아래에 생성됩니다. 대용량 패키지를 전송하기 전에 해당 볼륨과 내보내기 대상의 여유 공간을 모두 확인하세요. 시스템 드라이브 공간만으로는 부족할 수 있습니다.

다른 사례를 가져오는 동안 버튼에 **Importing another case**가 표시되고 먼저 시작한 가져오기의 진행 상태가 유지됩니다. 원래 작업의 결과를 확인한 뒤 다음 가져오기를 시작하세요.
