---
title: ".science 研究パッケージ"
description: "そのファイルと証拠でセッションをエクスポートし、別のプロジェクトで研究記録をインポートし、検査します。"
last_update:
  date: '2026-12-17'
---

import Screenshot from '@site/src/components/Screenshot';

import ExampleDownload from '@site/src/components/ExampleDownload';

# .science 研究パッケージ {/* #science-research-packages */}

**.science** は会話の分岐、ファイル、証拠を引き継ぎます。読み取り専用で取り込み、デスクトップ、ローカル Web または [CLI/MCP](#cli-package-transfer) の **Fork** で作業用コピーを作成します。

## 共有するものを選ぶ {/* #choose-what-to-share */}

| 受取人が必要とするもの | 用途別輸出 |
| --- | --- |
| 会話テキストを読み、編集する | [会話 PDF または Markdown](sessions.md). |
| 選択した元のファイルを使用する | [ファイルのダウンロードまたはアーティファクトZIP](files.md). |
| 会話ブランチ、ファイル、エビデンスを一緒に調べる | とりあえず `.science` 研究のパッケージ。 |

パッケージには、アップロードされた研究資料、会話テキスト、生成された結果を含むことができます。 コンテンツをシェアする前に確認します。 それは独立したコピーです:ローカルの作業を削除しても、既に他の人に送られたパッケージを削除しません。

Side Chatの会話、プライベート[読書ブックマーク](bookmarks.md)、およびそのノートはパッケージから除外されます。 受信者が保存したレポートやエクスポート前に会話に必要としている情報を入力します。

## 受信者のバージョンをチェックする {/* #package-compatibility */}

**v0.33.0**でエクスポートされたパッケージには、`ro-crate-metadata.json`の**RO-Crate 1.1の特長**メタデータが含まれています。 ファイル名、メディアの種類、関係など、最終的なエクスポートされたスナップショットと選択した不変なファイルについて説明します。 再エクスポートは、新しいスナップショットの参照を再構築します。

これらの新しいエクスポートを開くには、**v0.33.0 以降対応リーダー** を使用します。必要な `ro-crate` 機能が宣言されます。 インポートする前に、古い受信アプリを更新します。 メタデータのリネームや削除は、互換性の修正ではありません。 移行せずに、古いパッケージを既存のパッケージが読みやすくなります。

補足ファイルがある場合は受け取り側で v1.4.4 または互換版を使用します。[読書リストの例](#package-files)では `attachment` と `ro-crate` の両方が必要です。

リソースフォルダーの共有には双方で v1.4.4 を推奨します。受け手は `attachment-resources-v1` に対応する必要があります。**Files** は通常ファイル 1,000 件までで、容量とリソース数には別の上限があります。

このメタデータは`.science`パッケージ内で移動します。 計算を再実行したり、認証を付与したり、[再現性は、アーティファクト版で確認します](reproducibility.md)を交換したりしません。

## 研究パッケージのエクスポート {/* #export-the-session */}

エクスポートや Team への事例のアップロード前に、添付とウェブ調査の内容を確認します。検索語、出典リンク、プロバイダーの抜粋、取得した本文も含まれます。非公開の情報があれば共有を控えてください。

1. セッションで作業を終了または停止します。 メニューを開き、**Export → Export Session package**を選択します。
2. エクスポートスコープと省略されたコンテンツまたはサイズ制限を確認します。
3. エクスポートを確認し、`.science`ファイルを意図したフォルダに保存します。
4. 完了するまでの進捗をフォローし、**Show in folder** を使用してファイルを見つけます。

| エクスポートオプション | 選ぶ方法 |
| --- | --- |
| 必須内容のエクスポート | 重要な記録と文献メタデータを保存します。 omitオプションの文献PDFファイル。 |
| 完全エクスポート | 利用可能な文献PDFとプレビューに表示されている追加コンテンツを含める。 |
| 内容をカスタマイズ | 個々の文献PDF、オプションファイル、バージョンを選択します。 必要な証拠は含まれています。 |

文学メタデータは常に含まれています。 文献PDFが証拠が必要な場合は、**Essential export**は利用できません。 **Full export** または **Customize contents** を使用して、必要なファイルを保持します。 輸出業者は、不足している全文を取得していません。 確認する前に、リストされているPDFとサイズを確認してください。 **Full export**は、すべてのサイズやコンテンツの制限を解除しません。

<p className="example-label"><strong>実践例</strong> サンプルQCのセッションを渡す</p>

Open-Science v0.31.1 では、[GSE60450サンプルQCテーブル](../reference/example-data.md) をまとめたセッションをエクスポートし、同じ Mac で別のプロジェクトにインポートし、**Codex subscription** を使用してフォークから継続します。 `gse60450-qc-summary.csv` を含む完了したセッションから始めましょう。 インプットテーブルだけでは研究パッケージではありません。

**Essential export** を選択し、内容と推定サイズを確認し、**Export** を選択します。 このセッションのプレビューは、**805.6キブ**を推定しました。 保存したファイルをインポートする前に **Package operation completed** を待ちます。 セッションのサイズは異なります。

![実際のQCセッションのエクスポートオプションと推定サイズ](/img/open-science/v0311/package-export.webp)

### 補足ファイルを追加する {/* #package-files */}

1. エクスポート画面の **Attachments → Files** で **Upload files** またはメニューの **Upload folder** を選びます。**New category** と **Move to category** で入力と結果を分け、除外されたファイルを確認します。
2. **introduction.md** に Markdown で読む順序を書きます。**@** でファイルをリンクし、**Preview** で確認します。添付の保存後に出力先を選びます。
3. 取り込み後はプロジェクトの **Science package attachments** で絞り込み、読み取り専用で確認するか会話にコピーします。フォークや再出力でも添付は保持されます。

<p className="example-label"><strong>実例</strong> PRISMA の読む順序を共有する</p>

[PubMed の 2 件](library.md#pubmed-search)の読む順序を **reading-order.md** に書き、**Reading notes** に入れます。**introduction.md** と合わせて 2 ファイルです。

<Screenshot src="/img/open-science/v143/package.webp" alt="出力前の説明と Reading notes 内のファイル" width={1440} height={1000} windowBounds={[220, 100, 1000, 295]} href="/docs/img/open-science/v143/package.webp" linkLabel="出力前の説明と Reading notes 内のファイル" />

<Screenshot src="/img/open-science/v143/readonly.webp" alt="取り込んだ添付と introduction.md のプレビュー" width={1440} height={1000} windowBounds={[267, 49, 1168, 295]} href="/docs/img/open-science/v143/readonly.webp" linkLabel="取り込んだ添付と introduction.md のプレビュー" />

### HTML の紹介ページを追加する {/* #html-introduction */}

HTML には v1.4.5 または互換版が必要です。ローカル HTML を読み込み、**@** で添付リンクや画像を挿入できます。

<p className="example-label"><strong>実例</strong> PRISMA の文献リストに案内する</p>

1. <ExampleDownload path="/examples/prisma/core-reading-list.md">core-reading-list.md</ExampleDownload> をダウンロードします。完了したセッションでパッケージのエクスポートを開き、**Attachments → Files → Upload files** から追加します。
2. 紹介ページ名の横で **html** を選びます。以下を貼り付け、次の行で **@** を入力して **core-reading-list.md** を選びます。

   ```html
   <h1>PRISMA handoff</h1>
   <p>Read the 2020 statement first. Compare its checklist with the 2009 version.</p>
   ```

   <Screenshot src="/img/open-science/v145/menu.webp" alt="HTML 内で @ からリンクを挿入" width={1440} height={1000} windowBounds={[221, 100, 998, 338]} href="/docs/img/open-science/v145/menu.webp" linkLabel="HTML 内で @ からリンクを挿入" />

3. **Preview** でリンクを確認します。保存後に **Choose save location…** を押します。選んだ形式のみが出力されます。HTML は UTF-8、上限 8 MiB で、サンドボックスで開きます。古い版では更新が必要な場合があります。
4. インポートしたセッションで紹介ページのリンクを開くと、中央にリスト、右の **Session package guide** に選択状態が表示されます。開いているファイルは元のペインに戻ります。インストール前にリソースの状態を確認します。

   <Screenshot src="/img/open-science/v145/guide.webp" alt="インポート後の紹介とガイド" width={1440} height={1000} windowBounds={[245, 8, 1189, 309]} href="/docs/img/open-science/v145/guide.webp" linkLabel="インポート後の紹介とガイド" />

   <Screenshot src="/img/open-science/v145/reading.webp" alt="中央で開いた PRISMA リスト" width={1440} height={1000} windowBounds={[245, 8, 1189, 458]} href="/docs/img/open-science/v145/reading.webp" linkLabel="中央で開いた PRISMA リスト" />

ドラッグで並べ替えや最大4階層の分類ができます。**Flatten all files** で階層を解除し、移動後はリンクを確認します。**?** のプロンプトには添付パスが入るので送信前に確認します。

**Fork** はウェブ検索、出典、抜粋、取得した本文を引き継ぎます。毎ターン、エージェントに添付名が渡されます。

### スキル、Connector、専門家のフォルダーを共有する {/* #resource-folders */}

<p className="example-label"><strong>実例</strong> 読書チェックリストをスキルと共有</p>

<ExampleDownload path="/examples/research-workflows/reading-check.zip">reading-check.zip</ExampleDownload> を **reading-check** フォルダーに展開し、**templates** を残します。

1. 書き出し画面で **Attachments → Skills** を開き、**Upload local file** 横の矢印から **Upload folder** を選びます。専門家は **Specialists** を使います。

   <Screenshot src="/img/open-science/v144/folder.webp" alt="Skills の Upload folder" width={1440} height={1000} windowBounds={[795, 210, 380, 155]} href="/docs/img/open-science/v144/folder.webp" linkLabel="Skills の Upload folder" />

2. **SKILL.md** と **templates/checklist.md** を含む **reading-check** フォルダー全体を選びます。**Folder packaged as reading-check.zip.** が出たらチェックを残して書き出します。

   <Screenshot src="/img/open-science/v144/attached.webp" alt="選んだスキルを reading-check.zip に格納" width={1440} height={1000} windowBounds={[795, 210, 380, 211]} href="/docs/img/open-science/v144/attached.webp" linkLabel="選んだスキルを reading-check.zip に格納" />

3. [会話を取り込み](#import-and-inspect-a-package)、**Session package guide → Skills → reading-check** を開きます。**templates** を展開して **SKILL.md** と照合します。ZIP を開くだけではインストールされません。

   <Screenshot src="/img/open-science/v144/archive.webp" alt="取り込んだ SKILL.md と templates 内のリスト" width={1440} height={1000} windowBounds={[258, 44, 1177, 252]} href="/docs/img/open-science/v144/archive.webp" linkLabel="取り込んだ SKILL.md と templates 内のリスト" />

デスクトップのプレビューで **Import details** を開き、内容を比較します。**Not imported** は出所を確認して **Import**、**Different version installed** はローカルの変更を先に確認します。**This Skill has been imported** なら再導入は不要です。

**Connectors** では直下に JSON テンプレートが一つだけあるフォルダーを選びます。**Trust and import** で導入する前にサーバー定義を確認します。認証情報はプレースホルダーになるため取り込み後に再入力します。

## プロジェクトへのインポート {/* #import-and-inspect-a-package */}

**New conversation** で **Import previous research** を選ぶか、単一の `.science` ファイルをドロップまたは貼り付けます。保存先が未指定なら **Destination project** で既存のプロジェクトか **New project** を選びます。概要を確認して **Import** を押します。進捗画面を閉じても取り込みは続きます。再度開いて結果を確認します。

![空の会話ページで前の研究をインポートする](/img/open-science/v0341/package-entry.webp)

1. 宛先プロジェクトメニューを開き、**Import Session package…** を選択し、そのプロジェクトに 1 つの `.science` ファイルをドロップします。 関連するファイルを直接開くと、目的地のプロジェクトを選択するように要求します。
2. パッケージのプレビュー、目的地、または省略されたコンテンツを確認し、インポートを確認します。
3. 完了を待ってから、**Open imported Session**を選択します。
4. 会話ブランチを調べて、ハンドオーバーに必要なファイルを開きます。 次のタスクに関連した入力と結果を見つけることができることを確認してください。

この例では、宛先プロジェクト**Public Genomics Examples**を選択します。 インポートプレビューは、**1 ブランチ、3 メッセージ、13 ファイル** をリストします。 また、アカウントの資格情報、許可付与、プロバイダの継続識別は除外されます。 **Import**を選択する前に、これらの詳細を確認してください。

![QCのパッケージのプレビューは先のプロジェクトに輸入する前に](/img/open-science/v0311/package-import-preview.webp)

インポートされたセッションとそのサマリーCSVを開きます。 **Imported research history** 通知は、このコピーは読み取り専用であり、コードを実行したり、直接会話を続行したりできないことを確認します。

![継承されたサマリーとフォークでQCレコードをインポートし、ボタンを続行](/img/open-science/v0311/package-import-readonly.webp)

## レコードを変更せずにインポートされたステップをディスク {/* #linked-discussions */}

使用条件 **Ask about this research** またはリプレイの **Ask about this step** インポートされた親にリンクされた議論を開始する。 添付された証拠を点検し、利用できるモデルとあなたの質問を送って下さい。 インポートされたレコードが読み取り専用にとどまりながら、子供の議論は親のアイデンティティを保持します。

サイドバーがインポートされたセッションを下に配置 **Imported research** 関連する議論を披露します。 親が関係を保ちます。 親は、子供のディスカッションを通常の会話として残します。 完全に保持されたソースパッケージの代替としてそれらに依存しません。

新しい分析のために、顕著な選択して下さい **Fork to continue** アクション。 **View replay**, **Ask about this research** そして、 **ファイルを見る** 受取された記録を点検するために利用できます残して下さい。 リンクされた議論はフォークではなく、ノートブックを再実行しません。

## 受領した研究記録を使用する {/* #use-the-received-research-record */}

1. インポートされたセッションで**Fork to continue**、またはセッションメニューから**Fork**を選択します。 **Fork completed** を待って、新しいセッションを開きます。 コードは自動的に実行されません。
2. 継承された要約を調べ、利用可能なモデルを選択し、Pythonランタイムを確認します。 この例では、**Codex subscription / gpt-5.6-sol** を使用します。 インポートされた資格情報と権限は、受信インストールの許可を提供していません。
3. 下記のプロンプトを送信してください。 Pythonの承認が現れた場合、要求された計算を点検し、それを承認して下さい続行して下さい。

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

4. 新しいファイルの両方を開きます。 この実行が返された **12** サンプル、合計の未加工計算 **269027617**, と の 意味 **22418968.08333333333333333333**. . . . 平均は供給されたQCのテーブルを要約します; 正規表現や差分表現の結果ではありません。

![フォークが完了し、Codex を使用して作成された新しい計算ファイル](/img/open-science/v0311/package-continued.webp)

<ExampleDownload path="/examples/v0311/gse60450-qc-summary.csv">継承された要約</ExampleDownload> · <ExampleDownload path="/examples/v0311/research-package-continuation.csv">新規計算</ExampleDownload> · <ExampleDownload path="/examples/v0311/research-package-continuation.md">計算ノート</ExampleDownload>

新しい 2 つのファイルは Fork に保存され、元のセッションとインポートしたセッションの要約ファイルは変更されません。一般的な操作は[既存セッションの Fork](sessions.md#fork-session)を参照してください。インポートした使用量はローカルの利用集計に含まれません。

受信確認記録は、送信者から提供されたチェックを記述します。 このコンピューターで検証を再実行したことを意味するものではありません。 ファイルバージョン、比較基準、および結果を読みます。 これらのチェックの仕組みについては、[再現性](reproducibility.md)を参照してください。

## 転送速度を調整し、背景の進捗状況を追跡する {/* #transfer-settings */}

エクスポートする前に、**Customize contents → Transfer settings** を選択します。 輸出や輸入中に、**転送の詳細**を拡張します。 **ディスク使用速度の上限** を **Auto** に自動調整するか、または固定限界を選んで下さい。 ディスクのアクティビティを削減し、長い時間を削減します。 この限界を共有し、書く読まれ、; インターネットのアップロード速度ではありません。

**Run in background** を選択して、ダイアログで操作を継続します。 ウィンドウ内の背景の進行状況から詳細を再開して、現在のファイル、進捗状況、ディスクアクティビティを調べます。 エクスポートされたファイルをチェックするか、インポートされたセッションを開く前に完了を待ってください。

![研究パッケージ転送の設定でディスクアクティビティを制限](/img/open-science/v0333/package-transfer.webp)

## 輸出が機密コンテンツにフラグを付けるとき {/* #sensitive-export */}

エクスポートが機密コンテンツチェックで停止する場合、**機密コンテンツの証拠** を拡張し、フラグドされたファイルを検査します。 ソースから認証情報や秘密の素材を削除し、共有しないときに新しいエクスポートを開始します。

主成分が承認されたハンドオーバーの意図的に部分である場合、失敗した輸出は**リスクを理解した上でエクスポートします**を提供し、**リスクを承知でエクスポート**に従う。 これは、フラグ付きのコンテンツ**反応なし**を含みます。 プライバシーフィルタではありません。 アクセシデントは、その輸出試行に属し、障害後に再び選択する必要があります。 共有する前に、結果のパッケージを確認します。 代わりに証拠をトラブルシューティングするには、[診断情報をエクスポート](troubleshooting.md#session-diagnostics)を使用してください。

## 転送のキャンセルまたは再試行 {/* #cancel-or-retry-a-transfer */}

**Run in background**は転送が続行している間進捗ウィンドウを非表示にします。 **Cancel** を使用して停止します。 ウィンドウを非表示にすると、操作をキャンセルしません。

クリーンアップが不完全な場合は、再度試行する前に**Retry cleanup**を使用してください。 失敗後、**Try again**は同じファイルと宛先を紐解きます。 別のパッケージを、あなたの意図であるかどうか別に選ぶ。 2番目のインポートを開始する前に、既存の操作をチェックし、インポートされたセッションとファイルを調べます。

## 受領した研究記録を再生する {/* #replay-import */}

インポートが完了したら、**View replay** を選択して、録画した手順または **Discuss** を調べて、書き込み可能な会話でそれらについて尋ねます。 インポートされたソースは読み取り専用のままです。 議論の参照は、元のランタイムを再作成しません。 **Fork to continue**は作業コピーに使用します。 [セッションリプレイ](session-replay.md) を参照してください。

## 新規プロジェクトへのインポート {/* #new-project-import-recovery */}

古いバージョンが新しいプロジェクトのカタログにパッケージを採用している間に失敗した場合、v0.37.0 以降に更新し、既に存在するか否かを調べ、別のインポートを開始する前にインポート ダイアログのリカバリ アクションを使用する。 結果のセッションとファイルをチェックします。 修正はインポートされたセッションを書き込み可能にしません:**Fork**を使用して分析を継続します。

## Web サイトから研究パッケージをインポートする {/* #browser-import */}

ブラウザーと **同じコンピューター** にデスクトップアプリをインストールしてください。Web サイト側が Open-Science への転送に対応している必要があります。通常のダウンロードリンクだけでは転送できません。

1. 信頼できるパッケージページで Open-Science のインポート・開く操作を選び、デスクトップアプリの起動を許可します。ローカルネットワークへのアクセスを求められた場合は、利用するサイトだけに許可してください。
2. アプリに次の表示が出ている間はページを開いたままにします： **Receiving package…** および **Validating package…**。Web サイトの受領メッセージは、アプリへの転送完了だけを意味します。
3. アプリでパッケージを確認し、取り込み先のプロジェクトを選んでインポートを確定します。完了を待って、取り込まれたセッションを開きます。
4. ファイルと証拠を確認してください。研究記録は読み取り専用です。新しい研究を始めるには **Fork to continue** を使います。タイトルを編集しても研究記録は編集可能になりません。

転送が利用できない、またはブロックされる場合は、 `.science` ファイルをダウンロードして既存のインポート操作を使います。プロジェクトのホームへのドロップも可能です。Composer への通常のフォルダードロップはパッケージを取り込みません。一部失敗と表示された場合は、再試行前に取り込み先のセッションを確認してください。同じ転送のために別のプロジェクトを作る必要はありません。

Web サイト開発者向けの [ブラウザーインポート SDK ガイド](https://github.com/aipoch/open-science/blob/v1.0.2/packages/open-science/BROWSER_IMPORT.md) では HTTPS（開発用のループバック接続も可）、同じコンピューターのデスクトップアプリ、0 バイトより大きく 2 GiB 以下のパッケージを要求します。ローカル受信は、ユーザーの最終確認を代替しません。

## CLI とローカル Web でパッケージを使う {/* #local-package-transfer */}

v1.0.5 から、認証済みの **local Web** で `.science` パッケージをアップロード・ダウンロードできます。リモート Web にこの権限は追加されません。[ウェブサイトからデスクトップへの転送](#browser-import)とは別の機能です。

### ローカル Web でのインポート、ダウンロード、Fork {/* #web-package-transfer */}

1. 対象のローカルワークスペースを開き、元のセッションが待機状態になるまで待ちます。メニューで **Export → Export Session package** を選び、内容を選択して **Choose save location…** を押すと、パッケージの準備が始まります。
2. 準備完了後、ファイル名の横の **Download** を選び、ブラウザーで保存します。バックエンドでの準備完了だけではダウンロードは保存されません。共有前に `.science` ファイルを確認します。
3. 新しい会話で **Import previous research** を選び、`.science` ファイルを指定します。保存先と案内を確認します。**Session imported** が出たらプロジェクト名を確認し **Open imported Session** を選びます。
4. ローカル Web で記録を確認し **Fork to continue** を選びます。**Fork completed** の後、新しいセッション番号とモデルを確認して送信します。所有者は同じで元の記録は読み取り専用です。ローカル [CLI](#cli-package-transfer) も使えます。

![準備が完了したパッケージとブラウザーの Download ボタン](/img/open-science/v105/package-download.webp)

失敗した場合は、表示結果と保存先を確認してから再試行します。ファイルの受信やアップロードの成功はインポート完了とは異なります。

<p className="example-label"><strong>実例</strong> コピーで入力を照合する</p>

[修正例](composer.md#send-now)では最初の入力は 12 で終わり、回答は 30 を使います。コピーで 2、4、6、8、12 と 2、4、6、8、30 を表で比較し、平均 10 の根拠を確認します。

<Screenshot src="/img/open-science/v142/imported.webp" alt="取り込んだ記録下の Fork to continue" width={1440} height={1000} windowBounds={[270, 876, 579, 114]} href="/docs/img/open-science/v142/imported.webp" linkLabel="取り込んだ記録下の Fork to continue" />

<Screenshot src="/img/open-science/v142/fork-checked.webp" alt="コピーで比較した平均 6.4 と 10" width={1440} height={1000} windowBounds={[406, 131, 862, 291]} href="/docs/img/open-science/v142/fork-checked.webp" linkLabel="コピーで比較した平均 6.4 と 10" />

### CLI を使う {/* #cli-package-transfer */}

対象ローカル設定を起動し、ツールには絶対パスを渡します。遠隔ブラウザーがファイルシステムへのインポート権限を得るわけではありません。

1. **check_session_import** に `sourcePath` と必要なら `expectedProfile` を渡し、`automaticImportReady` と設定先を確認します。能力、サービス、ファイルアクセスの検査であり、研究包の内容検証ではありません。
2. インポートと宛先の承認後に **import_session** または下のコマンドを実行します。自動実行には事前確認と一致する `automatic.profile` が必要です。返された ID を使います。
3. **get_session**、**list_artifacts**、またはアプリで読み取り専用履歴のファイル・欠落・主張を確認します。
4. 続行を承認してから Fork します。新しい ID は `session` 内にあります。上位のソース ID や `forkOrigin` は元履歴を示す場合があります。

```bash
open-science session import /absolute/path/received.science --new-project "Restored session" --non-interactive --json
open-science session fork IMPORTED_SESSION_ID --project PROJECT_ID --json
```

タイムアウト時は元の `operationId` または関連情報で **get_package_operation** を照会し、宛先を確認してから再実行します。応答がないことは未保存の証明ではありません。

研究包の文面はインストール、ログイン、コード実行、Fork、エクスポート、アップロードを許可しません。提供元、モデル、API キー、OAuth セッションはコピーされません。新規作業には自分のモデル接続が必要です。

空いているセッションを明示した `.science` パスへエクスポートします：

```bash
open-science session export SESSION_ID --project PROJECT_ID --output ./session.science --json
```

既定期限は一時間で、**--timeout-ms** で延長できます。返されたパスとファイルを確認してください。

[v1.4.5 CLI 仕様](https://github.com/aipoch/open-science/blob/v1.4.5/packages/open-science/CLI.md)でツールの引数を確認してください。

## マーケットプレースをシェアするリサーチケースを探す {/* #use-case-gallery */}

1. オープン **リソースセンター** 家や会話のワークスペースから、研究ケースライブラリを開きます。 ホームも提供 **Use Case Gallery → Browse all examples**お問い合わせ ケースブラウザと呼ばれる古いバージョン **市場シェアリング**.
2. カテゴリと検索語を指定します。結果が少なすぎる場合は検索語を消すか、すべてのカテゴリに戻します。
3. 事例を開き、説明と研究パッケージの操作を確認します。ダウンロードやインポートの前に、テーマ、入力、想定する出力を読みます。
4. ケースの詳細はパッケージアクションを使用します。 準備、ダウンロード、検証の進捗をフォローしてください。 **Cancel** で不要な転送を停止します。ダウンロードの完了だけではプロジェクトにインポートされていません。
5. インポート先を確認し、確認します。 結果研究記録を開き、そのファイルを調べて使用してください **Fork to continue** 自分の分析を実行したいときにデスクトップアプリで。

![Keyword search and category filters in the research-case marketplace](/img/open-science/v107/marketplace-search.webp)

**Back to Project** または **Back to Home** で作業画面に戻ります。マーケットに戻るとフィルターやスクロール位置が保持されます。研究事例と次のものは用途が異なります： [スキルマーケットプレイス](../skills/marketplace.md): a `.science` パッケージは研究セッションの記録を含み、Skill は再利用可能な指示を提供します。

パッケージが目的地を待っていれば、 **Continue** でインポート画面を再度開きます。転送を追加する前に既存の処理を確認してください。ダウンロード検証は転送の整合性を確認するもので、科学的結論やモデルの認証情報を保証・提供するものではありません。

## 繰り返し計算で長い歴史をエクスポート {/* #compact-evidence */}

NotebookとComputeは、検証されたダイジェストを保持し、参照を実行しながら、研究パッケージ内の同一の証拠コンテンツを再利用します。 これは、長いセッションが何度も同じファイルを使用するときに繰り返されたバイトを減らす。最初のエクスポートは、古いレコードから証拠を準備することもできます。

通常のセッションパッケージフローを通してエクスポートし、完了を待ちます。 結果を別のプロジェクトにインポートし、保持された実行とファイルを検査します。 小規模なアーカイブでは、必要なすべてのファイルが存在することを証明せず、成功したインポートは計算された再実行ではありません。 使用条件 [再現性チェック](reproducibility.md) 再び実行をテストする必要がある場合。


## 中断されたインポートを確認する {/* #import-recovery */}

インポートをキャンセルした場合は、そのまま処理しないで下さい。 タイムアウトが未確認の結果を残した場合、別のインポートを開始する前に、目的地のプロジェクトとインポートされたセッションを探します。 結果のセッションを開き、ファイルを調べます。 不足しているか無効なパッケージについては、ヘルプを要求するときに、intact `.science`ファイルを選択し、表示されたエラーまたは相関識別子を保持します。 以前の試みが既にセッションを作成しているかどうかをチェックせずに同じパッケージを繰り返しインポートしないでください。

## Team の事例を共有・インポートする {/* #organization-cases */}

[Team にログイン](providers.md#lab-account)。所属組織を確認します。このページの**ユースケース**では、**Team**を選択します。 ケース名または8文字の共有コードで検索します。 ケースを開き、著者、パッケージの要約、ファイルと省略を調べ、**インポート**を選択し、宛先プロジェクトを見直します。 受取された記録を開ける前に終わりに輸入を待って下さい; **Fork to continue** は、新しい解析に使用します。

独自のセッションを共有するには、研究パッケージエクスポートダイアログを開き、選択したコンテンツを確認します。 **Export and upload** を選択し、**Case name** と **Description** を入力し、**Confirm and upload** を選択します。 選択したパッケージを組織のTeamサーバーに直接送信します。 **Share code**をコピーする前に**Session package uploaded**を待ってください。 確認する前に共有してはならない材料のパッケージをチェックしてください。 単独でのサインは、セッションをアップロードしません。

## ホームページケースのダウンロードを回復する {/* #case-download-recovery */}

**Use Cases → Import**を再試行する前に、特定の失敗を読んでください。 欠落したマニフェストまたは未利用可能なパッケージには、有効なソースパッケージが必要です。 繰り返しダウンロードは作成しません。 タイムアウト、ネットワーク、サーバのエラーについては、後続の接続と再試行を確認してください。 検証失敗は、新鮮な公式パッケージが必要です。 ディスクフルまたはストレージのエラーの場合、空き容量と表示先へのアクセスを確認してください。

中断された輸入の後で、再度輸入する前にプロジェクト リストを点検して下さい。 受信したセッションとそのファイルの完了後に開きます。 エクスポートの失敗のために、Notebook の読み込みや他の名前付き作業を待ち、その後、エクスポートを再試行します。 部分的なファイルが完成した研究パッケージではありません。

v1.3.5 以降、研究パッケージの一時ファイルは設定されたデータルートに置かれます。大きなパッケージの転送前に、そのボリュームと出力先の空き容量を確認してください。システムドライブだけに余裕があっても足りない場合があります。

別のケースをインポート中は **Importing another case** と表示され、元の進捗が維持されます。その結果を確認してから次を始めます。
