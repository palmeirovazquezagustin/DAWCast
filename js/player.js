/* =========================================================
   UTILIDADES COMPARTIDAS
   ========================================================= */
const pad2 = (n) => String(n).padStart(2, "0");

const formatTime = (s) => {
  if (!isFinite(s)) return "0:00";
  const m = Math.floor(s / 60);
  const sec = pad2(Math.floor(s % 60));
  return `${m}:${sec}`;
};

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" });

const setFill = (range) => {
  const max = Number(range.max) || 1;
  range.style.setProperty("--fill", `${(range.value / max) * 100}%`);
};

const linkList = (items, cls) =>
  items
    .map((i) => `<a class="${cls}" href="${i.url}" target="_blank" rel="noopener noreferrer">${i.name}</a>`)
    .join("");

// Rellena enlaces de plataformas, redes, correo y año en cualquier página
function fillSiteLinks() {
  document.querySelectorAll("[data-platforms]").forEach((el) => {
    el.innerHTML = linkList(SITE.platforms, "pill pill-accent");
  });
  document.querySelectorAll("[data-socials]").forEach((el) => {
    el.innerHTML = linkList(SITE.social, "pill");
  });
  document.querySelectorAll("[data-email]").forEach((el) => {
    el.href = `mailto:${SITE.email}`;
    el.textContent = SITE.email;
  });
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
}

// Imagen cuadrada del episodio; si no hay o falla, muestra el número
function renderCover(container, ep) {
  container.textContent = "";
  container.classList.remove("placeholder");

  const showNumber = () => {
    container.textContent = pad2(ep.id);
    container.classList.add("placeholder");
  };

  if (!ep.image) return showNumber();

  const img = document.createElement("img");
  img.alt = `Imagen del episodio ${ep.id}`;
  img.addEventListener("error", showNumber);
  img.src = ep.image;
  container.appendChild(img);
}

/* =========================================================
   REPRODUCTOR FIJO (barra inferior)
   Un único <audio> para toda la página. Lo controlan los
   botones de las tarjetas y de la página de episodio.
   ========================================================= */
