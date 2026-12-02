/* =========================================================
   CONFIGURACIÓN DEL SITIO
   Sustituye los TU_... por tus enlaces reales.
   ========================================================= */
const SITE = {
  name: "DAW Cast",
  email: "dawcastpodcast@gmail.com",

  // Plataformas de escucha (se muestran en portada y en cada episodio)
  platforms: [
    { key: "spotify", name: "Spotify", url: "https://open.spotify.com/show/TU_ID" },
    { key: "ivoox",   name: "iVoox",   url: "https://www.ivoox.com/TU_PODCAST" }
  ],

  // Redes sociales
  social: [
    { name: "Mastodon",  url: "https://mastodon.social/@TU_USUARIO" },
    { name: "Instagram", url: "https://www.instagram.com/TU_USUARIO" },
    { name: "Bluesky",   url: "https://bsky.app/profile/TU_USUARIO.bsky.social" },
    { name: "TikTok",    url: "https://www.tiktok.com/@TU_USUARIO" }
  ]
};

/* =========================================================
   EPISODIOS
   - Añade los nuevos AL FINAL de la lista (el número de episodio
     y la URL de su página dependen de la posición).
   - Los mp3 van en /audio y las imágenes en /img.
   - "links" es opcional: enlace propio del episodio en cada
     plataforma. Si no lo pones, se usa el enlace general.
       links: { spotify: "https://open.spotify.com/episode/...",
                ivoox:   "https://www.ivoox.com/..." }
   ========================================================= */
const episodes = [
  {
    title: "¿Qué es el ciclo de DAW?",
    description: "Visión general: duración, salidas profesionales y cómo está organizado el ciclo.",
    notes: [
      "A quién va dirigido el ciclo de Desarrollo de Aplicaciones Web",
      "Cómo se reparten los módulos entre primero y segundo",
      "Salidas profesionales y posibilidad de seguir estudiando"
    ],
    file: "audio/episodio-01.mp3",
    image: "img/episodio-01.jpg",
    date: "2026-09-15"
  },
  {
    title: "Programación: la base de todo",
    description: "Lógica, POO y por qué conviene dominar bien esta asignatura desde el primer día.",
    notes: [
      "Pensar con lógica antes de escribir código",
      "Programación orientada a objetos explicada con ejemplos",
      "Consejos para no atascarse en los primeros meses"
    ],
    file: "audio/episodio-02.mp3",
    image: "img/episodio-02.jpg",
    date: "2026-09-29"
  },
  {
    title: "Lenguajes de marcas y sistemas de gestión",
    description: "HTML, XML, JSON y el primer contacto con la web.",
    notes: [
      "HTML semántico y por qué importa",
      "XML y JSON: para qué sirve cada uno",
      "Primer contacto con los sistemas de gestión empresarial"
    ],
    file: "audio/episodio-03.mp3",
    image: "img/episodio-03.jpg",
    date: "2026-10-13"
  },
  {
    title: "Bases de datos",
    description: "Modelo relacional, SQL y cuándo usar bases de datos NoSQL.",
    notes: [
      "Del modelo entidad-relación a las tablas",
      "Consultas SQL básicas y avanzadas",
      "Cuándo tiene sentido una base de datos NoSQL"
    ],
    file: "audio/episodio-04.mp3",
    image: "img/episodio-04.jpg",
    date: "2026-10-27"
  },
  {
    title: "Desarrollo web en entorno cliente",
    description: "JavaScript, el DOM, fetch y frameworks de frontend.",
    notes: [
      "JavaScript moderno y el DOM",
      "Peticiones con fetch y trabajo con APIs",
      "Una primera mirada a los frameworks de frontend"
    ],
    file: "audio/episodio-05.mp3",
    image: "img/episodio-05.jpg",
    date: "2026-11-10"
  }
];

// Numera los episodios automáticamente (1, 2, 3...)
episodes.forEach((ep, i) => { ep.id = i + 1; });
