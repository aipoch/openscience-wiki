---
sidebar_position: 1
title: "設定の概要"
last_update:
  date: '2026-12-17'
---

# 設定の概要 {/* #settings-overview */}

ワークスペースの左下隅から **Settings** を開きます。 **17パネル**は**System**、**Intelligence**、**Connections**および**Workspace**に組織されます。 Skills、コネクターおよびスペシャリストは別の[リソースセンター](../guides/navigation.md#resource-center)で管理されます。 目的別に設定パネルを選択するか、ヘッダ検索を使用してください。

| グローバル・コントロール | ビーキャビター |
| --- | --- |
| `Back` / `Forward` | メイン設定パネルと詳細、追加、またはインポートサブビュー間で移動 |
| パン粉の背部ボタン | サブビューからメインパネルへ戻ります |
| `Maximize` / `Restore` | 大きいダイアログとフルスクリーン設定間の切り替え |
| `Close settings` | 正常に保存された設定を失うことなく、元のプロジェクトとセッションに戻る |
| `Dismiss settings error` | エラーバナーを閉じます。 失敗した操作は自動的に引き付けられません |
| モバイルナビゲーションボタン | 設定ナビゲーションドロワーを開くか、閉じる |

## 設定を探す {/* #find-a-setting */}

1. 設定を開き、ヘッダーに**Search settings**をフォーカスします。 **ディレクター: ⌘K** お問い合わせ macOS または **Ctrl+Kの特長** お問い合わせ Windows///////////////////////Linux 設定が有効である間、この検索に焦点を合わせます。
2. `Package mirror`、`Main model`、`Diagnostics`などのパネル名やタスクを入力します。
3. **アップ/ダウン** を使用して、結果と **エントリー** を選択してパネルを開くか、結果をクリックします。 宛先パネルは、簡単に強調表示されます。 名前付き設定を見つけます。
4. **Back** を使って戻ります。 別の設定を検索するクエリをクリアします。 パネル独自の検索フィルタは、すべての設定を検索するのではなく、リストを表示します。

この検索は、すべてのフィールドや研究文書ではなく、すべてのパネル全体に代表的な設定をカバーします。 用語が一致しない場合は、以下のパネル名またはナビゲーショングループを使用します。 会話やファイルを検索するには、設定を閉じて、[グローバル検索](../guides/navigation.md)を使用します。

## 17メインパネル {/* #the-17-main-panels */}

| グループ | パネル | それが管理するもの |
| --- | --- | --- |
| システム | [一般](../guides/appearance.md#help-center) | アプリのバージョン、アップデート、診断、CLIインストール、ウィンドウの動作とヘルプ |
|  | [外観](../guides/appearance.md) | テーマ、言語、デスクトップインターフェイスのスケールとサポートされたアプリ - アイコンの選択 |
|  | [通知](../guides/appearance.md) | タスクアラート、通知コンテンツ、システムステータス、テスト通知 |
| インテリジェンス | [モデル](../guides/models.md) | 提供者およびシナリオモデル、を含む [映像サービス](../guides/image-generation.md) |
|  | [エージェント](../guides/frameworks.md) | エージェントフレームワークのインストール、切り替え、修理 |
|  | [メモリ](../guides/memory.md) | オプトイン・グローバルとプロジェクトノート |
| 接続 | [ネットワーク](../guides/network.md) | プロキシ、パッケージミラー、Notebookリラックス/厳格なアクセスルール |
|  | [リモート](../guides/remote-access.md) | ブラウザアクセス、ペアリング、信頼できるデバイス |
|  | [Team](../guides/providers.md#lab-account) | デスクトップ版とローカル Web 版でのログイン、割り当てモデルと使用量 |
|  | [資格情報](../tools/credentials.md) | キー、トークン、OAuth、クレデンシャルリカバリ |
|  | [コンピュート](../guides/remote-compute.md) | SSH・Slurm・Kubernetes・ハッギングフェイスジョブ・モーダル・レイ |
| ワークスペース | [タグ](../guides/tags.md) | タグとお気に入り 注文 |
|  | [権限](../guides/approval-modes.md) | デフォルトモードと保存された付与 |
|  | [ランタイム](../guides/runtimes.md) | Python/R環境とパッケージ |
|  | [ストレージ](../guides/storage.md) | データの場所、書き込みアクセスおよびディスク使用 |
|  | [使用量](../guides/usage.md) | トークン、コールおよび研究活動統計 |
|  | [アーカイブ済み](../guides/storage.md) | アーカイブされた作品の復元または永久削除 |

**Feedback** は、設定の下部にある別のエントリのままです。

:::info&#91;保存方法&#93; スイッチはすぐに保存されます。 `Save`、`Add`、または`Import`のロングフォームを使用します。 `Saving…`、`Testing…`、または`Installing…`が示されている間、アプリケーションを閉じないでください。 移行、アンインストール、削除、および広範な権限アクションは、確認が必要です。 :::

## モデル設定タブ {/* #model-tabs */}

内径 **Model**, 使用 **Conversation models** 提供者およびタスク モデルのため、 **Classification models** 任意機能選択およびスマートなコレクションのために、および **Local capabilities** PDF抽出、OCRおよび研究のナレーションのため。 これらは、追加の設定パネルではなく、モデル内のタブです。 お問い合わせ [ローカルリソース](../guides/models.md#local-capabilities).

**Conversation models → Scenario models → Text to speech** · [ナレーションの言語と声を選ぶ](../guides/research-films.md#speech-services)

ヘッダ検索では、**⌘K / Ctrl+K** を使用します。 現在のパネルやダイアログの検索を集中するには、そのフィールドが利用可能になったときに **&lt;unk>K / Ctrl+Alt+K** を使用します。 [検索ショートカット](../guides/shortcuts.md#local-settings-search) を参照してください。

## 設定からインストールされたリソースを開く {/* #resource-shortcuts */}

設定の**Skills**、**スペシャリスト**、**Connectors**ショートカットを使用して、リソースセンターにインストールされたカテゴリを開きます。 以前の設定位置を再開します。 これらは、リソース管理のショートカットであり、追加の3つの設定パネルではありません。 マーケットプレイスの発見とインストールリソースの設定は、別のビューのままです。
