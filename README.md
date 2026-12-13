# presentation-materials

過去の登壇資料をまとめたリポジトリです。GitHub Pages で公開しています。

## スライド一覧

| 年月 | タイトル | パス |
| --- | --- | --- |
| 2026.12 | 300 人の講義で1人ずつ問いかける AI（コーネル大学 Socratic Chat） | [`2026_12/cornell-socratic-chat/`](2026_12/cornell-socratic-chat/) |
| 2026.10 | AWS 認定の学習サイトをサーバレスで作って運用している話 | [`2026_10/aws-certification-navigator/`](2026_10/aws-certification-navigator/) |
| 2026.10 | AWS×教育の公式リソース100連発 | [`2026_10/aws-and-bunkyo-resources-index/`](2026_10/aws-and-bunkyo-resources-index/) |
| 2026.09 | 最近AIでやったこと10選 | [`2026_09/what-did-with-ai-recently/`](2026_09/what-did-with-ai-recently/) |

### 300 人の講義で1人ずつ問いかける AI（2026_12/cornell-socratic-chat）

re:Invent 2026 の EXPO の教育展示から、コーネル大学の Socratic Chat を取り上げた教育向け AWS WG の発表です（22 slides）。

- 展示：公共部門エリア「Civic Commons」の教育キオスク（10 の事例）
- 授業の変化：ブルームの分類に沿って AI が問いを深める。2024 年秋に 5 科目・500 人超
- AWS の構成：Socratic Chat（Canvas ＋ Amazon Bedrock の Claude）と、学内の AI 基盤（ECS on Fargate・LiteLLM・Bedrock Guardrails）
- 日本で動かすには：米国と日本の教育データの制度の違い、国と教育委員会が先に動かすべきこと（発表者の案）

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
