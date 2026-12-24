/* Sayfaları data/content.js içeriğinden üretir, dili değiştirir.
   Yayın listesi data/publications.js (Google Scholar dışa aktarımı) dosyasından gelir;
   ORCID yalnızca eksik DOI bağlantılarını tamamlamak için kullanılır. */
(() => {
  const S = window.SITE;
  const page = document.body.dataset.page || "home";
  const app = document.getElementById("app");

  const UI = {
    tr: {
      nav: { home: "Ana sayfa", publications: "Yayınlar", projects: "Projeler", teaching: "Dersler", hobbies: "Hobiler" },
      about: "Hakkımda", interests: "Araştırma alanları", allPubs: "Tüm yayınlar",
      positions: "Görevler", education: "Eğitim", email: "E-posta",
      pubsIntro: "Liste Google Scholar profilimle eşleşir ve türlerine göre sınıflandırılmıştır.",
      search: "Başlık, yazar ya da dergide ara", all: "Tümü", none: "Bu ölçütlere uyan kayıt yok.",
      count: n => `${n} kayıt`, noYear: "Tarihsiz",
      secMain: "Yayınlar", secOther: "Diğer çalışmalar",
      metrics: "Atıf göstergeleri", mCit: "Atıf", mH: "h-indeks", mI10: "i10-indeks", mUpdated: "Güncelleme",
      cats: { journal: "Dergi makaleleri", conference: "Bildiriler", chapter: "Kitap bölümleri", book: "Kitaplar ve editörlükler", patent: "Patent",
        preprint: "Ön baskılar", thesis: "Doktora tezi", supervised: "Yönetilen tezler", translation: "Çeviri",
        magazine: "Mesleki ve popüler yazılar", talk: "Sunumlar ve ders notları", report: "Kılavuzlar ve raporlar" },
      cat1: { journal: "Makale", conference: "Bildiri", chapter: "Kitap bölümü", book: "Kitap", patent: "Patent",
        preprint: "Ön baskı", thesis: "Tez", supervised: "Yönetilen tez", translation: "Çeviri",
        magazine: "Yazı", talk: "Sunum", report: "Kılavuz" },
      ug: "Lisans", gr: "Lisansüstü", selected: "Seçilmiş yayınlar",
      footer: "Yayın listesi Google Scholar profilinden, atıf göstergeleri otomatik olarak güncellenir.", switchTo: "EN", switchLabel: "Switch to English"
    },
    en: {
      nav: { home: "Home", publications: "Publications", projects: "Projects", teaching: "Teaching", hobbies: "Hobbies" },
      about: "About", interests: "Research interests", allPubs: "All publications",
      positions: "Positions", education: "Education", email: "E-mail",
      pubsIntro: "The list mirrors my Google Scholar profile and is grouped by type.",
      search: "Search in title, author or venue", all: "All", none: "Nothing matches these filters.",
      count: n => `${n} item${n === 1 ? "" : "s"}`, noYear: "Undated",
      secMain: "Publications", secOther: "Other work",
      metrics: "Citation metrics", mCit: "Citations", mH: "h-index", mI10: "i10-index", mUpdated: "Updated",
      cats: { journal: "Journal articles", conference: "Conference papers", chapter: "Book chapters", book: "Books and edited volumes", patent: "Patent",
        preprint: "Preprints", thesis: "PhD thesis", supervised: "Theses supervised", translation: "Translation",
        magazine: "Professional and popular writing", talk: "Talks and lecture notes", report: "Guides and reports" },
      cat1: { journal: "Article", conference: "Conference", chapter: "Chapter", book: "Book", patent: "Patent",
        preprint: "Preprint", thesis: "Thesis", supervised: "Supervised thesis", translation: "Translation",
        magazine: "Article", talk: "Talk", report: "Guide" },
      ug: "Undergraduate", gr: "Graduate", selected: "Selected Publications",
      footer: "The publication list follows my Google Scholar profile; citation metrics are updated automatically.", switchTo: "TR", switchLabel: "Türkçeye geç"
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

  /* ---------- yayın verisi ---------- */
  const MAIN = ["journal", "conference", "chapter", "book", "patent"];
  const OTHER = ["preprint", "thesis", "supervised", "translation", "magazine", "talk", "report"];
  const PUBS = (window.PUBS || []).map(p => ({ ...p, url: safeUrl(p.url) }));
  const key = s => String(s || "").toLowerCase().replace(/ı/g, "i").normalize("NFKD").replace(/[^a-z0-9]/g, "");

  /* ORCID'deki DOI'leri, bağlantısı olmayan kayıtlara başlık eşleşmesiyle ekler. Ulaşılamazsa liste yine çalışır. */
  function enrichFromOrcid() {
    if (!S.orcid || !PUBS.length) return Promise.resolve(false);
    return fetch(`https://pub.orcid.org/v3.0/${S.orcid}/works`, { headers: { Accept: "application/json" } })
      .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(data => {
        const links = {};
        (data.group || []).forEach(g => (g["work-summary"] || []).forEach(w => {
          const ids = (w["external-ids"] || {})["external-id"] || [];
          const doi = (ids.find(x => x["external-id-type"] === "doi") || {})["external-id-value"];
          const url = safeUrl(doi ? "https://doi.org/" + doi.replace(/^https?:\/\/(dx\.)?doi\.org\//i, "") : ((w.url || {}).value || ""));
          const k = key(((w.title || {}).title || {}).value);
          if (k && url && (!links[k] || doi)) links[k] = url;
        }));
        let n = 0;
        PUBS.forEach(p => { if (!p.url && links[key(p.title)]) { p.url = links[key(p.title)]; n++; } });
        return n > 0;
      })
      .catch(() => false);
  }

  /* ---------- parçalar ---------- */
  const pubItem = w => `<li class="pub">
      <span class="pub-year">${w.year || ""}</span>
      <div><p class="pub-title">${w.url ? `<a href="${esc(w.url)}" target="_blank" rel="noopener">${esc(w.title)}</a>` : esc(w.title)}</p>
      <p class="pub-meta">${w.authors ? esc(w.authors.replace(/\.$/, "")) + ". " : ""}${esc(w.venue)}${w.badge ? `<span class="badge">${esc(UI[lang].cat1[w.badge])}</span>` : ""}</p></div></li>`;
  const selectedPubs = () => S.selected.map(p => ({ ...p, url: p.doi ? "https://doi.org/" + p.doi : "" }));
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

  function metrics() {
    const u = UI[lang];
    const list = ((window.METRICS || {}).sources || []).filter(m => m.citations != null || m.h != null);
    if (!list.length) return "";
    const date = d => { const x = new Date(d + "T00:00:00"); return isNaN(x) ? "" : x.toLocaleDateString(lang === "tr" ? "tr-TR" : "en-GB", { day: "numeric", month: "short", year: "numeric" }); };
    const cell = (label, v) => v == null ? "" : `<div><dt>${label}</dt><dd>${Number(v).toLocaleString(lang === "tr" ? "tr-TR" : "en-GB")}</dd></div>`;
    return `<section class="metrics-sec"><h2>${u.metrics}</h2><div class="metrics">${list.map(m => {
      const inner = `<span class="metric-src">${esc(m.label)}</span><dl>${cell(u.mCit, m.citations)}${cell(u.mH, m.h)}${cell(u.mI10, m.i10)}</dl>${m.date ? `<span class="metric-date">${u.mUpdated}: ${esc(date(m.date))}</span>` : ""}`;
      return safeUrl(m.url) ? `<a class="metric" href="${esc(m.url)}" target="_blank" rel="noopener">${inner}</a>` : `<div class="metric">${inner}</div>`;
    }).join("")}</div></section>`;
  }

  /* ---------- sayfalar ---------- */
  function home() {
    const u = UI[lang];
    return `<section class="hero">
        ${S.photo ? `<img class="avatar" src="${esc(S.photo)}" alt="${esc(S.name)}">` : `<div class="avatar" aria-hidden="true">${esc(initials)}</div>`}
        <div><p class="eyebrow">${esc(t(S.title))}</p><h1>${esc(S.name)}</h1>
        <p class="affil">${esc(t(S.affiliation))}</p><p class="tagline">${esc(t(S.tagline))}</p>
        <p class="links"><a href="mailto:${esc(S.email)}">${esc(u.email)}</a>${S.links.map(l => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join("")}</p></div>
      </section>
      ${metrics()}
      <section><h2>${u.about}</h2>${t(S.bio).map(p => `<p>${esc(p)}</p>`).join("")}</section>
      <section><h2>${u.interests}</h2><ul class="chips">${S.interests.map(i => `<li>${esc(t(i))}</li>`).join("")}</ul></section>
      <section><h2>${u.selected}</h2><ul class="pubs">${selectedPubs().map(pubItem).join("")}</ul>
        <p><a class="more" href="publications.html">${u.allPubs} →</a></p></section>
      <div class="two"><section><h2>${u.positions}</h2>${timeline(S.positions)}</section>
      <section><h2>${u.education}</h2>${timeline(S.education)}</section></div>`;
  }

  const filter = { cat: "all", q: "" };
  function pubList() {
    const u = UI[lang];
    if (!PUBS.length) return `<ul class="pubs">${selectedPubs().map(pubItem).join("")}</ul>`;
    const q = filter.q.trim().toLocaleLowerCase(lang);
    const hit = p => (filter.cat === "all" || p.cat === filter.cat) &&
      (!q || (p.title + " " + p.authors + " " + p.venue).toLocaleLowerCase(lang).includes(q));
    const list = PUBS.filter(hit);
    if (!list.length) return `<p class="muted">${u.none}</p>`;
    const byYear = (items, badge) => [...new Set(items.map(p => p.year))].map(y =>
      `<h3 class="year">${y || u.noYear}</h3><ul class="pubs">${items.filter(p => p.year === y).map(p => pubItem({ ...p, year: "", badge: badge ? p.cat : "" })).join("")}</ul>`).join("");
    const flat = items => `<ul class="pubs">${items.map(p => pubItem(p)).join("")}</ul>`;
    const main = list.filter(p => MAIN.includes(p.cat)), other = list.filter(p => !MAIN.includes(p.cat));
    let html = `<p class="muted">${u.count(list.length)}</p>`;
    if (filter.cat !== "all") return html + (MAIN.includes(filter.cat) ? byYear(list, false) : flat(list));
    if (main.length) html += `<h2 class="sec">${u.secMain}</h2>` + byYear(main, true);
    if (other.length) html += `<h2 class="sec">${u.secOther}</h2>` + OTHER.filter(c => other.some(p => p.cat === c)).map(c =>
      `<h3 class="subcat">${esc(u.cats[c])}</h3>` + flat(other.filter(p => p.cat === c))).join("");
    return html;
  }
  function publications() {
    const u = UI[lang];
    const links = `<a href="${esc((S.links.find(l => /scholar/i.test(l.url)) || {}).url || "")}" target="_blank" rel="noopener">Google Scholar</a> · <a href="https://orcid.org/${esc(S.orcid)}" target="_blank" rel="noopener">ORCID</a>`;
    if (!PUBS.length) return `<h1>${u.nav.publications}</h1><p class="muted">${links}</p><div id="list">${pubList()}</div>`;
    const n = c => PUBS.filter(p => p.cat === c).length;
    const chip = c => `<button data-cat="${c}" aria-pressed="${filter.cat === c}">${esc(c === "all" ? u.all : u.cats[c])} <span class="n">${c === "all" ? PUBS.length : n(c)}</span></button>`;
    return `<h1>${u.nav.publications}</h1><p class="muted">${u.pubsIntro} ${links}</p>
      <div class="filters"><input id="q" type="search" placeholder="${esc(u.search)}" aria-label="${esc(u.search)}" value="${esc(filter.q)}">
      <div class="chips" role="group" aria-label="${esc(u.secMain)}">${["all", ...MAIN.filter(n)].map(chip).join("")}</div>
      <div class="chips" role="group" aria-label="${esc(u.secOther)}"><span class="chips-label">${u.secOther}</span>${OTHER.filter(n).map(chip).join("")}</div></div>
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

  // Arama motoru etiketlerini seçili dile göre günceller; yayınlar sayfasında yayın listesini işaretler.
  function seoTags() {
    const d = t(S.seo && S.seo[page]);
    const set = (sel, v) => { const m = document.head.querySelector(sel); if (m && v) m.setAttribute("content", v); };
    set('meta[name="description"]', d); set('meta[property="og:description"]', d); set('meta[name="twitter:description"]', d);
    set('meta[property="og:title"]', document.title); set('meta[name="twitter:title"]', document.title);
    if (page !== "publications" || !window.PUBS || document.getElementById("pubs-ld")) return;
    const TYPES = { journal: "ScholarlyArticle", conference: "ScholarlyArticle", magazine: "ScholarlyArticle", preprint: "ScholarlyArticle", chapter: "Chapter", book: "Book" };
    const items = window.PUBS.filter(p => TYPES[p.cat]).map((p, i) => {
      const o = { "@type": TYPES[p.cat], name: p.title, headline: p.title, author: p.authors, datePublished: String(p.year), description: p.venue };
      if (p.doi) o.sameAs = "https://doi.org/" + p.doi; else if (p.url) o.url = p.url;
      return { "@type": "ListItem", position: i + 1, item: o };
    });
    const el = document.createElement("script");
    el.type = "application/ld+json"; el.id = "pubs-ld";
    el.textContent = JSON.stringify({ "@context": "https://schema.org", "@type": "ItemList", name: "Publications of " + S.name, itemListElement: items });
    document.head.appendChild(el);
  }

  function render() {
    const u = UI[lang];
    document.documentElement.lang = lang;
    document.title = page === "home" ? `${S.name} · ${t(S.tagline)}` : `${u.nav[page]} · ${S.name}`;
    seoTags();
    app.innerHTML = header() + `<main class="wrap">${VIEWS[page]()}</main>` + footer();
    document.getElementById("lang").onclick = () => { lang = lang === "tr" ? "en" : "tr"; store.set("lang", lang); render(); };
    const q = document.getElementById("q");
    if (q) {
      q.oninput = () => { filter.q = q.value; document.getElementById("list").innerHTML = pubList(); };
      app.querySelectorAll("[data-cat]").forEach(b => b.onclick = () => { filter.cat = b.dataset.cat; render(); });
    }
  }

  render();
  if (page === "publications") enrichFromOrcid().then(changed => { if (changed) { const l = document.getElementById("list"); if (l) l.innerHTML = pubList(); } });
})();
