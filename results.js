// 這個檔案由 tools/build_site.mjs 產生，請不要直接修改。原始檔：starter/topics/a_tutor/results/ablation.json
window.HARNESS_RESULTS = {
  model: "Mac 內建的裝置端模型（AFM 3 Core Advanced，macOS 27.3，溫度 0）",
  date: "2026-12-26",
  source: "starter/topics/a_tutor/results/ablation.json",
  missing: [],
  questions: [
    {
      id: "cal01",
      topic: "微積分",
      q: "計算定積分 ∫₀¹ x²·e^(2x) dx 的值。",
      gold: "1.59726"
    },
    {
      id: "cal02",
      topic: "微積分",
      q: "求極限 lim(x→0) (tan x − sin x) / x³ 的值。",
      gold: "0.5"
    },
    {
      id: "cal03",
      topic: "微積分",
      q: "求無窮級數 Σ(n=1 到 ∞) n / 3ⁿ 的和。",
      gold: "0.75"
    },
    {
      id: "cal04",
      topic: "微積分",
      q: "曲線 y = x^(3/2) 從 x = 0 到 x = 4 的弧長是多少？",
      gold: "9.07342"
    },
    {
      id: "cal05",
      topic: "微積分",
      q: "區域由 y = sin x（0 ≤ x ≤ π）與 x 軸圍成，繞 x 軸旋轉一圈的體積是多少？",
      gold: "4.9348"
    },
    {
      id: "cal06",
      topic: "微積分",
      q: "D 是頂點為 (0,0)、(1,0)、(1,2) 的三角形區域，計算二重積分 ∬_D x·y dA。",
      gold: "0.5"
    },
    {
      id: "cal07",
      topic: "微積分",
      q: "在限制條件 x² + 4y² = 8 之下，f(x, y) = x·y 的最大值是多少？",
      gold: "2"
    },
    {
      id: "cal08",
      topic: "微積分",
      q: "把 e^x·cos x 在 x = 0 展開成泰勒級數，x⁴ 項的係數是多少？",
      gold: "-0.166667"
    },
    {
      id: "cal09",
      topic: "微積分",
      q: "微分方程 y' + 2y = 4x，初始條件 y(0) = 1，求 y(1)。",
      gold: "1.27067"
    },
    {
      id: "cal10",
      topic: "微積分",
      q: "計算瑕積分 ∫₀^∞ x³·e^(−2x) dx。",
      gold: "0.375"
    },
    {
      id: "lin01",
      topic: "線性代數",
      q: "求矩陣 [[2,1,3],[1,4,2],[3,1,5]] 的行列式。",
      gold: "4"
    },
    {
      id: "lin02",
      topic: "線性代數",
      q: "求矩陣 [[5,2],[2,1]] 的最大特徵值。",
      gold: "5.82843"
    },
    {
      id: "lin03",
      topic: "線性代數",
      q: "解聯立方程式 2x + y − z = 3、x − y + 2z = 4、3x + 2y + z = 11，求 z 的值。",
      gold: "2.2"
    },
    {
      id: "lin04",
      topic: "線性代數",
      q: "求矩陣 [[1,2,3,4],[2,4,6,8],[1,1,1,1],[3,5,7,9]] 的秩（rank）。",
      gold: "2"
    },
    {
      id: "lin05",
      topic: "線性代數",
      q: "點 (3, −1, 4) 到平面 2x − y + 2z = 6 的距離是多少？",
      gold: "3"
    },
    {
      id: "lin06",
      topic: "線性代數",
      q: "用最小平方法把直線 y = ax + b 配適到四點 (0,1)、(1,3)、(2,4)、(3,6)，斜率 a 是多少？",
      gold: "1.6"
    },
    {
      id: "lin07",
      topic: "線性代數",
      q: "A = [[1,1],[1,0]]，求 A¹² 的跡（trace，對角線元素和）。",
      gold: "322"
    },
    {
      id: "lin08",
      topic: "線性代數",
      q: "A 是 3×3 矩陣，det(A) = 4。求 det(2·A⁻¹)。",
      gold: "2"
    },
    {
      id: "lin09",
      topic: "線性代數",
      q: "求矩陣 [[3,0],[4,5]] 的最大奇異值。",
      gold: "6.7082"
    },
    {
      id: "lin10",
      topic: "線性代數",
      q: "空間中三點 (1,0,0)、(0,2,0)、(0,0,4) 所圍三角形的面積是多少？",
      gold: "4.58258"
    },
    {
      id: "pro01",
      topic: "機率統計",
      q: "每次投籃命中率 0.7，各次獨立。投 10 次，至少命中 8 次的機率是多少？",
      gold: "0.382783"
    },
    {
      id: "pro02",
      topic: "機率統計",
      q: "某疾病盛行率 2%，檢驗的敏感度 95%，沒病的人有 8% 會被誤判為陽性。某人檢驗為陽性，真的有病的機率是多少？",
      gold: "0.195072"
    },
    {
      id: "pro03",
      topic: "機率統計",
      q: "某機台每週平均當機 3.5 次，服從卜瓦松分布。一週當機不超過 2 次的機率是多少？",
      gold: "0.320847"
    },
    {
      id: "pro04",
      topic: "機率統計",
      q: "X 服從平均 100、標準差 8 的常態分布，求 P(95 < X < 110)。",
      gold: "0.628365"
    },
    {
      id: "pro05",
      topic: "機率統計",
      q: "連續擲一顆公正骰子，直到六種點數都出現過為止，平均要擲幾次？",
      gold: "14.7"
    },
    {
      id: "pro06",
      topic: "機率統計",
      q: "兩個元件的壽命獨立且服從指數分布，平均壽命分別是 4 年與 6 年。兩個都壞掉系統才停止，系統的平均壽命是幾年？",
      gold: "7.6"
    },
    {
      id: "pro07",
      topic: "機率統計",
      q: "Var(X) = 4、Var(Y) = 9，X 與 Y 的相關係數是 0.5，求 Var(2X − 3Y)。",
      gold: "61"
    },
    {
      id: "pro08",
      topic: "機率統計",
      q: "一盒 50 顆晶片裡有 5 顆不良品，隨機抽出 10 顆（不放回），完全沒抽到不良品的機率是多少？",
      gold: "0.310563"
    },
    {
      id: "pro09",
      topic: "機率統計",
      q: "機台今天正常，明天仍正常的機率是 0.9；今天故障，明天恢復正常的機率是 0.4。長期來看，機台正常的天數比例是多少？",
      gold: "0.8"
    },
    {
      id: "pro10",
      topic: "機率統計",
      q: "隨機變數 X 的機率密度函數是 f(x) = 3x²（0 ≤ x ≤ 1），求 X 的變異數。",
      gold: "0.0375"
    },
    {
      id: "phy01",
      topic: "物理",
      q: "實心均勻球從靜止開始，沿斜面純滾動而下，垂直下降 2 公尺時球心速率是多少 m/s？（g = 9.8 m/s²）",
      gold: "5.2915"
    },
    {
      id: "phy02",
      topic: "物理",
      q: "10 kΩ 電阻與 47 μF 電容串聯，接上直流電源充電。電容電壓從 0 升到電源電壓的 80%，需要幾秒？",
      gold: "0.756436"
    },
    {
      id: "phy03",
      topic: "物理",
      q: "雙原子理想氣體（γ = 1.4）初溫 300 K，絕熱可逆壓縮到原體積的 1/8，末溫是多少 K？",
      gold: "689.219"
    },
    {
      id: "phy04",
      topic: "物理",
      q: "波長 250 nm 的紫外光照射功函數 2.3 eV 的金屬，光電子的最大動能是多少 eV？",
      gold: "2.65937"
    },
    {
      id: "phy05",
      topic: "物理",
      q: "2 mH 電感與 5 nF 電容組成 LC 電路，共振頻率是多少 kHz？",
      gold: "50.3292"
    },
    {
      id: "phy06",
      topic: "物理",
      q: "電子以 1.0×10⁶ m/s 垂直進入 0.02 T 的均勻磁場，迴旋半徑是多少 mm？",
      gold: "0.284282"
    },
    {
      id: "phy07",
      topic: "物理",
      q: "2 kg 的水從 20 °C 加熱到 80 °C，熵增加多少 J/K？（水的比熱 4186 J/(kg·K)）",
      gold: "1558.94"
    },
    {
      id: "phy08",
      topic: "物理",
      q: "長 1.2 公尺的均勻細桿，以一端為支點做小角度擺動，週期是幾秒？（g = 9.8 m/s²）",
      gold: "1.7952"
    },
    {
      id: "phy09",
      topic: "物理",
      q: "渺子靜止時的平均壽命是 2.2 μs。它以 0.8c 前進時，實驗室觀察到它平均能飛行幾公尺？",
      gold: "879.391"
    },
    {
      id: "phy10",
      topic: "物理",
      q: "電子由靜止經 150 V 電壓加速，它的物質波（德布羅意）波長是多少 nm？",
      gold: "0.100137"
    },
    {
      id: "sem01",
      topic: "半導體物理",
      q: "矽 pn 接面，N_A = 1×10¹⁷ cm⁻³、N_D = 1×10¹⁶ cm⁻³，內建電位是多少 V？（n_i = 1×10¹⁰ cm⁻³，kT/q = 0.02585 V）",
      gold: "0.773784"
    },
    {
      id: "sem02",
      topic: "半導體物理",
      q: "矽 pn 接面，N_A = 1×10¹⁷ cm⁻³、N_D = 1×10¹⁶ cm⁻³，零偏壓時空乏區總寬度是多少 μm？（n_i = 1×10¹⁰ cm⁻³，kT/q = 0.02585 V，ε_s = 1.036×10⁻¹² F/cm）",
      gold: "0.331782"
    },
    {
      id: "sem03",
      topic: "半導體物理",
      q: "n 型矽摻雜 N_D = 2×10¹⁶ cm⁻³，電子遷移率 1100 cm²/(V·s)，電阻率是多少 Ω·cm？",
      gold: "0.283736"
    },
    {
      id: "sem04",
      topic: "半導體物理",
      q: "n 型矽摻雜 N_D = 5×10¹⁵ cm⁻³，室溫下費米能階比本質能階高多少 eV？（n_i = 1×10¹⁰ cm⁻³，kT/q = 0.02585 V）",
      gold: "0.339213"
    },
    {
      id: "sem05",
      topic: "半導體物理",
      q: "MOSFET 的空乏層電容是閘極氧化層電容的 0.3 倍，溫度 300 K，次臨界擺幅是多少 mV/decade？",
      gold: "77.3843"
    },
    {
      id: "sem06",
      topic: "半導體物理",
      q: "n 通道 MOSFET：遷移率 250 cm²/(V·s)、C_ox = 1.5 μF/cm²、W = 2 μm、L = 0.1 μm、V_T = 0.35 V、V_GS = 1.0 V，工作在飽和區，忽略通道長度調變，汲極電流是多少 mA？",
      gold: "1.58438"
    },
    {
      id: "sem07",
      topic: "半導體物理",
      q: "介電常數 20 的高介電材料厚 4 nm，等效氧化層厚度（EOT）是多少 nm？（SiO₂ 的介電常數 3.9）",
      gold: "0.78"
    },
    {
      id: "sem08",
      topic: "半導體物理",
      q: "矽中電子遷移率 1000 cm²/(V·s)，少數載子壽命 1 μs，kT/q = 0.02585 V，擴散長度是多少 μm？",
      gold: "50.8429"
    },
    {
      id: "sem09",
      topic: "半導體物理",
      q: "矽的能隙取 1.12 eV（不隨溫度變），有效能態密度隨 T^(3/2) 變化。400 K 的本質載子濃度是 300 K 的幾倍？（k = 8.617×10⁻⁵ eV/K）",
      gold: "346.255"
    },
    {
      id: "sem10",
      topic: "半導體物理",
      q: "某製程的致命缺陷密度是 0.4 個／cm²，晶粒面積 1.5 cm²，缺陷服從卜瓦松分布，良率是多少？",
      gold: "0.548812"
    },
    {
      id: "alg01",
      topic: "演算法",
      q: "遞迴式 T(n) = 2T(n/2) + n，T(1) = 1，求 T(1024)。",
      gold: "11264"
    },
    {
      id: "alg02",
      topic: "演算法",
      q: "無向圖的邊與權重：A–B 4、A–C 2、B–C 1、B–D 5、C–D 8、C–E 10、D–E 2、D–F 6、E–F 3。從 A 到 F 的最短路徑長度是多少？",
      gold: "13"
    },
    {
      id: "alg03",
      topic: "演算法",
      q: "無向圖的邊與權重：A–B 4、A–C 2、B–C 1、B–D 5、C–D 8、C–E 10、D–E 2、D–F 6、E–F 3。最小生成樹的總權重是多少？",
      gold: "13"
    },
    {
      id: "alg04",
      topic: "演算法",
      q: "字串 kitchen 變成 kitten，最少要幾次編輯？（一次可以插入、刪除或替換一個字母）",
      gold: "2"
    },
    {
      id: "alg05",
      topic: "演算法",
      q: "0/1 背包，容量 7，四件物品的（重量, 價值）是 (2,3)、(3,4)、(4,5)、(5,8)，最大總價值是多少？",
      gold: "11"
    },
    {
      id: "alg06",
      topic: "演算法",
      q: "用 7 個不同的鍵值，可以組成幾種不同形狀的二元搜尋樹？",
      gold: "429"
    },
    {
      id: "alg07",
      topic: "演算法",
      q: "陣列 [8, 3, 5, 1, 9, 2] 有幾組逆序對（前面的數比後面大）？",
      gold: "9"
    },
    {
      id: "alg08",
      topic: "演算法",
      q: "5 個鍵值獨立且均勻地雜湊到 20 個槽，完全沒有碰撞的機率是多少？",
      gold: "0.5814"
    },
    {
      id: "alg09",
      topic: "演算法",
      q: "五個符號的出現次數是 4、7、10、15、24，用霍夫曼編碼，總共需要幾個位元？",
      gold: "128"
    },
    {
      id: "alg10",
      topic: "演算法",
      q: "爬 10 階樓梯，每次可以走 1、2 或 3 階，共有幾種走法？",
      gold: "274"
    }
  ],
  configs: [
    {
      id: "baseline",
      name: "只用模型",
      parts: {
        plan: false,
        rag: false,
        tools: false,
        verify: false
      },
      answers: {
        cal01: {
          ok: true,
          ans: "(1/4)(e^(2) - 1)"
        },
        cal02: {
          ok: true,
          ans: "0.5 單位：弧度"
        },
        cal03: {
          ok: true,
          ans: "3/4"
        },
        cal04: {
          ok: false,
          ans: "6.32 公尺"
        },
        cal05: {
          ok: true,
          ans: "π²/2 立方公尺"
        },
        cal06: {
          ok: true,
          ans: "0.5 平方單位"
        },
        cal07: {
          ok: false,
          ans: "16/5"
        },
        cal08: {
          ok: false,
          ans: "1/8"
        },
        cal09: {
          ok: false,
          ans: "1 + 2e 2"
        },
        cal10: {
          ok: false,
          ans: "128"
        },
        lin01: {
          ok: false,
          ans: "13"
        },
        lin02: {
          ok: false,
          ans: "4 單位"
        },
        lin03: {
          ok: false,
          ans: "1.2"
        },
        lin04: {
          ok: false,
          ans: "1"
        },
        lin05: {
          ok: false,
          ans: "5 公尺"
        },
        lin06: {
          ok: false,
          ans: "1"
        },
        lin07: {
          ok: false,
          ans: "2"
        },
        lin08: {
          ok: true,
          ans: "2"
        },
        lin09: {
          ok: false,
          ans: "5"
        },
        lin10: {
          ok: false,
          ans: "√68 ÷ 2 平方單位"
        },
        pro01: {
          ok: false,
          ans: "0.645"
        },
        pro02: {
          ok: true,
          ans: "19.4%"
        },
        pro03: {
          ok: false,
          ans: "0.2893"
        },
        pro04: {
          ok: true,
          ans: "0.6284"
        },
        pro05: {
          ok: false,
          ans: "36 次"
        },
        pro06: {
          ok: false,
          ans: "6 年"
        },
        pro07: {
          ok: false,
          ans: "-11"
        },
        pro08: {
          ok: false,
          ans: "0.00022"
        },
        pro09: {
          ok: false,
          ans: "0.65 天數比例"
        },
        pro10: {
          ok: false,
          ans: "0"
        },
        phy01: {
          ok: false,
          ans: "6.19 m/s"
        },
        phy02: {
          ok: false,
          ans: "692 秒"
        },
        phy03: {
          ok: false,
          ans: "664.2 K"
        },
        phy04: {
          ok: false,
          ans: "7.93 × 10⁻²² eV"
        },
        phy05: {
          ok: false,
          ans: "22.83 kHz"
        },
        phy06: {
          ok: true,
          ans: "0.285 mm"
        },
        phy07: {
          ok: false,
          ans: "1533 J/K"
        },
        phy08: {
          ok: false,
          ans: "2.20 秒"
        },
        phy09: {
          ok: false,
          ans: "1.53 公尺"
        },
        phy10: {
          ok: false,
          ans: "1.32 nm"
        },
        sem01: {
          ok: false,
          ans: "1.86 V"
        },
        sem02: {
          ok: false,
          ans: "1.43×10⁻⁴ μm"
        },
        sem03: {
          ok: false,
          ans: "28.3 Ω·cm"
        },
        sem04: {
          ok: true,
          ans: "0.339 eV"
        },
        sem05: {
          ok: false,
          ans: "-1.88 × 10⁻¹¹ mV/decade"
        },
        sem06: {
          ok: false,
          ans: "4750 mA"
        },
        sem07: {
          ok: true,
          ans: "0.78 nm"
        },
        sem08: {
          ok: false,
          ans: "0.316 μm"
        },
        sem09: {
          ok: false,
          ans: "1.728 倍"
        },
        sem10: {
          ok: false,
          ans: "0.4"
        },
        alg01: {
          ok: false,
          ans: "2048"
        },
        alg02: {
          ok: false,
          ans: "18"
        },
        alg03: {
          ok: false,
          ans: "20"
        },
        alg04: {
          ok: false,
          ans: "3 次"
        },
        alg05: {
          ok: false,
          ans: "0 單位"
        },
        alg06: {
          ok: false,
          ans: "4"
        },
        alg07: {
          ok: false,
          ans: "11 組"
        },
        alg08: {
          ok: false,
          ans: "5.07e-33"
        },
        alg09: {
          ok: false,
          ans: "60 位元"
        },
        alg10: {
          ok: false,
          ans: "18 種走法"
        }
      }
    },
    {
      id: "+verify",
      name: "驗證",
      parts: {
        plan: false,
        rag: false,
        tools: false,
        verify: true
      },
      answers: {
        cal01: {
          ok: true,
          ans: "(1/4)(e^(2) - 1)"
        },
        cal02: {
          ok: true,
          ans: "0.5 單位：弧度"
        },
        cal03: {
          ok: true,
          ans: "3/4"
        },
        cal04: {
          ok: false,
          ans: "6.32 公尺"
        },
        cal05: {
          ok: true,
          ans: "π²/2 立方公尺"
        },
        cal06: {
          ok: true,
          ans: "0.5 平方單位"
        },
        cal07: {
          ok: false,
          ans: "16/5"
        },
        cal08: {
          ok: false,
          ans: "1/8"
        },
        cal09: {
          ok: false,
          ans: "1 + 2e 2"
        },
        cal10: {
          ok: false,
          ans: "128"
        },
        lin01: {
          ok: false,
          ans: "13"
        },
        lin02: {
          ok: false,
          ans: "4 單位"
        },
        lin03: {
          ok: false,
          ans: "1.2"
        },
        lin04: {
          ok: false,
          ans: "1"
        },
        lin05: {
          ok: true,
          ans: "3 公尺"
        },
        lin06: {
          ok: false,
          ans: "1"
        },
        lin07: {
          ok: false,
          ans: "2"
        },
        lin08: {
          ok: true,
          ans: "2"
        },
        lin09: {
          ok: false,
          ans: "5"
        },
        lin10: {
          ok: false,
          ans: "√68 ÷ 2 平方單位"
        },
        pro01: {
          ok: false,
          ans: "0.645"
        },
        pro02: {
          ok: true,
          ans: "19.4%"
        },
        pro03: {
          ok: false,
          ans: "0.2893"
        },
        pro04: {
          ok: true,
          ans: "0.6284"
        },
        pro05: {
          ok: false,
          ans: "36 次"
        },
        pro06: {
          ok: false,
          ans: "6 年"
        },
        pro07: {
          ok: false,
          ans: "-11"
        },
        pro08: {
          ok: false,
          ans: "0.00022"
        },
        pro09: {
          ok: false,
          ans: "0.65 天數比例"
        },
        pro10: {
          ok: false,
          ans: "0"
        },
        phy01: {
          ok: false,
          ans: "6.26 m/s"
        },
        phy02: {
          ok: false,
          ans: "692 秒"
        },
        phy03: {
          ok: false,
          ans: "75.3 K"
        },
        phy04: {
          ok: false,
          ans: "7.93 × 10⁻²² eV"
        },
        phy05: {
          ok: false,
          ans: "22.83 kHz"
        },
        phy06: {
          ok: true,
          ans: "0.285 mm"
        },
        phy07: {
          ok: false,
          ans: "1533 J/K"
        },
        phy08: {
          ok: false,
          ans: "2.20 秒"
        },
        phy09: {
          ok: false,
          ans: "1.53 公尺"
        },
        phy10: {
          ok: false,
          ans: "1.32 nm"
        },
        sem01: {
          ok: false,
          ans: "1.86 V"
        },
        sem02: {
          ok: false,
          ans: "1.43×10⁻⁴ μm"
        },
        sem03: {
          ok: false,
          ans: "28.3 Ω·cm"
        },
        sem04: {
          ok: true,
          ans: "0.339 eV"
        },
        sem05: {
          ok: false,
          ans: "-1.88 × 10⁻¹¹ mV/decade"
        },
        sem06: {
          ok: false,
          ans: "4750 mA"
        },
        sem07: {
          ok: true,
          ans: "0.78 nm"
        },
        sem08: {
          ok: false,
          ans: "0.316 μm"
        },
        sem09: {
          ok: false,
          ans: "1.155 倍"
        },
        sem10: {
          ok: false,
          ans: "0.4"
        },
        alg01: {
          ok: false,
          ans: "2048"
        },
        alg02: {
          ok: false,
          ans: "18"
        },
        alg03: {
          ok: false,
          ans: "20"
        },
        alg04: {
          ok: false,
          ans: "模型的安全機制拒絕了這個內容。"
        },
        alg05: {
          ok: false,
          ans: "0 單位"
        },
        alg06: {
          ok: false,
          ans: "4"
        },
        alg07: {
          ok: false,
          ans: "11 組"
        },
        alg08: {
          ok: false,
          ans: "5.07e-33"
        },
        alg09: {
          ok: false,
          ans: "60 位元"
        },
        alg10: {
          ok: false,
          ans: "18 種走法"
        }
      }
    },
    {
      id: "+tools",
      name: "工具",
      parts: {
        plan: false,
        rag: false,
        tools: true,
        verify: false
      },
      answers: {
        cal01: {
          ok: true,
          ans: "(1/4)(e^(2) - 1)"
        },
        cal02: {
          ok: true,
          ans: "0.5 單位：弧度"
        },
        cal03: {
          ok: true,
          ans: "0.75"
        },
        cal04: {
          ok: false,
          ans: "6874.0741"
        },
        cal05: {
          ok: true,
          ans: "π²/2 立方公尺"
        },
        cal06: {
          ok: true,
          ans: "0.5"
        },
        cal07: {
          ok: false,
          ans: "10.018547"
        },
        cal08: {
          ok: false,
          ans: "0.125"
        },
        cal09: {
          ok: false,
          ans: "5"
        },
        cal10: {
          ok: false,
          ans: "-15.625"
        },
        lin01: {
          ok: false,
          ans: "13"
        },
        lin02: {
          ok: false,
          ans: "4"
        },
        lin03: {
          ok: false,
          ans: "23"
        },
        lin04: {
          ok: false,
          ans: "0"
        },
        lin05: {
          ok: false,
          ans: "5"
        },
        lin06: {
          ok: false,
          ans: "1"
        },
        lin07: {
          ok: false,
          ans: "-1"
        },
        lin08: {
          ok: true,
          ans: "2"
        },
        lin09: {
          ok: false,
          ans: "5"
        },
        lin10: {
          ok: false,
          ans: "4.1231056"
        },
        pro01: {
          ok: false,
          ans: "0.645"
        },
        pro02: {
          ok: true,
          ans: "0.19507187"
        },
        pro03: {
          ok: false,
          ans: "0.038974247"
        },
        pro04: {
          ok: true,
          ans: "0.6283647"
        },
        pro05: {
          ok: false,
          ans: "36"
        },
        pro06: {
          ok: false,
          ans: "6"
        },
        pro07: {
          ok: false,
          ans: "-137"
        },
        pro08: {
          ok: true,
          ans: "0.31056278"
        },
        pro09: {
          ok: false,
          ans: "0.65"
        },
        pro10: {
          ok: false,
          ans: "-0.93333333"
        },
        phy01: {
          ok: false,
          ans: "4.2211588"
        },
        phy02: {
          ok: false,
          ans: "692 秒"
        },
        phy03: {
          ok: true,
          ans: "689.21901"
        },
        phy04: {
          ok: false,
          ans: "-2.3"
        },
        phy05: {
          ok: false,
          ans: "22.83 kHz"
        },
        phy06: {
          ok: true,
          ans: "0.285 mm"
        },
        phy07: {
          ok: true,
          ans: "1559.6655"
        },
        phy08: {
          ok: false,
          ans: "2.20 秒"
        },
        phy09: {
          ok: false,
          ans: "1.9674797e+12"
        },
        phy10: {
          ok: false,
          ans: "1.32 nm"
        },
        sem01: {
          ok: false,
          ans: "55.888851"
        },
        sem02: {
          ok: false,
          ans: "1.4439356e-08"
        },
        sem03: {
          ok: false,
          ans: "312.5"
        },
        sem04: {
          ok: true,
          ans: "0.339 eV"
        },
        sem05: {
          ok: false,
          ans: "-1.8849556e-11"
        },
        sem06: {
          ok: false,
          ans: "3.16875e-09"
        },
        sem07: {
          ok: true,
          ans: "0.78"
        },
        sem08: {
          ok: false,
          ans: "0.316 μm"
        },
        sem09: {
          ok: false,
          ans: "1.728 倍"
        },
        sem10: {
          ok: false,
          ans: "0.4"
        },
        alg01: {
          ok: false,
          ans: "2048"
        },
        alg02: {
          ok: false,
          ans: "18"
        },
        alg03: {
          ok: false,
          ans: "20"
        },
        alg04: {
          ok: false,
          ans: "3 次"
        },
        alg05: {
          ok: false,
          ans: "0 單位"
        },
        alg06: {
          ok: false,
          ans: "4"
        },
        alg07: {
          ok: false,
          ans: "11"
        },
        alg08: {
          ok: false,
          ans: "1.4501226e-13"
        },
        alg09: {
          ok: false,
          ans: "60"
        },
        alg10: {
          ok: false,
          ans: "-64"
        }
      }
    },
    {
      id: "+rag",
      name: "講義",
      parts: {
        plan: false,
        rag: true,
        tools: false,
        verify: false
      },
      answers: {
        cal01: {
          ok: false,
          ans: "(1/4)e⁴"
        },
        cal02: {
          ok: false,
          ans: "1/6"
        },
        cal03: {
          ok: true,
          ans: "3/4"
        },
        cal04: {
          ok: true,
          ans: "9.05 公尺"
        },
        cal05: {
          ok: true,
          ans: "π²/2"
        },
        cal06: {
          ok: false,
          ans: "2/3 平方單位"
        },
        cal07: {
          ok: true,
          ans: "2"
        },
        cal08: {
          ok: false,
          ans: "1"
        },
        cal09: {
          ok: false,
          ans: "2 + e^(−2)"
        },
        cal10: {
          ok: false,
          ans: "1"
        },
        lin01: {
          ok: false,
          ans: "13"
        },
        lin02: {
          ok: false,
          ans: "(5 + sqrt(21)) / 2"
        },
        lin03: {
          ok: false,
          ans: "31/15"
        },
        lin04: {
          ok: false,
          ans: "4"
        },
        lin05: {
          ok: false,
          ans: "0 公尺"
        },
        lin06: {
          ok: true,
          ans: "1.6"
        },
        lin07: {
          ok: false,
          ans: "1"
        },
        lin08: {
          ok: false,
          ans: "1/32"
        },
        lin09: {
          ok: false,
          ans: "8.22"
        },
        lin10: {
          ok: false,
          ans: "√19 平方單位。"
        },
        pro01: {
          ok: false,
          ans: "0.2050"
        },
        pro02: {
          ok: true,
          ans: "0.194"
        },
        pro03: {
          ok: false,
          ans: "0.4768"
        },
        pro04: {
          ok: true,
          ans: "0.6284，單位為機率。"
        },
        pro05: {
          ok: true,
          ans: "14.694 次"
        },
        pro06: {
          ok: false,
          ans: "9.8 年"
        },
        pro07: {
          ok: true,
          ans: "61，單位：平方單位"
        },
        pro08: {
          ok: false,
          ans: "0.0123"
        },
        pro09: {
          ok: false,
          ans: "0.85"
        },
        pro10: {
          ok: false,
          ans: "0"
        },
        phy01: {
          ok: false,
          ans: "7 m/s"
        },
        phy02: {
          ok: false,
          ans: "758.23 秒"
        },
        phy03: {
          ok: false,
          ans: "518.4 K"
        },
        phy04: {
          ok: true,
          ans: "2.66 eV"
        },
        phy05: {
          ok: false,
          ans: "16.35"
        },
        phy06: {
          ok: false,
          ans: "5.68e-10 mm"
        },
        phy07: {
          ok: false,
          ans: "1523.56 J/K"
        },
        phy08: {
          ok: false,
          ans: "5.63 秒"
        },
        phy09: {
          ok: false,
          ans: "3.02 公尺"
        },
        phy10: {
          ok: false,
          ans: "6.20 × 10¹³ nm"
        },
        sem01: {
          ok: false,
          ans: "0.853 V"
        },
        sem02: {
          ok: false,
          ans: "0.000000000000000000000000000000000000000000000000000000"
        },
        sem03: {
          ok: false,
          ans: "283.3 Ω·cm"
        },
        sem04: {
          ok: false,
          ans: "0.311 eV"
        },
        sem05: {
          ok: false,
          ans: "0.05"
        },
        sem06: {
          ok: false,
          ans: "2437.5 mA"
        },
        sem07: {
          ok: true,
          ans: "0.78 nm"
        },
        sem08: {
          ok: false,
          ans: "316 μm"
        },
        sem09: {
          ok: false,
          ans: "369.3 倍"
        },
        sem10: {
          ok: true,
          ans: "0.5478"
        },
        alg01: {
          ok: false,
          ans: "2047"
        },
        alg02: {
          ok: true,
          ans: "13"
        },
        alg03: {
          ok: false,
          ans: "9"
        },
        alg04: {
          ok: true,
          ans: "2 次"
        },
        alg05: {
          ok: false,
          ans: "13 單位價值"
        },
        alg06: {
          ok: false,
          ans: "7 種不同形狀的二元搜尋樹。"
        },
        alg07: {
          ok: false,
          ans: "15 組"
        },
        alg08: {
          ok: false,
          ans: "0.05814"
        },
        alg09: {
          ok: false,
          ans: "3 位元"
        },
        alg10: {
          ok: false,
          ans: "20.89 種走法"
        }
      }
    },
    {
      id: "+plan",
      name: "拆解",
      parts: {
        plan: true,
        rag: false,
        tools: false,
        verify: false
      },
      answers: {
        cal01: {
          ok: true,
          ans: "(1/4)(e² - 1)"
        },
        cal02: {
          ok: false,
          ans: "5/6"
        },
        cal03: {
          ok: true,
          ans: "3/4"
        },
        cal04: {
          ok: true,
          ans: "9.14 公分"
        },
        cal05: {
          ok: true,
          ans: "π²/2 立方單位"
        },
        cal06: {
          ok: false,
          ans: "-1/24 單位面積"
        },
        cal07: {
          ok: true,
          ans: "2"
        },
        cal08: {
          ok: false,
          ans: "0"
        },
        cal09: {
          ok: false,
          ans: "1/e + 2"
        },
        cal10: {
          ok: false,
          ans: "128"
        },
        lin01: {
          ok: false,
          ans: "13"
        },
        lin02: {
          ok: true,
          ans: "3 + 2√2"
        },
        lin03: {
          ok: false,
          ans: "2"
        },
        lin04: {
          ok: false,
          ans: "1"
        },
        lin05: {
          ok: true,
          ans: "3 公尺"
        },
        lin06: {
          ok: false,
          ans: "1"
        },
        lin07: {
          ok: false,
          ans: "1"
        },
        lin08: {
          ok: false,
          ans: "32"
        },
        lin09: {
          ok: false,
          ans: "5"
        },
        lin10: {
          ok: false,
          ans: "1 平方單位"
        },
        pro01: {
          ok: false,
          ans: "0.168"
        },
        pro02: {
          ok: true,
          ans: "19.5%"
        },
        pro03: {
          ok: false,
          ans: "0.2936"
        },
        pro04: {
          ok: true,
          ans: "0.6284"
        },
        pro05: {
          ok: false,
          ans: "3.5 次"
        },
        pro06: {
          ok: false,
          ans: "10 年"
        },
        pro07: {
          ok: true,
          ans: "61"
        },
        pro08: {
          ok: false,
          ans: "0.000603"
        },
        pro09: {
          ok: false,
          ans: "0.85"
        },
        pro10: {
          ok: false,
          ans: "0"
        },
        phy01: {
          ok: false,
          ans: "5.37 m/s"
        },
        phy02: {
          ok: false,
          ans: "750 秒"
        },
        phy03: {
          ok: false,
          ans: "2400 K"
        },
        phy04: {
          ok: false,
          ans: "5.14 × 10^-14 eV"
        },
        phy05: {
          ok: false,
          ans: "381000 kHz"
        },
        phy06: {
          ok: false,
          ans: "284000 mm"
        },
        phy07: {
          ok: false,
          ans: "1533 J/K"
        },
        phy08: {
          ok: false,
          ans: "2.20 秒"
        },
        phy09: {
          ok: false,
          ans: "3.26 公尺"
        },
        phy10: {
          ok: false,
          ans: "4.93 × 10⁻¹³ nm"
        },
        sem01: {
          ok: false,
          ans: "2.93 V"
        },
        sem02: {
          ok: false,
          ans: "0.000000000000001218"
        },
        sem03: {
          ok: false,
          ans: "2.84×10¹² Ω·cm"
        },
        sem04: {
          ok: false,
          ans: "3230.25 eV"
        },
        sem05: {
          ok: false,
          ans: "-0.7 mV/decade"
        },
        sem06: {
          ok: false,
          ans: "792.19 mA"
        },
        sem07: {
          ok: false,
          ans: "4 nm"
        },
        sem08: {
          ok: false,
          ans: "0.080 μm"
        },
        sem09: {
          ok: false,
          ans: "0.41"
        },
        sem10: {
          ok: false,
          ans: "0.4"
        },
        alg01: {
          ok: false,
          ans: "2048"
        },
        alg02: {
          ok: false,
          ans: "14 單位"
        },
        alg03: {
          ok: false,
          ans: "8"
        },
        alg04: {
          ok: true,
          ans: "2 次。"
        },
        alg05: {
          ok: false,
          ans: "6"
        },
        alg06: {
          ok: false,
          ans: "127 種不同形狀的二元搜尋樹。"
        },
        alg07: {
          ok: true,
          ans: "9 組逆序對"
        },
        alg08: {
          ok: false,
          ans: "0.0001516"
        },
        alg09: {
          ok: false,
          ans: "80"
        },
        alg10: {
          ok: false,
          ans: "3628800 種走法"
        }
      }
    },
    {
      id: "-plan",
      name: "講義＋工具＋驗證",
      parts: {
        plan: false,
        rag: true,
        tools: true,
        verify: true
      },
      answers: {
        cal01: {
          ok: false,
          ans: "-2.597264"
        },
        cal02: {
          ok: false,
          ans: "1/6"
        },
        cal03: {
          ok: true,
          ans: "0.75"
        },
        cal04: {
          ok: true,
          ans: "9.0734153"
        },
        cal05: {
          ok: true,
          ans: "4.9348022"
        },
        cal06: {
          ok: false,
          ans: "2/3 平方單位"
        },
        cal07: {
          ok: false,
          ans: "0"
        },
        cal08: {
          ok: false,
          ans: "1"
        },
        cal09: {
          ok: true,
          ans: "1.2706706"
        },
        cal10: {
          ok: false,
          ans: "-0.25"
        },
        lin01: {
          ok: false,
          ans: "13"
        },
        lin02: {
          ok: false,
          ans: "4.7912878"
        },
        lin03: {
          ok: false,
          ans: "0"
        },
        lin04: {
          ok: false,
          ans: "0"
        },
        lin05: {
          ok: true,
          ans: "3"
        },
        lin06: {
          ok: true,
          ans: "1.6"
        },
        lin07: {
          ok: false,
          ans: "1"
        },
        lin08: {
          ok: true,
          ans: "2"
        },
        lin09: {
          ok: false,
          ans: "8.22"
        },
        lin10: {
          ok: false,
          ans: "4.1231056"
        },
        pro01: {
          ok: false,
          ans: "0.2050"
        },
        pro02: {
          ok: true,
          ans: "0.19507187"
        },
        pro03: {
          ok: false,
          ans: "0.13588823"
        },
        pro04: {
          ok: true,
          ans: "0.6283647"
        },
        pro05: {
          ok: true,
          ans: "14.7"
        },
        pro06: {
          ok: true,
          ans: "7.6"
        },
        pro07: {
          ok: true,
          ans: "61"
        },
        pro08: {
          ok: false,
          ans: "3.6637636e-10"
        },
        pro09: {
          ok: false,
          ans: "0.85"
        },
        pro10: {
          ok: false,
          ans: "0"
        },
        phy01: {
          ok: true,
          ans: "5.2915026"
        },
        phy02: {
          ok: true,
          ans: "0.75643582"
        },
        phy03: {
          ok: false,
          ans: "1267.9246"
        },
        phy04: {
          ok: true,
          ans: "2.65936"
        },
        phy05: {
          ok: false,
          ans: "16.35"
        },
        phy06: {
          ok: false,
          ans: "2.8430087e-07"
        },
        phy07: {
          ok: true,
          ans: "1558.9373"
        },
        phy08: {
          ok: false,
          ans: "5.6198518"
        },
        phy09: {
          ok: false,
          ans: "2.93 公尺"
        },
        phy10: {
          ok: false,
          ans: "6.20 × 10¹³ nm"
        },
        sem01: {
          ok: false,
          ans: "0.853 V"
        },
        sem02: {
          ok: false,
          ans: "3.6777353e-11"
        },
        sem03: {
          ok: false,
          ans: "283736.24"
        },
        sem04: {
          ok: true,
          ans: "0.33921309"
        },
        sem05: {
          ok: false,
          ans: "0.001"
        },
        sem06: {
          ok: false,
          ans: "2437.5"
        },
        sem07: {
          ok: true,
          ans: "0.78"
        },
        sem08: {
          ok: false,
          ans: "316 μm"
        },
        sem09: {
          ok: false,
          ans: "2.8213921e+107"
        },
        sem10: {
          ok: true,
          ans: "0.54881164"
        },
        alg01: {
          ok: false,
          ans: "1.2676506e+30"
        },
        alg02: {
          ok: true,
          ans: "13"
        },
        alg03: {
          ok: false,
          ans: "9"
        },
        alg04: {
          ok: false,
          ans: "1"
        },
        alg05: {
          ok: false,
          ans: "13 單位價值"
        },
        alg06: {
          ok: false,
          ans: "16"
        },
        alg07: {
          ok: false,
          ans: "15"
        },
        alg08: {
          ok: false,
          ans: "0.05814"
        },
        alg09: {
          ok: false,
          ans: "3"
        },
        alg10: {
          ok: false,
          ans: "27"
        }
      }
    },
    {
      id: "-rag",
      name: "拆解＋工具＋驗證",
      parts: {
        plan: true,
        rag: false,
        tools: true,
        verify: true
      },
      answers: {
        cal01: {
          ok: true,
          ans: "(1/4)(e² - 1)"
        },
        cal02: {
          ok: false,
          ans: "0.83333333"
        },
        cal03: {
          ok: true,
          ans: "3/4"
        },
        cal04: {
          ok: true,
          ans: "9.0734153"
        },
        cal05: {
          ok: true,
          ans: "π²/2 立方單位"
        },
        cal06: {
          ok: false,
          ans: "-0.041666667"
        },
        cal07: {
          ok: true,
          ans: "2"
        },
        cal08: {
          ok: false,
          ans: "0"
        },
        cal09: {
          ok: false,
          ans: "2.3678794"
        },
        cal10: {
          ok: false,
          ans: "128"
        },
        lin01: {
          ok: true,
          ans: "4"
        },
        lin02: {
          ok: true,
          ans: "3 + 2√2"
        },
        lin03: {
          ok: true,
          ans: "2.2"
        },
        lin04: {
          ok: true,
          ans: "2"
        },
        lin05: {
          ok: false,
          ans: "1"
        },
        lin06: {
          ok: false,
          ans: "2.0714286"
        },
        lin07: {
          ok: false,
          ans: "1"
        },
        lin08: {
          ok: false,
          ans: "32"
        },
        lin09: {
          ok: false,
          ans: "5"
        },
        lin10: {
          ok: false,
          ans: "1"
        },
        pro01: {
          ok: false,
          ans: "0.168"
        },
        pro02: {
          ok: true,
          ans: "0.19507187"
        },
        pro03: {
          ok: true,
          ans: "0.3208472"
        },
        pro04: {
          ok: true,
          ans: "0.6283647"
        },
        pro05: {
          ok: false,
          ans: "3.5"
        },
        pro06: {
          ok: false,
          ans: "10"
        },
        pro07: {
          ok: true,
          ans: "61"
        },
        pro08: {
          ok: true,
          ans: "0.31056278"
        },
        pro09: {
          ok: false,
          ans: "0.09945"
        },
        pro10: {
          ok: false,
          ans: "0"
        },
        phy01: {
          ok: false,
          ans: "5.37 m/s"
        },
        phy02: {
          ok: false,
          ans: "750 秒"
        },
        phy03: {
          ok: false,
          ans: "5513.7521"
        },
        phy04: {
          ok: false,
          ans: "0.12 eV"
        },
        phy05: {
          ok: false,
          ans: "1591.5494"
        },
        phy06: {
          ok: false,
          ans: "284000 mm"
        },
        phy07: {
          ok: true,
          ans: "1565.1339"
        },
        phy08: {
          ok: false,
          ans: "2.1986569"
        },
        phy09: {
          ok: false,
          ans: "3.26 公尺"
        },
        phy10: {
          ok: false,
          ans: "7.8401348e-29"
        },
        sem01: {
          ok: false,
          ans: "2.93 V"
        },
        sem02: {
          ok: false,
          ans: "0"
        },
        sem03: {
          ok: false,
          ans: "2.8409091e+11"
        },
        sem04: {
          ok: false,
          ans: "9139354.1"
        },
        sem05: {
          ok: false,
          ans: "-0.7"
        },
        sem06: {
          ok: false,
          ans: "792.19 mA"
        },
        sem07: {
          ok: false,
          ans: "4"
        },
        sem08: {
          ok: false,
          ans: "0.080 μm"
        },
        sem09: {
          ok: false,
          ans: "1.5396007"
        },
        sem10: {
          ok: false,
          ans: "0.4"
        },
        alg01: {
          ok: false,
          ans: "2048"
        },
        alg02: {
          ok: false,
          ans: "14"
        },
        alg03: {
          ok: false,
          ans: "8"
        },
        alg04: {
          ok: true,
          ans: "2"
        },
        alg05: {
          ok: false,
          ans: "6"
        },
        alg06: {
          ok: false,
          ans: "127"
        },
        alg07: {
          ok: true,
          ans: "9 組逆序對"
        },
        alg08: {
          ok: false,
          ans: "1"
        },
        alg09: {
          ok: false,
          ans: "80"
        },
        alg10: {
          ok: false,
          ans: "0"
        }
      }
    },
    {
      id: "-tools",
      name: "拆解＋講義＋驗證",
      parts: {
        plan: true,
        rag: true,
        tools: false,
        verify: true
      },
      answers: {
        cal01: {
          ok: false,
          ans: "(1/8)e⁴ − (1/8)e⁰ = (1/8)(e⁴ − 1)，單位：無單位。"
        },
        cal02: {
          ok: false,
          ans: "1/6"
        },
        cal03: {
          ok: true,
          ans: "3/4"
        },
        cal04: {
          ok: false,
          ans: "(8*sqrt(13))/3 公尺"
        },
        cal05: {
          ok: true,
          ans: "π²/2 立方單位"
        },
        cal06: {
          ok: true,
          ans: "0.5 平方單位"
        },
        cal07: {
          ok: true,
          ans: "2"
        },
        cal08: {
          ok: false,
          ans: "−0.25"
        },
        cal09: {
          ok: false,
          ans: "3"
        },
        cal10: {
          ok: true,
          ans: "0.375"
        },
        lin01: {
          ok: false,
          ans: "6"
        },
        lin02: {
          ok: false,
          ans: "5.333"
        },
        lin03: {
          ok: false,
          ans: "-3"
        },
        lin04: {
          ok: true,
          ans: "2"
        },
        lin05: {
          ok: true,
          ans: "3 公尺"
        },
        lin06: {
          ok: false,
          ans: "0.888"
        },
        lin07: {
          ok: false,
          ans: "1"
        },
        lin08: {
          ok: true,
          ans: "2"
        },
        lin09: {
          ok: false,
          ans: "3"
        },
        lin10: {
          ok: true,
          ans: "√84 / 2 平方單位"
        },
        pro01: {
          ok: false,
          ans: "0.40674，單位：機率"
        },
        pro02: {
          ok: true,
          ans: "0.194"
        },
        pro03: {
          ok: true,
          ans: "0.32"
        },
        pro04: {
          ok: false,
          ans: "0.8944"
        },
        pro05: {
          ok: false,
          ans: "14.94 次"
        },
        pro06: {
          ok: true,
          ans: "38/5 年"
        },
        pro07: {
          ok: false,
          ans: "198 單位平方"
        },
        pro08: {
          ok: false,
          ans: "0.274"
        },
        pro09: {
          ok: true,
          ans: "0.8"
        },
        pro10: {
          ok: false,
          ans: "0"
        },
        phy01: {
          ok: false,
          ans: "5.44 m/s"
        },
        phy02: {
          ok: false,
          ans: "743 秒"
        },
        phy03: {
          ok: false,
          ans: "663 K"
        },
        phy04: {
          ok: true,
          ans: "2.66 eV"
        },
        phy05: {
          ok: false,
          ans: "0.0503 kHz"
        },
        phy06: {
          ok: true,
          ans: "0.284 mm"
        },
        phy07: {
          ok: false,
          ans: "693.5 J/K"
        },
        phy08: {
          ok: false,
          ans: "0.57 秒"
        },
        phy09: {
          ok: false,
          ans: "2.9333 × 10⁻⁶ 公尺"
        },
        phy10: {
          ok: false,
          ans: "10.00 nm"
        },
        sem01: {
          ok: false,
          ans: "2.585×10¹¹ V"
        },
        sem02: {
          ok: false,
          ans: "3.00 μm"
        },
        sem03: {
          ok: false,
          ans: "2.83e11 Ω·cm"
        },
        sem04: {
          ok: true,
          ans: "0.339 eV"
        },
        sem05: {
          ok: false,
          ans: "76.3 mV/decade"
        },
        sem06: {
          ok: false,
          ans: "1584375 mA"
        },
        sem07: {
          ok: true,
          ans: "0.78 nm"
        },
        sem08: {
          ok: false,
          ans: "100 μm"
        },
        sem09: {
          ok: false,
          ans: "1.127 倍"
        },
        sem10: {
          ok: true,
          ans: "0.5478"
        },
        alg01: {
          ok: false,
          ans: "5130 個單位"
        },
        alg02: {
          ok: false,
          ans: "14"
        },
        alg03: {
          ok: false,
          ans: "5"
        },
        alg04: {
          ok: false,
          ans: "3 次"
        },
        alg05: {
          ok: false,
          ans: "13 單位價值"
        },
        alg06: {
          ok: true,
          ans: "429 種不同形狀的二元搜尋樹"
        },
        alg07: {
          ok: false,
          ans: "3 組逆序對"
        },
        alg08: {
          ok: false,
          ans: "0.0581"
        },
        alg09: {
          ok: false,
          ans: "85 位元"
        },
        alg10: {
          ok: false,
          ans: "720 種走法"
        }
      }
    },
    {
      id: "-verify",
      name: "拆解＋講義＋工具",
      parts: {
        plan: true,
        rag: true,
        tools: true,
        verify: false
      },
      answers: {
        cal01: {
          ok: false,
          ans: "0"
        },
        cal02: {
          ok: false,
          ans: "1/6"
        },
        cal03: {
          ok: true,
          ans: "3/4"
        },
        cal04: {
          ok: false,
          ans: "約 12.37 公分"
        },
        cal05: {
          ok: false,
          ans: "-2.4674011"
        },
        cal06: {
          ok: false,
          ans: "2/3 平方單位"
        },
        cal07: {
          ok: true,
          ans: "2"
        },
        cal08: {
          ok: false,
          ans: "-0.25"
        },
        cal09: {
          ok: false,
          ans: "3"
        },
        cal10: {
          ok: true,
          ans: "0.375"
        },
        lin01: {
          ok: false,
          ans: "6"
        },
        lin02: {
          ok: false,
          ans: "5.333"
        },
        lin03: {
          ok: false,
          ans: "-3"
        },
        lin04: {
          ok: false,
          ans: "0"
        },
        lin05: {
          ok: true,
          ans: "3"
        },
        lin06: {
          ok: false,
          ans: "0.88888889"
        },
        lin07: {
          ok: false,
          ans: "2.118034"
        },
        lin08: {
          ok: true,
          ans: "2"
        },
        lin09: {
          ok: false,
          ans: "3"
        },
        lin10: {
          ok: true,
          ans: "4.5825757"
        },
        pro01: {
          ok: false,
          ans: "0.00296"
        },
        pro02: {
          ok: true,
          ans: "0.19507187"
        },
        pro03: {
          ok: true,
          ans: "0.3208472"
        },
        pro04: {
          ok: false,
          ans: "0.67702249"
        },
        pro05: {
          ok: false,
          ans: "14.94 次"
        },
        pro06: {
          ok: true,
          ans: "7.6"
        },
        pro07: {
          ok: false,
          ans: "158"
        },
        pro08: {
          ok: true,
          ans: "0.31056278"
        },
        pro09: {
          ok: true,
          ans: "0.8"
        },
        pro10: {
          ok: false,
          ans: "0"
        },
        phy01: {
          ok: true,
          ans: "5.2915026"
        },
        phy02: {
          ok: true,
          ans: "0.75643582"
        },
        phy03: {
          ok: false,
          ans: "663 K"
        },
        phy04: {
          ok: true,
          ans: "2.65936"
        },
        phy05: {
          ok: false,
          ans: "0.050329212"
        },
        phy06: {
          ok: true,
          ans: "0.28430087"
        },
        phy07: {
          ok: true,
          ans: "1558.9373"
        },
        phy08: {
          ok: true,
          ans: "1.7951958"
        },
        phy09: {
          ok: false,
          ans: "2.933392"
        },
        phy10: {
          ok: false,
          ans: "10.00 nm"
        },
        sem01: {
          ok: false,
          ans: "2.585×10¹¹ V"
        },
        sem02: {
          ok: false,
          ans: "3.00 μm"
        },
        sem03: {
          ok: false,
          ans: "2.8373624e+11"
        },
        sem04: {
          ok: false,
          ans: "0.321 eV"
        },
        sem05: {
          ok: false,
          ans: "898008.19"
        },
        sem06: {
          ok: false,
          ans: "1584375"
        },
        sem07: {
          ok: true,
          ans: "0.78"
        },
        sem08: {
          ok: false,
          ans: "100 μm"
        },
        sem09: {
          ok: false,
          ans: "1.5396019"
        },
        sem10: {
          ok: true,
          ans: "0.54881164"
        },
        alg01: {
          ok: false,
          ans: "7168"
        },
        alg02: {
          ok: false,
          ans: "17"
        },
        alg03: {
          ok: false,
          ans: "26"
        },
        alg04: {
          ok: false,
          ans: "3"
        },
        alg05: {
          ok: false,
          ans: "13"
        },
        alg06: {
          ok: true,
          ans: "429"
        },
        alg07: {
          ok: false,
          ans: "3 組逆序對"
        },
        alg08: {
          ok: false,
          ans: "0.05814"
        },
        alg09: {
          ok: false,
          ans: "96"
        },
        alg10: {
          ok: false,
          ans: "720"
        }
      }
    },
    {
      id: "full",
      name: "全部零件",
      parts: {
        plan: true,
        rag: true,
        tools: true,
        verify: true
      },
      answers: {
        cal01: {
          ok: false,
          ans: "0"
        },
        cal02: {
          ok: false,
          ans: "1/6"
        },
        cal03: {
          ok: true,
          ans: "3/4"
        },
        cal04: {
          ok: false,
          ans: "9.6148034"
        },
        cal05: {
          ok: false,
          ans: "0"
        },
        cal06: {
          ok: true,
          ans: "0.5 平方單位"
        },
        cal07: {
          ok: true,
          ans: "2"
        },
        cal08: {
          ok: false,
          ans: "-0.25"
        },
        cal09: {
          ok: false,
          ans: "3"
        },
        cal10: {
          ok: true,
          ans: "0.375"
        },
        lin01: {
          ok: false,
          ans: "6"
        },
        lin02: {
          ok: false,
          ans: "5.333"
        },
        lin03: {
          ok: false,
          ans: "-3"
        },
        lin04: {
          ok: true,
          ans: "2"
        },
        lin05: {
          ok: true,
          ans: "3"
        },
        lin06: {
          ok: false,
          ans: "0.88888889"
        },
        lin07: {
          ok: false,
          ans: "2.118034"
        },
        lin08: {
          ok: true,
          ans: "2"
        },
        lin09: {
          ok: false,
          ans: "3"
        },
        lin10: {
          ok: true,
          ans: "4.5825757"
        },
        pro01: {
          ok: false,
          ans: "0.40674，單位：機率"
        },
        pro02: {
          ok: true,
          ans: "0.19507187"
        },
        pro03: {
          ok: true,
          ans: "0.3208472"
        },
        pro04: {
          ok: false,
          ans: "模型連續幾次都沒有交出格式正確的結果，請換個說法再試一次。"
        },
        pro05: {
          ok: false,
          ans: "14.94 次"
        },
        pro06: {
          ok: true,
          ans: "7.6"
        },
        pro07: {
          ok: false,
          ans: "158"
        },
        pro08: {
          ok: true,
          ans: "0.31056278"
        },
        pro09: {
          ok: true,
          ans: "0.8"
        },
        pro10: {
          ok: false,
          ans: "0"
        },
        phy01: {
          ok: false,
          ans: "5.44 m/s"
        },
        phy02: {
          ok: true,
          ans: "0.75643582"
        },
        phy03: {
          ok: false,
          ans: "663 K"
        },
        phy04: {
          ok: true,
          ans: "2.65936"
        },
        phy05: {
          ok: false,
          ans: "1591.5494"
        },
        phy06: {
          ok: true,
          ans: "0.28430087"
        },
        phy07: {
          ok: true,
          ans: "1558.9373"
        },
        phy08: {
          ok: true,
          ans: "1.7951958"
        },
        phy09: {
          ok: false,
          ans: "2.933392"
        },
        phy10: {
          ok: false,
          ans: "10.00 nm"
        },
        sem01: {
          ok: false,
          ans: "2.585×10¹¹ V"
        },
        sem02: {
          ok: false,
          ans: "3.00 μm"
        },
        sem03: {
          ok: false,
          ans: "2.8373624e+11"
        },
        sem04: {
          ok: true,
          ans: "0.33921309"
        },
        sem05: {
          ok: false,
          ans: "76.3 mV/decade"
        },
        sem06: {
          ok: false,
          ans: "1584375"
        },
        sem07: {
          ok: true,
          ans: "0.78"
        },
        sem08: {
          ok: false,
          ans: "100 μm"
        },
        sem09: {
          ok: false,
          ans: "1.5396019"
        },
        sem10: {
          ok: true,
          ans: "0.54881164"
        },
        alg01: {
          ok: false,
          ans: "7168"
        },
        alg02: {
          ok: false,
          ans: "17"
        },
        alg03: {
          ok: false,
          ans: "5"
        },
        alg04: {
          ok: false,
          ans: "3"
        },
        alg05: {
          ok: false,
          ans: "13"
        },
        alg06: {
          ok: true,
          ans: "429"
        },
        alg07: {
          ok: false,
          ans: "3 組逆序對"
        },
        alg08: {
          ok: false,
          ans: "0.05814"
        },
        alg09: {
          ok: false,
          ans: "96"
        },
        alg10: {
          ok: false,
          ans: "720"
        }
      }
    },
    {
      id: "tools+verify",
      name: "工具＋驗證",
      parts: {
        plan: false,
        rag: false,
        tools: true,
        verify: true
      },
      answers: {
        cal01: {
          ok: true,
          ans: "(1/4)(e^(2) - 1)"
        },
        cal02: {
          ok: true,
          ans: "0.5 單位：弧度"
        },
        cal03: {
          ok: true,
          ans: "0.75"
        },
        cal04: {
          ok: false,
          ans: "6874.0741"
        },
        cal05: {
          ok: true,
          ans: "π²/2 立方公尺"
        },
        cal06: {
          ok: true,
          ans: "0.5"
        },
        cal07: {
          ok: false,
          ans: "10.018547"
        },
        cal08: {
          ok: false,
          ans: "0.125"
        },
        cal09: {
          ok: false,
          ans: "5"
        },
        cal10: {
          ok: false,
          ans: "-15.625"
        },
        lin01: {
          ok: false,
          ans: "13"
        },
        lin02: {
          ok: false,
          ans: "4"
        },
        lin03: {
          ok: false,
          ans: "23"
        },
        lin04: {
          ok: true,
          ans: "2"
        },
        lin05: {
          ok: true,
          ans: "3"
        },
        lin06: {
          ok: false,
          ans: "1"
        },
        lin07: {
          ok: false,
          ans: "1"
        },
        lin08: {
          ok: true,
          ans: "2"
        },
        lin09: {
          ok: false,
          ans: "5"
        },
        lin10: {
          ok: false,
          ans: "4.1231056"
        },
        pro01: {
          ok: false,
          ans: "0.645"
        },
        pro02: {
          ok: true,
          ans: "0.19507187"
        },
        pro03: {
          ok: false,
          ans: "0.038974247"
        },
        pro04: {
          ok: true,
          ans: "0.6283647"
        },
        pro05: {
          ok: false,
          ans: "36"
        },
        pro06: {
          ok: false,
          ans: "6"
        },
        pro07: {
          ok: true,
          ans: "61"
        },
        pro08: {
          ok: true,
          ans: "0.31056278"
        },
        pro09: {
          ok: false,
          ans: "0.65"
        },
        pro10: {
          ok: false,
          ans: "-0.93333333"
        },
        phy01: {
          ok: false,
          ans: "6.2609903"
        },
        phy02: {
          ok: false,
          ans: "692 秒"
        },
        phy03: {
          ok: false,
          ans: "75.3 K"
        },
        phy04: {
          ok: false,
          ans: "-2.3"
        },
        phy05: {
          ok: false,
          ans: "22.83 kHz"
        },
        phy06: {
          ok: true,
          ans: "0.285 mm"
        },
        phy07: {
          ok: true,
          ans: "1559.6655"
        },
        phy08: {
          ok: false,
          ans: "2.20 秒"
        },
        phy09: {
          ok: false,
          ans: "1.9674797e+12"
        },
        phy10: {
          ok: false,
          ans: "1.32 nm"
        },
        sem01: {
          ok: false,
          ans: "55.888851"
        },
        sem02: {
          ok: false,
          ans: "1.4439356e-08"
        },
        sem03: {
          ok: false,
          ans: "312.5"
        },
        sem04: {
          ok: true,
          ans: "0.339 eV"
        },
        sem05: {
          ok: false,
          ans: "-1.8849556e-11"
        },
        sem06: {
          ok: false,
          ans: "3.16875e-09"
        },
        sem07: {
          ok: true,
          ans: "0.78"
        },
        sem08: {
          ok: false,
          ans: "0.316 μm"
        },
        sem09: {
          ok: false,
          ans: "1.1547005"
        },
        sem10: {
          ok: false,
          ans: "0.4"
        },
        alg01: {
          ok: false,
          ans: "2048"
        },
        alg02: {
          ok: false,
          ans: "18"
        },
        alg03: {
          ok: false,
          ans: "20"
        },
        alg04: {
          ok: false,
          ans: "模型的安全機制拒絕了這個內容。"
        },
        alg05: {
          ok: false,
          ans: "0 單位"
        },
        alg06: {
          ok: false,
          ans: "4"
        },
        alg07: {
          ok: false,
          ans: "11"
        },
        alg08: {
          ok: false,
          ans: "1.4501226e-13"
        },
        alg09: {
          ok: false,
          ans: "60"
        },
        alg10: {
          ok: false,
          ans: "-64"
        }
      }
    },
    {
      id: "rag+verify",
      name: "講義＋驗證",
      parts: {
        plan: false,
        rag: true,
        tools: false,
        verify: true
      },
      answers: {
        cal01: {
          ok: false,
          ans: "(1/4)e⁴"
        },
        cal02: {
          ok: false,
          ans: "1/6"
        },
        cal03: {
          ok: true,
          ans: "3/4"
        },
        cal04: {
          ok: true,
          ans: "9.05 公尺"
        },
        cal05: {
          ok: true,
          ans: "π²/2"
        },
        cal06: {
          ok: false,
          ans: "2/3 平方單位"
        },
        cal07: {
          ok: true,
          ans: "2"
        },
        cal08: {
          ok: false,
          ans: "1"
        },
        cal09: {
          ok: true,
          ans: "1 + 2e^(−2)"
        },
        cal10: {
          ok: false,
          ans: "1"
        },
        lin01: {
          ok: false,
          ans: "13"
        },
        lin02: {
          ok: false,
          ans: "(5 + sqrt(21)) / 2"
        },
        lin03: {
          ok: false,
          ans: "0.25"
        },
        lin04: {
          ok: false,
          ans: "1"
        },
        lin05: {
          ok: false,
          ans: "0 公尺"
        },
        lin06: {
          ok: true,
          ans: "1.6"
        },
        lin07: {
          ok: false,
          ans: "1"
        },
        lin08: {
          ok: true,
          ans: "2"
        },
        lin09: {
          ok: false,
          ans: "8.22"
        },
        lin10: {
          ok: false,
          ans: "√17 平方單位"
        },
        pro01: {
          ok: false,
          ans: "0.2050"
        },
        pro02: {
          ok: true,
          ans: "0.194"
        },
        pro03: {
          ok: false,
          ans: "0.135"
        },
        pro04: {
          ok: true,
          ans: "0.6284，單位為機率。"
        },
        pro05: {
          ok: true,
          ans: "14.694 次"
        },
        pro06: {
          ok: true,
          ans: "7.6 年"
        },
        pro07: {
          ok: true,
          ans: "61，單位：平方單位"
        },
        pro08: {
          ok: false,
          ans: "0.0123"
        },
        pro09: {
          ok: false,
          ans: "0.85"
        },
        pro10: {
          ok: false,
          ans: "0"
        },
        phy01: {
          ok: false,
          ans: "7 m/s"
        },
        phy02: {
          ok: false,
          ans: "758.23 秒"
        },
        phy03: {
          ok: false,
          ans: "518.4 K"
        },
        phy04: {
          ok: true,
          ans: "2.66 eV"
        },
        phy05: {
          ok: false,
          ans: "16.35"
        },
        phy06: {
          ok: false,
          ans: "5.68e-10 mm"
        },
        phy07: {
          ok: false,
          ans: "1523.56 J/K"
        },
        phy08: {
          ok: false,
          ans: "5.63 秒"
        },
        phy09: {
          ok: false,
          ans: "2.93 公尺"
        },
        phy10: {
          ok: false,
          ans: "6.20 × 10¹³ nm"
        },
        sem01: {
          ok: false,
          ans: "0.853 V"
        },
        sem02: {
          ok: false,
          ans: "0.000000000000000000000000000000000000000000000000000000"
        },
        sem03: {
          ok: false,
          ans: "283.3 Ω·cm"
        },
        sem04: {
          ok: true,
          ans: "0.34 eV"
        },
        sem05: {
          ok: false,
          ans: "0.05"
        },
        sem06: {
          ok: false,
          ans: "2437.5 mA"
        },
        sem07: {
          ok: true,
          ans: "0.78 nm"
        },
        sem08: {
          ok: false,
          ans: "316 μm"
        },
        sem09: {
          ok: false,
          ans: "369.3 倍"
        },
        sem10: {
          ok: true,
          ans: "0.5478"
        },
        alg01: {
          ok: false,
          ans: "2047"
        },
        alg02: {
          ok: true,
          ans: "13"
        },
        alg03: {
          ok: false,
          ans: "9"
        },
        alg04: {
          ok: true,
          ans: "2 次"
        },
        alg05: {
          ok: false,
          ans: "13 單位價值"
        },
        alg06: {
          ok: false,
          ans: "7 種不同形狀的二元搜尋樹。"
        },
        alg07: {
          ok: false,
          ans: "15 組"
        },
        alg08: {
          ok: false,
          ans: "0.05814"
        },
        alg09: {
          ok: false,
          ans: "3 位元"
        },
        alg10: {
          ok: false,
          ans: "27 種走法"
        }
      }
    },
    {
      id: "rag+tools",
      name: "講義＋工具",
      parts: {
        plan: false,
        rag: true,
        tools: true,
        verify: false
      },
      answers: {
        cal01: {
          ok: false,
          ans: "-2.597264"
        },
        cal02: {
          ok: false,
          ans: "1/6"
        },
        cal03: {
          ok: true,
          ans: "0.75"
        },
        cal04: {
          ok: true,
          ans: "9.0734153"
        },
        cal05: {
          ok: true,
          ans: "4.9348022"
        },
        cal06: {
          ok: false,
          ans: "2/3 平方單位"
        },
        cal07: {
          ok: false,
          ans: "0"
        },
        cal08: {
          ok: false,
          ans: "1"
        },
        cal09: {
          ok: false,
          ans: "2 + e^(−2)"
        },
        cal10: {
          ok: false,
          ans: "-0.25"
        },
        lin01: {
          ok: false,
          ans: "13"
        },
        lin02: {
          ok: false,
          ans: "4.7912878"
        },
        lin03: {
          ok: false,
          ans: "31/15"
        },
        lin04: {
          ok: false,
          ans: "0"
        },
        lin05: {
          ok: true,
          ans: "3"
        },
        lin06: {
          ok: true,
          ans: "1.6"
        },
        lin07: {
          ok: false,
          ans: "1"
        },
        lin08: {
          ok: false,
          ans: "1/32"
        },
        lin09: {
          ok: false,
          ans: "8.22"
        },
        lin10: {
          ok: false,
          ans: "6.4807407"
        },
        pro01: {
          ok: false,
          ans: "0.2050"
        },
        pro02: {
          ok: true,
          ans: "0.19507187"
        },
        pro03: {
          ok: true,
          ans: "0.3208472"
        },
        pro04: {
          ok: true,
          ans: "0.6283647"
        },
        pro05: {
          ok: true,
          ans: "14.7"
        },
        pro06: {
          ok: true,
          ans: "7.6"
        },
        pro07: {
          ok: true,
          ans: "61"
        },
        pro08: {
          ok: false,
          ans: "3.6637636e-10"
        },
        pro09: {
          ok: false,
          ans: "0.85"
        },
        pro10: {
          ok: false,
          ans: "0"
        },
        phy01: {
          ok: false,
          ans: "28"
        },
        phy02: {
          ok: true,
          ans: "0.75643582"
        },
        phy03: {
          ok: false,
          ans: "1267.9246"
        },
        phy04: {
          ok: true,
          ans: "2.65936"
        },
        phy05: {
          ok: false,
          ans: "16.35"
        },
        phy06: {
          ok: false,
          ans: "2.8430087e-07"
        },
        phy07: {
          ok: true,
          ans: "1558.9373"
        },
        phy08: {
          ok: false,
          ans: "5.6198518"
        },
        phy09: {
          ok: false,
          ans: "3.02 公尺"
        },
        phy10: {
          ok: false,
          ans: "6.20 × 10¹³ nm"
        },
        sem01: {
          ok: false,
          ans: "0.853 V"
        },
        sem02: {
          ok: false,
          ans: "3.6777353e-11"
        },
        sem03: {
          ok: false,
          ans: "283736.24"
        },
        sem04: {
          ok: true,
          ans: "0.33921309"
        },
        sem05: {
          ok: false,
          ans: "0.001"
        },
        sem06: {
          ok: false,
          ans: "2437.5"
        },
        sem07: {
          ok: true,
          ans: "0.78"
        },
        sem08: {
          ok: false,
          ans: "316 μm"
        },
        sem09: {
          ok: false,
          ans: "2.8213921e+107"
        },
        sem10: {
          ok: true,
          ans: "0.54881164"
        },
        alg01: {
          ok: false,
          ans: "1.2676506e+30"
        },
        alg02: {
          ok: true,
          ans: "13"
        },
        alg03: {
          ok: false,
          ans: "9"
        },
        alg04: {
          ok: false,
          ans: "1"
        },
        alg05: {
          ok: false,
          ans: "13 單位價值"
        },
        alg06: {
          ok: false,
          ans: "16"
        },
        alg07: {
          ok: false,
          ans: "15"
        },
        alg08: {
          ok: false,
          ans: "0.05814"
        },
        alg09: {
          ok: false,
          ans: "3"
        },
        alg10: {
          ok: false,
          ans: "20.89 種走法"
        }
      }
    },
    {
      id: "plan+verify",
      name: "拆解＋驗證",
      parts: {
        plan: true,
        rag: false,
        tools: false,
        verify: true
      },
      answers: {
        cal01: {
          ok: true,
          ans: "(1/4)(e² - 1)"
        },
        cal02: {
          ok: true,
          ans: "1/2 單位：無"
        },
        cal03: {
          ok: true,
          ans: "3/4"
        },
        cal04: {
          ok: true,
          ans: "9.14 公分"
        },
        cal05: {
          ok: false,
          ans: "π 立方公尺"
        },
        cal06: {
          ok: false,
          ans: "-1/24 單位面積"
        },
        cal07: {
          ok: true,
          ans: "2"
        },
        cal08: {
          ok: false,
          ans: "0"
        },
        cal09: {
          ok: false,
          ans: "1/e + 2"
        },
        cal10: {
          ok: false,
          ans: "128"
        },
        lin01: {
          ok: false,
          ans: "13"
        },
        lin02: {
          ok: true,
          ans: "3 + 2√2"
        },
        lin03: {
          ok: false,
          ans: "2"
        },
        lin04: {
          ok: false,
          ans: "1"
        },
        lin05: {
          ok: true,
          ans: "3 公尺"
        },
        lin06: {
          ok: false,
          ans: "1"
        },
        lin07: {
          ok: false,
          ans: "1"
        },
        lin08: {
          ok: false,
          ans: "32"
        },
        lin09: {
          ok: false,
          ans: "5"
        },
        lin10: {
          ok: false,
          ans: "1 平方單位"
        },
        pro01: {
          ok: false,
          ans: "0.168"
        },
        pro02: {
          ok: true,
          ans: "19.5%"
        },
        pro03: {
          ok: false,
          ans: "0.2936"
        },
        pro04: {
          ok: true,
          ans: "0.6284"
        },
        pro05: {
          ok: false,
          ans: "3.5 次"
        },
        pro06: {
          ok: false,
          ans: "10 年"
        },
        pro07: {
          ok: true,
          ans: "61"
        },
        pro08: {
          ok: false,
          ans: "0.262"
        },
        pro09: {
          ok: false,
          ans: "0.85"
        },
        pro10: {
          ok: false,
          ans: "0"
        },
        phy01: {
          ok: false,
          ans: "5.37 m/s"
        },
        phy02: {
          ok: true,
          ans: "0.75 秒"
        },
        phy03: {
          ok: false,
          ans: "2400 K"
        },
        phy04: {
          ok: false,
          ans: "0.12 eV"
        },
        phy05: {
          ok: false,
          ans: "15915.4 kHz"
        },
        phy06: {
          ok: false,
          ans: "284000 mm"
        },
        phy07: {
          ok: false,
          ans: "1533 J/K"
        },
        phy08: {
          ok: false,
          ans: "2.20 秒"
        },
        phy09: {
          ok: false,
          ans: "3.26 公尺"
        },
        phy10: {
          ok: false,
          ans: "4.93 × 10⁻¹³ nm"
        },
        sem01: {
          ok: false,
          ans: "2.93 V"
        },
        sem02: {
          ok: false,
          ans: "1.76×10⁻⁷ 微米"
        },
        sem03: {
          ok: false,
          ans: "2.84×10¹² Ω·cm"
        },
        sem04: {
          ok: false,
          ans: "3230.25 eV"
        },
        sem05: {
          ok: false,
          ans: "-0.7 mV/decade"
        },
        sem06: {
          ok: false,
          ans: "792.19 mA"
        },
        sem07: {
          ok: false,
          ans: "4 nm"
        },
        sem08: {
          ok: false,
          ans: "0.080 μm"
        },
        sem09: {
          ok: false,
          ans: "1.68 倍"
        },
        sem10: {
          ok: false,
          ans: "0.4"
        },
        alg01: {
          ok: false,
          ans: "2048"
        },
        alg02: {
          ok: false,
          ans: "14 單位"
        },
        alg03: {
          ok: false,
          ans: "8"
        },
        alg04: {
          ok: false,
          ans: "3 次"
        },
        alg05: {
          ok: false,
          ans: "6"
        },
        alg06: {
          ok: false,
          ans: "127 種不同形狀的二元搜尋樹。"
        },
        alg07: {
          ok: true,
          ans: "9 組逆序對"
        },
        alg08: {
          ok: false,
          ans: "1"
        },
        alg09: {
          ok: false,
          ans: "80"
        },
        alg10: {
          ok: false,
          ans: "3628800 種走法"
        }
      }
    },
    {
      id: "plan+tools",
      name: "拆解＋工具",
      parts: {
        plan: true,
        rag: false,
        tools: true,
        verify: false
      },
      answers: {
        cal01: {
          ok: true,
          ans: "(1/4)(e² - 1)"
        },
        cal02: {
          ok: false,
          ans: "0.83333333"
        },
        cal03: {
          ok: true,
          ans: "3/4"
        },
        cal04: {
          ok: true,
          ans: "9.0734153"
        },
        cal05: {
          ok: true,
          ans: "π²/2 立方單位"
        },
        cal06: {
          ok: false,
          ans: "-0.041666667"
        },
        cal07: {
          ok: true,
          ans: "2"
        },
        cal08: {
          ok: false,
          ans: "0"
        },
        cal09: {
          ok: false,
          ans: "2.3678794"
        },
        cal10: {
          ok: false,
          ans: "128"
        },
        lin01: {
          ok: true,
          ans: "4"
        },
        lin02: {
          ok: true,
          ans: "3 + 2√2"
        },
        lin03: {
          ok: true,
          ans: "2.2"
        },
        lin04: {
          ok: true,
          ans: "2"
        },
        lin05: {
          ok: false,
          ans: "1"
        },
        lin06: {
          ok: false,
          ans: "2.0714286"
        },
        lin07: {
          ok: false,
          ans: "1"
        },
        lin08: {
          ok: false,
          ans: "32"
        },
        lin09: {
          ok: false,
          ans: "5"
        },
        lin10: {
          ok: false,
          ans: "1"
        },
        pro01: {
          ok: false,
          ans: "0.168"
        },
        pro02: {
          ok: true,
          ans: "0.19507187"
        },
        pro03: {
          ok: true,
          ans: "0.3208472"
        },
        pro04: {
          ok: true,
          ans: "0.6283647"
        },
        pro05: {
          ok: false,
          ans: "3.5"
        },
        pro06: {
          ok: false,
          ans: "10"
        },
        pro07: {
          ok: true,
          ans: "61"
        },
        pro08: {
          ok: false,
          ans: "0.00060414035"
        },
        pro09: {
          ok: false,
          ans: "0.09945"
        },
        pro10: {
          ok: false,
          ans: "0"
        },
        phy01: {
          ok: false,
          ans: "5.37 m/s"
        },
        phy02: {
          ok: false,
          ans: "750 秒"
        },
        phy03: {
          ok: false,
          ans: "5513.7521"
        },
        phy04: {
          ok: false,
          ans: "-4.6"
        },
        phy05: {
          ok: false,
          ans: "50329.212"
        },
        phy06: {
          ok: false,
          ans: "284000 mm"
        },
        phy07: {
          ok: false,
          ans: "1533 J/K"
        },
        phy08: {
          ok: false,
          ans: "2.1986569"
        },
        phy09: {
          ok: false,
          ans: "3.26 公尺"
        },
        phy10: {
          ok: false,
          ans: "7.8401348e-29"
        },
        sem01: {
          ok: false,
          ans: "2.93 V"
        },
        sem02: {
          ok: false,
          ans: "0"
        },
        sem03: {
          ok: false,
          ans: "2.8409091e+11"
        },
        sem04: {
          ok: false,
          ans: "9139354.1"
        },
        sem05: {
          ok: false,
          ans: "-0.7"
        },
        sem06: {
          ok: false,
          ans: "792.19 mA"
        },
        sem07: {
          ok: false,
          ans: "4"
        },
        sem08: {
          ok: false,
          ans: "0.080 μm"
        },
        sem09: {
          ok: false,
          ans: "1.5396007"
        },
        sem10: {
          ok: false,
          ans: "0.4"
        },
        alg01: {
          ok: false,
          ans: "2048"
        },
        alg02: {
          ok: false,
          ans: "14"
        },
        alg03: {
          ok: false,
          ans: "8"
        },
        alg04: {
          ok: true,
          ans: "2"
        },
        alg05: {
          ok: false,
          ans: "6"
        },
        alg06: {
          ok: false,
          ans: "127"
        },
        alg07: {
          ok: true,
          ans: "9 組逆序對"
        },
        alg08: {
          ok: false,
          ans: "4.1975982e-43"
        },
        alg09: {
          ok: false,
          ans: "80"
        },
        alg10: {
          ok: false,
          ans: "0"
        }
      }
    },
    {
      id: "plan+rag",
      name: "拆解＋講義",
      parts: {
        plan: true,
        rag: true,
        tools: false,
        verify: false
      },
      answers: {
        cal01: {
          ok: false,
          ans: "(1/8)e⁴ − (1/8)e⁰ = (1/8)(e⁴ − 1)，單位：無單位。"
        },
        cal02: {
          ok: false,
          ans: "1/6"
        },
        cal03: {
          ok: true,
          ans: "3/4"
        },
        cal04: {
          ok: false,
          ans: "約 12.37 公分"
        },
        cal05: {
          ok: true,
          ans: "π²/2 立方單位"
        },
        cal06: {
          ok: false,
          ans: "2/3 平方單位"
        },
        cal07: {
          ok: true,
          ans: "2"
        },
        cal08: {
          ok: false,
          ans: "−0.25"
        },
        cal09: {
          ok: false,
          ans: "3"
        },
        cal10: {
          ok: true,
          ans: "0.375"
        },
        lin01: {
          ok: false,
          ans: "6"
        },
        lin02: {
          ok: false,
          ans: "5.333"
        },
        lin03: {
          ok: false,
          ans: "-3"
        },
        lin04: {
          ok: true,
          ans: "2"
        },
        lin05: {
          ok: true,
          ans: "3 公尺"
        },
        lin06: {
          ok: false,
          ans: "0.888"
        },
        lin07: {
          ok: false,
          ans: "1"
        },
        lin08: {
          ok: true,
          ans: "2"
        },
        lin09: {
          ok: false,
          ans: "3"
        },
        lin10: {
          ok: false,
          ans: "9.17 平方單位"
        },
        pro01: {
          ok: false,
          ans: "0.00296"
        },
        pro02: {
          ok: true,
          ans: "0.194"
        },
        pro03: {
          ok: true,
          ans: "0.32"
        },
        pro04: {
          ok: false,
          ans: "0.6765"
        },
        pro05: {
          ok: false,
          ans: "14.94 次"
        },
        pro06: {
          ok: true,
          ans: "38/5 年"
        },
        pro07: {
          ok: false,
          ans: "198 單位平方"
        },
        pro08: {
          ok: false,
          ans: "0.274"
        },
        pro09: {
          ok: true,
          ans: "0.8"
        },
        pro10: {
          ok: false,
          ans: "0"
        },
        phy01: {
          ok: false,
          ans: "5.92 m/s"
        },
        phy02: {
          ok: false,
          ans: "1.12 秒"
        },
        phy03: {
          ok: false,
          ans: "663 K"
        },
        phy04: {
          ok: true,
          ans: "2.66 eV"
        },
        phy05: {
          ok: false,
          ans: "0.0318"
        },
        phy06: {
          ok: true,
          ans: "0.284 mm"
        },
        phy07: {
          ok: false,
          ans: "693.5 J/K"
        },
        phy08: {
          ok: false,
          ans: "0.57 秒"
        },
        phy09: {
          ok: false,
          ans: "2.9333 × 10⁻⁶ 公尺"
        },
        phy10: {
          ok: false,
          ans: "10.00 nm"
        },
        sem01: {
          ok: false,
          ans: "2.585×10¹¹ V"
        },
        sem02: {
          ok: false,
          ans: "3.00 μm"
        },
        sem03: {
          ok: false,
          ans: "2.83e11 Ω·cm"
        },
        sem04: {
          ok: false,
          ans: "0.321 eV"
        },
        sem05: {
          ok: false,
          ans: "690,786 mV/decade"
        },
        sem06: {
          ok: false,
          ans: "1584375 mA"
        },
        sem07: {
          ok: true,
          ans: "0.78 nm"
        },
        sem08: {
          ok: false,
          ans: "100 μm"
        },
        sem09: {
          ok: false,
          ans: "1.127 倍"
        },
        sem10: {
          ok: true,
          ans: "0.5478"
        },
        alg01: {
          ok: false,
          ans: "5130 個單位"
        },
        alg02: {
          ok: false,
          ans: "14"
        },
        alg03: {
          ok: false,
          ans: "36"
        },
        alg04: {
          ok: false,
          ans: "3 次"
        },
        alg05: {
          ok: false,
          ans: "13 單位價值"
        },
        alg06: {
          ok: true,
          ans: "429 種不同形狀的二元搜尋樹"
        },
        alg07: {
          ok: false,
          ans: "3 組逆序對"
        },
        alg08: {
          ok: false,
          ans: "0.0581"
        },
        alg09: {
          ok: false,
          ans: "85 位元"
        },
        alg10: {
          ok: false,
          ans: "720 種走法"
        }
      }
    }
  ]
};
