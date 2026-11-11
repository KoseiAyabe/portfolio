# AGENTS.md

このファイルは、Codex（Codex.ai/code）がこのリポジトリで作業する際の前提知識をまとめたものです。

## 概要

Kosei Ayabe の個人ポートフォリオサイト。**素の HTML / CSS(SCSS) / JavaScript による完全な静的サイト**で、
ビルドツール・`package.json`・タスクランナーは無い（SCSS のコンパイルのみ手動、後述）。

- 公開 URL: <https://ayb-fixed-stars.work/>（日本語版は <https://ayb-fixed-stars.work/ja/>）
- リポジトリ: <https://github.com/KoseiAyabe/portfolio>
- 公開ディレクトリ: `public/`（この配下がそのまま Web ルート）

## ディレクトリ構成

```
portfolio/
├── README.md                     ← 対外向け説明（日英併記）
├── AGENTS.md                     ← このファイル
├── package.json                  ← devDependency は Dart Sass のみ。build:css / watch:css スクリプト
├── package-lock.json             ← バージョン固定（★コミット対象）
├── node_modules/                 ← gitignore
├── .gitignore                    ← .DS_Store / .vscode/ / settings.json / .Codex/settings.local.json / node_modules/
└── public/                       ← ★ Web ルート
    ├── index.html                英語トップ（1ページ構成、約1,450行）
    ├── ja/
    │   ├── index.html            日本語トップ（index.html とほぼ同一マークアップ、アセットは ../ 参照）
    │   └── 100/index.html        日本語「100 THINGS」ページ（アセットは ../../ 参照）
    ├── 100/index.html            英語「100 THINGS」ページ（独立レイアウト。旧称 "likes"）
    ├── css/
    │   ├── main.css              scss/main.scss のコンパイル成果物（★コミット対象）
    │   ├── main.css.map          同上のソースマップ（コミット対象）
    │   ├── 100.css               「100 THINGS」ページ専用。手書き（SCSS ソースなし）
    │   ├── modaal.css            Modaal 用スタイル（手書き/ベンダー。scss/modaal.scss とは別管理）
    │   └── ig-embed.css          Instagram 埋め込みキット付属
    ├── scss/
    │   ├── main.scss             _style と 5 テーマ partial を @use で読み込むだけのエントリ
    │   ├── _style.scss           スタイル本体（約2,150行の単一ファイル）
    │   ├── modaal.scss           Modaal v0.4.4 のベンダーソース（main.scss には import されず、ビルド非対象）
    │   └── themes/
    │       ├── _theme_normal-day.scss
    │       ├── _theme_normal-night.scss
    │       ├── _theme_forest.scss
    │       ├── _theme_ocean.scss
    │       └── _theme_land.scss  各テーマの :root[data-theme="..."] CSS 変数セット
    ├── script/
    │   ├── headerScroll.js       固定ヘッダーのスクロール挙動（共通 initHeaderScroll()）
    │   ├── script.js             トップページの挙動（下記参照）
    │   ├── hundred.js            100 THINGS ページ用（ヘッダー＋モバイルメニュー）
    │   ├── themeSwitcher.js      テーマ切替＋背景動画差し替え
    │   ├── ig-embed.js           Instagram 取得・描画（外部キット由来）
    │   └── modaal.js             Modaal 本体（ベンダー、jQuery プラグイン）
    └── images/
        ├── profile.png
        ├── timeline/             HISTORY セクション用（6枚）
        ├── works/                WORKS セクション用（6枚）
        ├── icon/                 favicon / ハンバーガー / SNS アイコン（svg・png）
        └── 100/                  「100 THINGS」用（約100枚。番号ズレ・未使用の重複あり。後述）
```

補足:
- 背景動画はリポジトリに含まれず、Cloudflare R2 から配信（後述）。
- `public/.Codex/settings.local.json` は権限許可の履歴、`public/.vscode/settings.json` は Live Server のポート設定（5501）。

## 技術スタック

