//aviso del mediodia, solo funciona en la app guardada en la pantalla de inicio
(() => {
  //aqui va el link del worker de cloudflare, vacio = avisos apagados
  const SERVIDOR = "https://adviento.gabrielrauseo1110.workers.dev";

  const instalada = navigator.standalone === true || matchMedia("(display-mode: standalone)").matches;
  if (!SERVIDOR || !instalada || !("serviceWorker" in navigator) || !("PushManager" in window)) return;

  let registro = null, clave = null, sub = null, enviado = "";

  const aBytes = t => Uint8Array.from(atob(t.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0));

  function abiertos() {
    try { return JSON.parse(localStorage.getItem("adviento2026-v3-vistos")) || []; } catch (e) { return []; }
  }

  //le cuenta al servidor que dias ya se abrieron
  function sincronizar() {
    if (!sub) return;
    const cuerpo = JSON.stringify({ sub, vistos: abiertos() });
    if (cuerpo === enviado) return;
    fetch(SERVIDOR + "/guardar", { method: "POST", headers: { "Content-Type": "application/json" }, body: cuerpo, keepalive: true })
      .then(r => { if (r.ok) enviado = cuerpo; })
      .catch(() => {});
  }

  function suscribir() {
    if (!registro || !clave || sub) return;
    registro.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: aBytes(clave) })
      .then(s => { sub = s.toJSON(); sincronizar(); })
      .catch(() => {});
  }

  navigator.serviceWorker.register("sw.js")
    .then(() => navigator.serviceWorker.ready)
    .then(async r => {
      registro = r;
      clave = (await (await fetch(SERVIDOR + "/clave")).json()).clave;
      const ya = await r.pushManager.getSubscription();
      if (ya) { sub = ya.toJSON(); sincronizar(); }
      else if (Notification.permission === "granted") suscribir();
    })
    .catch(() => {});

  //el iphone solo deja pedir permiso despues de un toque, se usa el boton comenzar
  document.addEventListener("click", e => {
    if (e.target.closest("#comenzar")) suscribir();
    if (e.target.closest(".casilla")) setTimeout(sincronizar, 300);
  }, true);
  document.addEventListener("visibilitychange", sincronizar);
})();