const Player = (() => {
  const audio = new Audio();
  audio.preload = "none";

  const speeds = [1, 1.25, 1.5, 2, 0.75];
  let speedIndex = 0;
  let current = -1;
  let ui = {};

  const ICON_PLAY = '<svg class="icon-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
  const ICON_PAUSE = '<svg class="icon-pause" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>';
  const ICON_PREV = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6h2v12H6zm3.5 6 8.5 6V6z"/></svg>';
  const ICON_NEXT = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/></svg>';

  function build() {
    const el = document.createElement("div");
    el.className = "sticky-player";
    el.hidden = true;
    el.setAttribute("role", "region");
    el.setAttribute("aria-label", "Reproductor de audio");
    el.innerHTML = `
      <div class="sp-now">
        <div class="cover sp-cover"></div>
        <div class="sp-info">
          <a class="sp-title" href="#"></a>
          <span class="sp-sub"></span>
        </div>
      </div>
      <div class="sp-controls">
        <button class="sp-btn sp-prev" aria-label="Episodio anterior">${ICON_PREV}</button>
        <button class="play-btn sm sp-play" aria-label="Reproducir o pausar">${ICON_PLAY}${ICON_PAUSE}</button>
        <button class="sp-btn sp-next" aria-label="Episodio siguiente">${ICON_NEXT}</button>
      </div>
      <div class="sp-progress">
        <span class="sp-cur">0:00</span>
        <input type="range" class="sp-range" min="0" max="100" step="0.1" value="0" aria-label="Progreso">
        <span class="sp-dur">0:00</span>
      </div>
      <div class="sp-extra">
        <button class="speed-btn" aria-label="Velocidad de reproducción">1x</button>
        <input type="range" class="volume" min="0" max="1" step="0.05" value="1" aria-label="Volumen">
      </div>
    `;
    document.body.appendChild(el);

    ui = {
      el,
      cover: el.querySelector(".sp-cover"),
      title: el.querySelector(".sp-title"),
      sub: el.querySelector(".sp-sub"),
      prev: el.querySelector(".sp-prev"),
      play: el.querySelector(".sp-play"),
      next: el.querySelector(".sp-next"),
      cur: el.querySelector(".sp-cur"),
      dur: el.querySelector(".sp-dur"),
      range: el.querySelector(".sp-range"),
      speed: el.querySelector(".speed-btn"),
      volume: el.querySelector(".volume")
    };
    setFill(ui.volume);
  }

  function notify() {
    document.dispatchEvent(
      new CustomEvent("player:change", { detail: { index: current, playing: !audio.paused } })
    );
  }

  function setMediaSession(ep) {
    if (!("mediaSession" in navigator) || typeof MediaMetadata === "undefined") return;
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: ep.title,
        artist: SITE.name,
        album: SITE.name,
        artwork: ep.image ? [{ src: new URL(ep.image, location.href).href }] : []
      });
    } catch (e) { /* no es crítico */ }
  }

  function load(index, autoplay = true) {
    const ep = episodes[index];
    if (!ep) return;
    current = index;

    audio.src = ep.file;
    audio.defaultPlaybackRate = speeds[speedIndex];
    audio.playbackRate = speeds[speedIndex];

    ui.el.hidden = false;
    document.body.classList.add("has-player");

    ui.title.textContent = ep.title;
    ui.title.href = `episodio.html?ep=${ep.id}`;
    ui.sub.textContent = `EP ${pad2(ep.id)} · ${formatDate(ep.date)}`;
    renderCover(ui.cover, ep);

    ui.prev.disabled = index === 0;
    ui.next.disabled = index === episodes.length - 1;
    ui.range.value = 0;
    ui.range.max = 100;
    setFill(ui.range);
    ui.cur.textContent = "0:00";
    ui.dur.textContent = "0:00";

    setMediaSession(ep);
    if (autoplay) audio.play().catch(() => {});
    notify();
  }

  function toggle(index) {
    if (index === current) {
      audio.paused ? audio.play().catch(() => {}) : audio.pause();
    } else {
      load(index, true);
    }
  }

  function bind() {
    ui.play.addEventListener("click", () => {
      if (current === -1) return;
      audio.paused ? audio.play().catch(() => {}) : audio.pause();
    });

    ui.prev.addEventListener("click", () => {
      // Si ya has avanzado un poco, vuelve al inicio; si no, episodio anterior
      if (audio.currentTime > 3 || current === 0) audio.currentTime = 0;
      else load(current - 1);
    });
    ui.next.addEventListener("click", () => {
      if (current < episodes.length - 1) load(current + 1);
    });

    ui.range.addEventListener("input", () => {
      audio.currentTime = ui.range.value;
      setFill(ui.range);
    });

    ui.speed.addEventListener("click", () => {
      speedIndex = (speedIndex + 1) % speeds.length;
      audio.defaultPlaybackRate = speeds[speedIndex];
      audio.playbackRate = speeds[speedIndex];
      ui.speed.textContent = `${speeds[speedIndex]}x`;
    });

    ui.volume.addEventListener("input", () => {
      audio.volume = ui.volume.value;
      setFill(ui.volume);
    });

    audio.addEventListener("play", () => {
      ui.el.classList.add("playing");
      if ("mediaSession" in navigator) navigator.mediaSession.playbackState = "playing";
      notify();
    });
    audio.addEventListener("pause", () => {
      ui.el.classList.remove("playing");
      if ("mediaSession" in navigator) navigator.mediaSession.playbackState = "paused";
      notify();
    });
    audio.addEventListener("loadedmetadata", () => {
      ui.range.max = audio.duration;
      ui.dur.textContent = formatTime(audio.duration);
      setFill(ui.range);
    });
    audio.addEventListener("timeupdate", () => {
      ui.range.value = audio.currentTime;
      ui.cur.textContent = formatTime(audio.currentTime);
      setFill(ui.range);
    });
    audio.addEventListener("ended", () => {
      if (current < episodes.length - 1) load(current + 1);
      else { ui.el.classList.remove("playing"); notify(); }
    });
    audio.addEventListener("error", () => {
      if (current !== -1) ui.sub.textContent = "No se pudo cargar el audio";
    });

    if ("mediaSession" in navigator) {
      try {
        navigator.mediaSession.setActionHandler("play", () => audio.play());
        navigator.mediaSession.setActionHandler("pause", () => audio.pause());
        navigator.mediaSession.setActionHandler("previoustrack", () => ui.prev.click());
        navigator.mediaSession.setActionHandler("nexttrack", () => ui.next.click());
      } catch (e) { /* no es crítico */ }
    }
  }

  build();
  bind();

  return { toggle, isPlaying: (i) => i === current && !audio.paused };
})();
