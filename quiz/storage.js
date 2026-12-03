/* ===========================================================
   Simulacros — acceso y progreso
   Único archivo del módulo que toca localStorage. En la próxima fase
   se cambia el interior de estas funciones por Supabase; como ya
   devuelven promesas, el resto del código no cambia.
   =========================================================== */
(function () {
  "use strict";

  var ACCESO_KEY = "atlas.simulacros.acceso", PROG_KEY = "atlas.simulacros.progreso";

  /* SOLO PARA PRUEBAS — quitar al conectar Supabase.
     true = abierto para todos, sin candado; false = vuelve el candado. */
  var ABIERTO_PARA_TODOS = true;

  /* SOLO PARA PRUEBAS — quitar al conectar Supabase.
     ?simulacros=1 libera el módulo en este navegador; ?simulacros=0 lo vuelve a bloquear. */
  function accesoDePrueba() {
    if (ABIERTO_PARA_TODOS) return true;
    var p = new URLSearchParams(location.search).get("simulacros");
    if (p === "1") localStorage.setItem(ACCESO_KEY, "1");
    if (p === "0") localStorage.removeItem(ACCESO_KEY);
    return localStorage.getItem(ACCESO_KEY) === "1";
  }

  window.QuizStorage = {
    // → Promise<boolean>
    temAcessoSimulacros: function () {
      return new Promise(function (ok) { ok(accesoDePrueba()); });
    },
    // progreso: { respuestas: { [id de la pregunta]: { ok: boolean, at: fecha } } }
    salvarProgresso: function (progreso) {
      return new Promise(function (ok) { localStorage.setItem(PROG_KEY, JSON.stringify(progreso)); ok(); });
    },
    // → Promise<progreso>
    carregarProgresso: function () {
      return new Promise(function (ok) {
        var p = null;
        try { p = JSON.parse(localStorage.getItem(PROG_KEY)); } catch (e) {}
        ok(p && p.respuestas ? p : { respuestas: {} });
      });
    }
  };
})();
