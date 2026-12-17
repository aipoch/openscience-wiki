---
title: "文学ライブラリと引用"
last_update:
  date: '2026-12-17'
---

import Screenshot from '@site/src/components/Screenshot';
import ExampleDownload from '@site/src/components/ExampleDownload';

import ToolOperationGroup from '@site/src/components/ToolOperationGroup';

# 文学ライブラリと引用 {/* #literature-library-and-citations */}

自分で探すには文献ライブラリの **Add → Search databases and import** を開き、[PubMed の例](#pubmed-search)に沿って選択します。Agent に候補を依頼するには、[抄読会の手順](../workflows/journal-club.md)のように会話でテーマや条件を伝え、**Library → Inbox** で確認します。**Search references** は登録済み文献の絞り込みです。

図書館は、地元の書誌です。 プロジェクトとコレクションは、そのレコードにリンクします。 別のコレクションに同じ用紙を追加しても別のコピーを必要としません。 [コア読み取りワークフロー](../workflows/core-reading-list.md)の3つの本物PRISMA紙を使用しています。 そのワークフローは、研究目標と受諾チェックリストを所有しています。 このページでは、図書館の制御と記録のライフサイクルについて説明します。

添付のPDFから図やテーブルを再利用するには、[PDF抽出物](previews.md#pdf-extraction)に従ってください。 メタデータのインポートと自動全文検索は、数字やテーブルを抽出しません。

## 正しいビューを選ぶ {/* #choose-the-correct-view */}

ホームから**Library**をオープンすると、完全な伝記に入ります。 プロジェクトワークスペースでは、サイドバーの**Library**は、右側にコンパクトプレビューを開きます。

1. **受信トレイ**、**現在のプロジェクト**、**All references**、または開いた**コレクション**を選択し、既存のレコードを見つけるために**Search references**を使用します。
2. **要約** を選択して、サマリーと **Show more** を読み込み、拡大します。 **PDF は付属していません。**は、レコードがPDFを持っていないことを意味します。 抄録は完全なテキストではありません。
3. スマートなコレクション、輸入および記録管理のために、記録の**文献で開く**、か**文献で表示**を選んで下さい。

![文献調査の会話の横にある現在のプロジェクト抽象を読む](/img/open-science/v0333/library-preview.webp)

完全なライブラリでは、**プロジェクトに戻る / ホームに戻る** は前のコンテキストに戻ります。 **Settings**は引用スタイルを開きます。

| 表示 | コンテンツ | 利用する |
| --- | --- | --- |
| 受信トレイ | エージェントがあなたのレビューを待っていた候補者を発見しました | 受入前にアイデンティティとソースをチェックする |
| すべての文献 | 有効な記録を受諾して下さい | あなたの伝記を検索し、編集し、整理する |
| 重複文献 | 識別子/メタデータマッチグループ | 合併前の比較 |
| ゴミ箱 | 参照レコードの削除 | 永続的に削除する、または意図的に削除する |
| プロジェクト | そのプロジェクトにリンクされている参照 | 研究の質問に関連した伝記を保って下さい |
| コレクション | ネストコレクションを含むテーマグループ | プロジェクトを横断した読み取りセットを再利用 |

![実際のPRISMAコレクションの3つの受け入れられた紙](/img/open-science/guides-walkthrough/51-library-collection.webp)

### 会話ドラフトへの参照を追加します。 {/* #add-reference-to-chat */}

ワークスペース **Library** プレビューでは、現在のコンポーザーにその参照を置くために、レコードの **Add to chat** を選択します。 **別の会話を選択** は、タイトルや数字で他の会話を検索したり、新しい会話を開始するのに横に使用します。 目的地のプロジェクトと会話をチェックし、質問を追加し、それを自分で送信してください。 **チャットに追加すると、自動的にメッセージが送信されません。**

複数の論文では、まず **Batch actions** を有効にして、レコードを選択し、選択した数を確認し、**Add to chat** アクションのバッチを使用します。 **Clear selection**は選択をクリアします。 **Done** はバッチモードを終了します。 このオプトインモードは、コンパクトなワークスペースプレビューに属しています。 全ライブラリは、独自のテーブル選択制御を保持します。

![既存の紙の参照は、質問とマニュアルの送信の準備、会話草案に追加しました。](/img/open-science/v0340/library-add-to-draft.webp)

**参考文献**はメタデータと添付ファイルを開きます。 **文献で表示**は、完全なライブラリレコードを開きます。 参照を追加すると、完全なテキストをダウンロードしません。 **PDF は付属していません。** のレコードは、利用可能なメタデータ、抽象的なその他の既存のコンテンツのみを備えています。

### 会話の横にある候補者のレビュー {/* #workspace-inbox */}

1. ワークスペース **Library → Inbox** を開くか、エージェントの保存環境カードで **受信トレイを開く** を選択します。 会話は、レビューキューの横に開きます。
2. **All projects** と **保留レビュー** をチェック: このキューには、プロジェクト全体で終わる候補が含まれています。 **Search references** を使用して、既存の候補を絞り込み、各タイトル、DOI、ソース、提案先を検査して受け入れます。
3. チェックされた候補の **Accept** または **Dismiss** を選択して、キューから削除します。 **Undo**は、レビューを終わらせるために却下された候補者を復元します。 受諾をしないようにします。
4. **Batch actions** を複数の候補に切り替え、現在のページで行を明示的に選択し、**選択済み** を検証し、**Accept** を選択します。 選択は現在のページに限定されます。 クエリやページの変更は、それをクリアします。 異なるセットを選択する前に、**Clear selection** または **Done** を使用してください。
5. **現在のプロジェクト** または **All references** で受け入れられたレコードを確認します。 受諾は書誌の記録を保存します; 不足しているPDFは取得しません。 完全な管理ビューまたは以前に解読されたレコードが必要な場合は、**文献で開く** を選択します。

<p className="example-label"><strong>実践例</strong> 2つのPRISMA候補のレビュー</p>

下記の会話は、 Codex 見るために PRISMA 2020 そして、 2009 ステートメントとメタデータを受信トレイに保存します。 DOIs をチェックした後、1 つの候補を却下し、**Undo** を使用して復元します。 キューは2つの候補から1つ、そして2つに渡します。

![受諾と却下行動と会話の横にある2つの保留候補](/img/open-science/v0341/inbox-review.webp)

**Batch actions** を有効にすると、両方のレコードを選択し、**選択: 2** をチェックし、**Accept** を選択します。

![選択された2つの明示的に選ばれた候補: 2](/img/open-science/v0341/inbox-batch.webp)

その後、**Inbox is clear** が表示されます。 **現在のプロジェクト** に切り替えて **2 リファレンス** を参照します。, **PDF は付属していません。** はマークされています。. PRISMA 2020 ステートメントの実際の出版物年は **2021** です。

![プロジェクトの許可されたレコードと、PDFが添付されていない](/img/open-science/v0341/inbox-accepted.webp)

### ジャーナルデータの表示 {/* #journal-attributes */}

**Library → Journals** は、ジャーナルのデータセットをソースと年でインポートし、参照の詳細と表のマッチング属性を表示します。 [ジャーナルデータセットと参照属性](journal-datasets.md) は、CSV とスクリーンショットをフルステップで確認します。

## チームで文献を共有する {/* #team-literature */}

1. デスクトップ版で[チームにログイン](providers.md#lab-account)します。ライブラリの **Team → All team literature** で文献を作成・編集し、階層化したコレクションに整理します。
2. 個人の文献を選び **Share to team library** を押します。識別子が一致したら **Fill missing fields** で空欄を補い、別の論文なら **Keep separate** を選びます。**Overwrite with my changes** の前に差分を確認します。

全員がダウンロードできます。書誌情報、処理済みの出典リンク、選択した PDF、補足資料、AI 概要がチームサーバーに送られます。PDF 内の注釈を事前に確認してください。読書状況、評価、個人メモ、Open-Science の注釈はローカルに残ります。

**Save to personal library** で個人用に保存するか **Link to project** でプロジェクトに関連付けます。補った書誌情報は **Sync local bibliographic details** で同期します。**Team trash** から復元できます。完全削除は全員に影響します。

[チームの雑誌データと引用スタイル](journal-datasets.md#team-styles)

## レコードの追加またはインポート {/* #add-or-import-a-record */}

**Add**を選択し、ソースを選択します。 PDF を選択すると、メタデータエディタが開きます。 **Import PDFs** を複数選択。

| エントリーフォーム | 入力 | 保存前にチェック |
| --- | --- | --- |
| 参照を追加 | 書体フィールドや DOI や PMID などの識別子 | v1.2.0 では、識別子が供給されるとタイトルが省略される場合があります。 生成されたタイトルを確認し、引用する前にメタデータを完成 |
| PDF を読み込む | ローカル PDF を 1 つまたは複数のローカル PDF | 各紙に対してメタデータを抽出する。 複数ファイル選択では、以下のバッチフローを使用します。 |
| 参考文献を読み込む | BibTeX、RISまたはNBIB | 有効な/無効なエントリ、宛先、識別子のマッチ |
| Import from Zotero | ローカルの Zotero 10 以降のライブラリーまたはコレクション | 一致する文献、対象コレクション、ローカル PDF を確認。[Zotero からのインポート](#zotero-import) |
| Search databases and import | キーワードまたは PubMed 検索式 | [PubMed 検索](#pubmed-search) |

### PubMed で文献を検索して取り込む {/* #pubmed-search */}

<p className="example-label"><strong>実例</strong> PRISMA の読書リストを作る</p>

1. **Library** で **Collections** 横の **New collection** から **PRISMA reading list** を作成します。**All references → Add → Search databases and import** を開きます。論文ファイルがなくてもキーワードから始められます。

   <Screenshot src="/img/open-science/v143/menu.webp" alt="Add メニューのデータベース検索" width={1440} height={1000} windowBounds={[787, 46, 312, 360]} href="/docs/img/open-science/v143/menu.webp" linkLabel="Add メニューのデータベース検索" />

2. **PubMed** を選び、次の検索式を入力して **Search** を押します。**Abstract** を開き、[Page ら（2021）](https://pubmed.ncbi.nlm.nih.gov/33782057/)の声明と [Akl ら（2024）](https://pubmed.ncbi.nlm.nih.gov/39562017/)の継続更新型レビュー向け拡張を比較します。結果は変化するので誌名と年を確認します。

   `PRISMA 2020 statement[Title] AND BMJ[Journal]`

3. 2 件を選択します。ページを移動しても選択は残ります。**Import to** で **PRISMA reading list** を選び、**Import 2 references** を押します。両方に **Already in this collection** が出たら画面を閉じてコレクションを開きます。

<Screenshot src="/img/open-science/v143/abstract.webp" alt="BMJ の 2 件と取り込み先の PRISMA コレクション" width={1440} height={1000} windowBounds={[350, 50, 740, 900]} href="/docs/img/open-science/v143/abstract.webp" linkLabel="BMJ の 2 件と取り込み先の PRISMA コレクション" />

この例では両方の **Attachment** が空です。全文は別途 **Find full-text PDF** で探します。登録済みなら **Add to this collection**、**In Trash** なら先に復元します。識別子の競合は取り込み前に確認します。

<Screenshot src="/img/open-science/v143/collection.webp" alt="保存した文献 2 件と空の Attachment 列" width={1440} height={1000} windowBounds={[248, 18, 1183, 342]} href="/docs/img/open-science/v143/collection.webp" linkLabel="保存した文献 2 件と空の Attachment 列" />

<ToolOperationGroup>
<summary>フォルダの選択したPDFをインポートする</summary>

### フォルダの選択したPDFをインポートする {/* #import-a-folders-selected-pdfs */}

1. 読書セットのPDFを選択します。 メタデータの抽出を待ちます。 検出された DOI は、バイブリグラフィフィールドを完了するために使用できます。 紙に対する結果をチェックします。
2. **Import to**の横に表示されている目的地をチェックしてください。 インポートを開始したライブラリビューから来ています。 **When identifiers match**では、以下の表からポリシーを選択します。
3. 各チェックボックスまたは**Select all**を使用して、このバッチを選択します。 **Show more** は、リストされたファイルを追加表示します。
4. **Import selected** を選択します。 全体的な進捗状況と各ファイルのステータスを読んでください。 失敗したファイルは、完全なインポートではありません。
5. 停止するには、**Stop** を選択し、**Stopping…** が解決するのを待ちます。 既にコミットされた参照は残っています; 機内での動作が終了する場合があります。
6. 停止後、残りのReadyファイルを選択し、**Import selected**を使用します。 失敗後に**Retry unfinished**をダイアログにすると、未完成のセレクションに使用します。 PDFのアップロードが中断されたら、特に新しいインポートを始める前に保持された参照を点検して下さい。
7. ダイアログが提供したときに **Done** または **Close** を使用して、宛先を開き、そのレコードと PDF を確認します。 インポート前の**Cancel**の放棄準備。

| 識別子マッチポリシー | 結果 |
| --- | --- |
| 既存の文献を再利用 | 別の伝記エントリを作成する代わりに、一致するレコードを再利用する |
| 別の文献として保存 | 後で比較し、レビューを複製するための異なるレコードを保持する |
| 空欄を補完 | 既存の/conflicting 値を保持している間欠落したフィールドを埋めます |

バッチは**Pending**、**Reading…**、**Ready**、**Importing…**、**Completed**、**Failed**または**Skipped**を示すことができます。 選択、メタデータの読みやインポート完了は別々の状態です。 アプリケーションが **PDF upload cancelled. The reference was kept.** を報告する場合、保存されたレコードの添付ファイルを確認してください。 アップロードをキャンセルすると、伝記エントリを削除しませんでした。

![インポートのための2つの実際のPRISMA PDF](/img/open-science/v0.27.0/02-pdf-batch-ready.webp)

**Reuse existing reference**では、タイトルやDOIを抽出したPDFは、まだ別のレコードを作成することはできません。 インポート後、各用紙を開き、タイトルとDOIを確認します。 [重複をマージする](#resolve-duplicates-and-recover-references)以前の正しい不一致。 **Completed**は輸入を、正確な同一証明確認しません確認します。

![完全なバッチとファイルごとの結果](/img/open-science/v0.27.0/03-pdf-batch-completed.webp)


</ToolOperationGroup>

<ToolOperationGroup>
<summary>完成した仕事を失うことなく、バッチを停止する</summary>

### 完成した仕事を失うことなく、バッチを停止する {/* #stop-a-batch-without-losing-completed-work */}

**Stop** リクエストは、現在の項目を終了することを可能にします。 すべての行を調べる: **Completed** アイテムは保持され、再び選択できません。 残りの**Ready**行を選択し、**Import selected**を使用して続行します。 失敗が**Retry unfinished**を暴露した場合, 再試行する前に、報告された原因を修正し、完了したレコードが複製されていないことを確認します.

![PDFのインポートを停止すると、完了した行が保持されます。](/img/open-science/local-todo-batch/09-pdf-import-stopped.webp)

**The reference was kept. Retry to finish adding its PDF.** と表示されたら、書誌情報は保存済みですが PDF の添付は未完了です。元の場所で PDF を開けることを確認し、**Retry unfinished** を選びます。再試行後は対象のコレクションで PDF を開き、内容を確認します。結果が不明な場合は再度インポートする前にライブラリを確認してください。


</ToolOperationGroup>

<ToolOperationGroup>
<summary>別の参照マネージャからバイブリグラフィーを持参</summary>

### 別の参照マネージャからバイブリグラフィーを持参 {/* #bring-a-bibliography-from-another-reference-manager */}

<p className="example-label"><strong>実践例</strong> 3つのマッチングポリシーでPRISMAレコードをインポート</p>

先物コレクションを最初に開くと、**Import references**と`.bib`、`.ris`、`.nbib`ファイルを選択します。 プレビューは、検出されたフォーマット、宛先、新規/既存の/スキャッピングされたカウントとマッチングレコードを報告します。 **View details** を拡張して、インポート前にタイトルや作者を調べます。 Bibliographic のインポートは PDF をダウンロードしません。

| おすすめ商品 | PRISMA ステートメントでチェックされた結果 |
| --- | --- |
| 別の文献として保存 | BibTeX が 1 つのレコードを作成しました。 重複し、一致するDOIグループが1つ含まれている |
| 既存の文献を再利用 | RISは1レコードを再利用し、ゼロ作成、スキップ、または失敗しました。 |
| 空欄を補完 | ザ・ザ・ザ・ザ・ザ・ザ・ザ・ザ・ザ・ザ・ザ・ザ・ザ・ザ・ザ・ザ・ザ・ザ・ザ・ザ・ザ・ザ・ザ・ザ・ザ・ザ・ザ・ザ・ザ・ザ・ザ・ザ・ザ・ザ・ザ・ザ・ザ・ザ・ザ・ザ・ザ・ザ・ザ・ザ・ザ・ザ・ザ・ザ・ザ・ザ・ [パブメッドNBIBレコード](https://pubmed.ncbi.nlm.nih.gov/19621072/) 追加 PMID `19621072` PMCID および PMCID `PMC2707599`; 既存のタイトルと5人のクリエイターが残っている |

**Import selected** をクリックし、**Import complete** を待ち、作成/再利用/スキャッピング/失敗を調べて、**Done** を選択します。 レコードの再開: インポートのカウントだけは正しいメタデータを確立しません。 空のフィールドを充填すると、全ジャーナルのタイトルを交換することなく、識別子と省略されたジャーナル名を追加できます。

![BibTeX は、明示的な重複ポリシーでインポートします](/img/open-science/local-todo-batch/02-bibtex-import.webp)

![NBIBの輸入は欠けているbibliographic分野を満たします](/img/open-science/local-todo-batch/05-nbib-fill-fields.webp)


</ToolOperationGroup>

## 識別子またはリンクから参照を追加する {/* #doi-link-import */}

**View examples** で DOI リンク、DOI、arXiv ID、PMID、PMCID の形式を確認します。各行の状態を見て、**Retry** でその行だけ再検索します。取り込み前に競合や無効な項目を絞り込みます。 失敗した情報源を確認します。Crossref に一致がなければ DOI を確認し、タイムアウトや利用制限なら時間を置いてその行だけ再試行します。


1. **Library → All references → Add → Add from identifiers or links**
2. 1行ごとに1つの識別子またはリンクを入力します。 サポートされている入力には、DOI、doi.orgリンク、arXiv ID、または抄録/PDFリンク、PMID、PMCID、公式PubMed/PMCの記事リンクが含まれます。 などの明示的な接頭辞を使用する `PMID: 19621072` パブフィードID 普通の出版社のURLは、このエントリでは受け付けていません。
3. 選択する **Find references**。 各バッチは最大 **100 non-empty lines**です。行数は重複を除く前に数えます。長いリストは分割してください。検索時に識別子が正規化され、同じ文献を示す入力がまとめられます。
4. 複数の入力で、結果を点検し、選ぶ **Review references**。 失敗したルックアップを解決したり、それらを残したりする。彼らは保存されていない。 。 **Import references**選択されたレコードを点検し、 **When identifiers match**、それから選ぶ **Import selected**.
5. 単一の入力のために、使用して下さい **Review reference details**メタデータのチェックや編集、重複ポリシーを選択し、選択する **Save** 代わりに。
6. 採用情報 **Import complete** そして、その作成/再利用/スキップ/失敗したカウントは、保存された参照を再開します。 **Reuse existing reference** 既存のメタデータを保持します。 レコードを比較した後にのみ、提供された別のポリシーを使用します。 PDFを別々に取得する **Find full-text PDF** または **ファイルを追加**.

<p className="example-label"><strong>作業例</strong> 重複レコードなしで2つのPRISMAステートメントをインポート</p>

これらの3行を貼り付けます。

```text
10.1136/bmj.n71
https://doi.org/10.1136/bmj.n71
PMID: 19621072
```

<Screenshot src="/img/open-science/v108/batch-input.webp" alt="バッチインポートダイアログでDUIとPubMedの入力をミックス" width={1280} height={720} windowBounds={[320, 206, 640, 310]} href="/docs/img/open-science/v108/batch-input.webp" linkLabel="バッチインポートダイアログでDUIとPubMedの入力をミックス" />

DOI と DOI のリンクは同じ論文を識別するので、ルックアップは BMJ の PRISMA 2020 ステートメントと PLoS の PRISMA 2009 ステートメントの 2 つの参照を返します。 タイトルと識別子をレビューでチェックします。

<Screenshot src="/img/open-science/v108/batch-review.webp" alt="2 件の PRISMA リファレンスを見直し、既存のレコードを処理する方法を選択します。" width={1280} height={720} windowBounds={[270, 16, 740, 688]} href="/docs/img/open-science/v108/batch-review.webp" linkLabel="2 件の PRISMA リファレンスを見直し、既存のレコードを処理する方法を選択します。" />

この例では、両方のレコードが既に存在しています。 チョイス **Reuse existing reference** 終了すると **0 Created, 2 Reused, 0 Skipped, 0 Failed**, 追加のコピーなしでライブラリを残します. 新しいライブラリは、選択したレコードを生成します。

<Screenshot src="/img/open-science/v108/batch-complete.webp" alt="完了したインポートは、2つの既存の参照を再利用します" width={1280} height={720} windowBounds={[270, 124, 740, 474]} href="/docs/img/open-science/v108/batch-complete.webp" linkLabel="完了したインポートは、2つの既存の参照を再利用します" />

バージョン付き arXiv リンクは、古いPDFリビジョンと異なる可能性のある現在のメタデータを解決します。 添付するPDFを比較します。 未解決の識別子については、入力と再試行を修正するか、bibliography-fileインポートを使用します。 メタデータの検索だけで、完全なテキストは取得しません。

## 研究概要を生成 {/* #study-overview */}

1. 利用可能な設定 **Main model** 。 **Settings → Model** プロバイダーの接続を確認してください。 抄録や読みやすいPDFで参照してください。
2. 詳細を見る **Paper overview** 選択する **Generate overview**。 世代が走る間参照を開いたまま保って下さい。
3. 結果を使用する前にソースラベルを読みます: **Based on abstract**, **Based on full text** または **Based on selected passages**。 5つのセクション カバー **Research question**, **Study population**, **Research methods**, **Main findings** そして、 **Study limitations**。 ソースからの不在情報はマークされます **Not reported in the available source**.
4. 原紙に対する重要なクレーム、数値結果、制限をチェックします。 抄録ベースの概観では、フルペーパーが読み込まれているとは限りません。
5. 文献を開き直すと、保存された概要を表示できます。 **Regenerate** ソースを変更するか、新しい概要が必要な場合。 結果は、現在のインターフェイス言語を使用します。その言語または根本的なソースの変更は、別の世代を必要とすることができます。

ソースを求められた場合は、要旨または読み取り可能な PDF を追加します。ブラウザーでは、処理に時間がかかると、概要の保存が完了する前にエラーが表示されることがあります。少し待ってから文献を閉じて開き直し、結果を確認してから再生成してください。結果がなければ、主モデルと提供元へのログインを確認します。保存済みでも読み取れない PDF は、利用可能な全文ソースにはなりません。

<p className="example-label"><strong>実例</strong> 単原子触媒の論文を要旨から読む</p>

**Add from identifiers or links** で DOI `10.1038/s41467-018-08136-3` を追加します。**Non defect-stabilized thermally stable single-atom catalyst** を開いて **Abstract** を確認し、**Generate overview** を選びます。この例では Codex の `gpt-6-astra` を使用し、PDF は添付していません。

<Screenshot src="/img/open-science/v108/study-overview.webp" alt="5項目、要旨に基づくソース表示、Codex モデルを含む保存済みの英語概要" width={2082} height={1239} windowBounds={[661, 200, 760, 664]} href="/docs/img/open-science/v108/study-overview.webp" linkLabel="5項目、要旨に基づくソース表示、Codex モデルを含む保存済みの英語概要" />

保存された結果には **Based on abstract** と表示されます。**Study limitations** の **Not reported in the available source** は、提供された要旨に研究の限界が記載されていないことを示します。研究に限界がないという意味ではありません。文献を閉じて開き直すと、再生成せずに保存済みの概要を読めます。


## 概観をマインドマップで読む {/* #overview-mind-map */}

1. **Paper overview** の **Based on abstract / Based on full text / Based on selected passages** を確認します。
2. **Text** から **Mind map** に切り替えます。同じ概観を再利用し追加のモデル要求はありません。分類は **Research question**、**Study population**、**Research methods**、**Main findings**、**Study limitations** です。
3. 話題または分類を選び、引用と出典を原摘要や該当 PDF ページで確認します。未報告の情報は否定的な結果ではありません。 狭いパネルでは選択した項目の直下に説明が表示されます。キーボードで選択したノードまで自動でスクロールします。
4. 拡大縮小し、**Export full overview as SVG** で全体を保存します。SVG の文字と出典を再確認してください。

旧概観には論文固有の話題がない場合があります。**Regenerate** は選択モデルで再生成します。表示切替と保存済み概観のエクスポートは再生成ではありません。

下図は同じ Lang 論文に PDF を添付した概覧で、**Based on selected passages** と表示されています。選択したテーマの出典は要旨です。テーマごとに出典を確認してください。

<Screenshot src="/img/open-science/v141/overview-mind-map.webp" alt="論文概覧のマインドマップと引用・出典" width={1440} height={1000} windowBounds={[340, 80, 760, 840]} href="/docs/img/open-science/v141/overview-mind-map.webp" linkLabel="論文概覧のマインドマップと引用・出典" />

## 複数の概要をまとめる {/* #batch-overviews */}

1. ライブラリで、選択します **1〜5つの参照** 抽象的または読みやすいフルテキストで。 開始前のメインの設定。概要生成は、そのモデルを使用します。
2. 選択する **More actions → Generate overviews** フォロー **Batch overviews**お問い合わせ 各行を調べるだけでなく、終了する数。
3. 選択する **Pause** 必要なとき。 進行中のリクエストを解決できるようにします。保存されたバッチは完了した作業を保持します。
4. 返品について **Batch overviews** 選択して下さい **Continue remaining** 中断後、または **Retry failed overviews** 報告された問題の解決の後で。 完了した結果が保存されます。
5. オープン **View details** 保存された行については、ソースラベルを確認し、元の重要なクレームを比較します。 完成した概要は、全文読書の証拠ではありません。

バッチが進んでいる間、ライブラリは開きます。 眺めを閉じると、さらにスケジューリングが一時停止します。戻ったら、完成した作品が残っています。 アイテムが使用可能な証拠が不足している場合は、再試行する前に抽象的または読みやすいPDFを追加します。 変更されたソースは新しい概要を要求できます。

![完全なバッチ概要と抽象に基づく研究概要](/img/open-science/v120/batch-overviews.webp)

## Zotero からインポートする {/* #zotero-import */}

Open-Science サービスと同じコンピューターで **Zotero 10 以降**を開きます。Zotero の **Settings → Advanced** で **Allow other applications on this computer to communicate with Zotero** を有効にし、Zotero を起動したままにします。ローカルインポートには Zotero アカウントやクラウド API キーは不要です。別の端末からブラウザーでアクセスしている場合、その端末の Zotero はインポート元になりません。

### 文献をプレビューして選択する {/* #zotero-preview */}

1. **Library → All references → Add → Import from Zotero** を開きます。
2. **All references** またはコレクションを選びます。親コレクションを選ぶと子コレクションも含まれます。**Search collections** で候補を絞れます。
3. このコンピューターに保存済みの PDF をコピーする場合は **Copy local PDF attachments** を選択します。クラウドにしかない PDF は先に Zotero で開いてダウンロードします。メタデータだけなら選択を外します。
4. **Preview Zotero library** を押し、タイトル、著者、日付、識別子を確認します。**New reference** と **Reuse existing** は処理予定を示します。**Needs review** や **Identifier conflict** の行は展開して確認してから選択します。
5. 一致する文献では **When identifiers match** から再利用、空欄の補完、別レコードとして保存を選べます。再利用では既存のメタデータを維持します。一つの項目が一致するだけで異なる論文を統合しないでください。
6. 選択数を確認して **Import N references** を押します。大きなライブラリーはコレクションごとに分け、1 回を 1,000 件以内にします。空のコレクションは **Import collections** で取り込めます。

<p className="example-label"><strong>操作例</strong> PRISMA の文献 2 件とローカル PDF を取り込む</p>

次のプレビューには、新規文献 1 件とメタデータ比較が必要な既存文献 1 件があります。一致内容を確認して両方を選び、既存文献は再利用しました。

![PRISMA 文献 2 件とローカル PDF を選択した Zotero インポートプレビュー](/img/open-science/v106/zotero-preview.webp)

### インポート結果を確認する {/* #zotero-result */}

**Import complete** を待ち、文献・PDF・コレクションの件数を確認して **Done** を押します。コレクションと添付ファイルを開き、PDF 内のタイトル、DOI、掲載情報を記録と照合します。Zotero のファイル関連付けをそのままコピーするため、別の掲載版や誤った PDF の関連付けは自分で確認する必要があります。

![文献 2 件、PDF 2 件、コレクション 1 件のインポート完了](/img/open-science/v106/zotero-complete.webp)

メタデータ、タグ、コレクション階層、出典リンクが取り込まれます。Zotero のメモや注釈は対象外で、後の変更も Zotero には同期されません。追加した文献を取り込むときは再度プレビューし、既存文献との一致を確認します。

PDF をコピーできなくても保存済み文献は残ります。Zotero 側でファイルを復元して **Retry PDFs** を押します。プレビュー後に Zotero の内容が変わった場合はプレビューを更新します。接続できない場合はバージョン、起動状態、ローカル通信設定を確認してください。インポートの繰り返しでは接続問題は直りません。

## Inboxの証拠のレビュー {/* #review-inbox-evidence */}

<p className="example-label"><strong>実践例</strong> 3つのPRISMA候補のレビュー</p>

候補者のタイトルまたは**View details**を開きます。 プロバイダー、ソースリンク、DOI/その他識別子を調べ、発行者と年、著者の注文と出版物を比較します。 **Accept**はライブラリにそれを促進します。 **Dismiss** は、レビューキューから削除します。 バッチアクション前の行選択をチェックします。

![3つの本物PRISMAの候補者はレビューを待っています](/img/open-science/prisma-walkthrough/04-inbox-three-papers.webp)

この例では、個別に3つの候補が受け入れられ、受信トレイはクリアになりました。 プロバイダーのマッチは、バイブリグラフィカルなバリデーションを完了しない、スタートレコードです。 2020文の出版物年は**2021**です。 2つの2009紙は、異なるDOIと著者リストを持っています。

## メタデータの検査と修正 {/* #inspect-and-correct-metadata */}

v0.33.3 から、Crossref メタデータ補完も、ソースが 1 つを供給するときに抽象的なインポートをします。 **要約**を完成後、元のレコードにインスペクトします。 これは、欠落した抽象的な生成や完全なテキストを取得しません。

参照を開き、**More actions → Edit metadata** を開きます。 **Complete metadata** を使用する前に現在の値を確認します。これは、純粋にローカル編集ではなく、ルックアップを実行します。

識別子が競合するので、保存が拒否された場合、現在の参照を再オープンし、その比較を行います。 DOI, , PMID、元の出版物が付いている arXiv ID および他の識別子。 異なる作品から識別子を結合したり、識別子を単に削除したりして保存を強制したりしないでください。 意図したレコードを修正し、再び保存し、変更を確認するためにそれを再開します。 作業中に別のクライアントが編集した場合、再試行する前に最新の保存状態と比較します。

![保存された組織権限フィールドを再オープン](/img/open-science/v0.27.0/04-organization-author.webp)

| フィールド/コントロール | 入力および効果 |
| --- | --- |
| 文献タイプ | 文献の種類を選択します。:記事、レビュー、プリプリント、書籍、データセットおよび他のサポートされている種類 |
| タイトル | 必須; 公開されたタイトルを保持する |
| 年/出版物 | 出版年およびジャーナル/容器; タイトルに埋め込まれた年は異なる場合があります |
| 詳細設定 | ボリューム、問題、ページ、パブリッシャー、場所、エディション |
| クリエイターの追加 / クリエイターの削除 | 作成者の行を草案に追加または削除する |
| 著作者の役割 | 著者、編集者、または翻訳者を選択して、ソースにマッチします。 |
| 名 名 名 名 名 名 名 | お名前と家族名を入力してください |
| 名 名 名 名 名 名 名 名 名 | 組織名を入力してください。 発明された人名に分割しない |
| 識別子を追加 | タイプおよび価値: DOI、PMID、PMCID、ARXIV、ISBN、ISSNまたはその他 |
| DOI/ISSN、等のために優先される。 | そのタイプ内で優先する識別子を選択します。 選択は、すべてのタイプのグローバルフラグではありません。 |
| 識別子を削除 | ドラフト識別子行を削除します。 |
| URL / アブストラクト | ソースアドレスとバイブリグラフィス要約 |
| 保存 | Persist の有効な編集 |
| キャンセル/閉じる | 草案を破棄 |

<p className="example-label"><strong>実践例</strong> PRISMAグループを組織の作者として保存する</p>

**PRISMAグループ**を追加するには、**Add creator → Creator role: Author → Name type: Organization**を選択し、フルネームと**Save**を入力します。 記録を再開し、組織が4人の個人的な作者に従うことを確認して下さい。 生成された引用を [出版社の著者リスト](https://journals.plos.org/plosmedicine/article?id=10.1371/journal.pmed.1000097) と比較します。

![APA 参照は組織の作者を維持します](/img/open-science/v0.27.0/05-organization-citation.webp)

v0.30.2 は、PubMed の作者の名前の解析を修正しました。例えば、姓、イニシャル、サフィックスなどです。 メタデータをインポートまたはコンパイルする際に、クリエイターのフィールドを調べ、リンクされたソースに対する生成された引用を調べます。 既に保存したメタデータをライブラリに書き換える更新をインストールすることを想定しないでください。

## スマートコレクション {/* #smart-collections */}

**New collection** で **Smart collection** をオンにすると、ライブラリのレコードを明示的なルールからスクリーン化します。 **Scope**(すべての参照、プロジェクト、またはコレクション)を選択し、必要な**Inclusion criteria**とオプションの**Exclusion criteria**を追加し、証拠と更新オプションを選択します。 通常のコレクションの説明とは異なり、スマートコレクションの説明はモデル評価のためのコンテキストを提供します。

**Settings → Model → Classification models → Smart collections** を最初に構成します。 この機能はデフォルトモデルがありません。 **Included**、**Needs review**、**Excluded**、**Not evaluated**は、マッチした、不確実性、拒否された、および評価されたレコードを区別します。 **Evaluation details** を開き、**Include** または **Exclude** を選択する前に実際のソースを確認します。 マニュアル決定は、モデルの決定を復元するまでの更新を生き残ります。

**Trial run (up to 20 references)**は結果を保存します。 **Live rule preview**は、保存せずにドラフトを評価します。 **Update automatically** は、選択したスコープのレコードの新規または変更に適用されます。 オプトインで分類コストを削減できます。 図書館の外に新しい紙が見つかりません。 検索から [説明されたスクリーニングワークフロー](../workflows/screen-literature.md) をフォローして、レビューされたエクスポート.

ランニング中、オープン **Screening process** 進捗状況を調べ、利用する **マウス/リズメ分析** 休止・継続 ルールの変更、紙や保存後の進捗状況は、以前の実行を非推奨にすることができます。 **結果に戻る**は決定リストに戻ります。 **Project**と**コレクション**スコープマーカーは、ソースタイプとソースへのリンクを区別します。 複数のユーザー共有権限ではありません。

### 審査終了 不要 不要 {/* #abandon-screening */}

**実行を放棄**は、舗装または中断された評価の横に提供される場合、それを選択して確認をお読みください。 確認は完了した結果を保持しますが、再開から実行するのを防ぐことができます。 紙を削除したり、コレクションを空にしたりすることはありません。 一時的な休憩だけが必要なときは、**マウス/リズメ分析**を使用してください。

自動更新が有効になった場合、新しいレコードまたは変更されたレコードは新しい評価をトリガーできます。 1つの実行を放棄すると、**Update automatically**をオフにしません。 [自動モード](approval-modes.md#library-auto) を参照して、定期的なライブラリ承認の動作を確認します。

## 採択された記録を整理する {/* #organize-the-accepted-records */}

**New collection**と**Smart collection**オフで普通のコレクションを作成し、**Name**とオプションの**Description**を埋め、その後**Create collection**. 説明は、エージェントのコンテキストではなく、組織的なテキストです。 退会/解散は、ドラフトを破棄します。 すべての参照でレコードを選択し、**Add to collection** または **Add to project** を使用します。 選択は操作の後で取り除きます; 別の宛先を追加した場合、再選択します。

詳細ビューでは、プロジェクトとコレクションのチェックボックスがリンクを表示します。 **Manage Tags** は組織タグを追加します。 テーブルのワンツーファイブスターの評価は、自動証拠品質スコアではなく、あなたのアノテーションです。 **Clear selection**は変更されていないレコードを残します。

| テーブル制御 | スコープ |
| --- | --- |
| 文献を検索 | タイトル、クリエイター、出版物、識別子、抄録およびメモを含む文献分野 |
| 文献を並べ替え | 表示される注文を選択します。 |
| フィルター | 利用可能なタイプ、年、タグ、全文条件で絞り込む |
| カスタマイズ | 表示された列を選択/注文する |
| 1ページあたりの文献数 | 25、50または100行 |
| 列チェックボックス / 全て選択 | 利用可能なバルクアクションのターゲットを設定する |
| エクスポート | 選択されたバイブリグラフの記録を輸出して下さい; すべてのPDFを自動的にパッケージしません |

ライブラリの総数は、現在の検索/フィルタ結果に依存しています。 バッチアクションの前に表示されたビューと選択数を読みます。 小さなフィルタリング結果はレコードが削除されたという意味ではありません。

レコードを隠す前に、検索とフィルタをクリアすると消えました。 プロジェクト/コレクションのリンクは、各目的地の独立したメタデータバージョンを作成していません。

## 完全なテキストの追加と読み込み {/* #add-and-read-full-text */}

**Find full-text PDF**は、該当する公共プロバイダをチェックします:欧州PMC / PMC、OpenAlex、UnpaywallおよびarXiv。 利用可能な識別子と構成された連絡先/認証は、アプリケーパビリティを決定します。 ソース、バージョンラベル、URL を **Add attachment** の前にチェックします。 出版社から取得できない場合、Open-Science は同じ論文を公式のオープンアクセスミラーで探せます。PDF の版を確認してください。

<p className="example-label"><strong>実践例</strong> 出版社PDFをPRISMA 2020レコードに添付</p>

**Add attachment**がソースが見つかったら、公開されているPDFをパブリッシャーからダウンロードし、同じレコードで**Add PDF**を使用します。 付属のPDFを開き、そのタイトルとDOIをパブリッシャーレコードと比較します。 この例では、**プレビューprisma-2020-statement.pdf** は、PRISMA 2020 紙: **806.1 KBと15ページ** のマッチングを示しています。

![著名な出版社 PDF](/img/open-science/prisma-walkthrough/10-publisher-pdf-preview.webp)

ソース結果は保存された添付ファイルではありません。 付属のPDFはエージェントの読み込みの証明ではありません。 **Read with agent** は、その後のリクエストに対してコンテキストを供給します。 Composer `@` リファレンスは、すべての論文のフルテキストの自動含入ではなく、コレクションの助成金検索範囲を、正確なレコード、プロジェクトライブラリ、またはコレクションを選ぶことができます。 PDF読書制御は[プレビュー](previews.md)にあります。

パブリックコピーが見つからない場合は、チェックされたメタデータを保持し、適宜利用可能なローカルPDFを適切に使用してください。 背景の検索/ダウンロードタスクは、一時停止後現在の、再開、レビュー、およびキャンセル制御を公開することができます。 キャンセルは、以前のアイテムが元に戻っていることを意味するものではありません。

<ToolOperationGroup>
<summary>バッチで全文を取得し、後から再開</summary>

### バッチで全文を取得し、後から再開 {/* #retrieve-full-text-in-batches-and-resume-later */}

1. ライブラリの意図したレコードを選択し、選択の**More actions → Find full-text PDF**を開きます。
2. 検索開始後、必要に応じて**Pause**を選択してください。 タスクが一時停止する前に、現在の項目が終了します。
3. **チェック** と **Pending** を確認し、**Continue search** を選択します。 パネルを閉じた後、**Background tasks → Open**を介して同じタスクに戻ります。
4. アイテムを選択し、**Add selected**をクリックする前に、各候補のソースと警告を確認します。
5. ダウンロードは一時停止と**Continue download**にも対応しています。 最終的な**追加 / 失敗 / スキップ**の状態を点検し、首尾よく加えられた付属品を再開して下さい。
6. 不要なレビュー準備タスクを破棄するには、**Background tasks**で**Remove task**を使用します。 削除後、タスクがなくなり、その参照と添付ファイルがまだ開いていることを確認します。 タスクを削除しても削除しません。

![保留記録を保持する現在の項目の後に一時停止を検索する](/img/open-science/priority-completion/14-literature-batch-paused.webp)

悪用された検索は、そのチェックとペンディングレコードを保持します。 タスクを継続または再開した後、最終カウントと各アイテムの結果を調べます。 PDF 添付ファイルの表示と成功は別々の結果です。

![背景タスクから完了した5レコード検索を再開](/img/open-science/priority-completion/15-literature-batch-resumed.webp)


</ToolOperationGroup>

<ToolOperationGroup>
<summary>ソースが存在しますが、PDF は追加できません。</summary>

### ソースが存在しますが、PDF は追加できません。 {/* #a-source-exists-but-the-pdf-cannot-be-added */}

**PDF could not be added**では、ソースのサインイン要件、リンクの有効性、表示サイズ制限、および現在のプロキシ/DNS構成を確認します。 再試行メカニズムとして重複する参照を作成することを避けて下さい。

全文のダウンロードでアドレス検証エラーが出た場合は、[プロキシのトラブルシューティング](troubleshooting.md#full-text-proxy)を参照してください。v1.0.7 以降は設定済みのプロキシによる Fake-IP DNS に対応しています。アドレス検証は無効にしないでください。正当に入手したコピーがある場合は **Add files** で追加し、タイトル、DOI、ページ数を確認します。


</ToolOperationGroup>

## 書式とコピー引用 {/* #format-and-copy-citations */}

**More actions → Citation** を開きます。 **Citation style**を選択し、参照とテキストの形式を調べ、必要に応じて**Copy reference**、**Copy in-text citation**、**Copy BibTeX**または**Copy RIS**を選択します。 再使用する前に、名前、年、句読点およびDOIをソースにチェックします。 対応する表現は不完全なレコードを修復しません。

**Manage citation styles…**はスタイル管理を開きます。 バンドルセットには、APA、MLA、シカゴの作者、バンクーバー、IEEE、ネイチャー、AMA、Harvardが含まれます。 **Preview**はスタイルサンプル、**Browse styles**は外部スタイルカタログを開き、**Import CSL**はローカルスタイルファイルをインポートします。 PLOS CSL のインポートとそのアプリケーションは、以下に検証されます。 コピーとエクスポートは、別の操作です。 伝記を移動するときに両方をチェックしてください。

<ToolOperationGroup>
<summary>ジャーナルスタイルをインポートした後、実際の引用を確認してください</summary>

### ジャーナルスタイルをインポートした後、実際の引用を確認してください {/* #check-a-real-citation-after-importing-a-journal-style */}

<p className="example-label"><strong>実践例</strong> PLOSの引用スタイルをPRISMAレコードに適用します</p>

**Library → Settings → Import CSL**では、[CSLスタイルリポジトリ](https://github.com/citation-style-language/styles/blob/master/plos.csl)から独立した`plos.csl`ファイルを選択します。 この例では、**Imported styles** はゼロから1つに増加し、**公立科学図書館** を示しました。 PRISMA レコードの **Citation** パネルに戻り、**Citation style** でそのスタイルを選択します。 番号付き参照と`[1]`のテキスト引用をチェックします。 スタイル管理プレビューでは、サンプル記事を使用します。 引用をコピーする前に、実際の記録を調べてください。

![実際のPRISMAレコードに適用されるPLOSスタイルをインポート](/img/open-science/v0.27.0/06-imported-csl-citation.webp)


</ToolOperationGroup>

<ToolOperationGroup>
<summary>引用符をコピーするか、再使用可能なレコードをエクスポートする</summary>

### 引用符をコピーするか、再使用可能なレコードをエクスポートする {/* #copy-a-citation-or-export-reusable-records */}

<p className="example-label"><strong>実践例</strong> コピー&ラウンドトリップPRISMA引用レコード</p>

4つのシテーションのコピー ボタンはクリップボードに異なった表現を書きます。 意図したエディタに貼り付け、パネルを離れる前に結果を検査します。

| ボタン | 結果はPRISMA 2009のために点検しました |
| --- | --- |
| 参考文献をコピー | APAは、4人の個人作者、PRISMAのグループ、年およびDOIを保持しました |
| 本文中の引用をコピー | `(Moher et al., 2009)` |
| BibTeXをコピー | サインイン `@article` 括弧で囲まれた組織の作者へのエントリ |
| RISをコピー | とりあえず `TY  - JOUR` 著者、タイトル、年、DOI フィールドでレコード |

![実際のPRISMAレコードのシテーションコピーコントロール](/img/open-science/local-todo-batch/01-citation-copy.webp)

ファイルのシテーションを閉じ、必要なテーブル行を選択し、**Export → BibTeX**または**RIS**を選択します。 システム保存ダイアログの場所を選択し、**Saved**を待ちます。 これらのファイルは、PDFアタッチメントバンドルではなく、バイブリグラフレコードが含まれています。 保存したファイルを**Reuse existing reference**でテストコレクションにインポートし、マッチ数を確認します。 PRISMAファイルがエクスポートされ、別のレコードを作成せずに既存のDOIを再使用しました。

BibTeX は、ここの年と月を格納するので、その往復は `2009-7` を返す; RIS は `2009-07-21` を保持しました。 メルジング時に日付精度をチェックします。 Plain RIS の作者フィールドは、別の管理者に別の組織名タイプを保持しない場合があります。 その区別が重要であるとき輸入された作成者の編集者を点検して下さい。


</ToolOperationGroup>

## CSV へのバイブリグラフメタデータをエクスポートする {/* #bibliography-csv */}

CSV を使用して、スプレッドシートで参照リストを確認または共有します。 これは、添付ファイル、スクリーニング決定、個人的なメモのみ、バイブリグラフフィールドをエクスポートします。 引用マネージャのインターチェンジファイルが必要な場合は、BibTeXまたはRISを使用してください。

1. オープン **Library**意図したプロジェクトまたはコレクション。 必要な参照を選択します。 クロスページ選択は、表示されたページよりも多く含めることができます。選択した数を確認し、不要なレコードを除外します。
2. 選択する **More actions → Export → CSV**お問い合わせ プロジェクト全体またはコレクションについては、エクスポートアクションを使用して選択します **CSV**.
3. デスクトップ保存ダイアログまたはブラウザのダウンロードフローでファイルを保存します。 エクスポートが終了するのを待ちます。 キャンセルされた保存はファイルを生成しません。
4. CSVをスプレッドシートにUTF-8として開く 選択で行数を比較し、ライブラリに対するタイトル、作者、識別子をチェックします。 空のフィールドは、検証されていないメタデータが不足していることを意味します。

16列の名前は、インターフェイスの言語で英語にとどまります。

```text
item_id, title, authors, year, item_type, publication, volume, issue,
pages, doi, pmid, pmcid, arxiv_id, url, abstract, language
```

![ライブラリのBibTeXとRISと一緒に提供されるCSVエクスポート](/img/open-science/v121/library-csv.webp)

## 重複を解決し、参照を回復する {/* #resolve-duplicates-and-recover-references */}

<p className="example-label"><strong>実践例</strong> 添付ファイルでPRISMAレコードをマージして復元</p>

<ToolOperationGroup>
<summary>1つのレコードとその添付ファイルを保持する</summary>

### 1つのレコードとその添付ファイルを保持する {/* #keep-one-record-and-its-attachments */}

1. **Duplicates → Review duplicates** を開きます。 ビューは、現在のコレクションだけでなく、アクティブなライブラリレコードをスキャンします。
2. **Keep reference** では、検証済みの ID でレコードを選択します。 DOI、作成者、添付ファイル数、日付を比較します。 **Show all fields**は、対立したビューで隠されているフィールドを明らかにします。
3. 各競合フィールドで、ソースを選択します。 PRISMA BibTeX比較では、`2009-7`上の完全な`2009-07-21`公開日を選択します。 他のレコードから空のフィールドを埋めることができます。
4. **After merging** とその添付ファイル、コレクション、プロジェクト数を読みます。 それから**Merge references**を選んで下さい; **Cancel**はレコードを別々に残します。
5. 生存者を再オープンし、メタデータ、リンク、PDF コンテンツを検証します。 **Merged duplicate** としてゴミ箱にマージアウトレコードが現れます。

![生存者と競合する出版物の日付を比較する](/img/open-science/local-todo-batch/03-merge-bibtex.webp)

そのタイトルの代わりに抽出されたファイル名を持つPDFは、重複したグループを入力することはできません。 発行者レコードを使用してタイトルとDOIを修正し、マッチンググループを確認します。 合併後、保持されたPDFが開き、コレクション/プロジェクト協会がまだ存在していることを確認します。

![合併されたレコードは、PDFおよび組織リンクを保持します](/img/open-science/local-todo-batch/06-merged-attachment-links.webp)


</ToolOperationGroup>

<ToolOperationGroup>
<summary>誤って削除された参照を復元する</summary>

### 誤って削除された参照を復元する {/* #restore-an-accidentally-removed-reference */}

行の **More actions → Move to Trash** を使用します。 アクティブなライブラリ、プロジェクト、およびコレクションビューから消えます。 **Trash**では、タイトルまたは識別子で検索し、行メニューを開き、**Restore**を選択します。 編集、プレビュー、またはエクスポート前の復元: これらの制御はゴミ箱で無効になっています。 元のプロジェクトとコレクションを再オープンし、復元されたリンクを確認します。 この例では、PRISMAレコードの復元はPDFと3つのリンクをすべて保持しました。

![ゴミ箱のメニューから参照を復元する](/img/open-science/local-todo-batch/07-trash-restore.webp)


</ToolOperationGroup>

<ToolOperationGroup>
<summary>永久に不要な重複を削除</summary>

### 永久に不要な重複を削除 {/* #permanently-remove-an-unwanted-duplicate */}

ゴミ箱では、**More actions → Delete permanently**を選択し、確認をお読みください。 **Cancel**は行を保存します。 確認は、選択した参照とメタデータを削除します。 未共有の添付ファイルが後からクリーンアップされます。 過去の出力は保存され、検索インデックスは別々に期限が切れるので、これは安全な消去ではありません。 削除する前に必要なものをエクスポートします。

削除後、選択したレコードがゴミ箱を残し、保持された参照が添付ファイルでまだ開いていることを確認してください。 収集リンクを削除し、記録をゴミ箱に移動し、永久に削除すると、異なるスコープがあります。

![精密な永久削除の規模を読んで下さい](/img/open-science/local-todo-batch/08-reference-delete-scope.webp)


</ToolOperationGroup>

## 添付ファイルの変更と同時編集 {/* #attachment-changes-and-concurrent-edits */}

添付ファイルを取り外す前に、削除確認を読んで、対象となるファイル/バージョンを確認します。 利用可能なバージョン履歴を使用して、以前の添付ファイルバージョンを調べます。 PDFを取除き、その参照をゴミ箱に移動し、参照を永久に削除することは異なるスコープを持っています。 保留中の会話証拠は、クリーンアップを制限することができます。

エディタが開いている間、別のクライアントがコレクションを変更した場合、ストール保存は拒否できます。 最新のコレクションを再オープンし、意図した変更とその状態に対する再試行で保存された値を比較します。 保存後のリフレッシュまたはクリーンアップエラーは、自動的に保存が失敗するという意味ではありません。アクションを繰り返す前に、現在のレコードを調べます。


ソース: [バッチ輸入](https://github.com/aipoch/open-science/blob/v0.27.0/src/renderer/src/pages/literature/LiteraturePdfBatchImportDialog.tsx)、[メタデータエディタ](https://github.com/aipoch/open-science/blob/v0.27.0/src/renderer/src/pages/literature/LiteratureMetadataEditor.tsx)、[添付ファイル履歴/削除](https://github.com/aipoch/open-science/commit/f4a82d4a)、[同時編集](https://github.com/aipoch/open-science/commit/dbb9560a)。

## PDF読書ノートを保って下さい {/* #keep-pdf-reading-notes */}

リファレンスのPDF添付ファイルを開き、注釈、ページ質問、ドキュメントノートに**Notes & Annotations**を使用します。 同じライブラリファイルバージョンでは、プロジェクトとセッション間でこれらのメモを共有しています。 **Library** をグローバル検索で見つけ、**Show annotation source** を選択して PDF に戻します。 手順とエクスポートについては、[PDFの注釈と文書のメモ](pdf-notes.md) を参照してください。

## バッチアクションのロードされたページを選択 {/* #loaded-page-selection */}

ライブラリまたは受信トレイで選択したすべてのチェックボックスを使用して、そのビューに既に読み込まれたレコードを選択します。 選択されたカウントと表示された行をチェックして、バッチアクションを選択します。 このチェックボックスを選択すると、読み込まれた行で選択を置き換えます。 選択をクリアする。

追加のマッチングライブラリレコードが存在する場合、別々の**Select all matching references**アクションは、ロードされたページを超えて選択を拡張することができます。 使用する前に、合計およびアクティブなフィルタを調べます。 このページのチェックボックスだけではこれを行うものではありません。 **Clear selection** を使用して、再度起動します。 レコードを選択すると、そのアクションを選択するまで、受信トレイの候補やエクスポートファイルを受け入れません。

<p className="example-label"><strong>実例</strong> PRISMA 3件の確認</p>

1. **All references** の **Add → Import references** から <ExampleDownload path="/examples/prisma/reading.ris">reading.ris</ExampleDownload> を開きます。3件と識別子の一致を確認し、**Import selected** を選びます。登録済みなら省略します。
2. 先頭を選び、最後の行かチェック欄を Shift クリックします。Ctrl または ⌘ で個別に切り替えます。右クリックして件数を確認し、**Copy** でタイトル、DOI、整形済み文献をコピーするか **Export** を選びます。Esc でメニューを閉じ、再度押すと選択を解除します。

   <Screenshot src="/img/open-science/v145/select.webp" alt="文献3件の右クリックメニュー" width={1440} height={1000} windowBounds={[254, 8, 1172, 581]} href="/docs/img/open-science/v145/select.webp" linkLabel="文献3件の右クリックメニュー" />

3. 3件を右クリックし **Find full-text PDF** を選びます。合計と確認待ち、完了、スキップ、保留、失敗の件数を見ます。図では3件が確認待ちです。一部の出典が使えなくても他を確認できます。追加後に PDF を開きます。**Retry** は対象の失敗分のみ、**Search again** は新規検索です。

   <Screenshot src="/img/open-science/v145/batch.webp" alt="確認待ちの PDF 候補3件" width={1440} height={1000} windowBounds={[303, 168, 834, 664]} href="/docs/img/open-science/v145/batch.webp" linkLabel="確認待ちの PDF 候補3件" />

## 失敗したスマートコレクションのバッチを再開 {/* #smart-collection-retry */}

スマートコレクションの評価が失敗したバッチで停止する場合、提供された再試行を使用する前に、エラーと残りの進捗状況を調べます。 v0.37.0から、完成した評価作業を維持しながら、失敗したバッチを再開します。 その再試行のために変更されていないスコープと基準を保持し、含まれたレビュー、結果の除外が必要です。 中断された評価を回復するために重複したコレクションを作成しないでください。

## 引用グラフを見る {/* #citation-discovery */}

1. **Library**で紙を開けます。 **引用文献の探索**では、**参考文献**または**引用している文献**を選択し、**リスト**から**Citation graph**に切り替えます。 オリジナルの紙のタイトルと識別子を確認してください。
2. ソースを選択します。: **Europe PMC**、**OpenCitations · Index v2**、**OpenCitations · SKG-IF**。 デフォルトはヨーロッパPMCです。 情報源と関連性は異なる。
3. **All**、**参考文献**または**引用している文献**を使用して、グラフをフィルタリングします。 引用紙から引用紙に矢印が点在します。 **論文リスト**のノードまたは行を選択して、詳細を確認します。
4. **Set as center** を選択して、関連する論文を探します。 **Back**はあなたの探査を逆転させます; **Original paper** は起動レコードに戻ります。 グラフセンターの変更は、ライブラリレコードを交換しません。
5. **受信箱に追加** は、保存したい候補者に使用し、受信する前に Inbox で確認します。 これは、その完全なテキストではなく、候補レコードを保存します。

グラフは、ロードされた結果を表し、完全な引用符ではありません。 空のグラフや部分的なグラフを解釈するときに表示されたソースとカバレッジ通知を使用します。 外観が利用できなくなった場合は、後で再試行するか、別の適切なソースを選択します。 引用リンクは、ある論文が他の主張をサポートしていると確立していません。

![引用グラフを見る](/img/open-science/v1.3.1/citation-graph.webp)

## ファイルと補足資料を取り込む {/* #supplementary-materials */}

PDF または対応する文献目録ファイルを文献庫にドロップし、取込結果を確認します。補足資料は文献の詳細から **Find supplementary materials** で探します。ダウンロード前に出典、論文との関係、ファイル名、ライセンスを確認してください。検索先は Figshare、DataCite、Europe PMC です。リンクが見つかったことも検索結果が空であることも、補足資料をすべて確認できた保証にはなりません。

添付ごとの進捗を確認し、アーカイブでは展開するファイルを選びます。完了後、形式に対応したプレビューで開きます。Word も対応しています。本文と補足資料を区別し、保存済みの内容を確認してから失敗したダウンロードだけを再試行します。

## 撤回・訂正通知を確認する {/* #publication-checks */}

1. 有効な DOI が一つある文献で **More actions → Retractions and corrections** を開き、**Check now** を選びます。再確認は **Check again**、エラー後は **Retry** を使います。
2. DOI が Crossref に送信されます。通知の種類、出典、日付、DOI リンクを読み、通知本文を確認してから文献の扱いを判断します。
3. 保存結果の **Last checked** を確認します。パネルを開き直すだけでは新しい照会は行われません。

**No related notices found** は照会で通知が返らなかったという意味です。論文に問題がない保証ではありません。Crossref の収録範囲は不完全で、確認しても書誌情報や選別判定は書き換わりません。更新に失敗した場合は、前回成功時の日付を確認し、後で再試行します。

![保存された Crossref の結果と Last checked の日時](/img/open-science/v105/publication-check.webp)

## 読書状況を記録する {/* #reading-status */}

読書状況は自分で設定します。PDF を開く、添付する、Agent に読ませるといった操作では、自動的に既読にはなりません。

1. 列が非表示なら **Customize** で **Status** を表示します。行の状態、または文献詳細の **Reading status** を開きます。
2. **Unread**、**Reading**、**Read** を選びます。未設定の記録は **Unread** です。
3. 一括変更は対象行を選び、**Set reading status** を使います。選択件数を確認し、読み込み済みのページ以外も含める場合だけ[一致する全件を選択](#loaded-page-selection)します。
4. **Filters → Reading status** で絞り込みます。状態変更後に行が消えた場合は、フィルターを解除して確認します。

状態はプロジェクトやコレクションでも同じ文献に共有されます。スマートコレクションの判定や証拠の質とは別の情報です。保存に失敗した場合は、現在の状態を確認してから再試行してください。

![Reading status による文献の絞り込み](/img/open-science/v105/reading-filter.webp)

## 個人メモから論文を探す {/* #personal-note-search */}

1. 文献一覧の **Customize** を開き、**Notes** 列を表示します。
2. 論文の **Notes** セルに短いメモを入力し、**Enter** を押すか入力欄から移動して保存します。
3. **Search references** にメモの特徴的な語句を入力します。現在のコレクション以外も探すには **All references** を選び、必要に応じて他のフィルターを解除します。

<p className="example-label"><strong>操作例</strong> 次回の研究室ミーティングで読む論文を探す</p>

PRISMA 2020 の文献に **Discuss at next lab meeting.** と保存すると、タイトルにない **lab meeting** で検索できます。検索欄を空にすると一覧に戻ります。

![保存した個人メモから PRISMA 文献を検索した結果](/img/open-science/v106/personal-note-search.webp)

対象は Library に保存した個人メモです。ウェブ検索や Zotero メモのインポートではなく、[PDF 注釈検索](pdf-notes.md)とも別の機能です。
