// 公開前に表示内容を確認してください。本人情報・作品情報の更新はこのファイルで行います。
window.portfolioContent = {
  displayName: "原田 陸",
  affiliation: "関西大学 総合情報学部",
  headline: "人がどこで迷うのかを考え、映像、ゲーム、仕組みにする。",
  introduction: "大阪の街を歩く人の流れ、短い映像を見る人の目線、合宿に参加する人が必要とする情報。分野が変わっても、まず考えるのは「次の一歩を踏み出すときに、何がわかれば動きやすいか」です。映像の絵コンテから人流予測の検証手順まで、考えたことを形にしています。",
  publicLinks: [],
  featuredProjects: [
    {
      title: "UMEDA FLOW｜大阪駅北側を舞台にした3Dゲーム",
      label: "試作",
      summary: "同じ駅前でも、朝の行列と夜の移動では、歩きやすさの意味が変わります。そこで、大阪駅北側を舞台に、時間帯によって目標が変わるゲームを試作しました。",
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
      details: [
        {
          label: "モデルの工夫",
          text: "初期モデルでは中心区画の予測誤差が周辺より大きかったため、中心だけに業種や休日、開業前の人流の組み合わせを考慮した回帰モデルを加えました。"
        },
        {
          label: "検証結果と範囲",
          text: "手元の固定分割による交差検証では、RMSLEが初期モデルの0.225404から0.221376に下がりました。全658事案のうち376事案で誤差が縮小しました。これは選択した実験例で、候補CSVは未投稿と記録されています。大会の公式スコアではありません。"
        }
      ],
      technologies: ["Python", "pandas", "NumPy", "LightGBM", "pyproj", "SciPy", "Shapely", "リッジ回帰"]
    },
    {
      title: "自治体連携の食中毒予防動画｜企画とディレクション",
      label: "映像制作 / ディレクター",
      summary: "若い視聴者にカンピロバクターによる食中毒の予防を伝える映像を企画しました。",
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
      details: [
        {
          label: "設計で考慮したこと",
          text: "参加者がスマートフォンで見るしおりと、幹事が部屋の定員や予定の重複を確認する作業の両方を考慮しました。"
        }
      ],
      technologies: ["Google Sheets", "HTML", "Tailwind CSS", "JavaScript", "運営設計"]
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
      code: `public static Vector3 World(Vector2 p)
{
    float y = 0;
    if (p.x >= -3 && p.x <= 5 && p.y >= -6.375f && p.y < 11.25f)
        y = Mathf.Min(7,1+Mathf.FloorToInt((p.y+6.375f)/.75f))*.2f;
    return new Vector3(p.x,y,p.y);
}`
    },
    {
      title: "駅の近さを人流予測の特徴量にする",
      project: "商業施設の来訪者予測",
      language: "Python",
      source: "src/codex_s12.py",
      technologies: ["Python", "pandas", "NumPy", "pyproj", "SciPy", "Shapely"],
      note: "駅データを座標変換し、近い駅の距離・利用者数から特徴量を作る実験コードです。掲載済みの予測値は選択した固定分割実験で、公式スコアではありません。",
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
      title: "入力状態をブラウザーに保存する",
      project: "合宿運営OS ブラウザー試作",
      language: "JavaScript",
      source: "イベント・合宿幹事OS（HTML内のJavaScript）",
      technologies: ["HTML", "Tailwind CSS", "JavaScript", "LocalStorage"],
      note: "合宿運営OSのHTML試作に含まれる保存処理です。15シート構成の管理ツールそのものや、Google Sheets連携のコードではありません。",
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
        },
        {
          title: "大阪駅周辺 紅葉まつり",
          description: "架空のイベントを題材に、6会場の見頃の確認から夜間入場券の予約までを体験できるWebデモです。実際の発券や決済は行いません。"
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
