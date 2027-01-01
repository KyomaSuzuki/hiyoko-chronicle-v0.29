# ひよこクロニクル — キャンディ・キングダム v0.29

スマホ・タブレット・PC向けの育成＋魔法カード対戦ゲームです。すべて独自のキャラクター・ゲームルール・UIで構成しています。

## 起動方法

ZIPを解凍し、フォルダ内で実行します。

    python3 -m http.server 8000 --directory dist

ブラウザで http://localhost:8000 を開いてください。ビルドや追加ライブラリは不要です。PWAは対応ブラウザ・HTTPSまたはlocalhostで利用できます。

## 遊び方

- 初めは黄色いひよこを育て、育て方で七属性（光・闇は隠し属性）に進化させます。
- 仲間画面で最大3羽を編成し、21枚デッキをバランス、速攻、サポートから選びます。
- 王国マップの練習戦・王国戦でCPUのライバルと対戦します。
- 最初の手札は5枚。以降はターンごとに2枚補充（上限7枚）。マナは3から最大5に成長し、各ターン全回復します。
- 魔法カードは使用後ターン終了。サポートカードはマナがあれば連続使用できます。控えと交代するには1マナ必要（ターン1回）。
- 元気が0になったキャラクターは試合中お休みし、次の試合で全回復します。

## 構成

- dist/index.html：ゲーム画面
- dist/game.js：育成、対戦、セーブ、UIのロジック
- dist/style.css：デザイン、レスポンシブ対応
- dist/assets/：ひよこ、ライバル、背景、アイコンの全画像
- dist/manifest.webmanifest、dist/sw.js：PWA
- tests/smoke.cjs：自動テスト
- .github/workflows/：GitHub Pages設定
- wrangler.jsonc：Cloudflare Workers静的アセット設定
- .openai/hosting.json：既存ChatGPT Site用のデプロイ設定（外部ホストでは不要）

## テスト

Node.jsを用意し、リポジトリのルートから以下を実行します。

    node --check dist/game.js
    node --check dist/sw.js
    node tests/smoke.cjs

## 公開する場合

GitHub PagesはGitHub ActionsのPages設定を選択し、収録ワークフローを実行します。Cloudflare Workersは収録のwrangler.jsoncを使い、認証したCloudflareアカウントでデプロイします。Cloudflare Pagesを使用する場合、静的ファイルの公開ディレクトリは dist です。詳しくは README.md と各サービスの公式ドキュメントを参照してください。

保存データはブラウザごとにローカル保存されます。別ドメインに移行する際は育成画面の設定からJSONを書き出し、新しい公開先で読み込んでください。途中の試合はJSONに含まれません。

このZIPにはソース・画像・テスト・公開設定を含めています。個人のプレイデータ、認証トークン、Gitの内部履歴は含めていません。オンライン対人戦は未実装です。
