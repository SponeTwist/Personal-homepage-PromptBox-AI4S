/* In-browser self-test for the PromptBox homepage.
   Loads the real index.html at 390 / 768 / 1440 px in iframes and exercises the data + interactions. */
(function () {
  "use strict";

  var DATA = window.PROMPTBOX_DATA || { systems: [] };
  var SC = window.SIDECHAIN || {};
  var FRAMES = [
    { w: 390, h: 844, label: "手机", note: "390 CSS px · 移动端布局 / 抽屉导航" },
    { w: 768, h: 900, label: "平板", note: "768 CSS px · 单列 Hero / 桌面导航" },
    { w: 1440, h: 900, label: "PC", note: "1440 CSS px · 双列 Hero / 完整矩阵" }
  ];
  var EXPECTED_IDS = ["d4w16", "d4g16", "d4q16", "d4f16", "d4y16", "d4s16", "d4a16", "d4t16"];
  var HEAVY = { W: 10, G: 0, Q: 5, F: 7, Y: 8, S: 2, A: 1, T: 3 };
  var GROUP_ORDER = [
    ["frames", "响应式实测（390 / 768 / 1440）"],
    ["content", "内容、字体与侧链"],
    ["interact", "交互与数据一致性"],
    ["res", "资源、链接与可靠性"]
  ];

  var checks = [];
  var refs = [];
  var reportText = "";
  var startStamp = "";

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function add(group, title, status, detail) {
    checks.push({ group: group, title: title, status: status, detail: detail || "" });
  }
  function ok(cond) { return cond ? "PASS" : "FAIL"; }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function now() {
    var d = new Date();
    function p(n) { return n < 10 ? "0" + n : "" + n; }
    return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate()) + " " + p(d.getHours()) + ":" + p(d.getMinutes()) + ":" + p(d.getSeconds());
  }

  function createFrames() {
    var host = $("#st-frames");
    if (!host) return;
    FRAMES.forEach(function (f) {
      var wrap = document.createElement("div");
      wrap.className = "st-frame-wrap";
      wrap.innerHTML =
        '<div class="st-frame-head"><strong>' + f.label + '</strong><span>' + f.w + " × " + f.h + '</span></div>' +
        '<div class="st-frame-view"><iframe title="' + f.label + '视口 ' + f.w + 'px" width="' + f.w + '" height="' + f.h +
        '" loading="eager" src="index.html?lang=zh&ts=' + Date.now() + '"></iframe></div>' +
        '<p>' + f.note + '</p>';
      host.appendChild(wrap);
      refs.push({ def: f, wrap: wrap, view: wrap.querySelector(".st-frame-view"), iframe: wrap.querySelector("iframe") });
    });
    layoutFrames();
    window.addEventListener("resize", layoutFrames);
  }

  function layoutFrames() {
    refs.forEach(function (r) {
      var avail = Math.max(120, r.wrap.clientWidth - 24);
      var scale = Math.min(1, avail / r.def.w);
      r.iframe.style.transform = "scale(" + scale + ")";
      r.view.style.width = Math.round(r.def.w * scale) + "px";
      r.view.style.height = Math.round(r.def.h * scale) + "px";
    });
  }

  function waitFrame(r) {
    return new Promise(function (resolve, reject) {
      var t0 = Date.now();
      (function tick() {
        var d = null;
        try { d = r.iframe.contentDocument; } catch (e) { /* ignore */ }
        if (d && d.readyState === "complete" && d.querySelectorAll(".pep-card").length === 8) { resolve(); return; }
        if (Date.now() - t0 > 9000) { reject(new Error("iframe " + r.def.w + "px load timeout")); return; }
        setTimeout(tick, 100);
      })();
    });
  }

  function renderDevice() {
    var host = $("#st-device");
    if (!host) return;
    var w = window.innerWidth || document.documentElement.clientWidth;
    var device = w <= 760 ? "手机 / 窄屏" : (w <= 1100 ? "平板 / 小屏" : "PC");
    var touch = !!(window.matchMedia && window.matchMedia("(pointer: coarse)").matches);
    var ua = navigator.userAgent || "";
    var rows = [
      ["视口", w + " × " + (window.innerHeight || 0) + " · DPR " + (window.devicePixelRatio || 1).toFixed(2)],
      ["设备", device + " · 触控 " + (touch ? "是" : "否") + " · 在线 " + (navigator.onLine ? "是" : "否")],
      ["地址", location.protocol === "file:" ? "file://（部分检测需通过 HTTP 访问）" : location.href],
      ["时间", now()],
      ["UA", ua.length > 120 ? ua.slice(0, 120) + "…" : ua]
    ];
    host.innerHTML = rows.map(function (r) { return "<dt>" + r[0] + "</dt><dd>" + esc(r[1]) + "</dd>"; }).join("");
  }

  function esc(v) {
    return String(v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  async function run() {
    checks = [];
    startStamp = now();
    createFrames();
    renderDevice();
    $("#st-status").textContent = "正在加载 390 / 768 / 1440 三个视口并检测…";

    try {
      await Promise.all(refs.map(waitFrame));
    } catch (err) {
      add("frames", "三个 iframe 加载成功", "FAIL", err.message);
      finish();
      return;
    }

    // ---------------- per-frame layout checks ----------------
    refs.forEach(function (r) {
      var d = r.iframe.contentDocument, w = r.iframe.contentWindow;
      var de = d.documentElement;
      var overflow = de.scrollWidth <= de.clientWidth + 1;
      add("frames", r.def.w + "px · 无横向滚动", ok(overflow),
        "scrollWidth " + de.scrollWidth + " / clientWidth " + de.clientWidth);

      var bodyStyle = w.getComputedStyle(d.body);
      var fs = parseFloat(bodyStyle.fontSize), fw = parseInt(bodyStyle.fontWeight, 10) || 400;
      add("frames", r.def.w + "px · 正文字号与字重", ok(fs >= 16 && fw >= 500), "font-size " + bodyStyle.fontSize + " / weight " + bodyStyle.fontWeight);

      var heroCols = w.getComputedStyle(d.querySelector(".hero-grid")).gridTemplateColumns.split(" ").filter(Boolean).length;
      var expectedCols = r.def.w <= 900 ? 1 : 2;
      var toggle = w.getComputedStyle(d.querySelector(".nav-toggle")).display;
      var nav = w.getComputedStyle(d.querySelector(".site-nav")).display;
      var navMode = r.def.w <= 760 ? (toggle !== "none" && nav === "none") : (toggle === "none" && nav !== "none");
      add("frames", r.def.w + "px · 设备布局模式", ok(heroCols === expectedCols && navMode),
        "hero " + heroCols + " 列（期望 " + expectedCols + "）；nav-toggle " + toggle + "；site-nav " + nav);
    });

    var pc = refs[2].iframe.contentDocument;
    var pcw = refs[2].iframe.contentWindow;
    var mobile = refs[0].iframe.contentDocument;
    var mobilew = refs[0].iframe.contentWindow;

    // ---------------- content ----------------
    var brand = pc.querySelector(".brand-mark");
    var noSB = !/\bSB\b/.test(pc.body.innerText || "");
    add("content", "Logo 是单个 S，全页无 SB", ok(brand && brand.textContent.trim() === "S" && noSB),
      "brand-mark = " + JSON.stringify(brand ? brand.textContent.trim() : null) + "；全页 SB 文本 = " + (noSB ? "无" : "有"));

    var cards = $$(".pep-card", pc);
    var ids = cards.map(function (c) { return c.getAttribute("data-id"); });
    var orderOk = ids.length === 8 && ids.every(function (id, i) { return id === EXPECTED_IDS[i]; });
    var extremes = $$(".pep-extreme", pc).length, cells = $$(".pep-cell", pc).length;
    var cols = $$(".matrix-col", pc).map(function (x) { return x.textContent.trim(); }).join("/");
    var rows = $$(".matrix-row span", pc).map(function (x) { return x.textContent.trim(); }).join("/");
    add("content", "肽链矩阵：W/G 极值 + 2×3 侧链矩阵", ok(orderOk && extremes === 2 && cells === 6 && cols === "亲水/疏水/两亲" && rows === "大体积/小体积"),
      "顺序 " + ids.join(",") + "；极值 " + extremes + "；矩阵 " + cells + " 格；列 " + cols + "；行 " + rows);

    var residues = {};
    DATA.systems.forEach(function (s) { residues[s.sequence.charAt(4)] = s.name; });
    var scOk = Object.keys(residues).length === 8 && Object.keys(residues).every(function (r) {
      return SC[r] && SC[r].svg && SC[r].heavy === HEAVY[r] && SC[r].nameCn;
    });
    var svgCount = pc.querySelectorAll(".sc-svg").length;
    add("content", "8 条肽的侧链结构与重原子数齐全", ok(scOk && svgCount >= 9),
      Object.keys(residues).map(function (r) { return r + "=" + (SC[r] ? SC[r].heavy : "?"); }).join(" ") + "；SVG " + svgCount + " 个");

    var legend = (pc.querySelector(".seq-legend") || { innerText: "" }).innerText.replace(/\n/g, " | ");
    var note = (pc.querySelector(".seq-note") || { innerText: "" }).innerText;
    var atlasText = (pc.querySelector(".atlas-console") || { innerText: "" }).innerText;
    var chargeOk = /负电 D ×4/.test(legend) && /不带电 Q ×16/.test(legend) && /其余残基不带电/.test(note) && !/酸性|碱性/.test(atlasText);
    add("content", "Sequence 图例按电荷口径（D 负电 / 其余不带电）", ok(chargeOk), legend + " ｜ " + note);

    var auditItems = $$(".audit-item", pc).length;
    var auditGroups = $$(".audit-group", pc).length;
    var auditLabel = ($("#audit-count-label", pc) || { textContent: "" }).textContent;
    add("content", "默认体系 22 项审计逐条展开", ok(auditItems === 22 && auditGroups === 4 && /22 PASS \/ 0 WARN \/ 0 FAIL/.test(auditLabel)),
      "items " + auditItems + "；groups " + auditGroups + "；" + auditLabel.trim());

    var img = pc.querySelector(".about-photo img");
    add("content", "头像图片加载成功", ok(img && img.complete && img.naturalWidth > 0),
      img ? img.naturalWidth + "×" + img.naturalHeight : "missing");

    // ---------------- interactions: 8 systems ----------------
    var systems = DATA.systems;
    var failures = [];
    for (var i = 0; i < systems.length; i++) {
      var s = systems[i];
      var card = pc.querySelector('.pep-card[data-id="' + s.id + '"]');
      if (!card) { failures.push(s.id + ": card missing"); continue; }
      card.click();
      await wait(70);
      var r = s.sequence.charAt(4);
      var nm = (pc.querySelector(".atlas-name") || { textContent: "" }).textContent.trim();
      var anchorText = (pc.querySelector(".metric.anchor dd") || { textContent: "" }).textContent;
      var label = ($("#audit-count-label", pc) || { textContent: "" }).textContent;
      var leg = (pc.querySelector(".seq-legend") || { innerText: "" }).innerText;
      var band = (pc.querySelector(".sidechain-band h4") || { textContent: "" }).textContent;
      var noteEl = pc.querySelector(".atlas-note");
      var problems = [];
      if (nm !== s.name) problems.push("name=" + nm);
      if (anchorText.indexOf(String(s.anchor_local)) < 0 || anchorText.indexOf(String(s.anchor_global)) < 0) problems.push("anchor=" + anchorText);
      if (label.indexOf(s.audit.pass + " PASS") < 0 || label.indexOf(s.audit.warn + " WARN") < 0) problems.push("audit=" + label);
      if (leg.indexOf("不带电 " + r + " ×16") < 0) problems.push("legend=" + leg.replace(/\n/g, "|"));
      if (SC[r] && band.indexOf(SC[r].nameCn) < 0) problems.push("sidechain=" + band);
      if (s.status === "anchor_pending" && !(noteEl && /anchor/.test(noteEl.textContent))) problems.push("missing anchor note");
      add("interact", s.name + " · 切换后数据一致", problems.length ? "FAIL" : "PASS",
        "anchor #" + s.anchor_local + "→" + s.anchor_global + "；" + s.audit.pass + " PASS / " + s.audit.warn + " WARN；侧链 " + (SC[r] ? SC[r].one + "·" + SC[r].nameCn : "?") + (problems.length ? " ｜ " + problems.join("; ") : ""));
    }
    // restore default
    var qCard = pc.querySelector('.pep-card[data-id="d4q16"]');
    if (qCard) { qCard.click(); await wait(70); }

    // ---------------- interactions: 8 stages ----------------
    var stageFails = [];
    var stageStates = { verified: 0, cluster: 0 };
    for (var j = 0; j < DATA.stages.length; j++) {
      var st = DATA.stages[j];
      var step = pc.querySelector('.step[data-key="' + st.key + '"]');
      if (!step) { stageFails.push(st.key + ": missing"); continue; }
      step.click();
      await wait(40);
      var h4 = (pc.querySelector(".stage-main h4") || { textContent: "" }).textContent.trim();
      var badge = (pc.querySelector(".stage-left .badge") || { textContent: "" }).textContent.trim();
      if (h4 !== st.title) stageFails.push(st.key + ": title=" + h4);
      if (badge !== st.stateLabel) stageFails.push(st.key + ": badge=" + badge);
      stageStates[st.state] = (stageStates[st.state] || 0) + 1;
    }
    add("interact", "A–H 八站切换：标题与状态一致", stageFails.length ? "FAIL" : "PASS",
      "A–C 已验证 " + (stageStates.verified || 0) + " 站；D–H 集群侧 " + (stageStates.cluster || 0) + " 站" + (stageFails.length ? " ｜ " + stageFails.join("; ") : ""));
    var cStep = pc.querySelector('.step[data-key="C"]');
    if (cStep) { cStep.click(); await wait(50); }

    // back-to-top link (sticky header must not swallow #top)
    try {
      pcw.scrollTo({ top: pc.documentElement.scrollHeight, behavior: "instant" });
      await wait(180);
      var topLink = pc.querySelector('a[href="#top"]');
      var bottomY = pcw.scrollY;
      if (topLink) topLink.click();
      await wait(450);
      var topY = pcw.scrollY;
      add("interact", "回到顶部按钮可用", ok(bottomY > 500 && topY < 40), "scrollY " + Math.round(bottomY) + " → " + Math.round(topY));
      pcw.scrollTo({ top: 0, behavior: "instant" });
    } catch (err) {
      add("interact", "回到顶部按钮可用", "WARN", "无法检查：" + err.message);
    }

    // touch target size on mobile iframe
    var targets = $$(".pep-cell, .pep-extreme, .nav-toggle, .btn", mobile);
    var minH = 999, minCls = "";
    targets.forEach(function (el) {
      var h = el.getBoundingClientRect().height;
      if (h > 0 && h < minH) { minH = h; minCls = el.className || el.tagName; }
    });
    add("interact", "移动端触控目标高度 ≥ 36px", ok(minH >= 36), "最小 " + (minH === 999 ? "n/a" : minH.toFixed(1) + "px（" + String(minCls).split(" ")[0] + "）"));

    var rowH = $$(".matrix-row span", mobile).map(function (el) { return Math.round(el.getBoundingClientRect().height); });
    add("interact", "移动端矩阵行标签保持单行", ok(rowH.length === 2 && rowH.every(function (h) { return h > 0 && h < 30; })), "行标签高度 " + rowH.join(" / ") + " px");

    // ---------------- resources ----------------
    var ext = [];
    try {
      pcw.performance.getEntriesByType("resource").forEach(function (e) {
        var u = e.name || "";
        if (!u || u.indexOf("data:") === 0 || u.indexOf("blob:") === 0) return;
        try { if (new URL(u).origin !== location.origin) ext.push(u); } catch (err) { /* ignore */ }
      });
    } catch (err) { /* ignore */ }
    add("res", "主页无外部资源请求", ok(ext.length === 0), ext.length ? ext.slice(0, 3).join(" ; ") : "全部来自本站（无 CDN / 外部字体 / 跟踪脚本）");

    var pdfStatus = "n/a";
    try {
      var res = await fetch("assets/resume.pdf", { method: "HEAD", cache: "no-store" });
      pdfStatus = res.status + " / " + (res.headers.get("content-type") || "?") + " / " + (res.headers.get("content-length") || "?") + " bytes";
      var isPdf = res.ok && /pdf/i.test(res.headers.get("content-type") || "") && parseInt(res.headers.get("content-length") || "0", 10) > 100000;
      add("res", "简历 PDF 可访问", ok(isPdf), pdfStatus);
    } catch (err) {
      add("res", "简历 PDF 可访问", "WARN", "无法检查（" + err.message + "）；file:// 下需经 HTTP 访问");
    }

    add("res", "三个视口 iframe 全部加载成功", ok(refs.length === 3), refs.map(function (r) { return r.def.w + "px"; }).join(" / "));

    finish();
  }

  function finish() {
    var pass = checks.filter(function (c) { return c.status === "PASS"; }).length;
    var warn = checks.filter(function (c) { return c.status === "WARN"; }).length;
    var fail = checks.filter(function (c) { return c.status === "FAIL"; }).length;
    $("#st-pass").textContent = pass;
    $("#st-warn").textContent = warn;
    $("#st-fail").textContent = fail;
    $("#st-fail").style.color = fail ? "var(--coral)" : "var(--ink)";
    $("#st-status").textContent = fail
      ? "检测完成：" + fail + " 项 FAIL，需要修复。"
      : (warn ? "检测完成：" + warn + " 项 WARN（多为 file:// 或环境限制）。" : "检测完成：全部通过。");

    var host = $("#st-checks");
    var html = "";
    GROUP_ORDER.forEach(function (g) {
      var items = checks.filter(function (c) { return c.group === g[0]; });
      if (!items.length) return;
      var gp = items.filter(function (c) { return c.status === "PASS"; }).length;
      var gw = items.filter(function (c) { return c.status === "WARN"; }).length;
      var gf = items.filter(function (c) { return c.status === "FAIL"; }).length;
      html += '<section class="st-group"><div class="st-group-head"><h3>' + esc(g[1]) + '</h3><span>' + gp + " PASS · " + gw + " WARN · " + gf + " FAIL</span></div>";
      items.forEach(function (c) {
        html += '<div class="st-item"><span class="st-badge ' + c.status.toLowerCase() + '">' + c.status + '</span><div><span class="st-item-title">' + esc(c.title) + '</span><span class="st-item-detail">' + esc(c.detail) + '</span></div></div>';
      });
      html += "</section>";
    });
    host.innerHTML = html;

    var lines = ["PromptBox selftest", "time: " + startStamp, "viewport: " + window.innerWidth + "x" + window.innerHeight + " dpr=" + window.devicePixelRatio, "url: " + location.href, "result: " + pass + " PASS / " + warn + " WARN / " + fail + " FAIL", ""];
    checks.forEach(function (c) { lines.push("[" + c.status + "] " + c.title + " :: " + c.detail); });
    reportText = lines.join("\n");
    $("#st-report").textContent = reportText;
  }

  function copyReport() {
    var btn = $("#st-copy");
    if (!reportText) reportText = $("#st-report").textContent || "";
    function done() {
      btn.textContent = "已复制 ✓";
      btn.classList.add("is-done");
      setTimeout(function () { btn.textContent = "复制报告"; btn.classList.remove("is-done"); }, 1800);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(reportText).then(done).catch(fallback);
    } else { fallback(); }
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = reportText; document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); done(); } catch (e) { /* ignore */ }
      document.body.removeChild(ta);
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    var rerun = $("#st-rerun"); if (rerun) rerun.addEventListener("click", function () { location.reload(); });
    var copy = $("#st-copy"); if (copy) copy.addEventListener("click", copyReport);
    run();
  });
})();
