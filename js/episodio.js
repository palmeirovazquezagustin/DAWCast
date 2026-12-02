/* =========================================================
   PÁGINA DE EPISODIO: episodio.html?ep=3
   ========================================================= */
const root = document.getElementById("episode-detail");
const epId = Number(new URLSearchParams(location.search).get("ep")) || 1;
const epIndex = episodes.findIndex((e) => e.id === epId);

if (epIndex === -1) {
  document.title = `Episodio no encontrado · ${SITE.name}`;
  root.innerHTML = `
    <h1>Episodio no encontrado</h1>
    <p class="lead">Ese episodio no existe todavía.</p>
    <a class="btn" href="index.html#episodios">Ver todos los episodios</a>
  `;
} else {
  const ep = episodes[epIndex];
  const prev = episodes[epIndex - 1];
  const next = episodes[epIndex + 1];

  document.title = `${ep.title} · ${SITE.name}`;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.content = ep.description;

  // Enlaces a plataformas: el del episodio si existe, si no el general
  const platforms = SITE.platforms.map((p) => ({
    name: p.name,
    url: (ep.links && ep.links[p.key]) || p.url
  }));

  const notes = (ep.notes || []).map((n) => `<li>${n}</li>`).join("");

  root.innerHTML = `
    <a class="back" href="index.html#episodios">← Todos los episodios</a>

    <div class="detail-head">
      <div class="detail-info">
        <div class="episode-meta">
          <span class="badge">EP ${pad2(ep.id)}</span>
          <time datetime="${ep.date}">${formatDate(ep.date)}</time>
        </div>
        <h1>${ep.title}</h1>
        <p class="lead">${ep.description}</p>
        <div class="detail-actions">
          <button class="btn play-main" type="button">▶ Escuchar episodio</button>
        </div>
      </div>
      <div class="cover cover-lg"></div>
    </div>

    <h2>También en</h2>
    <div class="pills">${linkList(platforms, "pill pill-accent")}</div>

    ${notes ? `<h2>Notas del episodio</h2><ul class="notes">${notes}</ul>` : ""}

    <nav class="pager" aria-label="Navegación entre episodios">
      ${prev ? `<a href="episodio.html?ep=${prev.id}">← ${prev.title}</a>` : "<span></span>"}
      ${next ? `<a href="episodio.html?ep=${next.id}">${next.title} →</a>` : "<span></span>"}
    </nav>
  `;

  renderCover(root.querySelector(".cover"), ep);

  const playBtn = root.querySelector(".play-main");
  playBtn.addEventListener("click", () => Player.toggle(epIndex));

  document.addEventListener("player:change", (e) => {
    const playing = e.detail.index === epIndex && e.detail.playing;
    playBtn.textContent = playing ? "⏸ Pausar" : "▶ Escuchar episodio";
  });
}

fillSiteLinks();
