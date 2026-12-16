# SOFI MAXIMUM

SoFi Technologies（$SOFI）の非公式ファンサイトです。公式サイトではなく、提携も承認もありません。投資助言でもありません。

数字、引用、日付は 2026-12-16 および 2026-12-17 時点の調査資料だけを使っています。チャートは `data/` の CSV と JSON を `js/data.js` に埋め込んだものです。

## ページ

| ファイル | 内容 |
|---|---|
| `index.html` | ホーム。見出しのKPI |
| `outlook.html` | 知識ベースからの今後の見立て。強気・基準・弱気 |
| `executive.html` | 経営者向けサマリー |
| `short.html` | 空売り論争。主張、反論、その後の開示 |
| `financials.html` | 売上、会員、商品、EPS、預金などのチャート |
| `credit.html` | 償却率の履歴と2026年の証券化 |
| `earnings.html` | 2021年からの決算と、決算日の株価 |
| `products.html` | 商品名ごとのカタログ。金利、手数料、図版 |
| `press.html` | 2026年の発表 |
| `competitors.html` | 17銘柄のバリュエーション |
| `consumer.html` | 評価と苦情 |
| `community.html` | 掲示板と日本語の投稿 |
| `sentiment.html` | アナリスト、空売り、Form 4 |
| `analysts.html` | レーティングの変化とオプション |
| `holders.html` | 役員報酬、機関投資家、ETF、Form 144 |
| `ceo.html` | Anthony Noto の発言 |
| `careers.html` | 従業員と報酬 |
| `stadium.html` | SoFi Stadium とブランド |
| `history.html` | 年表と M&A |
| `legal.html` | 規制と訴訟 |
| `partners.html` | 提携と海外 |
| `altdata.html` | Web、アプリ、CFPB |
| `calendar.html` | 次の決算と FOMC |
| `culture.html` | 文化と ESG |
| `sources.html` | 出典、方法、写真クレジット |

## ローカルで開く

ビルドは不要です。このフォルダがそのまま静的サイトです。

```bash
python3 -m http.server 8765
```

ブラウザで <http://127.0.0.1:8765> を開きます。`file://` でもページは開きます。チャート用の数字は `js/data.js` に入っているので、サーバがなくてもチャートは動きます。

## デプロイ

フレームワークもビルドコマンドもありません。公開ディレクトリはリポジトリのルートです。

### Vercel

1. このリポジトリを Vercel にインポートする。
2. Framework Preset は Other。
3. Build Command は空にする。
4. Output Directory は `.`（リポジトリのルート）。

または、このフォルダで `npx vercel` を実行し、ビルドなしの静的配信を選ぶ。

### Netlify

1. リポジトリを Netlify に接続する。
2. Build command は空。
3. Publish directory は `.`。

フォルダを Netlify Drop にドラッグしても公開できます。

### GitHub Pages

1. リポジトリの Settings → Pages。
2. Branch は `main`、Folder は `/ (root)`。
3. 保存する。

ルートに `.nojekyll` があります。Jekyll は使いません。CSS、JS、画像、ページ間リンクはすべて相対パスです。`<base>` タグはないので、`https://<user>.github.io/<repo>/` のようなプロジェクトサイトのサブパスでも、そのディレクトリに置けばそのまま開きます。

## 写真

Wikimedia Commons のクリエイティブ・コモンズ画像を、幅を縮めて同梱しています。作者とライセンスは `sources.html` のクレジットにあります。SoFi のロゴは使っていません。

## 免責

これは非公式のファンサイトです。SoFi Technologies, Inc. とは無関係で、提携・承認・後援のいずれもありません。投資助言ではありません。
