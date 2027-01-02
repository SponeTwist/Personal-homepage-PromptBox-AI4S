# 史步为 · PromptBox — 个人主页

静态单页站点：个人学术主页 + PromptBox 交互式案例。零依赖、零后端、可直接双击打开或部署到 GitHub Pages。

## 结构

```
index.html
selftest.html          在线自检页（真实 iframe 390 / 768 / 1440 + 8 体系 × 8 站交互；已不在首页页脚链接，直接访问 URL 使用）
assets/
  css/style.css        Paper & Console 视觉
  css/selftest.css     自检页专用样式
  js/config.js         GitHub 链接配置（已填：SponeTwist/promptbox）
  js/data.js           由 audit-cg 输出自动生成的数据
  js/sidechains.js     8 种侧链的结构 SVG + 体积/重原子/亲疏水描述
  js/i18n.js           中 / EN 双语层（静态文本 + 动态内容词典、切换按钮、localStorage）
  js/main.js           交互渲染（体系矩阵 / 阶段 / 审计 / 回到顶部）
  js/selftest.js       自检逻辑（真实 DOM、点击、PDF 检查）
  data/systems.json    同一份数据的 JSON
  img/                 示意图纹理、头像、favicon
  resume.pdf           公开版简历 PDF（无手机号、无专利；投递版另存）
```

## 数据来源

`assets/js/data.js` 与 `assets/data/systems.json` 由 `audit-cg` 的真实输出 + 项目 manifest 自动生成；包含 8 套体系的 22 项审计结果、anchor、NoMen 与组成数字。**页面不包含**原始轨迹/坐标、CHARMM-GUI 整包、集群路径或 job ID。

当前口径（2026-12-31）：

- A–C 段：8 套体系完成；7 套新肽（G16/A16/F16/Q16/S16/T16/Y16）22/22；D4W16 重做版 21/22（anchor 定义待拍板）。
- D–H 生产段：在集群侧执行；D4W16 基线已跑通全流程（含 PSD/VDOS）。

## 部署

当前发布仓库：`SponeTwist/Personal-homepage-PromptBox-AI4S`（项目页 <https://sponetwist.github.io/Personal-homepage-PromptBox-AI4S/>；Pages 设置 `main` / `/ (root)`）。页面内全部是相对路径，挂在子路径下无需改代码。

更新站点：

1. 仓库 → **Add file → Upload files**。
2. 把 `D:\DSH\web` 里的内容（`index.html`、`selftest.html`、`README.md`、`assets` 文件夹）**整体拖进**上传框，保持 `assets/...` 路径；只拖文件而不带文件夹会导致 `assets` 缺失、页面只剩裸文字。
3. Commit 后等 1–3 分钟，Ctrl+F5。

`assets/js/config.js` 的 `github` 已指向 <https://github.com/SponeTwist/promptbox>：页脚显示「GitHub 源码 ↗」，英文模式下自动切换为「GitHub source ↗」。两版简历页眉含主页 + GitHub 链接，右下角为指向主页的二维码。

部署后自检页在 `.../selftest.html`（随站点一起上传，但首页页脚**不再提供入口**；直接访问 URL 使用）。跨设备查看的三种方式（同 Wi-Fi 局域网 / GitHub Pages / 单文件离线 HTML）见交付说明中的「跨设备查看与自检指南」。

## 交互

- A–H 工作流：八个阶段按钮，点击/方向键切换，展示每站工具、产物、门禁。
- System Atlas：**W（最大体积）/ G（最小体积）单独两张极值卡 + 其余 6 条按 大/小体积 × 亲水/疏水/两亲 排成 2×3 矩阵**；每张卡带侧链骨架式 SVG 与侧链重原子数，点选后详情区显示完整侧链带（结构、中文名、分子式、说明、重原子数、相对体积、性质）；anchor、NoMen、POT/CLA、盒参数、22 项审计随数据更新；D4W16 如实显示 `21/22 · anchor 待定`。
- Sequence 配色按**电荷**而非酸碱性：D/E 负电（−1）、K/R 正电（+1）、其余残基不带电；图例按当前体系自动列出残基计数（如 `负电 D ×4` / `不带电 Q ×16`）与肽链净电荷。
- 版式：容器最大 1480px；Hero 两栏 1:1；区块标题通栏左对齐；1920 / 1440 宽屏下左右留白对称。
- 响应式：375 / 390 / 768 / 1440 / 1920；支持 `prefers-reduced-motion`；无外部字体/脚本请求。
- 回到顶部：页脚“回到顶部 ↑”与品牌 Logo 都由 `main.js` 接管（`#top` 在 `<body>`，`window.scrollTo({top:0, behavior:"instant"})`），不依赖 sticky header 的锚点定位。
- Research 配图：两张 600×200 自绘 SVG 示意图（THz 光谱 / MspA 全原子 MD），桌面自适应宽度，手机端在卡片内左右滑动查看（caption 有提示）。
- **中 / EN 切换**：首页左上角有 `中 / EN` 按钮（`#lang-toggle`）。默认中文；切到英文后整页静态文案 + 矩阵/阶段/侧链/审计等动态内容一起切换，标题与 `lang` 属性同步；选择写入 `localStorage.pb_lang`，刷新后保持。`?lang=zh` / `?lang=en` 可强制语言（不写入存储；自检 iframe 用 `?lang=zh` 保证断言稳定）。
- 术语：页面统一写“**全原子分子动力学模拟**”（all-atom molecular dynamics simulation），不再写“全原子分子模拟”。

## 自检（`selftest.html`）

- 直接访问 `/selftest.html`（首页页脚不再放入口）：自动加载 390 / 768 / 1440 三个 iframe（强制中文 `?lang=zh`），检测横向溢出、正文大小/字重、Hero 列数、导航模式、8 张肽链卡与 2×3 矩阵、侧链 SVG/重原子数、电荷图例、22 项审计、8 体系切换、8 阶段切换、移动端触控高度/行标签、PDF 可访问性、无外部请求。
- 结果按 PASS / WARN / FAIL 展示，可“复制报告”；当前实测 **30 PASS / 0 WARN / 0 FAIL**（含“回到顶部按钮可用”）。
- 注意：`file://` 下 iframe/HEAD 检查会受限，请用 `http://127.0.0.1:8765/selftest.html`、局域网地址或 GitHub Pages 访问。
