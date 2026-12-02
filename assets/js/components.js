// Reusable rendering helpers and page/component builders.
// Content and translations are supplied by translations.js; lang/flt are initialized by main.js.

const byId = (id) => P.find((p) => p.id === id),
  svById = (id) => SV.find((s) => s.id === id);
const ul = (a) =>
  `<ul class="list">${a.map((x) => `<li><b>${t(x[0])}</b>${x[1] ? `<span>${t(x[1])}</span>` : ""}</li>`).join("")}</ul>`;
const cta = () =>
  `<div class="btns"><a class="btn p" href="#contact">${L("Discuss a project", "ناقش مشروعًا")}</a><a class="btn" href="mailto:${EMAIL}">${EMAIL}</a></div>`;
function renderMeta(cr) {
  const last = cr.length - 1;
  const isArabic = lang === "ar";
  const logoSuffix = isArabic ? "-arabic" : "";
  const crumb = `<nav class="crumbbar" aria-label="${L("Breadcrumb", "مسار التنقل")}"><ol class="crumbs">${cr.map((c, i) => (i === last ? `<li><span aria-current="page">${c[1]}</span></li>` : `<li><a href="#${c[0]}">${c[1]}</a></li>`)).join("")}</ol></nav>`;
  return `<div class="meta"><a class="logo" href="#home" aria-label="${t(NAME)}"><img class="logo-on-light" src="assets/images/logo-on-light${logoSuffix}.svg" alt=""><img class="logo-on-dark" src="assets/images/logo-on-dark${logoSuffix}.svg" alt=""></a><button class="navtoggle" type="button" data-a="nav" aria-label="${L("Menu", "القائمة")}" aria-controls="sitenav">☰</button><nav class="nav" id="sitenav" aria-label="${L("Main", "الرئيسية")}">${[
    ["home", t(NM.home)],
    ["work", t(NM.work)],
    ["about", t(NM.about)],
    ["experience", t(NM.experience)],
    ["contact", t(NM.contact)],
  ]
    .map(([k, v]) => `<a href="#${k}">${v}</a>`)
    .join(
      "",
    )}</nav><div class="tools"><button type="button" data-a="jump">${L("Jump to", "انتقال سريع")}<kbd>/</kbd></button><button type="button" data-a="lang" aria-label="${L("Switch to Arabic", "التبديل إلى الإنجليزية")}">${isArabic ? "EN" : "عربي"}</button><button type="button" data-a="theme">${L("Theme", "المظهر")}</button></div></div>${crumb}`;
}
function renderFooter() {
  return `<nav class="fi" aria-label="${L("Site index", "فهرس الموقع")}"><div><h2>${L("Services", "الخدمات")}</h2><ul>${SV.map((s) => `<li><a href="#${s.id}">${s.n} · ${t(s.t)}</a></li>`).join("")}</ul></div>
<div><h2>${L("Pages", "الصفحات")}</h2><ul>${["home", "services", "work", "about", "experience", "contact"].map((k) => `<li><a href="#${k}">${t(NM[k])}</a></li>`).join("")}</ul></div>
<div><h2>${L("Contact", "تواصل")}</h2><ul><li><a href="mailto:${EMAIL}">${EMAIL}</a></li><li><a href="${LI}" target="_blank" rel="noopener">LinkedIn ↗</a></li><li><a href="https://github.com/aljassemmalath" target="_blank" rel="noopener">GitHub ↗</a></li></ul><small>© 2026 ${t(NAME)}</small></div></nav>`;
}
const TCLS = ["t1", "t2", "t3", "t4"];
function tile(s, i) {
  return `<a class="tile ${TCLS[i]}" href="#${s.id}"><span class="tn" aria-hidden="true">${s.n}</span><span><span class="tk">${t(s.k)}</span><span class="tt" style="display:block">${t(s.t)}</span><span class="td" style="display:block">${t(s.sh)}</span><span class="tg">${L("Explore this service", "استكشف هذه الخدمة")}</span></span></a>`;
}
function rowsHtml() {
  return P.filter((p) => flt === "all" || p.tg.includes(flt))
    .map(
      (p) =>
        `<a class="row" href="#${p.id}" data-p="${p.id}"><span class="no">${pad(P.indexOf(p) + 1)}</span><span><b>${t(p.t)}</b><small>${t(p.s)}</small></span><span class="ro">${t(p.r)}</span><span class="st">${t(p.st)}</span><span class="ar" aria-hidden="true">${arw()}</span></a>`,
    )
    .join("");
}
function svPage(s) {
  const art = s.heroImage
    ? `<div class="sv-art"><img src="${s.heroImage}" alt=""></div>`
    : `<div class="sv-art" aria-hidden="true"><span>${t(s.k)}</span><b>${s.n}</b></div>`;
  const gal = s.gallery.length
    ? s.gallery
        .map(
          (g) =>
            `<figure class="gi" style="margin:0">${g.img ? `<img src="${g.img}" alt="${t(g.t)}">` : ""}<figcaption><b>${t(g.t)}</b><p>${t(g.d)}</p>${g.figma ? `<a href="${g.figma}" target="_blank" rel="noopener">Figma ↗</a>` : ""}${g.url ? ` <a href="${g.url}" target="_blank" rel="noopener">${L("Project ↗", "المشروع ↗")}</a>` : ""}</figcaption></figure>`,
        )
        .join("")
    : s.gal
        .map(
          (g) =>
            `<div class="slot"><p class="mono">${L("Asset slot", "موضع محتوى")}</p><b>${t(g.slice(0, 2))}</b><small>${t(g.slice(2))}</small><small>${L("To be added", "سيُضاف لاحقًا")}</small></div>`,
        )
        .join("");
  return `<section class="top"><div class="sv-hero"><div><p class="mono">${s.n} · ${t(s.k)}</p><h1 class="d h1">${t(s.t)}</h1><p class="lead">${t(s.intro)}</p><p class="note">${t(s.vp)}</p><div class="btns"><a class="btn p" href="#contact">${L("Discuss a project", "ناقش مشروعًا")}</a><a class="btn" href="#services">${L("All services", "كل الخدمات")}</a></div></div>${art}</div></section>
<section class="sec"><h2 class="d h2">${L("Overview", "نظرة عامة")}</h2><div class="p2">${s.ov.map((o) => `<p>${t(o)}</p>`).join("")}</div></section>
<section class="sec"><h2 class="d h2">${L("Scope of services", "نطاق الخدمة")}</h2><div class="caps">${s.cap.map((c) => `<div><h3>${t(c.slice(0, 2))}</h3><p>${t(c.slice(2))}</p></div>`).join("")}</div></section>
<section class="sec"><h2 class="d h2">${L("My approach", "منهجي")}</h2><ol class="steps" style="margin:0;padding:0">${s.pr.map((p, i) => `<li><span aria-hidden="true">${pad(i + 1)}</span><h3>${t(p.slice(0, 2))}</h3><p>${t(p.slice(2, 4))}</p><em><b>${L("Output", "المخرج")}:</b> ${t(p.slice(4))}</em></li>`).join("")}</ol></section>
<section class="sec" hidden><p class="mono">${L("Deliverables showcase", "معرض المخرجات")}</p><div class="gal">${gal}</div></section>
<section class="sec idx"><h2 class="d h2">${L("Selected projects", "مشاريع مختارة")}</h2>${s.proj
    .map(([id, line]) => {
      const p = byId(id);
      return `<a href="#${id}"><span class="no">${pad(P.indexOf(p) + 1)}</span><span><b>${t(p.t)}</b><small>${t(line)}</small></span><span class="ar" aria-hidden="true">${arw()}</span></a>`;
    })
    .join("")}</section>
<section class="sec"><h2 class="d h2">${L("Tools and technologies", "الأدوات والتقنيات")}</h2><ul class="tools2">${s.tools.map((x) => `<li>${x}</li>`).join("")}</ul></section>
<section class="sec"><h2 class="d h2">${L("Related services", "خدمات ذات صلة")}</h2><div class="rel">${s.rel
    .map((r) => {
      const o = svById(r);
      return `<a href="#${o.id}"><span class="mono" style="margin:0">${o.n} · ${t(o.k)}</span><b>${t(o.t)}</b><span>${t(o.sh)}</span></a>`;
    })
    .join("")}</div></section>
<section class="cta"><h2 class="d h1">${L("Have a project in mind?", "هل لديك مشروع في بالك؟")}</h2><p class="lead mu">${L("Tell me what you are building and what you need from this service.", "أخبرني ما الذي تبنيه وما الذي تحتاجه من هذه الخدمة.")}</p>${cta()}</section>`;
}
const PAGES = {
  home: () => `<section class="top"><p class="live">${L("Open to projects and opportunities", "متاحة للمشاريع والفرص الجديدة")}</p><p class="mono">${t(NAME)} · ${t(ROLE)}</p>
<h1 class="d big">${L("Building User <em>Experiences </em>with impact", "بناء <em>تجارب</em><br><em>مستخدم</em> ذات تأثير")}</h1>
<p class="lead">${L("I combine product thinking, user experience, and front-end development to create digital solutions that are useful, practical, and built to work. 5+ years in product and UI/UX design, 3+ years in front-end development.", "أجمع بين التفكير في المنتج وتجربة المستخدم وتطوير الواجهات الأمامية لأبني حلولًا رقمية مفيدة وعملية ومصمَّمة لتعمل. أكثر من 5 سنوات في تصميم المنتجات وتجربة المستخدم وأكثر من 3 سنوات في تطوير الواجهات الأمامية.")}</p></section>
<section class="sec kp" aria-labelledby="kp"><div class="kp-head"><h2 class="d h2" id="kp" style="margin:0">${L("Key projects", "مشاريع رئيسية")}</h2><a class="btn kp-all" href="#work">${L("View all projects", "عرض كل المشاريع")}</a></div><div class="kp-rows"><div class="kp-row kp-row1">${[
    "inaba",
    "civiqueue",
    "onedimension",
  ]
    .map(byId)
    .map(
      (p, i) =>
        `<article class="kp-card kp-v kp-h">${p.img && IMG[p.id] ? `<a class="kp-thumb" href="#${p.id}" aria-hidden="true" tabindex="-1"><img src="${IMG[p.id]}" alt="${t(ALT[p.id])}" loading="lazy"></a>` : ""}<div class="kp-body"><h3 class="kp-t"><span class="kp-no">${pad(i + 1)}</span><a href="#${p.id}">${t(p.t)}</a></h3><p class="kp-d">${t(p.d)}</p>${
          Object.keys(p.links).length
            ? `<div class="kp-links">${Object.entries(p.links)
                .map(
                  ([k, v]) =>
                    `<a class="kp-link" href="${v}" target="_blank" rel="noopener">${k} ↗</a>`,
                )
                .join("")}</div>`
            : ""
        }</div></article>`,
    )
    .join(
      "",
    )}</div><div class="kp-row kp-row2"><article class="kp-card kp-feature kp-gov"><div class="kp-body"><h3 class="kp-t"><span class="kp-no">04</span><a href="#gov">${t(byId("gov").t)}</a></h3><p class="kp-d">${t(byId("gov").d)}</p><p class="kp-note">${L("Due to confidentiality agreements at the company, full details for this project cannot be shared publicly.", "نظراً لاتفاقيات السرية في الشركة، لا يمكن مشاركة تفاصيل هذا المشروع للعامة.")}</p></div></article></div></div></section>
<section class="sec" aria-labelledby="hh"><div class="hubh"><h2 class="d h2" id="hh" style="margin:0">${L("Four areas of expertise", "أربعة مجالات خبرة")}</h2><!-- All services button removed: services already listed in grid --></div><div class="hub">${SV.map(tile).join("")}</div></section>
<section class="sec idx"><h2 class="d h2">${L("The rest of the site", "بقية الموقع")}</h2>${[
    [
      "work",
      "Selected projects and case studies",
      "مشاريع مختارة ودراسات حالة",
    ],
    [
      "about",
      "Background, approach, education and skills",
      "الخلفية والمنهج والتعليم والمهارات",
    ],
    ["experience", "Roles and industries", "الأدوار والقطاعات"],
    ["contact", "Opportunities and collaborations", "الفرص والتعاون"],
  ]
    .map(
      (r, i) =>
        `<a href="#${r[0]}"><span class="no">${pad(i + 5)}</span><span><b>${t(NM[r[0]])}</b><small>${L(r[1], r[2])}</small></span><span class="ar" aria-hidden="true">${arw()}</span></a>`,
    )
    .join("")}</section>`,
  services:
    () => `<section class="top"><p class="mono">${L("Services", "الخدمات")}</p><h1 class="d h1">${L("Four services, one connected process.", "أربع خدمات، وعملية واحدة متصلة.")}</h1><p class="lead">${L("From understanding the problem to shipping the interface. Each service has its own page with scope, approach, deliverables and related projects.", "من فهم المشكلة إلى تسليم الواجهة. لكل خدمة صفحتها الخاصة بالنطاق والمنهج والمخرجات والمشاريع ذات الصلة.")}</p></section>
<section class="sec idx"><h2 class="d h2">${L("Choose a service", "اختر خدمة")}</h2>${SV.map((s) => `<a href="#${s.id}"><span class="no">${s.n}</span><span><b>${t(s.t)}</b><small>${t(s.sh)}</small></span><span class="ar" aria-hidden="true">${arw()}</span></a>`).join("")}</section>
<section class="cta"><h2 class="d h1">${L("Not sure which service you need?", "لست متأكدًا أي خدمة تحتاج؟")}</h2><p class="lead mu">${L("Describe the product or problem and I will suggest where to start.", "صف المنتج أو المشكلة وسأقترح من أين نبدأ.")}</p>${cta()}</section>`,
  work: () => `<section class="top"><p class="mono">${L("Work", "الأعمال")}</p><h1 class="d h1">${L("Selected work across products and industries.", "أعمال مختارة عبر المنتجات والقطاعات.")}</h1>
<p class="lead mu">${L("Each project opens as its own page. On larger screens, hover or focus a row to preview it.", "يُفتح كل مشروع في صفحة مستقلة. على الشاشات الكبيرة مرّر أو ركّز على صف لمعاينته.")}</p>
<div class="fl" role="group" aria-label="${L("Filter projects", "تصفية المشاريع")}">${FILT.map((f) => `<button type="button" data-f="${f[0]}" aria-pressed="${flt === f[0]}">${t(f[1])}</button>`).join("")}</div></section>
<section class="sec" style="border:0;padding-top:0"><div class="work"><div id="rows">${rowsHtml()}</div><aside class="pv" aria-hidden="true"><img alt="" hidden><div class="ph">${t(P[0].t)}</div></aside></div></section>`,
  about:
    () => `<section class="top"><p class="mono">${L("About", "نبذة")}</p><h1 class="d h1">${L("A little about how I work and what I care about.", "نبذة عن طريقة عملي وما يهمّني.")}</h1>
<p class="lead">${L("I’m a Product Designer and Front-End Developer based in Damascus, Syria. Over the past 5+ years, I’ve worked on digital products across government, fintech, healthcare, legal, real estate, and SaaS.", "أنا مصممة منتجات ومطوّرة واجهات أمامية، مقيمة في دمشق، سوريا. على مدى أكثر من 5 سنوات عملتُ على منتجات رقمية في القطاعات الحكومية والتقنية المالية والصحية والقانونية والعقارية وSaaS.")}</p>
<p class="lead mu" style="margin-top:12px">${L("I enjoy products where clarity, structure, and usability matter, particularly systems with complex workflows, multiple user roles, and information-heavy interfaces.", "أستمتع بالمنتجات التي يهمّ فيها الوضوح والبنية وسهولة الاستخدام، خاصة الأنظمة ذات مسارات العمل المعقّدة والأدوار المتعددة والواجهات كثيفة المعلومات.")}</p></section>
<section class="sec"><h2 class="d h2">${L("How I approach products", "كيف أقارب المنتجات")}</h2><div class="stp">${[
      [
        "1",
        "Understand",
        "الفهم",
        "Understand the problem, users, requirements, and context.",
        "فهم المشكلة والمستخدمين والمتطلبات والسياق.",
      ],
      [
        "2",
        "Structure",
        "الهيكلة",
        "Organise information, roles, priorities, and workflows.",
        "تنظيم المعلومات والأدوار والأولويات ومسارات العمل.",
      ],
      [
        "3",
        "Design",
        "التصميم",
        "Create user flows, wireframes, prototypes, and consistent interfaces.",
        "إنشاء مسارات المستخدم والإطارات السلكية والنماذج الأولية وواجهات متسقة.",
      ],
      [
        "4",
        "Build",
        "البناء",
        "Translate the design into responsive front-end components and working interfaces.",
        "تحويل التصميم إلى مكوّنات واجهة أمامية متجاوبة وواجهات تعمل.",
      ],
    ]
      .map(
        (s) =>
          `<div><span>${s[0]}</span><h3>${L(s[1], s[2])}</h3><p>${L(s[3], s[4])}</p></div>`,
      )
      .join("")}</div>
<p class="note">${L("Not every project follows every stage, and not every stage is performed independently. Each case study states what I actually did.", "لا يتبع كل مشروع كل مرحلة، ولا تُنفَّذ كل مرحلة بشكل مستقل. تذكر كل دراسة حالة ما قمتُ به فعلًا.")}</p></section>
<section class="sec"><h2 class="d h2">${L("What shapes my work", "ما يشكّل عملي")}</h2>${ul(
      [
        [
          ["Clarity over decoration", "الوضوح قبل الزخرفة"],
          [
            "Visual decisions should make information easier to understand and actions easier to complete.",
            "القرارات البصرية يجب أن تجعل المعلومات أسهل فهمًا والإجراءات أسهل إتمامًا.",
          ],
        ],
        [
          ["Structure before screens", "البنية قبل الشاشات"],
          [
            "Roles, requirements and workflows give interface design a stronger foundation.",
            "الأدوار والمتطلبات ومسارات العمل تمنح تصميم الواجهات أساسًا أقوى.",
          ],
        ],
        [
          ["Design connected to implementation", "تصميم مرتبط بالتنفيذ"],
          [
            "Decisions should consider how components and layouts will work in the final product.",
            "يجب أن تراعي القرارات كيف ستعمل المكوّنات والتخطيطات في المنتج النهائي.",
          ],
        ],
      ],
    )}</section>
<section class="sec"><h2 class="d h2">${L("Beyond the interface", "ما وراء الواجهة")}</h2><h2 class="d h2">${L("My interest goes beyond the interface.", "اهتمامي يتجاوز الواجهة.")}</h2>
<p class="lead" style="margin-top:0">${L("Working on digital products has made me interested in the decisions behind them: why a product is needed, how it creates value, and what it takes to turn an idea into something people can use. Alongside my work, I’m studying Business Administration and developing my understanding of technology, business, and entrepreneurship.", "جعلني العمل على المنتجات الرقمية مهتمة بالقرارات التي تقف خلفها: لماذا يُحتاج المنتج، وكيف يصنع قيمة، وما الذي يلزم لتحويل فكرة إلى شيء يستخدمه الناس. وإلى جانب عملي أدرس إدارة الأعمال وأطوّر فهمي للتقنية والأعمال وريادة الأعمال.")}</p>
<p class="note">${L("These are areas of interest and development, not claims of professional expertise.", "هذه مجالات اهتمام وتطوّر، وليست ادعاءً بخبرة مهنية.")}</p></section>
<section class="sec"><h2 class="d h2">${L("Education and learning", "التعليم والتعلّم")}</h2>${ul(
      [
        [
          ["Business Administration", "إدارة الأعمال"],
          ["University studies", "دراسة جامعية"],
        ],
      ],
    )}<ul class="list certs"><li><b><a href="https://coursera.org/verify/specialization/JGSX13IUBROX" target="_blank" rel="noopener">${L("User Experience Research and Design Specialization", "تخصص بحث وتصميم تجربة المستخدم")}</a></b><span>${L("University of Michigan", "جامعة ميشيغان")} · Coursera</span><small>${L("Credential ID", "معرّف الشهادة")}: JGSX13IUBROX</small><a class="kp-link" href="https://coursera.org/verify/specialization/JGSX13IUBROX" target="_blank" rel="noopener">${L("View certificate", "عرض الشهادة")} ↗</a></li><li><b><a href="https://coursera.org/verify/professional-cert/KL6ZM4LVAKGG" target="_blank" rel="noopener">${L("Google UX Design Professional Certificate", "شهادة Google المهنية في تصميم تجربة المستخدم")}</a></b><span>Google · Coursera</span><a class="kp-link" href="https://coursera.org/verify/professional-cert/KL6ZM4LVAKGG" target="_blank" rel="noopener">${L("View certificate", "عرض الشهادة")} ↗</a></li><li><b><a href="https://www.coursera.org/account/accomplishments/professional-cert/certificate/M4IPGF45RTB5" target="_blank" rel="noopener">${L("IBM Front-End Developer Professional Certificate", "شهادة IBM المهنية لمطوّر الواجهات الأمامية")}</a></b><span>IBM · Coursera</span><a class="kp-link" href="https://www.coursera.org/account/accomplishments/professional-cert/certificate/M4IPGF45RTB5" target="_blank" rel="noopener">${L("View certificate", "عرض الشهادة")} ↗</a></li><li><b><a href="https://coursera.org/verify/specialization/P0X9ACHQW7TT" target="_blank" rel="noopener">${L("Intermediate to Advanced: Professional Figma UI/UX Design", "متوسط إلى متقدم: تصميم UI/UX احترافي بـ Figma")}</a></b><span>Coursera</span><a class="kp-link" href="https://coursera.org/verify/specialization/P0X9ACHQW7TT" target="_blank" rel="noopener">${L("View certificate", "عرض الشهادة")} ↗</a></li></ul></section>
<section class="sec"><h2 class="d h2">${L("Skills", "المهارات")}</h2>${ul([
      [
        ["Product design", "تصميم المنتجات"],
        [
          "UX research · user flows · wireframing · information architecture · interaction design · prototyping · usability testing · UX audits",
          "بحث تجربة المستخدم · مسارات المستخدم · الإطارات السلكية · عمارة المعلومات · تصميم التفاعل · النماذج · اختبارات الاستخدام · مراجعات التجربة",
        ],
      ],
      [
        ["Front-end development", "تطوير الواجهات الأمامية"],
        [
          "HTML5 · CSS3 · JavaScript · TypeScript · React · Angular · SASS/SCSS · Bootstrap 5 · Tailwind CSS",
          "HTML5 · CSS3 · JavaScript · TypeScript · React · Angular · SASS/SCSS · Bootstrap 5 · Tailwind CSS",
        ],
      ],
      [
        ["Design systems and accessibility", "أنظمة التصميم وإمكانية الوصول"],
        [
          "Reusable components · design tokens · WCAG 2.1 practices · RTL/LTR · responsive design",
          "مكوّنات قابلة لإعادة الاستخدام · رموز التصميم · ممارسات WCAG 2.1 · RTL/LTR · التصميم المتجاوب",
        ],
      ],
      [
        ["Tools and collaboration", "الأدوات والتعاون"],
        [
          "Figma · Adobe XD · Git/GitHub · Jira · Agile/Scrum · cross-functional collaboration",
          "Figma · Adobe XD · Git/GitHub · Jira · Agile/Scrum · التعاون بين الفرق",
        ],
      ],
    ])}</section>`,
  experience:
    () => `<section class="top"><p class="mono">${L("Experience", "الخبرة")}</p><h1 class="d h1">${L("Experience across products, teams, and industries.", "خبرة عبر المنتجات والفرق والقطاعات.")}</h1></section>
<section class="sec" style="border:0;padding-top:0"><div class="tl">${EXP()
      .map(
        (e) =>
          `<article><p class="mono">${t(e[0])}</p><div><h3>${t(e[1])}</h3><p>${t(e[2])}</p>${e[3] ? `<ul>${e[3].map((x) => `<li>${t(x)}</li>`).join("")}</ul>` : ""}</div></article>`,
      )
      .join("")}</div></section>
<section class="sec"><h2 class="d h2">${L("Industries", "القطاعات")}</h2><p class="lead" style="margin-top:0">${L("Government · Fintech and financial services · Healthcare · Legal · Real estate · SaaS and enterprise", "حكومي · التقنية المالية والخدمات المالية · الرعاية الصحية · القانوني · العقارات · SaaS والمؤسسات")}</p></section>`,
  contact:
    () => `<section class="top"><p class="mono">${L("Contact", "تواصل")}</p><h1 class="d h1">${L("Let’s build something meaningful.", "لنبنِ شيئًا ذا معنى.")}</h1>
<p class="lead">${L("I’m open to professional opportunities, interesting digital product projects, and collaborations at the intersection of technology, design, and business.", "أنا منفتحة على الفرص المهنية ومشاريع المنتجات الرقمية المثيرة للاهتمام والتعاون في نقطة التقاء التقنية والتصميم والأعمال.")}</p></section>
<section class="sec" style="padding-top:0;border:0">${ul([
      [
        ["Professional opportunities", "فرص مهنية"],
        [
          "Product design, UI/UX, and front-end development roles.",
          "وظائف تصميم المنتجات وتجربة المستخدم وتطوير الواجهات الأمامية.",
        ],
      ],
      [
        ["Project collaboration", "التعاون في المشاريع"],
        [
          "Digital products, websites, and product development projects.",
          "منتجات رقمية ومواقع ومشاريع تطوير منتجات.",
        ],
      ],
      [
        ["Community and ecosystem", "المجتمع والمنظومة"],
        [
          "Startup initiatives, learning opportunities, and collaborations in the technology ecosystem.",
          "مبادرات ناشئة وفرص تعلّم وتعاون في منظومة التقنية.",
        ],
      ],
    ])}
<div class="btns"><a class="btn p" href="mailto:${EMAIL}">${EMAIL}</a><button class="btn" type="button" data-a="mail">${L("Copy email", "نسخ البريد")}</button><a class="btn" href="${LI}" target="_blank" rel="noopener">LinkedIn ↗</a><a class="btn" href="https://github.com/aljassemmalath" target="_blank" rel="noopener">GitHub ↗</a></div>
<p class="mono" id="live" role="status" aria-live="polite" style="margin-top:14px"></p><p class="mono">${L("Damascus, Syria", "دمشق، سوريا")}</p></section>`,
};
function caseHtml(p) {
  const n = P.indexOf(p),
    pv = P[(n + P.length - 1) % P.length],
    nx = P[(n + 1) % P.length];
  const facts = [
    [U.fr, p.r],
    [U.fp, p.p],
    [U.fc, p.c],
    [U.fs, p.st],
  ];
  const secs = p.S.map((s, i) => {
    const b = s[1];
    return {
      h: t([s[0], HEAD[s[0]]]),
      i,
      hide: p.id === "inaba" && s[0] === "Outcome and limits",
      html: Array.isArray(b[0])
        ? `<ul>${b.map((x) => `<li>${t(x)}</li>`).join("")}</ul>`
        : `<p class="lead">${t(b)}</p>`,
    };
  });
  const ls = Object.entries(p.links)
    .map(([k, v]) => `<a href="${v}" target="_blank" rel="noopener">${k} ↗</a>`)
    .join("");
  const toc =
    secs.length > 2
      ? `<div class="toc" role="group" aria-label="${L("On this page", "في هذه الصفحة")}">${secs
          .filter((s) => !s.hide)
          .map((s) => `<button type="button" data-s="s${s.i}">${s.h}</button>`)
          .join("")}</div>`
      : "";
  const svs = SV.filter((s) => s.proj.some((x) => x[0] === p.id));
  return `<section class="top cs"><p class="mono">${t(p.c)}</p><div class="cs-head"><div class="cs-title"><h1 class="d h1">${t(p.hl)}</h1><p class="lead mu"><b style="color:var(--tx)">${t(p.t)}</b> · ${t(p.s)}</p></div>${ls ? `<aside class="cs-lnk"><h2 class="d h2" style="margin:0;margin-bottom:10px">${t(U.ln)}</h2><div class="lnk">${ls}</div></aside>` : ""}</div>
 ${p.img ? `<button class="hb" type="button" aria-label="${t(ALT[p.id])}" data-z="${p.id}"><img src="${IMG[p.id]}" alt="${t(ALT[p.id])}"></button>` : ""}
 <dl class="facts">${facts.map((f) => `<div><dt class="mono">${t(f[0])}</dt><dd>${t(f[1])}</dd></div>`).join("")}</dl>
 <p class="lead" style="margin-top:0">${t(p.d)}</p>${p.conf ? `<p class="note">${t(U.cn)}</p>` : ""}${toc}
 ${secs.map((s) => `<div class="sec-block"${s.hide ? " hidden" : ""}><h2 class="d h2" id="s${s.i}" tabindex="-1">${s.h}</h2>${s.html}</div>`).join("")}
 </section>
 ${svs.length ? `<section class="sec"><h2 class="d h2">${L("Services this project demonstrates", "الخدمات التي يُظهرها هذا المشروع")}</h2><div class="rel">${svs.map((o) => `<a href="#${o.id}"><span class="mono" style="margin:0">${o.n} · ${t(o.k)}</span><b>${t(o.t)}</b><span>${t(o.proj.find((x) => x[0] === p.id)[1])}</span></a>`).join("")}</div></section>` : ""}
 <section class="sec idx"><h2 class="d h2">${L("Next and previous", "التالي والسابق")}</h2><a href="#${pv.id}"><span class="no">${L("Prev", "السابق")}</span><span><b>${t(pv.t)}</b><small>${t(pv.s)}</small></span><span class="ar" aria-hidden="true">${lang === "ar" ? "→" : "←"}</span></a><a href="#${nx.id}"><span class="no">${L("Next", "التالي")}</span><span><b>${t(nx.t)}</b><small>${t(nx.s)}</small></span><span class="ar" aria-hidden="true">${arw()}</span></a><a href="#work"><span class="no">${L("All", "الكل")}</span><span><b>${L("Back to all work", "العودة إلى كل الأعمال")}</b></span><span class="ar" aria-hidden="true">${arw()}</span></a></section>`;
}
