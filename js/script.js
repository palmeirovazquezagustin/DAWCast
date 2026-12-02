/* =========================================================
   PORTADA: lista de episodios
   (los datos están en episodes.js y el reproductor en player.js)
   ========================================================= */
const list = document.getElementById("episode-list");

episodes.forEach((ep, i) => {
  const article = document.createElement("article");
  article.className = "episode";
  article.dataset.index = i;
  article.innerHTML = `
    <div class="episode-top">
      <div class="episode-info">
        <div class="episode-meta">
          <span class="badge">EP ${pad2(ep.id)}</span>
          <time datetime="${ep.date}">${formatDate(ep.date)}</time>
        </div>
        <h3><a href="episodio.html?ep=${ep.id}">${ep.title}</a></h3>
      </div>
      <div class="cover"></div>
    </div>
    <p>${ep.description}</p>
    <div class="card-actions">
      <button class="play-btn" aria-label="Reproducir ${ep.title}">
        <svg class="icon-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>
        <svg class="icon-pause" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>
      </button>
      <a class="more" href="episodio.html?ep=${ep.id}">Ver episodio →</a>
    </div>
  `;

  renderCover(article.querySelector(".cover"), ep);
  article.querySelector(".play-btn").addEventListener("click", () => Player.toggle(i));
  list.appendChild(article);
});

// Marca la tarjeta que está sonando
document.addEventListener("player:change", (e) => {
  document.querySelectorAll(".episode").forEach((card) => {
    const active = Number(card.dataset.index) === e.detail.index;
    const playing = active && e.detail.playing;
    card.classList.toggle("playing", playing);
    card.querySelector(".play-btn").setAttribute("aria-label", playing ? "Pausar" : "Reproducir");
  });
});

fillSiteLinks();