| 種別 | 内容 |
| --- | --- |
| マークアップ | 素の HTML（テンプレートエンジンなし） |
| スタイル | SCSS → **Dart Sass**（npm `sass`）でコンパイル。CSS カスタムプロパティでテーマ切替 |
| スクリプト | 素の JavaScript（バンドラーなし）＋ jQuery |
| CDN: jQuery | 3.7.1（`code.jquery.com`） |
| CDN: Swiper | `unpkg.com/swiper/swiper-bundle`（★バージョン未固定）。HISTORY スライダーで使用 |
| CDN: Font Awesome | 6.5.1（cdnjs） |
| CDN: Devicon | 2.15.1（jsDelivr）。SKILL セクションの技術アイコン |
| Google Fonts | Didact Gothic / M PLUS 1p / Titillium Web |
| 同梱ベンダー: Modaal | `script/modaal.js` + `css/modaal.css` + `scss/modaal.scss`。画像ギャラリー（`.gallery`）と WORKS モーダル（`.work-modal-trigger`） |
| Instagram 埋め込み | `script/ig-embed.js`（+ `css/ig-embed.css`）。外部キット `~/Dev/ig-embed-kit` からコピーして使用 |

## CSS / SCSS のビルド手順

初回のみ（リポジトリ直下）:

```bash
npm install          # Dart Sass（devDependency）を入れる
```

SCSS を編集したら `css/main.css` を再生成する:

```bash
npm run build:css    # 1回コンパイル（sass public/scss/main.scss public/css/main.css --style=expanded）
npm run watch:css    # 変更を監視して自動コンパイル
```

- 使用コンパイラは **Dart Sass**（`package.json` の devDependency。Ruby / rbenv は不要）。
- ソースマップは既定で出力され、`css/main.css` 末尾に `sourceMappingURL` コメントが付く。
- **`css/main.css` と `css/main.css.map` はコミット対象**（デプロイ工程が無く `public/` を直接配信するため）。
  SCSS を変更したら必ず `npm run build:css` を実行して両方をコミットすること。
- `css/100.css` / `css/modaal.css` / `css/ig-embed.css` は SCSS を経由しない。**直接編集**する。
- `scss/modaal.scss` は Modaal v0.4.4 のベンダーソースで、`main.scss` からは import していない。
  Modaal の見た目調整は `css/modaal.css` を直接触るか、`_style.scss` 側のスコープ付き上書き
  （`.work-modaal { .modaal-* { ... } }`）で行う。

## JavaScript の構成

`index.html` 末尾での読み込み順:

```
ig-embed.js  →  jQuery  →  Swiper(bundle)  →  headerScroll.js  →  script.js  →  themeSwitcher.js(defer)  →  modaal.js
```

その後インラインで `$(".gallery").modaal(...)` と `$(".work-modal-trigger").modaal(...)` を初期化。

- **`script/headerScroll.js`** … 固定ヘッダーのスクロール挙動の共通関数 `initHeaderScroll(el, opts)`。
  `opts` は `hideMinY`（この位置より上では隠さない）/ `revealDelta`（ちらつき防止の移動量閾値）/
  `scrolledAtY`（越えたら `.scrolled` 付与、`null` で無効）。index と 100 ページの両方が読み込む。
- **`script/script.js`** … トップページの挙動をまとめて担当:
  - ヘッダーのスクロール挙動 → `initHeaderScroll(#header, { revealDelta: 100, scrolledAtY: 800 })`
  - メインビジュアルのタイピングアニメーション（`#typing-text`）
  - セクションタイトルのスクロール連動フェードイン（`.section-title h1[data-text]` を汎用取得。`--after-opacity` を更新）
  - スキルバーのアニメーション（IntersectionObserver、`.skill-fill` に `.animate` 付与）
  - スキルボックスのクリックで詳細（`.skill-details`）を一括開閉
  - Swiper（`.timeline .swiper-container`）初期化。768px 未満は横方向、以上は縦方向
  - ハンバーガーメニュー（`.mobile-menu` に `.active`）
- **`script/themeSwitcher.js`** … `<html data-theme>` の切替と、テーマに応じた背景動画（R2）の差し替え。
  `.mode-btn`（ナビ／モバイルメニューのテーマボタン）のクリックを購読。**ページ読み込みのたびにランダムでテーマを選択**（永続化なし）。
