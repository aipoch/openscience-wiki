---
title: "집중된 저널 클럽 읽기 팩 준비"
last_update:
  date: '2026-12-17'
---

# 집중된 저널 클럽 읽기 팩 준비 {/* #prepare-a-focused-journal-club-reading-pack */}

연구 문제로 시작, Open-Science의 종이를 찾아 전체 텍스트를 저장하고 토론 팩으로 동일한 종이를 켭니다. 다운로드 되지 않은 PDF 검색 단계에 대 한 필요. Full-text reading은 PDF가 저장되고 열리기 후에만 시작됩니다.

<p className="example-label"><strong>실습 예제</strong> 단 하나 atom 촉매에 5개의 종이를 찾아내고 읽으십시오</p>

**질문**: 어떤 증거가 고립 된 금속 사이트를 유용한 촉매 성능에 연결합니까? 이 예제는 2017–2022 기본 연구 덮음 합성, 열 안정성, 메커니즘 및 스케일 업을 검색합니다. 그것은 다섯 종이 도서관 수집, 전체 텍스트 읽기 팩, 다섯 줄 종이지도와 60 분 의제를 생산합니다. 아래의 최종 5 용지는 저장된 출력에 사용되는 것과 같습니다.

## 자주 묻는 질문 {/* #search-from-a-topic */}

1. 프로젝트에서 대화를 열고 검색 도구로 작업 모델을 선택하십시오. 첨부파일을 빈 상태로 남겨 주세요.
2. 과학적인 질문, 기간 및 종이 유형을 설명하십시오. 수동 검토에 대한 검색 로그 및 후보자에 대한 질문.
3. 요청을 보내고 검색 활동을 확장하십시오. 소스 링크를 확인하고 각 결과가 메타 데이터, 추상 또는 전체 텍스트를 포함 여부를 확인합니다.

```text
Find papers for a 60-minute journal club on single-atom catalysis.
Our question is: what evidence connects isolated metal sites to useful
catalytic performance?
Search online for eight distinct primary research papers from 2017–2022,
covering synthesis, thermal stability, reaction mechanism and scale-up.
Do not use existing project files or the Library as a substitute for search.
For each candidate give title, authors, year, journal, DOI, original source
URL, why it fits, and whether you retrieved metadata, abstract or full text.
Save single-atom-search-log.md with actual queries, sources and search date.
Stage verified candidates in Literature Inbox for my review; do not accept
them automatically. Stop before downloading PDFs. Keep everything in English.
```

![후보자 식별 및 검색 상태와 실제 검색 로그](/img/open-science/research-workflows/literature-topic-results.webp)

<a href="/docs/examples/research-workflows/single-atom-search-log.md" download>초기 검색 로그</a>은 웹 검색 및 Crossref 메타데이터를 통해 발견된 8개의 후보자를 기록합니다. 아직 종이를 다운로드하지 않았습니다. 소스가 자격 증명을 필요로 하는 경우, [커넥터](../guides/connectors.md)을 구성하거나, 에이전트를 요청하여 사용 가능한 소스와 간격을 사용합니다.

## 검토 및 후보를 저장 {/* #review-and-save-the-candidates */}

