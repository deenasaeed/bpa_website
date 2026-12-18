/* =========================================================
   Marlowby: site behavior
   One script for every page. Each feature checks that its
   elements exist on the current page before it starts.
   Sections:
     1. Helpers           6. Order checkout
     2. Menu & header     7. Home page (hero, box, map)
     3. Scroll engine     8. Inner pages
     4. Site search       9. Forms
     5. City pop-up      10. Reveal on scroll
   ========================================================= */
(() => {
  "use strict";

  /* A reload always opens at the top of the page (the hero), not wherever the
     browser last was or the #section a "skip" link left in the address bar.
     Links from other pages to a section (faq.html#contact) still jump there. */
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  const navEntry = performance.getEntriesByType && performance.getEntriesByType("navigation")[0];
  if (navEntry && navEntry.type === "reload") {
    if (location.hash) history.replaceState(null, "", location.pathname + location.search);
    const toTopNow = () => window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    toTopNow();
    window.addEventListener("load", () => { toTopNow(); requestAnimationFrame(toTopNow); }, { once: true });
  }

  /* ---------- 1. Helpers ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const money = n => "$" + (Math.round(n * 100) / 100).toFixed(Math.abs(n % 1) > 0.001 ? 2 : 0);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const store = {
    get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
    set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode: ignore */ } }
  };
  const motionOK = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!motionOK) document.documentElement.classList.add("reduce");

  let toastTimer;
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg; t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
  }

  /* Launch schedule: the first box ships January 2027, one city per month (CITIES is in route order). */
  const LAUNCH_YEAR = 2027;
  const cityById = id => CITIES.find(c => c.id === id);
  const routeNo = c => String(CITIES.indexOf(c) + 1).padStart(2, "0");
  const shipDate = c => {                       // first Monday of that city's month
    const d = new Date(LAUNCH_YEAR, CITIES.indexOf(c), 1);
    d.setDate(1 + ((8 - d.getDay()) % 7));
    return d;
  };
  const fmtDate = d => d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" });
  const shortDate = d => d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  const monthLabel = c => `${c.month} ${LAUNCH_YEAR}`;
  const short = c => c.name.split(",")[0];
  /* Put a real photo (from PHOTOS in data.js) into a frame, with its credit. */
  const photoTag = (key, w = 960, eager = false) =>
    `<img src="${photoURL(key, w)}" alt="${esc(PHOTOS[key].alt)}" width="960" height="640" ${eager ? "" : 'loading="lazy"'} decoding="async">`;
  const creditTag = key => `<span class="photo-credit">Photo: ${esc(PHOTOS[key].by)}, ${esc(PHOTOS[key].lic)}</span>`;
  const setPhoto = (el, key, w = 960) => { if (el) el.innerHTML = photoTag(key, w, true) + creditTag(key); };
  const lowerFirst = t => t.charAt(0).toLowerCase() + t.slice(1);
  const listJoin = a => a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " and " + a[a.length - 1];

  /* Saved cities are shared by the route page, passport and city pop-up. */
  const saved = new Set(store.get("marlowby.saved", []));
  const savedListeners = [];
  function toggleSave(id) {
    const c = cityById(id);
    if (saved.has(id)) { saved.delete(id); toast(short(c) + " removed from your passport"); }
    else { saved.add(id); toast(short(c) + " stamped into your passport ♥"); }
    store.set("marlowby.saved", [...saved]);
    savedListeners.forEach(fn => fn(id));
  }

  /* ---------- 2. Menu & header ---------- */
  const header = $("#siteHeader"), navToggle = $("#navToggle"), navMenu = $("#navMenu");
  const navBackdrop = $("#navBackdrop"), navClose = $("#navClose");
  const pageRegions = [header, $("#main"), $(".site-footer")];
  function setMenu(open) {
    if (navMenu.classList.contains("open") === open) return;
    navMenu.classList.toggle("open", open);
    navBackdrop.classList.toggle("open", open);
    navMenu.inert = !open;                                   // a hidden menu can't be tabbed into
    pageRegions.forEach(el => { el.inert = open; });         // keep focus inside the open menu
    document.body.classList.toggle("menu-locked", open);
    navToggle.setAttribute("aria-expanded", open);
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    if (open) navClose.focus(); else navToggle.focus({ preventScroll: true });
  }
  navToggle.addEventListener("click", () => setMenu(true));
  navClose.addEventListener("click", () => setMenu(false));
  navBackdrop.addEventListener("click", () => setMenu(false));
  $$("#navMenu a, #navMenu [data-open-subscribe]").forEach(a => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

  const drawerNext = $("#drawerNext");                        // "next box" teaser at the foot of the menu
  if (drawerNext) {
    const c = CITIES[0];
    drawerNext.innerHTML = `<div class="dn-photo">${photoTag(c.id, 330)}</div><div><small>Next box · ships ${shortDate(shipDate(c))}</small><b>${esc(c.name)}</b></div>`;
  }

  const toTop = $("#toTop");
  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: motionOK ? "smooth" : "auto" }));

  /* ---------- 3. Scroll engine ----------
     Every scroll-linked effect registers here. One requestAnimationFrame
     per frame keeps scrolling smooth even with several effects. */
  const scrollFns = [];
  let ticking = false;
  function runScroll() {
    ticking = false;
    const y = window.scrollY, vh = window.innerHeight;
    scrollFns.forEach(fn => fn(y, vh));
  }
  const requestScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(runScroll); } };
  window.addEventListener("scroll", requestScroll, { passive: true });
  window.addEventListener("resize", requestScroll);

  scrollFns.push((y, vh) => {
    header.classList.toggle("scrolled", y > 24);
    toTop.hidden = y < 700;
    const max = document.documentElement.scrollHeight - vh;
    $("#scrollBar").style.transform = `scaleX(${max > 0 ? clamp(y / max) : 0})`;
  });

  /* Progress (0 to 1) of a tall "track" while its sticky stage is pinned. */
  function trackProgress(track) {
    const r = track.getBoundingClientRect();
    const stage = track.firstElementChild;
    const travel = r.height - stage.offsetHeight;
    return travel > 0 ? clamp(-r.top / travel) : 1;
  }

  /* ---------- 4. Site search ---------- */
  const searchModal = $("#searchModal"), searchInput = $("#searchInput"), searchResults = $("#searchResults");
  const allMakers = CITIES.flatMap(c => c.makers.map(m => ({ ...m, city: c })));
  const searchIndex = [
    ...PAGES.map(p => ({ group: "Pages", title: p.t, desc: p.d, href: p.u, extra: p.k || "" })),
    ...CITIES.map(c => ({ group: "Cities", title: c.name, desc: `${monthLabel(c)} box · ${c.tagline}`, city: c.id,
      extra: c.makers.map(m => m.i).join(" ") + " " + c.experience.title + " " + c.state })),
    ...allMakers.map(m => ({ group: "Makers", title: m.n, desc: `${m.i} · ${m.city.name}`, city: m.city.id, extra: m.t })),
    ...FAQ.map((f, i) => ({ group: "Questions", title: f.q, desc: f.a.slice(0, 90) + "…", href: `faq.html#q${i}`, extra: f.topic }))
  ];
  function runSearch(q) {
    q = q.trim().toLowerCase();
    if (!q) {
      searchResults.innerHTML = `<p class="search-hint">Search ${CITIES.length} cities, ${allMakers.length} makers, ${FAQ.length} questions and every page.</p>
        <div class="search-suggest">${["pricing", "gift", "Seattle", "candle", "shipping"].map(s => `<button type="button" class="chip" data-suggest="${s}">${s}</button>`).join("")}</div>`;
      $$("[data-suggest]", searchResults).forEach(b => b.addEventListener("click", () => { searchInput.value = b.dataset.suggest; runSearch(b.dataset.suggest); searchInput.focus(); }));
      return;
    }
    /* strip simple endings so "candles", "subscribing" and "prices" still match */
    const stem = w => w.length > 4 ? w.replace(/(ings?|ions?|ed|es|s)$/, "") : w;
    const words = q.split(/\s+/).map(stem).filter(Boolean);
    const hits = searchIndex.map(it => {
      const title = it.title.toLowerCase(), body = (it.desc + " " + (it.extra || "")).toLowerCase();
      let score = it.group === "Pages" ? 0.5 : 0;           // pages win ties
      for (const w of words) {
        if (title.includes(w)) score += title.startsWith(w) ? 4 : 3;
        else if (body.includes(w)) score += 1;
        else return null;                                     // every word must match somewhere
      }
      return { ...it, score };
    }).filter(Boolean).sort((a, b) => b.score - a.score);
    if (!hits.length) { searchResults.innerHTML = `<p class="search-hint">Nothing matches “${esc(q)}”. Try a city, a product like “honey”, or “shipping”.</p>`; return; }
    const groups = ["Pages", "Cities", "Makers", "Questions"];
    searchResults.innerHTML = `<p class="sr">${hits.length} ${hits.length === 1 ? "result" : "results"}</p>` + groups.map(g => {
      const items = hits.filter(h => h.group === g).slice(0, 5);
      if (!items.length) return "";
      return `<h3 class="search-group">${g}</h3><ul>` + items.map(h => {
        const inner = `<strong>${esc(h.title)}</strong><span>${esc(h.desc)}</span>`;
        return h.city ? `<li><button type="button" class="search-hit" data-city="${h.city}">${inner}</button></li>`
                      : `<li><a class="search-hit" href="${h.href}">${inner}</a></li>`;
      }).join("") + "</ul>";
    }).join("");
    $$("button.search-hit", searchResults).forEach(b => b.addEventListener("click", () => { searchModal.close(); openCity(b.dataset.city); }));
    $$("a.search-hit", searchResults).forEach(a => a.addEventListener("click", e => {
      searchModal.close();
      if (a.getAttribute("href") === "#order") { e.preventDefault(); openSubscribe(); }
    }));
  }
  function openSearch() { searchInput.value = ""; runSearch(""); searchModal.showModal(); searchInput.focus(); }
  $("#searchOpen").addEventListener("click", openSearch);
  searchInput.addEventListener("input", e => runSearch(e.target.value));
  document.addEventListener("keydown", e => {
    const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) || document.activeElement.isContentEditable;
    if (e.key === "/" && !typing && !document.querySelector("dialog[open]")) { e.preventDefault(); openSearch(); }
  });

  /* ---------- 5. City pop-up ---------- */
  function wireDialog(d) {
    d.addEventListener("click", e => { if (e.target === d) d.close(); });   // click outside the paper closes it
    $$("[data-close]", d).forEach(b => b.addEventListener("click", () => d.close()));
  }
  const cityModal = $("#cityModal"), subModal = $("#subModal");
  [cityModal, subModal, searchModal].forEach(wireDialog);

  let currentCity = null;
  function updateSaveBtn() {
    const on = saved.has(currentCity);
    $("#cmSave").textContent = on ? "♥ Saved to passport" : "♡ Save city";
    $("#cmSave").setAttribute("aria-pressed", on);
  }
  function openCity(id) {
    const c = cityById(id);
    if (!c) return;
    currentCity = id;
    setPhoto($("#cmArt"), c.id);
    $("#cmMonth").textContent = `No. ${routeNo(c)} · ${CITIES.indexOf(c) === 0 ? "Launch box · " : ""}${monthLabel(c)}`;
    $("#cmTitle").textContent = c.name;
    $("#cmBlurb").textContent = c.blurb;
    $("#cmMakers").innerHTML = c.makers.map(m => `<li><div><b>${esc(m.n)}</b><span>${esc(m.i)}</span></div><em>${m.t}</em></li>`).join("");
    $("#cmExp").innerHTML = `<span class="label">Cultural experience</span><b>${esc(c.experience.title)}</b><span>${esc(c.experience.text)}</span>
      <small>Ships ${fmtDate(shipDate(c))} · Supports ${esc(c.nonprofit)}</small>`;
    updateSaveBtn();
    cityModal.showModal();
  }
  $("#cmSave").addEventListener("click", () => toggleSave(currentCity));
  savedListeners.push(id => { if (id === currentCity) updateSaveBtn(); });
  $("#cmSubscribe").addEventListener("click", () => { cityModal.close(); openSubscribe({ city: currentCity }); });

  /* ---------- 6. Order checkout ---------- */
  let pane = 0;
  const sel = { plan: "signature", bill: 1, start: null, gift: 0 };
  const subSteps = $$("#subSteps li");
  const giftOff = m => (GIFTS.find(g => g.months === m) || { off: 0 }).off;
  const perBox = () => {
    const p = PLANS.find(x => x.id === sel.plan);
    return p.price * (1 - (sel.gift ? giftOff(sel.gift) : BILL_DISCOUNT[sel.bill]));
  };
  function renderChoices() {
    const off = sel.gift ? giftOff(sel.gift) : BILL_DISCOUNT[sel.bill];
    $("#subPlanChoices").innerHTML = PLANS.map(p => `<label class="choice"><input type="radio" name="plan" value="${p.id}" ${sel.plan === p.id ? "checked" : ""}>
        <span><strong>${p.name}</strong><small>${p.tag} · ${p.size}</small></span><b>${money(p.price * (1 - off))}<small>/box</small></b></label>`).join("") +
      (sel.gift
        ? `<label class="field field-tight">Gift length<select id="subBill">${GIFTS.map(g => `<option value="${g.months}">${g.months} boxes, paid once (save ${Math.round(g.off * 100)}%)</option>`).join("")}</select></label>`
        : `<label class="field field-tight">Billing<select id="subBill"><option value="1">Monthly</option><option value="3">Every 3 months (save 8%)</option><option value="12">Every 12 months (save 15%)</option></select></label>`);
    $("#subBill").value = sel.gift || sel.bill;
    $$("input[name=plan]").forEach(r => r.addEventListener("change", () => { sel.plan = r.value; }));
    $("#subBill").addEventListener("change", e => { if (sel.gift) sel.gift = +e.target.value; else sel.bill = +e.target.value; renderChoices(); setTermsText(); });
  }
  /* Consent text has to match how the order is paid. */
  function setTermsText() {
    $("#termsText").textContent = sel.gift
      ? `The gift is paid once, before the first box ships. It ends after ${sel.gift} boxes and does not renew.`
      : sel.bill === 1
        ? "I'm charged when each box ships, and I can skip or cancel any month."
        : `I'm charged for ${sel.bill} boxes when the first of them ships. The plan renews every ${sel.bill} months until I cancel.`;
  }
  function renderStartOptions() {
    $("#subStart").innerHTML = CITIES.map((c, i) => `<option value="${c.id}">${monthLabel(c)}: ${c.name}${i === 0 ? " (launch box)" : ""}</option>`).join("");
    if (sel.start) $("#subStart").value = sel.start;
  }
  function showPane(n) {
    pane = n;
    $$(".pane").forEach(p => p.classList.toggle("is-active", +p.dataset.pane === n));
    subSteps.forEach((li, i) => {
      li.classList.toggle("is-active", i === n); li.classList.toggle("done", i < n);
      if (i === n) li.setAttribute("aria-current", "step"); else li.removeAttribute("aria-current");
    });
    $("#subBack").style.visibility = n === 0 ? "hidden" : "visible";
    $("#subNext").textContent = n === 2 ? (sel.gift ? "Confirm gift" : "Confirm order") : "Continue";
    $("#subActions").hidden = n === 3;
    $("#subSteps").hidden = n === 3;
    $("#smTitle").textContent = [sel.gift ? "Give a Marlowby gift" : "Order your first box", sel.gift ? "Your details and the recipient's" : "Your details", "Review & confirm", "Confirmed"][n];
    $("#smTitle").classList.toggle("sr", n === 3);
  }
  function openSubscribe(opts = {}) {
    sel.plan = opts.plan || sel.plan;
    sel.start = opts.city || sel.start;
    sel.gift = opts.gift || 0;
    if (opts.bill) sel.bill = opts.bill;
    $("#subForm").reset();
    $$("#subForm .err").forEach(e => { e.textContent = ""; });
    $$("#subForm .bad").forEach(i => i.classList.remove("bad"));
    $("#giftFields").hidden = !sel.gift;                     // gift plans ask who the box is for
    $("#giftAsk").hidden = !!sel.gift;
    $("#doneStamp").innerHTML = `Confirmed<br><b>${sel.gift ? "Gift" : "Order"}</b>`;
    $("#shipLegend").textContent = sel.gift ? "Recipient's shipping address" : "Shipping address";
    setTermsText();
    renderChoices(); renderStartOptions(); showPane(0);
    subModal.showModal();
  }
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-open-subscribe]");
    if (b) openSubscribe();
  });

  const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const subRules = {
    fName: v => v.trim().length >= 2 ? "" : "Please enter your full name.",
    fEmail: v => EMAIL.test(v.trim()) ? "" : "Enter a valid email, like name@example.com.",
    fStreet: v => v.trim().length >= 5 ? "" : "Please enter a street address.",
    fCity: v => v.trim().length >= 2 ? "" : "Please enter a city.",
    fState: v => /^[A-Za-z]{2}$/.test(v.trim()) ? "" : "Use the 2-letter state code, like TX.",
    fZip: v => /^\d{5}$/.test(v) ? "" : "ZIP code must be 5 digits.",
    fTerms: (v, el) => el.checked ? "" : "Please check the box to continue."
  };
  const giftRules = {
    fRName: v => v.trim().length >= 2 ? "" : "Please enter the recipient's name.",
    fREmail: v => EMAIL.test(v.trim()) ? "" : "Enter the recipient's email, like name@example.com."
  };
  $("#fState").addEventListener("input", e => { e.target.value = e.target.value.replace(/[^a-z]/gi, "").toUpperCase(); });
  $("#fZip").addEventListener("input", e => { e.target.value = e.target.value.replace(/\D/g, ""); });

  function renderSummary() {
    const p = PLANS.find(x => x.id === sel.plan);
    const start = cityById($("#subStart").value);
    const boxes = sel.gift || sel.bill;
    const total = perBox() * boxes;
    $("#subSummary").innerHTML = `<dl>
      <dt>Name</dt><dd>${esc($("#fName").value)}</dd>
      <dt>Email</dt><dd>${esc($("#fEmail").value)}</dd>
      <dt>${sel.gift ? "Ship to" : "Shipping address"}</dt><dd>${esc($("#fStreet").value.trim())}, ${esc($("#fCity").value.trim())}, ${esc($("#fState").value)} ${esc($("#fZip").value)}</dd>
      <dt>Plan</dt><dd>${p.name} (${p.size})</dd>
      <dt>First box</dt><dd>${start.name}</dd>
      <dt>Ships</dt><dd>${fmtDate(shipDate(start))}</dd>
      ${sel.gift ? `<dt>Gift for</dt><dd>${esc($("#fRName").value)}</dd><dt>Gift card note</dt><dd>${esc($("#fRMsg").value.trim() || "No message")}</dd>`
                 : `<dt>Gift</dt><dd>${$("#fGift").value === "yes" ? "Yes, with a handwritten card" : "No"}</dd>`}
      <dt>Per box</dt><dd>${money(perBox())}</dd>
      <dt>${sel.gift ? "Gift boxes, paid once" : "Boxes per payment"}</dt><dd>${boxes}</dd>
      <dt>${sel.gift ? "Charged before the first box ships" : "Charged when it ships"}</dt><dd>${money(total)}</dd>
      <dt class="total">Due today</dt><dd class="total">$0.00</dd></dl>
      <p class="fine">Nothing is charged today. We'll email a secure payment link before your first box ships.</p>`;
  }
  $("#subBack").addEventListener("click", () => { if (pane > 0) showPane(pane - 1); });
  $("#subNext").addEventListener("click", () => {
    if (pane === 0) { showPane(1); $("#fName").focus(); }
    else if (pane === 1) { if (validate($("#subForm"), sel.gift ? { ...subRules, ...giftRules } : subRules)) { renderSummary(); showPane(2); } }
    else if (pane === 2) {
      const start = cityById($("#subStart").value);
      $("#doneTitle").textContent = "Thanks, " + $("#fName").value.trim().split(" ")[0] + ". Your order is in.";
      $("#doneText").textContent = sel.gift
        ? `${$("#fRName").value.trim()}'s first box, from ${start.name}, ships ${fmtDate(shipDate(start))}${$("#fRMsg").value.trim() ? ", with your note on a handwritten card" : ""}. We'll send your receipt to ${$("#fEmail").value.trim()}.`
        : `Your first box, from ${start.name}, ships ${fmtDate(shipDate(start))}. We'll email ${$("#fEmail").value.trim()} before then.`;
      showPane(3);
      $("#subModal [data-close].btn").focus();
      toast(sel.gift ? "Gift confirmed" : "Order confirmed");
    }
  });
  $("#subForm").addEventListener("submit", e => e.preventDefault());

  /* ---------- 9. Forms (shared validation) ----------
     rules: { inputId: (value, element) => "error message" or "" } */
  function validate(form, rules) {
    let first = null;
    Object.entries(rules).forEach(([id, fn]) => {
      const el = $("#" + id), msg = fn(el.value, el);
      const err = $(`[data-for=${id}]`, form);
      if (err) err.textContent = msg;
      el.classList.toggle("bad", !!msg);
      el.setAttribute("aria-invalid", !!msg);
      if (err) { err.id = err.id || "err-" + id; el.setAttribute("aria-describedby", err.id); }
      if (msg && !first) first = el;
    });
    if (first) first.focus();
    return !first;
  }
  function liveValidate(form, rules) {
    Object.keys(rules).forEach(id => {
      const el = $("#" + id);
      el.addEventListener(el.type === "checkbox" ? "change" : "input", () => {
        if (el.getAttribute("aria-invalid") !== "true") return;     // only re-check fields already flagged
        const msg = rules[id](el.value, el);
        $(`[data-for=${id}]`, form).textContent = msg;
        el.classList.toggle("bad", !!msg); el.setAttribute("aria-invalid", !!msg);
      });
    });
  }
  liveValidate($("#subForm"), { ...subRules, ...giftRules });
  function simpleForm(formId, rules, msgId, success) {
    const form = $("#" + formId);
    if (!form) return;
    liveValidate(form, rules);
    form.addEventListener("submit", e => {
      e.preventDefault();
      const msg = $("#" + msgId);
      if (validate(form, rules)) {
        msg.textContent = success(); msg.className = "form-msg ok";
        form.reset();
      } else { msg.textContent = "Please fix the highlighted fields."; msg.className = "form-msg bad"; }
    });
  }
  simpleForm("newsForm", { newsEmail: v => EMAIL.test(v.trim()) ? "" : "Enter a valid email address." }, "newsMsg",
    () => "Thanks. The first email arrives on December 21.");
  simpleForm("nomForm", {
    nBiz: v => v.trim().length >= 2 ? "" : "Please enter the business name.",
    nCity: v => /\S+,\s*\S+/.test(v) ? "" : "Enter a city and state, like Tulsa, OK.",
    nWhy: v => v.trim().length >= 10 ? "" : "Tell us a little more (at least 10 characters).",
    nEmail: v => EMAIL.test(v.trim()) ? "" : "Enter a valid email address."
  }, "nomMsg", () => `Thank you! ${$("#nBiz").value.trim()} is on our scouts' list.`);
  simpleForm("contactForm", {
    cName: v => v.trim().length >= 2 ? "" : "Please enter your name.",
    cEmail: v => EMAIL.test(v.trim()) ? "" : "Enter a valid email address.",
    cMsg: v => v.trim().length >= 10 ? "" : "Your message needs at least 10 characters."
  }, "contactMsg", () => `Thanks, ${$("#cName").value.trim().split(" ")[0]}! We'll reply within one business day.`);

  /* ---------- 7. Home page ---------- */

  /* Countdown to the first ship date */
  if ($("#countdown")) {
    const days = Math.ceil((shipDate(CITIES[0]) - new Date()) / 86400000);
    if (days > 0) $("#countdown").textContent = days;
    else { $("#countdown").textContent = "Live"; $("#countdownLabel").textContent = "Our first box has shipped"; }
  }

  /* Hero photo: preview each city's box in turn */
  if ($("#heroNext")) {
    let heroI = 0;
    const renderHero = () => {
      const c = CITIES[heroI];
      $("#heroMonth").textContent = heroI === 0 ? "Launch box · Jan 2027" : `Box No. ${routeNo(c)} · ${c.month.slice(0, 3)} ${LAUNCH_YEAR}`;
      $("#heroCity").textContent = c.name;
      $("#heroTagline").textContent = c.tagline;
      setPhoto($("#heroArt"), c.id);
      $("#heroItems").innerHTML = c.makers.map(m => `<li>${esc(m.i)}</li>`).join("");
      new Image().src = photoURL(CITIES[(heroI + 1) % CITIES.length].id);   // preload the next photo
    };
    $("#heroNext").addEventListener("click", () => { heroI = (heroI + 1) % CITIES.length; renderHero(); });
    $("#heroExplore").addEventListener("click", () => openCity(CITIES[heroI].id));
    renderHero();
  }

  /* Numbers count up when they scroll into view */
  function countUp(el) {
    const end = +el.dataset.count, dur = 1200, t0 = performance.now();
    (function tick(t) {
      const p = Math.min((t - t0) / dur, 1);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    })(t0);
  }
  if (motionOK && "IntersectionObserver" in window) {
    const cio = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { countUp(en.target); cio.unobserve(en.target); } }));
    $$("[data-count]").forEach(el => cio.observe(el));
  }

  /* Parallax: desk props drift at different speeds as you scroll */
  const drifters = $$("[data-speed]");
  if (drifters.length && motionOK) {
    scrollFns.push(y => {
      if (y > window.innerHeight * 1.4) return;                  // only while the hero is near view
      drifters.forEach(el => {
        el.style.translate = `0 ${(y * +el.dataset.speed).toFixed(1)}px`;
        if (el.dataset.spin) el.style.rotate = (y * +el.dataset.spin).toFixed(1) + "deg";
      });
    });
  }

  /* Unpacking the launch box: real photos of each item are laid on the
     desk one at a time as you scroll, like prints dropped on a pile. */
  const unboxTrack = $(".unbox-track");
  if (unboxTrack) {
    const LAY = [[-34, -26, -3], [38, -14, 2.5], [-22, 22, -1.5], [30, 30, 3], [-40, 6, 1.5], [6, -8, -1]];  // x, y (px), turn (deg)
    const list = $("#unboxList"), itemsBox = $("#unboxItems"), detail = $("#unboxDetail"), count = $("#unboxCount");
    list.innerHTML = UNBOX.map((it, i) => `<li><button type="button" data-item="${i}" aria-pressed="false"><span class="ul-num">${i + 1}</span><span><b>${esc(it.name)}</b><small>${esc(it.maker)}</small></span></button></li>`).join("");
    itemsBox.innerHTML = UNBOX.map((it, i) => {
      const [x, y, r] = LAY[i];
      return `<figure class="print" style="--x:${x}px;--y:${y}px;--rot:${r}deg">
        <span class="tape-strip" aria-hidden="true"></span>${photoTag(it.photo, 960)}
        <figcaption><b>${i + 1}</b> ${esc(it.name)}</figcaption></figure>`;
    }).join("");
    const prints = $$(".print", itemsBox), buttons = $$("button", list);
    let active = -2;
    function setActive(i) {
      if (i === active) return;
      active = i;
      prints.forEach((el, k) => el.classList.toggle("is-active", k === i));
      buttons.forEach((b, k) => { b.classList.toggle("is-active", k === i); b.setAttribute("aria-pressed", k === i); });
      count.textContent = i < 0 ? `0 of ${UNBOX.length} unpacked` : `${i + 1} of ${UNBOX.length} unpacked`;
      const it = UNBOX[Math.max(i, 0)];
      detail.innerHTML = i < 0
        ? `<p class="ud-kind">Box No. 01 · ships January 4, 2027</p><h3>Six things from Austin</h3><p>Four goods from Austin makers (the coffee is a full-size 8 oz bag), a listening card and a printed field guide.</p>`
        : `<p class="ud-kind">${esc(it.kind)}</p><h3>${esc(it.name)}</h3><p class="ud-maker">${esc(it.maker)}</p><p>${esc(it.text)}</p>`;
    }
    const START = 0.06, STEP = 0.15;                               // when each photo lands
    function paint(p) {
      let cur = -1;
      prints.forEach((el, i) => {
        const r = clamp((p - START - i * STEP) / 0.09);
        el.style.setProperty("--r", r.toFixed(3));
        if (r > 0.5) cur = i;
      });
      setActive(cur);
    }
    if (motionOK) scrollFns.push(() => paint(trackProgress(unboxTrack)));
    else paint(1);                                                 // reduced motion: every photo already on the pile
    buttons.forEach((b, i) => b.addEventListener("click", () => {
      if (!motionOK) { setActive(i); return; }
      const r = unboxTrack.getBoundingClientRect();
      const travel = unboxTrack.offsetHeight - unboxTrack.firstElementChild.offsetHeight;
      window.scrollTo({ top: window.scrollY + r.top + travel * (START + i * STEP + 0.08), behavior: "smooth" });
    }));
    setActive(-1);
  }

  /* "How it works" trail: the dashed line fills in as you scroll past it */
  const trail = $("#trail");
  if (trail) {
    const stops = $$(".trail-stop", trail);
    const paintTrail = (y, vh) => {
      const r = trail.getBoundingClientRect();
      const p = motionOK ? clamp((vh * 0.8 - r.top) / (r.height + vh * 0.3)) : 1;
      trail.style.setProperty("--fill", p.toFixed(3));
      stops.forEach((s, i) => s.classList.toggle("lit", p >= (i + 0.35) / stops.length));
    };
    scrollFns.push(paintTrail);
  }

  /* ---------- US route map (home: scroll-driven, route page: plays once) ---------- */
  const MAP_W = 900, MAP_H = 500;
  const proj = ([lon, lat]) => [(lon + 125.4) * 15.3, (49.8 - lat) * 19.4];
  const pathFrom = pts => "M" + pts.map(p => proj(p).map(n => n.toFixed(1)).join(",")).join("L") + "Z";
  function smoothPath(pts) {                                      // Catmull-Rom curve through every city
    let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
      const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      d += ` C${c1.map(n => n.toFixed(1))} ${c2.map(n => n.toFixed(1))} ${p2.map(n => n.toFixed(1))}`;
    }
    return d;
  }
  /* Each leg is a gentle flight arc between two cities (no overshoot past the coast). */
  function arcPath(pts) {
    let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
    for (let i = 1; i < pts.length; i++) {
      const [x1, y1] = pts[i - 1], [x2, y2] = pts[i];
      const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, len = Math.hypot(x2 - x1, y2 - y1);
      let nx = -(y2 - y1) / len, ny = (x2 - x1) / len;            // perpendicular
      if (ny > 0) { nx = -nx; ny = -ny; }                        // always bow upward, like a flight path
      const k = Math.min(len * 0.18, 60);
      d += ` Q${(mx + nx * k).toFixed(1)},${(my + ny * k).toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}`;
    }
    return d;
  }
  /* Where each city's name sits next to its pin: [dx, dy, text-anchor] */
  const LABELS = { austin: [0, 34, "middle"], portland: [22, 6, "start"], nashville: [-22, 6, "end"], denver: [0, 34, "middle"],
    chicago: [-22, 6, "end"], asheville: [22, 6, "start"], phoenix: [0, 34, "middle"], boston: [0, -24, "middle"],
    newyork: [22, 6, "start"], minneapolis: [0, -24, "middle"], miami: [-22, 6, "end"], seattle: [22, 6, "start"] };
  function ticketHTML(c) {
    return `<p class="ticket-head"><span>No. ${routeNo(c)}</span><span>${c.month.slice(0, 3).toUpperCase()} ${LAUNCH_YEAR}</span></p>
      <div class="ticket-photo">${photoTag(c.id, 500, true)}</div>
      <h3>${esc(c.name)}</h3><p class="ticket-tag">${esc(c.tagline)}</p>
      <dl><dt>Ships</dt><dd>${shortDate(shipDate(c))}</dd><dt>Experience</dt><dd>${esc(c.experience.title)}</dd><dt>Makers</dt><dd>${c.makers.length} local businesses</dd></dl>
      <button type="button" class="btn btn-dark btn-block btn-sm" data-ticket-open="${c.id}">Open the ${esc(short(c))} box</button>`;
  }
  function buildMap(host, ticket) {
    const pts = CITIES.map(c => proj([c.lon, c.lat]));
    const route = arcPath(pts);
    const uid = host.id;
    host.innerHTML = `
      <svg class="map-svg" viewBox="0 0 ${MAP_W} ${MAP_H}" aria-hidden="true">
        <defs>
          <mask id="${uid}-mask"><path class="route-reveal" d="${route}" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round"/></mask>
        </defs>
        <g class="map-grid">${[100, 200, 300, 400].map(y => `<path d="M0 ${y}H${MAP_W}"/>`).join("")}${[150, 300, 450, 600, 750].map(x => `<path d="M${x} 0V${MAP_H}"/>`).join("")}</g>
        <path class="map-land" d="${pathFrom(USA)}"/>
        ${LAKES.map(l => `<path class="map-lake" d="${pathFrom(l)}"/>`).join("")}
        <path class="route-ghost" d="${route}"/>
        <path class="route-line" d="${route}" mask="url(#${uid}-mask)"/>
        ${pts.map((p, i) => { const [dx, dy, a] = LABELS[CITIES[i].id]; return `<text class="map-label" x="${(p[0] + dx).toFixed(0)}" y="${(p[1] + dy).toFixed(0)}" text-anchor="${a}">${esc(short(CITIES[i]))}</text>`; }).join("")}
        <g class="plane"><circle r="9" fill="rgba(122,38,50,.18)"/><circle r="4.5" fill="#7A2632" stroke="#F4E9D2" stroke-width="1.5"/></g>
        <g class="map-compass" transform="translate(842 440)"><circle r="22" fill="none" stroke="#4a3220" stroke-width="1"/><path d="M0-20l4.5 15.5 15.5 4.5-15.5 4.5-4.5 15.5-4.5-15.5-15.5-4.5 15.5-4.5z" fill="rgba(46,34,24,.14)" stroke="#4a3220" stroke-width=".8"/><text y="-26" text-anchor="middle" font-size="10" fill="#4a3220" font-family="IBM Plex Mono,monospace">N</text></g>
      </svg>
      ${CITIES.map((c, i) => `<button type="button" class="map-pin" data-city="${c.id}" style="left:${(pts[i][0] / MAP_W * 100).toFixed(2)}%;top:${(pts[i][1] / MAP_H * 100).toFixed(2)}%" aria-label="${c.month}: ${esc(c.name)}. Open this box."><span>${i + 1}</span></button>`).join("")}`;
    const line = $(".route-line", host), reveal = $(".route-reveal", host), plane = $(".plane", host);
    const len = line.getTotalLength();
    reveal.style.strokeDasharray = len; reveal.style.strokeDashoffset = len;
    /* how far along the route each city sits */
    const samples = 600, cityLen = pts.map(() => 0), best = pts.map(() => Infinity);
    for (let s = 0; s <= samples; s++) {
      const L = len * s / samples, q = line.getPointAtLength(L);
      pts.forEach((p, i) => { const d = (q.x - p[0]) ** 2 + (q.y - p[1]) ** 2; if (d < best[i]) { best[i] = d; cityLen[i] = L; } });
    }
    const pins = $$(".map-pin", host);
    pins.forEach(b => b.addEventListener("click", () => openCity(b.dataset.city)));
    let shown = -2;
    function paint(p) {
      const L = len * p;
      reveal.style.strokeDashoffset = (len - L).toFixed(1);
      const a = line.getPointAtLength(Math.max(L, 0.1));
      plane.setAttribute("transform", `translate(${a.x.toFixed(1)} ${a.y.toFixed(1)})`);
      plane.style.opacity = p > 0.995 ? 0 : 1;
      let cur = 0;
      pins.forEach((pin, i) => { const on = cityLen[i] <= L + 2; pin.classList.toggle("reached", on); if (on) cur = i; });
      pins.forEach((pin, i) => pin.classList.toggle("active", i === cur));
      if (cur !== shown && ticket) { shown = cur; ticket.innerHTML = ticketHTML(CITIES[cur]); }
    }
    if (ticket) ticket.addEventListener("click", e => { const b = e.target.closest("[data-ticket-open]"); if (b) openCity(b.dataset.ticketOpen); });
    return { paint, pins };
  }

  const journeyMap = $("#journeyMap");
  if (journeyMap) {
    const m = buildMap(journeyMap, $("#journeyTicket"));
    const track = $(".journey-track");
    if (motionOK) scrollFns.push(() => m.paint(clamp(trackProgress(track) * 1.1)));
    else m.paint(1);
  }

  const routeMap = $("#routeMap");
  if (routeMap) {
    const m = buildMap(routeMap, $("#routeTicket"));
    m.paint(0.0001);
    const play = () => {
      if (!motionOK) { m.paint(1); return; }
      const t0 = performance.now(), dur = 4200;
      (function step(t) {
        const p = clamp((t - t0) / dur);
        m.paint(1 - Math.pow(1 - p, 2));
        if (p < 1) requestAnimationFrame(step);
      })(t0);
    };
    if ("IntersectionObserver" in window) {
      const mio = new IntersectionObserver(es => { if (es[0].isIntersecting) { play(); mio.disconnect(); } }, { threshold: 0.35 });
      mio.observe(routeMap);
    } else play();
    /* month strip under the map */
    $("#monthStrip").innerHTML = CITIES.map((c, i) => `<li><button type="button" data-city="${c.id}"><b>${c.month.slice(0, 3)}</b><span>${esc(short(c))}</span></button></li>`).join("");
    $$("#monthStrip button").forEach(b => b.addEventListener("click", () => openCity(b.dataset.city)));
  }

  /* ---------- 8. Inner pages ---------- */

  /* Plans: boarding-pass cards */
  const planGrid = $("#planGrid");
  if (planGrid) {
    let bill = +(planGrid.dataset.billFixed || 1);
    const renderPlans = () => {
      planGrid.innerHTML = PLANS.map(p => {
        const pr = p.price * (1 - BILL_DISCOUNT[bill]);
        return `<article class="plan ${p.featured ? "featured" : ""}" aria-labelledby="plan-${p.id}">
          ${p.featured ? '<span class="badge">Founders\' pick</span>' : ""}
          <h3 id="plan-${p.id}">${p.name}</h3>
          <p class="plan-tag">${p.tag}</p>
          <div class="price">${money(pr)}<small>/box</small></div>
          <div class="was">${bill > 1 ? `<s>${money(p.price)}</s> · ${money(pr * bill)} billed every ${bill} months` : "Billed monthly"}</div>
          <ul>${p.perks.map(x => `<li>${x}</li>`).join("")}</ul>
          <button class="btn ${p.featured ? "btn-accent" : "btn-ghost"} btn-block" data-plan="${p.id}">Choose ${p.name}</button>
        </article>`;
      }).join("");
      $$("[data-plan]", planGrid).forEach(b => b.addEventListener("click", () => openSubscribe({ plan: b.dataset.plan, bill })));
    };
    $$(".seg[data-bill]").forEach(b => b.addEventListener("click", () => {
      bill = +b.dataset.bill;
      $$(".seg[data-bill]").forEach(x => { x.classList.toggle("is-active", x === b); x.setAttribute("aria-pressed", x === b); });
      renderPlans();
    }));
    renderPlans();
  }

  /* Plans: comparison table */
  const compareTable = $("#compareTable");
  if (compareTable) {
    const cell = v => v === true ? `<span class="yes" aria-hidden="true">✓</span><span class="sr">Included</span>`
      : v === false ? `<span class="no" aria-hidden="true">—</span><span class="sr">Not included</span>` : esc(v);
    compareTable.innerHTML = `<caption class="sr">Features of each Marlowby plan</caption>
      <thead><tr><th scope="col">What you get</th>${PLANS.map(p => `<th scope="col" class="${p.featured ? "featured" : ""}">${p.name}<small>${money(p.price)}/box</small></th>`).join("")}</tr></thead>
      <tbody>${COMPARE.map(r => `<tr><th scope="row">${esc(r.label)}</th>${r.v.map((v, i) => `<td class="${PLANS[i].featured ? "featured" : ""}">${cell(v)}</td>`).join("")}</tr>`).join("")}</tbody>
      <tfoot><tr><td></td>${PLANS.map(p => `<td><button class="btn btn-sm ${p.featured ? "btn-accent" : "btn-ghost"}" data-cplan="${p.id}">Choose ${p.name}</button></td>`).join("")}</tr></tfoot>`;
    $$("[data-cplan]", compareTable).forEach(b => b.addEventListener("click", () => openSubscribe({ plan: b.dataset.cplan, bill: 1 })));
  }

  /* Plans: "find your box" quiz */
  const quizCard = $("#quizCard");
  const quizBill = () => { const b = $(".seg[data-bill].is-active"); return b ? +b.dataset.bill : 1; };
  if (quizCard) {
    let qi = 0, answers = [];
    const renderQuiz = () => {
      if (qi < QUIZ.length) {
        const q = QUIZ[qi];
        quizCard.innerHTML = `<p class="quiz-step">Question ${qi + 1} of ${QUIZ.length}</p>
          <div class="quiz-dots" aria-hidden="true">${QUIZ.map((_, i) => `<span class="${i < qi ? "done" : i === qi ? "on" : ""}"></span>`).join("")}</div>
          <h3 id="quizQ" tabindex="-1">${q.q}</h3>
          <div class="quiz-options" role="group" aria-labelledby="quizQ">${q.a.map((a, i) => `<button type="button" class="quiz-opt" data-a="${i}">${a.t}</button>`).join("")}</div>
          ${qi > 0 ? `<button type="button" class="link-btn" id="quizBack">← Previous question</button>` : ""}`;
        $$(".quiz-opt", quizCard).forEach(b => b.addEventListener("click", () => { answers[qi] = +b.dataset.a; qi++; renderQuiz(); }));
        const back = $("#quizBack"); if (back) back.addEventListener("click", () => { qi--; renderQuiz(); });
      } else {
        const score = { petite: 0, signature: 0, reserve: 0 };
        answers.forEach((a, i) => Object.entries(QUIZ[i].a[a].s).forEach(([k, v]) => { score[k] += v; }));
        const pick = PLANS.slice().sort((a, b) => score[b.id] - score[a.id] || (b.featured ? 1 : 0) - (a.featured ? 1 : 0))[0];
        quizCard.innerHTML = `<p class="quiz-step">Your match</p>
          <h3 id="quizQ" tabindex="-1">${pick.name}: ${money(pick.price * (1 - BILL_DISCOUNT[quizBill()]))} a box${quizBill() > 1 ? `, billed every ${quizBill()} months` : ""}</h3>
          <p>${pick.tag}: ${listJoin(pick.perks.slice(0, 3).map(lowerFirst))}.</p>
          <div class="cta-row"><button type="button" class="btn btn-accent" id="quizGo">Order ${pick.name}</button><button type="button" class="btn btn-ghost" id="quizAgain">Start over</button></div>`;
        $("#quizGo").addEventListener("click", () => openSubscribe({ plan: pick.id, bill: quizBill() }));
        $("#quizAgain").addEventListener("click", () => { qi = 0; answers = []; renderQuiz(); $("#quizQ").focus(); });
      }
      if (document.activeElement && quizCard.contains(document.activeElement) === false && qi > 0) $("#quizQ").focus({ preventScroll: true });
    };
    renderQuiz();
  }

  /* Plans: gift builder */
  const giftForm = $("#giftForm");
  if (giftForm) {
    const g = { plan: "signature", months: 6, start: "austin" };
    $("#giftPlans").innerHTML = PLANS.map(p => `<button type="button" class="seg" data-gplan="${p.id}" aria-pressed="false">${p.name}</button>`).join("");
    $("#giftLengths").innerHTML = GIFTS.map(x => `<button type="button" class="gift-len" data-gmonths="${x.months}" aria-pressed="false"><b>${x.months}</b><span>boxes</span><small>${x.note}</small></button>`).join("");
    $("#giftStart").innerHTML = CITIES.map(c => `<option value="${c.id}">${monthLabel(c)}: ${c.name}</option>`).join("");
    const renderGift = () => {
      const p = PLANS.find(x => x.id === g.plan), gl = GIFTS.find(x => x.months === g.months);
      $$("[data-gplan]").forEach(b => { const on = b.dataset.gplan === g.plan; b.classList.toggle("is-active", on); b.setAttribute("aria-pressed", on); });
      $$("[data-gmonths]").forEach(b => { const on = +b.dataset.gmonths === g.months; b.classList.toggle("is-active", on); b.setAttribute("aria-pressed", on); });
      const full = p.price * g.months, cost = full * (1 - gl.off);
      const startC = cityById(g.start), endC = CITIES[(CITIES.indexOf(startC) + g.months - 1) % CITIES.length];
      $("#giftWhat").textContent = `${g.months} ${p.name} boxes`;
      $("#giftPrice").innerHTML = `${money(cost)} <small>paid once</small>`;
      $("#giftSave").textContent = `Saves ${money(full - cost)} · ${short(startC)} to ${short(endC)}`;
    };
    giftForm.addEventListener("click", e => {
      const a = e.target.closest("[data-gplan]"), b = e.target.closest("[data-gmonths]");
      if (a) g.plan = a.dataset.gplan;
      if (b) g.months = +b.dataset.gmonths;
      if (a || b) renderGift();
    });
    $("#giftStart").addEventListener("change", e => { g.start = e.target.value; renderGift(); });
    $("#giftBuy").addEventListener("click", () => openSubscribe({ plan: g.plan, city: g.start, gift: g.months }));
    renderGift();
  }

  /* How it works: tabbed steps (arrow keys move between tabs) */
  const tabs = $$(".tab[data-step]");
  if (tabs.length) {
    let step = 0;
    const renderStep = (focus) => {
      const s = STEPS[step];
      $("#stepIcon").textContent = String(step + 1).padStart(2, "0");
      $("#stepTitle").textContent = s.title;
      $("#stepText").textContent = s.text;
      $("#stepBar").style.width = ((step + 1) / STEPS.length * 100) + "%";
      tabs.forEach((t, i) => {
        t.classList.toggle("is-active", i === step);
        t.setAttribute("aria-selected", i === step);
        t.tabIndex = i === step ? 0 : -1;
      });
      $("#stepPanel").setAttribute("aria-labelledby", "tab" + step);
      $("#stepPrev").disabled = step === 0;
      $("#stepNext").textContent = step === STEPS.length - 1 ? "See the plans →" : "Next →";
      if (focus) tabs[step].focus();
    };
    tabs.forEach(t => t.addEventListener("click", () => { step = +t.dataset.step; renderStep(); }));
    $(".tabs").addEventListener("keydown", e => {
      const k = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (k) { e.preventDefault(); step = (step + k + STEPS.length) % STEPS.length; renderStep(true); }
      if (e.key === "Home") { e.preventDefault(); step = 0; renderStep(true); }
      if (e.key === "End") { e.preventDefault(); step = STEPS.length - 1; renderStep(true); }
    });
    $("#stepPrev").addEventListener("click", () => { if (step > 0) { step--; renderStep(); } });
    $("#stepNext").addEventListener("click", () => { if (step < STEPS.length - 1) { step++; renderStep(); } else location.href = "plans.html"; });
    renderStep();
  }

  /* How it works: the first box's calendar */
  const calMonths = $("#calMonths");
  if (calMonths) {
    const EVENTS = {
      "2026-12-21": { t: "Austin first look", d: "We email a first look at the launch box: the city, its makers and its cultural experience.", c: "blue" },
      "2026-12-28": { t: "Austin box orders close", d: "Last day to order, change your plan or swap allergens for the Austin box, until 11:59 p.m. Central.", c: "ochre" },
      "2027-01-04": { t: "Box No. 01 ships", d: "Your Austin box leaves our packing studio. Tracking arrives in your inbox the same day.", c: "red" },
      "2027-01-07": { t: "On your doorstep", d: "Most boxes arrive in 3 to 5 business days anywhere in the lower 48 states.", c: "green" },
      "2027-01-10": { t: "Portland first look", d: "The monthly rhythm begins: a first look at the February box lands in your inbox.", c: "blue" },
      "2027-01-15": { t: "Last day to skip February", d: "Skip or change the Portland box until 11:59 p.m. Central. From now on, this is always the 15th.", c: "ochre" }
    };
    const keyOf = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    const month = (y, m) => {
      const first = new Date(y, m, 1), days = new Date(y, m + 1, 0).getDate();
      let cells = "<tr>" + "<td></td>".repeat(first.getDay());
      for (let d = 1; d <= days; d++) {
        const dt = new Date(y, m, d), k = keyOf(dt), ev = EVENTS[k];
        cells += ev ? `<td><button type="button" class="cal-day ev-${ev.c}" data-ev="${k}" aria-label="${dt.toLocaleDateString("en-US", { month: "long", day: "numeric" })}: ${ev.t}">${d}</button></td>` : `<td><span class="cal-day">${d}</span></td>`;
        if (dt.getDay() === 6 && d < days) cells += "</tr><tr>";
      }
      return `<div class="cal-month"><table><caption>${first.toLocaleDateString("en-US", { month: "long", year: "numeric" })}</caption>
        <thead><tr>${["S", "M", "T", "W", "T", "F", "S"].map((x, i) => `<th scope="col"><abbr title="${["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][i]}">${x}</abbr></th>`).join("")}</tr></thead>
        <tbody>${cells}</tr></tbody></table></div>`;
    };
    calMonths.innerHTML = month(2026, 11) + month(2027, 0);
    const showEv = k => {
      const ev = EVENTS[k], d = new Date(k + "T12:00");
      $("#calNote").innerHTML = `<p class="ud-kind">${d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" })}</p><h3>${ev.t}</h3><p>${ev.d}</p>
        <ol class="cal-legend">${Object.entries(EVENTS).map(([kk, e]) => `<li class="${kk === k ? "on" : ""}"><span class="dot-${e.c}"></span>${e.t}</li>`).join("")}</ol>`;
      $$(".cal-day[data-ev]").forEach(b => { const on = b.dataset.ev === k; b.classList.toggle("is-active", on); b.setAttribute("aria-pressed", on); });
    };
    $$(".cal-day[data-ev]").forEach(b => b.addEventListener("click", () => showEv(b.dataset.ev)));
    const today = keyOf(new Date());
    showEv(Object.keys(EVENTS).find(k => k >= today) || Object.keys(EVENTS)[0]);   // open on the next upcoming date
  }

  /* Route page: city polaroids along a dashed route, filters and passport stamps */
  const cityGrid = $("#cityGrid");
  if (cityGrid) {
    let region = "All", query = "", savedOnly = false;
    const regions = ["All", ...new Set(CITIES.map(c => c.region))];
    $("#filters").innerHTML = regions.map((r, i) => `<button class="chip ${i === 0 ? "is-active" : ""}" data-region="${r}" aria-pressed="${i === 0}">${r}</button>`).join("");
    $$("[data-region]").forEach(b => b.addEventListener("click", () => {
      region = b.dataset.region;
      $$("[data-region]").forEach(x => { x.classList.toggle("is-active", x === b); x.setAttribute("aria-pressed", x === b); });
      renderCities();
    }));
    $("#citySearch").addEventListener("input", e => { query = e.target.value.trim().toLowerCase(); renderCities(); });
    $("#showSaved").addEventListener("click", e => {
      savedOnly = !savedOnly;
      e.currentTarget.setAttribute("aria-pressed", savedOnly);
      e.currentTarget.classList.toggle("btn-ghost", !savedOnly);
      renderCities();
    });
    function renderCities() {
      const list = CITIES.filter(c => (region === "All" || c.region === region) && (!savedOnly || saved.has(c.id)) &&
        (!query || (c.name + c.state + c.tagline + c.experience.title + c.makers.map(m => m.n + m.i).join(" ")).toLowerCase().includes(query)));
      cityGrid.innerHTML = list.map(c => `
        <article class="city polaroid" data-city="${c.id}">
          <span class="pin" aria-hidden="true"></span>
          <div class="photo">${photoTag(c.id, 500)}</div>
          <button class="heart" data-save="${c.id}" aria-pressed="${saved.has(c.id)}" aria-label="Save ${esc(c.name)} to your passport">${saved.has(c.id) ? "♥" : "♡"}</button>
          <div class="city-info">
            <h3><button class="city-open" data-open="${c.id}">${routeNo(c)}. ${esc(c.name)}</button></h3>
            <span class="pill">${shortDate(shipDate(c))}</span>
            <p>${esc(c.tagline)}</p>
          </div>
        </article>`).join("");
      $("#cityEmpty").hidden = list.length > 0;
      $("#savedCount").textContent = saved.size;
      $("#cityCount").textContent = `Showing ${list.length} of ${CITIES.length} cities`;
      $$(".city", cityGrid).forEach(el => el.addEventListener("click", e => { if (!e.target.closest("[data-save]")) openCity(el.dataset.city); }));
      $$("[data-save]", cityGrid).forEach(b => b.addEventListener("click", e => { e.stopPropagation(); toggleSave(b.dataset.save); }));
      drawRoute(); setTimeout(drawRoute, 450);
    }
    function drawRoute() {                                         // dashed line through each polaroid's pin
      const old = cityGrid.querySelector(".route");
      if (old) cityGrid.removeChild(old);
      const cards = $$(".city", cityGrid);
      if (cards.length < 2) return;
      const box = cityGrid.getBoundingClientRect();
      const pts = cards.map(el => { const r = el.getBoundingClientRect(); return [r.left - box.left + r.width / 2, r.top - box.top + 2]; });
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("class", "route"); svg.setAttribute("aria-hidden", "true");
      svg.innerHTML = `<path d="${smoothPath(pts)}"/>` + pts.map(p => `<circle cx="${p[0].toFixed(0)}" cy="${p[1].toFixed(0)}" r="5"/>`).join("");
      cityGrid.prepend(svg);
    }
    let rt; window.addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(drawRoute, 150); });

    const stampColors = ["red", "blue", "ochre", "green"];
    function renderStamps() {
      $("#stampWall").innerHTML = CITIES.map((c, i) => saved.has(c.id)
        ? `<li><button type="button" class="pstamp pstamp-${stampColors[i % 4]}" data-stamp="${c.id}" style="--r:${((i * 37) % 17) - 8}deg"><small>${c.month.slice(0, 3)} · ${LAUNCH_YEAR}</small><b>${esc(short(c))}</b><small>${c.state}</small></button></li>`
        : `<li><span class="pstamp pstamp-empty"><small>${c.month.slice(0, 3)}</small><b>${esc(short(c))}</b><span class="sr">not saved yet</span></span></li>`).join("");
      $("#passportCount").textContent = `${saved.size} of ${CITIES.length} cities stamped`;
      $$("[data-stamp]").forEach(b => b.addEventListener("click", () => openCity(b.dataset.stamp)));
    }
    savedListeners.push(() => { renderCities(); renderStamps(); });
    renderCities(); renderStamps();
  }

  /* Makers directory */
  const makerGrid = $("#makerGrid");
  if (makerGrid) {
    const types = ["All", ...new Set(allMakers.map(m => m.t))];
    let type = "All", q = "", showAll = false;
    const PREVIEW = 12;
    $("#makerFilters").innerHTML = types.map((t, i) => `<button class="chip ${i === 0 ? "is-active" : ""}" data-mtype="${t}" aria-pressed="${i === 0}">${t}</button>`).join("");
    const render = () => {
      const all = allMakers.filter(m => (type === "All" || m.t === type) && (!q || (m.n + m.i + m.city.name + m.t).toLowerCase().includes(q)));
      const list = showAll || q ? all : all.slice(0, PREVIEW);
      const more = $("#makerMore");
      more.hidden = q !== "" || all.length <= PREVIEW;
      more.textContent = showAll ? "Show fewer" : `Show all ${all.length} makers`;
      more.setAttribute("aria-expanded", showAll);
      $("#makerCount").textContent = all.length ? `Showing ${list.length} of ${all.length} makers` : "";
      $("#makerEmpty").hidden = all.length > 0;
      makerGrid.innerHTML = list.map(m => `<li><button class="maker" data-city-open="${m.city.id}">
          <span class="tag">${m.t}</span><strong>${esc(m.n)}</strong><span>${esc(m.i)}</span>
          <em>${esc(m.city.name)} · ${m.city.month.slice(0, 3)} ${LAUNCH_YEAR}</em></button></li>`).join("");
      $$("[data-city-open]", makerGrid).forEach(b => b.addEventListener("click", () => openCity(b.dataset.cityOpen)));
    };
    $$("[data-mtype]").forEach(b => b.addEventListener("click", () => {
      type = b.dataset.mtype;
      $$("[data-mtype]").forEach(x => { x.classList.toggle("is-active", x === b); x.setAttribute("aria-pressed", x === b); });
      render();
    }));
    $("#makerSearch").addEventListener("input", e => { q = e.target.value.trim().toLowerCase(); render(); });
    $("#makerMore").addEventListener("click", () => { showAll = !showAll; render(); });
    render();
  }

  /* About: where the money goes (donut chart) */
  const donut = $("#moneyDonut");
  if (donut) {
    let plan = PLANS.find(p => p.featured);
    $("#moneyPlans").innerHTML = PLANS.map(p => `<button type="button" class="seg ${p === plan ? "is-active" : ""}" data-mplan="${p.id}" aria-pressed="${p === plan}">${p.name} · ${money(p.price)}</button>`).join("");
    const R = 70, C = 2 * Math.PI * R;
    donut.innerHTML = `<circle cx="100" cy="100" r="${R}" fill="none" stroke="rgba(46,34,24,.08)" stroke-width="28"/>` +
      SPLIT.map((s, i) => `<circle class="seg-arc" data-i="${i}" cx="100" cy="100" r="${R}" fill="none" stroke="${s.color}" stroke-width="28" transform="rotate(-90 100 100)"/>`).join("");
    const arcs = $$(".seg-arc", donut);
    const parts = p => {                                          // dollar amounts for one box of plan p
      const fixed = SPLIT.map(x => x.share ? x.share * p.price : x.give ? p.give : 0);
      const used = fixed.reduce((a, b) => a + b, 0);
      return SPLIT.map((x, i) => x.rest ? p.price - used : fixed[i]);
    };
    const render = () => {
      let acc = 0;
      const amt = parts(plan);
      arcs.forEach((a, i) => {
        const L = amt[i] / plan.price * C;
        a.style.strokeDasharray = `${Math.max(L - 2, 0.5)} ${C}`;
        a.style.strokeDashoffset = -acc;
        acc += L;
      });
      $("#moneyCaption").innerHTML = `<b>${money(plan.price)}</b><span>${plan.name} box</span>`;
      $("#moneyLegend").innerHTML = SPLIT.map((x, i) => `<li><span class="swatch" style="background:${x.color}"></span>${x.label}<b>${money(amt[i])}</b></li>`).join("");
      donut.setAttribute("aria-label", `${plan.name} box, ${money(plan.price)}: ` + SPLIT.map((x, i) => `${x.label} ${money(amt[i])}`).join(", "));
    };
    $$("[data-mplan]").forEach(b => b.addEventListener("click", () => {
      plan = PLANS.find(p => p.id === b.dataset.mplan);
      $$("[data-mplan]").forEach(x => { x.classList.toggle("is-active", x === b); x.setAttribute("aria-pressed", x === b); });
      render();
    }));
    render();
  }
  const givingTable = $("#givingTable");
  if (givingTable) {
    givingTable.innerHTML = `<thead><tr><th scope="col">Box</th><th scope="col">City</th><th scope="col">Supports</th></tr></thead><tbody>` +
      CITIES.map(c => `<tr><th scope="row">No. ${routeNo(c)} · ${c.month}</th><td>${esc(c.name)}</td><td>${esc(c.nonprofit[0].toUpperCase() + c.nonprofit.slice(1))}</td></tr>`).join("") + "</tbody>";
  }
  const photoCredits = $("#photoCredits");                   // Credits page: one row per photo
  if (photoCredits) {
    photoCredits.innerHTML = Object.values(PHOTOS).map(ph => `<tr><th scope="row"><a href="https://commons.wikimedia.org/wiki/${ph.file}">${esc(ph.alt)}</a></th><td>${esc(ph.by)}</td><td>${esc(ph.lic)}</td></tr>`).join("") +
      PRODUCT_PHOTOS.map(ph => `<tr><th scope="row"><a href="${ph.url}">${esc(ph.alt)}</a></th><td>${esc(ph.by)}</td><td>${esc(ph.lic)}</td></tr>`).join("");
  }
  const impactBtn = $("#impactBtn");
  if (impactBtn) impactBtn.addEventListener("click", () => openCity(CITIES[0].id));

  /* FAQ: topics, search, one answer open at a time */
  const faqList = $("#faqList");
  if (faqList) {
    const topics = ["All", ...new Set(FAQ.map(f => f.topic))];
    let topic = "All", q = "";
    $("#faqTopics").innerHTML = topics.map((t, i) => `<button class="chip ${i === 0 ? "is-active" : ""}" data-topic="${t}" aria-pressed="${i === 0}">${t}<span class="chip-n">${t === "All" ? FAQ.length : FAQ.filter(f => f.topic === t).length}</span></button>`).join("");
    faqList.innerHTML = FAQ.map((f, i) => `<details id="q${i}" data-topic="${f.topic}"><summary>${f.q}</summary><p>${f.a}</p></details>`).join("");
    const items = $$("details", faqList);
    const render = () => {
      let n = 0;
      items.forEach((d, i) => {
        const f = FAQ[i];
        const show = (topic === "All" || f.topic === topic) && (!q || (f.q + " " + f.a).toLowerCase().includes(q));
        d.hidden = !show; if (show) n++;
      });
      $("#faqCount").textContent = `Showing ${n} of ${FAQ.length} questions`;
      $("#faqEmpty").hidden = n > 0;
    };
    $$("[data-topic]").forEach(b => b.addEventListener("click", () => {
      topic = b.dataset.topic;
      $$("[data-topic]").forEach(x => { x.classList.toggle("is-active", x === b); x.setAttribute("aria-pressed", x === b); });
      render();
    }));
    $("#faqSearch").addEventListener("input", e => { q = e.target.value.trim().toLowerCase(); render(); });
    items.forEach(d => d.addEventListener("toggle", () => { if (d.open) items.forEach(o => { if (o !== d) o.open = false; }); }));
    const openFromHash = () => {
      const d = location.hash && $(location.hash);
      if (d && d.tagName === "DETAILS") { topic = "All"; q = ""; render(); d.open = true; d.scrollIntoView({ block: "center" }); $("summary", d).focus({ preventScroll: true }); }
    };
    window.addEventListener("hashchange", openFromHash);
    render(); openFromHash();
  }

  /* ---------- 10. Reveal on scroll ---------- */
  if ("IntersectionObserver" in window && motionOK) {
    const io = new IntersectionObserver(entries => entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    }), { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    $$(".reveal").forEach((el, i) => { el.style.transitionDelay = (i % 4) * 70 + "ms"; io.observe(el); });
  } else {
    $$(".reveal").forEach(el => el.classList.add("in"));
  }

  runScroll();
})();
