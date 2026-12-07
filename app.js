(() => {
  const MESES = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
  const fechaBonita = (i) => {
    const f = FECHAS[i];
    if (!f) return "";
    const [y, m, d] = f.split("-").map(Number);
    return `${d} de ${MESES[m - 1]} de ${y}`;
  };
  const pie = (i) => PIES[i] || fechaBonita(i);

  // Lista global de fotos (para el visor)
  const todas = [];

  const crearFoto = (i, conPie = true) => {
    const fig = document.createElement("figure");
    fig.className = "photo";
    fig.style.setProperty("--tilt", (Math.random() * 2.4 - 1.2).toFixed(2) + "deg");
    const img = document.createElement("img");
    img.src = `img/thumb/p${String(i).padStart(3, "0")}.jpg`;
    img.loading = "lazy";
    img.decoding = "async";
    img.alt = pie(i) || "Nosotros";
    if (typeof DIMS !== "undefined" && DIMS[i]) { img.width = DIMS[i][0]; img.height = DIMS[i][1]; }
    fig.appendChild(img);
    if (conPie && pie(i)) {
      const cap = document.createElement("figcaption");
      cap.textContent = pie(i);
      fig.appendChild(cap);
    }
    const idx = todas.length;
    todas.push(i);
    fig.addEventListener("click", () => abrir(idx));
    return fig;
  };

  const crearGrid = (fotos, extraClass = "") => {
    const g = document.createElement("div");
    g.className = "grid " + extraClass + (fotos.length > 8 ? " many" : "");
    fotos.forEach((i) => g.appendChild(crearFoto(i)));
    return g;
  };

  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  };

  // ---------- Capítulos ----------
  const historia = document.getElementById("historia");
  CAPITULOS.forEach((c) => {
    const s = el("section", "chapter reveal" + (c.grande ? " big" : ""));
    s.append(el("div", "ch-date", c.fecha), el("div", "ch-place", c.lugar), el("h2", "ch-title", c.titulo), el("p", "ch-text", c.texto));
    if (c.fotos) s.appendChild(crearGrid(c.fotos));
    (c.paradas || []).forEach((p) => {
      const st = el("div", "stop");
      st.append(el("div", "stop-place", p.lugar), el("h3", "stop-title", p.titulo), el("p", "stop-text", p.texto), crearGrid(p.fotos));
      s.appendChild(st);
    });
    historia.appendChild(s);
  });

  // ---------- Secciones extra ----------
  const hands = document.getElementById("hands");
  DE_LA_MANO.forEach((i) => hands.appendChild(crearFoto(i)));
  document.getElementById("extra").replaceWith(crearGrid(MAS_MOMENTOS));
  document.getElementById("cositas").replaceWith(crearGrid(COSITAS, "small"));

  // ---------- Carta ----------
  if (typeof CARTA !== "undefined" && CARTA.trim()) {
    const body = document.querySelector("#carta .letter-body");
    CARTA.trim().split(/\n\s*\n/).forEach((p) => body.appendChild(el("p", "", p.trim())));
    document.getElementById("carta").hidden = false;
  }

  // ---------- Música: Max Richter, On the Nature of Daylight ----------
  // 1) Max Richter · On the Nature of Daylight  2) Def Leppard · When Love And Hate Collide
  const CANCIONES = ["Z01R1c0v_hY", "kJOdVRYKmJU"];
  let cancion = 0;
  const btn = document.getElementById("musicBtn");
  const musica = {
    player: null, listo: false, quiere: false, sonando: false,
    play() { this.quiere = true; btn.hidden = false; if (this.listo) this.player.playVideo(); },
    pause() { this.quiere = false; if (this.listo) this.player.pauseVideo(); },
  };
  btn.addEventListener("click", () => (musica.sonando ? musica.pause() : musica.play()));
  window.onYouTubeIframeAPIReady = () => {
    musica.player = new YT.Player("yt", {
      videoId: CANCIONES[0], width: 200, height: 200,
      playerVars: { autoplay: 0, controls: 0, playsinline: 1 },
      events: {
        onReady: (e) => { musica.listo = true; e.target.setVolume(80); if (musica.quiere) e.target.playVideo(); },
        onStateChange: (e) => {
          if (e.data === YT.PlayerState.ENDED) {
            cancion = (cancion + 1) % CANCIONES.length;
            e.target.loadVideoById(CANCIONES[cancion]);
          }
          musica.sonando = e.data === YT.PlayerState.PLAYING;
          btn.classList.toggle("playing", musica.sonando);
        }
      }
    });
  };
  const yt = document.createElement("script");
  yt.src = "https://www.youtube.com/iframe_api";
  document.head.appendChild(yt);

  // ---------- Sobre de bienvenida ----------
  if (location.hash === "#abierto") { document.getElementById("intro").classList.add("gone"); document.body.classList.remove("locked"); }
  document.getElementById("openBtn").addEventListener("click", () => {
    document.getElementById("intro").classList.add("gone");
    document.body.classList.remove("locked");
    musica.play();
  });

  // ---------- Contador ----------
  const inicio = new Date(INICIO).getTime();
  const $ = (id) => document.getElementById(id);
  const tick = () => {
    let s = Math.max(0, Math.floor((Date.now() - inicio) / 1000));
    const d = Math.floor(s / 86400); s %= 86400;
    const h = Math.floor(s / 3600); s %= 3600;
    const m = Math.floor(s / 60); s %= 60;
    $("c-days").textContent = d.toLocaleString("es-CO");
    $("c-hours").textContent = h;
    $("c-min").textContent = m;
    $("c-sec").textContent = s;
  };
  tick();
  setInterval(tick, 1000);

  // ---------- Aparecer al hacer scroll ----------
  // Solo se animan las secciones más bajas que la pantalla y que aún no se ven;
  // las largas (como Europa) se muestran siempre, para que nunca queden ocultas.
  const mostrarYa = (r) => r.classList.remove("pre");
  const revisar = () => document.querySelectorAll(".reveal.pre").forEach((r) => {
    if (r.getBoundingClientRect().top < innerHeight - 40) mostrarYa(r);
  });
  document.querySelectorAll(".reveal").forEach((r) => {
    if (r.offsetHeight < innerHeight * 0.9 && r.getBoundingClientRect().top > innerHeight) r.classList.add("pre");
  });
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { mostrarYa(e.target); io.unobserve(e.target); } });
    }, { threshold: 0 });
    document.querySelectorAll(".reveal.pre").forEach((r) => io.observe(r));
  }
  addEventListener("scroll", revisar, { passive: true });
  addEventListener("resize", revisar);
  setInterval(revisar, 500); // respaldo por si un navegador no avisa del scroll

  // ---------- Visor de fotos ----------
  const lb = $("lightbox"), lbImg = $("lb-img"), lbCap = $("lb-cap");
  let actual = 0;
  const mostrar = () => {
    const i = todas[actual];
    lbImg.src = `img/full/p${String(i).padStart(3, "0")}.jpg`;
    const partes = [PIES[i], fechaBonita(i)].filter(Boolean);
    lbCap.textContent = [...new Set(partes)].join(" · ");
  };
  function abrir(idx) { actual = idx; mostrar(); lb.hidden = false; document.body.style.overflow = "hidden"; }
  const cerrar = () => { lb.hidden = true; lbImg.src = ""; document.body.style.overflow = ""; };
  const mover = (d) => { actual = (actual + d + todas.length) % todas.length; mostrar(); };
  lb.querySelector(".lb-close").onclick = cerrar;
  lb.querySelector(".lb-prev").onclick = (e) => { e.stopPropagation(); mover(-1); };
  lb.querySelector(".lb-next").onclick = (e) => { e.stopPropagation(); mover(1); };
  lb.addEventListener("click", (e) => { if (e.target === lb) cerrar(); });
  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") cerrar();
    if (e.key === "ArrowRight") mover(1);
    if (e.key === "ArrowLeft") mover(-1);
  });
  let x0 = null;
  lb.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) mover(dx < 0 ? 1 : -1);
    x0 = null;
  });

  // ---------- Mapa ----------
  if (window.L) {
    const map = L.map("map", { scrollWheelZoom: false, worldCopyJump: true }).setView([30, -35], 2);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 18
    }).addTo(map);
    const icon = L.divIcon({ className: "heart-pin", html: "❤", iconSize: [22, 22], iconAnchor: [11, 11] });
    const puntos = LUGARES.map((l) => {
      const src = `img/thumb/p${String(l.f).padStart(3, "0")}.jpg`;
      L.marker(l.c, { icon }).addTo(map).bindPopup(`<img src="${src}" alt=""><br>${l.n}`);
      return l.c;
    });
    const vistas = {
      colombia: L.latLngBounds(LUGARES.filter((l) => l.c[1] < -60).map((l) => l.c)),
      europa: L.latLngBounds(LUGARES.filter((l) => l.c[1] > -20).map((l) => l.c)),
      todo: L.latLngBounds(puntos)
    };
    map.fitBounds(vistas.todo, { padding: [30, 30] });
    document.querySelectorAll(".map-buttons button").forEach((b) => {
      b.addEventListener("click", () => {
        document.querySelectorAll(".map-buttons button").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        map.flyToBounds(vistas[b.dataset.view], { padding: [40, 40], duration: 1.2 });
      });
    });
  }
})();
