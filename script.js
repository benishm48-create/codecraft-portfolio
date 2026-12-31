// ===== EDIT YOUR CONTENT HERE =====
const GITHUB = "https://github.com/benishm48-create",
  LINKEDIN = "https://www.linkedin.com/in/benish-m-9a60593b4";
const FORM_ENDPOINT = ""; // paste a Formspree or similar URL after hosting
// optional fields: image, video, demo, repo
const PROJECTS = [
  {
    t: "Blessings Boutique: E-commerce",
    c: "Full-Stack Development,E-Commerce,Frontend Development,Backend Development",
    d: "Freelance full-stack store with product and inventory management, orders, checkout, payments, customer notifications and a protected admin.",
    s: "Python, FastAPI, React.js, PostgreSQL, SQLAlchemy, REST APIs",
    image: "images/blessings-boutique.png",
    demo: "https://blessings-boutique.onrender.com/",
    repo: "https://github.com/benishm48-create/blessings-boutique",
  },
  {
    t: "Student Management System (Odoo 19)",
    c: "Odoo ERP Development",
    d: "Students, classes, subjects, departments, teachers, semesters, fees and marks; enrollment workflows, wizards, groups, record rules and QWeb PDF reports.",
    s: "Python, Odoo 19, PostgreSQL, XML, QWeb",
    image: "images/Student Management.png",
    repo: GITHUB + "/student-management-odoo19",
    demo: "",
    shots: GITHUB + "/student-management-odoo19/tree/main/screenshots",
  },
  {
    t: "Blessings Boutique: Branding and marketing",
    c: "Digital Marketing,Branding and Design",
    d: "Branding and logo, social media, SEO, Meta Ads and Google Ads activities.",
    s: "Photoshop, AI tools, Meta Ads, SEO",
    image: "images/branding.png",
    demo: "https://blessings-boutique.onrender.com/",
  },
];
const GALLERY_CATS = [
  "Logo design",
  "Social media posts",
  "Poster design",
  "Video content",
  "Branding",
  "SEO and campaigns",
];
// Put your real creative work here. Image files go in images/gallery/
const GALLERY = [
  { t: "SocialFlow: logo design", c: "Logo design", image: "images/gallery/socialflow-logo.jpg", d: "Logo design for SocialFlow, built around an SF monogram with the tagline Connect. Automate. Elevate.", s: "" },
  { t: "Blessings Boutique: logo design", c: "Logo design,Branding", image: "images/gallery/blessings-logo.jpg", d: "Logo design for Blessings Boutique, part of the boutique branding work.", s: "" },
  { t: "ID card design", c: "Branding", image: "images/gallery/id-card.jpg", d: "Personal ID card design for a video editor profile.", s: "" },
];
// ==================================

// ========== HELPERS ==========
const $ = (s) => document.querySelector(s),
  el = (p, tag, html, cls) => {
    const e = document.createElement(tag);
    e.innerHTML = html;
    if (cls) e.className = cls;
    p.append(e);
    return e;
  };

// ========== NAVBAR ==========
const link = (p, n, h) => (el(p, "a", n).href = "#" + (h || n.toLowerCase()));
const closeDrops = (keep) =>
  document.querySelectorAll(".drop").forEach((d) => {
    if (d != keep) {
      d.classList.remove("show");
      d.firstChild.setAttribute("aria-expanded", "false");
    }
  });
