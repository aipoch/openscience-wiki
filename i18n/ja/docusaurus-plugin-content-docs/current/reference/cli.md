---
title: "CLIと構造化された出力"
last_update:
  date: '2026-12-17'
---

import PlatformGuide, {PlatformContent} from '@site/src/components/PlatformGuide';

# CLIと構造化された出力 {/* #cli-and-structured-output */}

`open-science` を使用して、アプリケーションの状態を調べ、タスクを実行し、コネクタと認証情報を管理し、ローカルサービスを実行します。 インストールされたランチャーで起動し、接続するローカルインスタンスを確認します。

<PlatformGuide />

**アプリケーション・アップデートャーは取除かれました:** v1.0.0は`--json`の形態を含む`open-science update`を、もはや受け入れません。 デスクトップの更新制御または元のインストーラ/パッケージマネージャを使用してください。 5 と 6 は、現在の CLI のテーブルの一部ではありません。 [アップグレードガイド](../guides/installation.md#version-compatibility) を参照してください。

## ターミナルからセットアップ {/* #terminal-setup */}

デスクトップランチャーをインストールし、v1.4.5スタンドアローンのアーカイブを使用するか、[npmインストール手順](../guides/installation.md#npm-cli)に従う。 スタンドアローンは、バンドルノード、バックエンド、Web UI をアーカイブします。 抽出手順は、これらのアーカイブに適用されます。

1. macOS または Linux アーム64/x64 または Windows x64 を選択し、ホストにマッチします。
2. 完全なアーカイブを書き込み可能な場所に抽出します。 `backend`と`node-runtime`を一緒に保持してください。 起動者のみをコピーすると起動が解除されます。
3. そのディレクトリから、macOS/Linux で `./open-science --help` を実行し、PowerShell で `./open-science.cmd --help` を実行します。 PATH にそのディレクトリを追加した後、新しいターミナルを開き、次として `open-science` を使用します。
4. ローカルのバックエンドを開始し、準備を確かめます。 単独で起動するとモデルを構成しません。

```bash
open-science init
open-science start --no-open
open-science runtime list --json
open-science doctor --json
```

`init` は、アプリケーションを起動せずに設定ディレクトリを作成します。 `--profile` は `--config-root` をポータブル CLI プロファイルにエイリアスします。 init、start、およびその後のコマンドと同じ絶対設定ディレクトリを使用します。 別のプロファイルは、独自のセットアップを持っています。 `runtime list`は、実行可能パスを提示することなく、検出されたフレームワークの信頼性、バージョンおよび管理/外部ソースを示しています。

オプション: 別の Codex のランタイムを使用するには:

```bash
open-science runtime install codex --json
open-science codex login
open-science doctor --json
```

ログインフローに従ってください。 これらのオプションのコマンドは、管理されたCodexランタイムを準備または修復し、サブスクリプションを登録します。 外部のCodexログインファイルをインポートしません。 組み込みのエージェントは、クリーンインストールのデフォルトのままであり、この外部のランタイムを必要としません。 Codex サブスクリプションを組み込み Agent で使用するには、**Settings → Model** でサブスクリプションを選択して設定します。 既存の構成を黙って置き換えるのではなく、既存のコンフィグが報告されます。

代わりにOpenAI APIキーを使用する場合は、`provider add --type official --vendor openai --model MODEL_ID --api-key-env OPENAI_API_KEY --json`を使用して、サポートされているモデルIDと、既に秘密管理環境によって供給されたキーを使用します。 OpenAlex では、`connector configure literature --openalex-key-env OPENALEX_API_KEY --json` を使用します。 `open-science` で両方のコマンドをプレフィックスします。 コマンド引数にキー自体を置かないでください。 成功した認証チェックは、研究クエリが完成したか、そのクォータが残っていることを確立しません。

**準備が整いました**、個々の**チェック**を読んで、`doctor`から**次のページ**アクションを提案しました。 `ready` が false である間、レポートは正常に終了できます。 バックエンドが不在の場合、医師はそれを報告し、3を終了します。 報告された前提条件を完成させ、再度確認し、意図したプロジェクトで[タスクを実行する](#run-input-and-control-flags)を検証します。

Homebrew または Linux `.deb`/`.rpm` のインストールは、[パッケージの指示](../guides/installation.md#standalone-cli) に従って下さい。 Linuxの配電パッケージは`open-science-cli`を提供します; 別のデスクトップランチャーを選択することを避けるために、このページ上の例でそのコマンドを置換します。

## エントリーポイント {/* #entry-points */}

| エントリーフォーム | 必須条件 | コマンド |
| --- | --- | --- |
| インストールされたアプリケーションランチャー | **Settings → General → Command line tool → Install command** | `open-science --help` |
| ソースチェックアウト | 組み込みアプリケーションとリポジトリの依存関係 | `node packages/open-science/cli.mjs --help` |
| スタンドアローンCLIアーカイブ | マッチングOS/アーキテクチャ; 完全な抽出されたディレクトリを保持する | `./open-science --help` や `./open-science.cmd --help` |
| npmクライアント/SDK | Node.js 22.13+ および実行中の互換性のあるバックエンド。 インストール前にパッケージの要件をチェック | パッケージ識別子 `@aipoch/open-science` |

インストールされたランチャーは、アプリケーションのバンドルされたランタイムを使用します。 PATH からディレクトリが存在しない場合は、一般パネルの指示に従って、新しいターミナルを開きます。 表示ブランディングと一致させるために実行可能の名前を変更しないでください。

<PlatformContent platform="windows">

**Install command** の後、新しい PowerShell ウィンドウを開き、次のコマンドを実行します。

```powershell
Get-Command open-science | Select-Object Name, Source
open-science --help
open-science status --json
```

**Source** は、通常、ユーザプロファイルの下の `open-science.cmd` で表示されるランチャーにポイントします。 成功したヘルプ出力は、ランチャーが実行されていることを確認します。 ステータスが `{"running":false}` を返すと、 CLI は実行中のバックエンドが報告されていない。 これはデスクトップウィンドウが閉じられているという意味ではありません。 タスクの送信やファイルのダウンロードの前に、[サーバーモード](server.md)を使用して意図したインスタンスを確認してください。

</PlatformContent>

## 小さなコマンドラインタスクを完了 {/* #complete-a-small-command-line-task */}

<p className="example-label"><strong>例</strong> コマンドラインからメモを保存</p>

1. 上記のエントリを使用してコマンドをインストールします。 デスクトップまたは`start --no-open`を介して、作業モデルでバックエンドを実行してください。
2. `open-science status --json` を実行し、`open-science project list --json` を実行します。 意図したインスタンスを確認し、返されたプロジェクト ID をコピーします。
3. `task.md` で保存: **簡単な接続チェックノートを含む project-note.md を保存します。 他のファイルを読み込むか、ネットワークを利用しないでください。**
4. [入力を実行し、フラグを制御する](#run-input-and-control-flags) でコマンドを実行します。 前回からIDを取得した後に、各プレースホルダを交換してください。
5. 許可の実行停止がない場合、対応するデスクトップまたは認証されたブラウザの会話で応答します。 `--wait` はタスクが続いたときにタイムアウトすることができます。 `run status RUN_ID --json`を再度送信する前に検査します。
6. 返されたMarkdownアーティファクトIDを選択し、それを新しいローカルファイル名にダウンロードし、開きます。 リクエストされたアーティファクトのない完了した実行には、そのセッションのフォローアップが必要です。 遺物が存在してもダウンロードが失敗した場合は、[アーティファクトのダウンロードの回復](./api.md#a-completed-task-whose-file-will-not-download) に従ってください。

プランファーストのタスクでは、`--return-on-attention` を利用し、返されたプランを調べて、下記のプランコマンドで対応します。 JSON の統合のために、実行、完了、失敗し、終了するタスクとしてすべての成功した HTTP 応答を処理するのではなくキャンセルを区別して下さい。

## コマンドファミリー {/* #command-families */}

| コマンド | 引数/フラグ | エフェクト |
| --- | --- | --- |
| `project list` | `--json` | 利用可能なプロジェクトを読む |
| `project create` | 名前、任意 `--description`, の 1 つ `--agent-context` / `--agent-context-file` | プロジェクトを作成する |
| `project update` | ID または正式な名前、メタデータ/コンテキストフィールド | 供給された分野だけを変更して下さい; `--clear-agent-context` 明示的にコンテキストをクリアする |
| `project session-defaults show` | プロジェクトIDまたは正式名称 | 新しいセッションのデフォルトを読む |
| `project session-defaults update` | プロジェクトプラスセッションオプション | 同時編集保護でデフォルトを更新する |
| `run` | `--project`、任意プロンプト入力 `--session`, `--wait` | 作業を開始または継続する |
| `run status` / `run cancel` | ID の実行 | 実行を点検または明示的に解除する |
| `session status` | セッションID | セッション状態を読む |
| `session config show` | セッションID | 持続的な/有効な構成および修正を読んで下さい |
| `session config update` | セッションID、 `--revision`、供給された選択 | セッションが更新を受け入れることができるとき、将来のターンを変更します |
| `settings agent-routing show/update` | フレームワークとレビュアー/サブエージェントのルーティングオプション | グローバルルーティングを読み取りまたはアトミックに更新する |
| `plan show/approve/reject/revise` | セッションID; 決定は、正確なアーティファクトバージョンとリビジョンを必要とします | アクティブプランへの読み込みまたは対応 |
| `artifacts list` | セッションID | 保存されたアーティファクトを読む |
| `artifacts download` | アーティファクトID、 `--output` | 外部コピーを保存 |

スクリプトでプロジェクト ID を使用します。 CLI は、ユニークなプロジェクト名を解決できます。 重複する名前はあいまいです。 SDK/HTTP ルーティングは、直接 ID が必要です。 プロジェクトのコンテキストは、16,000 文字まで受け付けており、リスト/作成/更新結果は、プライベートコンテクストボディではなく `hasAgentContext` を公開します。

`artifacts download` が HTTP 500 で失敗した場合、古いアプリケーションを更新し、同じ返されたアーティファクト ID を再試行します。 [ダウンロードの回復ステップ](api.md#a-completed-task-whose-file-will-not-download) は、ファイル転送が失敗したことから、完了したタスクを区別します。 既存の出力を得るために研究タスクを再実行しないでください。

## コネクターおよび資格情報の管理 {/* #manage-connectors-and-credentials */}

これらのコマンドは、実行中のバックエンドと保存された設定を使用します。 編集前に意図したインスタンスを確認します。 カスタムConnectorとクレデンシャル書き込みは、ローカル認証接続が必要です。 サーバーでは、SSH を含むサーバー上で CLI を実行します。

| コマンド | 入力/結果 |
| --- | --- |
| open-science コネクタリスト --json | 利用可能なコネクタの安全な設定ビュー |
| open-science コネクタは CONNECTOR_ID --json を表示します。 | 返された ID の構成/ステータス |
| open-science コネクタは CONNECTOR_ID を有効にします。 | 有効な設定を設定する |
| open-science コネクターは CONNECTOR_ID を無効にします | 有効な設定をクリアする |
| open-science コネクタは --json を追加 | JSON stdin から新しいカスタム MCP 定義を読みます |
| open-science コネクタ更新 CONNECTOR_ID --json | JSON stdin から構成の更新を読んで下さい |
| open-scienceコネクタはCONNECTOR_IDを削除します。 | カスタム MCP 定義を削除します。 |
| open-scienceコネクタテスト CONNECTOR_ID --json | 別の接続を介してツールを発見し、それを閉じます |
| open-science クレデンシャルリスト --json | 生の秘密なしでクレデンシャルメタデータを読みます |
| open-science クレデンシャル --json を追加 | JSON stdinから新しい資格情報を読む |
| open-scienceクレデンシャル更新 CREDENTIAL_ID --json | JSONのstdinからのdisplayNameおよび/または秘密を更新して下さい |

<p className="example-label"><strong>例</strong> ローカルConnector設定を提出する</p>

準備されたローカル設定ファイルを以下に提出してください。

~~~bash
open-science connector add --json < connector.json
~~~

| 構成フィールド | 必須条件 |
| --- | --- |
| 名前/ displayName | 新しいカスタムConnectorのために要求される; 名前/ID は更新の間に安定します |
| トランスポート | stdio、streamable_httpまたはsse; 更新の必要もあります。 |
| コマンド / args | ローカル実行可能かつオプションの引数 stdio |
| ログアウト | HTTP/SSEのエンドポイント |
| envCredentialIds/ヘッダCredentialIds | 埋め込まれた環境/ヘッダー名で、認証 ID を保存 |
| oauthCredentialId(オウス・クレデンシャル・アイド) | 既存の共有 OAuth 認証を結合 |
| Omitted 認証結合 | 保存した値を更新に保存します。 空の環境/ヘッダーの結合オブジェクトは、マップをクリアします |

カスタムのMCP定義のみを追加、編集または削除できます。 **Enabled**は、Specialistアクセスのコネクティビティやグローバルリボケーションの証明ではなく、選択の好みです。

**試験結果** は、Connector を有効にしたり、ビジネスツールを実行したりしません。 成功、オプションのツールカウント、メッセージを返します。 発見は10秒に分岐し、失敗はnonzeroを出ます。 束ねられたConnectorの生きている診断は支えません。 テストは既存の OAuth トークンをリフレッシュできますが、初回のブラウザーのサインインを実行しません。

クレデンシャルは、JSON stdin を通して秘密を受け入れます。 コマンド引数とシェルの履歴からそれらを保存します。 トークンの入力は displayName、kind: トークンとシークレットを使用します。 api_keyも対応しています。 返された createCredential.id を Connector に結合しました。 これらのエンドポイントなしで古いバックエンドは、Settings-file を直接編集するのではなく、エラーを返します。

## 入力を実行し、フラグを制御する {/* #run-input-and-control-flags */}

```bash
open-science project list --json
open-science run --project PROJECT_ID --prompt-file ./task.md --wait --json
open-science artifacts list SESSION_ID --json
open-science artifacts download ARTIFACT_ID --output ./result.csv --json
```

資本調達先を返却IDに置き換えます。 たとえば、インストールに存在しなければならない発明されたSkillまたはプロバイダの名前は名前を付けません。

| ログイン | 契約条件 |
| --- | --- |
| `--prompt` / `--prompt-file` | インラインテキストまたはUTF-8ファイル; stdinは省略されたときプロンプトを提供できます |
| `--session` | 指定したセッションを続けてください |
| `--cwd` | 外部の作業ディレクトリ; CLI は相対パスを解決し、サーバーはそれをcanonicalizesし、そして検証します |
| `--approval-profile` | `ask`, `auto`, `full`; デフォルト `ask` |
| `--provider` + `--model` / `--provider-default-model` | 設定されたプロバイダと明示的またはプロバイダ所有のデフォルトモデルを選択します。 |
| `--reasoning-effort` | CLIヘルプリスト `default`, `low`, `medium`, `high`, `xhigh`, `max`; UIモデルの選択肢は異なる |
| `--skill` | 再インストール可能なSkill ID; Skill を欠落させないインストールはしない |
| `--plan-first` | 実行前のプラン応答が必要です |
| `--auto-review` / `--no-auto-review` | セッション自動レビューを設定する |
| `--memory` / `--no-memory` | セッションメモリを設定します。 相互に排他的な |
| `--specialist` | UUIDまたは安定したプロファイル名で新しいセッションを結合しました。 プレゼンテーション表示名はルーティングIDではありません |
| `--delegation allow/deny` | 新しい委任された仕事の制御の入学; denyは既存の子供をキャンセルしません |
| `--compute-host` | 繰り返し構成されたホストID; 実行対象を選択し、SSH を構成しません |
| `--enable-compute-host` / `--clear-compute-hosts` | 新しいセッションアクセス/デフォルト制御; 既存のセッションアクセスの変更は、設定の更新を使用します |

外部の`cwd`は、発信者所有を維持します。 `--cwd` で `--session` を再利用すると、同じキャノンディレクトリが必要です。 実行は、セッションの再配置を要求しません。 ホストオプションを省略すると、既存の選択が保存されます。 意図した時に明示的なクリア操作を使用します。

## 待ち時間、注意、キャンセル {/* #waiting-attention-and-cancellation */}

| オプション/状態 | 結果 |
| --- | --- |
| なし `--wait` | 退去後退去。 保存する `id` そして、 `sessionId` 後で投票する |
| `--wait` | ターミナルの操業状態を待って下さい |
| `--wait --return-on-attention` | また、構造化計画の承認が必要な場合も返送します。 許可のプロンプトは同じ注意の状態ではないです |
| `--timeout-ms` | 期限を過ぎるとクライアントの待機を停止します。 サーバの実行は継続します |
| `--cancel-on-timeout` | タイムアウト後に明示的にキャンセル; コマンドはまだタイムアウトを報告します |
| `run cancel RUN_ID` | キャンセル/finalization を待って下さい; すでに最終成果物を保持する |

計画承認のために、まず`plan show`を読んで、`--artifact-version`と`--revision`の両方を供給します。 階段プランの決定は、新しいプランには適用されません。 セッション構成の更新は、`session config show` で返されたリビジョンを要求するのと同じくらいです。 階段更新は`session_revision_conflict`を戻します。 アクティブルートエージェント、サブエージェント、Notebook ワークは、`session_busy` で更新をブロックできます。

## 構造化された出力および出口コード {/* #structured-output-and-exit-codes */}

`--json`は1つの結果を出します。 `--jsonl` は `run --wait` で利用できます。イベントをストリームし、実行結果で終了します。 2つを結合しないでください。 要求される場合のstderr でエラーが構成されます。 プロセス終了コードだけでなく、`error.code` を解析します。

以下の無効なオプション応答をローカルで再現しました。

```json
{"error":{"code":"invalid_cli_usage","message":"Use only one of --json or --jsonl."},"exitCode":2}
```

| 終了コード | 意味する |
| ---: | --- |
| 0 | コマンドが成功しました。 該当する場合、返された実行/保持状態を調べます。 |
| 1 | 一般/実行障害、タイムアウト、競合、ステータスレポートの実行サービスなし |
| 2 | 無効な CLI の使用 |
| 3 | ローカルデーモンは利用できません |
| 4 | リクエストされたプロジェクト/実行/セッション/アーティファクト/Specialistが見つかりませんでした |

`run.progress` と `stream.resync-required` を含むことができます。 再接続後再再生が利用できなくなった場合、権限のある実行状態を再読み込みします。 イベントストリームは永続的な歴史であると仮定しません。 ライフサイクルコマンドは、[ヘッドレスサービス](./server.md) で説明するフラグの制限を分離しています。

[CLI実装](https://github.com/aipoch/open-science/blob/v1.4.5/packages/open-science/cli.mjs), [上流コマンドガイド](https://github.com/aipoch/open-science/blob/v1.4.5/packages/open-science/CLI.md).

技術的な参照: [CLI契約](https://github.com/aipoch/open-science/blob/v1.4.5/packages/open-science/CLI.md)。

## 無人走行 {/* #unattended-runs */}

`--permission-prompts none` を `run` に追加して、無期限に待機する代わりに、未解決の人間の相互作用を低下させます。 選択した承認プロファイルと記憶された助成金はまだ適用されます。 ユーザの質問が拒否され、ヒューマンレビューが必要な計画は拒否されます。 これは、すべてのアクションを承認しません。

```bash
open-science run --project "Sequence and PDF Research" \
  --prompt "Summarize the existing public-data result. Do not request user input." \
  --approval-profile ask --permission-prompts none --wait --jsonl
```

オプションは、この呼び出しにのみ適用され、セッションの設定として保存されません。 `--plan-first`と併用できません。 最終的なステータスとエラーを調べる: 人間の待ちを避けてタスクの完了を保証するものではありません。 ホスト機能`permission-prompts-none`のクライアントチェック。 古いホストが`unsupported_capability`を返す場合、マッチングクライアントとアプリを更新します。

## Windowsランチャーパス {/* #windows-launcher-paths */}

v1.3.5 以降、Windows デスクトップインストーラーはサイレント実行時も `open-science` コマンドランチャーを導入します。新しい PowerShell で `Get-Command open-science`、続けて `open-science --help` を実行してください。見つからない、または古いインストールを指す場合は **Settings → General → Command line tool → Install command** と表示される PATH 手順を使います。作業を送信する前にバックエンドとモデルの準備状態も確認してください。

## サービスを起動せず CLI の情報を確認する {/* #local-information */}

```bash
open-science version --json
open-science help run
open-science paths --json
open-science paths --profile /ABSOLUTE/PATH/TO/PROFILE --json
```

これらのコマンドはバックエンドが停止していても使えます。 `version` が表示するのは実行したインストールのバージョンであり、接続先サービスのバージョンではありません。 `paths` が表示するのは `cliPath`, `nodePath`, `startupConfigRoot` および `discoveryConfigRoots`です。実行中のサービスや研究データの保存先を特定するものではありません。プロファイルの明示指定は起動・検出先を選びますが、作成はしません。パスにはローカルユーザー名が含まれる場合があるので、共有前に確認してください。

## 外部のMCPクライアントを接続 {/* #external-mcp */}

同じ設定に三つのローカル **stdio** 入口を設定します。**core** は設定と交付、**research** はプロジェクト・セッション・実行・決定、**literature** は文献操作です。v1.4.1 の初期化は設定を登録するだけで後端を起動しません。実行ファイルと設定パスを置き換えてください：

```json
{
  "mcpServers": {
    "open-science-core": {
      "command": "/absolute/path/to/open-science",
      "args": [
        "mcp",
        "--group",
        "core",
        "--config-root",
        "/absolute/path/to/profile"
      ]
    },
    "open-science-research": {
      "command": "/absolute/path/to/open-science",
      "args": [
        "mcp",
        "--group",
        "research",
        "--config-root",
        "/absolute/path/to/profile"
      ]
    },
    "open-science-literature": {
      "command": "/absolute/path/to/open-science",
      "args": [
        "mcp",
        "--group",
        "literature",
        "--config-root",
        "/absolute/path/to/profile"
      ]
    }
  }
}
```

初期化後は **get_service_status** を確認します。対象設定で起動が必要な場合のみ **start_service** を明示的に実行します。新サービスは既定で OS がポートを割り当て、既存サービスは元のポートを維持します。停止中でもローカルガイドと能力一覧は読めます。クライアントを閉じても明示的に起動したサービスは止まりません。作業後に意図して停止してください。

クライアントで各入口のツールを検出します。作業前に **list_capabilities**、**describe_capability** を確認し、**get_agent_guide** または `openscience://agent/guide` を読んでください。推測した名前ではなく返されたリソース ID を使います。対応する CLI 検出コマンドは次のとおりです。

```bash
open-science tools list --json
open-science tools list setup --check-service --profile /absolute/path/to/profile --json
open-science tools describe doctor --json
open-science tools call get_agent_guide --json
```

`tools list` と `tools describe` はカタログの確認用です。`--check-service` は既存サービスを調べるだけで起動しません。`tools call` は標準入力の JSON オブジェクトを受け取り、機能によっては書き込みを実行します。再試行前に元の受領記録と Run の状態を確認してください。クライアント要求の取り消しでは受理済み Run は止まりません。**cancel_run** を明示的に使用します。接続はローカル stdio であり、リモート MCP URL ではありません。

クライアントは、プロフィールの既存の権限の下で動作します。 永続的なプロジェクトを作成したり、設定を変更したり、ファイルやインカーモデルのコストを記述する作業を開始したりできます。 Open-Science では、承認がまだアクションを必要とする場合があります。 書き込みを繰り返す前にタイムアウト後の現在の状態を調べます。 クライアントを閉じたり、リクエストをキャンセルしても、承認された研究をキャンセルしません。**cancel_run**は明示的に使用してください。 [公式MCPツールと権限の参照](https://github.com/aipoch/open-science/blob/v1.4.5/packages/open-science/CLI.md#external-agents-through-mcp) を参照してください。

パッケージのコマンドは、[CLI の輸入および輸出](../guides/research-packages.md#local-package-transfer) に従って下さい。

### ホストの内蔵ブラウザーで開く {/* #builtin-browser */}

Codex Desktop や Doubao Work で Core MCP の `open_in_builtin_browser` を使います。例は順にホーム、モデル、Notebook 実行環境、プロジェクトのセッションです。1回に1オブジェクトを渡し、最後の例は両 ID を置き換えます。

- `{}`
- `{"section":"model"}`
- `{"section":"notebook"}`
- `{"projectId":"<id>","sessionId":"<id>"}`

`host_open_required` はホスト側の操作待ちです。リンクはこのインスタンスへの1回限りのアクセス用で、有効期間は60秒です。記録、先読み、共有せず内蔵ブラウザーに直接渡し、タブを確認します。非対応なら `open_setup` または `open_session` でシステムブラウザーを使います。

### 研究動画 {/* #session-film */}

[ターミナルで研究動画を管理する](../guides/research-films.md#film-cli) · [SDK / MCP](api.md#film-api)

### CLIパッケージの回復 {/* #mcp-installation-recovery */}

MCP が `Cannot find package '@modelcontextprotocol/sdk'` で終了した場合、CLI は `Missing @aipoch/open-science-<platform>` を報告し、クライアントとそのプラットフォームパッケージを修復します。 マッチした現在のリリースをオプションの依存関係にインストールします。

```bash
npm install --global --include=optional @aipoch/open-science@1.4.5
```

`startup_unconfirmed` では、`open-science status --config-root /absolute/path/to/profile --json` を調べて、実際の起動エラーを読み取り、`open-science start --no-open --config-root /absolute/path/to/profile` を実行します。 ポートが既に占有されている場合は、どのプロファイルが何かを停止する前にそれを所有しているかを確認してください。 報告された原因を解決した後、**list_projects**をリトリートします。 ツールの発見だけでは、作業バックエンドが確認されません。

## 自動処理のためにサービスを維持する {/* #persistent-service */}

デスクトップ終了後も CLI、ブラウザー、SDK の処理を続ける場合、対象プロファイルで `open-science start --no-open --json` を実行します。v1.0.6 では継続設定を一つ作り、繰り返しても増えません。通常の `stop` は設定を解除しますが、App 接続中はサービスが残ります。[ライフサイクルの結果](server.md#lifecycle-commands)を読み、成功終了コードだけで停止済みと判断しないでください。

## 文献ライブラリと連携 {/* #literature-library */}

デスクトップアプリと同じ実行中のプロファイルに対してCLIを使用します。 `literature search` すでにそのライブラリで参照を検索します。オンラインペーパーディスカバリークエリではありません。

```bash
open-science literature search "single-atom catalyst" --limit 20 --json
open-science literature show <item-id> --json
open-science literature styles
open-science literature format <item-id> --style apa --locale en-US
open-science literature lookup 10.1038/s41467-018-08136-3 --json
```

`lookup` メタデータソースに連絡します。レコードをインポートしたり、PDFをダウンロードしたりすることはありません。 使用条件 `literature add <identifier>` 解決された参照を保存します。 bibliographyファイルの場合、コミットする前にプレビューします。

```bash
open-science literature import ./references.bib --json
open-science literature import ./references.bib --commit --duplicates reuse --json
open-science literature link <item-id> --project "My project"
open-science literature status read <item-id>
```

なし **コンテンツ**, `import` プレビューのみ。 サポートされているファイルは、BibTeX、RIS、NBIB を含む。 重複ポリシーは `reuse`, `separate` そして、 `fill-missing`. `link` プロジェクトの既存の参照を関連付ける。PDFをコピーしない。 インポートが参照を保存しますが、プロジェクト linking が失敗した場合は、再度インポートするのではなく、返された ID をリトライしてください。

使用条件 `literature collection create`, `collection add` そして、 `collection remove` レコードを整理する。 `literature trash` 参照をゴミ箱に移動します。 `literature restore` それらを回復. 選択したIDを書き込み前にチェックします。 ライブラリツールの読み込み/書き込みも [MCPの特長](#external-mcp); 権限と入力スキーマはまだ適用されます。

## クリーンなインストールでデフォルトエージェント {/* #default-agent */}

v1.3.3 クリーンなスタート CLI ビルトインとの取付け Open-Science エージェント。 プロファイルを初期化し、サービスを開始し、ローカルWebワークスペースで**Settings → Agent**を検査します。 外部エージェント SDK はオプションです。 タスクを実行する前にモデルを接続します。 設定されたランタイムの選択肢は、このクリーンインストールのデフォルトとは別々に残ります。 [エージェントの選択肢](../guides/frameworks.md#default-runtime).
## 1つの組み込みのエージェント・ランをトレース {/* #otel-traces */}

バックエンドの [OTLP 受信機および捕獲の細部](diagnostics.md#agent-tracing) を構成し、1 つの実行に対して明示的にオプトインします。

```bash
open-science run --project <project-id> --prompt-file ./task.md --otel-traces --wait
```

`--otel-traces` は `--session <session-id>` で会話を再開する場合にも使えます。プロジェクトのスイッチが無効でも、この Run だけトレースを有効にします。保存済みのプロジェクトやセッション設定は変更しません。フラグを省略すると、実行を開始する時点のプロジェクト設定を使います。

ホストが `run-otel-traces` に対応し、内蔵 Agent と有効なエクスポーター設定を使用している必要があります。外部フレームワークを選択している場合や接続先が未設定の場合は、Run の準備に失敗します。開始後の送信失敗はアップロード診断に記録されますが、Run は続行できます。Run の結果とは別に接続先への到達を確認してください。

## 拡張されたローカル操作を確認する {/* #local-controls */}

**list_capabilities** と **describe_capability** で所定バージョンの引数を調べます。会話表示と分岐、ファイル版・アップロード、Notebook 履歴とページ単位出力、提供元、SSH ホストを扱えます。分岐切替前に現行の revision を読み、返された ID を使用してください。

`.science` 研究パッケージは[インポート・確認・承認後 Fork](../guides/research-packages.md#cli-package-transfer)、更新前は[事前検査](server.md#guarded-upgrade)へ。SSH パスワードは案内されたローカルの非表示入力に記入し、チャット・引数・ログに入れません。