**Library → Inbox**에서 후보의 DOI, 저자, 연도, 출판사 페이지를 확인하세요. 관련 논문은 **Accept**, 관련 없는 논문은 **Dismiss**를 선택하고 불확실한 항목은 보류하세요. **Search references**는 기존 문헌만 필터링합니다. 직접 검색하려면 [라이브러리의 PubMed](../guides/library.md#pubmed-search)를 이용하세요.

전체 텍스트가 추가되지 않을 수있는 첫 번째 선택 포함 된 종이. 이 회의 사용 읽기 쉬운 소스를 만들기 위해, 예를 들어 유지 Lang과 같은 주제 내에서 4 개의 교체에 대한 검색 :

```text
Revise our selection within single-atom catalysis. Keep Lang 2019 and
find four additional primary studies from 2017–2022 with openly accessible
full text, retaining coverage of synthesis, thermal stability, mechanism
and scale-up. Verify each title, DOI, year and source URL.
Save single-atom-open-access-selection.md. Stage the new records in Inbox
for my review; do not accept them or download PDFs automatically.
Keep the old collection unchanged. Keep everything in English.
```

<a href="/docs/examples/research-workflows/single-atom-open-access-selection.md" download>관련 상품</a>을 검토 한 다음 4 개의 Inbox 행을 선택하고 **Accept**을 선택합니다. 오픈 액세스 소스 링크는 여전히 PDF을 저장하여 테스트해야합니다.

![수동 합격을 위해 선정된 4개의 보충 후보자](/img/open-science/research-workflows/journal-open-access-inbox.webp)

**New collection**을 사용하여 **Single-Atom Catalysis - Full-Text Journal Club**을 만듭니다. **All references**에서이 4 개의 허용 레코드를 선택하면 **Add to collection**을 선택합니다. **Add to project**을 사용하여 대화를 포함하는 프로젝트로 설정할 수 있습니다.

| 이름 &#42; | 초점 | 이 실행의 PDF 페이지 |
| --- | --- | ---: |
| [Lang et al., 2019](https://doi.org/10.1038/s41467-018-08136-3) | 열 안정성과 메탄 연소 | 10 |
| [Sun et al., 2018](https://doi.org/10.1038/s41467-018-06967-8) | Pt/Cu 합금과 프로판 탈수소 | 9 |
| [Ouyang et al., 2021](https://doi.org/10.1038/s41467-021-21555-z) | Reversible atom-cluster 변경 및 반응 통로 | 11 |
| [He et al., 2022](https://doi.org/10.1038/s41467-022-33442-2) | 연속 준비 및 스케일 업 | 10 |
| [Qi et al., 2021](https://doi.org/10.1038/s41467-021-23429-w) | Ru coordination와 reductive 종료 | 11 |

## 선택된 종이에 대한 전체 텍스트를 얻기 {/* #obtain-full-text-for-the-selected-papers */}

1. 참조를 열고 **Find full-text PDF**을 선택합니다.
2. 반환된 소스를 확인하고 **Add attachment**을 선택합니다. 파일이 **첨부파일**에서 나타날 때까지 기다리십시오.
3. 첨부파일을 엽니다. 제목과 DOI을 기록과 비교하여 페이지 수를 확인합니다.
4. 모든 5개의 참고를 위해 반복해서, 그 후에 수집을 다시 엽니다. 각 행은 이제 첨부 아이콘을 표시해야 합니다.

![Lang 종이를 위해 제안되는 가득 차있 원본 소스](/img/open-science/research-workflows/literature-topic-fulltext.webp)

이 실행에서 Lang의 PDF은 유럽 PMC를 통해 추가되었습니다. 다른 4는 Unpaywall을 통해 발견 된 출판사 소스에서 저장되었습니다. 다른 소스가 추가될 수 없을 때 대체 소스가 성공할 수 있습니다. 필요한 경우 **Open source**을 사용하여 사본을 얻을 수 있으며 **Add PDF**에 액세스 할 수 있습니다. 읽을 수 없는 사본이 유효하지 않는 경우에, 선택 또는 표를 풀 텍스트 발견을 요구하기 전에 누락하십시오.

![실제로 다운로드 된 종이는 영어로 열립니다 PDF 미리보기](/img/open-science/research-workflows/journal-qi-pdf.webp)

최종 수집에는 테이블의 순서에 **10, 9, 11, 10 및 11**을 계산하는 5개의 저장된 PDF가 포함되어 있습니다. 첨부 파일 아이콘은 저장된 파일을 확인합니다. 그것을 열어서 읽기 쉽고 기록을 일치합니다.

![각 기록에 첨부된 5종의 논문 모음](/img/open-science/research-workflows/journal-five-fulltexts.webp)

<span id="draft-the-reading-plan-then-deepen-it-with-full-text" />

## 전체 텍스트를 읽고 팩을 생성 {/* #read-the-full-texts-and-generate-the-pack */}

연결된 프로젝트의 대화로 돌아갑니다. 명시적으로 완료된 컬렉션을 이름을 지정합니다. 저장된 PDF에서 증거를 요청하고 다른 반응의 조건을 분리하십시오.

```text
Use the Library collection "Single-Atom Catalysis - Full-Text Journal Club"
to prepare a 60-minute journal club. Read the saved PDFs for Lang 2019,
Sun 2018, Ouyang 2021, He 2022 and Qi 2021 using the application tools.
Verify each PDF title, DOI and page count. Do not substitute abstracts
or older reading packs for these full texts.
Save single-atom-fulltext-reading-pack.md and single-atom-fulltext-paper-map.csv.
For each paper include its question, catalyst/reaction, a supported finding
with PDF page and figure/table locator, experimental conditions, a limitation
and two discussion questions. Explain how the five papers connect and
include a 60-minute agenda. Keep metrics from different reactions separate.
Mark missing or unreadable evidence. Save the actual files in English;
do not delegate. I will open the results and check the original pages.
```

응답 중, **문헌 라이브러리** 읽기 활동을 확장하여 종이와 패스가 재평가 된 검사합니다. 이 실행 모든 5 저장 된 PDF를 읽으십시오. 읽기 활동은 이전 metadata lookup과 구별됩니다. 읽음이 실패한 경우, 그것을 해결하거나 종이의 증거가 명시적으로 사용할 수 없다는 것을 계속하십시오.

완료 후 **Generated**에서 **single-atom-fulltext-reading-pack.md**을 엽니다. 5 종이 검증 테이블을 확인, 각 발견 및 그 위치, 제한, 질문 및 의제. 의제는 60 분을 합계해야합니다.

![저장 된 풀 텍스트 팩, 같은 다섯 개의 종이와 소스 체크](/img/open-science/research-workflows/journal-fulltext-pack.webp)

## 원본 PDF에 대한 종이 지도 확인 {/* #check-the-paper-map-against-the-original-pdfs */}

**single-atom-fulltext-paper-map.csv**을 열고 전체 화면보기에 확장 버튼을 사용합니다. 이 실행은 **5 행 · 12 열**이 포함되어 있습니다. 수집과 함께 DOI 세트를 비교하십시오; 다른 세트의 팩은이 작업 흐름의 결과가 아닙니다. 수평으로 스크롤하거나 CSV을 다운로드하여 전체에서 긴 세포를 읽습니다.

![실제 5층, 12층 종이 지도](/img/open-science/research-workflows/journal-fulltext-paper-map.webp)

**Library**로 돌아가서 인용된 PDF을 열고, 그 페이지 카운터를 클릭하고, 요청한 페이지를 입력하고 **Enter**를 누릅니다. 그림이나 테이블을 캡션 및 주변 텍스트로 확인하십시오. 예를 들어, 그는 외. 's Figure 5은 **PDF 페이지 7**에 있습니다. 생산 라인 설명은 페이지 3에 있습니다. 그들은 요약의 다른 부분을 지원합니다.

![그는 외. 그림 5은 PDF 페이지 7에 대한 자세한 내용을](/img/open-science/research-workflows/journal-he-figure5.webp)

위치 또는 상태가 잘못되었을 때 저장된 개정을 요청한 다음 개정된 파일을 다시 엽니다. 검사 팩은 또한 Sun et al. : 페이지 2 및 그림 5 캡션은 다른 피드 구성을 제공합니다. 그것은 모두 설명 대신 하나 침묵으로 선택. 이것은 유용한 회의 질문, 해결 된 실험적 세부 사항입니다.

<a href="/docs/examples/research-workflows/single-atom-fulltext-reading-pack.md" download>독서 팩</a> 및 <a href="/docs/examples/research-workflows/single-atom-fulltext-paper-map.csv" download>종이 맵</a>을 다운로드합니다. 동일한 5개의 PDF는 둘 다 파일을 내립니다. 더 가까운 단 하나 선상 연습을 위해, [클레임 및 그림 검증](pdf-evidence.md)로 계속하십시오.
