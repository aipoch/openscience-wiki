---
title: "研究フィルムの作成と共有"
last_update:
  date: '2026-12-17'
---

import Screenshot from '@site/src/components/Screenshot';

# 研究フィルムの作成と共有

Open-Science は完了した会話のスナップショットから解説動画を作ります。モデルは分析の再実行や結論の検証をせずに台本を書きます。既定はローカルの英語音声で、外部音声も選べます。

## セッションとナレーションの準備 {/* #prepare-film */}

1. デスクトップまたは認証済みローカル Web で、対象セッションと分岐を開きます。現在の応答を完了させてください。空のセッションや応答待ちのセッションでは生成できません。
2. 記録された入力、結果、制限を確認してください。 開始する前に共有するソースから敏感な材料を削除します。 それを分配する前に、生成されたフィルムを別々に見直します。
3. お問い合わせ **Settings → Model**、多用性がある主要なモデルおよび働く資格情報を確認して下さい。 既存のCodexサブスクリプションは、Codexランタイムで選択できます。
4. **Local Kokoro · English** では **Local capabilities → Research narration → Install** から **Installed** を待つか、動画画面で **Install and generate** を選びます。

動画はブランチ別に保存します。ブランチを確認し、生成中は端末を起動しておきます。台本作成にはトークンを使います。

## ナレーションの言語と声を選ぶ {/* #speech-services */}

1. **Settings → Model → Conversation models** を開き、**Scenario models** の **Text to speech** を展開します。ローカル音声を使うか **Speech services → Add speech service** を開きます。

   <Screenshot src="/img/open-science/v145/scenario.webp" alt="シナリオモデルの音声選択" width={1440} height={1000} windowBounds={[437, 154, 762, 685]} href="/docs/img/open-science/v145/scenario.webp" linkLabel="シナリオモデルの音声選択" />

2. Audio Speech/WAV サービスに名前を付けます。`/audio/speech`、認証情報、クエリを除いた HTTPS ベース URL を入力し、API キーは別欄に入れます。HTTP とキー省略はループバックのみです。リダイレクトは拒否されます。

   <Screenshot src="/img/open-science/v145/config.webp" alt="音声サービス、モデル、音声 ID、言語" width={1440} height={1000} windowBounds={[437, 154, 762, 690]} href="/docs/img/open-science/v145/config.webp" linkLabel="音声サービス、モデル、音声 ID、言語" />

3. **Model ID** と **Voice ID** を入力し **Voice language** を指定します。**Test voice** で例文を送信します。**Save** 後に **Text to speech** で音声を選びます。全3モードで新しい動画の台本がサービスに送られ、料金が発生する場合があります。既存の音声は変わりません。

## 遺伝子と時計 {/* #generate-film */}

