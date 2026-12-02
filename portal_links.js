/* =====================================================================
   品川ポータル（index.html）：リンクのデータ（このファイルだけ直せばページに出ます）

   ■ リンクを足すとき
     ページ右上の「＋ リンクを追加」で入力すると、貼り付ける文ができます。
     このファイルの下のほうにある「↑ 新しいリンクは、この行のすぐ上に貼り付けます」
     の行のすぐ上に貼り付けて、Commit changes を押せば完了です。

     手で書くときは、下の形を1件分まるごとコピーして書きかえます。
       {
         event:   "cs2026",              // 下の events の id
         kind:    "効果検証レポート",      // 下の kinds のどれか
         title:   "ページの名前",
         url:     "https://obayashi-smartcity.github.io/リポジトリ名/ファイル名.html",
         desc:    "ひとことの説明",
         owner:   "作った人",
         updated: "2026-12-02",          // 最後に更新した日（年-月-日）
         access:  "open",                // open／password／login／admin（下の説明）
         repo:    "obayashi-smartcity/リポジトリ名",   // なくてもよい
         // pinned: true,                // チームのピン：全員のページで「ピン止め」の段に出す
         // status: "old",               // 前の版にするときだけ。ふだんは隠れます
         // extra: [{ label: "QR コード", url: "https://…/qr.png" }],  // 追加のリンク（なくてもよい）
       },

     ・文字は " " でかこみ、行の終わりにカンマ（,）を付けます
     ・並び順は気にしなくて大丈夫です（種類ごと・新しい順に並びます）

   ■ ピン止め
     ・カード右上のピン … 見ている人のブラウザだけに保存（ほかの人には出ません）
     ・pinned: true    … チームのピン。全員のページでいちばん上の「ピン止め」の段に出ます
                         （いま見てほしい最新のレポートなど、数件にしぼるのがおすすめ）

   ■ access（見るのに必要なもの）
     open     … だれでも開ける
     password … 開くときにパスワードが要る（中身が暗号化されたページ）
     login    … 参加者用の名前とパスワードでログインして使う
     admin    … 記録を見るには管理者パスワードが要る
     ※ パスワードそのものは、このファイルにも README にも書かないでください（公開されます）

   ■ イベントを足すとき
     events に1行足します（id は半角英数字で、ほかと重ならないもの）。
   ===================================================================== */

