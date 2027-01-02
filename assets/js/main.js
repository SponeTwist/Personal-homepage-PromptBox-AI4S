/* PromptBox homepage interactions — no dependencies. */
(function () {
  "use strict";

  var DATA = window.PROMPTBOX_DATA;
  if (!DATA || !DATA.systems || !DATA.systems.length) return;

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function esc(value) {
    return String(value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }
  function fmt(n) { return Number(n).toLocaleString("en-US"); }

  // ---- bilingual helpers (zh is the default; en when PBI18N says so) ----
  function isEn() { return !!(window.PBI18N && window.PBI18N.isEn && window.PBI18N.isEn()); }
  function T(s) { return window.PBI18N && window.PBI18N.t ? window.PBI18N.t(s) : s; }
  function pick(zh, en) { return isEn() ? en : zh; }
  function localize(el) { if (el && window.PBI18N && window.PBI18N.localize) window.PBI18N.localize(el); }

  // Charge-state coloring (not acidity/basicity): D/E = -1, K/R = +1, everything else neutral.
  function chargeClass(c) {
    if ("DE".indexOf(c) >= 0) return "neg";
    if ("KR".indexOf(c) >= 0) return "pos";
    return "neutral";
  }
  function residueTitle(c) {
    var cls = chargeClass(c);
    if (cls === "neg") return c + " · " + pick("负电 (−1)", "negative (−1)");
    if (cls === "pos") return c + " · " + pick("正电 (+1)", "positive (+1)");
    return c + " · " + pick("不带电", "neutral");
  }

  var currentSystem = "d4q16";
  var currentStage = "C";
  var SC = window.SIDECHAIN || {};
  var BOARD = window.PEPTIDE_BOARD;

  // ------------------------------------------------------------------ systems
  var boardHost = $("#peptide-board");
  var atlasPanel = $("#atlas-panel");
  var auditHost = $("#audit-groups");
  var auditCount = $("#audit-count-label");
  var consoleTag = $("#atlas-console-tag");

  function systemById(id) {
    return DATA.systems.filter(function (x) { return x.id === id; })[0];
  }
  function sidechainOf(s) {
    return s ? (SC[s.sequence.charAt(4)] || null) : null;
  }

  function cardHead(s, flag) {
    return '<span class="pep-top"><span class="pep-name">' + esc(s.name) + '</span>' +
      '<span class="pep-seg">' + esc(s.segid) + '</span>' +
      (flag ? '<span class="pep-flag">' + esc(flag) + '</span>' : '') + '</span>';
  }

  function renderBoard() {
    if (!boardHost || !BOARD) return;
    function button(s, cls, inner, label) {
      return '<button type="button" class="pep-card ' + cls + '" data-id="' + esc(s.id) + '" data-status="' + esc(s.status) +
        '" aria-pressed="' + (s.id === currentSystem ? "true" : "false") + '" aria-label="' + esc(label) + '">' + inner + '</button>';
    }

    var html = '<div class="board-extremes">' +
      '<div class="board-law"><span>体积极值</span><small>MAX / MIN</small></div>';
    BOARD.extremes.forEach(function (e) {
      var s = systemById(e.id);
      if (!s) return;
      var sc = sidechainOf(s);
      if (!sc) return;
      var inner =
        '<span class="extreme-head"><span class="extreme-tag">' + esc(e.tag) + '</span>' +
          (s.status !== "verified" ? '<span class="pep-flag">' + s.audit.pass + "/" + s.check_count + ' · ' + esc(pick("anchor 待定", "anchor pending")) + '</span>' : '') +
        '</span>' +
        cardHead(s, '') +
        '<span class="pep-glyph" aria-hidden="true">' + sc.svg + '</span>' +
        '<span class="pep-desc">' + esc(sc.one + " · " + sc.name3 + " · " + T(sc.nameCn)) + '</span>' +
        '<span class="pep-sub">' + esc(T(sc.family)) + pick(' · 侧链 ', ' · side chain ') + sc.heavy + pick(' 重原子 · ', ' heavy atoms · ') + esc(T(sc.polarity)) + '</span>';
      html += button(s, 'pep-extreme', inner, s.name + " · " + T(e.tag) + " · " + T(sc.nameCn) + " · " + T(sc.family));
    });
    html += '</div>';

    html += '<div class="board-matrix">';
    html += '<div class="matrix-corner" aria-hidden="true"></div>';
    BOARD.cols.forEach(function (c) {
      html += '<div class="matrix-col">' + esc(T(c)) + '</div>';
    });
    BOARD.rows.forEach(function (row) {
      html += '<div class="matrix-row"><span>' + esc(pick(row.label === "大体积" ? "大体积" : "小体积", row.label === "大体积" ? "Large" : "Small")) + '</span><small>' + (row.label === "大体积" ? "LARGE" : "SMALL") + '</small></div>';
      row.ids.forEach(function (id) {
        var s = systemById(id);
        if (!s) return;
        var sc = sidechainOf(s);
        if (!sc) return;
        var inner =
          cardHead(s, '') +
          '<span class="pep-glyph" aria-hidden="true">' + sc.svg + '</span>' +
          '<span class="pep-desc">' + esc(sc.one + " · " + sc.name3 + " · " + T(sc.nameCn)) + '</span>' +
          '<span class="pep-sub">' + esc(T(sc.family)) + pick(' · 侧链 ', ' · side chain ') + sc.heavy + pick(' 重原子', ' heavy atoms') + '</span>';
        html += button(s, 'pep-cell', inner, s.name + " · " + T(row.label) + " · " + T(sc.nameCn) + " · " + T(sc.polarity));
      });
    });
    html += '</div>';
    boardHost.innerHTML = html;
    localize(boardHost);
  }

  function renderSequence(s) {
    return '<div class="sequence" aria-label="' + esc(pick("序列 ", "Sequence ")) + esc(s.sequence) + '">' + s.sequence.split("").map(function (c) {
      return '<span class="res aa-' + chargeClass(c) + '" title="' + esc(residueTitle(c)) + '">' + esc(c) + '</span>';
    }).join("") + '</div>';
  }

  function chargeLegend(s) {
    var groups = { neg: {}, pos: {}, neutral: {} };
    s.sequence.split("").forEach(function (c) {
      var g = groups[chargeClass(c)];
      g[c] = (g[c] || 0) + 1;
    });
    function fmtGroup(g) {
      return Object.keys(g).sort().map(function (c) { return c + " ×" + g[c]; }).join(" · ");
    }
    var parts = [];
    if (Object.keys(groups.neg).length) parts.push('<span><i class="aa-neg-bg"></i>' + esc(pick("负电 ", "Negative ")) + esc(fmtGroup(groups.neg)) + '</span>');
    if (Object.keys(groups.pos).length) parts.push('<span><i class="aa-pos-bg"></i>' + esc(pick("正电 ", "Positive ")) + esc(fmtGroup(groups.pos)) + '</span>');
    parts.push('<span><i class="aa-neutral-bg"></i>' + esc(pick("不带电 ", "Neutral ")) + esc(fmtGroup(groups.neutral)) + '</span>');
    return '<div class="seq-legend">' + parts.join("") + '</div>';
  }

  function renderAtlas(s) {
    if (!atlasPanel) return;
    var ok = s.status === "verified";
    var badge = ok
      ? '<span class="badge verified">' + s.audit.pass + "/" + s.check_count + " · VERIFIED</span>"
      : '<span class="badge cluster">' + s.audit.pass + "/" + s.check_count + " · ANCHOR PENDING</span>";
    var phpcPct = Math.round((s.phpc_atoms / s.full_atoms) * 1000) / 10;
    var nomenPct = Math.round((s.nomen_atoms / s.full_atoms) * 1000) / 10;

    atlasPanel.innerHTML =
      '<div class="atlas-id">' +
        '<span class="atlas-name">' + esc(s.name) + '</span>' +
        '<span class="atlas-segid">SEGID ' + esc(s.segid) + '</span>' +
        '<span class="atlas-trait">' + esc(T(s.nickname)) + ' · ' + esc(T(s.trait)) + '</span>' +
        '<span class="atlas-status">' + badge + '</span>' +
      '</div>' +
      '<div class="atlas-grid">' +
        '<div class="atlas-left">' +
          '<div class="seq-label"><span>SEQUENCE · 20 aa</span><span>' + esc(s.name) + ' / ' + esc(s.segid) + '</span></div>' +
          renderSequence(s) +
          chargeLegend(s) +
          '<p class="seq-note">' + esc(pick("电荷口径：D/E 负电 −1，K/R 正电 +1，其余残基不带电；整条肽链净电荷 ", "Charge convention: D/E negative −1, K/R positive +1, all other residues neutral; net peptide charge ")) +
            (s.q_pep > 0 ? "+" : "") + s.q_pep + pick(" e。", " e.") + '</p>' +
          '<div class="full-bar">' +
            '<div class="full-bar-head"><span>FULL ATOMS</span><strong>' + fmt(s.full_atoms) + '</strong></div>' +
            '<div class="full-bar-track" role="img" aria-label="' + esc(pick("PHPC " + fmt(s.phpc_atoms) + " 原子，NoMen " + fmt(s.nomen_atoms) + " 原子", "PHPC " + fmt(s.phpc_atoms) + " atoms, NoMen " + fmt(s.nomen_atoms) + " atoms")) + '">' +
              '<span class="bar-phpc" style="width:' + phpcPct + '%"></span>' +
              '<span class="bar-nomen" style="width:' + nomenPct + '%"></span>' +
            '</div>' +
            '<div class="full-bar-legend">' +
              '<span><i class="legend-phpc"></i>PHPC ' + fmt(s.phpc_atoms) + ' · ' + s.phpc_count + ' × ' + s.lipid_atoms_per + '</span>' +
              '<span><i class="legend-nomen"></i>NoMen ' + fmt(s.nomen_atoms) + ' · full − PHPC</span>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="atlas-right">' +
          '<div class="metric-grid">' +
            '<div class="metric anchor">' +
              '<dt>C-TERM CA → GLOBAL ANCHOR</dt>' +
              '<dd><span class="hash">#</span>' + s.anchor_local + '<span class="arrow">→</span>' + s.anchor_global +
                '<span class="sub">' + fmt(s.mspa_atoms) + ' + ' + s.anchor_local + ' = ' + s.anchor_global + ' · ' + esc(s.anchorDefine) + '</span></dd>' +
            '</div>' +
            '<div class="metric"><dt>NoMen ATOMS</dt><dd>' + fmt(s.nomen_atoms) + '<span class="sub">full − PHPC</span></dd></div>' +
            '<div class="metric"><dt>FULL ATOMS</dt><dd>' + fmt(s.full_atoms) + '<span class="sub">PHPC ' + fmt(s.phpc_atoms) + ' + NoMen ' + fmt(s.nomen_atoms) + '</span></dd></div>' +
            '<div class="metric"><dt>POT / CLA</dt><dd>' + s.pot + ' / ' + s.cla + '<span class="sub">K−Cl = ' + (s.pot - s.cla) + ' = −Q<sub>peptide</sub> (' + (-s.q_pep) + ')</span></dd></div>' +
          '<div class="metric"><dt>BOX a / c (Å)</dt><dd>' + s.box_a.toFixed(2) + ' / ' + s.box_c.toFixed(2) + '<span class="sub">hexagonal · γ = 120°</span></dd></div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      (function () {
        var sc = sidechainOf(s);
        if (!sc) return "";
        return '<div class="sidechain-band">' +
          '<div class="sc-figure" aria-hidden="true">' + sc.svg + '</div>' +
          '<div class="sc-info">' +
            '<p class="sc-kicker">' + esc(pick("SIDE CHAIN · 残基 5–20 · ", "SIDE CHAIN · residues 5–20 · ")) + esc(sc.one) + ' ×16</p>' +
            '<h4>' + esc(sc.one) + ' · ' + esc(T(sc.nameCn)) + ' <span>' + esc(sc.name3) + ' · ' + esc(T(sc.formula)) + '</span></h4>' +
            '<p class="sc-desc">' + esc(T(sc.desc)) + '</p>' +
          '</div>' +
          '<dl class="sc-stats">' +
            '<div><dt>' + esc(pick("侧链重原子", "Side-chain heavy atoms")) + '</dt><dd>' + sc.heavy + '</dd></div>' +
            '<div><dt>' + esc(pick("相对体积", "Relative volume")) + '</dt><dd>' + esc(T(sc.volume)) + '</dd></div>' +
            '<div><dt>' + esc(pick("性质", "Character")) + '</dt><dd>' + esc(T(sc.polarity)) + '</dd></div>' +
          '</dl>' +
        '</div>';
      })() +
      (s.note ? '<div class="atlas-note">' + esc(T(s.note)) + '</div>' : "");

    if (consoleTag) consoleTag.textContent = s.name + " · " + s.segid;
    localize(atlasPanel);
  }

  function groupHTML(cat, checks) {
    var items = checks.slice(cat.from, cat.to + 1);
    var pass = items.filter(function (x) { return x.level === "PASS"; }).length;
    return '<section class="audit-group">' +
      '<div class="audit-group-head"><h5>' + esc(T(cat.label)) + '</h5><span>' + pass + '/' + items.length + ' PASS</span></div>' +
      items.map(function (item) {
        return '<div class="audit-item ' + esc(item.level.toLowerCase()) + '">' +
          '<span class="mark">' + esc(item.level) + '</span><span class="msg">' + esc(item.msg) + '</span></div>';
      }).join("") +
      '</section>';
  }

  function renderAudit(s) {
    if (!auditHost) return;
    var cats = DATA.categories || [];
    // 2 balanced columns: [0,2] left / [1,3] right
    var left = [cats[0], cats[2]].filter(Boolean).map(function (c) { return groupHTML(c, s.checks); }).join("");
    var right = [cats[1], cats[3]].filter(Boolean).map(function (c) { return groupHTML(c, s.checks); }).join("");
    auditHost.innerHTML = '<div class="audit-col">' + left + '</div><div class="audit-col">' + right + '</div>';
    localize(auditHost);
    if (auditCount) {
      auditCount.textContent = "· " + s.audit.pass + " PASS / " + s.audit.warn + " WARN / " + s.audit.fail + " FAIL";
    }
  }

  function selectSystem(id, opts) {
    var s = systemById(id);
    if (!s) return;
    currentSystem = id;
    $$(".pep-card").forEach(function (chip) {
      chip.setAttribute("aria-pressed", chip.getAttribute("data-id") === id ? "true" : "false");
    });
    renderAtlas(s);
    renderAudit(s);
    if (opts && opts.focus) {
      var active = $('.pep-card[data-id="' + id + '"]');
      if (active) active.focus();
    }
  }

  // ------------------------------------------------------------------- stages
  var stepperHost = $("#stepper");
  var stageHost = $("#stage-detail");

  function renderStepper() {
    if (!stepperHost) return;
    stepperHost.innerHTML = DATA.stages.map(function (st) {
      return '<button type="button" class="step" data-key="' + esc(st.key) + '" data-state="' + esc(st.state) +
        '" aria-pressed="' + (st.key === currentStage ? "true" : "false") + '">' +
        '<span class="step-dot">' + esc(st.key) + '</span>' +
        '<span class="step-name">' + esc(T(st.title)) + '</span>' +
        '<span class="step-tag">' + (st.state === "verified" ? pick("已验证", "Verified") : pick("集群侧", "Cluster")) + '</span></button>';
    }).join("");
  }

  function renderStage(key) {
    var st = DATA.stages.filter(function (x) { return x.key === key; })[0];
    if (!st || !stageHost) return;
    currentStage = key;
    $$(".step").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-key") === key ? "true" : "false");
    });
    stageHost.innerHTML =
      '<div class="stage-left">' +
        '<div class="stage-letter">' + esc(st.key) + '</div>' +
        '<div class="stage-en">' + esc(st.en) + '</div>' +
        '<span class="badge ' + (st.state === "verified" ? "verified" : "cluster") + '">' + esc(T(st.stateLabel)) + '</span>' +
      '</div>' +
      '<div class="stage-main">' +
        '<h4>' + esc(T(st.title)) + '</h4>' +
        '<div class="stage-grid">' +
          '<div class="stage-field"><dt>TOOL</dt><dd>' + esc(T(st.tool)) + '</dd></div>' +
          '<div class="stage-field"><dt>OUTPUT</dt><dd>' + esc(T(st.output)) + '</dd></div>' +
          '<div class="stage-field"><dt>GATE</dt><dd>' + esc(T(st.gate)) + '</dd></div>' +
        '</div>' +
        '<p class="stage-note">' + esc(T(st.note)) + '</p>' +
      '</div>';
    localize(stageHost);
  }

  // --------------------------------------------------------------------- bind
  if (boardHost) {
    boardHost.addEventListener("click", function (ev) {
      var btn = ev.target.closest ? ev.target.closest(".pep-card") : null;
      if (btn) selectSystem(btn.getAttribute("data-id"));
    });
    boardHost.addEventListener("keydown", function (ev) {
      var btn = ev.target.closest ? ev.target.closest(".pep-card") : null;
      if (!btn) return;
      var btns = $$(".pep-card", boardHost);
      var idx = btns.indexOf(btn);
      if (ev.key === "ArrowRight" || ev.key === "ArrowDown") { ev.preventDefault(); selectSystem(btns[(idx + 1) % btns.length].getAttribute("data-id"), { focus: true }); }
      if (ev.key === "ArrowLeft" || ev.key === "ArrowUp") { ev.preventDefault(); selectSystem(btns[(idx - 1 + btns.length) % btns.length].getAttribute("data-id"), { focus: true }); }
    });
  }

  if (stepperHost) {
    stepperHost.addEventListener("click", function (ev) {
      var btn = ev.target.closest ? ev.target.closest(".step") : null;
      if (btn) renderStage(btn.getAttribute("data-key"));
    });
    stepperHost.addEventListener("keydown", function (ev) {
      var btn = ev.target.closest ? ev.target.closest(".step") : null;
      if (!btn) return;
      var btns = $$(".step", stepperHost);
      var idx = btns.indexOf(btn);
      if (ev.key === "ArrowRight" || ev.key === "ArrowDown") { ev.preventDefault(); renderStage(btns[(idx + 1) % btns.length].getAttribute("data-key")); btns[(idx + 1) % btns.length].focus(); }
      if (ev.key === "ArrowLeft" || ev.key === "ArrowUp") { ev.preventDefault(); renderStage(btns[(idx - 1 + btns.length) % btns.length].getAttribute("data-key")); btns[(idx - 1 + btns.length) % btns.length].focus(); }
    });
  }

  // ------------------------------------------------------------------- header
  var header = $(".site-header");
  var onScroll = function () { if (header) header.classList.toggle("scrolled", window.scrollY > 12); };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // robust back-to-top: the sticky header cannot serve as the #top target
  $$('a[href="#top"]').forEach(function (a) {
    a.addEventListener("click", function (ev) {
      ev.preventDefault();
      // behavior:"instant" is deliberate: native smooth scrolling from a click handler was
      // cancelled in some Chromium builds (the button appeared to do nothing).
      window.scrollTo({ top: 0, behavior: "instant" });
      if (history.replaceState) {
        try { history.replaceState(null, "", location.pathname + location.search); } catch (e) { /* ignore */ }
      }
    });
  });

  // mobile menu
  var navToggle = $(".nav-toggle");
  var nav = $("#site-nav");
  function closeNav() {
    if (!nav || !navToggle) return;
    nav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", pick("打开导航", "Open navigation"));
  }
  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
      navToggle.setAttribute("aria-label", open ? pick("关闭导航", "Close navigation") : pick("打开导航", "Open navigation"));
    });
    $$("a", nav).forEach(function (a) { a.addEventListener("click", closeNav); });
    document.addEventListener("keydown", function (ev) { if (ev.key === "Escape") closeNav(); });
    document.addEventListener("click", function (ev) {
      if (!nav.classList.contains("open")) return;
      if (nav.contains(ev.target) || navToggle.contains(ev.target)) return;
      closeNav();
    });
  }

  // active nav link (simple, section-observer)
  var navLinks = $$('.site-nav a[href^="#"]').filter(function (a) { return a.getAttribute("href").length > 1; });
  if ("IntersectionObserver" in window && navLinks.length) {
    var map = {};
    navLinks.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (a) { a.classList.remove("is-active"); });
        var a = map[entry.target.id];
        if (a) a.classList.add("is-active");
      });
    }, { rootMargin: "-35% 0px -55% 0px", threshold: 0 });
    ["promptbox", "research", "papers", "about"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) spy.observe(el);
    });
  }

  // reveal
  var revealEls = $$(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          obs.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  // footer github link (only if configured)
  var cfg = window.SITE_CONFIG || {};
  var gh = $("#footer-github");
  function renderGithubLink() {
    if (!gh) return;
    if (cfg.github) {
      gh.href = cfg.github;
      gh.hidden = false;
      if (cfg.githubLabel) gh.innerHTML = esc(pick("GitHub 源码", "GitHub source")) + ' <span aria-hidden="true">↗</span>';
    } else {
      gh.hidden = true;
    }
  }
  renderGithubLink();

  // re-render the dynamic sections when the language switches
  if (window.PBI18N && window.PBI18N.onChange) {
    window.PBI18N.onChange(function () {
      renderBoard();
      renderStepper();
      selectSystem(currentSystem);
      renderStage(currentStage);
      renderGithubLink();
    });
  }

  // -------------------------------------------------------------------- start
  renderBoard();
  renderStepper();
  selectSystem(currentSystem);
  renderStage(currentStage);
})();
