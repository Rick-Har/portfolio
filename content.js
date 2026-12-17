// 公開前に表示内容を確認してください。本人情報・作品情報の更新はこのファイルで行います。
window.portfolioContent = {
  displayName: "Rick Har",
  affiliation: "",
  headline: "人が迷う場面を見つけ、データと試作で次の一歩をつくる。",
  introduction: "大阪の街を歩く人の流れ、短い映像を見る人の目線、合宿に参加する人が必要とする情報。分野が変わっても、まず考えるのは「次の一歩を踏み出すときに、何がわかれば動きやすいか」です。映像の絵コンテから人流予測の検証手順まで、考えたことを形にしています。",
  publicLinks: [],
  featuredProjects: [
    {
      title: "UMEDA FLOW｜大阪駅北側を舞台にした3Dゲーム",
      label: "試作",
      summary: "同じ駅前でも、朝の行列と夜の移動では、歩きやすさの意味が変わります。そこで、大阪駅北側を舞台に、時間帯によって目標が変わるゲームを試作しました。",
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
      summary: "第3回 国土交通省 地理空間情報データチャレンジの課題を使い、開業前3か月の人流や施設の属性から、開業後3か月の平均来訪者数を予測しました。対象は施設がある500m四方の区画と周囲8区画です。",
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
          text: "seed 42ではベースラインRMSLE 0.225404に対して改良案は0.221376、658事案中376事案でイベント平均誤差が縮小しました。さらにseed 42・101・202・303の4つのseedによる5-fold評価では、ベースライン平均0.225227（範囲0.223909〜0.226635）、改良案平均0.221153（範囲0.220523〜0.221692）で、すべてのseedで全体RMSLEが改善しました。"
        },
        {
          label: "再現性と担当範囲",
          text: "4つのseedは、同じ配布データ上でイベント単位のfold割り当てを変えた交差検証です。独立した外部データでの評価ではありません。候補CSVは未投稿で公式順位・スコアはありません。個人の実装分担を確定できる記録もないため、このページは確認したコードと実験ファイルの内容を示し、全コードを本人が単独執筆したとは主張しません。"
        }
      ],
      details: [
        {
          label: "モデルの工夫",
          text: "初期モデルでは中心区画の予測誤差が周辺より大きかったため、中心だけに業種や休日、開業前の人流の組み合わせを考慮した回帰モデルを加えました。"
        },
        {
          label: "検証結果と範囲",
          text: "seed 42の選択実験では、RMSLEがベースラインの0.225404から0.221376に下がりました。全658事案のうち376事案でイベント平均誤差が縮小しました。候補CSVは未投稿と記録されており、大会の公式スコアではありません。複数seedの結果は上のケーススタディに分けて記載しています。"
        }
      ],
      technologies: ["Python", "pandas", "NumPy", "LightGBM", "pyproj", "SciPy", "Shapely", "リッジ回帰"]
    },
    {
      title: "自治体連携の食中毒予防動画｜企画とディレクション",
      label: "映像制作 / ディレクター",
      summary: "若い視聴者にカンピロバクターによる食中毒の予防を伝える映像を企画しました。",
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
      summary: "参加者向けのしおりと幹事の管理表を別々に更新すると、集合時刻や人数に食い違いが生まれます。そこで、情報の入力元を一つにまとめる15シート構成の管理ツールを設計しました。",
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
      label: "単一HTML / 説明内容から再構成したデモ",
      summary: "行程・雨の日の代替案・予算・優先したいおみやげをまとめ、旅先での発見をボードゲーム風に記録するブラウザー内デモです。",
      demoUrl: "https://rikunoru.github.io/portfolio/projects/trip-quest/",
      caseStudy: [
        {
          label: "できること",
          text: "行程の追加・編集、雨の日の代替案、予算項目と優先おみやげの管理、サイコロと発見カードによるボード進行、A4印刷に対応しています。初期表示の行程・金額は操作確認用のサンプルです。"
        },
        {
          label: "実装とデータの扱い",
          text: "HTML・CSS・JavaScriptだけの単一ファイルで、入力データはブラウザーのLocalStorageに保存します。外部APIやサーバーには接続せず、入力した内容はこの端末のブラウザー内にとどまります。"
        },
        {
          label: "元ファイルとの関係",
          text: "Google Drive連携が利用できず、元のHTMLファイルを確認できなかったため、会話で共有された機能説明をもとに新しく再構成した公開デモです。元作品のファイルや画面をそのまま掲載したものではありません。"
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
    label: "大阪・茶屋町 / 実測前",
    summary: "ある通りで調整したモデルは、別の通りでも歩行者数を予測できるでしょうか。P-04のデータだけでモデルを調整し、予測値を固定してからP-05・P-08の記録と照合する計画です。15分ごとに進行方向を分け、どの時間帯に何人ずれるかを比較します。",
    details: [
      {
        label: "現在の段階",
        text: "合成データで照合手順を確認した段階です。地点番号と実際の道路区間との対応は未確定で、現地での予測精度は未評価です。"
      },
      {
        label: "予定している評価手順",
        text: "P-04だけでモデルと前処理を決め、P-05・P-08の記録を見る前に予測値を固定します。その後、15分単位・進行方向別に予測と記録を比較します。地点IDと道路区間の対応を確定し、欠測・時間帯の扱いを決めるまでは精度を主張しません。"
      },
      {
        label: "公開できる根拠",
        text: "現段階では合成データ上の照合手順と計画のみです。実測地点への対応付け、固定予測の提出、現地データでの評価結果はありません。"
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
          description: "飲食店選びで候補を絞れない人に一店を提案するサービスを企画。利用画面、店舗側のメリット、CMの絵コンテを設計しました。"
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
        }
      ]
    },
    {
      title: "自動化の仕組み",
      items: [
        {
          title: "天候に合わせた衣服の提案",
          description: "Google Apps Scriptとスプレッドシートを使う自動化の仕組みを考え、22週間の開発工程を設計しました。"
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
