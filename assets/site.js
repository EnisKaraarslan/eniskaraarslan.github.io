/* Sayfaları data/content.js içeriğinden üretir, dili değiştirir, yayınları ORCID'den çeker. */
(() => {
  const S = window.SITE;
  const page = document.body.dataset.page || "home";
  const app = document.getElementById("app");

  const UI = {
    tr: {
      nav: { home: "Ana sayfa", publications: "Yayınlar", projects: "Projeler", teaching: "Dersler", hobbies: "Hobiler" },
      about: "Hakkımda", interests: "Araştırma alanları", allPubs: "Tüm yayınlar",
      positions: "Görevler", education: "Eğitim", email: "E-posta",
      pubsIntro: "Bu liste ORCID kaydımdan canlı olarak yüklenir.",
      loading: "Yayınlar ORCID'den yükleniyor…",
      orcidFail: "ORCID'e şu anda ulaşılamadı. Aşağıda seçilmiş yayınlar gösteriliyor; tam liste için ORCID sayfama bakabilirsiniz.",
      search: "Başlıkta ya da dergide ara", all: "Tümü", none: "Bu ölçütlere uyan yayın yok.",
      count: n => `${n} yayın`, noYear: "Tarihsiz",
      ug: "Lisans", gr: "Lisansüstü", selected: "Seçilmiş yayınlar",
      footer: "Tam yayın listesi ORCID'den otomatik güncellenir.", switchTo: "EN", switchLabel: "Switch to English",
      types: { "journal-article": "Makale", "conference-paper": "Bildiri", "book-chapter": "Kitap bölümü", "book": "Kitap", "other": "Diğer" }
    },
    en: {
      nav: { home: "Home", publications: "Publications", projects: "Projects", teaching: "Teaching", hobbies: "Hobbies" },
      about: "About", interests: "Research interests", allPubs: "All publications",
      positions: "Positions", education: "Education", email: "E-mail",
      pubsIntro: "This list is loaded live from my ORCID record.",
      loading: "Loading publications from ORCID…",
      orcidFail: "ORCID could not be reached right now. Selected publications are shown below; see my ORCID page for the full list.",
      search: "Search in title or venue", all: "All", none: "No publications match these filters.",
      count: n => `${n} publication${n === 1 ? "" : "s"}`, noYear: "Undated",
      ug: "Undergraduate", gr: "Graduate", selected: "Selected Publications",
      footer: "The full publication list is updated automatically from ORCID.", switchTo: "TR", switchLabel: "Türkçeye geç",
      types: { "journal-article": "Journal article", "conference-paper": "Conference paper", "book-chapter": "Book chapter", "book": "Book", "other": "Other" }
    }
  };

  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch { /* tercih saklanamadı */ } }
  };
  let lang = new URLSearchParams(location.search).get("lang") || store.get("lang") ||
    ((navigator.language || "en").toLowerCase().startsWith("tr") ? "tr" : "en");
  if (!UI[lang]) lang = "en";

  const t = o => (o && typeof o === "object") ? (o[lang] ?? o.en ?? "") : (o ?? "");
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const safeUrl = u => /^https?:\/\//i.test(u || "") ? u : "";
  const PAGES = { home: "index.html", publications: "publications.html", projects: "projects.html", teaching: "teaching.html", hobbies: "hobbies.html" };

  /* ---------- ORCID ---------- */
  const KNOWN = ["journal-article", "conference-paper", "book-chapter", "book"];
  let works = null, worksError = false, worksPromise = null;

  function parseWorks(data) {
    return (data.group || []).map(g => {
      const s = (g["work-summary"] || [])[0] || {};
      const ids = (s["external-ids"] || {})["external-id"] || [];
      const doi = (ids.find(x => x["external-id-type"] === "doi") || {})["external-id-value"];
      const idUrl = ((ids[0] || {})["external-id-url"] || {}).value;
      const type = KNOWN.includes(s.type) ? s.type : "other";
      return {
        title: ((s.title || {}).title || {}).value || "",
        venue: (s["journal-title"] || {}).value || "",
        year: Number(((s["publication-date"] || {}).year || {}).value) || 0,
        type,
        url: safeUrl(doi ? "https://doi.org/" + doi.replace(/^https?:\/\/(dx\.)?doi\.org\//i, "") : ((s.url || {}).value || idUrl))
      };
    }).filter(w => w.title).sort((a, b) => b.year - a.year || a.title.localeCompare(b.title));
  }

  function loadWorks() {
    if (worksPromise) return worksPromise;
    worksPromise = fetch(`https://pub.orcid.org/v3.0/${S.orcid}/works`, { headers: { Accept: "application/json" } })
      .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(d => { works = parseWorks(d); if (!works.length) throw new Error("empty"); })
      .catch(() => { worksError = true; works = null; });
    return worksPromise;
  }

  /* ---------- parçalar ---------- */
  const pubItem = w => `<li class="pub">
      <span class="pub-year">${w.year || ""}</span>
      <div><p class="pub-title">${w.url ? `<a href="${esc(w.url)}" target="_blank" rel="noopener">${esc(w.title)}</a>` : esc(w.title)}</p>
      <p class="pub-meta">${w.authors ? esc(w.authors.replace(/\.$/, "")) + ". " : ""}${esc(w.venue)}${w.type ? `<span class="badge">${esc(UI[lang].types[w.type])}</span>` : ""}</p></div></li>`;
  const selectedPubs = () => S.selected.map(p => ({ ...p, url: p.doi ? "https://doi.org/" + p.doi : "", type: "" }));
  const timeline = rows => `<ul class="timeline">${rows.map(r => `<li><span class="when">${esc(r.years)}</span><span>${esc(t(r))}</span></li>`).join("")}</ul>`;
  const initials = S.name.split(/\s+/).map(x => x[0]).join("").slice(0, 2);

  function header() {
    const u = UI[lang];
    return `<header class="site-header"><div class="wrap">
      <a class="brand" href="index.html">${esc(S.name)}</a>
      <nav aria-label="Main">${Object.keys(PAGES).map(k => `<a href="${PAGES[k]}"${k === page ? ' aria-current="page"' : ""}>${esc(u.nav[k])}</a>`).join("")}</nav>
      <button id="lang" class="lang" aria-label="${esc(u.switchLabel)}">${u.switchTo}</button>
    </div></header>`;
  }
  const footer = () => `<footer class="site-footer"><div class="wrap">© ${new Date().getFullYear()} ${esc(S.name)} · ${esc(UI[lang].footer)}</div></footer>`;

  /* ---------- sayfalar ---------- */
  function home() {
    const u = UI[lang];
    return `<section class="hero">
        ${S.photo ? `<img class="avatar" src="${esc(S.photo)}" alt="${esc(S.name)}">` : `<div class="avatar" aria-hidden="true">${esc(initials)}</div>`}
        <div><p class="eyebrow">${esc(t(S.title))}</p><h1>${esc(S.name)}</h1>
        <p class="affil">${esc(t(S.affiliation))}</p><p class="tagline">${esc(t(S.tagline))}</p>
        <p class="links"><a href="mailto:${esc(S.email)}">${esc(u.email)}</a>${S.links.map(l => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join("")}</p></div>
      </section>
      <section><h2>${u.about}</h2>${t(S.bio).map(p => `<p>${esc(p)}</p>`).join("")}</section>
      <section><h2>${u.interests}</h2><ul class="chips">${S.interests.map(i => `<li>${esc(t(i))}</li>`).join("")}</ul></section>
      <section><h2>${u.selected}</h2><ul class="pubs">${selectedPubs().map(pubItem).join("")}</ul>
        <p><a class="more" href="publications.html">${u.allPubs} →</a></p></section>
      <div class="two"><section><h2>${u.positions}</h2>${timeline(S.positions)}</section>
      <section><h2>${u.education}</h2>${timeline(S.education)}</section></div>`;
  }

  const filter = { type: "all", q: "" };
  function pubList() {
    const u = UI[lang];
    if (!works) return `<ul class="pubs">${selectedPubs().map(pubItem).join("")}</ul>`;
    const q = filter.q.trim().toLocaleLowerCase(lang);
    const list = works.filter(w => (filter.type === "all" || w.type === filter.type) &&
      (!q || (w.title + " " + w.venue).toLocaleLowerCase(lang).includes(q)));
    if (!list.length) return `<p class="muted">${u.none}</p>`;
    const years = [...new Set(list.map(w => w.year))];
    return `<p class="muted">${u.count(list.length)}</p>` + years.map(y =>
      `<h3 class="year">${y || u.noYear}</h3><ul class="pubs">${list.filter(w => w.year === y).map(w => pubItem({ ...w, year: "" })).join("")}</ul>`).join("");
  }
  function publications() {
    const u = UI[lang];
    if (!works && !worksError) return `<h1>${u.nav.publications}</h1><p class="muted">${u.loading}</p>`;
    const orcidLink = `<a href="https://orcid.org/${esc(S.orcid)}" target="_blank" rel="noopener">orcid.org/${esc(S.orcid)}</a>`;
    if (!works) return `<h1>${u.nav.publications}</h1><p class="notice">${u.orcidFail} ${orcidLink}</p><div id="list">${pubList()}</div>`;
    const types = ["all", ...KNOWN, "other"].filter(k => k === "all" || works.some(w => w.type === k));
    return `<h1>${u.nav.publications}</h1><p class="muted">${u.pubsIntro} ${orcidLink}</p>
      <div class="filters"><input id="q" type="search" placeholder="${esc(u.search)}" aria-label="${esc(u.search)}" value="${esc(filter.q)}">
      <div class="chips" role="group">${types.map(k => `<button data-type="${k}" aria-pressed="${filter.type === k}">${esc(k === "all" ? u.all : u.types[k])}</button>`).join("")}</div></div>
      <div id="list">${pubList()}</div>`;
  }

  function projects() {
    return `<h1>${UI[lang].nav.projects}</h1><p class="lead">${esc(t(S.projects.intro))}</p>` + S.projects.groups.map(g =>
      `<section><h2>${esc(t(g.title))}</h2><ul class="timeline">${g.items.map(i => `<li><span class="when">${esc(i.years)}</span><span>${
        safeUrl(i.url) ? `<a href="${esc(i.url)}" target="_blank" rel="noopener">${esc(t(i.title))}</a>` : esc(t(i.title))}${i.desc ? `<br><span class="muted">${esc(t(i.desc))}</span>` : ""}</span></li>`).join("")}</ul></section>`).join("");
  }

  function teaching() {
    const u = UI[lang];
    return `<h1>${u.nav.teaching}</h1><p class="lead">${esc(t(S.teaching.intro))}</p><div class="two">` + S.teaching.terms.map(term =>
      `<section><h2>${esc(t(term.title))}</h2><ul class="courses">${term.items.map(c =>
        `<li><span class="code">${esc(c.code)}</span><span>${esc(t(c.name))}<span class="badge">${u[c.level]}</span></span></li>`).join("")}</ul></section>`).join("") + `</div>`;
  }

  function hobbies() {
    return `<h1>${UI[lang].nav.hobbies}</h1><p class="lead">${esc(t(S.hobbies.intro))}</p><div class="cards">` +
      S.hobbies.items.map(h => `<article class="card"><h2>${esc(t(h.title))}</h2><p>${esc(t(h.desc))}</p></article>`).join("") + `</div>`;
  }

  const VIEWS = { home, publications, projects, teaching, hobbies };

  function render() {
    const u = UI[lang];
    document.documentElement.lang = lang;
    document.title = page === "home" ? `${S.name} · ${t(S.tagline)}` : `${u.nav[page]} · ${S.name}`;
    app.innerHTML = header() + `<main class="wrap">${VIEWS[page]()}</main>` + footer();
    document.getElementById("lang").onclick = () => { lang = lang === "tr" ? "en" : "tr"; store.set("lang", lang); render(); };
    const q = document.getElementById("q");
    if (q) {
      q.oninput = () => { filter.q = q.value; document.getElementById("list").innerHTML = pubList(); };
      app.querySelectorAll("[data-type]").forEach(b => b.onclick = () => { filter.type = b.dataset.type; render(); });
    }
  }

  render();
  if (page === "publications") loadWorks().then(render);
})();
