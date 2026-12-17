---
title: "初回設定"
last_update:
  date: '2026-12-17'
---


# 初回設定 {/* #first-time-setup */}

v1.4.0 以降は **歓迎画面 → プロバイダー接続 → 完了確認** の順に進みます。保存先、Agent、Notebook を先に変更したい場合だけ **Advanced options** を使います。後から設定することもできます。

## 歓迎画面から接続する {/* #welcome */}

1. **Welcome to Open-Science.** のアニメーション終了後、**Next** を選びます。
2. **Bring the AI you already use.** でプロバイダーを選びます。Codex は **Import existing Codex sign-in** または **Sign in with Open-Science** を選びます。カードにポインターを重ねるかフォーカスすると操作が表示されます。ランタイム準備が表示されたら完了を待ちます。
3. API は **Have an API key?** から専用欄にキーを入力します。その他のプロバイダーは **Advanced mode** を開きます。資格情報を画面撮影や会話に含めないでください。
4. 接続成功後、**You’re ready to explore.** のプロバイダーを確認し、**Start exploring** を選びます。[最初の依頼](first-project.md)を送る前に主モデルを確認します。

地域別の契約では **CodeBuddy** カードを選びます。手順は[初期設定で CodeBuddy を接続する](providers.md#codebuddy-welcome)。

![初回設定のプロバイダー接続](/img/open-science/v1.4.0/onboarding-connect.webp)

失敗時は表示された原因を修正して再試行します。保存済みプロバイダーや Active の Agent だけでは推論成功を示しません。[認証方法](providers.md)。

## 詳細オプション {/* #1-environment */}

**Advanced options** は **Data location → Agent runtime → Model provider → Notebook runtime** を開きます。環境確認は必要ですが、通常の歓迎フローでは独立した最初のページではありません。表示された保存権限、OS 資格情報ストア、ランタイムの問題を解決して再確認します。モデル接続テストとは別です。

## データの場所 {/* #2-data-location */}

**Browse…** で長期利用する親フォルダーを選び、管理対象の完全なパスを確認します。成果物、Notebook、環境はデータ側に、設定と会話履歴は構成側に保存されます。現在の場所なら **Continue** で進みます。変更時は **Restart to set up your data?** で **Restart** を選ぶと適用後に再開し、**Keep default** は変更を破棄します。内部フォルダーを手動移動しないでください。[ストレージ](storage.md)。

### 既存のデータフォルダを採用 {/* #adopt-an-existing-data-folder */}

認識できる既存データフォルダーは移動せず採用できます。再起動前に対象を確認し、再開後に代表的なファイルを開いてください。別のインストールの設定、会話データベース、資格情報は取り込みません。

### 保存場所が保存できないときに回復する {/* #recover-when-the-location-cannot-be-saved */}

**EACCES: permission denied** では表示パスを確認します。構成フォルダーにも書き込み権限が必要です。アクセスを回復して再試行するか、**Use default location instead** を使います。再移動前に有効なパスを確認してください。

## エージェントランタイム {/* #3-agent-runtime */}

内蔵 **Open-Science Agent** は標準で同梱されます。**Active** と必須チェックを確認して **Continue** を選びます。問題修正後は **Re-detect** で再確認します。Codex、Claude Agent、OpenCode、CodeBuddy、Pi は必要に応じた外部 Agent です。導入や検出の完了を待ってください。**Active** はモデル接続の成功を意味しません。[Agent](frameworks.md)。

![詳細設定の内蔵 Agent](/img/open-science/v1.4.0/onboarding-agent.webp)

## モデルプロバイダー {/* #4-model-provider */}

**Model provider** で認証や API 必須項目を入力し、**Test & continue** または表示されたサインインを実行します。既存接続には **Continue** が出る場合があります。エラーを修正してから進みます。内蔵 Agent の **Codex subscription** は、独立した Codex Agent への切り替えを必須としません。

## Notebook ランタイム {/* #5-notebook-runtime */}

**Notebook runtime (optional)** で Python/R を設定するか、管理 Python の準備を初回 Notebook 利用時に任せます。導入中なら完了またはキャンセル後に移動します。**Finish** は確認画面へ進み、**Start exploring** で作業領域へ入ります。コード実行前に必要な[環境](runtimes.md)を準備します。

## 最終セットアップチェックリスト {/* #final-setup-checklist */}

プロバイダー、主モデル、準備済み Agent、データパスを確認します。コードを使うなら Notebook 環境も確認し、小さな依頼の実際の出力を点検してください。初回設定完了だけでは研究手順は検証されません。

## セットアップを後で変更する {/* #change-the-setup-later */}

**Settings → Model**、**Agent**、**Runtimes**、**Storage** で変更でき、初回設定を繰り返す必要はありません。

## ソース参照 {/* #source-reference */}

[v1.4.0 の設定実装](https://github.com/aipoch/open-science/blob/v1.4.0/src/renderer/src/pages/onboarding/OnboardingWizard.tsx)。

## Skip の後にモデルを確認する {/* #skip-provider */}

**Skip to access free Kilo models.** は無料 Kilo Gateway を保存して設定を完了しますが、推論をテストしません。失敗時は再試行または **Advanced options** を使います。最初の依頼前に **Settings → Model → Main model** で Codex subscription など意図した接続を選んでください。[Kilo Gateway](providers.md#kilo)。
