/* Side-chain reference data + small skeletal-structure SVGs.
   Used by the peptide board (extremes W/G + 2x3 matrix) and the atlas detail band. */
(function () {
  "use strict";

  // Shared colours live in CSS (.sc-svg .b / .lbl / .ca / .o / .n). Markup stays inline so it
  // also works in the single-file offline export.
  var W = {
    "W": {
      one: "W", name3: "Trp", nameCn: "色氨酸",
      volume: "最大", heavy: 10, polarity: "疏水", family: "吲哚环 · 双环芳香",
      formula: "–CH₂–C₈H₆N（吲哚环）",
      desc: "侧链是 –CH₂–吲哚环：双环芳香、9 个碳 + 1 个氮，是 8 条肽里体积最大的侧链。疏水，常用作“最大体积”极限。",
      svg: '<svg class="sc-svg" viewBox="0 0 190 92" role="img" aria-label="色氨酸侧链：吲哚环">' +
        '<line x1="26" y1="38" x2="40" y2="26" class="b"/><line x1="40" y1="26" x2="64" y2="36" class="b"/>' +
        '<polygon points="92,40 64,36 50,54 64,78 92,72" class="ring"/>' +
        '<circle cx="72" cy="56" r="13" class="b2"/>' +
        '<polygon points="92,40 120,24 148,40 148,72 120,88 92,72" class="ring"/>' +
        '<circle cx="120" cy="56" r="16" class="b2"/>' +
        '<text x="6" y="46" class="lbl ca">CA</text>' +
        '<text x="57" y="90" class="lbl n">N</text><text x="66" y="90" class="lbl sub">H</text>' +
        '</svg>'
    },
    "G": {
      one: "G", name3: "Gly", nameCn: "甘氨酸",
      volume: "最小", heavy: 0, polarity: "无侧链 · 柔性", family: "仅一个氢",
      formula: "–H（无侧链）",
      desc: "侧链只有一个氢（–H）：没有侧链、体积最小、构象最柔。作为“最小体积”极限，与 W 形成两端对照。",
      svg: '<svg class="sc-svg" viewBox="0 0 190 92" role="img" aria-label="甘氨酸侧链：仅一个氢">' +
        '<line x1="28" y1="52" x2="64" y2="52" class="b"/>' +
        '<text x="8" y="58" class="lbl ca">CA</text>' +
        '<text x="74" y="59" class="lbl">H</text>' +
        '<text x="100" y="58" class="lbl sub">无侧链</text>' +
        '</svg>'
    },
    "Q": {
      one: "Q", name3: "Gln", nameCn: "谷氨酰胺",
      volume: "大", heavy: 5, polarity: "亲水", family: "酰胺侧链 · 极性不带电",
      formula: "–CH₂–CH₂–CONH₂",
      desc: "酰胺侧链 –CH₂–CH₂–CONH₂：极性但不带电，亲水；侧链 5 个重原子，属于大体积亲水一端。",
      svg: '<svg class="sc-svg" viewBox="0 0 190 92" role="img" aria-label="谷氨酰胺侧链：酰胺基">' +
        '<line x1="30" y1="52" x2="46" y2="36" class="b"/><line x1="46" y1="36" x2="66" y2="52" class="b"/>' +
        '<line x1="66" y1="52" x2="86" y2="36" class="b"/>' +
        '<line x1="86" y1="36" x2="98" y2="16" class="b"/><line x1="91" y1="39" x2="103" y2="19" class="b"/>' +
        '<line x1="86" y1="36" x2="106" y2="52" class="b"/>' +
        '<text x="8" y="58" class="lbl ca">CA</text>' +
        '<text x="102" y="15" class="lbl o">O</text>' +
        '<text x="109" y="58" class="lbl n">NH₂</text>' +
        '</svg>'
    },
    "F": {
      one: "F", name3: "Phe", nameCn: "苯丙氨酸",
      volume: "大", heavy: 7, polarity: "疏水", family: "苄基 · 苯环",
      formula: "–CH₂–C₆H₅",
      desc: "苄基侧链 –CH₂–苯环：芳香、非极性、疏水；7 个重原子，大体积疏水一端。",
      svg: '<svg class="sc-svg" viewBox="0 0 190 92" role="img" aria-label="苯丙氨酸侧链：苄基苯环">' +
        '<line x1="28" y1="54" x2="44" y2="38" class="b"/><line x1="44" y1="38" x2="60" y2="50" class="b"/>' +
        '<polygon points="60,50 74,26 102,26 116,50 102,74 74,74" class="ring"/>' +
        '<circle cx="88" cy="50" r="15" class="b2"/>' +
        '<text x="8" y="60" class="lbl ca">CA</text>' +
        '</svg>'
    },
    "Y": {
      one: "Y", name3: "Tyr", nameCn: "酪氨酸",
      volume: "大", heavy: 8, polarity: "两亲", family: "酚羟基苄基",
      formula: "–CH₂–C₆H₄–OH",
      desc: "酚羟基苄基 –CH₂–C₆H₄–OH：苯环疏水 + 酚羟基极性/可氢键，是芳香族里的两亲侧链；8 个重原子，大体积两亲。",
      svg: '<svg class="sc-svg" viewBox="0 0 190 92" role="img" aria-label="酪氨酸侧链：酚羟基苯环">' +
        '<line x1="28" y1="54" x2="44" y2="38" class="b"/><line x1="44" y1="38" x2="60" y2="50" class="b"/>' +
        '<polygon points="60,50 74,26 102,26 116,50 102,74 74,74" class="ring"/>' +
        '<circle cx="88" cy="50" r="15" class="b2"/>' +
        '<line x1="116" y1="50" x2="138" y2="50" class="b"/>' +
        '<text x="8" y="60" class="lbl ca">CA</text>' +
        '<text x="141" y="56" class="lbl o">OH</text>' +
        '</svg>'
    },
    "S": {
      one: "S", name3: "Ser", nameCn: "丝氨酸",
      volume: "小", heavy: 2, polarity: "亲水", family: "羟甲基",
      formula: "–CH₂–OH",
      desc: "羟甲基侧链 –CH₂–OH：小巧、极性不带电、亲水，可参与氢键；2 个重原子，小体积亲水。",
      svg: '<svg class="sc-svg" viewBox="0 0 190 92" role="img" aria-label="丝氨酸侧链：羟甲基">' +
        '<line x1="30" y1="54" x2="46" y2="36" class="b"/><line x1="46" y1="36" x2="70" y2="52" class="b"/>' +
        '<text x="8" y="60" class="lbl ca">CA</text>' +
        '<text x="76" y="58" class="lbl o">OH</text>' +
        '</svg>'
    },
    "A": {
      one: "A", name3: "Ala", nameCn: "丙氨酸",
      volume: "小", heavy: 1, polarity: "疏水", family: "甲基",
      formula: "–CH₃",
      desc: "甲基侧链 –CH₃：只有一个重原子，小而疏水；小体积疏水一端的参照。",
      svg: '<svg class="sc-svg" viewBox="0 0 190 92" role="img" aria-label="丙氨酸侧链：甲基">' +
        '<line x1="30" y1="52" x2="68" y2="52" class="b"/>' +
        '<text x="8" y="58" class="lbl ca">CA</text>' +
        '<text x="76" y="58" class="lbl">CH₃</text>' +
        '</svg>'
    },
    "T": {
      one: "T", name3: "Thr", nameCn: "苏氨酸",
      volume: "小", heavy: 3, polarity: "两亲", family: "羟乙基 + 甲基",
      formula: "–CH(OH)–CH₃",
      desc: "–CH(OH)–CH₃：一个羟基（亲水）+ 一个甲基（疏水）挂在同一碳上；3 个重原子，小体积两亲。",
      svg: '<svg class="sc-svg" viewBox="0 0 190 92" role="img" aria-label="苏氨酸侧链：羟基与甲基">' +
        '<line x1="28" y1="56" x2="44" y2="40" class="b"/>' +
        '<line x1="44" y1="40" x2="58" y2="18" class="b"/>' +
        '<line x1="44" y1="40" x2="72" y2="52" class="b"/>' +
        '<text x="8" y="62" class="lbl ca">CA</text>' +
        '<text x="50" y="14" class="lbl o">OH</text>' +
        '<text x="80" y="58" class="lbl">CH₃</text>' +
        '</svg>'
    }
  };

  window.SIDECHAIN = W;

  // Board grouping: W (largest) and G (smallest) as extremes; the remaining six form a
  // 2 rows (large / small volume) x 3 columns (hydrophilic / hydrophobic / amphiphilic) matrix.
  window.PEPTIDE_BOARD = {
    extremes: [
      { id: "d4w16", tag: "最大体积", sub: "Trp · 吲哚环 · 疏水" },
      { id: "d4g16", tag: "最小体积", sub: "Gly · 无侧链 · 柔性" }
    ],
    cols: ["亲水", "疏水", "两亲"],
    rows: [
      { label: "大体积", ids: ["d4q16", "d4f16", "d4y16"] },
      { label: "小体积", ids: ["d4s16", "d4a16", "d4t16"] }
    ]
  };
})();
