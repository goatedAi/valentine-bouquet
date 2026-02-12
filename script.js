(function () {
  var svg = document.getElementById("bouquetSvg");
  var titleLine = document.getElementById("titleLine");
  var revealLine = document.getElementById("revealLine");
  var eyebrow = document.querySelector(".eyebrow");
  var letterLaunch = document.getElementById("letterLaunch");
  var letterModal = document.getElementById("letterModal");
  var letterMessage = document.getElementById("letterMessage");
  var letterCloseBtn = document.getElementById("letterCloseBtn");
  var messageDock = document.getElementById("messageDock");

  var palettes = {
    classic: {
      label: "Classic Red",
      css: {
        bg1: "#ffe8f0",
        bg2: "#ffedf4",
        bg3: "#fff2f7",
        badgeBg: "#fff",
        badgeBorder: "#f2cfdb",
        badgeText: "#8d2a4d",
        stageGlowA: "rgba(255, 164, 191, 0.3)",
        stageGlowB: "rgba(255, 232, 240, 0.9)",
        stageTop: "#fffdfd",
        stageBottom: "#fff4f8"
      },
      svg: {
        roseStart: "#ffd2e0",
        roseMid: "#df3f71",
        roseEnd: "#8e1f43",
        roseHighlight: "#ffe8f1",
        tulipStart: "#ff9bbb",
        tulipEnd: "#de3e70",
        tulipHighlight: "#ffd8e7",
        wrapStart: "#fff8fc",
        wrapEnd: "#ffdce9",
        wrapLine: "#f1d5df",
        ribbonMain: "#f26292",
        ribbonSide: "#ff86ad",
        ribbonKnot: "#c73264",
        paperDot1: "#f4deea",
        paperDot2: "#f1d9e4",
        paperDot3: "#f7e6ef",
        lightA: "rgba(255,255,255,0.78)",
        lightB: "rgba(255,255,255,0)",
        shadowColor: "#8d2a4d"
      }
    },
    blush: {
      label: "Blush Pink",
      css: {
        bg1: "#ffeef5",
        bg2: "#fff3f8",
        bg3: "#fff8fb",
        badgeBg: "#fffdfd",
        badgeBorder: "#f4dce8",
        badgeText: "#a24c70",
        stageGlowA: "rgba(255, 194, 213, 0.35)",
        stageGlowB: "rgba(255, 244, 248, 0.95)",
        stageTop: "#fffefe",
        stageBottom: "#fff7fb"
      },
      svg: {
        roseStart: "#ffe2ec",
        roseMid: "#ec6e9a",
        roseEnd: "#a83d68",
        roseHighlight: "#fff2f7",
        tulipStart: "#ffc0d7",
        tulipEnd: "#e66b94",
        tulipHighlight: "#ffeaf2",
        wrapStart: "#fffafd",
        wrapEnd: "#ffe9f3",
        wrapLine: "#f2dce6",
        ribbonMain: "#ec7aa3",
        ribbonSide: "#ffacc8",
        ribbonKnot: "#c85a81",
        paperDot1: "#f8e7ef",
        paperDot2: "#f4dde8",
        paperDot3: "#f9edf3",
        lightA: "rgba(255,255,255,0.84)",
        lightB: "rgba(255,255,255,0)",
        shadowColor: "#9a4c68"
      }
    },
    pastel: {
      label: "Pastel Garden",
      css: {
        bg1: "#f8efff",
        bg2: "#fff6f2",
        bg3: "#f7fff9",
        badgeBg: "#ffffff",
        badgeBorder: "#dfe9ee",
        badgeText: "#5f6f8b",
        stageGlowA: "rgba(201, 207, 255, 0.28)",
        stageGlowB: "rgba(255, 244, 220, 0.62)",
        stageTop: "#ffffff",
        stageBottom: "#f5fff9"
      },
      svg: {
        roseStart: "#ffe1f3",
        roseMid: "#c987d9",
        roseEnd: "#7f5cae",
        roseHighlight: "#f6ecff",
        tulipStart: "#ffd8ae",
        tulipEnd: "#f39f84",
        tulipHighlight: "#fff0dd",
        wrapStart: "#fbfffe",
        wrapEnd: "#e8f5ef",
        wrapLine: "#d8e9e0",
        ribbonMain: "#93a8d6",
        ribbonSide: "#bac8ea",
        ribbonKnot: "#6c7faa",
        paperDot1: "#e6efe9",
        paperDot2: "#ddebe2",
        paperDot3: "#eef6f1",
        lightA: "rgba(255,255,255,0.8)",
        lightB: "rgba(255,255,255,0)",
        shadowColor: "#6a7395"
      }
    }
  };

  function el(name, attrs) {
    var node = document.createElementNS("http://www.w3.org/2000/svg", name);
    for (var k in attrs) node.setAttribute(k, attrs[k]);
    return node;
  }

  function hashString(input) {
    var h = 2166136261;
    for (var i = 0; i < input.length; i++) {
      h ^= input.charCodeAt(i);
      h += (h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24);
    }
    return h >>> 0;
  }

  function mulberry32(seed) {
    return function () {
      var t = seed += 0x6D2B79F5;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function getConfig() {
    var params = new URLSearchParams(window.location.search);
    var paletteKey = (params.get("palette") || "classic").toLowerCase();
    if (!palettes[paletteKey]) paletteKey = "classic";

    return {
      to: (params.get("to") || "Chloe").trim(),
      msg: (params.get("msg") || "A bouquet made just for you.").trim(),
      letter: (params.get("letter") || "Happy Valentine's Bubu, sorry I could not get you real flowers but I hope you like this. Looking forward to many more valentines with you. I love you alot <3").trim(),
      paletteKey: paletteKey
    };
  }

  function applyPalette(paletteKey) {
    var palette = palettes[paletteKey] || palettes.classic;
    var root = document.documentElement;
    var css = palette.css;

    root.style.setProperty("--bg-layer-1", css.bg1);
    root.style.setProperty("--bg-layer-2", css.bg2);
    root.style.setProperty("--bg-layer-3", css.bg3);
    root.style.setProperty("--badge-bg", css.badgeBg);
    root.style.setProperty("--badge-border", css.badgeBorder);
    root.style.setProperty("--badge-text", css.badgeText);
    root.style.setProperty("--stage-glow-a", css.stageGlowA);
    root.style.setProperty("--stage-glow-b", css.stageGlowB);
    root.style.setProperty("--stage-base-top", css.stageTop);
    root.style.setProperty("--stage-base-bottom", css.stageBottom);

    if (eyebrow) {
      eyebrow.textContent = "Happy Valentine's Day";
    }

    return palette;
  }

  function addDefs(palette) {
    var defs = el("defs", {});
    var p = palette.svg;

    var gradRose = el("radialGradient", { id: "gRose", cx: "35%", cy: "35%" });
    gradRose.appendChild(el("stop", { offset: "0%", "stop-color": p.roseStart }));
    gradRose.appendChild(el("stop", { offset: "62%", "stop-color": p.roseMid }));
    gradRose.appendChild(el("stop", { offset: "100%", "stop-color": p.roseEnd }));

    var gradTulip = el("linearGradient", { id: "gTulip", x1: "0%", y1: "0%", x2: "0%", y2: "100%" });
    gradTulip.appendChild(el("stop", { offset: "0%", "stop-color": p.tulipStart }));
    gradTulip.appendChild(el("stop", { offset: "100%", "stop-color": p.tulipEnd }));

    var gradStem = el("linearGradient", { id: "gStem", x1: "0%", y1: "0%", x2: "0%", y2: "100%" });
    gradStem.appendChild(el("stop", { offset: "0%", "stop-color": "#6fb07a" }));
    gradStem.appendChild(el("stop", { offset: "100%", "stop-color": "#2f7448" }));

    var gradWrap = el("linearGradient", { id: "gWrap", x1: "0%", y1: "0%", x2: "100%", y2: "100%" });
    gradWrap.appendChild(el("stop", { offset: "0%", "stop-color": p.wrapStart }));
    gradWrap.appendChild(el("stop", { offset: "100%", "stop-color": p.wrapEnd }));

    var gradLight = el("radialGradient", { id: "gLight", cx: "0%", cy: "0%", r: "100%" });
    gradLight.appendChild(el("stop", { offset: "0%", "stop-color": p.lightA }));
    gradLight.appendChild(el("stop", { offset: "100%", "stop-color": p.lightB }));

    var shadowBloom = el("filter", { id: "shadowBloom", x: "-30%", y: "-30%", width: "160%", height: "160%" });
    shadowBloom.appendChild(el("feDropShadow", { dx: "0", dy: "2", stdDeviation: "2", "flood-opacity": "0.25", "flood-color": p.shadowColor }));

    var paperTex = el("pattern", { id: "paperTex", patternUnits: "userSpaceOnUse", width: "16", height: "16" });
    paperTex.appendChild(el("rect", { x: "0", y: "0", width: "16", height: "16", fill: "transparent" }));
    paperTex.appendChild(el("circle", { cx: "3", cy: "4", r: "0.7", fill: p.paperDot1 }));
    paperTex.appendChild(el("circle", { cx: "11", cy: "6", r: "0.8", fill: p.paperDot2 }));
    paperTex.appendChild(el("circle", { cx: "7", cy: "12", r: "0.6", fill: p.paperDot3 }));

    defs.appendChild(gradRose);
    defs.appendChild(gradTulip);
    defs.appendChild(gradStem);
    defs.appendChild(gradWrap);
    defs.appendChild(gradLight);
    defs.appendChild(shadowBloom);
    defs.appendChild(paperTex);
    svg.appendChild(defs);
  }

  function addSwayFlower(parent, x, y, s, rot, speedClass, drawFn) {
    var outer = el("g", { transform: "translate(" + x + " " + y + ") rotate(" + rot + ") scale(" + s + ")" });
    var inner = el("g", { class: "sway " + speedClass });
    drawFn(inner);
    outer.appendChild(inner);
    parent.appendChild(outer);
  }

  function rose(parent, x, y, s, rot, speedClass, variant, palette) {
    addSwayFlower(parent, x, y, s, rot, speedClass, function (g) {
      var i;
      if (variant === 0) {
        for (i = 0; i < 8; i++) {
          g.appendChild(el("ellipse", {
            cx: Math.cos(i * Math.PI / 4) * 13,
            cy: Math.sin(i * Math.PI / 4) * 13,
            rx: 11,
            ry: 15,
            fill: "url(#gRose)",
            opacity: "0.94"
          }));
        }
      } else if (variant === 1) {
        for (i = 0; i < 6; i++) {
          g.appendChild(el("ellipse", {
            cx: Math.cos(i * Math.PI / 3) * 10,
            cy: Math.sin(i * Math.PI / 3) * 10,
            rx: 9,
            ry: 13,
            fill: "url(#gRose)",
            opacity: "0.92"
          }));
        }
      } else {
        for (i = 0; i < 10; i++) {
          g.appendChild(el("ellipse", {
            cx: Math.cos(i * Math.PI / 5) * (i % 2 ? 12 : 8),
            cy: Math.sin(i * Math.PI / 5) * (i % 2 ? 12 : 8),
            rx: 8,
            ry: 12,
            fill: "url(#gRose)",
            opacity: "0.93"
          }));
        }
      }
      g.appendChild(el("circle", { cx: "0", cy: "0", r: variant === 1 ? "10" : "12", fill: palette.svg.roseMid, opacity: "0.95" }));
      g.appendChild(el("ellipse", { cx: "-4", cy: "-6", rx: "5", ry: "3", fill: palette.svg.roseHighlight, opacity: "0.45" }));
      g.setAttribute("filter", "url(#shadowBloom)");
    });
  }

  function tulip(parent, x, y, s, rot, speedClass, variant, palette) {
    addSwayFlower(parent, x, y, s, rot, speedClass, function (g) {
      if (variant === 0) {
        g.appendChild(el("path", {
          d: "M0 -24 C10 -16 14 -2 8 10 C4 16 -4 16 -8 10 C-14 -2 -10 -16 0 -24 Z",
          fill: "url(#gTulip)"
        }));
        g.appendChild(el("path", {
          d: "M-11 -8 C-5 -19 -1 -21 0 -26 C1 -21 5 -19 11 -8 C8 -2 4 5 0 6 C-4 5 -8 -2 -11 -8 Z",
          fill: palette.svg.tulipHighlight,
          opacity: "0.7"
        }));
      } else {
        g.appendChild(el("path", {
          d: "M-9 -20 C4 -28 15 -11 10 6 C7 15 -5 17 -11 8 C-15 0 -13 -12 -9 -20 Z",
          fill: "url(#gTulip)"
        }));
        g.appendChild(el("ellipse", {
          cx: "-2",
          cy: "-7",
          rx: "5",
          ry: "10",
          fill: palette.svg.tulipHighlight,
          opacity: "0.55",
          transform: "rotate(-18 -2 -7)"
        }));
      }
      g.setAttribute("filter", "url(#shadowBloom)");
    });
  }

  function baby(parent, x, y, s, speedClass, variant) {
    addSwayFlower(parent, x, y, s, 0, speedClass, function (g) {
      var pts = variant === 0
        ? [[0, 0], [10, -6], [-8, -8], [9, 9], [-9, 8]]
        : [[0, 0], [8, -8], [-8, -8], [10, 5], [-10, 5], [3, 10], [-3, 10]];
      for (var i = 0; i < pts.length; i++) {
        g.appendChild(el("circle", {
          cx: pts[i][0],
          cy: pts[i][1],
          r: variant === 0 ? "4" : "3.5",
          fill: "#fff",
          stroke: "#e8f2e9",
          "stroke-width": "2"
        }));
      }
    });
  }

  function eucalyptus(parent, x, y, s, rot, speedClass) {
    addSwayFlower(parent, x, y, s, rot, speedClass, function (g) {
      for (var i = 0; i < 5; i++) {
        g.appendChild(el("ellipse", {
          cx: (i - 2) * 8,
          cy: -i * 4,
          rx: "7",
          ry: "10",
          fill: "#8db79a",
          opacity: "0.85"
        }));
      }
      g.appendChild(el("ellipse", { cx: "-6", cy: "-9", rx: "4", ry: "2", fill: "#d8efdf", opacity: "0.4" }));
    });
  }

  function drawStem(group, x, y, baseX, baseY, depth) {
    var c1x = baseX + (x - baseX) * 0.45;
    var c1y = baseY - (depth === "back" ? 128 : 120);
    group.appendChild(el("path", {
      d: "M" + baseX + " " + baseY + " Q" + c1x + " " + c1y + " " + x + " " + y,
      stroke: "url(#gStem)",
      "stroke-width": depth === "back" ? "2.6" : "3.2",
      fill: "none",
      "stroke-linecap": "round",
      opacity: depth === "back" ? "0.68" : "0.9"
    }));
  }

  function drawWrap(rootGroup, baseX, minX, maxX, maxY, palette) {
    var spread = maxX - minX;
    var topY = Math.min(354, maxY + 16);
    var midY = topY + 68;
    var bottomY = 560;

    var halfMid = Math.max(146, spread * 0.43);
    var halfOuter = halfMid + 30;
    var bottomInset = 76;

    var p = palette.svg;
    var wrapper = el("g", { class: "wrapper-group bouquet-enter" });

    wrapper.appendChild(el("polygon", {
      points:
        baseX + "," + (topY - 20) + " " +
        (baseX + halfMid - 20) + "," + (midY - 14) + " " +
        (baseX + halfMid - bottomInset) + "," + bottomY + " " +
        (baseX - halfMid + bottomInset) + "," + bottomY + " " +
        (baseX - halfMid + 20) + "," + (midY - 14),
      fill: p.wrapStart,
      opacity: "0.62"
    }));

    wrapper.appendChild(el("polygon", {
      points:
        baseX + "," + topY + " " +
        (baseX + halfOuter) + "," + (midY + 8) + " " +
        (baseX + halfMid - bottomInset) + "," + bottomY + " " +
        (baseX - halfMid + bottomInset) + "," + bottomY + " " +
        (baseX - halfOuter) + "," + (midY + 8),
      fill: "url(#gWrap)",
      stroke: "#efc8d8",
      "stroke-width": "2"
    }));

    wrapper.appendChild(el("polygon", {
      points:
        baseX + "," + topY + " " +
        (baseX + halfOuter) + "," + (midY + 8) + " " +
        (baseX + halfMid - bottomInset) + "," + bottomY + " " +
        (baseX - halfMid + bottomInset) + "," + bottomY + " " +
        (baseX - halfOuter) + "," + (midY + 8),
      fill: "url(#paperTex)",
      opacity: "0.3"
    }));

    wrapper.appendChild(el("path", {
      d: "M" + baseX + " " + topY + " L" + (baseX - 34) + " " + (bottomY - 6),
      stroke: p.wrapLine,
      "stroke-width": "2",
      opacity: "0.72"
    }));

    wrapper.appendChild(el("path", {
      d: "M" + baseX + " " + topY + " L" + (baseX + 34) + " " + (bottomY - 6),
      stroke: p.wrapLine,
      "stroke-width": "2",
      opacity: "0.72"
    }));

    wrapper.appendChild(el("path", {
      d: "M" + (baseX - halfOuter + 20) + " " + (midY + 11) + " Q" + baseX + " " + (topY - 22) + " " + (baseX + halfOuter - 20) + " " + (midY + 11),
      fill: "none",
      stroke: "rgba(255,255,255,0.6)",
      "stroke-width": "4",
      opacity: "0.65"
    }));

    var bowY = topY + 94;
    wrapper.appendChild(el("ellipse", { cx: String(baseX), cy: String(bowY), rx: "52", ry: "16", fill: p.ribbonMain, opacity: "0.9" }));
    wrapper.appendChild(el("ellipse", { cx: String(baseX - 30), cy: String(bowY), rx: "32", ry: "13", fill: p.ribbonSide, opacity: "0.9" }));
    wrapper.appendChild(el("ellipse", { cx: String(baseX + 30), cy: String(bowY), rx: "32", ry: "13", fill: p.ribbonSide, opacity: "0.9" }));
    wrapper.appendChild(el("rect", { x: String(baseX - 13), y: String(bowY - 12), width: "26", height: "24", rx: "8", fill: p.ribbonKnot }));

    var foldLeft = el("polygon", {
      class: "fold-left",
      points: baseX + "," + (topY + 3) + " " + (baseX - halfOuter - 16) + "," + (midY + 32) + " " + (baseX - 26) + "," + (midY + 22),
      fill: "#ffe7f0",
      opacity: "0.95"
    });
    var foldRight = el("polygon", {
      class: "fold-right",
      points: baseX + "," + (topY + 3) + " " + (baseX + halfOuter + 16) + "," + (midY + 32) + " " + (baseX + 26) + "," + (midY + 22),
      fill: "#ffe7f0",
      opacity: "0.95"
    });

    wrapper.appendChild(foldLeft);
    wrapper.appendChild(foldRight);
    rootGroup.appendChild(wrapper);
  }

  function addDirectionalLighting(palette) {
    svg.appendChild(el("ellipse", {
      cx: "170",
      cy: "96",
      rx: "300",
      ry: "165",
      fill: "url(#gLight)",
      opacity: "0.62"
    }));
  }

  function getLayout() {
    var small = window.matchMedia("(max-width: 680px)").matches;
    var short = window.matchMedia("(max-height: 760px)").matches;
    return {
      xScale: small ? 0.86 : 1,
      yScale: short ? 0.93 : (small ? 0.96 : 1),
      yShift: small ? 20 : (short ? 10 : 0)
    };
  }

  function mapFlower(raw, layout, centerX) {
    return {
      t: raw.t,
      x: centerX + (raw.x - centerX) * layout.xScale,
      y: raw.y * layout.yScale + layout.yShift,
      s: raw.s * (layout.xScale < 1 ? 0.96 : 1),
      r: raw.r || 0
    };
  }

  function revealText(cfg) {
    titleLine.textContent = "To " + cfg.to;
    setTimeout(function () {
      revealLine.textContent = cfg.msg;
      revealLine.classList.add("show");
    }, 900);
  }

  function setupLetterFlow(cfg) {
    var letterBody = cfg.letter || cfg.msg || "You mean everything to me.";
    letterMessage.textContent = letterBody;

    function openLetter() {
      letterModal.classList.add("open");
      letterLaunch.classList.remove("show");
      letterLaunch.classList.add("dismissed");
      messageDock.classList.remove("show");
    }

    function closeToDock() {
      letterModal.classList.remove("open");
      letterLaunch.classList.remove("show");
      letterLaunch.classList.add("dismissed");
      messageDock.classList.add("show");
    }

    setTimeout(function () {
      letterLaunch.classList.remove("dismissed");
      letterLaunch.classList.add("show");
      letterLaunch.classList.add("fly-in");
    }, 3000);

    letterLaunch.addEventListener("click", openLetter);
    letterCloseBtn.addEventListener("click", closeToDock);
    messageDock.addEventListener("click", openLetter);
  }

  function render(cfg, palette) {
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    addDefs(palette);

    var baseX = 380;
    var baseY = 520;
    var layout = getLayout();
    var rng = mulberry32(hashString(cfg.to + "|" + cfg.msg + "|" + cfg.paletteKey));

    var template = [
      { t: "rose", x: 246, y: 258, s: 1.04, r: -10 },
      { t: "rose", x: 296, y: 218, s: 1.1, r: -7 },
      { t: "rose", x: 344, y: 198, s: 1.13, r: -3 },
      { t: "rose", x: 390, y: 188, s: 1.22, r: 0 },
      { t: "rose", x: 436, y: 198, s: 1.13, r: 4 },
      { t: "rose", x: 483, y: 220, s: 1.08, r: 8 },
      { t: "rose", x: 528, y: 257, s: 1.0, r: 10 },
      { t: "rose", x: 318, y: 246, s: 1.0, r: -8 },
      { t: "rose", x: 460, y: 247, s: 1.0, r: 7 },
      { t: "rose", x: 270, y: 236, s: 1.0, r: -9 },
      { t: "rose", x: 372, y: 214, s: 1.04, r: -1 },
      { t: "rose", x: 506, y: 236, s: 0.98, r: 9 },
      { t: "tulip", x: 218, y: 304, s: 1.0, r: -14 },
      { t: "tulip", x: 262, y: 318, s: 0.96, r: -12 },
      { t: "tulip", x: 301, y: 298, s: 1.0, r: -7 },
      { t: "tulip", x: 338, y: 286, s: 1.04, r: -3 },
      { t: "tulip", x: 376, y: 282, s: 1.05, r: 0 },
      { t: "tulip", x: 414, y: 286, s: 1.03, r: 3 },
      { t: "tulip", x: 452, y: 298, s: 1.01, r: 8 },
      { t: "tulip", x: 490, y: 312, s: 0.97, r: 12 },
      { t: "tulip", x: 530, y: 304, s: 0.95, r: 14 },
      { t: "tulip", x: 242, y: 286, s: 0.97, r: -11 },
      { t: "tulip", x: 356, y: 270, s: 1.0, r: -1 },
      { t: "tulip", x: 398, y: 269, s: 1.0, r: 2 },
      { t: "tulip", x: 512, y: 286, s: 0.95, r: 12 },
      { t: "baby", x: 278, y: 246, s: 1.0 },
      { t: "baby", x: 322, y: 232, s: 1.0 },
      { t: "baby", x: 360, y: 240, s: 1.0 },
      { t: "baby", x: 405, y: 236, s: 1.0 },
      { t: "baby", x: 446, y: 242, s: 1.0 },
      { t: "baby", x: 482, y: 256, s: 0.96 },
      { t: "baby", x: 306, y: 286, s: 0.92 },
      { t: "baby", x: 432, y: 286, s: 0.92 },
      { t: "baby", x: 338, y: 223, s: 0.92 },
      { t: "baby", x: 386, y: 228, s: 0.92 },
      { t: "baby", x: 422, y: 226, s: 0.9 },
      { t: "baby", x: 466, y: 276, s: 0.9 },
      { t: "green", x: 230, y: 232, s: 1.1, r: -22 },
      { t: "green", x: 270, y: 214, s: 1.06, r: -18 },
      { t: "green", x: 520, y: 224, s: 1.1, r: 20 },
      { t: "green", x: 552, y: 244, s: 1.04, r: 24 },
      { t: "green", x: 348, y: 222, s: 0.95, r: -5 },
      { t: "green", x: 430, y: 223, s: 0.95, r: 8 },
      { t: "green", x: 286, y: 274, s: 0.9, r: -12 },
      { t: "green", x: 472, y: 274, s: 0.9, r: 12 },
      { t: "green", x: 314, y: 210, s: 0.9, r: -10 },
      { t: "green", x: 450, y: 212, s: 0.9, r: 10 }
    ];

    var flowers = [];
    for (var i = 0; i < template.length; i++) {
      flowers.push(mapFlower(template[i], layout, baseX));
    }

    var minX = Infinity;
    var maxX = -Infinity;
    var maxY = -Infinity;

    for (var b = 0; b < flowers.length; b++) {
      var f2 = flowers[b];
      var radius = 22 * f2.s;
      if (f2.t === "baby") radius = 14 * f2.s;
      if (f2.t === "green") radius = 18 * f2.s;
      minX = Math.min(minX, f2.x - radius);
      maxX = Math.max(maxX, f2.x + radius);
      maxY = Math.max(maxY, f2.y + radius);
    }

    var stemsBack = el("g", { class: "stems bouquet-enter back-depth" });
    var stemsFront = el("g", { class: "stems bouquet-enter" });
    var bloomsBack = el("g", { class: "blooms bouquet-enter back-depth" });
    var bloomsFront = el("g", { class: "blooms bouquet-enter" });

    for (var s = 0; s < flowers.length; s++) {
      var sf = flowers[s];
      var depth = sf.y < 255 ? "back" : "front";
      drawStem(depth === "back" ? stemsBack : stemsFront, sf.x, sf.y, baseX, baseY, depth);
    }

    for (var j = 0; j < flowers.length; j++) {
      var f = flowers[j];
      var target = f.y < 255 ? bloomsBack : bloomsFront;
      var speed = j % 3 === 0 ? "fast" : (j % 3 === 1 ? "slow" : "");
      if (f.t === "rose") rose(target, f.x, f.y, f.s, f.r, speed, Math.floor(rng() * 3), palette);
      if (f.t === "tulip") tulip(target, f.x, f.y, f.s, f.r, speed, Math.floor(rng() * 2), palette);
      if (f.t === "baby") baby(target, f.x, f.y, f.s, speed, Math.floor(rng() * 2));
      if (f.t === "green") eucalyptus(target, f.x, f.y, f.s, f.r, speed);
    }

    svg.appendChild(stemsBack);
    svg.appendChild(stemsFront);
    svg.appendChild(bloomsBack);
    svg.appendChild(bloomsFront);

    drawWrap(svg, baseX, minX, maxX, maxY, palette);
    addDirectionalLighting({ paletteKey: cfg.paletteKey });
  }

  var cfg = getConfig();
  var palette = applyPalette(cfg.paletteKey);
  revealText(cfg);
  setupLetterFlow(cfg);
  render(cfg, palette);
  window.addEventListener("resize", function () {
    render(cfg, palette);
  });
})();
