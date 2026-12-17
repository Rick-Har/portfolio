# Rick Har｜迷いを、次の一歩へ。

課題を見つけ、データと試作で「どうすれば動き出しやすくなるか」を形にするポートフォリオです。街の人流、学び、旅、イベント運営など、日常の小さな迷いを扱っています。

[日本語のポートフォリオ](https://rick-har.github.io/portfolio/) · [English version](https://rick-har.github.io/portfolio/?lang=en)

## まずは、触ってみる

読む前に操作できるデモを用意しました。すべてサンプル用の試作で、実際の参加者情報や外部サービスには接続しません。

| デモ | できること |
|---|---|
| [TRIP QUEST](https://rick-har.github.io/portfolio/projects/trip-quest/) | 旅程・予算・発見ミッションを組み合わせた旅のしおりを試す |
| [Organizer OS](https://rick-har.github.io/portfolio/projects/organizer-os/) | 架空の参加者で合宿の受付・入金状況を切り替える |
| [FocusLog 30%](https://rick-har.github.io/portfolio/projects/focuslog/) | 小さな学習記録と翌日の再現チェックを体験する |
| [天候連動コーデ提案](https://rick-har.github.io/portfolio/projects/weather-outfit/) | 気温・湿度・雨を入力し、ルールに基づく服装案を見る |

## English summary

A bilingual portfolio about turning moments of uncertainty into a clearer next step through data, research, and small interactive prototypes.

- **Explore:** [Japanese portfolio](https://rick-har.github.io/portfolio/) · [English version](https://rick-har.github.io/portfolio/?lang=en)
- **Try it:** [TRIP QUEST](https://rick-har.github.io/portfolio/projects/trip-quest/), [Organizer OS](https://rick-har.github.io/portfolio/projects/organizer-os/), [FocusLog 30%](https://rick-har.github.io/portfolio/projects/focuslog/), and [weather outfit guide](https://rick-har.github.io/portfolio/projects/weather-outfit/).
- **Selected work:** three projects lead the portfolio; additional case studies, code excerpts, and a research plan follow. Work is clearly labeled as verified, planned, or prototyped.
- **Trust:** demos use fictional/sample data or manual inputs. They do not connect to personal records or external services.
- **Build:** static GitHub Pages site with automated checks for JavaScript, local links, sitemap structure, and basic accessibility markup.

ビルド工程を使わない、GitHub Pages 向けの日本語・英語対応静的サイトです。初期表示は日本語で、ヘッダーから切り替えられます。英語表示は `?lang=en`、日本語表示は `?lang=ja` をURLに付けて共有できます。`index.html` をブラウザーで開くか、ルートで静的サーバーを起動してプレビューできます。

## 掲載内容の更新

日本語のプロフィール、代表作、ケーススタディ、研究計画、その他の活動は `content.js` にまとめています。英語の同等内容は `content.en.js` にあり、表示項目や順番を同期してください。代表作の先頭3件をメインで紹介し、4件目以降は「追加の代表作」に掲載します。画面の固定ラベルと翻訳処理は `main.js`、レイアウトは `style.css` で管理します。代表作を追加する場合は両方のデータへ、確認できる役割・成果・使用技術だけを記載してください。

```js
{
  title: "作品タイトル",
  label: "制作分野や段階",
  summary: "課題と作品の概要",
  details: [
    {
      label: "担当・工夫",
      text: "本人が担当した内容や、確認できる工夫"
    }
  ],
  caseStudy: [
    { label: "課題設定", text: "確認できる課題" },
    { label: "設計と実装", text: "実際に行った設計・実装" },
    { label: "制約", text: "未検証事項や適用範囲" }
  ],
  technologies: ["使用技術"]
}
```

`caseStudy` は課題・判断・実装・役割・検証範囲を、`details` は短い補足を折りたたみ表示します。コード例は `codeSamples` に登録し、実ソースの抜粋、出典、読みどころ、制約を添えてください。コード本文は `textContent` で表示します。その他の作品は `otherGroups` の既存グループに追加するか、新しいグループを作成します。リンクを掲載する場合は実際に公開されている URL だけを `demoUrl`、`sourceUrl`、`publicLinks` に設定してください。空欄や `http` / `https` 以外のリンクは表示されません。画像は公開可能な素材だけを相対パスで指定し、代替テキストを付けてください。

## 技術スタックとコード抜粋

代表作カードの `technologies` と `content.js` の `codeSamples` に、確認できた技術と実ソースの抜粋を記載しています。コードは `main.js` が `textContent` で表示するため、タグとして解釈されません。各サンプルの出典・読みどころと試作・架空デモの制約も併記してください。UMEDA FLOWなど、AIによる実装支援が記録された制作物も含まれます。掲載はコードの単独執筆を意味しません。

## 単一HTMLデモ

`projects/trip-quest/index.html` は、ローカルで確認した元作品の機能を参考に、公開用に別実装したデモです。元HTMLには個別の旅行・合宿の旅程プリセットが含まれ、複数箇所でテンプレート文字列を `innerHTML` に挿入しています。個別データを除き、ユーザー入力を含む表示経路の安全性を確認するまでは原本を公開しません。公開デモは元ファイルそのものではありません。

デモはローカルで `index.html` を開いて動作します。GitHub Pagesでは `https://rick-har.github.io/portfolio/projects/trip-quest/` で表示できます。入力内容はブラウザーのLocalStorageに保存され、外部APIやサーバーには送信しません。

## 追加デモ

以下は作品の考え方を体験できる公開用プロトタイプで、元の運用システムや検証済み成果を示すものではありません。個人情報・実データは使わず、外部APIにも接続しません。

- [合宿 Organizer OS](https://rick-har.github.io/portfolio/projects/organizer-os/)：架空の参加者サンプルで受付・入金状況を切り替えます。入力はページ内だけで、再読み込みすると初期状態に戻ります。
- [FocusLog 30%](https://rick-har.github.io/portfolio/projects/focuslog/)：学習記録と1行メモを追加し、翌日の再現チェックを試せます。入力はページ内だけで、保存や送信はされません。
- [天候連動コーデ提案](https://rick-har.github.io/portfolio/projects/weather-outfit/)：気温・湿度・雨を手入力し、ルールに基づく服装案を確認できます。天気APIには接続していません。

## ローカル確認

```sh
python -m http.server 8000
```

`http://localhost:8000` と `http://localhost:8000/?lang=en` を開き、日本語・英語の表示、幅375pxと1280pxでの横スクロールや文字の重なり、キーボードフォーカスを確認します。作品データが空、1件、複数件の場合も表示を確認してください。確認用データを使った場合は、最後に内容データを元に戻します。

## 自動チェック

ローカルでは Python と Node.js 20 以降を用意し、`python scripts/check_portfolio.py` を実行します。Node.js がない環境では `python scripts/check_portfolio.py --skip-js` で静的チェックだけ実行できます。GitHub ActionsではJavaScriptの構文、HTMLのローカルリンク、サイトマップ、および画像の代替テキスト・フォームラベル・リンク名などの基本的なアクセシビリティ項目を確認します。これは静的チェックであり、スクリーンリーダーや実ブラウザーを使った完全なアクセシビリティ監査の代わりではありません。

検索・共有向けに、言語ごとのcanonicalと日本語・英語のhreflang、sitemap、robots.txt、Open Graph/Twitter Card、WebSite構造化データを設定しています。`og-image.png` は外部素材を使わずに作成した1200×630の共有用画像です。言語切り替え後はページタイトルと共有用の説明・URLも表示言語に合わせて更新します。英語データは英語表示時だけ読み込みます。HTMLには日本語の見出し・紹介文を初期表示し、JavaScriptが無効な場合は作品一覧の表示に必要な案内を出します。

## GitHub Pages で公開

公開サイト: <https://rick-har.github.io/portfolio/>

GitHub Pages は `rikunoru-japanese-portfolio-website` ブランチのルートを公開元として使用します。変更をこのブランチへ push すると自動で更新されます。公開元は GitHub リポジトリの **Settings → Pages** から確認できます。

## 公開前の確認事項

表示名は Rick Har です。所属は掲載しません。個人の担当範囲が資料で特定できない作品は単独実装と主張せず、記録されたAI実装支援や検証の範囲を明示しています。

- 商業施設の来訪者予測は、元の0.221376候補をローカル再現できました。一方、再現用学習では外側の評価foldを早期停止にも使用しており、評価値に楽観的な偏りがあり得ます。4つのseedは同じ配布データ上の再分割で、候補CSVは未投稿、公式順位・スコアや独立データでの評価はありません。
- 茶屋町の研究計画は第1版・現地下見前です。関連する梅田〜中崎町シミュレーターは合成データで、P-04・P-05・P-08と実際の道路の対応や現地予測精度は未確認です。合成データの数値を実測結果として掲載していません。
- ダウンロード資料で確認したGeoFlow MLは、固定値・係数をファイル内に持つローカルHTML試作です。実データAPI接続や現地検証は確認できず、予測精度の根拠としていません。MicroFlow 15mは約800m四方の5断面を想定した別のPhase 0仕様で、文書内の基準人数は実測値ではありません。研究計画、MicroFlow仕様、卒業研究WBSでは地点数・日程案が異なるため、現地調査前に一本化が必要です。
- Go Now! ML Editionは画面・推薦・APIの仕様案で、実店舗やリアルタイム空席DBと連携したサービスではありません。FocusLog 30%とHourglass & RQ Gap BuilderはローカルHTML試作、構造化ポートフォリオ・ビルダー、WBS・受入観点、Bridge Translatorは仕様・設計資料として区別しています。
- UMEDA FLOWの人数・経路・クリア条件はゲーム内の暫定値です。自動入力検査は実測や初見利用者のユーザーテストではありません。
- 合宿OSは15シート・最大55名規模を想定した設計で、実運用実績は確認できていません。別のブラウザー試作はLocalStorageを使い、Google Sheets連携の証拠ではありません。
- 架空イベントの紅葉まつりは、管理画面が認証不要のデモです。実際の予約・決済や、本番運用向けの認証・個人情報保護を備えたサービスではありません。
- 制作物フォルダーとダウンロードされた作品・研究資料を照合し、GeoFlow ML、MicroFlow 15m、FocusLog、Go Now! ML Editionなどの確認できる内容を追加しました。履歴書・保険・個人メモ、個人の旅程や合宿データ、公開条件や担当範囲が未確認の大容量ソース・画像・生成AIの会話ログは公開用リポジトリにコピーしていません。
- `.codex` の添付は主にプロンプト・会話の書き出しや課題資料で、実装や成果の根拠としては扱っていません。Antigravityの研究資料・監査記録は内容を確認し、合成データと実測前の計画を分けて掲載しています。

ローカル出力の画像は内容を確認しましたが、元データ・素材の公開条件と掲載許可を確認できていないため、リポジトリにはコピーしていません。コード抜粋以外の原作品ソースや素材もコピーしていません。TRIP QUESTの元HTMLは実在を確認しましたが、個別の旅程と動的HTML表示の安全性を確認するまでは非公開とし、別実装の公開デモを掲載しています。
