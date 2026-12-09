(function () {
  const site = window.SITE;
  const all = window.CONTENT;

  const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  };

  const get = (obj, path) => path.split(".").reduce((o, k) => (o ? o[k] : undefined), obj);

  function pickLang() {
    const fromUrl = new URLSearchParams(location.search).get("lang");
    if (fromUrl && all[fromUrl]) return fromUrl;
    try {
      const saved = localStorage.getItem("lang");
      if (saved && all[saved]) return saved;
    } catch (e) { /* storage unavailable */ }
    return "en";
  }

  function render(lang) {
    const t = all[lang];
    document.documentElement.lang = lang;
    document.getElementById("lang-btn").textContent = lang === "en" ? "ES" : "EN";

    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const value = get(t, node.dataset.i18n);
      if (typeof value === "string") node.textContent = value;
    });

    const stats = document.getElementById("stats");
    stats.replaceChildren(...t.stats.map((s) => {
      const li = el("li");
      li.append(el("strong", null, s.value), el("span", null, s.label));
      return li;
    }));

    document.getElementById("about-text")
      .replaceChildren(...t.about.paragraphs.map((p) => el("p", null, p)));

    document.getElementById("services-list").replaceChildren(...t.services.items.map((s, i) => {
      const card = el("article", "card");
      card.append(el("span", "card__num mono", String(i + 1).padStart(2, "0")), el("h3", null, s.title), el("p", null, s.text));
      return card;
    }));

    const L = t.work.labels;
    document.getElementById("work-list").replaceChildren(...t.work.items.map((p) => {
      const art = el("article", "project");
      const main = el("div", "project__main");
      main.append(el("p", "project__tag mono", p.tag), el("h3", null, p.title));
      [[L.challenge, p.challenge], [L.built, p.built]].forEach(([label, text]) => {
        const para = el("p");
        para.append(el("strong", null, label + ": "), document.createTextNode(text));
        main.append(para);
      });
      const details = el("details", "project__details");
      details.append(el("summary", null, L.details));
      const ul = el("ul");
      p.details.forEach((d) => ul.append(el("li", null, d)));
      details.append(ul);
      const result = el("p", "project__result");
      result.append(el("strong", null, L.result + ": "), document.createTextNode(p.result));
      main.append(details, result);

      const side = el("aside", "project__side");
      side.append(el("p", "label mono", L.role), el("p", null, p.role), el("p", "label mono", L.stack));
      const chips = el("ul", "chips");
      p.stack.forEach((s) => chips.append(el("li", null, s)));
      side.append(chips);

      art.append(main, side);
      return art;
    }));

    document.getElementById("ai-list").replaceChildren(...t.ai.blocks.map((b) => {
      const box = el("article", "ai-card");
      box.append(el("h3", null, b.title), el("p", null, b.text));
      return box;
    }));

    document.getElementById("experience-list").replaceChildren(...t.experience.items.map((x) => {
      const li = el("li");
      li.append(el("p", "timeline__dates mono", x.dates), el("h3", null, x.role), el("p", "timeline__company", x.company), el("p", null, x.text));
      return li;
    }));

    document.getElementById("skills-list").replaceChildren(...t.skills.groups.map((g) => {
      const box = el("div", "skill-group");
      const chips = el("ul", "chips");
      g.items.forEach((s) => chips.append(el("li", null, s)));
      box.append(el("h3", null, g.title), chips);
      return box;
    }));
  }

  function setupStatic() {
    const mail = "mailto:" + site.email;
    ["nav-email", "hero-email"].forEach((id) => (document.getElementById(id).href = mail));

    if (site.cvUrl) {
      const cv = document.getElementById("hero-cv");
      cv.href = site.cvUrl;
      cv.hidden = false;
      cv.setAttribute("download", "");
    }

    const links = [["Email", mail, site.email], ["LinkedIn", site.linkedin, "linkedin.com/in/daniel-gonzález-dev2"]];
    if (site.github) links.push(["GitHub", site.github, site.github.replace(/^https?:\/\//, "")]);
    document.getElementById("contact-links").replaceChildren(...links.map(([label, href, text]) => {
      const li = el("li");
      const a = el("a", null, text);
      a.href = href;
      if (!href.startsWith("mailto:")) { a.target = "_blank"; a.rel = "noopener"; }
      li.append(el("span", "mono", label), a);
      return li;
    }));

    const frame = document.getElementById("portrait");
    const initials = el("span", "portrait__initials", "MG");
    const img = new Image();
    img.alt = site.name;
    img.onload = () => frame.replaceChildren(img);
    img.onerror = () => frame.replaceChildren(initials);
    img.src = site.photo;

    document.getElementById("year").textContent = new Date().getFullYear();

    const btn = document.getElementById("menu-btn");
    const nav = document.getElementById("nav");
    btn.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
    });
    nav.addEventListener("click", (e) => {
      if (e.target.tagName === "A") { nav.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); }
    });
  }

  let lang = pickLang();
  setupStatic();
  render(lang);

  const themeBtn = document.getElementById("theme-btn");
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)");
  const currentTheme = () => document.documentElement.dataset.theme || (systemDark.matches ? "dark" : "light");
  const ICONS = {
    sun: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    moon: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z"/></svg>',
  };
  // Shows the icon of the theme you would switch to
  const paintThemeBtn = () => { themeBtn.innerHTML = currentTheme() === "dark" ? ICONS.sun : ICONS.moon; };
  paintThemeBtn();
  systemDark.addEventListener("change", paintThemeBtn);
  themeBtn.addEventListener("click", () => {
    const next = currentTheme() === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) { /* storage unavailable */ }
    paintThemeBtn();
  });

  document.getElementById("lang-btn").addEventListener("click", () => {
    lang = lang === "en" ? "es" : "en";
    try { localStorage.setItem("lang", lang); } catch (e) { /* storage unavailable */ }
    render(lang);
  });
})();