- **`script/ig-embed.js`** … Instagram プロキシから投稿とプロフィールを取得して `#ig-root` 内に描画。
  ファイル冒頭の `isShow*` 定数群（`isShowCaption`, `isShowLikeCount`, `displayPostsMode` など）で表示項目を制御。
  `displayPostsMode = 2`（カード＝スライダー表示）が現在の設定。
- **`script/hundred.js`** … 100 THINGS ページ（`100/`・`ja/100/`）専用。`initHeaderScroll(#likes-header,
  { hideMinY: 80 })` の呼び出しと、モバイルメニュー開閉（`#likes-mobile-menu` に `.open`）。
  100 ページは `headerScroll.js` → `hundred.js` の2本だけを読み込む（`script.js` は Swiper 等
  このページに無い要素を前提とするため読み込まない）。

## トップページのセクション

`index.html` / `ja/index.html` は 1 ページ構成。`#id` の順:

1. `#mainvisual` … 背景動画（`#main-video`）＋タイトル＋タイピングテキスト
2. `#profile` … 自己紹介文＋SNS リンク（`.fas_sns_circlecolor`）
3. `#skill` … スキル 10 件。`.skill-box` ごとにバー（`.skill-90` 等の % クラス）＋クリックで詳細
4. `#timeline-section` … HISTORY。Swiper。タイトルスライド＋年代スライド 6 枚（`data-year`）
5. `#works` … 制作事例 5 件（HANA\*HANA / negura campground / Queue management / IELTS Writing Lab / Aina）。
   各カードに Modaal のインラインモーダル（`#work-modal-*`, `display:none`）
6. `#gallery` … Instagram 埋め込み（`#ig-root` > `#ig-title` / `#ig-profile` / `#ig-embed`）
7. `#hundred-things` … 「100 THINGS」の予告。無限スクロールのティッカー 2 段 → `100/` へのリンク
8. `#contact` … Formspree へ POST するフォーム
9. `#footer` … SNS アイコン＋コピーライト

## テーマ機構

- テーマは 5 種: `normal-day` / `normal-night` / `forest` / `ocean` / `land`
- `<html data-theme="...">` を切り替えると、`scss/themes/_theme_*.scss` で定義された CSS 変数
  （`--main-color1`, `--font-color1`, `--skill-*`, `--title-color*` など）が差し替わる。
- 同時に `themeSwitcher.js` が背景動画を差し替える:

  | data-theme | 動画 URL（`https://pub-5ac53b554a7a41cfa02002794e034c48.r2.dev/main/`） |
  | --- | --- |
  | normal-day | `normal.mp4` |
  | normal-night | `night.mp4` |
  | forest | `forest.mp4` |
  | ocean | `ocean.mp4` |
  | land | `sand.mp4` |

- `_style.scss` の `:root`（無指定時のデフォルト）に `normal-day` と同じ値が**重複定義**されている。
- テーマ選択は初回ロード時にランダム。`localStorage` 等での保持はしていない。

## 外部サービス / エンドポイント

すべてクライアント側に直書き（いずれも公開して問題ない値）。

| 用途 | 値 |
| --- | --- |
| Google Analytics | gtag `G-HEW8DMVSQ0`（全 4 ページの `<head>` 付近に直書き） |
| Contact フォーム | Formspree `https://formspree.io/f/xzznwyay`（`#contact-form` の action） |
| 背景動画 | Cloudflare R2 バケット `pub-5ac53b554a7a41cfa02002794e034c48.r2.dev/main/*.mp4` |
| Instagram | 自前の Cloudflare Worker プロキシ `https://ig-proxy.kosei-find20.workers.dev`（`/media`, `/profile`）。**アクセストークンは Worker 側に隠蔽**。`ig-embed.js` の `IG_PROXY_URL` |

## 編集時の注意（重要）

- **同じ変更を EN/JA の複数ファイルに反映する必要がある。**
  - トップの内容 → `public/index.html` と `public/ja/index.html`
  - 100 THINGS → `public/100/index.html` と `public/ja/100/index.html`
  - アセット参照の相対パスが階層ごとに違う（`index.html` は `images/...`、`ja/` は `../images/...`、
    `ja/100/` は `../../images/...`）。コピペ時は要修正。
  - 各 HTML 内でも、PC 用ナビ（`.navbar`）とモバイルメニュー（`.mobile-menu`）がテーマボタン群と
    リンク一覧を**二重に持っている**ので、ナビ項目の追加・変更は両方に入れる。
