(function () {
  var A = window.MathApp || {};

  /* ================= 手写（iPad / Apple Pencil 兼容） =================
     整笔用 window 级 pointermove/up 跟踪（不用 setPointerCapture、不在 pointer 里 preventDefault、
     不用 pointerleave 断笔）；逐段增量绘制；保存防抖；书写期禁选中防系统菜单。 */
  var HW_SAVE_T = null, HWDATA = null, HW_ONCE = false, HW_RO = null, HW_IO = null, HW_CVS = [], HW_PEN_T = 0, HW_THEME_OBS = null;
  function hwSetWriting(on) { window.__hwWriting = !!on; try { document.documentElement.classList.toggle("hw-writing", !!on); } catch (e) { } }
  function hwLoad() { if (!HWDATA) { try { HWDATA = A.jget("hw", {}) || {}; } catch (e) { HWDATA = {}; } } return HWDATA; }
  function hwPersist() { try { A.jset("hw", hwLoad()); } catch (e) { try { if (window.__hwQuotaWarn !== 1) { window.__hwQuotaWarn = 1; alert("本机存储已满：手写可能无法保存。请用「💾 备份」导出后清理，或换设备。"); } } catch (x) { } } }
  function hwInk() { try { if (document.documentElement.getAttribute("data-theme") === "dark") return "#e8eef6"; } catch (e) { } return "#1a2b45"; }
  function hwW(e) { var pr = (e && typeof e.pressure === "number" && e.pressure > 0 && e.pressure <= 1) ? e.pressure : 0.5; return Math.max(1.1, Math.min(6.5, 2.2 * (0.45 + 1.25 * pr))); }
  function hwRedrawAll() { for (var i = 0; i < HW_CVS.length; i++) { var c = HW_CVS[i]; if (c && c._redraw && c.isConnected && c.offsetWidth) c._redraw(); } }
  function hwObserveTheme() { if (HW_THEME_OBS || !window.MutationObserver) return; HW_THEME_OBS = new MutationObserver(function () { hwRedrawAll(); }); try { HW_THEME_OBS.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] }); } catch (e) { } }
  function hwRegister(c) { if (HW_CVS.indexOf(c) < 0) HW_CVS.push(c); hwObserveTheme(); if (!HW_RO && window.ResizeObserver) { HW_RO = new ResizeObserver(function (es) { es.forEach(function (en) { var x = en.target; if (x._redraw && x.offsetWidth) x._redraw(); }); }); } try { if (HW_RO) HW_RO.observe(c); } catch (e) { } }
  function hwPenRecent() { return Date.now() - HW_PEN_T < 5000; }
  document.addEventListener("pointerdown", function (e) { if (e.pointerType === "pen") HW_PEN_T = Date.now(); }, true);
  function hwCSS() {
    if (document.getElementById("hwSetCSS")) return;
    var s = document.createElement("style"); s.id = "hwSetCSS";
    s.textContent =
      'html.hw-writing{-webkit-user-select:none!important;user-select:none!important;-webkit-touch-callout:none!important}'
      + '.hwbox{margin-top:8px}'
      + '.hwbar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:4px 0 6px}'
      + '.hwbar .lbl{font-size:12.5px;color:var(--sub)}'
      + '.hwbar button{border:1px solid var(--line);background:var(--card);color:var(--acc);border-radius:14px;padding:3px 12px;font-size:12.5px;cursor:pointer}'
      + '.hwbar button.on{background:#c0392b;color:#fff;border-color:#c0392b}'
      + 'canvas.hw{display:block;width:100%;height:150px;border:1.5px dashed #b9c6d2;border-radius:8px;background:#fffdf7;touch-action:none}'
      + 'canvas.hw.tall{height:240px}'
      + 'html[data-theme="dark"] canvas.hw{background:#1c2229;border-color:#3a4756}'
      + 'html[data-theme="sepia"] canvas.hw{background:#fbf5e6;border-color:#cdbb95}'
      + '.hwfab{position:fixed;right:12px;z-index:9995;background:var(--acc);color:#fff;border:none;border-radius:22px;padding:8px 14px;font-size:13px;font-weight:700;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.28)}'
      + '#hwScratch{bottom:72px}#hwBackup{bottom:116px}'
      + '#hwPad,#hwBak{position:fixed;inset:0;z-index:9996;display:none;align-items:center;justify-content:center;background:rgba(15,22,35,.55);padding:16px}'
      + '#hwPad .card,#hwBak .card{background:#fff;border-radius:14px;max-width:960px;width:100%;max-height:92vh;overflow:auto;padding:14px 16px;box-shadow:0 12px 40px rgba(0,0,0,.35)}'
      + '#hwPad .hd,#hwBak .hd{display:flex;align-items:center;gap:10px;margin-bottom:8px;flex-wrap:wrap}'
      + '#hwBak textarea{width:100%;height:160px;font:12px/1.5 ui-monospace,monospace;border:1px solid var(--line);border-radius:8px;padding:8px;box-sizing:border-box;background:var(--card);color:var(--fg)}'
      + 'html[data-theme="dark"] #hwPad .card,html[data-theme="dark"] #hwBak .card{background:#151b24;color:#e6e9ef}'
      + 'html[data-theme="dark"] #hwPad .card b,html[data-theme="dark"] #hwBak .card b{color:#9fc3ff}'
      + '@media print{.hwfab,.hwbar,#hwPad,#hwBak{display:none!important}}';
    document.head.appendChild(s);
  }
  var HW = {
    get: function (key) { return hwLoad()[key] || []; },
    set: function (key, strokes) { var d = hwLoad(); d[key] = strokes; hwPersist(); },
    undo: function (key) { var d = hwLoad(), arr = d[key] || []; arr.pop(); d[key] = arr; hwPersist(); },
    attach: function (canvas, key) {
      var self = this;
      canvas.dataset.key = key;
      var ctx = null, dpr = 1, RW = 0, RH = 0, rect = null, act = null;
      function ensure() {
        dpr = window.devicePixelRatio || 1;
        var r = canvas.getBoundingClientRect();
        if (!r.width) return false;
        RW = r.width; RH = r.height;
        var w = Math.max(1, Math.round(RW * dpr)), h = Math.max(1, Math.round(RH * dpr));
        if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
        ctx = canvas.getContext("2d");
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        return true;
      }
      function drawStrokes() {
        if (!ensure()) return;
        var col = hwInk();
        ctx.clearRect(0, 0, RW, RH);
        ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineCap = "round"; ctx.lineJoin = "round";
        self.get(key).forEach(function (st) {
          if (!st || !st.length) return;
          if (st.length === 1) { ctx.beginPath(); ctx.arc(st[0][0] * RW, st[0][1] * RH, (st[0][2] || 2) / 2, 0, 7); ctx.fill(); return; }
          for (var i = 1; i < st.length - 1; i++) { quad(st[i - 1], st[i], st[i + 1]); }
          tailline(st[st.length - 2], st[st.length - 1]);
        });
      }
      function quad(a, b, c) { if (!ctx) return; ctx.strokeStyle = hwInk(); ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.lineWidth = (b[2] || 2); var m1x = (a[0] + b[0]) / 2, m1y = (a[1] + b[1]) / 2, m2x = (b[0] + c[0]) / 2, m2y = (b[1] + c[1]) / 2; ctx.beginPath(); ctx.moveTo(m1x * RW, m1y * RH); ctx.quadraticCurveTo(b[0] * RW, b[1] * RH, m2x * RW, m2y * RH); ctx.stroke(); }
      function tailline(a, b) { if (!ctx) return; ctx.strokeStyle = hwInk(); ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.lineWidth = (((a[2] || 2) + (b[2] || 2)) / 2); var mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2; ctx.beginPath(); ctx.moveTo(mx * RW, my * RH); ctx.lineTo(b[0] * RW, b[1] * RH); ctx.stroke(); }
      function dotOn(p) { if (!ctx) return; ctx.fillStyle = hwInk(); ctx.beginPath(); ctx.arc(p[0] * RW, p[1] * RH, (p[2] || 2) / 2, 0, 7); ctx.fill(); }
      function pos(e) { var p = (e.touches && e.touches[0]) || e; return [(p.clientX - rect.left) / rect.width, (p.clientY - rect.top) / rect.height, hwW(e)]; }
      function eraserOn() { return canvas.dataset.eraser === "1"; }
      function eraseAt(p) {
        var d = hwLoad();
        d[key] = self.get(key).filter(function (st) { return !st.some(function (q) { return Math.abs(q[0] - p[0]) < 0.03 && Math.abs(q[1] - p[1]) < 0.05; }); });
        hwPersist();
      }
      function scheduleSave() { if (HW_SAVE_T) clearTimeout(HW_SAVE_T); HW_SAVE_T = setTimeout(function () { HW_SAVE_T = null; hwPersist(); }, 400); }
      function down(e) {
        if (e.pointerType === "touch" && hwPenRecent()) return;
        if (!ensure()) return;
        rect = canvas.getBoundingClientRect();
        hwSetWriting(true);
        act = { pid: (e.pointerId != null ? e.pointerId : null), cur: null };
        var p = pos(e);
        if (eraserOn()) { eraseAt(p); drawStrokes(); return; }
        var cur = [p], d = hwLoad(), arr = (d[key] || []).slice(); arr.push(cur); d[key] = arr; hwPersist(); act.cur = cur; dotOn(p);
        window.addEventListener("pointermove", move, true);
        window.addEventListener("pointerup", end, true);
        window.addEventListener("pointercancel", end, true);
      }
      function move(e) {
        if (!act) return;
        if (act.pid != null && e.pointerId != null && e.pointerId !== act.pid) return;
        var evs = [e]; try { if (e.getCoalescedEvents) { var ce = e.getCoalescedEvents(); if (ce && ce.length) evs = ce; } } catch (x) { }
        for (var i = 0; i < evs.length; i++) {
          var p = pos(evs[i]);
          if (eraserOn()) { eraseAt(p); drawStrokes(); continue; }
          if (act.cur) { var _st = act.cur; _st.push(p); var _n = _st.length; if (_n >= 3) quad(_st[_n - 3], _st[_n - 2], _st[_n - 1]); }
        }
      }
      function end(e) {
        if (!act) return;
        if (act.pid != null && e && e.pointerId != null && e.pointerId !== act.pid) return;
        if (act.cur && act.cur.length >= 2) { try { tailline(act.cur[act.cur.length - 2], act.cur[act.cur.length - 1]); } catch (x) { } }
        act = null;
        window.removeEventListener("pointermove", move, true);
        window.removeEventListener("pointerup", end, true);
        window.removeEventListener("pointercancel", end, true);
        hwSetWriting(false);
        scheduleSave();
      }
      function setup() {
        canvas.addEventListener("pointerdown", down);
        canvas.addEventListener("touchstart", function (e) { try { e.preventDefault(); } catch (x) { } }, { passive: false });
        canvas.addEventListener("touchmove", function (e) { if (act) { try { e.preventDefault(); } catch (x) { } } }, { passive: false });
        canvas._redraw = drawStrokes;
        hwRegister(canvas);
        drawStrokes();
      }
      if ("IntersectionObserver" in window) {
        if (!HW_IO) {
          HW_IO = new IntersectionObserver(function (es) {
            es.forEach(function (en) { if (en.isIntersecting) { HW_IO.unobserve(en.target); var f = en.target.__hwSetup; if (f) { en.target.__hwSetup = null; f(); } } });
          }, { rootMargin: "500px 0px" });
        }
        canvas.__hwSetup = setup; HW_IO.observe(canvas);
      } else setup();
    }
  };
  document.addEventListener("contextmenu", function (e) { if (window.__hwWriting) { try { e.preventDefault(); } catch (x) { } } }, true);
  document.addEventListener("selectstart", function (e) { if (window.__hwWriting) { try { e.preventDefault(); } catch (x) { } } }, true);
  window.addEventListener("pagehide", function () { if (HW_SAVE_T) { clearTimeout(HW_SAVE_T); HW_SAVE_T = null; } hwPersist(); });
  document.addEventListener("visibilitychange", function () { if (document.hidden && HW_SAVE_T) { clearTimeout(HW_SAVE_T); HW_SAVE_T = null; hwPersist(); } });
  function hwBox(key, tall) {
    var box = A.el("div", "hwbox");
    var bar = A.el("div", "hwbar");
    bar.appendChild(A.el("span", "lbl", "✍️ 手写解答/演算（触控笔/手指）"));
    var bEr = A.el("button", null, "橡皮：关"), bUn = A.el("button", null, "撤销"), bCl = A.el("button", null, "清空");
    bar.appendChild(bEr); bar.appendChild(bUn); bar.appendChild(bCl);
    var cv = A.el("canvas", "hw" + (tall ? " tall" : ""));
    box.appendChild(bar); box.appendChild(cv);
    bEr.onclick = function () { var on = cv.dataset.eraser === "1"; cv.dataset.eraser = on ? "0" : "1"; bEr.textContent = "橡皮：" + (on ? "关" : "开"); bEr.classList.toggle("on", !on); };
    bUn.onclick = function () { HW.undo(key); if (cv._redraw) cv._redraw(); };
    bCl.onclick = function () { if (confirm("清空此处手写？")) { HW.set(key, []); if (cv._redraw) cv._redraw(); } };
    setTimeout(function () { HW.attach(cv, key); }, 0);
    return box;
  }
  var BAK_KEYS = ["srs", "prob", "quiz", "marks", "hw", "zt", "video_done"];
  function importTxt(txt) {
    var o = JSON.parse(txt), data = (o && o.data) ? o.data : o;
    BAK_KEYS.forEach(function (n) { if (data && typeof data[n] !== "undefined" && data[n] !== null) A.jset(n, data[n]); });
    if (typeof data.hw !== "undefined") HWDATA = data.hw;
    alert("导入成功，即将刷新。"); location.reload();
  }
  function openBackup() {
    var m = document.getElementById("hwBak");
    if (!m) {
      m = A.el("div"); m.id = "hwBak";
      m.innerHTML = '<div class="card"><div class="hd"><b>💾 备份 / 恢复（含作答·错题·手写）</b></div>'
        + '<div class="hd"><button class="navbtn" id="hwBakExp">导出为文件</button>'
        + '<label class="navbtn" style="cursor:pointer">导入文件<input type="file" id="hwBakFile" accept="application/json" style="display:none"></label>'
        + '<span style="flex:1"></span><button class="navbtn" id="hwBakClose">关闭</button></div>'
        + '<p style="font-size:12.5px;color:var(--sub)">导出后可在别的设备/浏览器导入恢复；数据仅存本机。</p>'
        + '<textarea id="hwBakTxt" spellcheck="false"></textarea></div>';
      document.body.appendChild(m);
      m.addEventListener("click", function (e) { if (e.target === m) m.style.display = "none"; });
      m.querySelector("#hwBakClose").onclick = function () { m.style.display = "none"; };
      m.querySelector("#hwBakExp").onclick = function () {
        var out = {}; BAK_KEYS.forEach(function (n) { out[n] = A.jget(n, null); });
        var txt = JSON.stringify({ v: 1, t: Date.now(), data: out }, null, 1);
        try {
          var blob = new Blob([txt], { type: "application/json" });
          var a = document.createElement("a"); a.href = URL.createObjectURL(blob);
          a.download = "backup-" + new Date().toISOString().slice(0, 10) + ".json"; a.click();
          setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
        } catch (e) { }
        m.querySelector("#hwBakTxt").value = txt;
      };
      m.querySelector("#hwBakFile").onchange = function () {
        var f = this.files && this.files[0]; if (!f) return;
        var rd = new FileReader();
        rd.onload = function () { try { importTxt(rd.result); } catch (e) { alert("导入失败：" + e.message); } };
        rd.readAsText(f);
      };
      m.querySelector("#hwBakTxt").addEventListener("change", function () { try { importTxt(this.value); } catch (e) { alert("导入失败：" + e.message); } });
    }
    m.style.display = "flex";
  }
  function initHW(cid) {
    if (HW_ONCE) return; HW_ONCE = true;
    hwCSS();
    var scr = A.el("button", "hwfab", "🧻 草稿纸"); scr.id = "hwScratch"; scr.type = "button"; document.body.appendChild(scr);
    var bak = A.el("button", "hwfab", "💾 备份"); bak.id = "hwBackup"; bak.type = "button"; document.body.appendChild(bak);
    scr.onclick = function () {
      var pad = document.getElementById("hwPad");
      if (!pad) {
        pad = A.el("div"); pad.id = "hwPad";
        pad.innerHTML = '<div class="card"><div class="hd"><b>🧻 草稿纸</b></div><div id="hwPadBody"></div>'
          + '<div class="hd" style="justify-content:flex-end"><button class="navbtn" id="hwPadClose">关闭</button></div></div>';
        document.body.appendChild(pad);
        pad.addEventListener("click", function (e) { if (e.target === pad) pad.style.display = "none"; });
        pad.querySelector("#hwPadClose").onclick = function () { pad.style.display = "none"; };
        pad.querySelector("#hwPadBody").appendChild(hwBox("scratch:" + cid, true));
      }
      pad.style.display = "flex";
      requestAnimationFrame(function () { var cv = pad.querySelector("canvas.hw"); if (cv && cv._redraw) cv._redraw(); });
    };
    bak.onclick = function () { openBackup(); };
    document.addEventListener("contextmenu", function (e) { if (window.__hwWriting) { try { e.preventDefault(); } catch (x) { } } }, true);
    document.addEventListener("selectstart", function (e) { if (window.__hwWriting) { try { e.preventDefault(); } catch (x) { } } }, true);
    window.addEventListener("pagehide", function () { if (HW_SAVE_T) { clearTimeout(HW_SAVE_T); HW_SAVE_T = null; } hwPersist(); });
    document.addEventListener("visibilitychange", function () { if (document.hidden && HW_SAVE_T) { clearTimeout(HW_SAVE_T); HW_SAVE_T = null; hwPersist(); } });
  }

  /* ---------- 原书裁图（按章·页） ---------- */
  var FIG = {
    gs01: {20: ["assets/img/figs/gaoshu/gs01-p20-1.jpg"], 31: ["assets/img/figs/gaoshu/gs01-p31-1.jpg"]},
    gs02: {50: ["assets/img/figs/gaoshu/gs02-p50-1.jpg", "assets/img/figs/gaoshu/gs02-p50-2.jpg"], 56: ["assets/img/figs/gaoshu/gs02-p56-1.jpg"], 71: ["assets/img/figs/gaoshu/gs02-p71-1.jpg"]},
    gs03: {98: ["assets/img/figs/gaoshu/gs03-p98-1.jpg"], 105: ["assets/img/figs/gaoshu/gs03-p105-1.jpg", "assets/img/figs/gaoshu/gs03-p105-2.jpg"], 113: ["assets/img/figs/gaoshu/gs03-p113-1.jpg"], 114: ["assets/img/figs/gaoshu/gs03-p114-1.jpg", "assets/img/figs/gaoshu/gs03-p114-2.jpg", "assets/img/figs/gaoshu/gs03-p114-3.jpg", "assets/img/figs/gaoshu/gs03-p114-4.jpg"], 115: ["assets/img/figs/gaoshu/gs03-p115-1.jpg"], 116: ["assets/img/figs/gaoshu/gs03-p116-1.jpg", "assets/img/figs/gaoshu/gs03-p116-2.jpg", "assets/img/figs/gaoshu/gs03-p116-3.jpg"], 117: ["assets/img/figs/gaoshu/gs03-p117-1.jpg", "assets/img/figs/gaoshu/gs03-p117-2.jpg"]},
    gs04: {137: ["assets/img/figs/gaoshu/gs04-p137-1.jpg"]},
    gs05: {145: ["assets/img/figs/gaoshu/gs05-p145-1.jpg", "assets/img/figs/gaoshu/gs05-p145-2.jpg"], 149: ["assets/img/figs/gaoshu/gs05-p149-1.jpg"], 154: ["assets/img/figs/gaoshu/gs05-p154-1.jpg"], 155: ["assets/img/figs/gaoshu/gs05-p155-1.jpg"], 167: ["assets/img/figs/gaoshu/gs05-p167-1.jpg"]},
    gs06: {175: ["assets/img/figs/gaoshu/gs06-p175-1.jpg", "assets/img/figs/gaoshu/gs06-p175-2.jpg", "assets/img/figs/gaoshu/gs06-p175-3.jpg"], 176: ["assets/img/figs/gaoshu/gs06-p176-1.jpg", "assets/img/figs/gaoshu/gs06-p176-2.jpg"], 177: ["assets/img/figs/gaoshu/gs06-p177-1.jpg", "assets/img/figs/gaoshu/gs06-p177-2.jpg", "assets/img/figs/gaoshu/gs06-p177-3.jpg"], 178: ["assets/img/figs/gaoshu/gs06-p178-1.jpg", "assets/img/figs/gaoshu/gs06-p178-2.jpg"], 179: ["assets/img/figs/gaoshu/gs06-p179-1.jpg"], 180: ["assets/img/figs/gaoshu/gs06-p180-1.jpg", "assets/img/figs/gaoshu/gs06-p180-2.jpg", "assets/img/figs/gaoshu/gs06-p180-3.jpg"], 181: ["assets/img/figs/gaoshu/gs06-p181-1.jpg", "assets/img/figs/gaoshu/gs06-p181-2.jpg", "assets/img/figs/gaoshu/gs06-p181-3.jpg"], 182: ["assets/img/figs/gaoshu/gs06-p182-1.jpg", "assets/img/figs/gaoshu/gs06-p182-2.jpg", "assets/img/figs/gaoshu/gs06-p182-3.jpg", "assets/img/figs/gaoshu/gs06-p182-4.jpg", "assets/img/figs/gaoshu/gs06-p182-5.jpg"], 183: ["assets/img/figs/gaoshu/gs06-p183-1.jpg", "assets/img/figs/gaoshu/gs06-p183-2.jpg"], 184: ["assets/img/figs/gaoshu/gs06-p184-1.jpg"]},
    la01: {10: ["assets/img/figs/xiandai/la01-p10-1.jpg"]}
  };

  /* ---------- 轻量 Markdown 渲染（保留 $..$ / $$..$$ 数学，正文做 HTML 转义） ---------- */
  function inline(s) {
    return s.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  }
  function parseChoice(p) {
    var m = p.a && /^\(([A-D])\)$/.exec(String(p.a).trim());
    if (!m || !p.q) return null;
    var q = p.q, idx = [], i;
    for (i = 0; i < 4; i++) idx.push(q.indexOf("(" + "ABCD"[i] + ")"));
    for (i = 0; i < 4; i++) if (idx[i] < 0) return null;
    for (i = 1; i < 4; i++) if (idx[i] < idx[i - 1]) return null;
    var stem = q.slice(0, idx[0]).trim(), opts = [];
    for (i = 0; i < 4; i++) {
      var end = i < 3 ? idx[i + 1] : q.length;
      opts.push(q.slice(idx[i] + 3, end).replace(/^[、:：\s]+/, "").replace(/[\s　]+$/, ""));
    }
    return { stem: stem, options: opts, answer: m[1].charCodeAt(0) - 65 };
  }
  function renderMarkdown(md) {
    var lines = String(md).replace(/\r/g, "").split("\n").map(function (ln) {
      ln = ln.replace(/^\*\*\s*(例\s*\d+)\s*\*\*\s*/, "【$1】 ");
      ln = ln.replace(/^\*\*\s*(【[^】]+】)\s*\*\*\s*/, "$1 ");
      if (/^\s*【(分析|解|证|评注|说明|证明|答案|注|解法|证法)/.test(ln)) return ln;
      var reOpt = /(?<![A-Za-z0-9_$])[（(]\s*([A-D])\s*[）)]/g, m, seen = {}, ok = true;
      while ((m = reOpt.exec(ln))) {
        seen[m[1]] = 1;
        if (/[、，。；：,;]/.test(ln.charAt(m.index + m[0].length))) ok = false;
      }
      if (!ok || Object.keys(seen).length < 4) return ln;
      return ln.replace(/(?<![A-Za-z0-9_$])\s*([（(]\s*[A-D]\s*[）)])/g, "\n$1").split("\n").map(function (x) { return x.trim(); }).filter(function (x) { return x; }).join("\n");
    }).join("\n").split("\n");
    var html = [], para = [], list = null, listType = "ul", listStart = 1, quote = [], math = null, ex = null;
    function ih(text) { return inline(A.esc(text)).replace(/\n/g, "<br>"); }
    function closeEx() {
      if (!ex) return;
      if (ex.a) html.push("</div>");
      if (ex.q) html.push("</div>");
      html.push("</div>"); ex = null;
    }
    function fp() {
      if (!para.length) return;
      var text = para.join("\n"); para = [];
      if (/^【例/.test(text)) {
        closeEx();
        var me = /^【([^】]+)】\s*([\s\S]*)$/.exec(text);
        html.push('<div class="ex"><div class="ex-head"><span class="ex-badge">' + ih(me ? me[1] : "例题") + '</span><span class="ex-sub">例题</span></div><div class="ex-q">' + ih(me ? me[2] : text));
        ex = { q: true, a: false };
        return;
      }
      if (/^【分析/.test(text)) {
        if (!ex) { html.push('<div class="ex">'); ex = { q: false, a: false }; }
        if (ex.q) { html.push("</div>"); ex.q = false; }
        var ma = /^【([^】]+)】\s*([\s\S]*)$/.exec(text);
        html.push('<div class="ex-hint ex-analysis"><b>' + ih(ma ? ma[1] : "思路分析") + '</b>' + ih(ma ? ma[2] : text) + "</div>");
        return;
      }
      if (/^【(解|证|证明|解法|证法|详解)/.test(text)) {
        if (!ex) { html.push('<div class="ex">'); ex = { q: false, a: false }; }
        if (ex.q) { html.push("</div>"); ex.q = false; }
        if (!ex.a) { html.push('<div class="ex-a">'); ex.a = true; }
        var ms = /^【([^】]+)】\s*([\s\S]*)$/.exec(text);
        var label = ms ? ms[1] : "解析";
        var rest = ms ? ms[2] : text;
        if (ex.labeled && ex.lastLabel) html.push('<hr class="exhr">');
        html.push('<div class="ex-a-h">' + ih(label) + '</div><p class="' + (/故应选|故选|答案选|答案为|应选/.test(rest) ? "solp ex-ans" : "solp") + '">' + ih(rest) + "</p>");
        ex.labeled = true; ex.lastLabel = label;
        return;
      }
      if (/^【思路】/.test(text)) {
        if (!ex) { html.push('<div class="ex">'); ex = { q: false, a: false }; }
        html.push('<div class="ex-hint">' + ih(text.replace(/^【思路】\s*/, "💡 思路：")) + "</div>");
        return;
      }
      if (/^【易错点】/.test(text)) {
        if (!ex) { html.push('<div class="ex">'); ex = { q: false, a: false }; }
        html.push('<div class="ex-warn">' + ih(text.replace(/^【易错点】\s*/, "⚠ 易错点：")) + "</div>");
        return;
      }
      if (/^【答案】/.test(text)) {
        if (!ex) { html.push('<div class="ex">'); ex = { q: false, a: false }; }
        if (ex.q) { html.push("</div>"); ex.q = false; }
        html.push('<div class="ex-ans">' + ih(text.replace(/^【答案】\s*/, "答案：")) + "</div>");
        return;
      }
      if (/^[（(]\s*[A-D]\s*[）)]/.test(text)) {
        var mo = /^[（(]\s*([A-D])\s*[）)]\s*([\s\S]*)$/.exec(text);
        html.push('<p class="ex-opt"><span class="ex-opt-tag">' + mo[1] + '</span><span>' + ih(mo[2]) + "</span></p>");
        return;
      }
      html.push("<p>" + ih(text) + "</p>");
    }
    function fl() {
      if (!list) return;
      var open = "<" + listType + (listType === "ol" ? ' start="' + listStart + '"' : "") + ">";
      html.push(open + list.map(function (x) { return "<li>" + ih(x) + "</li>"; }).join("") + "</" + listType + ">");
      list = null;
    }
    function fq() {
      if (!quote.length) return;
      html.push('<div class="notes">' + quote.map(ih).join("<br>") + "</div>"); quote = [];
    }
    function fa() { fp(); fl(); fq(); }
    for (var i = 0; i < lines.length; i++) {
      var t = lines[i].trim();
      if (math !== null) {
        var ci = t.indexOf("$$");
        if (ci >= 0) {
          math.push(t.slice(0, ci));
          html.push('<div class="fml">$$' + A.esc(math.join("\n")) + "$$</div>");
          math = null;
          var rest = t.slice(ci + 2).trim();
          if (rest) para.push(rest);
        } else math.push(t);
        continue;
      }
      if (t === "" || /^-{3,}$/.test(t) || /^[·•*]\s*\d+\s*[·•*]?$/.test(t)) { fa(); continue; }
      var img = /^!\[(.*)\]\(([^)\s]+)\)\s*$/.exec(t);
      if (img) { fa(); html.push('<figure class="fig"><img loading="lazy" src="' + img[2] + '" alt="' + A.esc(img[1]) + '">' + (img[1] ? '<figcaption>' + A.esc(img[1]) + '</figcaption>' : '') + '</figure>'); continue; }
      if (/^\$\$/.test(t)) {
        fa();
        var r0 = t.slice(2), c0 = r0.indexOf("$$");
        if (c0 >= 0) {
          html.push('<div class="fml">$$' + A.esc(r0.slice(0, c0)) + "$$</div>");
          var after = r0.slice(c0 + 2).trim(); if (after) para.push(after);
        } else math = [r0];
        continue;
      }
      var h = /^(#{1,6})\s+(.*)$/.exec(t);
      if (h) {
        fa(); closeEx();
        var lv = h[1].length, tag = lv <= 2 ? "h3" : (lv === 3 ? "h4" : "h5");
        var cls = lv <= 2 ? "lh" : (lv === 3 ? "lh2" : "lh3");
        if (/^题型/.test(h[2])) cls += " tixing";
        html.push("<" + tag + ' class="' + cls + '">' + ih(h[2]) + "</" + tag + ">");
        continue;
      }
      if (/^【(注|评注|说明|易错点)】/.test(t)) { fa(); quote.push(t); continue; }
      if (/^>\s?/.test(t)) { fp(); fl(); quote.push(t.replace(/^>\s?/, "")); continue; }
      var ol = /^(\d+)[.)]\s+(.*)$/.exec(t);
      if (ol) {
        fp(); fq();
        if (!list) { list = []; listType = "ol"; listStart = parseInt(ol[1], 10); }
        list.push(ol[2]);
        continue;
      }
      var ul = /^[-•]\s+(.*)$/.exec(t);
      if (ul) {
        fp(); fq();
        if (!list) { list = []; listType = "ul"; }
        list.push(ul[1]);
        continue;
      }
      if (para.length && /^【(例|分析|解|证|评注|说明|答案|证明|解法|证法|注|详解|思路|易错点)|^[（(]\s*[A-D]\s*[）)]/.test(t)) fp();
      fl(); fq(); para.push(t);
    }
    fa(); closeEx();
    if (math !== null) html.push('<div class="fml">$$' + A.esc(math.join("\n")) + "$$</div>");
    return html.join("\n");
  }

  function typeset(nodes) { if (window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise(nodes); }

  function lessonHtml(L) {
    var html = "";
    if (L.content) {
      var figs = FIG[L.id.split("_")[0]] || {};
      L.content.forEach(function (pg) {
        var md = String(pg.md).replace(/（图：[^）]*二维码[^）]*）/g, "").replace(/（图：本页[^）]*二维码[^）]*）/g, "");
        html += '<div class="pg" id="' + L.id + "-pg" + pg.p + '">' + renderMarkdown(md);
        var fs = figs[String(pg.p)];
        if (fs) fs.forEach(function (src, i) {
          html += '<figure class="fig"><img loading="lazy" src="' + src + '" alt="第' + pg.p + '页原图' + (i + 1) + '"><figcaption>第 ' + pg.p + ' 页 · 原书插图' + (fs.length > 1 ? " " + (i + 1) : "") + '</figcaption></figure>';
        });
        html += "</div>";
      });
    } else if (L.blocks) {
      L.blocks.forEach(function (b) {
        if (b.t === "h") html += '<h3 class="lh">' + A.esc(b.x) + "</h3>";
        else if (b.t === "h2") html += '<h4 class="lh2">' + A.esc(b.x) + "</h4>";
        else if (b.t === "p") html += "<p>" + A.esc(b.x) + "</p>";
        else if (b.t === "note") html += '<div class="notes">' + A.esc(b.x) + "</div>";
        else if (b.t === "fml") html += '<div class="fml">' + A.esc(b.x) + "</div>";
        else if (b.t === "ex") html += '<div class="ex"><div class="ex-q">' + A.esc(b.q) + '</div>' +
          '<details class="sol"><summary>解答</summary><div class="ansbox">' + A.esc(b.sol) + "</div></details></div>";
      });
    }
    if (L.problems) {
      html += '<h3 class="lh">' + A.esc(L.probTitle || "练习题精选（含详细解答）") + "</h3>";
      html += '<p class="sub">选择题直接点选项判分；解答/证明题点「显示答案与解答」后自评对错，均计入统计。卡住时可先展开「💡 思路提示」。</p>';
      if (L.probNote) html += '<p class="sub prob-note">📌 ' + A.esc(L.probNote) + "</p>";
      html += '<div class="navrow"><span class="chip" data-probstat></span><button class="navbtn" data-probreset>重做本节练习</button></div>';
      L.problems.forEach(function (p, i) {
        var c = parseChoice(p);
        html += '<div class="prob" id="' + L.id + "-p" + i + '">' +
          '<div class="prob-q"><span class="pn">' + p.n + ".</span> " + A.esc(c ? c.stem : p.q).replace(/\n/g, "<br>") + "</div>";
        if (p.kp) html += '<div class="prob-kp">🏷 考点：' + A.esc(p.kp) + "</div>";
        if (p.hint) html += '<details class="hint"><summary>💡 思路提示</summary><div class="hintbody">' + renderMarkdown(p.hint) + "</div></details>";
        if (c) {
          html += '<div class="qopts">';
          c.options.forEach(function (o, j) {
            html += '<button class="qopt" data-opt="' + j + '">' + String.fromCharCode(65 + j) + ". " + A.esc(o) + "</button>";
          });
          html += "</div>";
        } else {
          html += '<div class="navrow"><button class="navbtn" data-show>显示答案与解答</button></div>';
        }
        html += '<div data-sol hidden><div class="ansbox">' +
          (p.a ? '<p class="prob-a">答案：' + A.esc(p.a) + "</p>" : "") +
          (p.sol ? renderMarkdown(p.sol) : "") + "</div></div>";
        html += "</div>";
      });
    }
    if (L.img && L.pages) {
      html += '<details class="pages"><summary>📖 对照原书原页（可选，正文不依赖）</summary><div class="imglist">';
      for (var pp = L.pages[0]; pp <= L.pages[1]; pp++) {
        html += '<figure><img loading="lazy" src="' + L.img + "/p-" + String(pp).padStart(3, "0") +
          '.jpg" alt="p' + pp + '"><figcaption>第 ' + pp + " 页</figcaption></figure>";
      }
      html += "</div></details>";
    }
    return html;
  }

  function makeQuiz(L, qhost, scoreEl, resetBtn) {
    if (!qhost || !L.quiz) return;
    var store = A.jget("quiz", {});
    function keyOf(i) { return L.id + "_q" + i; }
    function draw() {
      qhost.innerHTML = "";
      var answered = 0, correct = 0;
      L.quiz.forEach(function (q, i) {
        var key = keyOf(i), st = store[key] || {};
        var d = A.el("div", "qitem"); d.id = L.id + "-q" + i;
        d.innerHTML = '<div class="qq">' + (i + 1) + ". " + A.esc(q.q) + "</div>";
        var opts = A.el("div", "qopts");
        q.options.forEach(function (o, j) {
          var b = document.createElement("button");
          b.className = "qopt"; b.innerHTML = String.fromCharCode(65 + j) + ". " + A.esc(o);
          if (st.pick != null) {
            b.classList.add("locked");
            if (j === q.answer) b.classList.add("right");
            if (j === st.pick && st.pick !== q.answer) b.classList.add("wrong");
          }
          b.onclick = function () { pick(i, j); };
          opts.appendChild(b);
        });
        d.appendChild(opts);
        if (st.pick != null) {
          d.appendChild(A.el("div", "qexp", (st.pick === q.answer ? "✅ 正确　" : "❌ 错误　") + A.esc(q.explain || "")));
          answered++; if (st.pick === q.answer) correct++;
        }
        qhost.appendChild(d);
      });
      if (scoreEl) scoreEl.textContent = "已答 " + answered + "/" + L.quiz.length + " · 正确 " + correct;
      typeset([qhost]);
    }
    function pick(i, j) {
      var q = L.quiz[i], key = keyOf(i), all = A.jget("quiz", {});
      var st = all[key] || {}; if (st.pick != null) return;
      st.pick = j; st.ok = (j === q.answer); st.wrong = !st.ok;
      st.q = q.q; st.options = q.options; st.answer = q.answer; st.explain = q.explain;
      all[key] = st; A.jset("quiz", all); store = all;
      if (st.ok) A.srsRate(key, 2); else A.srsRate(key, 0);
      draw();
    }
    if (resetBtn) resetBtn.onclick = function () {
      var all = A.jget("quiz", {});
      L.quiz.forEach(function (q, i) { delete all[keyOf(i)]; A.srsForget(keyOf(i)); });
      A.jset("quiz", all); store = all; draw();
    };
    draw();
  }

  function initProblems(root, L) {
    if (!L.problems || !root) return;
    var store = A.jget("prob", {});
    function keyOf(n) { return L.id + ":" + n; }
    function stats() {
      var ans = 0, ok = 0;
      L.problems.forEach(function (p) { var st = store[keyOf(p.n)]; if (st) { ans++; if (st.ok) ok++; } });
      var el = root.querySelector("[data-probstat]");
      if (el) el.textContent = "已答 " + ans + "/" + L.problems.length + " · 正确 " + ok;
    }
    L.problems.forEach(function (p, i) {
      var box = root.querySelector(".prob#" + L.id + "-p" + i);
      if (!box) return;
      var key = keyOf(p.n), st = store[key];
      var solBox = box.querySelector("[data-sol]");
      function reveal() { if (solBox) { solBox.hidden = false; typeset([solBox]); } }
      var c = parseChoice(p);
      if (c) {
        var btns = box.querySelectorAll("[data-opt]");
        function paint() {
          Array.prototype.forEach.call(btns, function (b) {
            var j = parseInt(b.getAttribute("data-opt"), 10);
            b.classList.add("locked");
            if (j === c.answer) b.classList.add("right");
            if (st && st.pick === j && j !== c.answer) b.classList.add("wrong");
          });
        }
        Array.prototype.forEach.call(btns, function (b) {
          b.onclick = function () {
            if (store[key]) return;
            var j = parseInt(b.getAttribute("data-opt"), 10);
            store[key] = { pick: j, ok: (j === c.answer), q: c.stem, options: c.options, answer: c.answer };
            A.jset("prob", store); st = store[key];
            paint(); reveal(); stats();
          };
        });
        if (st) { paint(); reveal(); }
      } else {
        var showBtn = box.querySelector("[data-show]");
        var wrap = A.el("div", "navrow");
        var okB = document.createElement("button"); okB.className = "navbtn"; okB.textContent = "✓ 我做对了";
        var noB = document.createElement("button"); noB.className = "navbtn"; noB.textContent = "✗ 我做错了";
        function paintGrade() {
          if (!st) return;
          okB.disabled = noB.disabled = true;
          okB.style.borderColor = st.ok ? "var(--ok)" : "var(--line)";
          noB.style.borderColor = !st.ok ? "var(--no)" : "var(--line)";
        }
        okB.onclick = function () { if (store[key]) return; store[key] = { ok: true, q: p.q, a: p.a, sol: p.sol }; A.jset("prob", store); st = store[key]; reveal(); paintGrade(); stats(); };
        noB.onclick = function () { if (store[key]) return; store[key] = { ok: false, q: p.q, a: p.a, sol: p.sol }; A.jset("prob", store); st = store[key]; reveal(); paintGrade(); stats(); };
        wrap.appendChild(okB); wrap.appendChild(noB); box.appendChild(wrap);
        var hwb = hwBox(L.id + ":hw" + p.n);
        if (solBox) box.insertBefore(hwb, solBox); else box.appendChild(hwb);
        if (showBtn) showBtn.onclick = function () { reveal(); showBtn.disabled = true; showBtn.textContent = "已显示答案与解答"; };
        if (st) { reveal(); paintGrade(); }
      }
    });
    var reset = root.querySelector("[data-probreset]");
    if (reset) reset.onclick = function () {
      L.problems.forEach(function (p) { delete store[keyOf(p.n)]; });
      A.jset("prob", store);
      location.reload();
    };
    stats();
  }

  function exampleTopic(text) {
    if (/极限|未定式|无穷小|洛必达|泰勒|夹逼|数列/.test(text)) return "极限与连续：先判未定式/数列类型，再选等价代换、洛必达、泰勒、夹逼或单调有界。";
    if (/导数|微分|切线|单调|极值|凹凸|拐点|中值定理/.test(text)) return "导数应用：先看函数与区间，再判断单调性、极值、凹凸或使用中值定理。";
    if (/不定积分|定积分|变限积分|分部积分|换元积分/.test(text)) return "积分计算：先看被积函数结构，再选换元、分部、有理化或利用对称性。";
    if (/微分方程|通解|特解|特征方程/.test(text)) return "微分方程：先判断方程类型与阶数，再求通解并用初始条件定特解。";
    if (/行列式|矩阵|特征值|特征向量|线性方程组|向量组|二次型/.test(text)) return "线性代数：先抓定义/秩/特征值条件，再做初等变换或代入验证。";
    if (/级数|收敛|发散|幂级数/.test(text)) return "级数：先判正项/交错/幂级数类型，再选比较、比值、根值或收敛半径公式。";
    return "先明确已知条件与所求目标，再选对应定义、定理或公式。";
  }
  function exampleHint(text) {
    if (/洛必达/.test(text)) return "先确认 0/0 或 ∞/∞ 型，再逐次求导；每次求导后先化简。";
    if (/等价无穷小|等价代换/.test(text)) return "先看是否乘除结构；等价代换不能随意用于加减，注意条件和阶数。";
    if (/泰勒/.test(text)) return "先确定展开点与展开到几阶，再代入化简，注意余项阶数。";
    if (/夹逼/.test(text)) return "先找上下界，并验证两端极限相同，再夹出中间极限。";
    if (/分部积分/.test(text)) return "按“反对幂指三”选 u 与 dv，必要时循环分部或移项。";
    if (/换元/.test(text)) return "先看被积式/根式结构，选代换后同步换上下限或回代。";
    if (/单调有界/.test(text)) return "先证有界，再证单调，最后设极限 a 代入递推式求解。";
    if (/间断点/.test(text)) return "先找无定义点，再分别求左右极限，按第一/第二类分类。";
    return "";
  }
  function stepLabel(text) {
    if (/等价|\\sim|~/.test(text)) return "等价代换";
    if (/洛必达/.test(text)) return "洛必达法则";
    if (/泰勒|展开/.test(text)) return "泰勒展开";
    if (/有理化/.test(text)) return "有理化";
    if (/夹逼/.test(text)) return "夹逼";
    if (/分部/.test(text)) return "分部积分";
    if (/换元|令|设/.test(text)) return "设元/换元";
    if (/代入/.test(text)) return "代入";
    if (/求导|导数/.test(text)) return "求导";
    if (/积分/.test(text)) return "积分";
    if (/化简|整理/.test(text)) return "化简";
    if (/所以|则|故|因此/.test(text)) return "推出结论";
    return "";
  }
  function stepBasis(text) {
    if (/洛必达/.test(text)) return "依据：0/0 或 ∞/∞ 型，分子分母分别求导";
    if (/等价|\\sim|~/.test(text)) return "依据：等价无穷小代换（注意只对乘除因子）";
    if (/泰勒|展开/.test(text)) return "依据：泰勒展开到所需阶数";
    if (/有理化/.test(text)) return "依据：根式有理化后化简";
    if (/夹逼/.test(text)) return "依据：夹逼准则，上下界极限相同";
    if (/分部/.test(text)) return "依据：分部积分公式";
    if (/换元|令|设/.test(text)) return "依据：换元/设变量后统一变量";
    if (/单调有界/.test(text)) return "依据：单调有界准则";
    if (/间断点/.test(text)) return "依据：左右极限判断间断点类型";
    return "";
  }
  function initInteractiveExamples(root, lessonId) {
    if (!root) return;
    var exs = root.querySelectorAll(".ex");
    Array.prototype.forEach.call(exs, function (ex, exIdx) {
      var opts = Array.prototype.slice.call(ex.querySelectorAll(".ex-opt"));
      var sol = ex.querySelector(".ex-a");
      if (!sol) return;
      var secEl = ex.closest ? ex.closest("section.sec") : null;
      var lid = lessonId || (secEl && secEl.id) || "";
      var badge = ex.querySelector(".ex-badge");
      var manual = (window.EXAMPLE_AI && lid && badge) ? window.EXAMPLE_AI[lid + "|" + badge.textContent.trim()] : null;
      var fullText = (ex.querySelector(".ex-q") ? ex.querySelector(".ex-q").textContent : "") + " " + (sol.textContent || "");
      var head = ex.querySelector(".ex-head");
      var directAns = Array.prototype.filter.call(ex.children, function (n) { return n.classList && n.classList.contains("ex-ans"); });
      var ai = null;
      function ensureAI(summaryText) {
        if (ai) return ai;
        ai = document.createElement("details"); ai.className = "ex-ai";
        ai.innerHTML = '<summary>' + (summaryText || "学生版提示（展开）") + '</summary><div class="manual-body"></div>';
        ex.appendChild(ai);
        return ai;
      }
      var tp = null, hintEl = null;
      if (manual) {
        ensureAI("AI 学生版精讲（展开）").querySelector(".manual-body").innerHTML = manual.html;
      } else {
        if (head && !ex.querySelector(".ex-type")) {
          tp = document.createElement("div"); tp.className = "ex-type";
          tp.innerHTML = "<b>题型判断</b>" + A.esc(exampleTopic(fullText));
        }
        if (!ex.querySelector(".ex-hint") && !ex.querySelector(".ex-warn")) {
          var hh = exampleHint(fullText);
          if (hh) {
            hintEl = document.createElement("div"); hintEl.className = "ex-hint";
            hintEl.innerHTML = "<b>思路提示</b>" + A.esc(hh);
          }
        }
        var ab = ensureAI("学生版分步精讲（展开）").querySelector(".manual-body");
        if (tp) ab.appendChild(tp);
        if (hintEl) ab.appendChild(hintEl);
        var solpsAll = Array.prototype.slice.call(sol.querySelectorAll(".solp:not(.ex-ans)"));
        if (solpsAll.length) {
          var stepsBox = document.createElement("div"); stepsBox.className = "ex-a";
          stepsBox.innerHTML = '<div class="ex-a-h">分步拆解</div>';
          solpsAll.forEach(function (p, i) {
            var d = document.createElement("div"); d.className = "ai-step";
            var lab = stepLabel(p.textContent || "");
            d.innerHTML = "<b>步骤 " + (i + 1) + (lab ? " · " + lab : "") + "：</b>" + p.innerHTML;
            stepsBox.appendChild(d);
          });
          ab.appendChild(stepsBox);
        } else {
          var p0 = document.createElement("div"); p0.className = "ai-step"; p0.textContent = "原书解析较短，请重点看上方原书解析并完成自评。";
          ab.appendChild(p0);
        }
        var sc = document.createElement("div"); sc.className = "ex-selfcheck";
        sc.innerHTML = "<b>自评要点</b>① 思路方法选对了吗？② 公式/定理条件满足吗？③ 关键变形和步骤写全了吗？④ 最后检验/特值检查了吗？";
        ab.appendChild(sc);
      }
      function answerLetter() {
        var txt = sol.textContent || "";
        var m = /(?:故应选|答案选|答案为|应选|答案)\s*[（(]?\s*([A-D])\s*[）)]?/.exec(txt);
        return m ? m[1] : "";
      }
      var solps = Array.prototype.slice.call(sol.querySelectorAll(".solp:not(.ex-ans)"));
      solps.forEach(function (p, i) {
        var lab = stepLabel(p.textContent || "");
        p.dataset.stepLabel = "步骤 " + (i + 1) + (lab ? " · " + lab : "");
        var basis = stepBasis(p.textContent || "");
        if (basis) { var bs = document.createElement("div"); bs.className = "sol-basis"; bs.textContent = basis; p.appendChild(bs); }
      });
      if (opts.length === 4) {
        var ans = answerLetter();
        if (!ans) return;
        ex.classList.add("ex-interactive");
        sol.style.display = "block"; directAns.forEach(function (a) { a.style.display = "block"; });
        var fb = document.createElement("div"); fb.className = "ex-feedback";
        var acts = document.createElement("div"); acts.className = "ex-actions";
        var show = document.createElement("button"); show.type = "button"; show.className = "ex-showbtn"; show.textContent = "收起解析";
        function toggleSol(showIt) {
          var closed = sol.style.display === "none";
          var next = (showIt == null ? closed : !!showIt);
          sol.style.display = next ? "block" : "none";
          directAns.forEach(function (a) { a.style.display = next ? "block" : "none"; });
          show.textContent = next ? "收起解析" : "查看答案与解析";
        }
        show.onclick = function () { toggleSol(); };
        acts.appendChild(show);
        opts.forEach(function (p) {
          var tag = p.querySelector(".ex-opt-tag");
          var L = tag ? tag.textContent.trim() : "";
          p.classList.add("ex-opt-click"); p.setAttribute("role", "button"); p.tabIndex = 0;
          function choose() {
            if (ex.dataset.done === "1") return;
            opts.forEach(function (x) { x.classList.remove("sel"); });
            p.classList.add("sel");
            if (L === ans) {
              ex.dataset.done = "1"; p.classList.add("right"); fb.className = "ex-feedback ok"; fb.textContent = "✅ 正确！已展开解析";
              sol.style.display = "block"; directAns.forEach(function (a) { a.style.display = "block"; }); show.textContent = "收起解析";
            } else {
              p.classList.add("wrong"); fb.className = "ex-feedback bad"; fb.textContent = "❌ 再想想，可以先看题干或重新选择";
            }
          }
          p.onclick = choose;
          p.onkeydown = function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); choose(); } };
        });
        ex.insertBefore(fb, sol); ex.insertBefore(acts, sol);
        return;
      }
      // 非选择题/填空/解答题：提供输入区与解析折叠，学生先写再自评
      ex.classList.add("ex-interactive");
      sol.style.display = "block"; directAns.forEach(function (a) { a.style.display = "block"; });
      var ta = document.createElement("textarea"); ta.className = "ex-input"; ta.rows = 3; ta.placeholder = "先写出你的答案或关键步骤，再查看解析自评";
      var acts2 = document.createElement("div"); acts2.className = "ex-actions";
      var show2 = document.createElement("button"); show2.type = "button"; show2.className = "ex-showbtn"; show2.textContent = "收起解析";
      show2.onclick = function () {
        var closed = sol.style.display === "none";
        sol.style.display = closed ? "block" : "none";
        directAns.forEach(function (a) { a.style.display = closed ? "block" : "none"; });
        show2.textContent = closed ? "收起解析" : "查看答案与解析";
      };
      acts2.appendChild(show2);
      var sc = document.createElement("div"); sc.className = "ex-selfcheck";
      sc.innerHTML = "<b>自评要点</b>① 思路方法选对了吗？② 公式/定理条件满足吗？③ 关键变形和步骤写全了吗？④ 最后检验/量级/特值检查了吗？";
      ex.insertBefore(ta, sol); ex.insertBefore(sc, sol); ex.insertBefore(acts2, sol);
    });
  }

  /* ---------- 章节整页模式（gs01.html 等） ---------- */
  var chapterHost = document.getElementById("chapter");
  if (chapterHost) {
    var cid = document.body.dataset.chapter || "gs01";
    var VMAP = { gs01:"jc01", gs02:"jc02", gs03:"jc03", gs04:"jc06", gs05:"jc04", gs06:"jc05", la01:"jc07", la02:"jc08", la03:"jc09", la04:"jc10", la05:"jc11", la06:"jc12" };
    var vcid = VMAP[cid] || cid;
    var ids = Object.keys(window.LESSONS || {}).filter(function (k) { return k.indexOf(cid + "_s") === 0; });
    ids.sort(function (a, b) { return (a.split("_s")[1] | 0) - (b.split("_s")[1] | 0); });
    var html = "";
    var vid = (window.VIDEOS || []).filter(function (v) { return v.cid === vcid; });
    var secTitle = {};
    ids.forEach(function (k) {
      var L = window.LESSONS[k];
      var si = k.split("_s")[1] | 0;
      secTitle[si] = L.title;
      var sv = vid.filter(function (v) { return v.sec === si || v.sec === -1; });
      var secKey = vid.some(function (v) { return v.sec === si; }) ? si : -1;
      var vlink = (cid.indexOf("jc") === 0 && L.content && sv.length) ? ' <a class="navbtn vsec-link" href="#vsec-' + cid + "-" + secKey + '">🎬 微课 ' + sv.length + "</a>" : "";
      html += '<section class="sec" id="' + k + '"><h2>' + A.esc(L.title) +
        (L.pages ? ' <span class="bsub">讲义第 ' + L.pages[0] + "–" + L.pages[1] + " 页</span>" : "") + vlink + "</h2>" +
        (L.content ? '<div class="mark" data-ch="' + cid + '" data-sec="' + si + '"></div>' : "") +
        '<div class="lessonbody">' + lessonHtml(L) + "</div>";
      if (L.quiz) {
        html += '<div class="quizwrap"><h3 class="lh">✍️ 本节自测</h3>' +
          '<div class="navrow"><span class="chip" data-score="' + k + '"></span>' +
          '<button class="navbtn" data-reset="' + k + '">重做本节</button></div>' +
          '<div data-quiz="' + k + '"></div></div>';
      }
      html += "</section>";
    });
    if (vid.length) {
      var groups = {};
      vid.forEach(function (v) { var g = (v.sec == null ? 0 : v.sec); (groups[g] = groups[g] || []).push(v); });
      var keys = Object.keys(groups).map(Number).sort(function (a, b) { return a - b; });
      function vcard(v) {
        return '<div class="video-card"><div class="vc-top"><span class="vbadge">' + A.esc(v.teacher) + '</span>' + (v.core ? '<span class="vcore">核心</span>' : "") + '<span class="vdur">' + A.esc(v.dur) + '</span></div>' +
          '<div class="vtitle">' + A.esc(v.title) + '</div>' +
          '<div class="vmeta">' + A.esc(v.note || "") + " · " + A.esc(v.author) + '</div>' +
          '<div class="vacts"><button class="navbtn" data-bvid="' + v.bvid + '" data-vtitle="' + A.esc(v.title) + '">▶ 播放</button>' +
          '<a class="navbtn" href="video.html?cid=' + v.cid + '">微课页</a>' +
          (v.ex && v.ex.length ? '<a class="navbtn" href="practice.html?cid=' + v.cid + '&ex=' + v.ex.join(",") + '" target="_blank" rel="noopener" data-practice="' + v.cid + '">📝 配套练习 ' + v.ex.length + '</a>' : '') + '</div></div>';
      }
      var panel = '<details class="sec video-sec" id="chapter-videos" open><summary>🎬 本章微课（' + vid.length + '）<span class="bsub">' + (cid.indexOf("jc") === 0 ? "按节整理 · 点击播放 · 配 2 道练习" : "对应武忠祥 / 李永乐视频") + '</span></summary>';
      if (cid.indexOf("jc") === 0) {
        keys.forEach(function (g) {
          var label = g < 0 ? "全章 · 综合" : (secTitle[g] || ("第 " + (g + 1) + " 节"));
          panel += '<div class="vsec-group" id="vsec-' + cid + "-" + g + '"><h3 class="lh2">' + A.esc(label) + '</h3><div class="video-grid">';
          groups[g].forEach(function (v) { panel += vcard(v); });
          panel += "</div></div>";
        });
      } else {
        panel += '<div class="video-grid">';
        vid.forEach(function (v) { panel += vcard(v); });
        panel += "</div>";
      }
      panel += "</details>";
      html = panel + html;
    }
    html = '<p class="hint-swipe">📱 较宽公式可在公式区域左右滑动查看完整内容。</p>' + html;
    chapterHost.innerHTML = html;
    initInteractiveExamples(chapterHost);
    Array.prototype.forEach.call(chapterHost.querySelectorAll("[data-bvid]"), function (b) {
      b.onclick = function () {
        if (window.openVideoModal) window.openVideoModal(b.getAttribute("data-bvid"), b.getAttribute("data-vtitle"));
        else location.href = "video.html?cid=" + cid;
      };
    });
    Array.prototype.forEach.call(chapterHost.querySelectorAll("a[data-practice]"), function (a) {
      a.onclick = function (e) {
        var w = window.open(a.href, "practice_" + a.getAttribute("data-practice"), "width=1000,height=900,resizable=yes,scrollbars=yes");
        if (w) e.preventDefault();
      };
    });
    Array.prototype.forEach.call(chapterHost.querySelectorAll(".vsec-link"), function (a) {
      a.onclick = function () { var d = document.getElementById("chapter-videos"); if (d) d.open = true; };
    });
    ids.forEach(function (k) {
      var L = window.LESSONS[k];
      makeQuiz(L, chapterHost.querySelector('[data-quiz="' + k + '"]'),
        chapterHost.querySelector('[data-score="' + k + '"]'),
        chapterHost.querySelector('[data-reset="' + k + '"]'));
      initProblems(chapterHost, L);
    });

    var nav = document.getElementById("lnav");
    if (nav) {
      var toc = '<div class="toc"><div class="toc-h">📑 本章目录</div>';
      var first = window.LESSONS[ids[0]] || {};
      var hier = /^[^ ·]+ · [^ ·]+ · /.test(first.ch || "");
      var leaf = function (k) {
        var L = window.LESSONS[k];
        var s = '<a class="toc-l1" href="#' + k + '">' + A.esc(L.title) +
          (L.pages ? ' <span class="toc-pg">p' + L.pages[0] + "–" + L.pages[1] + "</span>" : "") +
          (L.problems ? ' <span class="toc-pg">' + L.problems.length + " 题</span>" : "") + "</a>";
        var sec = chapterHost.querySelector("#" + k);
        var body = sec ? sec.querySelector(".lessonbody") : null;
        var hs = (body && (!L.problems || L.content)) ? body.querySelectorAll("h3.lh, h4.lh2, h5.lh3") : [];
        if (hs.length) {
          var inner = "", ct = (L.ch || "").trim();
          Array.prototype.forEach.call(hs, function (h, i) {
            if (((h.textContent || "").trim()) === ct) return;
            var hid = k + "-h" + i; h.id = hid;
            inner += '<a class="toc-l2" href="#' + hid + '">' + A.esc(h.textContent) + "</a>";
          });
          if (inner) s += '<div class="toc-l2s">' + inner + "</div>";
        }
        return s;
      };
      if (hier) {
        var subjs = [], sMap = {};
        ids.forEach(function (k) {
          var L = window.LESSONS[k];
          var parts = (L.ch || "").split(" · ");
          var sn = parts[1] || "", cn = parts[2] || "";
          if (!sMap[sn]) { sMap[sn] = { name: sn, chs: [], cMap: {} }; subjs.push(sMap[sn]); }
          var sj = sMap[sn];
          if (!sj.cMap[cn]) { sj.cMap[cn] = { name: cn, secs: [] }; sj.chs.push(sj.cMap[cn]); }
          sj.cMap[cn].secs.push(k);
        });
        subjs.forEach(function (sj) {
          toc += '<div class="toc-subj">' + A.esc(sj.name) + "</div>";
          sj.chs.forEach(function (ch) {
            toc += '<div class="toc-ch"><div class="toc-chh">' + A.esc(ch.name) + "</div>";
            ch.secs.forEach(function (k) { toc += leaf(k); });
            toc += "</div>";
          });
        });
      } else {
        ids.forEach(function (k) {
          toc += '<div class="toc-sec">' + leaf(k) + "</div>";
        });
      }
      toc += "</div>";
      nav.innerHTML = toc;

      // 滚动联动高亮当前节（及所属章/科目）
      var links = {};
      Array.prototype.forEach.call(nav.querySelectorAll("a.toc-l1"), function (a) {
        var id = (a.getAttribute("href") || "").replace(/^#/, "");
        if (id) links[id] = a;
      });
      var secs = ids.map(function (k) { return document.getElementById(k); });
      var l2 = [];
      Array.prototype.forEach.call(nav.querySelectorAll("a.toc-l2"), function (a) {
        var id = (a.getAttribute("href") || "").replace(/^#/, "");
        var el = id ? document.getElementById(id) : null;
        if (el) l2.push({ a: a, el: el });
      });
      var tops = null, htops = null;
      var absTop = function (el) {
        var r = el.getBoundingClientRect();
        return r.top + (window.pageYOffset || document.documentElement.scrollTop || 0);
      };
      var measure = function () {
        tops = secs.map(function (s) { return s ? absTop(s) : 1e9; });
        htops = l2.map(function (o) { return absTop(o.el); });
      };
      var raf = null;
      var update = function () {
        raf = null;
        measure();
        var y = (window.pageYOffset || document.documentElement.scrollTop || 0) + 130;
        var cur = ids.length ? ids[0] : null;
        for (var i = 0; i < secs.length; i++) { if (tops[i] <= y) cur = ids[i]; else break; }
        for (var k in links) links[k].classList.toggle("active", k === cur);
        Array.prototype.forEach.call(nav.querySelectorAll(".toc-chh,.toc-subj"), function (el) {
          el.classList.remove("active");
        });
        if (cur && links[cur]) {
          var ch = null, p = links[cur].parentNode;
          while (p && p !== nav) { if (/(^|\s)toc-ch(\s|$)/.test(p.className || "")) { ch = p; break; } p = p.parentNode; }
          if (ch) {
            var h = ch.querySelector(".toc-chh"); if (h) h.classList.add("active");
            var s = ch.previousElementSibling;
            while (s && !/(^|\s)toc-subj(\s|$)/.test(s.className || "")) s = s.previousElementSibling;
            if (s) s.classList.add("active");
          }
        }
        if (l2.length) {
          var hc = -1;
          for (var j = 0; j < l2.length; j++) { if (htops[j] <= y) hc = j; else break; }
          l2.forEach(function (o, idx) { o.a.classList.toggle("active", idx === hc); });
          var activeEl = (hc >= 0) ? l2[hc].a : (links[cur] || null);
          if (activeEl && activeEl !== lastActive) { lastActive = activeEl; keepVisible(activeEl); }
        } else if (links[cur]) {
          if (links[cur] !== lastActive) { lastActive = links[cur]; keepVisible(links[cur]); }
        }
      };
      var navUserHold = false, lastActive = null;
      var holdNav = function () { navUserHold = true; };
      ["wheel", "touchstart", "pointerdown", "mousedown"].forEach(function (ev) {
        nav.addEventListener(ev, holdNav, { passive: true });
      });
      nav.addEventListener("click", function (e) {
        if (e.target && e.target.closest && e.target.closest("a")) navUserHold = false;
      });
      var keepVisible = function (el) {
        if (!el || navUserHold || nav.scrollHeight <= nav.clientHeight) return;
        var nb = nav.getBoundingClientRect(), eb = el.getBoundingClientRect();
        if (eb.top < nb.top + 10) nav.scrollTop += eb.top - nb.top - 10;
        else if (eb.bottom > nb.bottom - 10) nav.scrollTop += eb.bottom - nb.bottom + 10;
      };
      var onScroll = function () { update(); };
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
      window.addEventListener("hashchange", onScroll);
      document.addEventListener("visibilitychange", onScroll);
      update();
      [80, 400, 1000, 2000, 3500].forEach(function (t) { setTimeout(update, t); });
      setInterval(function () { if (!document.hidden) update(); }, 1500);
    }
    typeset([chapterHost]);
    initHW(cid);
    return;
  }

  /* ---------- 单节模式（lesson.html?id=...） ---------- */
  var host = document.getElementById("lesson");
  if (!host) return;
  var id = (/[?&]id=([^&]+)/.exec(location.search) || [])[1] || "gs01_s0";
  var L = (window.LESSONS || {})[id];
  if (!L) { host.innerHTML = '<p class="empty">未找到该节内容。</p>'; return; }

  document.title = L.ch + " " + L.title + " · 考研数学";
  var h1 = document.getElementById("ltitle"); if (h1) h1.textContent = L.ch + " · " + L.title;
  var meta = document.getElementById("lmeta");
  if (meta) meta.innerHTML = A.esc(L.book) + " ｜ 讲义第 " + L.pages[0] + "–" + L.pages[1] + " 页 ｜ <a href=\"index.html\">← 返回首页</a>";

  var lnav = document.getElementById("lnav");
  if (lnav) {
    var prefix = L.id.split("_s")[0];
    var kids = Object.keys(window.LESSONS).filter(function (k) { return k.indexOf(prefix + "_s") === 0; });
    kids.sort(function (a, b) { return (a.split("_s")[1] | 0) - (b.split("_s")[1] | 0); });
    lnav.innerHTML = "";
    kids.forEach(function (k) {
      var a = document.createElement("a");
      a.className = "navbtn"; a.href = "lesson.html?id=" + k; a.textContent = window.LESSONS[k].title;
      if (k === L.id) a.style.borderColor = "var(--acc)";
      lnav.appendChild(a);
    });
  }

  host.innerHTML = lessonHtml(L);
  initInteractiveExamples(host, L.id);
  typeset([host]);
  makeQuiz(L, document.getElementById("quiz"), document.getElementById("quizscore"), document.getElementById("quizreset"));
  initProblems(host, L);
  initHW(L.id);
})();
