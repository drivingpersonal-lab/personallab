# 運転パーソナルラボ

運転に対する不安を「知識・技術・経験・環境」の4分類で診断する Web アプリです。
16問・約1分の質問に答えると、自分の不安タイプとアドバイスが表示されます。

- フレームワーク: Next.js 14 (App Router) + React 18 + TypeScript（**静的書き出し**）
- スタイル: Tailwind CSS
- 状態管理: Zustand（localStorage に永続化）
- グラフ: Recharts
- ホスティング: **GitHub Pages**

診断結果はブラウザの localStorage にのみ保存されるため、**サーバー・データベース・環境変数の設定は一切不要**です。

---

## Use this template で GitHub Pages にデプロイする手順

このリポジトリは GitHub の「Use this template」機能でコピーするだけで、そのまま GitHub Pages に自動デプロイできます（GitHub Actions が用意済み）。

### 1. テンプレートから新しいリポジトリを作成

1. このリポジトリのページ右上にある緑色の **「Use this template」** ボタンをクリック
2. **「Create a new repository」** を選択
3. 自分の GitHub アカウントを選び、リポジトリ名を入力
4. **公開範囲は「Public」**（GitHub Pages の無料プランには Public が必要）
5. **「Create repository」** をクリック

### 2. GitHub Pages を有効化

1. 作成したリポジトリの **Settings → Pages** を開く
2. **Source** を **「GitHub Actions」** に変更
3. 設定を保存

### 3. デプロイを実行

`main` ブランチに何かをコミット & push すると、`.github/workflows/deploy.yml` が自動的にビルドして公開します。

すぐに試したい場合:
- リポジトリの **Actions** タブ →「Deploy to GitHub Pages」→ **「Run workflow」** から手動実行も可能

数分後、以下の URL でアクセスできます:

```
https://<あなたのユーザー名>.github.io/<リポジトリ名>/
```

URL は **Settings → Pages** にも表示されます。

### 4. （任意）独自ドメインを設定

独自ドメイン（例 `example.com`）を使う場合:

1. **Settings → Pages → Custom domain** にドメインを入力
2. リポジトリ直下に `public/CNAME` を作成し、ドメイン名を 1 行で記載
3. `.github/workflows/deploy.yml` の `NEXT_PUBLIC_BASE_PATH` 行を削除（または空文字列に変更）
   - 独自ドメインの場合 basePath は不要なため

---

## ローカルで開発する

```bash
# 依存関係をインストール
npm install

# 開発サーバを起動
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開きます。

### よく使うコマンド

| コマンド | 内容 |
|---|---|
| `npm run dev` | 開発サーバ起動 |
| `npm run build` | 本番ビルド（静的書き出し → `out/`） |
| `npm run lint` | ESLint チェック |

### ビルド成果物をローカルで確認したい場合

```bash
npm run build
npx serve out
```

---

## カスタマイズ

| やりたいこと | 編集するファイル |
|---|---|
| 質問内容を変える | `constants/questions.ts` |
| 不安タイプの定義を変える | `constants/anxietyTypes.ts` |
| アドバイス文を変える | `constants/adviceContent.ts` |
| トップページの文言・デザイン | `app/page.tsx` |
| 結果ページのデザイン | `app/result/ResultContent.tsx` |
| お問い合わせリンクの飛び先 | `app/result/ResultContent.tsx` 内の `https://drivingpersonal-lab.com/#contact` を書き換え |

---

## 仕組み（GitHub Pages 向けの工夫）

- `next.config.mjs` で `output: 'export'` を指定し、`out/` ディレクトリに完全な静的ファイルを書き出します。
- `/diagnosis/[step]` は `generateStaticParams` で 1〜16 を事前生成しています。
- GitHub Pages はリポジトリ名がパスに含まれる（例: `https://user.github.io/repo/`）ため、Actions が自動的に `NEXT_PUBLIC_BASE_PATH=/<リポジトリ名>` を注入してビルドします。
- `out/.nojekyll` を生成して GitHub の Jekyll 処理を無効化しています（`_next/` 配下を正しく配信するため）。

---

## ライセンス

[LICENSE](./LICENSE) を参照してください。
