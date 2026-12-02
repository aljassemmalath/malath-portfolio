// Application state, rendering initialization, events, dialogs, filters, and navigation.
// Load after translations.js, components.js, and theme.js.

const $ = (s, r = document) => r.querySelector(s),
  $$ = (s, r = document) => [...r.querySelectorAll(s)];
let lang = "en",
  flt = "all";
try {
  lang =
    localStorage.getItem("lang") ||
    ((navigator.language || "").startsWith("ar") ? "ar" : "en");
} catch (e) {}

const t = (value) => value[lang === "ar" ? 1 : 0];
const L = (english, arabic) => t([english, arabic]);
const pad = (number) => String(number).padStart(2, "0");
const arw = () => (lang === "ar" ? "←" : "→");

function setMeta(title, desc, og) {
  document.title = title;
  $('meta[name="description"]').content = desc;
  [
    ["og:title", title],
    ["og:description", desc],
  ].forEach(([k, v]) => {
    const m = $(`meta[property="${k}"]`);
    if (m) m.content = v;
  });
  const mi = $('meta[property="og:image"]');
  if (mi) {
    og ? (mi.content = og) : mi.remove();
  }
}

function render() {
  const d = document.documentElement;
  d.lang = lang;
  d.dir = lang === "ar" ? "rtl" : "ltr";
  $(".skip").textContent = L("Skip to content", "تخطَّ إلى المحتوى");
  const h = location.hash.slice(1) || "home",
    sv = svById(h),
    p = byId(h),
    k = PAGES[h] ? h : "home";
  let html,
    cr,
    title,
    desc,
    og = null;
  if (sv) {
    html = svPage(sv);
    cr = [
      ["home", t(NM.home)],
      ["services", t(NM.services)],
      [0, t(sv.t)],
    ];
    title = t(sv.t) + " | " + t(NAME);
    desc = t(sv.intro);
    og = sv.og;
  } else if (p) {
    html = caseHtml(p);
    cr = [
      ["home", t(NM.home)],
      ["work", t(NM.work)],
      [0, t(p.t)],
    ];
    title = t(p.t) + " | " + t(NAME);
    desc = t(p.d);
  } else {
    html = PAGES[k]();
    cr =
      k === "home"
        ? [[0, t(NM.home)]]
        : [
            ["home", t(NM.home)],
            [0, t(NM[k])],
          ];
    title =
      k === "home"
        ? L(
            "Malath Aljassem | Product Designer & Front-End Developer",
            "ملاذ الجاسم | مصممة منتجات ومطوّرة واجهات أمامية",
          )
        : t(NM[k]) + " | " + t(NAME);
    desc =
      k === "home"
        ? L(
            "Product Designer and Front-End Developer with experience building digital products across government, enterprise, healthcare, fintech, and SaaS.",
            "مصممة منتجات ومطوّرة واجهات أمامية بخبرة في بناء منتجات رقمية في القطاعات الحكومية والمؤسسية والصحية والتقنية المالية وSaaS.",
          )
        : k === "services"
          ? L(
              "Four services: product and UI/UX design, UX research and discovery, design systems and UI libraries, and front-end development.",
              "أربع خدمات: تصميم المنتجات وتجربة المستخدم، وبحث تجربة المستخدم واستكشاف المنتج، وأنظمة التصميم ومكتبات الواجهات، وتطوير الواجهات الأمامية.",
            )
          : L(
              "Product design and front-end development by Malath Aljassem.",
              "تصميم المنتجات وتطوير الواجهات الأمامية مع ملاذ الجاسم.",
            );
  }
  setMeta(title, desc, og);
  const old = $("#app"),
    pg = document.createElement("div");
  pg.id = "app";
  pg.className = "pg";
  pg.innerHTML = `<div class="wrap">${renderMeta(cr)}${html}${renderFooter()}</div>`;
  old.replaceWith(pg);
  window.scrollTo(0, 0);
  $("#main").focus({ preventScroll: true });
}

async function copyMail() {
  let message = L("Copied", "تم النسخ");

  try {
    await navigator.clipboard.writeText(EMAIL);
  } catch (error) {
    message = L(
      "Could not copy. Copy the address manually.",
      "تعذّر النسخ. يمكنك نسخ العنوان يدويًا.",
    );
  }

  const liveRegion = $("#live");

  if (liveRegion) {
    liveRegion.textContent = message;
    setTimeout(() => {
      liveRegion.textContent = "";
    }, 2500);
  }
}

function setLang() {
  lang = lang === "ar" ? "en" : "ar";

  try {
    localStorage.setItem("lang", lang);
  } catch (error) {}

  render();
}

restoreTheme();

const cm = $("#cm");
const ci = $("#ci");
const cl = $("#cl");
let items = [];
let sel = 0;

function cmItems() {
  const actionLabel = L("Action", "إجراء");

  return [
    ...["home", "services"].map((key) => ({
      label: t(NM[key]),
      hash: "#" + key,
      group: L("Page", "صفحة"),
    })),
    ...SV.map((service) => ({
      label: service.n + " · " + t(service.t),
      hash: "#" + service.id,
      group: L("Service", "خدمة"),
    })),
    ...["work", "about", "experience", "contact"].map((key) => ({
      label: t(NM[key]),
      hash: "#" + key,
      group: L("Page", "صفحة"),
    })),
    ...P.map((project) => ({
      label: t(project.t) + " · " + t(project.s),
      hash: "#" + project.id,
      group: L("Project", "مشروع"),
    })),
    {
      label: L("Switch language", "تبديل اللغة"),
      action: setLang,
      group: actionLabel,
    },
    {
      label: L("Toggle theme", "تبديل المظهر"),
      action: setTheme,
      group: actionLabel,
    },
    {
      label: L("Copy email", "نسخ البريد"),
      action: copyMail,
      group: actionLabel,
    },
  ];
}

