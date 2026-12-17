---
title: "문학 도서관 및 인용"
last_update:
  date: '2026-12-17'
---

import Screenshot from '@site/src/components/Screenshot';
import ExampleDownload from '@site/src/components/ExampleDownload';

import ToolOperationGroup from '@site/src/components/ToolOperationGroup';

# 문학 도서관 및 인용 {/* #literature-library-and-citations */}

직접 찾으려면 전체 라이브러리에서 **Add → Search databases and import**를 열고 [PubMed 예시](#pubmed-search)를 따라 저장하세요. Agent에게 추천을 받으려면 [저널 클럽 워크플로](../workflows/journal-club.md)처럼 대화에 주제와 조건을 적고 **Library → Inbox**에서 검토하세요. **Search references**는 기존 문헌만 필터링합니다.

이 도서관은 공동 지역 전기입니다. 프로젝트 및 컬렉션은 기록에 대한 링크; 다른 컬렉션에 동일한 종이를 추가하면 다른 복사본이 필요하지 않습니다. 이 가이드는 [Core-reading 워크플로우](../workflows/core-reading-list.md)에서 3개의 진짜 PRISMA 종이를 사용합니다. 그 워크플로는 연구 목표와 합격 체크리스트를 소유합니다. 이 페이지는 도서관의 통제와 기록 수명주기를 설명합니다.

첨부된 PDF에서 그림 또는 테이블을 재사용하려면 [PDF 추출](previews.md#pdf-extraction)을 따르십시오. Metadata 수입품과 자동적인 가득 차있 원본 retrieval는 스스로 숫자 또는 테이블을 추출하지 않습니다.

## 정확한 보기를 선택하십시오. {/* #choose-the-correct-view */}

홈에서 **Library** 열기는 전체 전기를 입력합니다. 프로젝트 작업 공간에서 sidebar의 **Library**은 오른쪽에 컴팩트한 미리보기를 엽니다.

1. **받은 편지함**, **현재 프로젝트**, **All references** 또는 오픈 **컬렉션**를 선택하고 기존 레코드를 찾을 **Search references**를 사용하십시오.
2. **초록**을 선택하여 요약 및 **Show more**을 읽을 수 있습니다. **PDF 없음**는 기록이 PDF이 없다는 것을 의미합니다; 요약은 전체 텍스트가 아닙니다.
3. 스마트 컬렉션, 수입 및 기록 관리를 위해 **문헌에서 열기** 또는 **문헌에서 보기**을 기록합니다.

![문학 연구 대화 외에도 현재 프로젝트 요약을 읽으십시오.](/img/open-science/v0333/library-preview.webp)

전체 라이브러리에서 **프로젝트로 돌아가기 / Back to Home**은 이전 컨텍스트로 돌아갑니다. 그것의 **Settings**는 인용 작풍을 엽니다.

| 보기 | 제품정보 | 이용하기 |
| --- | --- | --- |
| 받은 편지함 | 당신의 검토를 기다리고 Agent-discovered 후보 | 합격하기 전에 identities and source를 확인하십시오. |
| 모든 문헌 | 자주 묻는 질문 | 검색, 편집 및 정리 당신의 생물학 |
| 중복 문헌 | suspected 식별자/metadata 일치 그룹 | merging의 앞에 비교 |
| 휴지통 | 제거된 참고 기록 | 저장소 또는 deliberately 영구적으로 삭제 |
| 프로젝트 | 해당 프로젝트와 연계된 참조 | 연구 문제와 관련된 생물학적 유지 |
| 컬렉션 | 배열된 컬렉션을 포함한 주제 그룹 | 프로젝트 전반에 걸쳐 읽기 설정 사용 |

![실제 PRISMA 컬렉션에서 3 개의 허용 용지](/img/open-science/guides-walkthrough/51-library-collection.webp)

### 대화 초안에 대한 참조 추가 {/* #add-reference-to-chat */}

workspace **Library** 미리보기에서, 현재의 Composer에 대한 참조를 넣어 레코드의 **Add to chat**을 선택합니다. **또 다른 대화** 을 사용하여 제목이나 숫자로 다른 대화를 검색하거나 새로운 대화를 시작합니다. 대상 프로젝트와 대화를 확인하고, 질문을 추가하고, 그 후 직접 보내주세요. **채팅에 추가 메시지가 자동으로 전송되지 않습니다.**

몇몇 종이를 위해, 첫번째는 **Batch actions**를 가능하게 하고, 기록을 선정하고, 선정한 조사를 확인하고 배치 **Add to chat** 활동을 이용합니다. **Clear selection**는 그 선택을 명확합니다; **Done** 출구 배치 형태. 이 옵트 인 모드는 컴팩트 한 작업 공간 미리보기에 속합니다. 전체 라이브러리는 자체 테이블 선택 컨트롤을 유지합니다.

![대화 초안에 추가 된 기존 용지 참조, 질문 및 수동 전송 준비](/img/open-science/v0340/library-add-to-draft.webp)

**견적 요청**는 메타데이터와 첨부 파일을 엽니다. **문헌에서 보기**은 전체 라이브러리 레코드를 엽니다. 참고 추가는 전체 텍스트를 다운로드하지 않습니다. 기록 표시된 **PDF 없음**는 여전히 유효한 메타데이터, 추상 및 다른 기존 콘텐츠만 가지고 있습니다.

### 대화 외에도 {/* #workspace-inbox */}

1. workspace **Library → Inbox**을 열고, 에이전트의 저장 설정 카드에서 **받은 편지함 열기**을 선택합니다. 대화는 검토 큐 옆에 열려 있습니다.
2. **All projects** 및 **Pending 검토** 확인: 이 큐는 프로젝트 전반에 걸쳐 후보를 공개합니다. **Search references**을 사용하여 기존 후보자에게 축소하고 각 제목, DOI, 소스 및 제안 대상을 검사합니다.
3. **Accept**을 검사한 후보자 또는 **Dismiss**을 선택하여 큐에서 제거하십시오. **Undo**는 검토를 종료 할 수 있도록 해체 된 후보를 복원; 그것은 합격을하지 않습니다.
4. 몇몇 후보자를 위해, **Batch actions**에, 명시적으로 현재 페이지에 줄을 선정하고, **선택됨**를 확인하고, **Accept**를 선택합니다. 선택은 현재 페이지에 한정됩니다; 쿼리 또는 페이지를 변경하면 삭제됩니다. 다른 세트를 선택하기 전에 **Clear selection** 또는 **Done**을 사용하십시오.
5. **현재 프로젝트** 또는 **All references**에서 허용된 레코드를 확인하십시오. 수락은 bibliographic 기록을 저장합니다; PDF를 읽지 못합니다. 전체 관리보기 또는 이전 오류 레코드가 필요하면 **문헌에서 열기**을 선택하십시오.

<p className="example-label"><strong>실습 예제</strong> 2 PRISMA 후보자 검토</p>

아래 대화는 Codex을 사용하여 PRISMA 2020 및 2009 문헌을 확인하고 메타데이터를 Inbox로 저장합니다. 자신의 DOIs를 검사 한 후, 하나의 후보를 해소 한 다음 **Undo**을 사용하여 복원하십시오. queue는 두 후보자에서 하나로 돌아갑니다.

![두 명의 후보자는 수락 및 장애 조치와 대화 외에도](/img/open-science/v0341/inbox-review.webp)

활성화 **Batch actions**, 두 레코드를 선택, **선택: 2**을 확인, 다음 **Accept**를 선택합니다.

![2 명시적으로 선택된 후보자: 2](/img/open-science/v0341/inbox-batch.webp)

Inbox는 **Inbox is clear**을 보여줍니다. **현재 프로젝트**로 전환하여 **2 참조**을 볼 수 있으며 여전히 **PDF 없음**를 표시했습니다. PRISMA 2020 문의 실제 출판 연도는 **2021**입니다.

![프로젝트의 허용된 기록 모두, 첨부된 PDF 없음](/img/open-science/v0341/inbox-accepted.webp)

### 표시 학술 자료 {/* #journal-attributes */}

**Library → Journals**는 원본과 년을 가진 저널 datasets를 수입하고 참조 세부 사항 및 테이블에 일치하는 속성을 표시합니다. 완전한 단계, 샘플 CSV 및 스크린 샷을위한 [Journal datasets 및 참고 속성](journal-datasets.md)을 따르십시오.

## 팀과 문헌 공유하기 {/* #team-literature */}

1. 데스크톱에서 [팀에 로그인](providers.md#lab-account)하고 라이브러리의 **Team → All team literature**에서 문헌을 만들거나 편집해 하위 컬렉션에 정리합니다.
2. 개인 문헌을 선택하고 **Share to team library**를 누릅니다. 식별자가 일치하면 **Fill missing fields**로 빈칸을 채우거나 다른 논문이면 **Keep separate**을 선택합니다. **Overwrite with my changes** 전에 충돌을 확인하세요.

팀원 모두가 공유 자료를 다운로드할 수 있습니다. 서지 정보, 정리한 출처 링크와 선택한 PDF, 보충 자료, AI 개요가 팀 서버로 전송됩니다. 원본 PDF의 주석을 먼저 확인하세요. 읽기 상태, 평점, 개인 메모와 Open-Science 주석은 로컬에 남습니다.

**Save to personal library**로 저장하거나 **Link to project**로 프로젝트에 연결합니다. 보완한 서지는 **Sync local bibliographic details**로 동기화합니다. **Team trash**에서 복구할 수 있습니다. 영구 삭제는 팀 전체에 적용됩니다.

[팀 저널 데이터 세트와 인용 스타일](journal-datasets.md#team-styles)

## 기록 추가 또는 가져 오기 {/* #add-or-import-a-record */}

**Add**을 선택하고 소스를 선택합니다. 1 PDF 선택은 메타데이터 편집기를 엽니다. 여러 오픈 **Import PDFs**을 선택합니다.

| 이름 &#42; | 입력 | 자주 묻는 질문 |
| --- | --- | --- |
| 참고 사항 추가 | Bibliographic 필드 또는 DOI 또는 PMID와 같은 식별자 | ID1.2.0에서 식별자가 공급될 때 제목이 생길 수 있습니다. 생성 된 제목을 검토하고 인용하기 전에 메타 데이터를 완료 |
| PDF 가져오기 | 1개 또는 몇몇 지역 PDF | 각 종이에 대한 추출 된 메타 데이터; Multi-file 선택은 아래에 배치 교류를 이용합니다 |
| 문헌 가져오기 | BibTeX, RIS 또는 NBIB | 유효/무효한 항목, 목적지 및 식별자 일치 |
| Import from Zotero | 로컬 Zotero 10 이상 라이브러리 또는 컬렉션 | 일치 항목, 컬렉션 범위와 로컬 PDF 확인. [Zotero 가져오기](#zotero-import) |
| Search databases and import | 키워드 또는 PubMed 검색식 | [PubMed 검색](#pubmed-search) |

### PubMed에서 문헌 검색 및 가져오기 {/* #pubmed-search */}

<p className="example-label"><strong>실습 예시</strong> PRISMA 읽기 목록 만들기</p>

1. **Library**에서 **Collections** 옆의 **New collection**으로 **PRISMA reading list**를 만드세요. **All references → Add → Search databases and import**를 여세요. 논문 파일 없이 키워드로 시작할 수 있습니다.

   <Screenshot src="/img/open-science/v143/menu.webp" alt="Add 메뉴의 데이터베이스 검색" width={1440} height={1000} windowBounds={[787, 46, 312, 360]} href="/docs/img/open-science/v143/menu.webp" linkLabel="Add 메뉴의 데이터베이스 검색" />

2. **PubMed**를 선택하고 아래 검색식을 입력한 뒤 **Search**를 누르세요. **Abstract**를 펼쳐 [Page 등(2021)](https://pubmed.ncbi.nlm.nih.gov/33782057/)의 성명과 [Akl 등(2024)](https://pubmed.ncbi.nlm.nih.gov/39562017/)의 지속 갱신형 문헌고찰용 확장을 구분하세요. 결과가 바뀔 수 있으므로 저널과 연도를 확인하세요.

   `PRISMA 2020 statement[Title] AND BMJ[Journal]`

3. 두 건을 선택하세요. 페이지를 이동해도 선택은 유지됩니다. **Import to**에서 **PRISMA reading list**를 선택하고 **Import 2 references**를 누르세요. 둘 다 **Already in this collection**으로 표시되면 창을 닫고 컬렉션을 여세요.

<Screenshot src="/img/open-science/v143/abstract.webp" alt="선택한 BMJ 논문 두 편과 PRISMA 컬렉션" width={1440} height={1000} windowBounds={[350, 50, 740, 900]} href="/docs/img/open-science/v143/abstract.webp" linkLabel="선택한 BMJ 논문 두 편과 PRISMA 컬렉션" />

두 항목 모두 **Attachment**가 비어 있습니다. 전문은 **Find full-text PDF**로 따로 찾으세요. 이미 등록된 논문은 **Add to this collection**으로 추가하고 **In Trash**이면 먼저 복원하세요. 식별자 충돌은 가져오기 전에 확인하세요.

<Screenshot src="/img/open-science/v143/collection.webp" alt="저장된 문헌 두 건과 비어 있는 Attachment 열" width={1440} height={1000} windowBounds={[248, 18, 1183, 342]} href="/docs/img/open-science/v143/collection.webp" linkLabel="저장된 문헌 두 건과 비어 있는 Attachment 열" />

<ToolOperationGroup>
<summary>폴더의 선택된 PDF 가져 오기</summary>

### 폴더의 선택된 PDF 가져 오기 {/* #import-a-folders-selected-pdfs */}

1. 읽는 세트를 위한 PDF를 선택하십시오. metadata 추출에 대 한 대기; 검출된 DOI는 bibliographic 분야를 완료하기 위하여 사용될 수 있습니다. 종이에 대한 결과를 확인합니다.
2. **Import to** 외에 표시된 목적지를 확인; 가져 오기를 시작하는 라이브러리보기에서 온다. **When identifiers match**에서 아래 표에서 정책을 선택합니다.
3. 이 배치를 선택하는 각 checkbox 또는 **Select all**를 사용하십시오. **Show more**은 추가 목록 파일들을 나타냅니다.
4. **Import selected**을 선택합니다. 전체적인 진행 상황을 읽고 각 파일의 상태; 실패한 파일은 완료된 수입이 아닙니다.
5. 정지하려면 **Stop**을 선택하고 **Stopping…**을 기다립니다. Already에 의하여 투입되는 참고는 남아 있습니다; in-flight 가동은 끝낼지도 모릅니다.
6. 중지 후, 나머지 준비 파일을 선택하고 **Import selected**을 사용하십시오. 대화 상자가 실패한 후 **Retry unfinished**을 제공한다면, 불완전한 선택을 위해 사용하십시오. 신선한 수입을 시작하기 전에 유지 된 참조를 검사, 특히 PDF 업로드가 중단 된 경우.
7. **Done** 또는 **Close**을 사용하여 대화 상자가 제공되면 목적지를 열고 레코드와 PDF를 확인합니다. **Cancel** 가져 오기 전에 준비를 포기합니다.

| Identifier-match 정책 | 결과 |
| --- | --- |
| 기존 문헌 재사용 | 다른 생물학적 항목 만들기 대신 일치하는 기록을 재사용 |
| 별도 문헌으로 유지 | 나중에 비교 및 중복 검토에 대한 명백한 기록 유지 |
| 빈 필드 채우기 | 기존/conflicting 값을 유지하면서 누락된 필드를 채우십시오. |

배치는 **Pending**, **Reading…**, **Ready**, **Importing…**, **Completed**, **Failed** 또는 **Skipped**를 보여줄 수 있습니다. 선택, 메타데이터 읽기 및 수입 완료는 별도의 상태입니다. 앱이 **PDF upload cancelled. The reference was kept.**을 보고 있다면, 레코드의 첨부 파일을 유지 확인; 업로드 취소는 bibliography 입력을 제거하지 않았다.

![2개의 진짜 PRISMA PDFs는 수입품을 준비했습니다](/img/open-science/v0.27.0/02-pdf-batch-ready.webp)

**Reuse existing reference**과 함께, 제목이나 DOI를 추출한 PDF은 별도의 기록을 만들 수 없습니다. 수입 후, 각 종이를 열고 제목과 DOI을 확인합니다. [merging 중복](#resolve-duplicates-and-recover-references)의 앞에 정확한 mismatches. **Completed**은 수입을 확인하며 정확한 식별이 아닙니다.

![완료된 배치 및 per-file 결과](/img/open-science/v0.27.0/03-pdf-batch-completed.webp)


</ToolOperationGroup>

<ToolOperationGroup>
<summary>완료 작업을 잃지 않고 배치를 중지</summary>

### 완료 작업을 잃지 않고 배치를 중지 {/* #stop-a-batch-without-losing-completed-work */}

**Stop** 요청은 현재 항목을 완료 할 수 있습니다. 각 행 검사: **Completed** 항목은 유지되고 다시 선택될 수 없습니다; 나머지 **Ready** 행을 선택하고 **Import selected**을 사용하십시오. 실패가 **Retry unfinished**을 노출하면 재발행하기 전에보고 된 원인을 수정하고 완료 된 레코드가 복제되지 않았습니다.

![Stopped PDF 가져오기 완료된 줄을 유지](/img/open-science/local-todo-batch/09-pdf-import-stopped.webp)

**The reference was kept. Retry to finish adding its PDF.** 메시지는 서지 정보는 저장됐지만 PDF 첨부가 완료되지 않았다는 뜻입니다. 원래 위치에서 PDF가 열리는지 확인하고 **Retry unfinished**를 누릅니다. 재시도 후 대상 컬렉션에서 PDF를 열어 내용을 확인합니다. 결과가 불분명하면 다시 가져오기 전에 라이브러리를 확인하세요.


</ToolOperationGroup>

<ToolOperationGroup>
<summary>다른 참조 관리자에서 bibliography 가져 오기</summary>

### 다른 참조 관리자에서 bibliography 가져 오기 {/* #bring-a-bibliography-from-another-reference-manager */}

<p className="example-label"><strong>실습 예제</strong> PRISMA 레코드를 세 개의 일치하는 정책 가져 오기</p>

목적지 수집을 먼저 열고 **Import references** 및 `.bib`, `.ris` 또는 `.nbib` 파일을 선택하십시오. 미리보기는 검출 된 형식, 목적지, 새로운 / existing / skipped 카운트 및 일치하는 레코드를보고합니다. **View details**을 확장하여 수입하기 전에 제목 및 저자를 검사합니다. Bibliographic 수입품은 PDFs를 다운로드하지 않습니다.

| 제품 정보 | PRISMA 구문을 확인한 결과 |
| --- | --- |
| 별도 문헌으로 유지 | BibTeX는 1개의 기록을 창조했습니다; 중복 다음 하나의 매칭-DOI 그룹 포함 |
| 기존 문헌 재사용 | RIS는 0개의 레코드를 재사용하고, 생성하고, 건너뛰거나 실패했습니다 |
| 빈 필드 채우기 | 더 많은 정보 [PubMed NBIB 기록](https://pubmed.ncbi.nlm.nih.gov/19621072/) 추가 PMID `19621072` 그리고 PMCID `PMC2707599`; 기존 타이틀과 5개의 제작자가 남아있었습니다. |

**Import selected**을 클릭하고, **Import complete**을 기다리고, Created/Reused/Skipped/Failed를 검사하고, **Done**를 선택하십시오. 레코드를 엽니다: 혼자 가져 오기 카운트는 올바른 metadata를 설정하지 않습니다. 채우기 빈 필드는 식별자 및 전체 저널 제목을 대체하지 않고 약어 저널 이름을 추가 할 수 있습니다.

![BibTeX는 명시된 중복 정책을 가져 오기](/img/open-science/local-todo-batch/02-bibtex-import.webp)

![NBIB 수입은 누비질 필드를 채웁니다.](/img/open-science/local-todo-batch/05-nbib-fill-fields.webp)


</ToolOperationGroup>

## 식별자 또는 링크에서 참조 추가 {/* #doi-link-import */}

**View examples**에서 DOI 링크, DOI, arXiv ID, PMID, PMCID 형식을 확인하세요. 행별 상태를 확인하고 **Retry**로 해당 행만 다시 조회하세요. 가져오기 전에 충돌하거나 유효하지 않은 항목을 필터링하세요. 문제가 생긴 출처를 확인하세요. Crossref에서 찾지 못하면 DOI를 확인하고 시간 초과나 요청 제한이면 잠시 뒤 해당 행만 재시도하세요.


1. **Library → All references → Add → Add from identifiers or links**
2. 행당 하나의 식별자 또는 링크 입력. 지원된 입력에는 DOI, doi.org 링크, arXiv ID 또는 요약/PDF 링크, PMID, PMCID 및 공식 PubMed/PMC 기사 링크가 포함되어 있습니다. 같은 명시된 접두사 사용 `PMID: 19621072` PubMed ID를 위해. 정규 출판사 URL은 이 항목에 의해 허용되지 않습니다.
3. 제품정보 **Find references**· 각 배치는 까지 허용합니다 **100 non-empty lines**입니다. 중복을 제거하기 전의 줄 수를 기준으로 합니다. 긴 목록은 여러 번에 나누어 가져오세요. 검색 시 식별자를 정규화하고 동일 문헌을 가리키는 입력을 합칩니다.
4. 몇몇 입력으로, 결과를 검열하고 선정하십시오 **Review references**· 해결 실패한 조회 또는 떠나; 그들은 저장되지 않았습니다. 내 계정 **Import references**, 선택된 기록 및 검사 **When identifiers match**, 다음 선택 **Import selected**.
5. 단일 입력을 위해, 사용 **Review reference details**, 체크 또는 메타 데이터를 편집, 중복 정책을 선택하고 선택 **Save** 대신.
6. ...에서 **Import complete** 그리고 그것의 창조한/Reused/Skipped/Failed 조사는, 그 후에 저장된 참고를 다시 엽니다. **Reuse existing reference** 기존 메타데이터를 유지; 레코드를 비교한 후 다른 제안 된 정책을 사용하십시오. PDF를 별도로 검색 **Find full-text PDF** 또는 **파일 추가**.

<p className="example-label"><strong>작업 예</strong> 중복 레코드없이 두 PRISMA 문 가져 오기</p>

이 세 줄을 붙여:

```text
10.1136/bmj.n71
https://doi.org/10.1136/bmj.n71
PMID: 19621072
```

<Screenshot src="/img/open-science/v108/batch-input.webp" alt="DOI 및 PubMed 입력을 일괄 가져오기 대화 상자에서 혼합" width={1280} height={720} windowBounds={[320, 206, 640, 310]} href="/docs/img/open-science/v108/batch-input.webp" linkLabel="DOI 및 PubMed 입력을 일괄 가져오기 대화 상자에서 혼합" />

DOI 및 DOI 링크는 동일한 종이를 식별하므로, 검색은 두 개의 참조를 반환합니다. BMJ의 PRISMA 2020 성명 및 PLoS 의학의 PRISMA 2009 성명. 리뷰에서 제목과 식별자를 확인합니다.

<Screenshot src="/img/open-science/v108/batch-review.webp" alt="두 개의 해결 PRISMA 참조를 검토하고 기존 기록을 처리하는 방법을 선택" width={1280} height={720} windowBounds={[270, 16, 740, 688]} href="/docs/img/open-science/v108/batch-review.webp" linkLabel="두 개의 해결 PRISMA 참조를 검토하고 기존 기록을 처리하는 방법을 선택" />

이 예제 모두는 이미 존재했습니다. 채용 정보 **Reuse existing reference** 끝으로 **0 Created, 2 Reused, 0 Skipped, 0 Failed**, 추가 사본없이 라이브러리를 떠나. 새로운 라이브러리는 선택한 레코드를 만듭니다.

<Screenshot src="/img/open-science/v108/batch-complete.webp" alt="완료된 수입은 2개의 기존의 참고를 재사용합니다" width={1280} height={720} windowBounds={[270, 124, 740, 474]} href="/docs/img/open-science/v108/batch-complete.webp" linkLabel="완료된 수입은 2개의 기존의 참고를 재사용합니다" />

버전의 arXiv 링크는 이전 PDF 버전과 다른 현재 메타 데이터를 해결합니다. PDF를 비교하세요. 해결되지 않은 식별자를 위해 입력 및 재발을 수정하거나 bibliography-file 가져 오기를 사용하십시오. Metadata는 전체 텍스트를 얻지 못합니다.

## 연구 개요 생성 {/* #study-overview */}

1. 자주 묻는 질문 **Main model** 내 계정 **Settings → Model** 그리고 공급자 연결을 확인합니다. 추상 또는 읽기 쉬운 첨부 PDF로 참조를 엽니 다.
2. 상세 정보 **Paper overview** 선택하기 **Generate overview**· 생성이 실행되는 동안 참조가 열립니다.
3. 결과를 사용하기 전에 소스 라벨을 읽으십시오 : **Based on abstract**, **Based on full text** 또는 **Based on selected passages**· 5개의 단면도 덮개 **Research question**, **Study population**, **Research methods**, **Main findings** · **Study limitations**· 소스의 정보 absent 표시 **Not reported in the available source**.
4. 중요한 주장, 숫자 결과 및 원래 종이에 대한 제한을 확인하십시오. 요약 기반 개요는 전체 종이가 읽은 것을 설정하지 않습니다.
5. 문헌을 다시 열면 저장된 개요를 확인할 수 있습니다. 다음을 사용하세요:  **Regenerate** 소스를 변경하거나 새로운 개요가 필요할 때. 결과 사용 현재 인터페이스 언어; 그 언어 또는 underlying 소스 다른 세대를 요구할 수 있습니다 변경.

출처를 요청하면 초록이나 읽을 수 있는 PDF를 추가하세요. 브라우저에서 요청이 오래 걸리면 개요가 저장되기 전에 오류가 표시될 수 있습니다. 잠시 기다린 뒤 문헌을 닫았다가 다시 열어 결과를 확인하고, 결과가 없을 때 다시 생성하세요. 그래도 결과가 없으면 주 모델과 제공업체 로그인 상태를 확인하세요. 저장되어 있어도 읽을 수 없는 PDF는 사용 가능한 전문 근거가 아닙니다.

<p className="example-label"><strong>실습 예제</strong> 단일 원자 촉매 논문의 초록 읽기</p>

**Add from identifiers or links**에서 DOI `10.1038/s41467-018-08136-3`을 추가하세요. **Non defect-stabilized thermally stable single-atom catalyst**를 열어 **Abstract**를 확인한 다음 **Generate overview**를 선택하세요. 이 예제는 Codex의 `gpt-6-astra`를 사용하며 PDF는 첨부하지 않았습니다.

<Screenshot src="/img/open-science/v108/study-overview.webp" alt="다섯 항목, 초록 기반 출처 표시, Codex 모델이 포함된 저장된 영어 개요" width={2082} height={1239} windowBounds={[661, 200, 760, 664]} href="/docs/img/open-science/v108/study-overview.webp" linkLabel="다섯 항목, 초록 기반 출처 표시, Codex 모델이 포함된 저장된 영어 개요" />

저장된 결과에는 **Based on abstract**가 표시됩니다. **Study limitations**의 **Not reported in the available source**는 제공된 초록에 연구 한계가 명시되지 않았다는 뜻이며, 연구에 한계가 없다는 뜻은 아닙니다. 문헌을 닫았다가 다시 열면 재생성 없이 저장된 개요를 읽을 수 있습니다.


## 논문 개요를 마인드맵으로 읽기 {/* #overview-mind-map */}

1. **Paper overview**의 출처가 **Based on abstract**, **Based on full text**, **Based on selected passages** 중 무엇인지 확인합니다.
2. **Text**에서 **Mind map**으로 전환합니다. 같은 개요를 재사용하며 추가 모델 요청이 없습니다. 범주는 **Research question**, **Study population**, **Research methods**, **Main findings**, **Study limitations**입니다.
3. 주제나 범주를 선택하고 인용문과 출처 위치를 원문 초록 또는 PDF 페이지에서 확인합니다. 보고되지 않은 정보가 부정적 연구 결과를 뜻하지는 않습니다. 좁은 패널에서는 선택한 주제 바로 아래에 설명이 나옵니다. 키보드로 초점을 옮기면 해당 노드로 스크롤됩니다.
4. 확대·축소하고 **Export full overview as SVG**로 전체를 저장합니다. SVG를 다시 열어 텍스트와 출처를 확인합니다.

이전 개요에는 논문별 주제가 없을 수 있습니다. **Regenerate**는 선택한 모델로 새 개요를 만듭니다. 보기 전환과 저장된 개요 내보내기는 다시 생성하지 않습니다.

아래 지도는 같은 Lang 논문에 PDF를 첨부하여 만든 개요로 **Based on selected passages**가 표시됩니다. 선택한 주제는 초록을 인용합니다. 각 주제의 출처를 따로 확인하세요.

<Screenshot src="/img/open-science/v141/overview-mind-map.webp" alt="논문 개요 마인드맵과 주제의 인용문·출처" width={1440} height={1000} windowBounds={[340, 80, 760, 840]} href="/docs/img/open-science/v141/overview-mind-map.webp" linkLabel="논문 개요 마인드맵과 주제의 인용문·출처" />

## 함께 몇 가지 개요 생성 {/* #batch-overviews */}

1. 도서관에서, 선택 **5개의 참고에 1** 요약 또는 읽기 쉬운 전체 텍스트. 시작 전에 주요 구성; 개요 생성은 그 모델을 사용합니다.
2. 제품정보 **More actions → Generate overviews** 그리고 따라 **Batch overviews**· 각 행을 검사하고, 완성된 조사만 아닙니다.
3. 제품정보 **Pause** 필요한 경우. 침입 요청을 허용; 저장된 배치 완료 작업을 유지.
4. 관련 기사 **Batch overviews** 그리고 선택 **Continue remaining** 중단 후, 또는 **Retry failed overviews** 보고된 문제를 해결한 후에. 완료된 결과가 유지됩니다.
5. 기타 **View details** 저장된 행을 위해, 그것의 근원 상표를 확인하고 본래와 중요한 주장을 비교하십시오. 완성 된 요약 개요는 전체 텍스트 읽기의 증거가 아닙니다.

배치 전진 동안 라이브러리를 엽니다. 더 많은 스케줄링을 일시 중지; 완료된 작업은 반환 할 때 사용할 수 있습니다. 아이템이 사용 가능한 증거가 부족한 경우 재발급하기 전에 추상 또는 읽기 쉬운 PDF를 추가하십시오. 변경된 소스는 신선한 개요를 요구할 수 있습니다.

![완료 배치 개요 및 요약 기반 연구 개요](/img/open-science/v120/batch-overviews.webp)

## Zotero에서 가져오기 {/* #zotero-import */}

Open-Science 서비스와 같은 컴퓨터에서 **Zotero 10 이상**을 엽니다. Zotero의 **Settings → Advanced**에서 **Allow other applications on this computer to communicate with Zotero**를 켜고 Zotero를 실행 상태로 둡니다. 로컬 가져오기에는 Zotero 계정이나 클라우드 API 키가 필요하지 않습니다. 다른 장치의 브라우저로 접속한다면 그 장치의 Zotero는 가져오기 원본이 아닙니다.

### 미리 보고 문헌 선택하기 {/* #zotero-preview */}

1. **Library → All references → Add → Import from Zotero**를 엽니다.
2. **All references** 또는 컬렉션을 선택합니다. 상위 컬렉션을 선택하면 하위 컬렉션도 포함됩니다. **Search collections**로 목록을 좁힐 수 있습니다.
3. 이 컴퓨터에 저장된 PDF를 복사하려면 **Copy local PDF attachments**를 선택합니다. 클라우드에만 있는 PDF는 먼저 Zotero에서 열어 다운로드하세요. 메타데이터만 가져오려면 선택을 해제합니다.
4. **Preview Zotero library**에서 제목, 저자, 날짜와 식별자를 확인합니다. **New reference**와 **Reuse existing**은 예정된 처리 방식을 나타냅니다. **Needs review**나 **Identifier conflict** 행은 펼쳐서 확인한 다음 선택합니다.
5. 일치하는 기록은 **When identifiers match**에서 재사용, 빈 필드 채우기 또는 별도 기록 유지를 선택합니다. 재사용하면 기존 메타데이터를 유지합니다. 한 필드가 같다는 이유만으로 서로 다른 논문을 합치지 마세요.
6. 선택 수를 확인하고 **Import N references**를 누릅니다. 큰 라이브러리는 컬렉션별로 나누어 한 번에 1,000건 이하로 가져옵니다. 빈 컬렉션은 **Import collections**로 가져올 수 있습니다.

<p className="example-label"><strong>실습 예제</strong> PRISMA 문헌 2건과 로컬 PDF 가져오기</p>

아래 미리보기에는 새 기록 1건과 메타데이터 비교가 필요한 기존 기록 1건이 있습니다. 일치 내용을 확인한 뒤 둘 다 선택하고 기존 기록을 재사용했습니다.

![PRISMA 문헌 2건과 로컬 PDF를 선택한 Zotero 가져오기 미리보기](/img/open-science/v106/zotero-preview.webp)

### 가져온 라이브러리 확인하기 {/* #zotero-result */}

**Import complete**가 표시되면 문헌, PDF와 컬렉션 수를 확인하고 **Done**을 누릅니다. 가져온 컬렉션과 첨부파일을 열어 PDF의 제목, DOI와 출판 정보를 기록과 비교하세요. Zotero의 파일 연결을 그대로 복사하므로 다른 출판 버전이나 잘못 연결된 PDF는 직접 확인해야 합니다.

![문헌 2건, PDF 2개와 컬렉션 1개 가져오기 완료](/img/open-science/v106/zotero-complete.webp)

메타데이터, 태그, 컬렉션 계층과 출처 링크를 가져옵니다. Zotero의 메모와 주석은 가져오지 않으며, 이후 변경도 Zotero로 동기화되지 않습니다. 나중에 추가한 문헌은 다시 미리 보고 기존 기록과의 일치를 확인하여 가져옵니다.

PDF 복사가 실패해도 저장된 문헌은 남습니다. Zotero에서 누락된 파일을 복원한 뒤 **Retry PDFs**를 사용하세요. 미리보기 후 Zotero 내용이 바뀌었다면 미리보기를 갱신합니다. 연결 오류는 Zotero 버전, 실행 상태와 로컬 통신 설정을 확인해야 합니다. 반복해서 가져오기를 시도해도 연결 문제는 해결되지 않습니다.

## Inbox 증거 검토 {/* #review-inbox-evidence */}

<p className="example-label"><strong>실습 예제</strong> 3개의 PRISMA 후보자 검토</p>

후보 제목 또는 **View details**을 엽니 다. 공급자, 소스 링크 및 DOI / 기타 식별자를 검사 한 다음 출판사와 년, 저자 주문 및 출판 비교하십시오. **Accept**는 도서관에 그것을 승진시킵니다; **Dismiss**은 리뷰 큐에서 제거합니다. 일괄 작업 전에 행 선택을 확인합니다.

![3 정품 PRISMA 후보자는 검토를 기다리고](/img/open-science/prisma-walkthrough/04-inbox-three-papers.webp)

이 예에서 세 명의 후보자는 개별적으로 허용되었으며 Inbox는 명확하게되었습니다. 공급자 경기는 시작 기록, bibliographic 검증을 완료하지 않습니다. 2020 문 간행년도는 **2021**입니다. 2개의 2009 종이에는 명백한 DOIs 및 저자 명부가 있습니다.

## Metadata 검사 및 수정 {/* #inspect-and-correct-metadata */}

v0.33.3에서, Crossref 메타데이터 완료는 소스가 공급할 때 요약을 가져올 수도 있습니다. 완료 후 원래 기록에 대한 **초록** 검사. 이것은 누락된 요약을 생성하지 않거나 전체 텍스트를 검색하지 않습니다.

참조를 열고, **More actions → Edit metadata**. **Complete metadata**을 사용하기 전에 현재 값을 검토하고, 순수 로컬 편집보다는 룩업을 수행한다.

식별자 충돌이 발생하면 현재 참조를 다시 열고 DOI, PMID, arXiv ID 및 기타 식별자를 원본 출판물과 비교합니다. 다른 작업에서 식별자를 결합하거나 저장을 강제로 식별자를 제거하지 마십시오. 규칙적인 기록, 다시 저장하고 변화를 확인하기 위하여 그것을 다시 엽니다. 또 다른 클라이언트가 작동하면서도 최신 저장된 상태에 대해 비교해 보았을 때.

![저장된 조직 저자 필드 reopened](/img/open-science/v0.27.0/04-organization-author.webp)

| 분야/제어 | 입력 및 효과 |
| --- | --- |
| 문헌 유형 | bibliographic 종류를 선택하십시오: 기사, 검토, 선행, 책, dataset 및 다른 지원되는 종류 |
| 제목 | 요구 사항; 출판물 보존 |
| 연도 / 출판물 | 출판 년 및 저널/컨테이너; 제목에 내장 된 1 년은 다를 수 있습니다. |
| 고급 설정 | 볼륨, 문제, 페이지, 출판사, 장소 및 판 |
| 제작자 추가 / 제작자 제거 | 초안에서 제작자 행 추가 또는 제거 |
| 기여자 역할 | 저자, 편집자 또는 번역자를 선택하여 소스에 일치 |
| 이름 유형 → 사람 | 입력 Given 이름과 가족 이름 |
| 이름 유형 → 조직 | 완전한 조직 이름을 입력하십시오; 발명 된 사람 이름에 분할하지 마십시오 |
| 식별자 추가 | 유형과 가치: DOI, PMID, PMCID, ARXIV, ISBN, ISSN 또는 다른 사람 |
| DOI / ISSN 등 선호 | 그 유형 내에서 선호되는 식별자를 선택하십시오; 선택은 모든 유형의 글로벌 플래그가 아닙니다. |
| 식별자 제거 | 초안 식별자를 제거 |
| URL / 초록 | 소스 주소 및 bibliographic 요약 |
| 저장 | Persist 유효한 편집 |
| 자주 묻는 질문 | 초안을 덮어 |

<p className="example-label"><strong>실습 예제</strong> PRISMA 그룹을 조직 저자로 보존</p>

**PRISMA 그룹**을 추가하려면 **Add creator → Creator role: Author → Name type: Organization**을 선택하고 전체 이름과 **Save**를 입력하십시오. 기록을 다시 열고 조직이 4 명의 개인 저자를 따르는 것을 확인합니다. [출판사의 저자 목록](https://journals.plos.org/plosmedicine/article?id=10.1371/journal.pmed.1000097)과 생성된 인용 비교.

![APA 참고는 조직 저자를 보존합니다.](/img/open-science/v0.27.0/05-organization-citation.webp)

v0.30.2는 PubMed 저자 이름 파싱을 수정하여 성, 초기 및 suffixes를 포함한 수정합니다. metadata를 가져 오거나 완료하면 제작자 필드를 검사하고 연결된 소스에 대한 생성 된 인용을 검사합니다. 업데이트가 라이브러리에 저장 된 메타데이터를 다시 작성하는 것을 가정하지 마십시오.

## 스마트 컬렉션 {/* #smart-collections */}

**Smart collection**을 **New collection**에서 화면 라이브러리 레코드에 명시된 규칙에 켭니다. **Scope** (모든 참조, 프로젝트 또는 수집)을 선택하면 **Inclusion criteria** 및 옵션 **Exclusion criteria**를 추가하고 증거와 업데이트 옵션을 선택합니다. 일반 수집 설명과 달리 smart-collection descriptions는 모델 평가에 대한 컨텍스트를 제공합니다.

**Settings → Model → Classification models → Smart collections**를 먼저 구성하십시오; 이 기능은 기본 모델이 없습니다. **Included**, **Needs review**, **Excluded** 및 **Not evaluated**는 일치하고, 불확실한, 거절하고 unevaluated 기록 구별합니다. **Evaluation details**을 열고 **Include** 또는 **Exclude**를 선택하기 전에 실제 소스를 검토하십시오. 수동 결정은 모델을 복원 할 때까지 업데이트 살아남습니다.

**Trial run (up to 20 references)** 결과 저장. **Live rule preview**은 저장하지 않고 초안을 평가합니다. **Update automatically**은 선택한 범위의 새로운 또는 변경된 레코드에 적용됩니다. 그것은 opt-in이고 분류 비용을 incur 할 수 있습니다. 도서관 밖에서 새로운 종이를 발견하지 않습니다. 검색에서 [스크린 워크플로우](../workflows/screen-literature.md)을 따르고 수출을 검토했습니다.

실행 중에 **Screening process**을 열고 진행 상황을 검사하고 **Pause / 이력서 분석**을 일시 중지하거나 계속 사용하십시오. 규칙, 종이 또는 저장된 진도에 변경은 이전 실행을 비-재무할 수 있습니다. **결과로 돌아가기**은 결정 목록으로 돌아갑니다. **Project** 및 **컬렉션** 범위 마커는 소스 유형과 링크를 구분합니다. 그들은 다중 사용자 공유 권한이 없습니다.

### 화면을 종료하면 더 이상 필요하지 않습니다. {/* #abandon-screening */}

**실행 포기**이 일시 중지 또는 중단 된 평가 옆에 제공되면 확인을 선택하고 읽습니다. 완료된 결과를 확인하지만, resuming에서 실행을 방지; 그것은 종이를 삭제하지 않거나 컬렉션을 비우지 않습니다. **Pause / 이력서 분석**을 사용하면 임시 휴식이 필요합니다.

자동 업데이트가 활성화되면 새로운 또는 변경된 레코드는 여전히 새로운 평가를 유발할 수 있습니다. 1개의 런닝이 **Update automatically**을 끄지 않습니다. [자동 모드](approval-modes.md#library-auto) for routine 라이브러리 승인 동작을 참조하세요.

## 허용된 레코드를 구성 {/* #organize-the-accepted-records */}

일반 컬렉션 만들기 **New collection** 으로 **Smart collection** 떨어져서, 채우기 **Name** 그리고 선택 **Description**, 다음 **Create collection**... 설명은 조직 텍스트, 에이전트 Context하지 않습니다. 취소 / 취소는 초안을 삭제합니다. 모든 참조 및 사용 **Add to collection** 또는 **Add to project**의 레코드를 선택하십시오. 선택은 가동 후에 명확합니다; 다른 목적지를 추가하면 재 선택.

상세보기에서, 프로젝트 및 수집 체크 박스는 링크를 보여줍니다. **Manage Tags**은 조직 태그를 추가합니다. 테이블의 1-to-five-star 등급은 자동적인 증거 질 점수가 아닌 당신의 annotation입니다. **Clear selection**는 기록이 변경되지 않았습니다.

| 테이블 통제 | 관련 상품 |
| --- | --- |
| 문헌 검색 | 제목, 작성자, 출판, 식별자, 요약 및 메모를 포함한 Bibliographic 필드 |
| 문헌 정렬 | 표시된 순서를 선택하십시오 |
| 필터 | 유효한 유형, 년, 꼬리표 및 가득 차있 원본 상태에 의하여 좁은 |
| 사용자 정의 | 선택/주문 표시 열 |
| 페이지당 문헌 수 | 25, 50 또는 100 행 |
| 행 체크박스 / 모두 선택 | 사용 가능한 대량 작업의 대상을 설정합니다. |
| 내보내기 | 수출 선택된 bibliographic 기록; 모든 PDF를 자동으로 포장하지 않습니다. |

총 라이브러리 수는 현재 검색/filter 결과의 독립적입니다. 표시된보기 및 선택 카운트를 일괄 작업 전에 읽으십시오; 더 작은 필터링 결과는 기록이 제거되지 않습니다.

기록이 사라지기 전에 명확한 검색 및 필터. Project/collection 링크는 각 목적지에 대한 독립적 인 메타 데이터 버전을 만들지 않습니다.

## 전체 텍스트를 읽고 읽기 {/* #add-and-read-full-text */}

**Find full-text PDF**는 적용 가능한 공공 공급자를 검사합니다: 유럽 PMC/PMC, OpenAlex, Unpaywall 및 arXiv. 유효한 식별자 및 형성된 접촉/credentials는 applicability를 결정합니다. **Add attachment**의 앞에 소스, 버전 상표 및 URL을 검사하십시오. 출판사가 다운로드를 거부하면 Open-Science가 공식 공개 접근 미러에서 같은 논문을 찾을 수 있습니다. 받은 PDF 버전을 확인하세요.

<p className="example-label"><strong>실습 예제</strong> 게시자 PDF를 PRISMA 2020 레코드에 첨부</p>

**Add attachment**이 소스가 발견 된 후 실패하면 게시자에서 공개적으로 PDF을 다운로드하고 동일한 레코드에서 **Add PDF**를 사용합니다. 첨부된 PDF을 열고 게시자 기록과 제목과 DOI을 비교합니다. 이 예에서 **프리즘 2020-statement.pdf**은 PRISMA 2020 용지와 일치합니다. **806.1 KB 및 15 페이지**.

![성공적으로 부착 된 게시자 PDF](/img/open-science/prisma-walkthrough/10-publisher-pdf-preview.webp)

소스 결과는 저장 된 첨부 파일이 아닙니다. 붙어 있던 PDF는 대리인 독서의 증거가 아닙니다. **Read with agent**은 후속 요청에 대한 컨텍스트를 공급합니다. Composer `@` 참조는 정확한 기록, 프로젝트 라이브러리 또는 컬렉션을 선택할 수 있습니다. 수집 보조금은 모든 종이의 전체 텍스트를 자동 포함하지 않습니다. PDF 독서 통제는 [뉴스 레터](previews.md)에서 입니다.

공개 사본이 발견되지 않은 경우, 체크 된 메타 데이터를 유지하고 적절한 경우 합법적으로 사용할 수있는 로컬 PDF을 사용하십시오. 배경 조회 / 다운로드 작업은 일시 중지 후 현재, 이력서, 검토 및 취소 제어를 노출 할 수 있습니다; 취소는 이전 항목이 undone을 완료하지 못합니다.

<ToolOperationGroup>
<summary>일괄 처리에서 전체 텍스트를 검색하고 나중에 이력서</summary>

### 일괄 처리에서 전체 텍스트를 검색하고 나중에 이력서 {/* #retrieve-full-text-in-batches-and-resume-later */}

1. 라이브러리의 의도된 레코드를 선택하고 선택의 **More actions → Find full-text PDF**을 엽니다.
2. 검색이 시작되면 **Pause**을 선택해야합니다. 현재 항목은 작업 일시 중지 전에 완료됩니다.
3. **【특전】** 및 **Pending**을 확인한 후 **Continue search**를 선택하십시오. 패널을 닫으면 **Background tasks → Open**을 통해 동일한 작업을 반환합니다.
4. 각 후보자 소스 및 경고를 선택 항목 및 **Add selected**을 클릭하기 전에.
5. 또한 일시 중지 및 **Continue download**을 지원합니다. 최종 **추가 / 실패 / Skipped** 상태를 검사하고 성공적으로 첨부 파일을 다시 열 수 있습니다.
6. 원치 않는 검토 읽기 작업을 discard하려면 **Background tasks**에서 **Remove task**을 사용하십시오. 제거 후 작업이 사라지고 그 참조 및 첨부 파일이 여전히 열려 있음을 확인합니다. 작업 제거는 삭제하지 않습니다.

![현재 항목 후 일시 중지 된 검색, 보류 기록을 유지](/img/open-science/priority-completion/14-literature-batch-paused.webp)

사용 된 검색은 체크 및 종료 기록을 유지합니다. 작업을 계속하거나 다시 열면 최종 수와 각 항목의 결과를 검사합니다. 후보 발견 및 성공적인 PDF 첨부 파일은 별도의 결과입니다.

![완료된 5-record 검색을 백그라운드 작업에서 다시 시작](/img/open-science/priority-completion/15-literature-batch-resumed.webp)


</ToolOperationGroup>

<ToolOperationGroup>
<summary>소스는 존재하지만 PDF은 추가 할 수 없습니다</summary>

### 소스는 존재하지만 PDF은 추가 할 수 없습니다 {/* #a-source-exists-but-the-pdf-cannot-be-added */}

**PDF could not be added**의 경우, 소스 서명 조건, 링크 유효성, 표시된 크기 제한 및 현재 프록시 / DNS 구성을 확인하십시오. retry 기계장치로 duplicate 참고를 창조하지 마십시오.

전문 다운로드 중 주소 검증 오류가 발생하면 [프록시 문제 해결](troubleshooting.md#full-text-proxy)을 참고하세요. v1.0.7부터 설정된 프록시의 Fake-IP DNS를 지원합니다. 주소 검사를 비활성화하지 마세요. 정당하게 받은 사본이 있다면 **Add files**로 추가하고 제목, DOI, 페이지 수를 확인하세요.


</ToolOperationGroup>

## 형식 및 복사 인용 {/* #format-and-copy-citations */}

**More actions → Citation**을 엽니다. **Citation style**를 선택하면 참조 및 인텍스트 양식을 검사하고 **Copy reference**, **Copy in-text citation**, **Copy BibTeX** 또는 **Copy RIS**를 필요에 따라 선택하십시오. 재사용하기 전에 소스에 대한 이름, 년, punctuation 및 DOI을 확인하십시오. 해당 표현은 불완전한 기록을 고치지 않습니다.

**Manage citation styles…**는 작풍 관리를 엽니다. 번들 세트에는 APA, MLA, Chicago Author-date, Vancouver, IEEE, Nature, AMA 및 Harvard가 포함됩니다. **Preview**은 스타일 샘플, **Browse styles**은 외부 스타일 카탈로그를 열고 **Import CSL**는 로컬 스타일 파일을 가져옵니다. PLOS CSL 수입품과 그것의 신청은 아래에 확인됩니다. 복사 및 수출은 별도의 작업입니다; 전기를 이동할 때 둘 다 검사하십시오.

<ToolOperationGroup>
<summary>저널 스타일을 수입 한 후 실제 인용 확인</summary>

### 저널 스타일을 수입 한 후 실제 인용 확인 {/* #check-a-real-citation-after-importing-a-journal-style */}

<p className="example-label"><strong>실습 예제</strong> PLOS 인용 스타일을 PRISMA 레코드에 적용</p>

**Library → Settings → Import CSL**에서 [CSL 스타일 저장소](https://github.com/citation-style-language/styles/blob/master/plos.csl)의 독립적 인 `plos.csl` 파일을 선택하십시오. 이 예에서 **Imported styles**은 0에서 1로 증가했으며 **과학의 공공 도서관**을 보여주었습니다. 실제 PRISMA 레코드의 **Citation** 패널로 돌아가 **Citation style** 아래 스타일을 선택하십시오. 번호 참조 및 `[1]` 인 텍스트 인용을 확인하십시오. 스타일 관리 미리보기는 샘플 문서를 사용합니다; 인용을 복사하기 전에 실제 기록을 검사합니다.

![진짜 PRISMA 기록에 적용되는 수입된 PLOS 작풍](/img/open-science/v0.27.0/06-imported-csl-citation.webp)


</ToolOperationGroup>

<ToolOperationGroup>
<summary>인용 또는 수출 재사용 가능한 레코드 복사</summary>

### 인용 또는 수출 재사용 가능한 레코드 복사 {/* #copy-a-citation-or-export-reusable-records */}

<p className="example-label"><strong>실습 예제</strong> 복사 및 라운드 스트립 PRISMA 인용 기록</p>

4 인용 복사 버튼은 클립보드에 다른 표현을 작성합니다. 의도 된 편집기로 붙여 넣고 패널을 떠나기 전에 결과를 검사합니다.

| 이름 &#42; | 결과 PRISMA 2009에 대해 확인 |
| --- | --- |
| 참고 문헌 복사 | APA는 4개의 개인적인 저자, PRISMA 그룹, 년 및 DOI를 유지했습니다 |
| 본문 내 인용 복사 | `(Moher et al., 2009)` |
| BibTeX 복사 | 이름 &#42; `@article` 기관 저자와 함께 항목은 braces에서 동봉 |
| RIS 복사 | ₢ 킹 `TY  - JOUR` 저자, 제목, 년 및 DOI 필드와 기록 |

![실제 PRISMA 레코드에 대한 인용 복사 제어](/img/open-science/local-todo-batch/01-citation-copy.webp)

파일에 대한, 가까운 인용, 필요한 테이블 행을 선택하고 **Export → BibTeX** 또는 **RIS**을 선택합니다. 시스템의 위치를 선택하여 대화 상자를 저장하고 **Saved**을 기다립니다. 이 파일은 bibliographic 기록, PDF 부착 번들을 포함합니다. **Reuse existing reference**을 사용하여 저장된 파일에 저장하고 일치 수를 확인합니다. 둘 다 수출된 PRISMA 파일은 reimported 및 다른 기록을 창조하지 않고 기존 DOI를 재사용했습니다.

BibTeX 상점 년과 달 여기에서, 그래서 그것의 둥근 여행은 `2009-7`를 돌려보냅니다; RIS는 `2009-07-21`을 유지했습니다. 날짜 정밀도를 검사하십시오. 일반 RIS 저자 필드는 다른 관리자에서 별도의 조직 이름 유형을 보존 할 수 없습니다; 수입 된 제작자 편집기를 검사 할 때 그 구별 문제.


</ToolOperationGroup>

## 내보내기 bibliographic 메타데이터를 CSV로 {/* #bibliography-csv */}

CSV를 사용하여 스프레드 시트의 참조 목록을 검토하거나 공유합니다. 그것은 bibliographic 분야만 수출합니다: 부착, 검열 결정 및 개인적인 주는 제외됩니다. 인용 관리 상호 교환 파일을 필요로 할 때 BibTeX 또는 RIS를 사용하십시오.

1. 기타 **Library**, 그 후에 예정된 프로젝트 또는 수집. 필수 참고를 선택하십시오. Cross-page 선택은 눈에 보이는 페이지 보다는 더 많은 것을 포함할 수 있습니다; 선택된 수를 확인하고 원치 않는 기록을 제외하십시오.
2. 제품정보 **More actions → Export → CSV**· 전체적인 프로젝트를 위해 또는 수집은, 그것의 수출 활동을 이용하고 선택합니다 **CSV**.
3. 데스크탑 저장 대화 상자 또는 브라우저의 다운로드 흐름을 통해 파일을 저장합니다. 수출을 위해 기다리십시오. 취소 된 저장은 파일을 생성하지 않습니다.
4. 스프레드 시트에서 UTF-8로 CSV를 엽니다. 선택과 Spot-check 제목, 저자 및 식별자를 가진 행 수를 비교하십시오. 빈 필드는 확인 된 부재가없는 메타 데이터가 의미한다.

16 열 이름은 인터페이스 언어에서 영어 체재:

```text
item_id, title, authors, year, item_type, publication, volume, issue,
pages, doi, pmid, pmcid, arxiv_id, url, abstract, language
```

![라이브러리의 BibTeX 및 RIS와 함께 제공되는 CSV 수출](/img/open-science/v121/library-csv.webp)

## 중복을 해결하고 참조를 복구 {/* #resolve-duplicates-and-recover-references */}

<p className="example-label"><strong>실습 예제</strong> 합병 및 첨부 파일이있는 PRISMA 레코드 복원</p>

<ToolOperationGroup>
<summary>1개의 기록 및 그것의 부착을 지키십시오</summary>

### 1개의 기록 및 그것의 부착을 지키십시오 {/* #keep-one-record-and-its-attachments */}

1. **Duplicates → Review duplicates**을 엽니다. 전망은 활성 라이브러리 레코드를 스캔, 뿐만 아니라 현재 컬렉션.
2. **Keep reference**의 밑에, 확인한 ID를 가진 기록을 선택하십시오. DOI, 제작자, 첨부 파일 및 날짜를 추가 비교하십시오. **Show all fields**은 충돌 중심의 전망에 의해 숨겨지는 필드를 나타냅니다.
3. 각 분쟁 분야의 경우, 그 소스를 선택합니다. 으로 PRISMA BibTeX 비교, 전체를 선택 `2009-07-21` 관련 글 `2009-7`... 빈 필드는 다른 기록에서 채울 수 있습니다.
4. **After merging** 및 그 첨부 파일, 수집 및 프로젝트 수를 읽으십시오. 다음 **Merge references**을 선택; **Cancel**은 별도의 레코드를 나타냅니다.
5. survivor를 열고 metadata, 링크 및 PDF 내용을 확인합니다. 합병증 기록은 **Merged duplicate**로 Trash에서 나타납니다.

![survivor 및 분쟁 게시 날짜 비교](/img/open-science/local-todo-batch/03-merge-bibtex.webp)

A PDF는 제목의 장소에 추출 된 파일 이름을 중복 그룹에 입력 할 수 없습니다. 게시자 레코드를 사용하여 제목과 DOI을 수정한 다음 매칭 그룹을 검토합니다. 합병 후, 유지 된 PDF 열리고 컬렉션 / 프로젝트 협회가 여전히 존재합니다.

![합병 기록은 PDF 및 조직 링크를 유지합니다.](/img/open-science/local-todo-batch/06-merged-attachment-links.webp)


</ToolOperationGroup>

<ToolOperationGroup>
<summary>실수로 삭제 된 참조 복원</summary>

### 실수로 삭제 된 참조 복원 {/* #restore-an-accidentally-removed-reference */}

행의 **More actions → Move to Trash**을 사용하십시오. 그것은 활성 라이브러리, 프로젝트 및 컬렉션보기에서 사라집니다. **Trash**에서 제목이나 식별자가 검색하면 행 메뉴를 열고 **Restore**을 선택합니다. 편집, 미리보기 또는 내보내기 전에 복원 :이 제어는 쓰레기에서 비활성화됩니다. 복원 된 링크를 확인하기 위해 원래의 프로젝트 및 컬렉션을 엽니다. 이 예에서 PRISMA 레코드를 복원 PDF 및 모든 3 링크.

![Trash 행 메뉴에서 참조를 복원](/img/open-science/local-todo-batch/07-trash-restore.webp)


</ToolOperationGroup>

<ToolOperationGroup>
<summary>영구적으로 원치 않는 중복 제거</summary>

### 영구적으로 원치 않는 중복 제거 {/* #permanently-remove-an-unwanted-duplicate */}

쓰레기에서 **More actions → Delete permanently**을 선택하고 확인을 읽으십시오. **Cancel**은 행을 보존합니다. 확인은 선택한 참조 및 메타데이터를 제거합니다. unshared 첨부 파일은 뒤에 정리됩니다. 역사 출력은 유지되고 검색 인덱스는 별도로 만료됩니다, 그래서 이것은 안전한 지우개입니다. 삭제하기 전에 필요한 모든 것을 수출하십시오.

삭제 후, 선택한 기록이 Trash를 왼쪽하고 유지 된 참조는 여전히 첨부 파일로 열립니다. 수집 링크를 제거, Trash에 기록을 이동하고 영구적으로 다른 범위를 제거.

![정확한 영구 삭제 범위를 읽으십시오](/img/open-science/local-todo-batch/08-reference-delete-scope.webp)


</ToolOperationGroup>

## 첨부 변경 및 동시 편집 {/* #attachment-changes-and-concurrent-edits */}

첨부 파일을 제거하기 전에 삭제 확인을 읽고 대상 파일/버전을 확인합니다. 이전 첨부 파일을 검사하기 위해 사용 가능한 버전 역사를 사용합니다. PDF 제거, Trash에 대한 참조를 이동하고 영구적으로 참조는 다른 범위를 삭제; 유지 대화 증거는 정리를 제한할 수 있습니다.

다른 클라이언트가 컬렉션을 변경하면 편집기가 열리면 stale save가 거부 될 수 있습니다. 최신 컬렉션을 다시 열고, 그 상태에 대한 예정된 변경 및 재시동으로 저장된 값을 비교합니다. 저장 후에 새로 고침 또는 정리 오류는 자동적으로 저장 실패를 의미하지 않습니다: 동작을 반복하기 전에 현재 기록을 검사합니다.


소스: [일괄 수입](https://github.com/aipoch/open-science/blob/v0.27.0/src/renderer/src/pages/literature/LiteraturePdfBatchImportDialog.tsx), [metadata 편집기](https://github.com/aipoch/open-science/blob/v0.27.0/src/renderer/src/pages/literature/LiteratureMetadataEditor.tsx), [첨부파일/출발](https://github.com/aipoch/open-science/commit/f4a82d4a), [concurrent 편집](https://github.com/aipoch/open-science/commit/dbb9560a).

## PDF 읽기 노트 유지 {/* #keep-pdf-reading-notes */}

참고 PDF 첨부 파일을 열고 주석, 페이지 질문 및 문서 메모에 **Notes & Annotations**을 사용하십시오. 동일한 라이브러리 파일 버전은 프로젝트와 세션에 걸쳐 이러한 노트를 공유합니다. 글로벌 검색에서 **Library** 아래 메모를 찾으면 **Show annotation source**을 선택하여 PDF로 돌아가십시오. 단계와 수출을 위해 [PDF 주석 및 문서 노트](pdf-notes.md)를 보십시오.

## 일괄 작업에 대한 로드 된 페이지를 선택 {/* #loaded-page-selection */}

Library 또는 Inbox의 선택 모든 체크 박스를 사용하여 이미 그보기에로드 된 레코드를 선택하십시오. 일괄 작업을 선택하기 전에 선택한 카운트 및 눈에 보이는 행을 확인합니다. 이 체크박스 선택은 로드된 행으로 선택을 대체합니다. 선택을 취소합니다.

별도의 매칭 라이브러리 레코드가 존재할 때 별도의 **Select all matching references** 동작은 로드된 페이지를 넘어 선택을 확장할 수 있습니다. 그것을 사용하기 전에 총 활성 필터를 검사합니다. 페이지 체크 박스는 혼자하지 않습니다. **Clear selection**을 사용하여 다시 시작하십시오. 레코드를 선택하면 Inbox 후보자 또는 수출 파일을 사용할 수 없습니다.

<p className="example-label"><strong>실습 예시</strong> PRISMA 문헌 세 건 검토</p>

1. **All references**에서 **Add → Import references**로 <ExampleDownload path="/examples/prisma/reading.ris">reading.ris</ExampleDownload> 파일을 엽니다. 세 건과 식별자 일치 여부를 확인한 뒤 **Import selected**를 누릅니다. 이미 있으면 건너뜁니다.
2. 첫 행을 고르고 Shift를 누른 채 마지막 행이나 체크박스를 클릭합니다. Ctrl 또는 ⌘로 개별 전환합니다. 우클릭해 개수를 확인하고 **Copy**로 제목, DOI, 서식을 갖춘 인용을 복사하거나 **Export**를 선택합니다. Esc로 메뉴를 닫고 다시 눌러 선택을 해제합니다.

   <Screenshot src="/img/open-science/v145/select.webp" alt="문헌 세 건의 우클릭 메뉴" width={1440} height={1000} windowBounds={[254, 8, 1172, 581]} href="/docs/img/open-science/v145/select.webp" linkLabel="문헌 세 건의 우클릭 메뉴" />

3. 세 건을 우클릭하고 **Find full-text PDF**를 선택합니다. 총계와 검토 대기, 완료, 건너뜀, 대기, 실패 건수를 비교합니다. 그림에서는 세 건이 검토 대기 중입니다. 한 출처가 실패해도 다른 후보를 확인하고 추가 후 PDF를 여세요. **Retry**는 가능한 실패 건만, **Search again**는 새로 검색합니다.

   <Screenshot src="/img/open-science/v145/batch.webp" alt="검토 대기 중인 PDF 후보 세 건" width={1440} height={1000} windowBounds={[303, 168, 834, 664]} href="/docs/img/open-science/v145/batch.webp" linkLabel="검토 대기 중인 PDF 후보 세 건" />

## 실패한 똑똑한 수집 배치를 재량하십시오 {/* #smart-collection-retry */}

스마트 콜렉션 평가가 실패한 배치에 중지되면, 오류를 검사하고 제안 된 재스트를 사용하기 전에 나머지 진행 상황을 검사합니다. v0.37.0에서, 리트리는 완료된 평가 작업을 보존하면서 실패한 배치를 재개합니다. 해당 재량에 대한 범위를 유지하고, 그 다음 리뷰 포함, 리뷰 및 제외 결과. 중단된 평가를 복구하기 위해 중복 컬렉션을 만들지 마십시오.

## 인용 그래프 살펴보기 {/* #citation-discovery */}

1. **Library**의 종이를 엽니 다. **인용 문헌 탐색**의 밑에, **참고자료** 또는 **이 논문을 인용한 문헌**를, 그 후에 **목록**에서 **Citation graph**에 전환하십시오. 원본 서류의 제목과 식별자를 확인합니다.
2. 소스를 선택하십시오: **Europe PMC**, **OpenCitations · Index v2** 또는 **OpenCitations · SKG-IF**. 기본값은 유럽 PMC입니다; 적용 및 사용 가능한 관계는 소스와 다릅니다.
3. **All**, **참고자료** 또는 **이 논문을 인용한 문헌**를 사용하여 그래프를 필터링합니다. 인용 종이에서 종이에 이르는 점은 그것을 인용합니다. 노드를 선택하거나 **논문 목록**의 행을 선택하여 세부 사항을 검사합니다.
4. **Set as center**을 선택하여 관련 종이를 탐험하십시오. **Back**는 당신의 탐험을 철회합니다; **Original paper** 시작 기록에 반환합니다. 그래프 센터를 변경하면 라이브러리 레코드를 대체하지 않습니다.
5. **받은 편지함에 추가** 을 사용하여 유지하려는 후보자에 대한 다음 그것을 검토 Inbox 전에 그것을 받아 들였다. 이것은 후보 기록, 그것의 전체 텍스트를 저장합니다.

그래프는 완전한 인용 조사가 아니라로드 된 결과를 나타냅니다. 표시된 소스 및 적용 통지를 사용하여 빈 또는 부분 그래프를 해석 할 때. 검색이 사용되지 않은 경우, 나중에 다시 시도하거나 다른 적절한 소스를 선택하십시오. 인용 링크는 하나의 종이가 다른 주장을 지원하지 않습니다.

![인용 그래프 살펴보기](/img/open-science/v1.3.1/citation-graph.webp)

## 파일과 보충 자료 가져오기 {/* #supplementary-materials */}

PDF나 지원되는 서지 파일을 라이브러리에 끌어 놓고 가져오기 결과를 확인합니다. 논문의 상세에서 **Find supplementary materials**를 선택해 보충 자료를 찾습니다. 다운로드 전에 출처, 논문과의 관계, 파일명, 라이선스를 확인하세요. 검색 대상은 Figshare, DataCite, Europe PMC입니다. 링크가 발견되거나 검색 결과가 비어 있어도 모든 보충 자료를 확인했다는 뜻은 아닙니다.

첨부 파일별 다운로드 진행 상황을 확인합니다. 압축 파일에서는 풀어낼 파일을 선택하고, 완료 후 해당 형식의 미리보기로 엽니다. Word 파일도 미리 볼 수 있습니다. 본문과 보충 첨부물을 구분하고, 이미 저장된 내용을 확인한 뒤 실패한 다운로드만 재시도합니다.

## 철회 및 정정 공지 확인 {/* #publication-checks */}

1. 유효한 DOI가 하나 있는 문헌에서 **More actions → Retractions and corrections**를 열고 **Check now**를 선택합니다. 갱신에는 **Check again**, 오류 후에는 **Retry**를 사용합니다.
2. 해당 DOI가 Crossref로 전송됩니다. 공지 유형, 출처, 날짜 및 DOI 링크를 읽고 공지 원문을 확인한 뒤 논문 사용 여부를 판단합니다.
3. 저장된 결과의 **Last checked**를 확인합니다. 패널을 다시 열기만 하면 새 조회가 실행되지 않습니다.

**No related notices found**는 조회에서 공지가 반환되지 않았다는 뜻이며, 논문에 문제가 없다는 보장은 아닙니다. Crossref의 범위는 불완전합니다. 확인 작업은 서지 정보나 선별 판정을 수정하지 않습니다. 갱신에 실패하면 이전 성공 결과의 날짜를 보고 나중에 다시 시도합니다.

![저장된 Crossref 결과와 Last checked 시간](/img/open-science/v105/publication-check.webp)

## 읽기 진행 상태 기록 {/* #reading-status */}

읽기 상태는 직접 지정합니다. PDF를 열거나 첨부하거나 Agent에게 읽도록 요청해도 자동으로 읽음 처리되지 않습니다.

1. 열이 숨겨져 있으면 **Customize**에서 **Status**를 표시합니다. 행의 상태 또는 문헌 상세의 **Reading status**를 엽니다.
2. **Unread**, **Reading**, **Read** 중 선택합니다. 저장된 상태가 없는 기록은 **Unread**입니다.
3. 여러 문헌은 대상 행을 선택하고 **Set reading status**를 사용합니다. 선택 수를 확인하고, 로드된 페이지 밖의 기록까지 포함할 때만 [일치하는 전체 기록 선택](#loaded-page-selection)을 사용합니다.
4. **Filters → Reading status**로 필터링합니다. 상태 변경 후 행이 사라지면 필터를 해제해 다시 확인합니다.

상태는 프로젝트와 컬렉션에서 같은 문헌에 공유됩니다. 스마트 컬렉션 판정이나 근거의 질과는 별개입니다. 저장에 실패하면 현재 상태를 확인한 뒤 다시 시도합니다.

![Reading status로 문헌 필터링](/img/open-science/v105/reading-filter.webp)

## 개인 메모로 논문 찾기 {/* #personal-note-search */}

1. 전체 문헌 표에서 **Customize**를 열고 **Notes** 열을 표시합니다.
2. 논문의 **Notes** 셀에 짧은 메모를 입력하고 **Enter**를 누르거나 입력란을 벗어나 저장합니다.
3. **Search references**에 메모의 특징적인 구절을 입력합니다. 현재 컬렉션 밖에서도 찾으려면 **All references**를 선택하고 필요한 경우 다른 필터를 해제합니다.

<p className="example-label"><strong>실습 예제</strong> 다음 연구실 미팅에서 읽을 논문 찾기</p>

PRISMA 2020 기록에 **Discuss at next lab meeting.**을 저장하면 제목에 없는 **lab meeting**으로도 찾을 수 있습니다. 검색을 지우면 전체 목록으로 돌아갑니다.

![저장된 개인 메모로 PRISMA 문헌을 찾은 결과](/img/open-science/v106/personal-note-search.webp)

Library에 저장된 개인 메모를 검색합니다. 웹 검색이나 Zotero 메모 가져오기가 아니며 [PDF 주석 검색](pdf-notes.md)과도 별개입니다.