[
  ["Home"],
  ["About"],
  ["Gallery", ["Developer", "Odoo", "Marketing", "Projects"]],
  ["Skills"],
  ["Experience", ["Experience", "Education"]],
  ["Contact"],
].forEach(([n, sub]) => {
  if (!sub) return link($("#nav"), n);
  const d = el($("#nav"), "div", "", "drop"),
    t = el(d, "button", n + " ▾"),
    m = el(d, "div", "");
  t.setAttribute("aria-expanded", "false");
  sub.forEach((x) => link(m, x));
  t.onclick = () => {
    closeDrops(d);
    t.setAttribute("aria-expanded", d.classList.toggle("show"));
  };
});
addEventListener("click", (e) => {
  if (!e.target.closest(".drop") || e.target.tagName == "A") closeDrops();
});
addEventListener("keydown", (e) => {
  if (e.key == "Escape") closeDrops();
});
document.querySelectorAll(".gh").forEach((a) => (a.href = GITHUB));
document.querySelectorAll(".li").forEach((a) => (a.href = LINKEDIN));
$("#menu").onclick = (e) =>
  e.target.setAttribute("aria-expanded", $("#nav").classList.toggle("open"));
$("#nav").onclick = (e) => {
  if (e.target.tagName == "A") $("#nav").classList.remove("open");
};

// ========== LIGHT / DARK THEME ==========
const root = document.documentElement;
try {
  const t = localStorage.getItem("cc-theme");
  if (t) root.dataset.theme = t;
} catch (e) {}
const isDark = () =>
  root.dataset.theme
    ? root.dataset.theme == "dark"
    : matchMedia("(prefers-color-scheme:dark)").matches;
const paint = () => {
  $("#theme").classList.toggle("d", isDark());
  $("#theme").setAttribute(
    "aria-label",
    isDark() ? "Switch to light theme" : "Switch to dark theme",
  );
};
paint();
$("#theme").onclick = () => {
  root.dataset.theme = isDark() ? "light" : "dark";
  paint();
  try {
    localStorage.setItem("cc-theme", root.dataset.theme);
  } catch (e) {}
};
addEventListener(
  "scroll",
  () => ($("#bar").style.width = (100 * scrollY) / (root.scrollHeight - innerHeight) + "%"),
);

// ========== DEVELOPER AND ODOO ==========
function pick(box, items, fn) {
  items.forEach((n, i) => {
    const b = el(box, "button", n, "ghost");
    b.onclick = () => {
      [...box.children].forEach((x) => x.classList.toggle("on", x == b));
      fn(i, n);
    };
    if (!i) b.click();
  });
}
const CODE = [
  ["React", "const [cart, setCart] = useState([]);\n// reusable UI with Bootstrap or Tailwind CSS"],
  [
    "FastAPI",
    '@app.get("/products")\ndef products(db: Session = Depends(get_db)):\n    return db.query(Product).all()',
  ],
  ["PostgreSQL", "SELECT name, stock FROM products\nWHERE stock < 5;"],
  ["Python and JS", "# the two languages behind my projects\nHTML5 · CSS3 · REST APIs"],
  ["Git and Docker", "git switch -c feature/checkout\ndocker compose up --build"],
];
pick(
  $("#tabs"),
  CODE.map((c) => c[0]),
  (i) => ($("#code").textContent = CODE[i][1]),
);
const FLOW = [
  "A sale.order starts in draft. Custom fields and views extend it with XML.",
  "The quotation is sent as a QWeb PDF.",
  "Confirming runs Python business logic through the ORM.",
  "Groups, access rights and record rules control who sees each order.",
];
pick(
  $("#flow"),
  ["Quotation", "Send", "Confirm", "Secure"],
  (i) => ($("#step").textContent = FLOW[i]),
);

