/* Bilingual layer (zh-CN / en) for the PromptBox homepage — no dependencies.
 *
 * Static text is translated by matching each text node against the EN dictionary
 * (Chinese source string -> English). Elements whose English sentence spans inline
 * markup carry data-i18n-html="key" and are swapped as a whole.
 * Dynamic sections rendered by main.js call PBI18N.t()/pick() and PBI18N.localize().
 *
 * URL ?lang=zh|en overrides the stored preference (used by selftest iframes).
 */
(function () {
  "use strict";

  var STORE_KEY = "pb_lang";

  // Chinese source string -> English. Keys are normalised (whitespace collapsed) on init.
  var EN_RAW = {
    // ---------- shared / header / hero ----------
    "跳到主要内容": "Skip to main content",
    "史步为": "Shi Buwei",
    "研究": "Research",
    "论文": "Publications",
    "关于": "About",
    "查看 PromptBox": "Explore PromptBox",
    "下载简历 PDF": "Download CV (PDF)",
    "MspA × 20-aa peptide × DPhPC bilayer — 示意图，非实测结构图": "MspA × 20-aa peptide × DPhPC bilayer — schematic, not measured data",

    // ---------- stats ----------
    "站": "stages",
    "A–H 工作流": "A–H workflow",
    "项": "checks",
    "自动审计": "automated checks",
    "新肽体系 22/22": "new peptide systems 22/22",
    "8 套合计，约": "across 8 systems, approx.",
    "行": "lines",
    "纯标准库 · 7 tests": "stdlib only · 7 tests",

    // ---------- promptbox ----------
    "纯标准库": "Python stdlib only",
    "零第三方依赖": "zero third-party dependencies",
    "流程长，手抄必错。": "Long pipelines; manual copies break.",
    "8 套体系、每套约 6.5 万原子；突变、脂型、离子数、anchor 原子号、NoMen 切割，任何一项靠手工复制都会漂。经验散落在文档和记忆里。": "8 systems, ~65,000 atoms each. Mutations, lipid identity, ion counts, anchor atom indices, NoMen slicing — copy any of them by hand and it drifts. The know-how lived in scattered docs and memory.",
    "把协议写成状态机。": "Turn the protocol into a state machine.",
    "数字长在证据上。": "Numbers grow out of evidence.",
    "八站，一条状态机。": "Eight stages, one state machine.",
    "点开每一站，看它产出什么、凭什么放行。": "Open each stage to see what it produces and what lets it pass.",
    "8 条肽链，一张侧链对照表。": "Eight peptides, one side-chain atlas.",
    "W 最大、G 最小，单独放在体积极值；其余 6 条按 大/小体积 × 亲水/疏水/两亲 排成 2×3。点选任意一条，侧链结构与下方数字一起切换。": "W is the largest and G the smallest side chain, so they sit apart as the two extremes. The other six form a 2×3 grid: large/small volume × hydrophilic/hydrophobic/amphiphilic. Click any card — the side-chain structure and the numbers below switch together.",
    "22 项自动审计": "22 automated checks",
    "不是勾清单：突变位点、脂型、坐标轴、锚点原子号——每条规则都对应一个真实的构建失败模式。": "Not a tick-box list: mutation sites, lipid identity, box axes, anchor indices — every rule comes from a real build failure.",
    "任务单即接口": "The task sheet is the interface",
    "只填 name / sequence / ss_code。范式参数都在 defaults 里，改一处即改全部。": "Fill in only name / sequence / ss_code. Paradigm parameters live in defaults — change one place and everything follows.",
    "门禁即契约": "A gate is a contract",
    "每站先写“凭什么放行”。PASS 才进下一站，失败可回退，不静默跳过。": "Each stage states up front what lets it pass. Only PASS moves on; failures roll back — never silently skipped.",
    "数字不手填": "No hand-typed numbers",
    "anchor = 5424 + PX.itp 最后一个 CA；NoMen = full − PHPC。由脚本推导、由 gro 交叉验证。": "anchor = 5424 + the last CA in PX.itp; NoMen = full − PHPC. Derived by script and cross-checked against the .gro file.",
    "从失败里长出来": "Grown from real failures",
    "24×ASN 突变、DPhPC 154 原子/脂、1:368 CA 轴、每条肽不同的 anchor——审计规则都来自真实坑。": "24×ASN mutations, 154 atoms per DPhPC lipid, the 1:368 CA axis, a different anchor per peptide — every audit rule comes from a real pitfall.",

    // ---------- research ----------
    "把分子的行为，读成谱。": "Reading molecular behaviour as spectra.",
    "两条研究线：THz/DFT 做晶体的振动解析；全原子 MD 做肽链在纳米孔里的限域传质与电流涨落。共同点——把看不见的动力学，变成可比较的谱。": "Two lines of research: THz/DFT for vibrational fingerprints of crystals, and all-atom MD for confined transport and current fluctuations of peptides inside a nanopore. The common thread: turning invisible dynamics into comparable spectra.",
    "一作论文在撰": "First-author paper in preparation",
    "用超导混频谱与低温 TDS/差频谱测量 α-乳糖一水合物；晶胞 DFT 计算指认特征峰与次级峰，再做可视化解析。关注的是：太赫兹波段里，哪些峰是晶格/分子振动的“身份证”。": "We measure α-lactose monohydrate with a superconducting mixer spectrometer and cryogenic TDS / difference-frequency spectroscopy, then use unit-cell DFT to assign the characteristic and secondary peaks. The question: in the THz band, which peaks are the vibrational ID of the lattice and the molecules?",
    "α-乳糖一水合物 · 振动指纹": "α-lactose monohydrate · vibrational fingerprint",
    "SCHEMATIC · 非实测": "SCHEMATIC · not measured",
    "特征峰": "characteristic peak",
    "次级峰": "secondary peak",
    "实验（TDS / 差频）": "Experiment (TDS / DF)",
    "晶胞 DFT 指认": "Unit-cell DFT assignment",
    "频率 / THz（示意）": "Frequency / THz (schematic)",
    "← 左右滑动看完整图 →": "← swipe for the full figure →",
    "示意图，非实测谱图": "Schematic, not measured spectra",
    "超导混频谱": "Superconducting mixer",
    "低温 TDS": "Cryogenic TDS",
    "差频谱": "Difference-frequency",
    "晶胞 DFT": "Unit-cell DFT",
    "基线已跑通": "Baseline pipeline complete",
    "以 D4W16 为基线打通“建模 → CHARMM-GUI → 平衡/电场 MD → 稳定窗 → 电流 PSD / VDOS”的全链路；再把流程固化为 PromptBox，推到 8 套不同侧链体积/亲疏水性的肽体系。": "Using D4W16 as the baseline, we closed the full loop — modelling → CHARMM-GUI → equilibrium / field MD → steady window → current PSD / VDOS — then froze the protocol into PromptBox and scaled it to eight peptides spanning side-chain volume and hydrophilicity.",
    "示意图，非实测结构图": "Schematic, not measured structure",
    "PSD 分解": "PSD decomposition",

    // ---------- publications ----------
    "论文与在撰工作": "Publications & work in progress",
    "一作工作在写；另外参与了一项 Analytical Chemistry 的封面数据工作。": "A first-author paper is in preparation; I also contributed data to a cover figure in Analytical Chemistry.",
    "THz 光谱与 DFT 振动解析": "THz spectroscopy and DFT vibrational assignment",
    "一作论文 · 撰写中 · α-乳糖一水合物的特征峰/次级峰指认与可视化": "First-author paper · in preparation · assignment and visualisation of the characteristic / secondary peaks of α-lactose monohydrate",
    "第四作者；相关数据用于封面图。中科院一区 Top。": "Fourth author; related data used for the cover figure. CAS Tier-1 (Top) journal.",

    // ---------- about ----------
    "你好，我是史步为。": "Hello, I'm Shi Buwei.",
    "在分子动力学模拟与 Agent 工程之间，做一点“让科研可复现”的事情。": "Between molecular dynamics simulation and Agent engineering — making research a little more reproducible.",
    "工作之外，我在 UC Davis 做过线上有机化学助教，也在 HRBP 实习里用 Web 插件 + Python 搭过简历筛选/收集工作流。喜欢把重复的事做成系统。": "Outside research, I've been an online organic-chemistry TA at UC Davis and built résumé screening / collection workflows with a web extension + Python during an HRBP internship. I like turning repetitive work into systems.",
    "现在 / NOW": "Now",
    "学位": "Degree",
    "中国科学院大学重庆学院 · 材料与化工 硕士在读": "UCAS Chongqing · MSc in Materials & Chemical Engineering (in progress)",
    "方向": "Focus",
    "全原子 MD · THz/DFT · 科研 Agent": "All-atom MD · THz/DFT · research Agents",
    "求职": "Seeking",
    "AI4S / 科学智能体 实习": "AI4S / scientific-agent internship",
    "时间线 / TIMELINE": "Timeline",
    "中国科学院大学重庆学院 · 硕士在读": "UCAS Chongqing · MSc student",
    "UC Davis · 线上有机化学助教（至今）": "UC Davis · online organic-chemistry TA (ongoing)",
    "易点淘 · HRBP 兼职实习": "Yidiantao · part-time HRBP intern",
    "大连理工盘锦产业技术研究院 · 科研助理（毕设）": "DUT Panjin Institute of Industrial Technology · research assistant (thesis)",
    "大连理工大学 · 化学工程与工业生物工程 学士": "Dalian University of Technology · BEng in Chemical Engineering & Bioengineering",

    // ---------- footer ----------
    "GitHub 源码": "GitHub source",
    "© 2026 史步为 · SHI BUWEI": "© 2026 Shi Buwei · SHI BUWEI",
    "数据来自": "Data from",
    "输出 · 2026-12-31 · 无未发表原始数据": " output · 2026-12-31 · no unpublished raw data",
    "回到顶部 ↑": "Back to top ↑",

    // ---------- dynamic: board / side chains ----------
    "体积极值": "Volume extremes",
    "anchor 待定": "anchor pending",
    "最大体积": "Largest",
    "最小体积": "Smallest",
    "亲水": "Hydrophilic",
    "疏水": "Hydrophobic",
    "两亲": "Amphiphilic",
    "大体积": "Large",
    "小体积": "Small",
    "色氨酸": "Tryptophan",
    "甘氨酸": "Glycine",
    "谷氨酰胺": "Glutamine",
    "苯丙氨酸": "Phenylalanine",
    "酪氨酸": "Tyrosine",
    "丝氨酸": "Serine",
    "丙氨酸": "Alanine",
    "苏氨酸": "Threonine",
    "最大": "Largest",
    "最小": "Smallest",
    "大": "Large",
    "小": "Small",
    "无侧链 · 柔性": "No side chain · flexible",
    "无侧链": "no side chain",
    "吲哚环 · 双环芳香": "Indole ring · bicyclic aromatic",
    "仅一个氢": "A single hydrogen",
    "酰胺侧链 · 极性不带电": "Amide side chain · polar, uncharged",
    "苄基 · 苯环": "Benzyl · phenyl ring",
    "酚羟基苄基": "Phenolic benzyl",
    "羟甲基": "Hydroxymethyl",
    "甲基": "Methyl",
    "羟乙基 + 甲基": "Hydroxyethyl + methyl",
    "–CH₂–C₈H₆N（吲哚环）": "–CH₂–C₈H₆N (indole ring)",
    "–H（无侧链）": "–H (no side chain)",
    "侧链是 –CH₂–吲哚环：双环芳香、9 个碳 + 1 个氮，是 8 条肽里体积最大的侧链。疏水，常用作“最大体积”极限。": "The side chain is –CH₂–indole: bicyclic aromatic, 9 carbons + 1 nitrogen — the bulkiest side chain of the eight peptides. Hydrophobic, used here as the “largest volume” extreme.",
    "侧链只有一个氢（–H）：没有侧链、体积最小、构象最柔。作为“最小体积”极限，与 W 形成两端对照。": "Only a hydrogen (–H) as its side chain: no side chain, smallest volume, most flexible backbone. It is the “smallest volume” extreme, paired against W.",
    "酰胺侧链 –CH₂–CH₂–CONH₂：极性但不带电，亲水；侧链 5 个重原子，属于大体积亲水一端。": "Amide side chain –CH₂–CH₂–CONH₂: polar but uncharged, hydrophilic; 5 heavy atoms — the large-volume, hydrophilic corner.",
    "苄基侧链 –CH₂–苯环：芳香、非极性、疏水；7 个重原子，大体积疏水一端。": "Benzyl side chain –CH₂–phenyl: aromatic, non-polar, hydrophobic; 7 heavy atoms — the large-volume, hydrophobic corner.",
    "酚羟基苄基 –CH₂–C₆H₄–OH：苯环疏水 + 酚羟基极性/可氢键，是芳香族里的两亲侧链；8 个重原子，大体积两亲。": "Phenolic benzyl –CH₂–C₆H₄–OH: a hydrophobic phenyl ring plus a polar, hydrogen-bonding phenol OH — an amphiphilic aromatic side chain; 8 heavy atoms, large-volume amphiphile.",
    "羟甲基侧链 –CH₂–OH：小巧、极性不带电、亲水，可参与氢键；2 个重原子，小体积亲水。": "Hydroxymethyl side chain –CH₂–OH: small, polar, uncharged and hydrophilic, can hydrogen-bond; 2 heavy atoms — small-volume, hydrophilic.",
    "甲基侧链 –CH₃：只有一个重原子，小而疏水；小体积疏水一端的参照。": "Methyl side chain –CH₃: a single heavy atom, small and hydrophobic — the small-volume, hydrophobic reference.",
    "–CH(OH)–CH₃：一个羟基（亲水）+ 一个甲基（疏水）挂在同一碳上；3 个重原子，小体积两亲。": "–CH(OH)–CH₃: a hydroxyl (hydrophilic) and a methyl (hydrophobic) on the same carbon; 3 heavy atoms — small-volume, amphiphilic.",

    // ---------- dynamic: systems (nickname / trait / note) ----------
    "超小体积 · 柔性": "Tiny volume · flexible",
    "甘氨酸无侧链，体积极限对照": "Glycine has no side chain — the lower volume extreme",
    "小体积 · 疏水": "Small · hydrophobic",
    "丙氨酸侧链最小疏水": "Alanine: the smallest hydrophobic side chain",
    "大体积 · 疏水": "Large · hydrophobic",
    "苯丙氨酸芳香侧链": "Phenylalanine: aromatic side chain",
    "大体积 · 亲水": "Large · hydrophilic",
    "谷氨酰胺极性侧链": "Glutamine: polar amide side chain",
    "小体积 · 亲水": "Small · hydrophilic",
    "丝氨酸羟基侧链": "Serine: hydroxyl side chain",
    "小体积 · 两亲": "Small · amphiphilic",
    "苏氨酸羟基 + 甲基": "Threonine: hydroxyl + methyl",
    "大体积 · 两亲": "Large · amphiphilic",
    "酪氨酸酚羟基芳香侧链": "Tyrosine: phenolic aromatic side chain",
    "重做版 · 大体积疏水": "Rebuilt · large, hydrophobic",
    "锚定口径待拍板；当前 21 PASS + 1 WARN": "Anchor definition pending; currently 21 PASS + 1 WARN",
    "anchor 定义待拍板：当前缺 #ifdef 锚定块": "Anchor definition pending: the current build has no #ifdef anchor block",

    // ---------- dynamic: stages ----------
    "构建肽链": "Build peptide",
    "对齐与组装": "Align & assemble",
    "膜 / 离子 / 溶液": "Membrane / ions / solvent",
    "集群准备": "Cluster preparation",
    "平衡链": "Equilibration chain",
    "生产 MD": "Production MD",
    "稳定窗与谱": "Steady window → spectra",
    "整理交付": "Deliverables",
    "8 套已执行": "8 systems executed",
    "8 套已审计": "8 systems audited",
    "集群侧执行": "On the cluster",
    "已验证": "Verified",
    "集群侧": "Cluster",
    "残基数 = 序列长；重原子数 ≈ 期望 ±3%；逐残基原子数核对": "Residue count = sequence length; heavy atoms ≈ expected ±3%; per-residue atom counts checked",
    "早期用 Avogadro，后弃用；改为自研 zmat builder，对照 CHARMM-GUI 参考骨架 RMSD 0.0019 Å。": "Started with Avogadro, later dropped it in favour of a custom zmat builder; RMSD vs. the CHARMM-GUI reference backbone is 0.0019 Å.",
    "肽轴夹角 < 5°；径向偏移 < 1 Å；重叠 = 0；肽链 chain ID = W": "Peptide-axis angle < 5°; radial offset < 1 Å; overlap = 0; peptide chain ID = W",
    "rotate_to_z → align → check；复现基线 0.0025 Å。": "rotate_to_z → align → check; reproduces the baseline to 0.0025 Å.",
    "gromacs/ 拓扑套件 + 22 项审计": "gromacs/ topology suite + 22 audit checks",
    "PhPC 140（70/70）、KCl 0.5 M、TIP3P、CHARMM36m、六方盒、300 K；22 项自动审计": "PhPC 140 (70/70), KCl 0.5 M, TIP3P, CHARMM36m, hexagonal box, 300 K; 22 automated checks",
    "22 项检查覆盖产物、肽/膜身份、MspA 突变、电荷、盒、anchor、NoMen；grompp 干跑在集群侧。": "The 22 checks cover products, peptide/lipid identity, MspA mutations, charge, box, anchor and NoMen; the grompp dry run happens on the cluster.",
    "SOLU_SOLV 切割；anchor 原子组；NoMen 原子数；grompp rc=0（集群）": "SOLU_SOLV slicing; anchor atom group; NoMen atom count; grompp rc=0 (on cluster)",
    "anchor 全局号 = 5424 + PX.itp 最后一个 CA；NoMen = full − PHPC。": "Global anchor index = 5424 + the last CA in PX.itp; NoMen = full − PHPC.",
    "EM 收敛；T ±5 K 内、std < 5 K；密度 std < 5 kg/m³；.cpt 完整": "EM converged; T within ±5 K, std < 5 K; density std < 5 kg/m³; .cpt intact",
    "9 个阶段用 afterok 依赖串成一条链；eq7 起 anchor 生效。": "Nine stages chained with afterok dependencies; the anchor takes effect from eq7.",
    "GROMACS（GPU）": "GROMACS (GPU)",
    "stage1 加场 + anchor；stage2 自由；无 LINCS 错误；稳定不穿膜": "Stage 1 with field + anchor; stage 2 free; no LINCS errors; stable, no membrane penetration",
    "50 mV 直流场驱动过孔，随后撤场自由演化。": "A 50 mV DC field drives the peptide through the pore; then the field is removed for free evolution.",
    "PSD / VDOS .dat + 分量分解": "PSD / VDOS .dat + component decomposition",
    "0 FAIL；selftest；kinetic T；VACF 末端→0；peak match": "0 FAIL; selftest; kinetic T; VACF → 0 at long lag; peak match",
    "电流 → FFT-PSD；VACF → VDOS；七组原子分组 + 动态掩码。": "Current → FFT-PSD; VACF → VDOS; seven atom groups + dynamic mask.",
    "Origin 可读表 + README": "Origin-ready tables + README",
    "文件齐；无 NaN；列名带单位": "All files present; no NaN; column names carry units",
    "按交付清单整理，论文/报告可直接出图。": "Packed per the delivery checklist, ready to plot for papers and reports.",

    // ---------- dynamic: audit categories / charge ----------
    "产物完整性": "Product integrity",
    "肽 / 膜 / 突变": "Peptide / membrane / mutations",
    "组成 / 电荷 / 盒": "Composition / charge / box",
    "D 段预检": "Stage-D preflight",
    "负电": "Negative",
    "正电": "Positive",
    "不带电": "Neutral",
    "负电 (−1)": "negative (−1)",
    "正电 (+1)": "positive (+1)",
    "侧链重原子": "Side-chain heavy atoms",
    "相对体积": "Relative volume",
    "性质": "Character"
  };

  // Whole-element HTML overrides (English), keyed by data-i18n-html.
  var HTML_EN = {
    "hero.title": "Turning research workflows<br>into systems an <span class=\"hl\">Agent can run</span>.",
    "hero.lead": "I'm Shi Buwei, an MSc student in Materials & Chemical Engineering at UCAS Chongqing. I run all-atom molecular dynamics simulations (MspA nanopore × peptides × THz/DFT) — and turn repetitive research protocols into <strong>PromptBox</strong>: an Agent workflow that is verifiable, rollback-safe and reusable at scale.",
    "hero.consoleNote": "Every peptide has its own anchor. 5732 is not hard-coded: <span>5424 + the last CA in PX.itp</span>.",
    "project.title": "An executable “package”<br>for every peptide chain.",
    "project.lead": "PromptBox (CLI: promptgen) is task-sheet-driven infrastructure for Agent workflows. The input is only <code>name / sequence / ss_code</code>; the output is build prompts for all eight stages A–H, gate checklists, Slurm scripts, and a traceable <code>gate_report</code>.",
    "triage.method": "Task sheet + defaults → prompts, gates and Slurm jobs for stages A–H. Only PASS moves on; failure rolls back to the current stage. The <code>gate_report</code> is the single ledger.",
    "triage.result": "All 7 new peptides are 22/22; the rebuilt D4W16 is 21/22 (anchor pending). Every number on this page is generated from <code>audit-cg</code> output — none is hand-typed.",
    "scope.main": "<strong>Stages A–C: all 8 systems complete.</strong> All 7 new peptides are 22/22; the rebuilt D4W16 is 21/22 (anchor definition pending). Stages D–H run on the cluster; the D4W16 baseline has completed the full pipeline (including PSD/VDOS).",
    "scope.sub": "This page contains no raw trajectories, coordinates or unpublished data; every number comes from <code>audit-cg</code> output.",
    "research.thz.title": "Vibrational fingerprint<br>of α-lactose monohydrate",
    "research.md.title": "A 20-residue peptide<br>through the pore: what the current says",
    "about.big": "I believe the next step in research efficiency is not longer scripts but <strong>executable protocols</strong> — readable by an Agent, verifiable by a gate, reproducible by someone else.",
    "about.p1": "I'm an MSc student in Materials & Chemical Engineering at UCAS Chongqing (expected 2028), working on <b>all-atom molecular dynamics simulation</b> and <b>THz / DFT spectroscopy</b>. Recently I ran the full peptide–nanopore MD pipeline on the D4W16 system, then turned every pitfall into one of PromptBox's 22 audit checks.",
    "footer.h2": "Turn the next repetitive workflow<br>into an executable system.",
    "stat.atoms": "<span class=\"num\">520k</span>"
  };

  // aria-label / alt / title translations (Chinese value -> English value).
  var ATTR_EN_RAW = {
    "史步为 · 回到顶部": "Shi Buwei · back to top",
    "打开导航": "Open navigation",
    "关闭导航": "Close navigation",
    "主导航": "Main navigation",
    "MspA 纳米孔、DPhPC 脂双层与 20 残基肽链的示意图": "Schematic of the MspA nanopore, DPhPC bilayer and a 20-residue peptide",
    "PromptBox 审计输出示例": "Example PromptBox audit output",
    "项目关键数字": "Key project numbers",
    "A–H 工作流阶段": "A–H workflow stages",
    "选择肽体系": "Select a peptide system",
    "当前范围": "Current scope",
    "设计原则": "Design principles",
    "α-乳糖一水合物 THz 光谱与晶胞 DFT 指认示意图": "Schematic THz spectrum of α-lactose monohydrate with unit-cell DFT assignment",
    "MspA 纳米孔、DPhPC 脂双层与 20 残基肽链示意图": "Schematic of the MspA nanopore, DPhPC bilayer and a 20-residue peptide",
    "史步为的证件照": "Portrait of Shi Buwei",
    "色氨酸侧链：吲哚环": "Tryptophan side chain: indole ring",
    "甘氨酸侧链：仅一个氢": "Glycine side chain: a single hydrogen",
    "谷氨酰胺侧链：酰胺基": "Glutamine side chain: amide group",
    "苯丙氨酸侧链：苄基苯环": "Phenylalanine side chain: benzyl ring",
    "酪氨酸侧链：酚羟基苯环": "Tyrosine side chain: phenolic ring",
    "丝氨酸侧链：羟甲基": "Serine side chain: hydroxymethyl",
    "丙氨酸侧链：甲基": "Alanine side chain: methyl",
    "苏氨酸侧链：羟基与甲基": "Threonine side chain: hydroxyl and methyl"
  };

  function norm(s) { return String(s).replace(/\s+/g, " ").trim(); }
  function encMap(raw) {
    var out = {};
    Object.keys(raw).forEach(function (k) { out[norm(k)] = raw[k]; });
    return out;
  }
  var EN = encMap(EN_RAW);
  var ATTR_EN = encMap(ATTR_EN_RAW);

  // ---- language state ------------------------------------------------------
  var urlLang = null;
  try { urlLang = new URLSearchParams(location.search).get("lang"); } catch (e) { /* ignore */ }
  if (urlLang !== "en" && urlLang !== "zh") urlLang = null;
  var lang = "zh";
  if (urlLang) {
    lang = urlLang;
  } else {
    try { if (localStorage.getItem(STORE_KEY) === "en") lang = "en"; } catch (e) { /* ignore */ }
  }
  var locked = !!urlLang; // ?lang=... wins and is not persisted

  var listeners = [];
  var records = [];      // {node, orig, lead, trail, norm}
  var htmlRecords = [];  // {el, key, orig}
  var attrRecords = [];  // {el, attr, orig, norm}
  var metaRecords = [];  // {el, attr, orig, norm, en}
  var captured = false;

  function normText(s) { return norm(s); }

  function capture() {
    if (captured) return;
    captured = true;
    // elements with data-i18n-html are swapped as a whole; record and skip their subtrees
    Array.prototype.forEach.call(document.querySelectorAll("[data-i18n-html]"), function (el) {
      htmlRecords.push({ el: el, key: el.getAttribute("data-i18n-html"), orig: el.innerHTML });
    });
    // text nodes
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
    var node;
    while ((node = walker.nextNode())) {
      var parent = node.parentElement;
      if (!parent) continue;
      if (parent.closest("[data-i18n-html]")) continue;
      if (parent.closest("script,style")) continue;
      var orig = node.nodeValue;
      var n = normText(orig);
      if (!n || !EN[n]) continue;
      var lead = orig.match(/^\s*/)[0], trail = orig.match(/\s*$/)[0];
      records.push({ node: node, orig: orig, lead: lead, trail: trail, norm: n });
    }
    // attributes
    Array.prototype.forEach.call(document.querySelectorAll("[aria-label],[alt],[title],[placeholder]"), function (el) {
      ["aria-label", "alt", "title", "placeholder"].forEach(function (attr) {
        var v = el.getAttribute(attr);
        if (v == null) return;
        if (el.id === "lang-toggle") return; // managed by updateToggle
        var n = normText(v);
        if (ATTR_EN[n]) attrRecords.push({ el: el, attr: attr, orig: v, norm: n });
      });
    });
    // head metadata
    var metas = [
      { sel: 'meta[name="description"]', attr: "content", en: "Personal academic homepage of Shi Buwei: all-atom molecular dynamics (MD) simulation, THz/DFT spectroscopy, and Agent workflows. PromptBox turns an A–H MspA nanopore–peptide MD pipeline into a verifiable, rollback-safe, batch-ready system." },
      { sel: 'meta[property="og:title"]', attr: "content", en: "Shi Buwei · PromptBox" },
      { sel: 'meta[property="og:description"]', attr: "content", en: "Research workflows an Agent can run: an A–H pipeline, 22 automated audit checks, 8 peptide–nanopore systems." }
    ];
    metas.forEach(function (m) {
      var el = document.querySelector(m.sel);
      if (el) metaRecords.push({ el: el, attr: m.attr, orig: el.getAttribute(m.attr), en: m.en });
    });
  }

  var TITLE = { zh: "史步为 · PromptBox — 把科研流程做成 Agent 能执行的系统", en: "Shi Buwei · PromptBox — Research workflows an Agent can run" };

  function updateToggle() {
    var btn = document.getElementById("lang-toggle");
    if (!btn) return;
    var zh = btn.querySelector('[data-lang="zh"]');
    var en = btn.querySelector('[data-lang="en"]');
    if (zh) zh.classList.toggle("is-active", lang === "zh");
    if (en) en.classList.toggle("is-active", lang === "en");
    btn.setAttribute("aria-label", lang === "en" ? "Switch to Chinese" : "切换到英文（Switch to English）");
    btn.setAttribute("title", lang === "en" ? "Switch to Chinese / 切换到中文" : "Switch to English / 切换到英文");
  }

  function applyStatic() {
    var on = lang === "en";
    records.forEach(function (r) {
      r.node.nodeValue = on ? r.lead + (EN[r.norm] || r.orig.trim()) + r.trail : r.orig;
    });
    htmlRecords.forEach(function (r) {
      r.el.innerHTML = on ? (HTML_EN[r.key] || r.orig) : r.orig;
    });
    attrRecords.forEach(function (r) {
      r.el.setAttribute(r.attr, on ? ATTR_EN[r.norm] : r.orig);
    });
    metaRecords.forEach(function (m) {
      m.el.setAttribute(m.attr, on ? m.en : m.orig);
    });
    document.title = TITLE[on ? "en" : "zh"];
    document.documentElement.setAttribute("lang", on ? "en" : "zh-CN");
    updateToggle();
  }

  // Translate matching text nodes / attributes inside a freshly rendered subtree (EN only).
  function localize(root) {
    if (lang !== "en" || !root) return;
    if (root.nodeType === 3) {
      var p = root.parentElement;
      if (p && !p.closest("[data-i18n-html]")) {
        var n0 = normText(root.nodeValue);
        if (n0 && EN[n0]) {
          var lead = root.nodeValue.match(/^\s*/)[0], trail = root.nodeValue.match(/\s*$/)[0];
          root.nodeValue = lead + EN[n0] + trail;
        }
      }
      return;
    }
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
    var node;
    while ((node = walker.nextNode())) {
      var par = node.parentElement;
      if (par && par.closest("[data-i18n-html]")) continue;
      var n = normText(node.nodeValue);
      if (!n || !EN[n]) continue;
      var lead = node.nodeValue.match(/^\s*/)[0], trail = node.nodeValue.match(/\s*$/)[0];
      node.nodeValue = lead + EN[n] + trail;
    }
    if (root.querySelectorAll) {
      Array.prototype.forEach.call(root.querySelectorAll("[aria-label],[alt],[title],[placeholder]"), function (el) {
        ["aria-label", "alt", "title", "placeholder"].forEach(function (attr) {
          var v = el.getAttribute(attr);
          if (v == null || el.id === "lang-toggle") return;
          var nn = normText(v);
          if (ATTR_EN[nn]) el.setAttribute(attr, ATTR_EN[nn]);
        });
      });
    }
  }

  function setLang(next) {
    next = next === "en" ? "en" : "zh";
    if (next === lang) return;
    lang = next;
    if (!locked) {
      try { localStorage.setItem(STORE_KEY, lang); } catch (e) { /* ignore */ }
    }
    applyStatic();
    listeners.forEach(function (cb) { try { cb(lang); } catch (e) { /* ignore */ } });
  }

  function bindToggle() {
    var btn = document.getElementById("lang-toggle");
    if (!btn) return;
    btn.addEventListener("click", function () {
      setLang(lang === "en" ? "zh" : "en");
    });
  }

  // ---- boot ----------------------------------------------------------------
  capture();
  bindToggle();
  if (lang === "en") applyStatic(); else updateToggle();

  window.PBI18N = {
    getLang: function () { return lang; },
    isEn: function () { return lang === "en"; },
    t: function (s) { return lang === "en" ? (EN[s] || s) : s; },
    localize: localize,
    setLang: setLang,
    onChange: function (cb) { if (typeof cb === "function") listeners.push(cb); }
  };
})();
