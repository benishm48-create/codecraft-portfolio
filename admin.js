// Admin panel: only works after firebase-config.js is filled. Visitors never see it.
(function () {
  const cfg = window.FIREBASE_CONFIG;
  if (!cfg) return;
  const V = "https://www.gstatic.com/firebasejs/10.12.2/";
  const load = (src) =>
    new Promise((ok) => {
      const s = document.createElement("script");
      s.src = src;
      s.onload = ok;
      document.head.append(s);
    });
  const PROJECT_CATS = [
    "Full-Stack Development",
    "Odoo ERP Development",
    "Frontend Development",
    "Backend Development",
    "E-Commerce",
    "Digital Marketing",
    "Branding and Design",
  ];
  let db,
    auth,
    admin = false;

  load(V + "firebase-app-compat.js")
    .then(() =>
      Promise.all([load(V + "firebase-auth-compat.js"), load(V + "firebase-firestore-compat.js")]),
    )
    .then(init);

  async function refresh() {
    try {
      const snap = await db.collection("projects").orderBy("created", "desc").get();
      [PROJECTS, GALLERY].forEach((a) => {
        for (let i = a.length - 1; i >= 0; i--) if (a[i].id) a.splice(i, 1);
      });
      snap.forEach((d) => {
        const p = { id: d.id, ...d.data() };
        (p.kind === "gallery" ? GALLERY : PROJECTS).push(p);
      });
      list("#pf", "#pg", PROJECTS);
      list("#gf", "#gg", GALLERY, GALLERY_CATS);
    } catch (e) {
      console.warn("Could not load saved projects", e);
    }
  }

  function modal(html) {
    const d = document.createElement("dialog");
    d.innerHTML = html + '<form method="dialog"><button class="ghost">Close</button></form>';
    d.onclose = () => d.remove();
    document.body.append(d);
    d.showModal();
    return d;
  }

  function compress(file) {
    return new Promise((ok, fail) => {
      const img = new Image();
      img.onload = () => {
        const k = Math.min(1, 1200 / Math.max(img.width, img.height)),
          c = document.createElement("canvas");
        c.width = img.width * k;
        c.height = img.height * k;
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        const out = c.toDataURL("image/jpeg", 0.8);
        out.length > 900000 ? fail("Image is too large, use a smaller one.") : ok(out);
      };
      img.onerror = () => fail("Could not read this image.");
      img.src = URL.createObjectURL(file);
    });
  }

  function addForm() {
    const d = modal(`<h3>Add new work</h3><form id="af" style="display:grid;gap:8px">
      <label>Type<select name="kind"><option value="project">Project</option><option value="gallery">Creative gallery</option></select></label>
      <label>Title<input name="t" required></label>
      <fieldset id="cats" style="border:0;padding:0"></fieldset>
      <label>Description<textarea name="d" rows="3" required></textarea></label>
      <label>Tech stack or tools<input name="s"></label>
      <label>Live demo link<input name="demo" type="url"></label>
      <label>GitHub link<input name="repo" type="url"></label>
      <label>Image<input name="img" type="file" accept="image/*"></label>
      <button>Save</button><p id="am" role="status"></p></form>`);
    const f = d.querySelector("#af");
    const drawCats = () => {
      const list_ = f.kind.value === "gallery" ? GALLERY_CATS : PROJECT_CATS;
      d.querySelector("#cats").innerHTML =
        "Category " +
        list_
          .map(
            (c) =>
              `<label style="display:block"><input type="checkbox" value="${c}" style="width:auto"> ${c}</label>`,
          )
          .join("");
    };
    drawCats();
    f.kind.onchange = drawCats;
    f.onsubmit = async (e) => {
      e.preventDefault();
      const m = d.querySelector("#am"),
        cats = [...d.querySelectorAll("#cats input:checked")].map((x) => x.value);
      if (!cats.length) return (m.textContent = "Pick at least one category.");
      m.textContent = "Saving…";
      try {
        const doc = {
          kind: f.kind.value,
          t: f.t.value,
          c: cats.join(","),
          d: f.d.value,
          s: f.s.value,
          demo: f.demo.value,
          repo: f.repo.value,
          created: Date.now(),
        };
        if (f.img.files[0]) doc.image = await compress(f.img.files[0]);
        await db.collection("projects").add(doc);
        d.close();
        refresh();
      } catch (err) {
        m.textContent =
          typeof err === "string" ? err : "Save failed. Check Firestore rules and login.";
      }
    };
  }

  function loginForm() {
    const d = modal(
      `<h3>Admin login</h3><form id="lf" style="display:grid;gap:8px"><input name="e" type="email" placeholder="Email" required><input name="p" type="password" placeholder="Password" required><button>Login</button><p id="lm" role="status"></p></form>`,
    );
    d.querySelector("#lf").onsubmit = async (e) => {
      e.preventDefault();
      try {
        await auth.signInWithEmailAndPassword(e.target.e.value, e.target.p.value);
        d.close();
      } catch (x) {
        d.querySelector("#lm").textContent = "Login failed.";
      }
    };
  }

  function init() {
    firebase.initializeApp(cfg);
    auth = firebase.auth();
    db = firebase.firestore();
    const a = document.createElement("a");
    a.href = "#";
    a.textContent = "Admin";
    a.style.opacity = ".5";
    document.querySelector(".end").append(a);
    const bar = document.createElement("div");
    bar.className = "adminbar";
    bar.hidden = true;
    bar.innerHTML =
      '<button id="addp">+ Add project</button><button id="outp" class="ghost">Logout</button>';
    document.body.append(bar);
    a.onclick = (e) => {
      e.preventDefault();
      admin ? addForm() : loginForm();
    };
    bar.querySelector("#addp").onclick = addForm;
    bar.querySelector("#outp").onclick = () => auth.signOut();
    auth.onAuthStateChanged((u) => {
      admin = !!u && u.email === window.ADMIN_EMAIL;
      if (u && !admin) auth.signOut();
      bar.hidden = !admin;
    });
    const baseShow = show;
    show = (p) => {
      baseShow(p);
      if (admin && p.id) {
        const b = el($("#dc"), "button", "Delete this item", "ghost");
        b.onclick = async () => {
          if (!confirm("Delete this item permanently?")) return;
          await db.collection("projects").doc(p.id).delete();
          $("#dlg").close();
          refresh();
        };
      }
    };
    refresh();
  }
})();
