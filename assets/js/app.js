/* ===========================================================
   Atlas Visual de Anestesiología — app
   =========================================================== */
(function () {
  "use strict";

  var MAPS = window.MAPS, VOLS = window.VOLS, CATS = window.CATS, BONOS = window.BONOS;

  var state = { view: "home", q: "", cat: "all", vol: null, id: null, from: "home" };
  var favs, sugs;
  var canInstall = false;   // lo activa setupPWA() cuando la app se puede instalar
  try { sugs = JSON.parse(localStorage.getItem("atlas.sugs") || "[]"); } catch (e) { sugs = []; }
  if (!Array.isArray(sugs)) sugs = [];
  try { favs = new Set(JSON.parse(localStorage.getItem("atlas.favs") || "[]")); }
  catch (e) { favs = new Set(); }

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var volOf = function (n) { return VOLS.filter(function (v) { return v.n === n; })[0]; };
  var volCount = function (n) { return MAPS.filter(function (m) { return m.vol === n; }).length; };
  var byId = function (id) { return MAPS.filter(function (m) { return m.id === id; })[0]; };
  var esc = function (s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); };

  var ICON = {
    send: '<svg viewBox="0 0 24 24"><path d="M21 3 10 14"/><path d="M21 3l-7 18-4-7-7-4z"/></svg>',
    heart: '<svg viewBox="0 0 24 24"><path d="M12 20s-7.5-4.6-7.5-9.6A4.4 4.4 0 0 1 12 7.4a4.4 4.4 0 0 1 7.5 3c0 5-7.5 9.6-7.5 9.6z"/></svg>',
    back: '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',
    left: '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',
    right: '<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>',
    dl: '<svg viewBox="0 0 24 24"><path d="M12 15V4"/><path d="M7.5 10.5 12 15l4.5-4.5"/><path d="M4 18.5h16"/></svg>',
    zoom: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/><path d="M11 8v6M8 11h6"/></svg>',
    move: '<svg viewBox="0 0 24 24"><path d="M12 3v18M3 12h18"/><path d="m9 6 3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3"/></svg>',
    file: '<svg viewBox="0 0 24 24"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/></svg>',
    empty: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/></svg>'
  };

  /* ---------------- datos / filtros ---------------- */
  function list() {
    var q = state.q.trim().toLowerCase();
    return MAPS.filter(function (m) {
      if (state.vol && m.vol !== state.vol) return false;
      if (state.cat !== "all" && m.cat !== state.cat) return false;
      if (q) {
        var hay = (m.title + " " + m.desc + " " + m.tags.join(" ") + " " + m.cat + " " + volOf(m.vol).name).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });
  }

  /* ---------------- piezas ---------------- */
  function cardHTML(m, i) {
    var v = volOf(m.vol), on = favs.has(m.id);
    return '<article class="card" data-card="' + m.id + '" style="animation-delay:' + Math.min(i * 22, 260) + 'ms">' +
      '<div class="card-th">' +
        '<img src="assets/mapas/th/' + m.file + '.webp" alt="' + esc(m.title) + '" loading="lazy">' +
        '<span class="bdg"><i style="background:' + v.color + '"></i>VOL. ' + (m.vol < 10 ? "0" + m.vol : m.vol) + '</span>' +
        '<button class="fav' + (on ? " is-on" : "") + '" data-fav="' + m.id + '" aria-label="Guardar en favoritos">' + ICON.heart + '</button>' +
      '</div>' +
      '<div class="card-b">' +
        '<h3 class="card-t">' + esc(m.title) + '</h3>' +
        '<div class="card-m"><span class="dot" style="background:' + v.color + '"></span>' + esc(m.cat) + '<span>· 1 pág.</span><span class="pill">PDF</span></div>' +
      '</div>' +
    '</article>';
  }

  function gridHTML(arr) {
    if (!arr.length) {
      return '<div class="empty">' + ICON.empty + '<b>Ningún mapa con ese filtro</b><span>Prueba otra palabra o vuelve a “Todos los mapas”.</span></div>';
    }
    return '<div class="grid">' + arr.map(cardHTML).join("") + "</div>";
  }

  function heroHTML() {
    return '<section class="hero">' +
      '<div class="hero-txt">' +
        '<span class="kicker">Atlas Visual de Anestesiología</span>' +
        '<h1>Cada tema, una página.<br><em>Tu repaso en minutos.</em></h1>' +
        '<p>+200 mapas mentales de anestesiología y cuidados perioperatorios, organizados por volumen. Léelos en el teléfono, proyéctalos en clase o imprímelos a color.</p>' +
        '<div class="hero-stats">' +
          '<div class="hs"><b>200+</b><span>Mapas mentales</span></div>' +
          '<div class="hs"><b>10</b><span>Volúmenes</span></div>' +
          '<div class="hs"><b>PDF</b><span>Alta resolución</span></div>' +
        '</div>' +
      '</div>' +
      '<div class="hero-deck">' +
        '<img src="assets/mapas/th/v01-p014.webp" alt="">' +
        '<img src="assets/mapas/th/v02-p021.webp" alt="">' +
        '<img src="assets/mapas/th/v06-p102.webp" alt="">' +
      '</div>' +
    '</section>';
  }

  function chipsHTML() {
    var all = '<button class="chip' + (state.cat === "all" ? " is-on" : "") + '" ' + (state.q ? 'data-cat="all"' : 'data-nav="all"') + '>Todos</button>';
    return '<div class="filters">' + all + catChips() + "</div>";
  }
  function catChips() {
    return CATS.map(function (c) {
      return '<button class="chip' + (state.cat === c ? " is-on" : "") + '" data-cat="' + esc(c) + '">' + esc(c) + '</button>';
    }).join("");
  }

  /* ---------------- vistas ---------------- */
  /* ---------------- aviso para instalar la app ---------------- */
  var INST_KEY = "atlas.inst", INST_PAUSE = 7 * 24 * 60 * 60 * 1000;   // si lo cierran, vuelve a los 7 días
  function instPaused() {
    try { return Date.now() - (+localStorage.getItem(INST_KEY) || 0) < INST_PAUSE; } catch (e) { return false; }
  }
  function instHTML() {
    return '<section class="ins" id="instCard"' + (canInstall && !instPaused() ? "" : " hidden") + '>' +
      '<svg class="ins-ic" viewBox="0 0 40 40" aria-hidden="true"><use href="#logo"/></svg>' +
      '<div class="ins-t"><b>Lleva el Atlas en tu pantalla de inicio</b><span>Ábrelo con un toque y repasa sin internet los mapas que ya viste.</span></div>' +
      '<button class="btn btn-primary" type="button" data-install>Instalar la app</button>' +
      '<button class="ins-x" type="button" data-install-close aria-label="Cerrar aviso"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button>' +
    '</section>';
  }
  function syncInstall() {
    $("#installBtn").hidden = !canInstall;
    var card = $("#instCard");
    if (card) card.hidden = !canInstall || instPaused();
  }
  function pauseInstall() {
    try { localStorage.setItem(INST_KEY, Date.now()); } catch (e) {}
    var card = $("#instCard");
    if (card) card.hidden = true;
  }

  /* ---------------- inicio ---------------- */
  var REC_KEY = "atlas.recent";
  function recents() {
    if (demo.running || /[?&]demo\b/.test(location.search)) return [];
    try { return JSON.parse(localStorage.getItem(REC_KEY) || "[]").map(byId).filter(Boolean); } catch (e) { return []; }
  }
  function addRecent(id) {
    if (demo.running || !byId(id)) return;
    var ids = [id].concat(recents().map(function (m) { return m.id; }).filter(function (x) { return x !== id; })).slice(0, 4);
    try { localStorage.setItem(REC_KEY, JSON.stringify(ids)); } catch (e) {}
  }
  function volNum(n) { return n < 10 ? "0" + n : n; }

  function viewStart() {
    var rec = recents();
    return heroHTML() + instHTML() +
      (rec.length ? '<div class="sec-h"><div><h2>Continúa tu repaso</h2></div></div><div class="recs">' + rec.map(function (m) {
        return '<button class="rec" data-card="' + m.id + '"><img src="assets/mapas/th/' + m.file + '.webp" alt=""><span>' + esc(m.title) + '</span></button>';
      }).join("") + '</div>' : "") +
      '<div class="sec-h"><div><h2>Explora por volumen</h2></div><button class="link" data-nav="all">Ver los ' + MAPS.length + ' mapas</button></div>' +
      '<div class="vgrid">' + VOLS.filter(function (v) { return volCount(v.n); }).map(function (v) {
        var own = MAPS.filter(function (m) { return m.vol === v.n; });
        var cover = own.filter(function (m) { return m.id.charAt(0) === "v"; })[0] || own[0];
        return '<button class="vcard" data-vol="' + v.n + '" style="--c:' + v.color + '">' +
          '<img src="assets/mapas/th/' + cover.file + '.webp" alt="" loading="lazy">' +
          '<span class="vc-b"><i>Volumen ' + volNum(v.n) + '</i><b>' + esc(v.name) + '</b><em>' + own.length + (own.length === 1 ? " mapa" : " mapas") + '</em></span></button>';
      }).join("") + '</div>' +
      '<div class="sec-h"><div><h2>Busca por tema</h2></div></div><div class="topics">' + catChips() + '</div>';
  }

  function viewHome() {
    if (!state.q && state.cat === "all" && !state.vol) return viewStart();
    var arr = list(), title, sub;
    if (state.q) { title = 'Resultados para “' + esc(state.q) + '”'; sub = arr.length + (arr.length === 1 ? " mapa encontrado" : " mapas encontrados"); }
    else if (state.vol) { var v = volOf(state.vol); title = "Volumen " + (state.vol < 10 ? "0" + state.vol : state.vol) + " · " + v.name; var c = volCount(state.vol); sub = c + (c === 1 ? " mapa en este volumen" : " mapas en este volumen"); }
    else if (state.cat !== "all") { title = state.cat; sub = arr.length + " mapas en esta categoría"; }

    return (state.vol ? "" : chipsHTML()) +
      '<div class="sec-h"><div><h2>' + title + '<span>' + sub + '</span></h2>' +
      '<p><button class="link" data-nav="home">' + (state.vol ? "Volver al inicio" : "Limpiar filtros") + '</button></p>' +
      "</div></div>" +
      gridHTML(arr);
  }

  function viewAll() {
    state.cat = "all"; state.vol = null; state.q = "";
    $("#q").value = "";
    return '<div class="sec-h"><div><h2>Todos los mapas<span>' + MAPS.length + " mapas · " + VOLS.length + " volúmenes</span></h2></div></div>" +
      VOLS.filter(function (v) { return volCount(v.n); }).map(function (v) {
        return '<h3 class="vsec"><i style="background:' + v.color + '"></i>Volumen ' + volNum(v.n) + ' · ' + esc(v.name) + '<span>' + volCount(v.n) + '</span></h3>' +
          gridHTML(MAPS.filter(function (m) { return m.vol === v.n; }));
      }).join("");
  }

  function viewFav() {
    var arr = MAPS.filter(function (m) { return favs.has(m.id); });
    return '<div class="sec-h"><div><h2>Tus favoritos<span>' + arr.length + " guardado" + (arr.length === 1 ? "" : "s") + '</span></h2>' +
      '<p>Los mapas que marcas quedan aquí, listos para repasar antes de la guardia.</p></div></div>' +
      (arr.length ? gridHTML(arr)
        : '<div class="empty">' + ICON.heart + '<b>Todavía no guardaste ningún mapa</b><span>Toca el corazón en cualquier tarjeta para tenerlo a mano.</span></div>');
  }

  /* ---------------- sugerencias ---------------- */
  var LEVELS = ["Estudiante de Medicina", "Residente", "Anestesiólogo/a", "Otro"];
  function fmtDate(t) {
    var d = new Date(t), p = function (n) { return n < 10 ? "0" + n : n; };
    return p(d.getDate()) + "/" + p(d.getMonth() + 1) + "/" + d.getFullYear();
  }
  function viewSug() {
    var opts = function (arr, ph) {
      return '<option value="">' + ph + '</option>' + arr.map(function (x) { return '<option>' + esc(x) + '</option>'; }).join("");
    };
    return '<div class="sec-h"><div><h2>Sugerencias<span>Pide el próximo mapa</span></h2>' +
      '<p>Cuéntanos qué tema te gustaría ver convertido en mapa mental. La Dra. revisa cada sugerencia para los próximos volúmenes.</p></div></div>' +
      '<div class="sug-wrap">' +
        '<form class="sug-card" id="sugForm" autocomplete="off">' +
          '<label class="sug-f"><span>Tema del mapa <i>*</i></span>' +
            '<input id="sugTopic" type="text" maxlength="90" required placeholder="Ej.: Bloqueo del plano erector de la espina"></label>' +
          '<div class="sug-row">' +
            '<label class="sug-f"><span>Área relacionada</span><select id="sugArea">' + opts(VOLS.filter(function (v) { return volCount(v.n); }).map(function (v) { return v.name; }), "Elige un área (opcional)") + '</select></label>' +
            '<label class="sug-f"><span>Eres…</span><select id="sugLevel">' + opts(LEVELS, "Elige una opción (opcional)") + '</select></label>' +
          '</div>' +
          '<label class="sug-f"><span>¿Qué debería incluir?</span>' +
            '<textarea id="sugDetail" rows="4" maxlength="600" placeholder="Puntos clave, dudas frecuentes, en qué situación lo usarías…"></textarea></label>' +
          '<button class="btn btn-primary sug-go" type="submit">' + ICON.send + 'Enviar sugerencia</button>' +
        '</form>' +
        '<aside class="sug-list"><b>Tus sugerencias</b>' +
          (sugs.length ? sugs.slice().reverse().map(function (s) {
            return '<div class="sug-it"><strong>' + esc(s.topic) + '</strong><span>' +
              esc([s.area, fmtDate(s.at)].filter(Boolean).join(" · ")) + '</span></div>';
          }).join("")
          : '<p>Todavía no enviaste ninguna. ¡La primera puede convertirse en el próximo mapa!</p>') +
        '</aside>' +
      '</div>';
  }
  /* Punto de conexión: cuando exista el destino (WhatsApp, e-mail, planilha…),
     enviar la sugerencia desde aquí. Por ahora queda guardada en este dispositivo. */
  function sendSuggestion(s) { return Promise.resolve(s); }

  function bonoIcon(k) {
    var P = {
      flask: '<path d="M9 3h6"/><path d="M10 3v6L5 19a1 1 0 0 0 .9 1.5h12.2A1 1 0 0 0 19 19l-5-10V3"/><path d="M7.5 14h9"/>',
      wave: '<path d="M3 12h3l2-6 3 12 3-8 2 4h5"/><circle cx="12" cy="12" r="9" opacity=".25"/>',
      baby: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/><path d="M9.5 7.5h.01M14.5 7.5h.01"/>',
      alert: '<path d="M12 3 2.5 20h19z"/><path d="M12 9v5"/><circle cx="12" cy="17.2" r=".6" fill="currentColor"/>'
    };
    return '<svg viewBox="0 0 24 24">' + (P[k] || P.flask) + "</svg>";
  }

  function viewBonus() {
    return '<div class="sec-h"><div><h2>Bonos incluidos<span>4 guías complementarias</span></h2>' +
      '<p>Vienen sin costo adicional en el Plan Completo. Se descargan desde la misma biblioteca.</p></div>' +
      '<span class="pill pill-lg">VALOR TOTAL US$ 29.60 → GRATIS</span></div>' +
      '<div class="bono-grid">' + BONOS.map(function (b, i) {
        return '<article class="bono" style="animation-delay:' + i * 45 + 'ms">' +
          '<div class="bono-top"><span class="bono-ic">' + bonoIcon(b.icon) + '</span><span class="bono-n">BONO #' + b.n + '</span></div>' +
          '<h3>' + esc(b.title) + '</h3><p>' + esc(b.desc) + '</p>' +
          '<div class="bono-f"><s>' + b.value + '</s><em>INCLUIDO EN EL PLAN COMPLETO</em></div>' +
        '</article>';
      }).join("") + "</div>";
  }

  function relHTML(m) {
    var pool = MAPS.filter(function (x) { return x.id !== m.id && (x.vol === m.vol || x.cat === m.cat); }).slice(0, 3);
    if (!pool.length) pool = MAPS.filter(function (x) { return x.id !== m.id; }).slice(0, 3);
    return pool.map(function (x) {
      return '<button class="rel" data-rel="' + x.id + '"><img src="assets/mapas/th/' + x.file + '.webp" alt="" loading="lazy"><div>' + esc(x.title) + "</div></button>";
    }).join("");
  }

  function viewMap() {
    var m = byId(state.id); if (!m) return viewHome();
    var v = volOf(m.vol), on = favs.has(m.id);
    var idx = MAPS.indexOf(m);
    return '<div class="dt-top">' +
        '<button class="back" data-back>' + ICON.back + 'Volver</button>' +
        '<div class="dt-nav">' +
          '<button class="btn btn-line" data-prev="' + (idx > 0 ? MAPS[idx - 1].id : "") + '">' + ICON.left + '</button>' +
          '<button class="btn btn-line" data-next="' + (idx < MAPS.length - 1 ? MAPS[idx + 1].id : "") + '">' + ICON.right + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="dt-grid">' +
        '<div class="viewer">' +
          '<div class="vw-top"><span>Mapa ' + m.id + " · página única · 1400 px</span>" +
            '<div class="vw-tools"><button data-zoom="-">−</button><button data-zoom="+">+</button>' +
            '<button data-lightbox="' + m.id + '">Ampliar</button></div></div>' +
          '<div class="vw-stage" id="stage"><img id="stageImg" src="assets/mapas/' + m.file + '.webp" alt="' + esc(m.title) + '"></div>' +
          '<div class="vw-hint">' + ICON.move + (TOUCH ? 'Pellizca para ampliar · toca dos veces para acercar' : 'Rueda del mouse para ampliar · arrastra para mover') + '</div>' +
        '</div>' +
        '<aside class="side-panel">' +
          '<span class="dt-vol"><i style="background:' + v.color + '"></i>Vol. ' + (m.vol < 10 ? "0" + m.vol : m.vol) + ' · ' + esc(v.name) + '</span>' +
          '<h1 class="dt-title">' + esc(m.title) + '</h1>' +
          '<p class="dt-desc">' + esc(m.desc) + '</p>' +
          '<div class="tags">' + m.tags.map(function (t) { return '<span class="tag">' + esc(t) + '</span>'; }).join("") + '</div>' +
          '<div class="dt-actions">' +
            '<button class="btn btn-primary" data-dl="' + m.id + '">' + ICON.dl + 'Descargar PDF</button>' +
            '<button class="btn btn-soft" data-fav="' + m.id + '" data-fav-label="1">' + ICON.heart + (on ? "Quitar de favoritos" : "Guardar en favoritos") + '</button>' +
          '</div>' +
          '<div class="dt-note">' + ICON.file + 'PDF A4 · alta resolución · listo para imprimir</div>' +
          '<div class="dt-related"><b>Del mismo volumen</b>' + relHTML(m) + '</div>' +
        '</aside>' +
      '</div>';
  }

  /* ---------------- render ---------------- */
  function render() {
    var host = $("#view");
    if (state.view === "map") host.innerHTML = viewMap();
    else if (state.view === "fav") host.innerHTML = viewFav();
    else if (state.view === "bonus") host.innerHTML = viewBonus();
    else if (state.view === "sug") host.innerHTML = viewSug();
    else if (state.view === "all") host.innerHTML = viewAll();
    else if (state.view === "quiz") host.innerHTML = window.Simulacros.html();
    else host.innerHTML = viewHome();

    $$(".nav-i").forEach(function (b) {
      var k = b.getAttribute("data-nav");
      b.classList.toggle("is-on", k === state.view || (state.view === "home" && k === "home"));
    });
    $("#favCount").textContent = favs.size;
    $("#sugCount").textContent = sugs.length; $("#sugCount").hidden = !sugs.length;
    $(".sug-i").classList.toggle("is-on", state.view === "sug");
    $("#totCount").textContent = "+200";
    document.title = state.view === "map" && byId(state.id) ? byId(state.id).title + " · Atlas Visual" : "Atlas Visual de Anestesiología · Biblioteca";
    bindStage();
  }

  function resetViewport() { window.scrollTo({ top: 0, behavior: "auto" }); }

  function go(nav) {
    state.view = nav; state.id = null;
    if (nav === "home") { state.cat = "all"; state.vol = null; state.q = ""; $("#q").value = ""; }
    if (nav === "quiz") window.Simulacros.entrar();
    if (nav !== "map") resetViewport();
    render();
  }

  function goBack() {
    state.view = state.from; state.id = null; render();
    if (state.view === "quiz") window.scrollTo(0, state.y); else resetViewport();   // en la revisión se vuelve a la misma pregunta
  }

  function openMap(id) {
    if (!id) return;
    if (state.view !== "map") { state.from = state.view; state.y = window.scrollY; }
    addRecent(id);
    state.view = "map"; state.id = id; resetViewport(); render();
  }

  /* ---------------- pellizco (2 dedos) ---------------- */
  var TOUCH = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
  function pinch(el, getZ, zoomAt, onEnd) {
    var pts = {}, start = null, st = { active: false };
    var list = function () { return Object.keys(pts).map(function (k) { return pts[k]; }); };
    var dist = function (p) { return Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y) || 1; };
    el.addEventListener("pointerdown", function (e) {
      if (e.pointerType !== "touch") return;
      pts[e.pointerId] = { x: e.clientX, y: e.clientY };
      var p = list();
      if (p.length === 2) { start = { d: dist(p), z: getZ() }; st.active = true; }
    });
    el.addEventListener("pointermove", function (e) {
      if (!pts[e.pointerId]) return;
      pts[e.pointerId] = { x: e.clientX, y: e.clientY };
      var p = list();
      if (start && p.length === 2) {
        e.preventDefault();
        zoomAt(start.z * dist(p) / start.d, (p[0].x + p[1].x) / 2, (p[0].y + p[1].y) / 2);
      }
    });
    var up = function (e) {
      delete pts[e.pointerId];
      if (start && list().length < 2) { start = null; st.active = false; if (onEnd) onEnd(); }
    };
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    return st;
  }

  /* ---------------- zoom del visor ---------------- */
  var pan = { x: 0, y: 0, z: 1 };
  function bindStage() {
    var stage = $("#stage"), img = $("#stageImg");
    if (!stage || !img) return;
    pan = { x: 0, y: 0, z: 1 };
    img.style.transform = "translate(0,0) scale(1)";

    var paint = function () {
      img.style.transform = "translate(" + pan.x + "px," + pan.y + "px) scale(" + pan.z + ")";
      stage.classList.toggle("is-zoom", pan.z > 1.001);
    };
    var clampZ = function (z) { return Math.max(1, Math.min(4.5, z)); };
    var zoomAt = function (z, cx, cy) {
      var r = stage.getBoundingClientRect();
      var px = (cx === undefined ? r.width / 2 : cx - r.left) - r.width / 2;
      var py = (cy === undefined ? r.height / 2 : cy - r.top) - r.height / 2;
      var ratio = clampZ(z) / pan.z;
      pan.x = px - (px - pan.x) * ratio;
      pan.y = py - (py - pan.y) * ratio;
      pan.z = clampZ(z);
      if (pan.z === 1) { pan.x = 0; pan.y = 0; }
      paint();
    };

    stage.addEventListener("wheel", function (e) {
      e.preventDefault();
      zoomAt(pan.z * (e.deltaY < 0 ? 1.16 : 1 / 1.16), e.clientX, e.clientY);
    }, { passive: false });

    var drag = null;
    var pz = pinch(stage, function () { return pan.z; }, zoomAt, function () { drag = null; });
    stage.addEventListener("pointerdown", function (e) {
      if (pan.z <= 1 || pz.active) return;
      drag = { x: e.clientX - pan.x, y: e.clientY - pan.y };
      stage.setPointerCapture(e.pointerId);
      stage.style.cursor = "grabbing";
    });
    stage.addEventListener("pointermove", function (e) {
      if (!drag || pz.active) return;
      pan.x = e.clientX - drag.x; pan.y = e.clientY - drag.y; paint();
    });
    stage.addEventListener("pointerup", function () {
      drag = null; stage.style.cursor = pan.z > 1 ? "grab" : "zoom-in";
    });
    stage.addEventListener("dblclick", function (e) {
      zoomAt(pan.z > 1 ? 1 : 2.2, e.clientX, e.clientY);
    });
    stage._zoomAt = zoomAt;
  }

  document.addEventListener("click", function (e) {
    var t;
    if ((t = e.target.closest("[data-zoom]"))) {
      var st = $("#stage"), img = $("#stageImg"); if (!st) return;
      var k = t.getAttribute("data-zoom"), z = pan.z;
      if (k === "0") { pan = { x: 0, y: 0, z: 1 }; }
      else { var nz = Math.max(1, Math.min(4.5, k === "+" ? z * 1.35 : z / 1.35)); pan.z = nz; if (nz === 1) { pan.x = 0; pan.y = 0; } }
      img.style.transform = "translate(" + pan.x + "px," + pan.y + "px) scale(" + pan.z + ")";
      st.classList.toggle("is-zoom", pan.z > 1);
      return;
    }
  });

  /* ---------------- lightbox ---------------- */
  var lb = { z: 1, x: 0, y: 0 };
  function openLB(id) {
    var m = byId(id); if (!m) return;
    $("#lbImg").src = "assets/mapas/" + m.file + ".webp";
    $("#lbImg").alt = m.title;
    $("#lbT").textContent = m.title;
    lb = { z: 1, x: 0, y: 0 };
    paintLB();
    $("#lb").classList.add("is-on");
    $("#lb").setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
  function closeLB() {
    $("#lb").classList.remove("is-on");
    $("#lb").setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
  function paintLB() {
    $("#lbImg").style.transform = "translate(" + lb.x + "px," + lb.y + "px) scale(" + lb.z + ")";
    $("#lbStage").classList.toggle("is-zoom", lb.z > 1.001);
    $("#lbStage").style.cursor = lb.z > 1 ? "grab" : "zoom-in";
  }
  function zoomLB(z, cx, cy) {
    var stage = $("#lbStage"), r = stage.getBoundingClientRect();
    var px = (cx === undefined ? r.width / 2 : cx - r.left) - r.width / 2;
    var py = (cy === undefined ? r.height / 2 : cy - r.top) - r.height / 2;
    var nz = Math.max(1, Math.min(4.5, z)), ratio = nz / lb.z;
    lb.x = px - (px - lb.x) * ratio;
    lb.y = py - (py - lb.y) * ratio;
    lb.z = nz;
    if (nz === 1) { lb.x = 0; lb.y = 0; }
    paintLB();
  }
  function bindLB() {
    var stage = $("#lbStage");
    stage.addEventListener("wheel", function (e) {
      e.preventDefault();
      zoomLB(lb.z * (e.deltaY < 0 ? 1.16 : 1 / 1.16), e.clientX, e.clientY);
    }, { passive: false });
    var drag = null;
    var pz = pinch(stage, function () { return lb.z; }, zoomLB, function () { drag = null; });
    stage.addEventListener("pointerdown", function (e) {
      if (lb.z <= 1 || pz.active) return;
      drag = { x: e.clientX - lb.x, y: e.clientY - lb.y };
      stage.setPointerCapture(e.pointerId); stage.style.cursor = "grabbing";
    });
    stage.addEventListener("pointermove", function (e) {
      if (!drag || pz.active) return;
      lb.x = e.clientX - drag.x; lb.y = e.clientY - drag.y; paintLB();
    });
    stage.addEventListener("pointerup", function () { drag = null; paintLB(); });
    stage.addEventListener("dblclick", function (e) { zoomLB(lb.z > 1 ? 1 : 2.2, e.clientX, e.clientY); });
    $("#lbX").addEventListener("click", closeLB);
    $$("[data-lbz]").forEach(function (b) {
      b.addEventListener("click", function (k) {
        var v = b.getAttribute("data-lbz");
        zoomLB(v === "0" ? 1 : lb.z * (v === "+" ? 1.35 : 1 / 1.35));
      });
    });
    $("#lb").addEventListener("click", function (e) { if (e.target === $("#lb") || e.target === stage) { if (lb.z <= 1) closeLB(); } });
  }

  /* ---------------- toasts ---------------- */
  function toast(text, kind) {
    var box = $("#toasts");
    var el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = (kind === "load" ? '<span class="sp"></span>' : '<span class="ok"><svg viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></svg></span>') + "<span>" + esc(text) + "</span>";
    box.appendChild(el);
    if (kind !== "load") {
      setTimeout(function () { el.classList.add("out"); setTimeout(function () { el.remove(); }, 260); }, 2200);
    }
    return el;
  }

  function download(id) {
    var m = byId(id); if (!m) return;
    var t = toast("Preparando «" + m.title.slice(0, 28) + "…»", "load");
    setTimeout(function () {
      t.remove();
      toast("PDF descargado · 3,4 MB");
    }, 850);
  }

  /* ---------------- favoritos ---------------- */
  function toggleFav(id) {
    var m = byId(id); if (!m) return;
    if (favs.has(id)) { favs.delete(id); toast("Quitado de favoritos"); }
    else { favs.add(id); toast("Guardado en favoritos"); }
    try { localStorage.setItem("atlas.favs", JSON.stringify(Array.from(favs))); } catch (e) {}
    $$('[data-fav="' + id + '"]').forEach(function (b) {
      b.classList.toggle("is-on", favs.has(id));
      if (b.hasAttribute("data-fav-label")) {
        var txt = favs.has(id) ? "Quitar de favoritos" : "Guardar en favoritos";
        b.innerHTML = ICON.heart + txt;
      }
    });
    $("#favCount").textContent = favs.size;
    if (state.view === "fav") render();
  }

  /* ---------------- interacciones globales ---------------- */
  document.addEventListener("click", function (e) {
    var el;
    if ((el = e.target.closest("[data-fav]"))) { e.stopPropagation(); toggleFav(el.getAttribute("data-fav")); return; }
    if ((el = e.target.closest("[data-card]"))) { openMap(el.getAttribute("data-card")); return; }
    if ((el = e.target.closest("[data-rel]"))) { openMap(el.getAttribute("data-rel")); return; }
    if ((el = e.target.closest("[data-lightbox]"))) { openLB(el.getAttribute("data-lightbox")); return; }
    if ((el = e.target.closest("[data-dl]"))) { download(el.getAttribute("data-dl")); return; }
    if ((el = e.target.closest("[data-dl-all]"))) {
      toast("Preparando los 19 PDFs…", "load");
      setTimeout(function () { $$(".toast").forEach(function (t) { t.remove(); }); toast("19 PDFs listos · descarga iniciada"); }, 1000);
      return;
    }
    if ((el = e.target.closest("[data-back]"))) { goBack(); return; }
    if ((el = e.target.closest("[data-prev]"))) { openMap(el.getAttribute("data-prev")); return; }
    if ((el = e.target.closest("[data-next]"))) { openMap(el.getAttribute("data-next")); return; }
    if ((el = e.target.closest("[data-cat]"))) { state.cat = el.getAttribute("data-cat"); state.vol = null; state.view = "home"; state.id = null; render(); resetViewport(); return; }
    if ((el = e.target.closest("[data-vol]"))) {
      var n = parseInt(el.getAttribute("data-vol"), 10);
      state.vol = n; state.cat = "all"; state.view = "home"; state.id = null; closeNav(); render(); resetViewport(); return;
    }
    if ((el = e.target.closest("[data-nav]"))) { closeNav(); go(el.getAttribute("data-nav")); return; }
    if ((el = e.target.closest("[data-demo]"))) { startDemo(); return; }
  });

  document.addEventListener("submit", function (e) {
    if (e.target.id !== "sugForm") return;
    e.preventDefault();
    var topic = $("#sugTopic").value.trim();
    if (!topic) { $("#sugTopic").focus(); return; }
    var s = { topic: topic, area: $("#sugArea").value, level: $("#sugLevel").value,
              detail: $("#sugDetail").value.trim(), name: getName(), at: Date.now() };
    sendSuggestion(s).then(function () {
      sugs.push(s);
      try { localStorage.setItem("atlas.sugs", JSON.stringify(sugs)); } catch (err) {}
      render();
      toast("¡Gracias! Tu sugerencia fue registrada.");
    });
  });

  $("#q").addEventListener("input", function (e) {
    state.q = e.target.value;
    if (state.view !== "home") state.view = "home";
    state.vol = null;
    render();
  });

  document.addEventListener("keydown", function (e) {
    if ($("#wl").classList.contains("is-on")) {
      if (e.key === "Escape" && !$("#wl").classList.contains("is-first")) closeWelcome();
      return;
    }
    if (e.key === "/" && document.activeElement !== $("#q")) { e.preventDefault(); $("#q").focus(); $("#q").select(); }
    if (e.key === "Escape") {
      if (document.body.classList.contains("nav-open")) closeNav();
      else if ($("#lb").classList.contains("is-on")) closeLB();
      else if (demo.running) stopDemo();
      else if (state.view === "map") goBack();
      else if (state.view !== "home") go("home");
    }
    if (state.view === "map" && !e.target.closest("input")) {
      var i = MAPS.indexOf(byId(state.id));
      if (e.key === "ArrowRight" && MAPS[i + 1]) openMap(MAPS[i + 1].id);
      if (e.key === "ArrowLeft" && MAPS[i - 1]) openMap(MAPS[i - 1].id);
    }
  });

  /* ---------------- volúmenes en la barra lateral ---------------- */
  function renderVols() {
    $("#volList").innerHTML = VOLS.map(function (v) {
      return '<button class="vol" data-vol="' + v.n + '"><i style="background:' + v.color + '"></i><b>' +
        (v.n < 10 ? "0" + v.n : v.n) + '</b><span>' + esc(v.name) + '</span><em>' + volCount(v.n) + '</em></button>';
    }).join("");
  }
  function syncVols() {
    $$(".vol").forEach(function (b) { b.classList.toggle("is-on", state.view === "home" && state.vol === +b.getAttribute("data-vol")); });
  }
  var _render = render;
  render = function () { _render(); syncVols(); };

  /* ===========================================================
     MODO DEMO — recorrido automático con cursor animado
     =========================================================== */
  var demo = { running: false, token: 0, cursor: null };
  var sleep = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };

  function ensureCursor() {
    if (demo.cursor) return demo.cursor;
    var c = document.createElement("div");
    c.className = "dc";
    c.innerHTML = '<svg viewBox="0 0 24 24"><path d="M4 2.5 19.2 11l-6.4 1.9L9.6 19.4z" fill="#ffffff" stroke="#122229" stroke-width="1.3" stroke-linejoin="round"/></svg>';
    c.style.transform = "translate3d(" + (window.innerWidth * 0.55) + "px," + (window.innerHeight * 0.55) + "px,0)";
    document.body.appendChild(c);
    demo.cursor = c;
    return c;
  }

  function cursorXY() {
    var c = demo.cursor; if (!c) return { x: 0, y: 0 };
    var r = c.getBoundingClientRect(); return { x: r.left, y: r.top };
  }

  function mkRipple(x, y) {
    var d = document.createElement("i");
    d.className = "dr";
    d.style.left = "0px"; d.style.top = "0px";
    d.style.transform = "translate(" + x + "px," + y + "px)";
    demo.cursor.appendChild(d);
    setTimeout(function () { d.remove(); }, 620);
  }

  function moveTo(el, cb) {
    return new Promise(function (res) {
      if (!el) return res(false);
      var r = el.getBoundingClientRect();
      if (r.top < 80 || r.bottom > window.innerHeight - 60) {
        el.scrollIntoView({ block: "center", behavior: "smooth" });
        setTimeout(function () { place(); }, 380);
      } else place();
      function place() {
        var rr = el.getBoundingClientRect();
        var x = rr.left + Math.min(rr.width / 2, 160);
        var y = rr.top + rr.height / 2;
        ensureCursor().style.transform = "translate3d(" + x + "px," + y + "px,0)";
        setTimeout(function () { res(true); }, 580);
      }
    });
  }

  function clickEl(el) {
    return moveTo(el).then(function (ok) {
      if (!ok) throw "abort";
      var r = el.getBoundingClientRect();
      var c = cursorXY();
      mkRipple(r.left + Math.min(r.width / 2, 160) - c.x, r.top + r.height / 2 - c.y);
      return sleep(120).then(function () { el.click(); return sleep(160); });
    });
  }

  function typeInto(input, text, tok) {
    input.focus();
    return text.split("").reduce(function (p, ch) {
      return p.then(function () {
        if (tok !== demo.token) throw "abort";
        input.value += ch;
        input.dispatchEvent(new Event("input", { bubbles: true }));
        return sleep(58 + Math.random() * 55);
      });
    }, Promise.resolve());
  }

  function scrollBy(px, ms) {
    var start = window.scrollY, t0 = performance.now();
    var dur = ms || 700;
    return new Promise(function (res) {
      function fr(t) {
        var p = Math.min(1, (t - t0) / dur);
        var e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
        window.scrollTo(0, start + px * e);
        if (p < 1) requestAnimationFrame(fr); else res();
      }
      requestAnimationFrame(fr);
    });
  }

  function resetDemo() {
    state.view = "home"; state.id = null; state.q = ""; state.cat = "all"; state.vol = null;
    $("#q").value = ""; resetViewport(); render();
  }

  function demoCycle(tok) {
    var step = function (ms) { return sleep(ms).then(function () { if (tok !== demo.token) throw "abort"; }); };
    return Promise.resolve()
      .then(function () { resetDemo(); return step(700); })

      // 1 · buscar
      .then(function () { return moveTo($("#q")); })
      .then(function () { return clickEl($("#q")); })
      .then(function () { return step(250); })
      .then(function () { return typeInto($("#q"), "evaluación de la vía aérea", tok); })
      .then(function () { return step(900); })

      // 2 · abrir un mapa
      .then(function () { return clickEl($(".card")); })
      .then(function () { return step(1200); })

      // 3 · acercar
      .then(function () { return clickEl($('[data-zoom="+"]')); })
      .then(function () { return step(420); })
      .then(function () { return clickEl($('[data-zoom="+"]')); })
      .then(function () { return step(1100); })

      // 4 · pantalla completa
      .then(function () { return clickEl($("[data-lightbox]")); })
      .then(function () { return step(900); })
      .then(function () { return clickEl($('[data-lbz="+"]')); })
      .then(function () { return step(1500); })
      .then(function () { closeLB(); return step(700); })

      // 5 · favorito
      .then(function () { return clickEl($('[data-fav-label]')); })
      .then(function () { return step(800); })

      // 6 · atrás, limpiar y otra categoría
      .then(function () { return clickEl($("[data-back]")); })
      .then(function () { return step(800); })
      .then(function () { return clickEl($(".link")); })
      .then(function () { return step(700); })
      .then(function () { return clickEl($('[data-cat="Farmacología"]')); })
      .then(function () { return step(1000); })
      .then(function () { return scrollBy(240, 700); })
      .then(function () { return step(500); })
      .then(function () { return clickEl($$(".card")[1] || $(".card")); })
      .then(function () { return step(1400); })

      // 7 · bonos
      .then(function () { return clickEl($(".back")); })
      .then(function () { return step(600); })
      .then(function () { return clickEl($('[data-nav="bonus"]')); })
      .then(function () { return step(1400); })
      .then(function () { return scrollBy(280, 800); })
      .then(function () { return step(1100); })

      // 8 · volver
      .then(function () { return clickEl($('[data-nav="all"]')); })
      .then(function () { return step(900); })
      .then(function () { return clickEl($('[data-nav="home"]')); })
      .then(function () { return step(800); });
  }

  function loopDemo(tok) {
    if (tok !== demo.token) return;
    demoCycle(tok).then(function () {
      if (tok !== demo.token) return;
      loopDemo(tok);
    }).catch(function (err) {
      if (err !== "abort" && tok === demo.token) {
        console.warn("demo:", err);
        setTimeout(function () { loopDemo(tok); }, 1200);
      }
    });
  }

  function startDemo() {
    if (demo.running) return;
    demo.running = true;
    demo.token++;
    document.body.classList.add("is-demo");
    ensureCursor();
    toast("Recorrido automático · Esc para salir");
    loopDemo(demo.token);
  }

  function stopDemo() {
    demo.running = false;
    demo.token++;
    document.body.classList.remove("is-demo");
    if (demo.cursor) { demo.cursor.remove(); demo.cursor = null; }
  }

  document.addEventListener("keydown", function (e) {
    if ((e.key === "d" || e.key === "D") && !e.target.closest("input") && !demo.running) startDemo();
  });

  /* ---------------- bienvenida / nombre del usuario ---------------- */
  var NAME_KEY = "atlas.name";
  function getName() {
    try { return (localStorage.getItem(NAME_KEY) || "").trim(); } catch (e) { return ""; }
  }
  function initials(name) {
    var p = name.replace(/^\s*(dra?|dr)\.?(\s+|$)/i, "").split(/\s+/).filter(Boolean);
    if (!p.length) p = name.trim().split(/\s+/).filter(Boolean);
    if (!p.length) return "?";
    return (p[0][0] + (p.length > 1 ? p[p.length - 1][0] : "")).toUpperCase();
  }
  function applyName(name) {
    if (!name) return;
    $("#userAv").textContent = initials(name);
    $("#userName").textContent = name;
    $("#userSub").textContent = "Anestesiología";
  }
  function openWelcome(first) {
    var wl = $("#wl");
    wl.classList.toggle("is-first", !!first);
    wl.classList.add("is-on");
    wl.setAttribute("aria-hidden", "false");
    $("#wlName").value = first ? "" : getName();
    setTimeout(function () { $("#wlName").focus(); $("#wlName").select(); }, 60);
  }
  function closeWelcome() {
    $("#wl").classList.remove("is-on");
    $("#wl").setAttribute("aria-hidden", "true");
  }
  $("#wlForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var name = $("#wlName").value.replace(/\s+/g, " ").trim();
    if (!name) { $("#wlName").focus(); return; }
    var first = $("#wl").classList.contains("is-first");
    try { localStorage.setItem(NAME_KEY, name); } catch (err) {}
    applyName(name);
    closeWelcome();
    toast(first ? "¡Hola, " + name.split(" ")[0] + "! Tu biblioteca está lista." : "Nombre actualizado", "ok");
  });
  $("#wlSkip").addEventListener("click", closeWelcome);

  /* ---------------- menú móvil (gaveta) ---------------- */
  function openNav() {
    document.body.classList.add("nav-open");
    $("#menuBtn").setAttribute("aria-expanded", "true");
  }
  function closeNav() {
    if (!document.body.classList.contains("nav-open")) return;
    document.body.classList.remove("nav-open");
    $("#menuBtn").setAttribute("aria-expanded", "false");
  }
  $("#menuBtn").addEventListener("click", openNav);
  $("#sideBd").addEventListener("click", closeNav);
  if (TOUCH) $("#lbHint").textContent = "Pellizca para ampliar · arrastra para mover · toca dos veces para acercar";
  $("#user").addEventListener("click", function () { if (!demo.running) { closeNav(); openWelcome(false); } });

  /* ---------------- app instalable (PWA) ---------------- */
  function setupPWA() {
    if ("serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js").catch(function () {});
    var ios = $("#ios"), ask = null;
    var standalone = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone;
    if (standalone) return;
    // iPadOS se identifica como Mac, pero con pantalla táctil.
    var isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    var can = function (v) { canInstall = v; syncInstall(); };
    if (isIOS) can(true);
    window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); ask = e; can(true); });
    window.addEventListener("appinstalled", function () { can(false); toast("¡App instalada!"); });
    document.addEventListener("click", function (e) {
      if (e.target.closest("[data-install-close]")) { pauseInstall(); return; }
      if (!e.target.closest("[data-install]")) return;
      closeNav();
      if (ask) { ask.prompt(); ask = null; can(false); }
      else { ios.classList.add("is-on"); ios.setAttribute("aria-hidden", "false"); }
    });
    ios.addEventListener("click", function (e) {
      if (e.target !== ios && e.target.id !== "iosOk") return;
      ios.classList.remove("is-on"); ios.setAttribute("aria-hidden", "true");
      if (e.target.id === "iosOk") pauseInstall();
    });
  }

  /* ---------------- arranque ---------------- */
  renderVols();
  render();
  bindLB();
  window.Simulacros.init({
    render: function () { render(); }, toast: toast, esc: esc, volOf: volOf,
    activa: function () { return state.view === "quiz"; }
  });

  var params = new URLSearchParams(location.search);
  // En modo demo (y en el embed, que usa ?demo=1) se mantiene el perfil de ejemplo.
  if (!params.has("demo")) {
    setupPWA();
    if (getName()) applyName(getName());
    else openWelcome(true);
  }
  if (params.has("demo")) setTimeout(startDemo, 900);
  if (params.has("map")) openMap(params.get("map"));
  window.AtlasApp = { startDemo: startDemo, stopDemo: stopDemo, state: state };
})();
