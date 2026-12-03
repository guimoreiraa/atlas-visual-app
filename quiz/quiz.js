/* ===========================================================
   Simulacros — pantallas
   El acceso y el progreso pasan siempre por quiz/storage.js.
   =========================================================== */
(function () {
  "use strict";

  var OFFER_URL = "";          // ← pega aquí el enlace de la página de oferta
  var PRECIO = "US$ 27";
  var EXAMEN_N = 50;           // preguntas por examen (si hay menos, usa todas)

  var S = window.QuizStorage;
  var app;                     // { render, toast, esc, volOf, activa } — lo entrega app.js
  var acceso = false, preguntas = null, progreso = { respuestas: {} }, carga = null, fallo = false;
  var pantalla = "inicio";     // inicio | estudio | examen | nota | resultados
  var ses = null;              // sesión actual: { qs, r, i, gratis, t0, seg }
  var nExamen = EXAMEN_N, confirmar = "";

  var LETRAS = ["A", "B", "C", "D"];
  var IC = {
    lock: '<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9.5" rx="2"/><path d="M8 11V7.5a4 4 0 0 1 8 0V11"/></svg>',
    libro: '<svg viewBox="0 0 24 24"><path d="M12 6.5C10 5 7 4.5 3.5 4.5v13.5c3.5 0 6.5.5 8.5 2 2-1.5 5-2 8.5-2V4.5C17 4.5 14 5 12 6.5z"/><path d="M12 6.5V20"/></svg>',
    reloj: '<svg viewBox="0 0 24 24"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9.5 2.5h5"/></svg>',
    barras: '<svg viewBox="0 0 24 24"><path d="M5 20v-7M12 20V5M19 20v-10"/></svg>',
    mapa: '<svg viewBox="0 0 24 24"><path d="m3 6.5 6-2.5 6 2.5 6-2.5v13.5l-6 2.5-6-2.5-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/></svg>',
    back: '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>'
  };

  /* ---------------- datos ---------------- */
  function cargar() {
    if (!carga) {
      fallo = false;
      carga = Promise.all([
        fetch("quiz/questoes.json").then(function (r) { if (!r.ok) throw r.status; return r.json(); }),
        S.carregarProgresso()
      ]).then(function (x) { preguntas = x[0].questoes; progreso = x[1]; })
        .catch(function (e) { carga = null; fallo = true; throw e; });
    }
    return carga;
  }
  function guardar() {
    S.salvarProgresso(progreso).catch(function () { app.toast("No se pudo guardar tu progreso"); });
  }
  function anotar(q, elegida) { progreso.respuestas[q.id] = { ok: elegida === q.correta, at: Date.now() }; }
  function mezclar(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function pct(ok, n) { return n ? Math.round(ok / n * 100) : 0; }
  function aciertos() { return ses.qs.filter(function (q, i) { return ses.r[i] === q.correta; }).length; }
  function contestadas() { return ses.r.filter(function (x) { return x !== null; }).length; }
  function segundos() { return Math.floor((Date.now() - ses.t0) / 1000); }
  function hora(s) {
    var p = function (n) { return n < 10 ? "0" + n : n; }, h = Math.floor(s / 3600);
    return (h ? h + ":" : "") + p(Math.floor(s / 60) % 60) + ":" + p(s % 60);
  }
  function enExamen() { return pantalla === "examen" && !!ses; }

  /* ---------------- piezas ---------------- */
  function btn(accion, texto, clase, val) {
    return '<button class="btn ' + (clase || "btn-primary") + '" type="button" data-qz="' + accion + '"' +
      (val === undefined ? "" : ' data-val="' + val + '"') + '>' + texto + '</button>';
  }
  function ofertaHTML() {
    return OFFER_URL
      ? '<a class="btn btn-primary" href="' + app.esc(OFFER_URL) + '" target="_blank" rel="noopener">Desbloquear</a>'
      : btn("oferta", "Desbloquear");
  }
  function cabecera(titulo, sub, texto) {
    return '<div class="sec-h"><div><h2>' + titulo + (sub ? '<span>' + sub + '</span>' : "") + '</h2>' + (texto ? '<p>' + texto + '</p>' : "") + '</div></div>';
  }
  function volver() { return '<button class="back" type="button" data-qz="inicio">' + IC.back + 'Simulacros</button>'; }
  function opciones(q, elegida, corregir) {
    return '<div class="qz-ops">' + q.alternativas.map(function (t, i) {
      var c = "qz-op", nota = "";
      if (corregir && i === q.correta) { c += " is-ok"; nota = "Correcta"; }
      else if (corregir && i === elegida) { c += " is-no"; nota = "Tu respuesta"; }
      else if (!corregir && i === elegida) c += " is-sel";
      return '<button class="' + c + '" type="button"' + (corregir ? " disabled" : ' data-qz="responder" data-val="' + i + '" aria-pressed="' + (i === elegida) + '"') + '>' +
        '<b>' + LETRAS[i] + '</b><span>' + app.esc(t) + '</span>' + (nota ? '<em>' + nota + '</em>' : "") + '</button>';
    }).join("") + '</div>';
  }
  function correccion(q, elegida) {
    var ok = elegida === q.correta;
    return '<div class="qz-fb ' + (ok ? "is-ok" : "is-no") + '" id="qzFb"><b>' +
      (ok ? "¡Correcto!" : (elegida === null ? "Sin responder" : "Incorrecto") + " · La correcta es la " + LETRAS[q.correta]) + '</b>' +
      '<p>' + app.esc(q.explicacion) + '</p>' +
      '<button class="btn btn-line" type="button" data-card="' + q.mapaId + '">' + IC.mapa + 'Ver mapa relacionado</button></div>';
  }
  function etiqueta(q) {
    var v = app.volOf(q.volume);
    return '<span class="dt-vol"><i style="background:' + v.color + '"></i>' + app.esc(v.name) + ' · ' + app.esc(q.tema) + '</span>';
  }
  function avance(n, total) { return '<div class="qz-bar"><i style="width:' + pct(n, total) + '%"></i></div>'; }

  /* ---------------- pantallas ---------------- */
  function bloqueadoHTML() {
    return cabecera("Simulacros") +
      '<div class="sug-card qz-col qz-lock"><span class="bono-ic">' + IC.lock + '</span>' +
        '<h3>Pon a prueba lo que repasaste</h3>' +
        '<p>Preguntas de anestesiología con explicación y enlace a su mapa mental. Practica a tu ritmo, haz exámenes con cronómetro y descubre qué temas reforzar.</p>' +
        '<strong class="qz-precio">' + PRECIO + '</strong>' +
        '<div class="qz-acc">' + ofertaHTML() + btn("gratis", "Prueba 5 preguntas gratis", "btn-soft") + '</div></div>';
  }

  function inicioHTML() {
    var total = preguntas.length, n = Math.min(nExamen, total);
    var tam = [10, 25, EXAMEN_N].filter(function (x) { return x < total && x < EXAMEN_N; }).concat(Math.min(EXAMEN_N, total));
    var hechas = preguntas.filter(function (q) { return progreso.respuestas[q.id]; }).length;
    var tarjeta = function (ic, t, p, extra) {
      return '<article class="bono"><span class="bono-ic">' + ic + '</span><h3>' + t + '</h3><p>' + p + '</p><div class="qz-pie">' + extra + '</div></article>';
    };
    return cabecera("Simulacros", total + " preguntas", "Elige cómo quieres practicar hoy.") +
      '<div class="bono-grid qz-hub">' +
        tarjeta(IC.libro, "Modo estudio", "Una pregunta por vez, con la respuesta y la explicación al momento.", btn("estudio", "Empezar a estudiar")) +
        tarjeta(IC.reloj, "Modo examen", "Preguntas al azar con cronómetro. La corrección aparece al final.",
          '<div class="qz-tam">' + tam.map(function (x) {
            return '<button class="chip' + (x === n ? " is-on" : "") + '" type="button" data-qz="tam" data-val="' + x + '">' + x + ' preguntas</button>';
          }).join("") + '</div>' + btn("examen", "Comenzar examen")) +
        tarjeta(IC.barras, "Mis resultados", hechas ? "Respondiste " + hechas + " de " + total + " preguntas." : "Tu avance por volumen y por tema aparecerá aquí.", btn("resultados", "Ver resultados", "btn-soft")) +
      '</div>';
  }

  function estudioHTML() {
    var n = ses.qs.length;
    if (ses.i >= n) {
      return cabecera(ses.gratis ? "Terminaste la prueba gratis" : "Terminaste la ronda") +
        '<div class="sug-card qz-col qz-lock"><strong class="qz-precio">' + aciertos() + ' de ' + n + '</strong><p>respuestas correctas</p>' +
        (ses.gratis
          ? '<p>Desbloquea todas las preguntas, el modo examen y tus resultados por tema por ' + PRECIO + '.</p><div class="qz-acc">' + ofertaHTML() + btn("inicio", "Volver", "btn-soft") + '</div>'
          : '<div class="qz-acc">' + btn("estudio", "Otra ronda") + btn("resultados", "Ver resultados", "btn-soft") + '</div>') + '</div>';
    }
    var q = ses.qs[ses.i], r = ses.r[ses.i], hecha = r !== null;
    return '<div class="qz-col"><div class="dt-top">' + volver() + '<span class="qz-n">Pregunta ' + (ses.i + 1) + ' de ' + n + '</span></div>' + avance(ses.i + (hecha ? 1 : 0), n) +
      '<div class="sug-card">' + etiqueta(q) + '<h3 class="qz-q">' + app.esc(q.enunciado) + '</h3>' + opciones(q, r, hecha) +
      (hecha ? correccion(q, r) + '<div class="qz-nav">' + btn("seguir", ses.i + 1 < n ? "Siguiente pregunta" : "Ver resumen") + '</div>' : "") + '</div></div>';
  }

  function examenHTML() {
    var n = ses.qs.length, q = ses.qs[ses.i], faltan = n - contestadas();
    return '<div class="qz-col"><div class="dt-top"><span class="qz-n">Pregunta ' + (ses.i + 1) + ' de ' + n + '</span>' +
      '<span class="qz-reloj">' + IC.reloj + '<b id="qzReloj">' + hora(segundos()) + '</b></span></div>' + avance(contestadas(), n) +
      '<div class="sug-card">' + etiqueta(q) + '<h3 class="qz-q">' + app.esc(q.enunciado) + '</h3>' + opciones(q, ses.r[ses.i], false) +
      '<div class="qz-nav">' + (ses.i ? btn("mover", "Anterior", "btn-line", -1) : "") +
        (ses.i + 1 < n ? btn("mover", "Siguiente", "btn-primary", 1) : btn("terminar", "Terminar examen")) + '</div></div>' +
      (confirmar === "terminar"
        ? '<div class="qz-conf" id="qzConf"><span>' + (faltan ? (faltan === 1 ? "Te falta 1 pregunta" : "Te faltan " + faltan + " preguntas") + " por responder. " : "") + '¿Terminar el examen?</span>' +
          btn("finalizar", "Sí, terminar") + (faltan ? btn("pendiente", "Ir a la pendiente", "btn-line") : btn("cancelar", "Seguir", "btn-line")) + '</div>'
        : (ses.i + 1 < n ? '<button class="link qz-fin" type="button" data-qz="terminar">Terminar examen</button>' : "")) + '</div>';
  }

  function notaHTML() {
    var n = ses.qs.length, ok = aciertos();
    return '<div class="qz-col">' + volver() + cabecera("Resultado del examen") +
      '<div class="qz-nota"><div><b>' + (ok / n * 10).toFixed(1).replace(".", ",") + '</b><span>Nota sobre 10</span></div>' +
        '<div><b>' + pct(ok, n) + ' %</b><span>' + ok + ' de ' + n + ' correctas</span></div>' +
        '<div><b>' + hora(ses.seg) + '</b><span>Tiempo</span></div></div>' +
      cabecera("Revisión") +
      ses.qs.map(function (q, i) {
        return '<div class="sug-card qz-rev">' + etiqueta(q) + '<h3 class="qz-q">' + (i + 1) + '. ' + app.esc(q.enunciado) + '</h3>' +
          opciones(q, ses.r[i], true) + correccion(q, ses.r[i]) + '</div>';
      }).join("") + '</div>';
  }

  // Cuenta la última respuesta de cada pregunta.
  function agrupar(campo) {
    var g = {};
    preguntas.forEach(function (q) {
      var r = progreso.respuestas[q.id]; if (!r) return;
      var k = q[campo], x = g[k] || (g[k] = { k: k, n: 0, ok: 0 });
      x.n++; if (r.ok) x.ok++;
    });
    return Object.keys(g).map(function (k) { return g[k]; });
  }
  function resultadosHTML() {
    var temas = agrupar("tema").sort(function (a, b) { return a.ok / a.n - b.ok / b.n || b.n - a.n; });
    var vols = agrupar("volume").sort(function (a, b) { return a.k - b.k; });
    if (!temas.length) {
      return volver() + cabecera("Mis resultados") + '<div class="empty">' + IC.barras + '<b>Todavía no respondiste preguntas</b><span>Haz una ronda de estudio o un examen para ver tu avance.</span></div>';
    }
    var fila = function (x, nombre) {
      return '<div class="qz-fila"><span>' + app.esc(nombre) + '</span><em>' + x.ok + ' de ' + x.n + ' · ' + pct(x.ok, x.n) + ' %</em>' + avance(x.ok, x.n) + '</div>';
    };
    var flojos = temas.filter(function (x) { return x.ok < x.n; }).slice(0, 3);
    return volver() + cabecera("Mis resultados", "", "Cuenta tu última respuesta en cada pregunta.") +
      '<div class="sug-list qz-flojos"><b>Puntos flojos</b>' +
        (flojos.length ? flojos.map(function (x) {
          return '<div class="sug-it"><div><strong>' + app.esc(x.k) + '</strong><span>' + pct(x.ok, x.n) + ' % de aciertos</span></div>' +
            '<button class="btn btn-line" type="button" data-cat="' + app.esc(x.k) + '">' + IC.mapa + 'Ver mapas</button></div>';
        }).join("") : '<p>Ninguno por ahora: acertaste todo lo que respondiste.</p>') + '</div>' +
      '<div class="qz-cols"><div class="sug-card"><h3>Por volumen</h3>' + vols.map(function (x) { return fila(x, (x.k < 10 ? "0" + x.k : x.k) + " · " + app.volOf(x.k).name); }).join("") + '</div>' +
      '<div class="sug-card"><h3>Por tema</h3>' + temas.map(function (x) { return fila(x, x.k); }).join("") + '</div></div>' +
      (confirmar === "borrar"
        ? '<div class="qz-conf" id="qzConf"><span>Se borrarán todos tus resultados. ¿Continuar?</span>' + btn("borrar", "Sí, borrar") + btn("cancelar", "Cancelar", "btn-line") + '</div>'
        : '<button class="link qz-fin" type="button" data-qz="pedirBorrar">Reiniciar mi progreso</button>');
  }

  function html() {
    if (!acceso && !(ses && ses.gratis)) return bloqueadoHTML();
    if (fallo) return cabecera("Simulacros") + '<div class="empty"><b>No se pudieron cargar las preguntas</b><span>Revisa tu conexión e inténtalo de nuevo.</span>' + btn("reintentar", "Reintentar") + '</div>';
    if (!preguntas) return cabecera("Simulacros") + '<div class="empty"><span>Cargando preguntas…</span></div>';
    return { estudio: estudioHTML, examen: examenHTML, nota: notaHTML, resultados: resultadosHTML, inicio: inicioHTML }[pantalla]();
  }

  /* ---------------- acciones ---------------- */
  function pintar(arriba) { if (!app.activa()) return; app.render(); if (arriba) window.scrollTo(0, 0); }
  function ir(p) { pantalla = p; confirmar = ""; pintar(true); }
  function empezar(p, qs, gratis) {
    ses = { qs: qs, r: qs.map(function () { return null; }), i: 0, gratis: !!gratis, t0: Date.now(), seg: 0 };
    ir(p);
  }
  function verConfirmacion(k) {
    confirmar = k; pintar();
    document.getElementById("qzConf").scrollIntoView({ block: "nearest" });
  }

  var ACC = {
    oferta: function () { app.toast("La oferta estará disponible muy pronto"); },
    gratis: function () {
      cargar().then(function () { empezar("estudio", preguntas.filter(function (q) { return q.gratis; }), true); })
        .catch(function () { app.toast("No se pudieron cargar las preguntas"); });
    },
    reintentar: function () { entrar(); pintar(); },
    inicio: function () { ses = null; ir("inicio"); },
    estudio: function () { empezar("estudio", mezclar(preguntas)); },
    tam: function (v) { nExamen = v; pintar(); },
    examen: function () { empezar("examen", mezclar(preguntas).slice(0, nExamen)); },
    resultados: function () { ses = null; ir("resultados"); },
    responder: function (v) {
      ses.r[ses.i] = v;
      if (pantalla === "estudio") { anotar(ses.qs[ses.i], v); guardar(); }
      pintar();
      var fb = document.getElementById("qzFb");
      if (fb) fb.parentNode.lastElementChild.scrollIntoView({ block: "nearest", behavior: "smooth" });
    },
    seguir: function () { ses.i++; pintar(true); },
    mover: function (v) { ses.i += v; confirmar = ""; pintar(true); },
    terminar: function () { verConfirmacion("terminar"); },
    pendiente: function () { ses.i = ses.r.indexOf(null); confirmar = ""; pintar(true); },
    cancelar: function () { confirmar = ""; pintar(); },
    finalizar: function () {
      ses.seg = segundos();
      ses.qs.forEach(function (q, i) { if (ses.r[i] !== null) anotar(q, ses.r[i]); });
      guardar(); ir("nota");
    },
    pedirBorrar: function () { verConfirmacion("borrar"); },
    borrar: function () { progreso = { respuestas: {} }; guardar(); confirmar = ""; app.toast("Progreso reiniciado"); pintar(true); }
  };
  document.addEventListener("click", function (e) {
    var el = e.target.closest("[data-qz]");
    if (el) ACC[el.getAttribute("data-qz")](+el.getAttribute("data-val"));
  });

  setInterval(function () {
    var el = document.getElementById("qzReloj");
    if (el && enExamen()) el.textContent = hora(segundos());
  }, 1000);

  /* ---------------- conexión con app.js ---------------- */
  // Al entrar desde el menú se vuelve al inicio del módulo, salvo que haya un examen en curso.
  function entrar() {
    if (!enExamen()) { ses = null; pantalla = "inicio"; confirmar = ""; }
    if (acceso) cargar().then(function () { pintar(); }, function () { pintar(); });
  }
  window.Simulacros = {
    html: html,
    entrar: entrar,
    init: function (api) {
      app = api;
      S.temAcessoSimulacros().catch(function () { return false; }).then(function (si) {
        acceso = si;
        document.getElementById("quizLock").hidden = si;
        if (app.activa()) { entrar(); pintar(); }
      });
    }
  };
})();