1. **Session actions → Generate research film**を開きます。 再生では、**より多くのアクション**では同じアクションが利用できます。
2. **Film mode** で説明用の **Research explanation**、操作順を示す **Operation replay**、または **Scene video** を選びます。モデル使用の説明と前提条件を確認して **Start generation**。3D には先に[映画用シーン](#scene-video)が必要です。
3. ライティングとメディアのステージに従ってください。 生成中のダイアログを閉じて、その後、**View generation progress**を再開できます。 **Cancel**は、ソースの会話ではなく、フィルムジョブを停止します。
4. **Research film ready**が表示された場合、タイトルと期間を調べ、**Play research film**を選択します。
5. 映画全体を見る ソースセッションに対する数字、単位、説明、ビジュアル、ナレーション、および記載された制限をチェックします。 仮説的な例や予備的な結果が記述されているかどうかに特に注意を払ってください。

グラフの列、フィルター、行順、数値を確認します。上段は会話の言語、下段は音声の言語です。同じ言語か翻訳が不完全な場合、音声の字幕のみ表示します。

<Screenshot src="/img/open-science/v141/film-mode.webp" alt="Research explanation・Operation replay・Scene video の選択" width={1440} height={1000} windowBounds={[360, 140, 720, 411]} href="/docs/img/open-science/v141/film-mode.webp" linkLabel="Research explanation・Operation replay・Scene video の選択" />

<p className="example-label"><strong>作業例</strong> 5つの番号の教え例を記述する</p>

Codex で会話を開始し、以下を送信:

```text
In English, explain a small hypothetical teaching example: observations
are 2, 4, 6, 8, 10. Compute their mean and median, then explain in no more
than 200 words why this five-number example does not support a claim
about a real population. Do not use tools or create files.
Keep the numerical result explicit.
```

完全な回答は、意味とメディアを与えます **6** 定義された人口やサンプリング設計の欠如を記述します。 選択する前にポイントをチェック **Generate research film**お問い合わせ これは、一時的な研究ではなく、教育例です。

![完成した教育会話から研究映画の生成](/img/open-science/v120/film-progress.webp)

![英語でのナレーションと再生アクションで準備されたリサーチフィルム](/img/open-science/v120/film-ready.webp)

v1.2.1 では、別のセッションへの切り替えは、映画の生成を停止しません。 アプリの実行を保ち、ソースセッションに戻る **View generation progress** または **View research film** 結果を点検するため。 フィルムジョブのキャンセルは、まだ生成を停止します。

## 見直しフィルムのエクスポート {/* #export-film */}

プレーヤーの **More actions → Download** で独立した HTML を保存します。動画には **Export MP4** を選び、必要なら **Install and export**。デスクトップ保存画面またはブラウザーで保存し、実際のファイルを確認します。ナレーションと MP4 のコンポーネントは別のダウンロードです。

プレビューとタブのどちらのメニューから保存しても、同じ動画には同じロスレス音声が付きます。

エクスポートが完了するまで待ってから、保存したファイルをOpen-Science以外に再オープンします。 再生、音、キャプション、終了をチェックします。 保存ダイアログをキャンセルすると、エクスポートされたファイルが生成されません。 元のセッションを保持するか、 [`.science` 研究パッケージ](research-packages.md) 受取人が基礎的な証拠を検査する必要がある場合、MP4単独はプレゼンテーションです。

![研究フィルムプレーヤーおよびMP4の輸出制御](/img/open-science/v120/film-player.webp)

## 3D シーン映画を準備する {/* #scene-video */}

1. 対象分岐で Agent に **3D Assets** を使わせ、既存の図やモデルから映画用シーンを作成・成果物として公開するよう依頼します。場面と根拠を確認します。
2. 応答完了後、**Generate research film → Film mode → Scene video** を選びます。
3. **This branch needs a film-ready 3D scene.** と表示されたら同じ分岐でシーンを準備・修正します。モード選択だけではシーンは作られません。
4. 条件を満たしてから生成し、再生、音声、場面移動を最後まで確認してエクスポートします。3D 表現は新しい実験証拠ではありません。 プレーヤーでシーン名、展示物、操作を確認し、図を 3D に投影できる場合は共有前に試します。

シーンがない場合は編集可能なブランチで **Copy prompt → Go to conversation** を選び、貼り付け後に **/3D Assets** がスキル参照になっていることを確認して送信します。動画は表示中の会話の最初から進み、生成時に最新のシーン編集を反映します。

<Screenshot src="/img/open-science/v144/scene-original.webp" alt="Scene video の Copy prompt と Go to conversation" width={1440} height={1000} windowBounds={[360, 140, 720, 551]} href="/docs/img/open-science/v144/scene-original.webp" linkLabel="Scene video の Copy prompt と Go to conversation" />

## ブラウザーで生成・共有する {/* #web-film */}

認証済みローカル Web は生成とエクスポートに対応します。初回は約 **100 MB** のブラウザー描画コンポーネントをホストへダウンロードしてキャッシュします。ダウンロード時は接続を保ち、処理中はホストを稼働させてください。コンポーネント取得でセッションはアップロードされませんが、映画作成は設定したモデルを使用します。

ペアリング済みブラウザーでもデスクトップの表示を切り替えず生成・再生できます。隔離された再生文書は外部通信、フォーム、ポップアップ、アプリ操作を許可しません。共有前に保存した HTML を開いて確認してください。他のデスクトップ専用機能まで有効になるわけではありません。

## ターミナルで研究動画を管理する {/* #film-cli */}

[セッションとナレーションを準備](#prepare-film)し、プロジェクト、セッション、ブランチの ID を置き換えます。各コマンドで同じブランチとモードを使用します。モードは **research-explanation**、**operation-replay**、**scene-video** から選びます。

```bash
open-science session film generate SESSION_ID --project PROJECT_ID --branch BRANCH_ID --mode operation-replay --json
open-science session film status SESSION_ID --project PROJECT_ID --branch BRANCH_ID --mode operation-replay --json
```

今回の処理が終わるまで **status** で確認します。再作成中は前の動画が表示されることがあります。中止するには **status** を **cancel** に替えます。出力する版の **result.filmId** を **FILM_ID** に指定します。

```bash
open-science session film export SESSION_ID --project PROJECT_ID --branch BRANCH_ID --mode operation-replay --film-id FILM_ID --output ./film.mp4 --resolution 1080p --json
```

HTML プレーヤーは **--output** に **./film.html** を指定し **--resolution** を省きます。出力結果の **bytes** と **sha256** を確認し、再生します。 [SDK / MCP](../reference/api.md#film-api)

## 再生または回復 {/* #film-recovery */}

研究映画が生み出している間、その会話は**Active**にとどまり、映画のステータスが見える。 別の会話の生成によってフィルムダイアログがブロックされている場合は、**Go to conversation** を選択して、その所有者を開き、別のジョブを開始する前に進捗状況を調べます。

フィルムが中断され、ダイアログが **Retry** を提供しているとき、検証されたシーン、ナレーション、タイミングを再利用するために再開します。 チェックポイントはプロセスを再起動します。 **Generate again**は、代わりに新しい試みを開始します。 意図したコンテンツを変更したり、以前の試みを捨てたりするときに使用します。 進行状況を把握し、アクション後にフィルムを完成させます。

- 生成がモデルを選択するか、資格情報をチェックするように要求する場合、**Settings → Model**の要件を固定してから、セッションに戻ります。
- ナレーションのダウンロードが失敗した場合は、**Retry** を使用し、再度生成する前に **Installed** を待ちます。
- セッションを変更するか、結果が別の試みを必要とするときに、**View research film → Generate again** を使用します。 新規世代の確認 数分間服用し、モデル容量を再び使用することがあります。
- このブランチのローカルフィルムファイルを削除したい場合にのみ、フィルムダイアログの**More actions → Delete research film**を使用します。 会話内容と保存したコピーを個別に保存しておくと、確認書が保存されます。

[セッションリプレイ](session-replay.md) では、保持された手順と[再現性](reproducibility.md)を調べて、別の検証を実行します。

## 組み込み先で使うリモートナレーション {/* #remote-narration */}

組み込み用の [研究動画ライブラリ](https://github.com/aipoch/open-science/blob/v1.3.5/packages/research-film/README.md#remote-speech-backends) はリクエストごとに audio-speech または chat-completions の設定と WAV 出力を使えます。省略時はローカル音声です。