// ========== PROJECTS AND GALLERY ==========
function show(p) {
  $("#dc").innerHTML =
    `<h3>${p.t}</h3>${p.video ? `<video controls src="${p.video}"></video>` : p.image ? `<img alt="" src="${p.image}">` : '<div class="thumb">Screenshot coming soon</div>'}<p>${p.d}</p><p><b>${p.s}</b></p><p>` +
    [
      ["demo", "Live demo"],
      ["repo", "GitHub"],
      ["shots", "Screenshots"],
    ]
      .map(([k, n]) =>
        p[k] ? `<a class="btn" target="_blank" rel="noopener" href="${p[k]}">${n}</a> ` : "",
      )
      .join("") +
    "</p>";
  $("#dlg").showModal();
}
function list(f, g, data, extra = []) {
  const cats = ["All", ...new Set([...extra, ...data.flatMap((p) => p.c.split(","))])];
  $(f).innerHTML = "";
  pick($(f), cats, (i, c) => {
    $(g).innerHTML = "";
    const items = data.filter((p) => !i || p.c.split(",").includes(c));
    if (!items.length) el($(g), "p", "New work in this category is coming soon.", "empty");
    items.forEach((p) => {
      const k = el(
        $(g),
        "article",
        `<div class="thumb">${p.image ? `<img src="${p.image}" alt="" loading="lazy" onerror="this.remove()">` : p.c.split(",")[0]}</div><h3>${p.t}</h3><p>${p.s || ""}</p>`,
        "card",
      );
      el(k, "button", "View details").onclick = () => show(p);
    });
  });
}
list("#pf", "#pg", PROJECTS);
list("#gf", "#gg", GALLERY, GALLERY_CATS);
Object.entries({
  Languages: "Python, JavaScript",
  Web: "HTML5, CSS3, React.js, Bootstrap, Tailwind CSS, FastAPI, REST APIs",
  ERP: "Odoo 19, Odoo ORM, XML, QWeb, Module Development",
  Data: "PostgreSQL",
  Tools: "Git, GitHub, VS Code, Docker, Windows, Ubuntu/Linux",
  Marketing: "Meta Ads, Google Ads, SEO, Campaign Monitoring, Content Planning",
}).forEach(([k, v]) => el($("#sk"), "div", `<h3>${k}</h3>${v}`, "card"));

// ========== CONTACT FORM ==========
$("#form").onsubmit = async (e) => {
  e.preventDefault();
  const f = new FormData(e.target),
    s = $("#status");
  if (FORM_ENDPOINT) {
    s.textContent = "Sending…";
    try {
      const r = await fetch(FORM_ENDPOINT, {
        method: "POST",
        body: f,
        headers: { Accept: "application/json" },
      });
      if (!r.ok) throw 0;
      s.textContent = "Message sent.";
      e.target.reset();
    } catch (x) {
      s.textContent = "Not sent. Please email benishm48@gmail.com.";
    }
  } else {
    const u = `mailto:benishm48@gmail.com?subject=${encodeURIComponent(f.get("subject"))}&body=${encodeURIComponent(f.get("message") + "\n\n" + f.get("name") + " " + f.get("email"))}`;
    s.innerHTML = `Your message is ready but not sent yet. <a href="${u}">Open it in your email app</a>, or write to benishm48@gmail.com.`;
  }
};

// ========== IMAGE TILT ==========
document.querySelectorAll(".art").forEach((a) => {
  if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
  a.onpointermove = (e) => {
    if (e.pointerType != "mouse") return;
    const b = a.getBoundingClientRect();
    a.style.transform = `perspective(900px) rotateY(${((e.clientX - b.left) / b.width - 0.5) * 6}deg) rotateX(${(0.5 - (e.clientY - b.top) / b.height) * 6}deg)`;
  };
  a.onpointerleave = () => (a.style.transform = "");
});
const MOD = {
  Students:
    "class_id (Many2one)\nsubject_ids (Many2many)\nfees, marks\nEnrollment wizard, QWeb PDF report",
  Classes: "student_ids (One2many)",
  Subjects: "student_ids (Many2many)",
  Teachers: "department_id links teachers to departments",
  Departments: "Groups teachers and classes",
  Semesters: "Organises the academic terms",
};
pick($("#mods"), Object.keys(MOD), (i, n) => ($("#mod").textContent = MOD[n]));

// ========== CARD CLICK ANIMATION ==========
document.addEventListener("click", (e) => {
  const c = e.target.closest(".card");
  if (!c) return;
  c.classList.remove("pop");
  void c.offsetWidth;
  c.classList.add("pop");
});