- **キャッシュバスターは手動**。CSS/JS を更新したら各 HTML の `?v=YYYYMMDD` を更新する
  （現状は値がファイル間で不揃い: `20260307` / `20260725b` / `20260725h`）。
- **SCSS を触ったら必ず再コンパイルして `css/main.css` / `css/main.css.map` をコミット**（前述）。
- **デプロイ手順はリポジトリ外**。ホスティング/CI/CDN の設定ファイル（CNAME, netlify, vercel, wrangler,
  GitHub Actions 等）はリポジトリに存在しない。デプロイ方法が判明したらこの節に追記すること。（TODO）

## 既知の問題 / リファクタリング候補

実施は別タスク。ここでは把握している負債を優先度付きで列挙する。

> 対応済み（このファイル初版以降）: `css/main-old.css` 削除 / `_style.scss` のテーマモーダル用
> デッドコード（`.modal` 系・`.mode-select`・`.mode-name`）削除 + `themeSwitcher.js` のセレクタから
> `.mode-select` を除去 / `.gitignore` に `.vscode/` `.Codex/settings.local.json` を追加 /
> セクション見出し CSS の重複（下記）を `%section-outline-title` プレースホルダに集約し、
> `script.js` の見出し取得を `.section-title h1[data-text]` の汎用取得に変更（食い違い 3 点も統一）/
> **Ruby Sass 3.7.4 → Dart Sass（npm `sass`）へ移行**。`package.json`（`build:css` / `watch:css`）を
> 追加、`main.scss` の `@import` を `@use` 化、`.gitignore` を `node_modules/` に更新、
> 旧 `public/.sass-cache/` を削除（出力 CSS の差分は引用符・末尾ゼロ・`calc()` 省略等の整形のみ）/
> **ヘッダースクロール挙動を `headerScroll.js` の `initHeaderScroll()` に共通化**し、
> `100/`・`ja/100/` のインライン `<script>`（ヘッダー＋モバイルメニュー）を `hundred.js` に移設（挙動は不変）。

### 中

- **HTML の大量重複**: EN/JA、`100/` の EN/JA でマークアップがほぼ全複製。各 HTML 内でもナビとモバイル
  メニューが同じボタン/リンク群を二重保持。静的サイトジェネレータ（Eleventy / Astro など）か、最低限の
  パーシャル/インクルードの導入で 1 ソース化できる。
- **`_style.scss` が単一 2,150 行**: `@media (min-width: 768px)` / `1024px` の timeline 関連ブロックが
  ほぼ同内容で 2〜3 回重複している。セクション別 partial への分割と重複解消。
### 小

- **クラス名の不統一**: モバイルメニュー開閉クラスが index は `.active`、`100/` は `.open`。
  ハンバーガーも index は `<img>`、`100/` は Font Awesome の `<i>`。
- **テーマのランダム初期化**: `themeSwitcher.js` が毎回ランダム選択するため、初回描画時に背景動画の
  再読み込みフラッシュが起きる。`localStorage` で選択を永続化する余地。
- **`100/index.html` の画像ファイル名と表示番号のズレ**: 例）項目 99 が `images/100/100-genius.webp`、
  項目 100 が `images/100/99-outlookonlife.webp`。項目 13/16/38/40/72 なども連番不一致。表示自体は正しいが
  紛らわしい。`images/100/` には未使用の重複ファイル（`82-gtr.avif`, `86-speed.jpg` など）も残っている。
- **文言タイポ**: `index.html` の "Queue management sysytem"（2 箇所）。画像ファイル名の
  `inovation` / `flihgt` / `mathmatics`。
- **i18n 漏れ**: `ja/100/index.html` の `<meta name="description">` が英語のまま。
- **アクセシビリティ**: フッターの SNS `<a>` が空要素（アイコンは CSS `::before`、ラベルなし）。
  `<video>` に `poster` 属性なし。装飾アイコンへの `aria-hidden` 付与の余地。
- **Swiper の CDN バージョン未固定**（`unpkg.com/swiper/swiper-bundle`）。破壊的変更で表示が崩れるリスク。
- **キャッシュバスター `?v=` の値がファイル間で不揃い**。