function cmRender() {
  const query = ci.value.trim().toLowerCase();
  items = cmItems().filter((item) => item.label.toLowerCase().includes(query));
  sel = 0;

  cl.innerHTML = items
    .map(
      (item, index) =>
        `<li role="option" id="o${index}" aria-selected="${index === 0}" data-n="${index}"><span>${item.label}</span><small>${item.group}</small></li>`,
    )
    .join("");

  ci.setAttribute("aria-activedescendant", items.length ? "o0" : "");
}

function cmMove(delta) {
  if (!items.length) return;

  sel = (sel + delta + items.length) % items.length;
  $$("#cl li").forEach((listItem, index) => {
    listItem.setAttribute("aria-selected", index === sel);
  });
  ci.setAttribute("aria-activedescendant", "o" + sel);
  $("#o" + sel).scrollIntoView({ block: "nearest" });
}

function cmRun(item) {
  cm.close();
  if (!item) return;

  if (item.hash) {
    location.hash = item.hash;
  } else {
    item.action();
  }
}

function openCm() {
  ci.value = "";
  ci.setAttribute(
    "aria-label",
    L("Jump to a page or project", "انتقل إلى صفحة أو مشروع"),
  );
  ci.placeholder = L(
    "Type a page, service or project…",
    "اكتب اسم صفحة أو خدمة أو مشروع…",
  );
  cmRender();
  cm.showModal();
  ci.focus();
}

ci.oninput = cmRender;
ci.onkeydown = (event) => {
  if (event.key === "ArrowDown") {
    event.preventDefault();
    cmMove(1);
  } else if (event.key === "ArrowUp") {
    event.preventDefault();
    cmMove(-1);
  } else if (event.key === "Enter") {
    event.preventDefault();
    cmRun(items[sel]);
  }
};

cl.onclick = (event) => {
  const listItem = event.target.closest("li");
  if (listItem) cmRun(items[+listItem.dataset.n]);
};

cm.onclick = (event) => {
  if (event.target === cm) cm.close();
};

addEventListener("keydown", (event) => {
  const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
  const jumpShortcut =
    (event.key === "/" && !typing && !event.ctrlKey && !event.metaKey) ||
    ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k");

  if (jumpShortcut) {
    event.preventDefault();
    openCm();
  }
});

document.addEventListener("click", (event) => {
  const actionElement = event.target.closest("[data-a]");

  if (actionElement) {
    const actions = {
      jump: openCm,
      lang: setLang,
      theme: setTheme,
      mail: copyMail,
      nav: toggleNav,
    };

    actions[actionElement.dataset.a]();
    return;
  }

  const filterButton = event.target.closest("[data-f]");

  if (filterButton) {
    flt = filterButton.dataset.f;
    $$("[data-f]").forEach((button) => {
      button.setAttribute("aria-pressed", button.dataset.f === flt);
    });
    $("#rows").innerHTML = rowsHtml();
    return;
  }

  const imageButton = event.target.closest("[data-z]");

  if (imageButton) {
    $("#lb img").src = IMG[imageButton.dataset.z];
    $("#lb img").alt = t(ALT[imageButton.dataset.z]);
    $("#lb").showModal();
    return;
  }

  const sectionButton = event.target.closest("[data-s]");

  if (sectionButton) {
    const section = document.getElementById(sectionButton.dataset.s);

    if (section) {
      section.scrollIntoView();
      section.focus({ preventScroll: true });
    }
  }

  if (event.target.closest(".nav a")) {
    const meta = $(".meta");

    if (meta) {
      meta.classList.remove("nav-open");
      const toggle = $(".navtoggle", meta);
      if (toggle) toggle.setAttribute("aria-expanded", "false");
    }
  }
});

function toggleNav() {
  const meta = $(".meta");
  if (!meta) return;

  const isOpen = meta.classList.toggle("nav-open");
  const toggle = $(".navtoggle", meta);
  if (toggle) toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
}

document.addEventListener("mouseover", (event) => {
  const row = event.target.closest(".row[data-p]");
  if (!row) return;

  const preview = $(".pv");
  if (!preview) return;

  const id = row.dataset.p;
  const image = $("img", preview);
  const placeholder = $(".ph", preview);

  if (IMG[id]) {
    image.src = IMG[id];
    image.hidden = false;
    placeholder.hidden = true;
  } else {
    image.hidden = true;
    placeholder.hidden = false;
    placeholder.textContent = t(byId(id).t);
  }
});

$("#lb button").onclick = () => $("#lb").close();
$("#lb").onclick = (event) => {
  if (event.target.id === "lb") event.target.close();
};

addEventListener("hashchange", () => {
  if (
    document.startViewTransition &&
    !matchMedia("(prefers-reduced-motion:reduce)").matches
  ) {
    document.startViewTransition(render);
  } else {
    render();
  }
});

render();
