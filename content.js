// 公開前に表示内容を確認してください。本人情報・作品情報の更新はこのファイルで行います。
window.portfolioContent = {
  displayName: "Rick Har",
  affiliation: "",
  focusAreas: ["データ分析・機械学習", "ユーザー向け試作・UI設計", "企画・制作進行"],
  headline: "データと現場をつなぎ、人が迷わず動ける仕組みをつくる。",
  introduction: "都市空間で人がどう動き、どこを選ぶのかを、データ分析と試作で確かめています。商業施設の開業前後を比べた人流予測、大阪駅北側の人流を扱う3Dゲーム、自治体と共同制作した啓発動画など、分析・制作・運営を横断して取り組んできました。大切にしているのは、技術だけで解決しようとしないことです。現場の人が何に困っているかを聞き、双方が納得して動ける仕組みを考える。企画・設計・試作・検証を繰り返し、機能の数ではなく、使う人が得る価値を判断基準にしています。最終更新：2026年12月25日。",
  publicLinks: [
    { label: "GitHub", url: "https://github.com/Rick-Har" }
  ],
  featuredProjects: [
    {
      title: "UMEDA FLOW｜大阪駅北側を舞台にした3Dゲーム",
      label: "試作",
      image: { src: "images/umeda.svg", alt: "UMEDA FLOWのゲーム画面。大階段へ向かう歩行者と案内サイン" },
      summary: "朝・昼・夕・夜の4時間帯で目標が変わる、大阪駅北側の3Dゲームです。サインやベンチの配置を変えると、ゲーム内の人の流れがどう変わるかを体験できます。",
      caseStudy: [
        {
          label: "課題設定",
          text: "歩行者の流れを観察するだけでなく、サインやベンチ、誘導灯などの配置を変えたとき、プレイヤーがどう動き、ゲーム内の混雑がどう変化するかを体験できる形にしました。"
        },
        {
          label: "設計と実装",
          text: "ステージの状態・経路・配置可能な仕掛けをFlowRunで管理し、PlazaCrowdがノードごとの歩行者と混雑状態を更新します。TimeControllerが朝・昼・夕・夜の光や歩行条件を切り替えます。"
        },
        {
          label: "担当と制作体制",
          text: "共同作業ログには、CodexがUnityの初期構築、入力・移動・照明、シーン生成と検証を担当した記録があります。本人のコード執筆割合は資料から確認できないため、単独実装とは記載せず、AI支援を含む試作として掲載しています。"
        },
        {
          label: "確認できていること",
          text: "Unityの自動入力による4ミッションの検査記録があります。朝はサイン設置時と列の解消時を比較し、待ち人数が8人から3人へ減るゲーム内シナリオを確認しました。8人から3人は5人減なので、このミッションの暫定基準では星3に相当します。"
        },
        {
          label: "評価基準と限界",
          text: "朝は4人減で星2・5人以上減で星3。昼は設置前15秒の通過数を2倍した値と設置後30秒を比べ、8人増で星2・14人増で星3。夕方は設置時の入力ミス、夜は階段を含む歩行距離で評価します。これらはゲーム用の暫定基準で、人の行動を実証した実験ではありません。自動検査はありますが、初見プレイヤーによるユーザーテストは未実施です。"
        },
        {
          label: "工夫したところ",
          text: "時間帯ごとに「何が困るか」を変えました。朝は階段口の列、昼は水辺の滞在、夕方は設置の判断、夜は暗さの中の移動。同じ場所でも、時間で人の目的が変わることを体験できるようにしています。配置を変えてすぐ再挑戦できる形にして、正解を教えるのではなく、自分で試して比べられるようにしました。"
        },
        {
          label: "自分が行ったこと",
          text: "企画の方向性、時間帯ごとの目標と評価基準の設定、プレイしての確認と改善指示を担当しました。実装はAIの支援を活用し、自動入力によるクリア・評価・保存復元の確認記録を残しています。完成した機能の数ではなく、遊ぶ人が配置の意味を理解できるかを基準に、改善版の再設計も進めています。"
        },
        {
          label: "振り返り",
          text: "機能が増えても、案内された場所でボタンを押すだけでは面白くならないと感じました。次は、プレイヤー自身が街の配置を変え、人々が選ぶ経路や滞在場所の変化を見ることを中心に再設計します。初見の人に遊んでもらう検証も、次にやることです。"
        },
        {
          label: "制約",
          text: "この人数はゲーム内シミュレーションの値です。現地の人流計測や、実際のサイン・ベンチ設置による改善効果を示すものではありません。都市モデルの細部や手動プレイの操作感も未検証です。"
        }
      ],
      details: [
        {
          label: "時間帯ごとの評価",
          text: "朝は行列の減少、昼は通過人数、夕方は設置、夜は点灯後の距離を評価し、結果を星で示します。配置を変えて再挑戦できます。"
        },
        {
          label: "検証範囲",
          text: "歩行者数・経路・クリア条件はゲーム内の仮設定です。3D空間は現地の測量成果ではなく、ゲーム上の混雑や仕掛けの効果も実測結果ではありません。"
        }
      ],
      technologies: ["Unity", "C#", "PLATEAU"]
    },
    {
      title: "商業施設が開業すると、周囲の人出はどう変わるか",
      label: "データ分析",
      image: { src: "images/mobility.svg", alt: "人流予測の検証結果。RMSLEが約1.8%低下したことを示す図" },
      summary: "第3回 国土交通省 地理空間情報データチャレンジの課題を使い、開業前3か月の人流や施設の属性から、開業後3か月の平均来訪者数を予測しました。対象は施設がある500m四方の区画と周囲8区画で、658事案をイベント単位で分けて評価しました。誤差の指標はベースラインより約1.8%小さくなりました（同じ配布データでの探索的比較で、公式スコアではありません）。",
      caseStudy: [
        {
          label: "問いとデータ",
          text: "施設の開業前に観測された人流、施設の業種・所在地などから、開業後の中心メッシュと周囲8メッシュの来訪者数を予測します。予測対象は開業後の平均値で、位置関係と曜日区分も扱います。"
        },
        {
          label: "特徴量の設計",
          text: "開業前人流の対数値に加えて、イベント内の中心・周辺平均との差、周囲のばらつき、平日と休日の差、開業月の季節性などを作成しています。別の実験では、駅の位置を投影座標に変換して近傍駅の距離・利用者数も集約しました。"
        },
        {
          label: "モデルと比較方法",
          text: "LightGBMのベースラインと、中心区画に特化したリッジ回帰などを比較しています。分割はイベント単位の5-foldで、同一イベントのデータが学習側と評価側に混ざらないようにしています。"
        },
        {
          label: "結果の読み方",
          text: "seed 42の固定分割では、ベースラインRMSLE 0.225404に対して改良案は0.221376、658事案中376事案でイベント平均誤差が縮小しました。seed 42・101・202・303の再分割では、ベースライン平均0.225227、改良案平均0.221153で、4分割すべての全体値が低下しました。ただし、これは同じ配布データを使った探索的な比較です。"
        },
        {
          label: "工夫したところ",
          text: "中心メッシュと周辺メッシュで誤差の出方が違うことに気づき、中心だけに別のモデルを用意しました。評価は事案単位で分割し、同じ施設のデータが学習と評価に混ざらないようにしています。疑似秘匿や地域別分割も試し、安定して改善しない案は採用しませんでした。"
        },
        {
          label: "自分が行ったこと",
          text: "特徴量の設計、モデル比較、分割方法の検討、結果の解釈と限界の整理を担当しました。数値が良くなったことだけで判断せず、その評価が何を証明できて何を証明できないかを分けて記録しています。"
        },
        {
          label: "振り返り",
          text: "評価の分割方法が結果の読み方を左右することを学びました。次は、学習と評価の境界を最初に固定し、早期停止に使うデータも含めて設計してから実験します。"
        },
        {
          label: "再現性と担当範囲",
          text: "元の0.221376候補はローカルで再現されていますが、その再現用学習では外側の評価foldをLightGBMの早期停止にも使用しており、評価値に楽観的な偏りがあり得ます。後続の内側分割による実験でも追加案は安定した採用条件を満たさず、現行候補を維持しました。独立データでの評価・公式スコアはなく、候補CSVも未投稿です。個人の実装分担を確定できる記録もないため、全コードを本人が単独執筆したとは主張しません。"
        }
      ],
      details: [
        {
          label: "モデルの工夫",
          text: "初期モデルでは中心区画の予測誤差が周辺より大きかったため、中心だけに業種や休日、開業前の人流の組み合わせを考慮した回帰モデルを加えました。"
        },
        {
          label: "検証結果と範囲",
          text: "seed 42の固定分割で記録されたRMSLEは0.221376です。ローカル再現記録ではOOF予測と提出CSVの一致が確認されていますが、元の外側foldを早期停止にも使った評価です。4分割の結果も同じ配布データの再利用であり、独立検証や大会の公式スコアではありません。候補CSVは未投稿です。"
        }
      ],
      technologies: ["Python", "pandas", "NumPy", "LightGBM", "pyproj", "SciPy", "Shapely", "リッジ回帰"]
    },
    {
      title: "自治体連携の食中毒予防動画｜企画とディレクション",
      image: { src: "images/sakai.svg", alt: "食中毒予防動画のキャラクター「カンピロ君」" },
      label: "映像制作 / ディレクター",
      summary: "堺市保健所と共同制作した、若い視聴者向けの食中毒予防動画です。ディレクターとして、自治体が求める正確さと、最後まで見てもらえるテンポの両立を担当しました。",
      caseStudy: [
        {
          label: "伝え方の設計",
          text: "予防知識を一方的に並べるのではなく、若い視聴者に届く脚本の流れへ整理し、映像で伝える順番を組み立てました。"
        },
        {
          label: "制作進行",
          text: "撮影場所の許可申請、進行管理、編集指導、納品管理を担当しました。企画から納品まで、関係者間の調整と制作工程をつなぐ役割です。"
        },
        {
          label: "工夫したところ",
          text: "自治体が伝えたい正確な衛生情報と、若い視聴者に最後まで見てもらいたい制作陣の意見の間にギャップがありました。双方の意図を聞き、「対象者に分かりやすく予防行動を伝える」という目的を共有。BBQ編・ホームパーティー編という身近な状況から注意喚起へつなぐ構成にしました。修正のたびに、直した秒数と理由を記録して確認してもらえる形にしています。"
        },
        {
          label: "自分が行ったこと",
          text: "企画・ディレクションとして、構成、撮影場所の許可申請、制作進行、編集指導、納品管理を担当しました。自治体側の表現確認に対しては、症状説明や手洗いの表現、素材の出典まで記録で回答しています。"
        },
        {
          label: "振り返り",
          text: "正確さと伝わりやすさは、どちらかを諦める話ではなく、目的を共有できれば両立できることを学びました。次は、視聴後に行動が変わったかまで測れる設計にしたいと考えています。"
        },
        {
          label: "掲載範囲",
          text: "ここでは確認できる企画・ディレクション業務を記載しています。視聴数、効果測定値、公開映像へのリンクは提供されていないため掲載していません。"
        }
      ],
      details: [
        {
          label: "担当した内容",
          text: "伝えたい内容を脚本の流れに落とし込み、撮影場所の許可申請、進行管理、編集指導、納品管理を担当しました。"
        }
      ],
      technologies: ["映像制作", "ディレクション"]
    },
    {
      title: "最大55名規模を想定した合宿運営｜情報を一度の入力で共有する",
      label: "イベント運営・管理ツール設計 / 全体幹事",
      summary: "2027年2月の冬合宿（確定27名・最大34名）の幹事として、名簿・部屋割り・費用・期限を一つの入力元で共有する15シート構成の管理ツールを設計しました。参加者向けしおりと幹事用管理表の食い違いを防ぐことが目的です。",
      demoUrl: "https://rick-har.github.io/portfolio/projects/organizer-os/",
      caseStudy: [
        {
          label: "運営上の課題",
          text: "25〜35名程度の宿泊合宿を想定し、名簿・集金・部屋割り・日程・緊急時の案内が複数の資料に分かれて更新漏れになることを避けます。規模は想定値で、最大55名規模の管理設計として整理しています。"
        },
        {
          label: "情報設計",
          text: "マスター情報を一元化し、参加者向けの案内と幹事が使う確認表の両方に必要な項目を整理しました。入力・自動計算・見出し・警告・完了状態を色で区別し、当日の確認を助けます。"
        },
        {
          label: "運用実績の範囲",
          text: "15シート構成と最大55名規模は管理ツールの設計・想定規模です。実際の合宿で55名が利用した、運営時間を短縮した、事故を防いだという実績は確認できていないため、そのような成果は記載していません。"
        },
        {
          label: "ブラウザー試作との違い",
          text: "ここに掲載したJavaScriptは、別途確認できたHTMLブラウザー試作のLocalStorage保存処理です。15シートの管理ツールと同一の実装ではなく、Google SheetsやApps Scriptとの実連携を示すコードでもありません。"
        }
      ],
      details: [
        {
          label: "設計で考慮したこと",
          text: "参加者がスマートフォンで見るしおりと、幹事が部屋の定員や予定の重複を確認する作業の両方を考慮しました。"
        }
      ],
      technologies: ["Google Sheets", "HTML", "Tailwind CSS", "JavaScript", "運営設計"]
    },
    {
      title: "TRIP QUEST｜旅の計画と発見をつなぐ公開デモ",
      label: "単一HTML / 元ファイル確認・公開デモは別実装",
      summary: "元の単一HTMLを確認し、行程・雨天代替・予算・発見ミッション・印刷用しおりなどの機能を照合しました。公開中のリンクは、個別の旅程データを含む元ファイルではなく、機能説明をもとに作り直した別デモです。",
      demoUrl: "https://rick-har.github.io/portfolio/projects/trip-quest/",
      sourceUrl: "https://github.com/Rick-Har/portfolio/blob/rikunoru-japanese-portfolio-website/projects/trip-quest/index.html",
      caseStudy: [
        {
          label: "元ファイルで確認した機能",
          text: "14マスの進行ボード、発見・ハプニング、ミッションカード、行程と雨天代替案、おみやげ予算、写真・記録ログ、A4雑誌風印刷を確認しました。旅行・合宿のプリセットもあります。"
        },
        {
          label: "実装と保存",
          text: "元ファイルはHTML内にJavaScriptを含む単一ファイルで、状態をJSON化してLocalStorageへ保存します。画面のスタイルとフォントには外部CDNを参照する箇所があります。"
        },
        {
          label: "元ファイルを公開していない理由",
          text: "元ファイルには具体的な旅行・合宿の旅程や日付を含むプリセットがあり、入力値をHTML文字列へ組み立てる処理も残っています。個別データを除き、動的表示の安全性を確認するまでは原本を公開せず、別実装のデモを掲載しています。公開デモは元ファイルそのものではありません。"
        },
        {
          label: "公開デモの仕様",
          text: "公開版は行程の追加・編集、雨天代替案、予算と優先おみやげ、発見ボード、A4印刷に対応します。初期表示は操作確認用のサンプルで、入力内容はそのブラウザーのLocalStorageに保存されます。外部APIやサーバーには送信しません。"
        }
      ],
      technologies: ["HTML", "CSS", "JavaScript", "LocalStorage", "印刷レイアウト"]
    },
    {
      title: "大阪駅周辺 紅葉まつり｜架空イベントの予約・運営Webデモ",
      label: "Full-stack Web / 架空イベントの試作",
      summary: "六つの会場の状況確認から、日時指定の入場予約・照会・取消・受付までを体験できるデモです。実在イベントの情報や販売サービスではありません。",
      caseStudy: [
        {
          label: "体験とシステム構成",
          text: "Reactの画面にThree.jsの駅前風景を組み合わせ、Express上のtRPC手続きからMySQLのデータへ接続します。会場の状態更新、時間枠の在庫、予約照会、取消・受付を一連の画面で扱います。"
        },
        {
          label: "データ整合性の工夫",
          text: "Zodで日付・人数・予約番号をサーバー境界で検証します。予約時は対象枠をロックして空席を確認し、在庫更新と注文作成をDBトランザクションで実行します。同じ予約リクエストキーの再送で注文を重複作成しない処理もあります。"
        },
        {
          label: "認証・個人情報・決済",
          text: "管理画面と更新手続きはログイン不要のデモ仕様です。実名や実際の連絡先を入力しないよう案内し、決済・返金・メール送信は行いません。本番利用には管理者認証・権限分離・個人情報保護・決済設計が必要で、現状のまま公開運用できる予約システムではありません。"
        },
        {
          label: "検証状況と担当",
          text: "プロジェクトREADMEには型チェック・テスト・ビルドのコマンドが記載されていますが、このポートフォリオからその実行結果は確認できません。制作記録から本人とAI等の実装分担も確認できないため、ここでは検証済み範囲や個人の担当を推測していません。"
        }
      ],
      details: [
        {
          label: "公開デモの扱い",
          text: "画面内の予約番号やQR風模様はデモ表示です。実際のQR読み取り、実在イベントの予約、金銭の移動は行いません。公開可能なデモ・ソースURLは登録していません。"
        }
      ],
      technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "Three.js", "Express", "tRPC", "Drizzle ORM", "MySQL"]
    }
  ],
  codeSamples: [
    {
      title: "座標から広場の段差をつくる",
      project: "UMEDA FLOW",
      language: "C#",
      source: "UnityProject/Assets/Scripts/PlazaCrowd.cs",
      technologies: ["Unity", "C#"],
      note: "ゲーム内の座標を仮想の高さに変換するコードです。現地測量の再現ではありません。UMEDA FLOWの初期構築・主要コードにCodexの実装支援があった記録を含みます。",
      readingGuide: [
        "入力はゲーム内の平面座標 (x, z)。",
        "範囲内では0.75mごとの区間から高さを計算し、最大7段分に制限。",
        "境界外では高さ0を返すため、広場と段差のある領域を同じ座標系で扱えます。"
      ],
      code: `public static Vector3 World(Vector2 p)
{
    float y = 0;
    if (p.x >= -3 && p.x <= 5 && p.y >= -6.375f && p.y < 11.25f)
        y = Mathf.Min(7,1+Mathf.FloorToInt((p.y+6.375f)/.75f))*.2f;
    return new Vector3(p.x,y,p.y);
}`
    },
    {
      title: "設置・時間・混雑をゲーム状態として管理する",
      project: "UMEDA FLOW",
      language: "C#",
      source: "UnityProject/Assets/Scripts/FlowRun.cs",
      technologies: ["Unity", "C#", "状態管理", "ゲームロジック"],
      note: "仕掛けを置ける数・種類、時間帯の変更回数、到着順、制限時間と混雑数を判定するゲームロジックです。ゲーム内ルールの実装例であり、現実の交通モデルではありません。",
      readingGuide: [
        "SwitchとPlaceは、プレイ中か・残り回数があるか・対象が正しいかを先に検査。",
        "Tickは目的地点への到着を判定し、最後の地点で混雑数と経過時間から星を決定。",
        "ゲームルールを描画や入力から分け、状態遷移だけを読める構成です。"
      ],
      code: `public bool Switch(int next)
{
    if (Finished || next < 0 || next > 3 || next == Slot || Changes == 0) return false;
    Changes--;
    Slot = next;
    return true;
}

public bool Place(int node, int tool)
{
    if (Finished || node < 0 || node >= Placed.Length ||
        Placed[node] || Free == 0 || Type[node] != tool) return false;
    return Placed[node] = true;
}

public int Tick(float dt, Vector2 pos, int jams)
{
    if (Finished) return 0;
    Seconds += dt;
    int target = Target;
    if (Vector2.Distance(pos, Nodes[target]) > 1.85f) return 0;
    if (++Progress == 3)
        Stars = jams == 0 && Seconds <= 45 ? 3 :
                (jams <= 2 && Seconds <= 80 ? 2 : 1);
    return Cards[target];
}`
    },
        {
          title: "時間帯と設置状況から歩行者の動きを更新する",
          project: "UMEDA FLOW",
          language: "C#",
          source: "UnityProject/Assets/Scripts/PlazaCrowd.cs",
          technologies: ["Unity", "C#", "シミュレーション", "状態に応じた移動"],
          note: "ノードごとに人数を生成し、時間帯の密度・歩行速度と配置済みの仕掛けから動きを更新する部分です。人数や経路はゲーム内パラメータであり、実測・校正した交通データではありません。",
          readingGuide: [
            "人数はDemandと時間帯のdensityから計算し、各ノードの上限内に収めます。",
            "プレイヤーが設置した仕掛けやノード種別によって歩行位置をずらします。",
            "ノード中心の一定範囲にいる歩行者を混雑数として数え、別の判定処理へ渡します。"
          ],
          code: `int total = Mathf.Clamp(
        Mathf.RoundToInt(Demand[run.Slot, i] * slot.density), 1, 12);
    counts[i] = 0;
    for (int j = 0; j < 12; j++)
    {
        var w = walkers[i, j];
        if (w.gameObject.activeSelf != (j < total))
            w.gameObject.SetActive(j < total);
        if (j >= total) continue;

        int id = i * 12 + j;
        float speed = slot.walkSpeed * (i == 1 ? .55f : 1.35f);
        if (active && FlowRun.Type[i] == 2) speed *= 1.7f;
        float phase = phases[id] = Mathf.Repeat(phases[id] + dt * speed / 12, 1);
        float along = Mathf.PingPong(phase * 12, 6) - 3;
        float lane = (j % 4 - 1.5f) * .53f;
        Vector2 offset = new(lane, along);
        if (i == 1) offset.x = -.32f + .55f * lane;
        if (i == 0 || i == 5 || (i == 4 && j % 2 == 0))
            offset = new Vector2(along, lane);
        var pos = FlowRun.Nodes[i] + offset;
        if (offset.sqrMagnitude < 4.84f) counts[i]++;
        w.position = World(pos);
    }`
        },
    {
      title: "駅の近さを人流予測の特徴量にする",
      project: "商業施設の来訪者予測",
      language: "Python",
      source: "src/codex_s12.py",
      technologies: ["Python", "pandas", "NumPy", "pyproj", "SciPy", "Shapely"],
      note: "駅データを座標変換し、近い駅の距離・利用者数から特徴量を作る実験コードです。掲載済みの予測値は選択した固定分割実験で、公式スコアではありません。",
      readingGuide: [
        "経緯度のまま距離を測らず、地域に応じたUTM座標系へ変換。",
        "cKDTreeで各500mメッシュの近隣8駅を検索し、最寄駅の距離・利用者数を取得。",
        "データ整形後に件数・一意性・有限値をassertで検査する処理も実装されています。"
      ],
      code: `for zone, m in meshes.groupby((meshes.lon_center // 6 + 31).astype(int)):
    project = Transformer.from_crs(4326, 32600 + int(zone), always_xy=True)
    xy = np.column_stack(project.transform(m.lon_center, m.lat_center))
    coords = np.column_stack(project.transform(stations.x, stations.y))
    dist, idx = cKDTree(coords).query(xy, k=8)
    traffic = stations.traffic.to_numpy()[idx]
    parts.append(pd.DataFrame(dict(
        mesh500=m.mesh500,
        s12_dist_m=dist[:, 0],
        s12_nearest=traffic[:, 0],
    )))`
    },
    {
      title: "中心メッシュの特徴量を組み立てて比較する",
      project: "商業施設の来訪者予測",
      language: "Python",
      source: "src/codex_repeat.py",
      technologies: ["Python", "pandas", "NumPy", "リッジ回帰", "交差検証"],
      note: "中心区画の予測誤差を下げるために試した特徴量設計です。再実験を含む候補の一つで、すべての実験で最良だったという意味ではありません。",
      readingGuide: [
        "業種・休日とその交互作用を用意し、中心区画だけに固有の関係を表現。",
        "開業前人流の低い領域は折れ線的な項で扱い、欠損した集計値を補完。",
        "別の関数で作った特徴量をリッジ回帰と5-fold評価へ渡し、ベースラインとの比較を記録。"
      ],
      code: `def design(df):
    g = pd.get_dummies(df.genre).to_numpy(float)
    h = df.day_type.eq("holiday").to_numpy(float)[:, None]
    x = df.anchor_log_pre.to_numpy()[:, None] - 7
    low = np.maximum(-x, 0)
    z = df[["month_sin", "month_cos", "pre_suppressed",
            "mesh_hol_wk_log_diff", "nb_pre_std_log",
            "ev_dt_pre_sup_rate"]].fillna(0)
    nb = df.nb_pre_mean_log.fillna(7).to_numpy()[:, None] - 7
    return np.column_stack([
        g, h, g*h, x, x*g, x*h, low, low*g, low*h,
        np.maximum(x-1, 0), nb, nb*g, z
    ])`
    },
    {
      title: "イベント単位の5分割で予測を評価する",
      project: "商業施設の来訪者予測",
      language: "Python",
      source: "src/codex_repeat.py",
      technologies: ["Python", "LightGBM", "交差検証", "OOF予測"],
      note: "各foldを一度ずつ検証データにし、検証予測（OOF）とテスト予測を作る学習ループの抜粋です。結果値は別途実験ログに記録され、ここでは再実行していません。",
      readingGuide: [
        "f.eq(k)でevent_id単位に割り当てたfoldを選び、残りのイベントだけで学習。",
        "検証foldとテストの予測を別々に保存し、テストは5モデルの平均にします。",
        "early_stoppingで検証データの改善が止まったときに学習を打ち切ります。"
      ],
      code: `for k in range(5):
    v = f.eq(k)
    params = dict(objective="regression", learning_rate=.03,
                  num_leaves=31 if mode == "base" else 9,
                  min_data_in_leaf=30, bagging_fraction=.8,
                  bagging_freq=1, feature_fraction=.8,
                  seed=42, num_threads=4, verbose=-1)
    fit = lgb.Dataset(a.loc[~v, cols], label=y[~v])
    valid = lgb.Dataset(a.loc[v, cols], label=y[v], reference=fit)
    model = lgb.train(
        params, fit, num_boost_round=3000, valid_sets=[valid],
        callbacks=[lgb.early_stopping(100, verbose=False)]
    )
    oof[v] = model.predict(a.loc[v, cols])
    pred += model.predict(b[cols]) / 5`
    },
    {
      title: "入力状態をブラウザーに保存する",
      project: "合宿運営OS ブラウザー試作",
      language: "JavaScript",
      source: "イベント・合宿幹事OS（HTML内のJavaScript）",
      technologies: ["HTML", "Tailwind CSS", "JavaScript", "LocalStorage"],
      note: "合宿運営OSのHTML試作に含まれる保存処理です。15シート構成の管理ツールそのものや、Google Sheets連携のコードではありません。",
      readingGuide: [
        "状態オブジェクトをJSON文字列に変換して、ブラウザーのLocalStorageへ保存。",
        "保存容量超過などの失敗をcatchし、コンソールへ警告。",
        "このHTML試作ではブラウザー内に保存されます。端末間同期や複数人共有は行いません。"
      ],
      code: `function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.warn('LocalStorage保存エラー:', e);
  }
}`
    },
    {
      title: "反応に合わせて推薦の重みを更新する",
      project: "Go Now!",
      language: "JavaScript",
      source: "Go Now! ML Edition（HTML内のJavaScript）",
      technologies: ["HTML", "Tailwind CSS", "JavaScript", "LocalStorage", "オンライン学習の試作"],
      note: "画面内のデモ反応を使って推薦重みを更新する試作コードです。実利用者の行動データで性能を検証したものではありません。",
      readingGuide: [
        "フィードバックラベルと推薦確率の差を誤差として計算。",
        "特徴量ごとの重みを更新し、0.1〜3.0の範囲に制限。正則化項は重みが初期値1.0から離れすぎないよう働きます。",
        "この更新則を含む一連のコードは教育・UXデモ用です。実データで学習した本番推薦モデルではありません。"
      ],
      code: `const error = label - decision.prob;
const deltas = {};
for (const f of FEATURE_DEFS) {
  const key = f.key;
  const grad = error * decision.features[key];
  const oldW = modelState.weights[key];
  const newW = Math.max(0.1, Math.min(3.0, oldW + lr * grad - 0.01 * (oldW - 1.0)));
  deltas[key] = Number((newW - oldW).toFixed(3));
  modelState.weights[key] = Number(newW.toFixed(4));
}`
    },
    {
title: "ブラウザーに保存した旅程状態を復元する",
project: "TRIP QUEST（ローカル元ファイルの抜粋）",
language: "JavaScript",
source: "TRIP QUEST_淡路島旅行しおり・発見ミッション・おみやげ管理.html",
technologies: ["JavaScript", "JSON", "LocalStorage"],
note: "実ファイルで確認した保存処理の抜粋です。旅程プリセットやユーザー入力を含む原本は掲載していません。破損した保存値は初期状態へ戻す実装で、復旧通知は別途検討が必要です。",
readingGuide: [
  "LocalStorageから状態を読み、JSONとして解析します。",
  "保存値がない・期待するdataがない・解析に失敗した場合は初期プリセットへ戻します。",
  "保存容量の例外は画面通知に変換し、アプリ全体の状態をサーバーへ送信しません。"
],
code: `function saveAppState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
  } catch (e) {
    showToast(
'⚠️ 保存容量の上限に近づいています',
'大きすぎる写真添付は保存されない場合があります。',
'warn'
    );
  }
}`
    },
    {
      title: "予約処理をトランザクションでまとめる",
      project: "大阪駅周辺 紅葉まつり",
      language: "TypeScript",
      source: "server/festival-store.ts",
      technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "Three.js", "Express", "tRPC", "Drizzle ORM", "MySQL"],
      note: "架空イベントのWebデモにあるDB処理です。実際のチケット販売・決済サービスではありません。",
      readingGuide: [
        "予約枠をロックして空席を調べ、在庫更新と注文作成を同一トランザクションで処理。",
        "途中で失敗した場合はrollbackし、finallyで接続を必ず返却。",
        "README上も実運用の認証・個人情報保護・決済は未実装と明記されています。"
      ],
      code: `private async transaction<T>(
  fn: (conn: PoolConnection) => Promise<T>
): Promise<T> {
  const conn = await this.pool.getConnection();
  try {
    await conn.beginTransaction();
    const value = await fn(conn);
    await conn.commit();
    return value;
  } catch (error) {
    await conn.rollback();
    throw error;
  } finally {
    conn.release();
  }
}`
    },
    {
      title: "予約リクエストをサーバー境界で検証する",
      project: "大阪駅周辺 紅葉まつり",
      language: "TypeScript",
      source: "server/festival-router.ts",
      technologies: ["TypeScript", "Zod", "tRPC", "入力検証"],
      note: "予約リクエストをサーバーで受け付ける前の型・範囲チェックです。架空デモの入力検証であり、利用者認証の代わりにはなりません。",
      readingGuide: [
        "人数は整数かつ各区分0〜10人に制限。",
        "合計人数も1〜10人の範囲であることを追加検査。",
        "フロントエンドの表示制御に頼らず、API境界で不正な値を拒否します。"
      ],
      code: `const count = z
  .number({ error: "人数を指定してください。" })
  .int("人数は整数で指定してください。")
  .min(0, "人数は0以上で指定してください。")
  .max(10, "人数は10名以下で指定してください。");

export const bookingSchema = z
  .object({
    slotId: id,
    adults: count,
    students: count,
    children: count,
    requestKey: z
      .string({ error: "予約リクエストキーが正しくありません。" })
      .uuid("予約リクエストキーが正しくありません。")
      .optional(),
    name: z
      .string({ error: "デモ用の氏名を入力してください。" })
      .trim()
      .min(1, "デモ用の氏名を入力してください。")
      .max(80, "氏名は80文字以内で入力してください。"),
    email: z
      .string({ error: "デモ用のメールアドレスを入力してください。" })
      .trim()
      .max(254, "メールアドレスが長すぎます。")
      .email("メールアドレスの形式をご確認ください。"),
    phone: z
      .string({ error: "デモ用の電話番号を入力してください。" })
      .trim()
      .min(1, "デモ用の電話番号を入力してください。")
      .max(32, "電話番号は32文字以内で入力してください。"),
  })
  .refine(
    input =>
      input.adults + input.students + input.children >= 1 &&
      input.adults + input.students + input.children <= 10,
    "人数は合計1〜10名で指定してください。"
  );`
    }
  ],
  research: {
    title: "茶屋町の通りを15分間に何人が通るか",
    label: "大阪・茶屋町 / 研究計画第1版 / 下見・実測前",
    summary: "研究の問いは「ある通りで調整した歩行者モデルが、調整に使わなかった通りでも、方向別の15分通過人数を予測できるか」です。P-04で設定を決め、予測を固定してからP-05・P-08の観測と比較する計画です。現段階で実測精度や現地での効果は確認されていません。",
    details: [
      {
        label: "研究課題と仮説",
        text: "提案する歩行者モデルの平均絶対誤差（MAE）が、背景流のみの予測と、帰還時に最短経路を使う予測の両方を下回るかを調べます。差が出なかった場合も同じ条件で記録し、改善した相手と地点・方向を分けて報告します。"
      },
      {
        label: "観測と検証の分け方",
        text: "計測線を横切った延べ人数を往路・復路別に15分間数え、観測者2人の記録が一致した枠を採用する計画です。P-04を予備観測と調整に使い、P-05・P-08は検証専用として、設定・予測を固定するまで観測値を開きません。初期案は晴天の休日2日、3地点×7時間帯、42地点枠・84方向枠です。これは実施済みの調査ではなく、移動や人員を含めた実現可能性も未確認です。"
      },
      {
        label: "モデルと時間の対応",
        text: "道路を有向リンクとして扱うエージェントモデルは、店舗の種類・道幅・目的地までの距離・混雑などから経路選択を表します。背景流のみ、帰還時の最短経路、提案モデルを比較します。シミュレーターの5分値3枠を15分観測へ集約し、入力の欠落や方向の不一致は0で埋めずに比較を止める設計です。"
      },
      {
        label: "評価指標",
        text: "主指標は方向別15分枠を等重みで集計するMAE（人／15分）。RMSEで大きな外れを、Biasで過大・過小の方向を診断します。0人の枠は残し、予定した枠の欠測や観測者間の不一致も分けて記録する計画です。許容誤差や実務上の改善幅はまだ定めていません。"
      },
      {
        label: "今ある根拠と限界",
        text: "茶屋町の研究計画は2026年12月15日付の第1版で、現地下見・実測前です。関連する梅田〜中崎町のシミュレーターはseed 42の合成データで再生成できることを監査記録で確認しています。別の小規模合成fixtureで比較手順を試した記録もありますが、実在道路の位置・人数・来訪者行動を示しません。P-04・P-05・P-08の場所と道路区間の対応も未確定です。"
      },
      {
        label: "次に必要な検証",
        text: "候補地点の下見、地図と有向道路リンクの照合、観測者間の予備計測、独立した背景流・境界流入の出典確認が先です。その後に調整条件と許容誤差を固定し、P-05・P-08の結果を開く前にコードと予測を凍結します。現時点で現地予測値や改善率は掲載していません。"
      },
      {
        label: "技術スタック",
        text: "研究プロジェクトの依存関係にはPython、NumPy、pandas、SciPy、GeoPandas、Shapely、OSMnx、NetworkX、scikit-learn、Optuna、PyYAML、matplotlib、pytestなどが記載されています。シミュレーターと照合CLIの試作環境であり、全てが現地研究で使用済みという意味ではありません。"
      },
      {
        label: "関連するPhase 0仕様：MicroFlow 15m",
        text: "ダウンロード資料には、別案として梅田〜中崎町の約800m四方・地上歩行者リンクを対象にした仕様があります。15分ごとの断面カウント、回遊・滞在・帰還の3状態モデル、路地魅力度と河川・鉄道などの分断抵抗、MAE/MAPEによる照合を設計しています。観測区分には「判定不能・その他」を含め、カメラ録画やGPS個人追跡をしない方針です。文書内の基準人数は目安であり、現地実測値ではありません。"
      },
      {
        label: "計画の段階と資料間の差",
        text: "研究計画書はP-04で調整しP-05・P-08で検証する案、MicroFlow仕様はL01〜L05の5断面、卒業研究WBSは候補4〜10地点と複数の日程案を記載しています。いずれも実測前の計画資料で、場所・規模・日程は一本化されていません。観測範囲を確定してから現地調査を行う必要があります。"
      }
    ]
  },
  otherGroups: [
    {
      title: "映像・配信・ビジュアル制作",
      items: [
        {
          title: "梅田の3D景観制作",
          description: "Blenderで梅田の街区やグラングリーン大阪を題材にしたシーンを制作。昼夜の静止画と、街を上空から見る映像を用意しました。"
        },
        {
          title: "意味のない手洗い",
          description: "SNS向け短編映像。最後から冒頭へ自然につながるループを企画し、構成と編集演出を担当しました。"
        },
        {
          title: "ソウジョウクエスト",
          description: "学部キャンパス祭の体験型生放送で第1カメラを担当。絵コンテとカット割りを設計し、技術卓と連携しました。"
        },
        {
          title: "総情あるある5選",
          description: "チーム制作で絵コンテを主導し、テロップや効果音の入れ方を指示しました。"
        }
      ]
    },
    {
      title: "サービス・Web企画",
      items: [
        {
          title: "Go Now!",
          description: "飲食店選びで候補を絞れない人に一店を提案するサービスを企画し、利用画面・店舗側のメリット・CMの絵コンテを設計しました。別資料の「Go Now! ML Edition」は、位置・予算・人数・空席を使う推薦、15分タイマー、店舗側の空席管理を定義した仕様案です。実店舗データや稼働サービス、実利用者で検証した推薦モデルではありません。"
        },
        {
          title: "Go Now! ML Edition",
          description: "3画面の利用フロー、1店舗だけを提示する推薦、15分の来店タイマー、店舗側の空席切替とAPI・データ設計をまとめたWebアプリ仕様書です。実店舗・リアルタイム空席DBとの連携や、仕様どおりの本番サービス運用は確認していません。別掲載の重み更新コードは、画面内の反応を使う小さな教育用プロトタイプです。"
        }
      ]
    },
    {
      title: "地域・教育・ゲーム",
      items: [
        {
          title: "地域回遊と居場所づくり",
          description: "既存の地域資源を活用し、参加状況の評価指標と活動を見直す基準を含めて企画しました。"
        },
        {
          title: "塾での学習支援",
          description: "基礎教材を4段階で反復する指導方法と、つまずきを振り返るチェックシートを設計しました。"
        },
        {
          title: "農業と工場自動化の2Dゲーム",
          description: "農作業、搬送、電力管理を組み合わせるゲームの仕様とUnity用のC#スクリプトを設計しました。"
        },
        {
          title: "Harvest & Gear 2D",
          description: "農業と工場自動化を組み合わせた2DサンドボックスのローカルHTML試作です。日付・時刻・昼夜の進行、資源・経験値、作業工程を組み合わせるゲーム設計を確認できます。公開デモや第三者素材の利用条件は未確認です。"
        }
      ]
    },
    {
      title: "自動化の仕組み",
      items: [
        {
          title: "天候に合わせた衣服の提案",
          description: "Google Apps Scriptとスプレッドシートを使う自動化の仕組みを考え、22週間の開発工程を設計しました。",
          demoUrl: "https://rick-har.github.io/portfolio/projects/weather-outfit/"
        }
      ]
    },
    {
      title: "都市・空間のWeb体験",
      items: [
        {
          title: "グラングリーン大阪 施設ガイド",
          description: "南館・北館・うめきた公園を3D模式図で案内し、39施設の検索、エリア・カテゴリ絞り込み、詳細ページへつなぐローカル試作。READMEにはWebGL非対応時の表示フォールバックも記載されています。掲載情報・素材の公開条件と、公開デモURLは未確認です。"
        },
        {
          title: "Kōsa 交差｜路地先のコモンズ宿",
          description: "路地と地域の共有空間をテーマにした宿のコンセプト紹介ページ。設計資料には、地図のような案内、余白を活かす編集レイアウト、動きを抑える方針がまとめられています。宿泊予約や実施設の運用を示すものではありません。"
        },
        {
          title: "Canyon Circuit｜3Dアーケードレーサー",
          description: "ローカルREADMEでThree.js・TypeScript・Viteのレースゲーム、分割画面、コース編集、ゴースト対戦などを確認。3D素材にはAI生成の記載があります。本人の担当範囲と公開可能なデモは記録から確認できないため、代表作や単独実装としては扱っていません。"
        },
        {
          title: "GeoFlow ML｜空間人流・回遊予測ダッシュボード",
          description: "500mメッシュの3×3地図、シナリオ切替、条件スライダー、基準モデルとの比較、駅動線・土地利用・河川・鉄道の影響を見せるローカルHTML試作です。画面内のメッシュ基準値・係数はファイルに固定され、実データAPI接続や現地検証は確認できません。制作資料にも時期・担当・一部技術欄とスクリーンショットの未記入があるため、予測精度や実測結果を示すものではありません。"
        }
      ]
    },
    {
      title: "旅・学習・制作支援の試作",
      items: [
        {
          title: "3.5kgミニマル旅",
          description: "天候別の回遊ルート、荷物重量の上限、無記名の観察ミッション、A4フィールドノートをまとめる単一HTMLの試作です。"
        },
        {
          title: "まちの3択",
          description: "週末の候補選び、途中退出時の短い記録、発見カードと企画投票をまとめた回遊支援の試作です。実際の地域での利用結果は確認していません。"
        },
        {
          title: "学習習慣化・研究伴走ボード",
          description: "15分学習、1行の誤答記録、翌日の再テスト、研究論文の段落構成を扱うブラウザー試作です。学習効果を測定したデータはありません。"
        },
        {
          title: "FocusLog 30%｜学習・習熟度トラッカー",
          description: "教材を1冊に絞り、10分・3問・1段落などの「まず3割」の小さな着手、25字以内の1行誤答ログ、翌日の白紙再現をつなぐ学習支援HTMLです。色付き付箋と5段階の習熟度ルーブリックで進捗を整理します。学習成果を比較した実験ではありません。",
          demoUrl: "https://rick-har.github.io/portfolio/projects/focuslog/"
        },
        {
          title: "Hourglass & RQ Gap Builder｜論文・企画構成ビルダー",
          description: "学術研究と企画提案のプリセットを切り替え、IMRaDや15段落の役割、5軸のRQギャップ整理を支援するローカルHTML試作です。A4の構成シート出力を備えます。研究の質や採択率を検証したものではありません。"
        },
        {
          title: "「困ったこと×工夫」構造化ポートフォリオ・ビルダー",
          description: "ダウンロードした仕様書は、実績を課題と解決策のペアで整理し、領域・工夫パターンの検索、カード編集、JSON/CSV出力、提出用一覧の印刷を行うWebアプリ案です。仕様資料は確認しましたが、動作するアプリや実装担当は確認できていません。"
        },
        {
          title: "WBS・受入観点フレーム（設計資料）",
          description: "ダウンロードした設計書では、22週・4フェーズの標準工程、承認レビューと予備日の別管理、機能・非機能要件の受入基準を定義しています。実案件への適用・納期改善の実績ではなく、標準設計フレームの記録です。"
        },
        {
          title: "現場と技術の橋渡し",
          description: "仕様書では、現場と提案側の対立を制約・共通目的・最小実装に整理し、A4一枚の合意サマリーへつなぐ設計を定義しています。専用アプリを増やさず既存のLINE・店頭POP・紙へ相乗りし、個人情報を取得しない方針です。仕様資料は確認しましたが、動作するツールの実装・運用実績は未確認です。"
        }
      ]
    }
  ]
};

// 作品を追加する例（実際の内容に置き換え、確認できる情報だけを記入してください）:
// {
//   title: "作品タイトル",
//   label: "制作分野や段階",
//   summary: "課題と作品の概要",
//   details: [{ label: "担当・工夫", text: "確認できる内容" }],
//   technologies: ["使用技術"]
// }
