# kotanbo-works.com

KOTANBO WORKS のホームページです。

React + Vite で構築し、ビルド時に GitHub・Qiita のデータを取得して静的 HTML を生成します。

## 開発環境

- Node.js 24
- pnpm 11.25.0

## ローカル開発

1. `pnpm install` で依存関係をインストール
2. `.env.example` を `.env.local` にコピー
3. `GH_API_TOKEN` と `QIITA_API_TOKEN` を設定
4. `pnpm dev` で開発サーバーを起動
5. 表示されたローカル URL にアクセス

開発時の API 応答と画像一覧はサーバーの起動中にキャッシュします。取得に失敗した場合は次のアクセスで再試行します。最新データや追加画像を反映する場合は開発サーバーを再起動します。

Vite では `VITE_` で始まる環境変数をブラウザー側から参照できます。API トークンは Node.js 側だけで扱うため、上記の変数名で設定します。

## ビルドと確認

- `pnpm lint`：Oxlint によるコード検査
- `pnpm lint:fix`：自動修正可能な lint 違反の修正
- `pnpm format`：Oxfmt による整形
- `pnpm format:check`：整形状態の検査
- `pnpm typecheck`：型チェック
- `pnpm build`：型チェック・静的ファイルの生成
- `pnpm preview`：生成結果のローカル確認
- 出力先：`dist/`
- データの更新：再ビルド・再デプロイ

`scripts/build.mjs` が Vite のビルド後に `src/render.tsx` を実行し、本文・メタ情報・初期データを HTML に埋め込みます。公開時の Node.js サーバーは不要です。

VS Code では Oxc 拡張（`oxc.oxc-vscode`）を使用します。テーマ由来の SCSS・FontAwesome の CSS・フォントは整形対象から除外しています。

## デプロイ

GitHub Actions の `Deploy to GitHub Pages` を手動実行すると、`dist/` を GitHub Pages に公開します。

- Repository secrets の `GH_API_TOKEN`：公開リポジトリを参照可能な GitHub トークン
- Repository secrets の `QIITA_API_TOKEN`：`read_qiita` スコープの Qiita トークン
- `PUBLIC_URL`：OGP に使用する公開 URL（ワークフローで設定）