window.PORTAL = {
  title: "品川ポータル",
  lead: "みんまちDROP × 品川のイベントで作った HTML（チャット・分析画面・レポート）のリンク集です。",

  // GitHub でこのファイルを開くときに使います（GitHub Pages で開いたときは自動で決まります）
  repo: "obayashi-smartcity/DROP_Dashboard_Shinagawa3.0",
  branch: "main",

  events: [
    { id: "cs2026",     name: "CULTURE SNACK 2026", sub: "コクヨ × みんまちDROP｜2026/11/20（金）・21（土）｜SHINAGAWA THE CAMPUS", color: "#C8502A" },
    { id: "cinema2026", name: "品川国際映画祭2026",  sub: "みんまちDROP", color: "#7A2E4E" },
  ],

  // ページではこの順に並びます
  kinds: ["効果検証レポート", "運営向けの分析画面", "参加者向けツール", "モックアップ・試作", "その他"],

  links: [

    /* ---------- CULTURE SNACK 2026：効果検証レポート ---------- */
    {
      event: "cs2026",
      kind: "効果検証レポート",
      title: "効果検証レポート（再構成版・案）",
      url: "https://obayashi-smartcity.github.io/DROP_Dashboard_Shinagawa3.0/kokuyo_analysis_restructure_report.html",
      desc: "ビジネスチームの構成案（1章 効果測定／2章 来年に向けた打ち手と場づくりの示唆）に組み直した版。事例（N=1）を含むので、共有はチーム内とコクヨ様との打合せまで。",
      owner: "山本",
      updated: "2026-12-02",
      access: "password",
      repo: "obayashi-smartcity/DROP_Dashboard_Shinagawa3.0",
      pinned: true,
    },
    {
      event: "cs2026",
      kind: "効果検証レポート",
      title: "投稿内容の分析（3つのテーマに届いた投稿）",
      url: "https://obayashi-smartcity.github.io/DROP_Dashboard_Shinagawa3.0/adhoc_TH/CS2026_%E6%8A%95%E7%A8%BF%E5%88%86%E6%9E%90.html",
      desc: "投稿 80件を「コンテンツ → 行動 → 感情 → 3つの検証テーマ」でつなぎ、テーマに届いた投稿と届かなかった投稿をくらべた分析。サンキー図、行動 × コンテンツのネットワーク、企画への示唆、投稿の一覧。本文を含むので、社外に出すときは本文を外す。",
      owner: "細川",
      updated: "2026-12-02",
      access: "password",
      repo: "obayashi-smartcity/DROP_Dashboard_Shinagawa3.0",
      pinned: true,
    },
    {
      event: "cs2026",
      kind: "効果検証レポート",
      title: "効果検証レポート（分析イメージ版）",
      url: "https://obayashi-smartcity.github.io/DROP_Dashboard_Shinagawa3.0/kokuyo_analysis_image_report.html",
      desc: "品川チームの「分析イメージと取組方針（案）v4」のページ構成に合わせた版。参加者のプロフィール、KPI ごとの表、来かたと効果のクロス集計、場づくりへの示唆。",
      owner: "山本",
      updated: "2026-11-27",
      access: "password",
      repo: "obayashi-smartcity/DROP_Dashboard_Shinagawa3.0",
      pinned: true,
    },
    {
      event: "cs2026",
      kind: "効果検証レポート",
      title: "効果検証レポート",
      url: "https://obayashi-smartcity.github.io/DROP_Dashboard_Shinagawa3.0/kokuyo_dashboard_report.html",
      desc: "すべての図を入れた効果検証レポート。11/26 の会議までの内容に、第3部（DROP で見る3つの KPI と回遊）と場づくりへの示唆を足した版。",
      owner: "山本",
      updated: "2026-11-27",
      access: "password",
      repo: "obayashi-smartcity/DROP_Dashboard_Shinagawa3.0",
    },
    {
      event: "cs2026",
      kind: "効果検証レポート",
      title: "データで言えること（ミニマム版）",
      url: "https://obayashi-smartcity.github.io/DROP_Dashboard_Shinagawa3.0/kokuyo_dashboard_minimal.html",
      desc: "今あるデータで言えることだけに絞った1ページ。参加の始まり方、回る量と場所、投稿のタイミング、データの確かさ。",
      owner: "山本",
      updated: "2026-11-25",
      access: "password",
      repo: "obayashi-smartcity/DROP_Dashboard_Shinagawa3.0",
    },

    /* ---------- CULTURE SNACK 2026：運営向けの分析画面 ---------- */
    {
      event: "cs2026",
      kind: "運営向けの分析画面",
      title: "DROP. Coach 分析ダッシュボード（品川V3）",
      url: "https://obayashi-smartcity.github.io/DROP_Dashboard_Shinagawa3.0/drop_coach_dashboard.html",
      desc: "チャットの記録から、使われ方・みがきの質・やりとり一覧を見る運営用の画面。A案・B案で絞り込める。チャットの設定（選択肢と重み）もここから変える。",
      owner: "山本",
      updated: "2026-11-19",
      access: "admin",
      repo: "obayashi-smartcity/DROP_Dashboard_Shinagawa3.0",
    },

    /* ---------- CULTURE SNACK 2026：参加者向けツール ---------- */
    {
      event: "cs2026",
      kind: "参加者向けツール",
      title: "投稿づくりチャット DROP. Coach（A案）",
      url: "https://obayashi-smartcity.github.io/DROP_Dashboard_Shinagawa3.0/drop_coach_chat.html",
      desc: "参加者が DROP に投稿する文を、キャラクター「ぽとり」とチャットで一緒につくるツール（品川V3）。印刷物の QR コードはこのページ。",
      owner: "山本",
      updated: "2026-11-19",
      access: "login",
      repo: "obayashi-smartcity/DROP_Dashboard_Shinagawa3.0",
      extra: [
        { label: "QR コード", url: "https://obayashi-smartcity.github.io/DROP_Dashboard_Shinagawa3.0/qr_drop_coach_chat.png" },
      ],
    },
    {
      event: "cs2026",
      kind: "参加者向けツール",
      title: "投稿づくりチャット DROP. Coach（B案）",
      url: "https://obayashi-smartcity.github.io/DROP_Dashboard_Shinagawa3.0/drop_coach_chat_b.html",
      desc: "A案を使った人の声を受けた、見せ方だけの別案（ヒントの案内・これまでの投稿・2本目からの演出を短く）。A案と見くらべる用。",
      owner: "山本",
      updated: "2026-11-20",
      access: "login",
      repo: "obayashi-smartcity/DROP_Dashboard_Shinagawa3.0",
      extra: [
        { label: "QR コード", url: "https://obayashi-smartcity.github.io/DROP_Dashboard_Shinagawa3.0/qr_drop_coach_chat_b.png" },
      ],
    },

    /* ---------- CULTURE SNACK 2026：モックアップ・試作 ---------- */
    {
      event: "cs2026",
      kind: "モックアップ・試作",
      title: "効果検証ダッシュボード（モックアップ）",
      url: "https://obayashi-smartcity.github.io/DROP_Dashboard_Shinagawa3.0/kokuyo_dashboard_mockup.html",
      desc: "ダミーデータで作った、効果検証ダッシュボードの画面案。実データは入っていない。",
      owner: "山本",
      updated: "2026-11-20",
      access: "open",
      repo: "obayashi-smartcity/DROP_Dashboard_Shinagawa3.0",
    },

    /* ---------- CULTURE SNACK 2026：前の版（ふだんは隠れます） ---------- */
    {
      event: "cs2026",
      kind: "参加者向けツール",
      title: "投稿づくりチャット DROP. Coach（品川V2）",
      url: "https://obayashi-smartcity.github.io/DROP_Dashboard_Shinagawa2.0/drop_coach_chat.html",
      desc: "チャット版の最初の公開版。品川V3 のもとになった版。",
      owner: "山本",
      updated: "2026-11-13",
      access: "login",
      repo: "obayashi-smartcity/DROP_Dashboard_Shinagawa2.0",
      status: "old",
    },
    {
      event: "cs2026",
      kind: "運営向けの分析画面",
      title: "DROP. Coach 分析ダッシュボード（品川V2）",
      url: "https://obayashi-smartcity.github.io/DROP_Dashboard_Shinagawa2.0/drop_coach_dashboard.html",
      desc: "品川V2 のチャットの記録を見る運営用の画面。",
      owner: "山本",
      updated: "2026-11-13",
      access: "admin",
      repo: "obayashi-smartcity/DROP_Dashboard_Shinagawa2.0",
      status: "old",
    },

    /* ---------- 品川国際映画祭2026 ---------- */
    {
      event: "cinema2026",
      kind: "効果検証レポート",
      title: "効果検証レポート（たたき台）",
      url: "https://obayashi-smartcity.github.io/DROP_Dashboard_ShinagawaCinema1.0/ShinagawaCinema2026_DROP_Dashboard.html",
      desc: "みんまちDROP のアクセス（GA）・投稿・登録・アンケートから、流入経路と DROP での行動をまとめたレポート。サマリー、ゴールと KPI、投稿の分析、場づくりへの示唆。",
      owner: "山本",
      updated: "2026-12-01",
      access: "password",
      repo: "obayashi-smartcity/DROP_Dashboard_ShinagawaCinema1.0",
    },

    // ↑ 新しいリンクは、この行のすぐ上に貼り付けます
  ],
};
