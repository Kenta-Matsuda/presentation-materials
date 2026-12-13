# presentation-materials

過去の登壇資料をまとめたリポジトリです。GitHub Pages で公開しています。

## スライド一覧

| 年月 | タイトル | パス |
| --- | --- | --- |
| 2026.12 | 学生のつまずきを先に見つける AI アドバイザー | [`2026_12/student-advising-assistant/`](2026_12/student-advising-assistant/) |
| 2026.10 | AWS 認定の学習サイトをサーバレスで作って運用している話 | [`2026_10/aws-certification-navigator/`](2026_10/aws-certification-navigator/) |
| 2026.10 | AWS×教育の公式リソース100連発 | [`2026_10/aws-and-bunkyo-resources-index/`](2026_10/aws-and-bunkyo-resources-index/) |
| 2026.09 | 最近AIでやったこと10選 | [`2026_09/what-did-with-ai-recently/`](2026_09/what-did-with-ai-recently/) |

### 学生のつまずきを先に見つける AI アドバイザー（2026_12/student-advising-assistant）

re:Invent 2026 の EXPO の教育展示「Student advising assistant」を取り上げた、教育向け AWS WG の発表です（24 slides）。

- 展示：公共部門エリア「Civic Commons」の教育キオスク（10 の事例）と、発表者が撮った画面
- 誰の何を助けるか：画面の4つの成果を、学生1人の1学期と編入生の例で説明
- AWS の構成：画面の Amazon Bedrock・Amazon S3 で描いた構成（推定）と、re:Invent 2026 のチョークトーク IND3322 の構成
- 日本で作るには：AI に読ませるデータと制度の、米国と日本の違い（発表者の案つき）

### AWS認定合格ナビゲーター（2026_10/aws-certification-navigator）

公式資料で AWS 認定を無料で学べる学習サイト「AWS認定合格ナビゲーター」を作った話です（54 slides）。

- サイトで出来ること：学習画面、AI 検索、出題形式の選択、本番模擬試験、AI の解説・チャット、感想の送信
- AWS の構成：Lambda の呼び出しと実行環境の再利用、SAM と CloudFormation の違い、デプロイ、費用
- 問題生成の改善：出題のネタ → 設計図 → 出題計画 → 作問 → 検査と査読
- 運用：費用の監視、悪用の対策、保守時の課題
- AI エージェントとの協働：人とエージェントの分担、エージェントの定義、失敗から学ぶ仕組み

## 構成

```
index.html                 # 入り口ページ（スライド一覧）
YYYY_MM/<スライド名>/index.html   # 各スライド（Marp で HTML 書き出し）
YYYY_MM/<スライド名>/assets/      # スライドが参照する画像
```

## スライドの追加手順

1. Marp でスライドを HTML に書き出し、`YYYY_MM/<スライド名>/index.html` に置く。
   画像は HTML に埋め込まれないので、参照している `assets/` 以下の画像も同じ相対パスでコピーする。
2. ルートの `index.html` の該当年の `<ol class="talks">` に `<li>` を新しい順で追加する。

## GitHub Pages の設定

リポジトリの Settings → Pages で、Source を「Deploy from a branch」、Branch を `main` / `/ (root)` に設定します。
`.nojekyll` を置いているため、Jekyll の処理は行われずファイルがそのまま配信されます。
