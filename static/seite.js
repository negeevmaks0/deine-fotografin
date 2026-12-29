(() => {
  "use strict";
  const ru = document.documentElement.lang === "ru", ruhig = matchMedia("(prefers-reduced-motion:reduce)").matches, $ = s => document.querySelector(s);
  const el = (t, a, ...k) => { const n = document.createElement(t); for (const [x, v] of Object.entries(a || {})) { if (v === null || v === undefined || v === false) continue; if (x.startsWith("on")) n.addEventListener(x.slice(2), v); else if (x === "value") n.value = v; else n.setAttribute(x, v === true ? "" : v); } n.append(...k.filter(Boolean)); return n; };

  /* ---------- Picknickdecke: Abzug fällt groß in die Mitte, beim nächsten rückt er auf seinen Platz ---------- */
  const buehne = $(".buehne"), halt = $(".klebt"), decke = $(".decke"), bilder = [...document.querySelectorAll(".abzug")], tafeln = [...document.querySelectorAll(".tafel")], N = bilder.length;
  const cl = v => v < 0 ? 0 : v > 1 ? 1 : v, ramp = (a, b, p) => { const v = cl((p - a) / (b - a)); return v * v * (3 - 2 * v); }, mix = (a, b, f) => a + (b - a) * f, DREH = [-5, 3.5, -2.5, 5, -4, 2.5];
  let W = 0, H = 0, P = 0, raf = 0, last = 0, fest = false;
  const form = b => b.classList.contains("quer") ? 1.5 : .75;
  function platz(j) { const sp = W > H * 1.05 ? 3 : 2, ze = N / sp, zw = W * .96 / sp, zh = H * .95 / ze, f = form(bilder[j]), h = Math.min(zh * 1.02, zw * 1.02 / f), w = h * f, i = Math.floor(j / sp); return { x: W * .02 + zw * (j % sp + .5) + (i % 2 ? W * .012 : -W * .012), y: H * .025 + zh * (i + .5) + (j % 2 ? H * .012 : -H * .012), w, h }; }
  function gross(j) { const f = form(bilder[j]), h = Math.min(H * .9, W * .84 / f); return { x: W / 2, y: H / 2, w: h * f, h }; }
  function malen() {
    const n = fest ? N + .5 : P * (N + .8), i = Math.min(N, Math.floor(n)), q = n - i;
    bilder.forEach((b, j) => {
      b.style.visibility = j <= i ? "visible" : "hidden"; if (j > i) return;
      const g = gross(j), p = platz(j), rein = j === i && j ? ramp(0, .26, q) : 1, weg = j < i - 1 ? 1 : j === i - 1 ? ramp(0, .3, q) : 0, s = mix(1, p.h / g.h, weg), d = mix(DREH[j] * .35, DREH[j], weg) + (1 - rein) * 14, x = mix(g.x, p.x, weg), y = mix(g.y, p.y, weg) + (1 - rein) * H * 1.15;
      if (b.b !== g.w) { b.b = g.w; b.style.width = g.w + "px"; b.style.height = g.h + "px"; }
      b.style.zIndex = j === i ? 9 : j; b.style.transform = `translate(${x}px,${y}px) rotate(${d}deg) scale(${s}) translate(-50%,-50%)`;
    });
    const an = i === N ? N : q < .9 ? i : -1; tafeln.forEach((t, j) => t.classList.toggle("an", j === an));
  }
  const soll = () => cl((72 - buehne.getBoundingClientRect().top) / (buehne.offsetHeight - halt.offsetHeight || 1));
  function schritt(ts) { const dt = Math.min(120, last ? ts - last : 16), d = soll() - P, mehr = Math.abs(d) > .0002; last = ts; P += mehr ? d * (1 - Math.exp(-dt / 85)) : d; malen(); raf = mehr ? requestAnimationFrame(schritt) : 0; if (!mehr) last = 0; }
  const los = () => { if (!raf) raf = requestAnimationFrame(schritt); };
  function messen() { fest = ruhig || innerHeight < 480; buehne.classList.toggle("fest", fest); W = decke.clientWidth; H = decke.clientHeight; P = soll(); malen(); }
  new ResizeObserver(messen).observe(decke); addEventListener("scroll", los, { passive: true });
  tafeln[N].addEventListener("focusin", () => { if (!fest && !tafeln[N].classList.contains("an")) scrollTo({ top: buehne.offsetTop - 72 + (buehne.offsetHeight - halt.offsetHeight) * .96, behavior: "instant" }); });

  /* ---------- Anfrage: Text entsteht nebenan, die Knöpfe öffnen WhatsApp oder Telegram ---------- */
  const X = ru ? { frei: " необязательно", was: "Кого снимаем?", W: ["Ребёнок", "Новорождённый", "Семья", "Портрет", "Праздник"], wer: "Сколько вас и сколько лет детям", wo: "Где?", O: ["На улице", "У нас дома", "Пока не знаем"], stadt: "Город", tag: "Какой день удобен", name: "Ваше имя", text: "Что ещё важно", fn: "Напишите имя.", fw: "Выберите, кого снимаем.", hallo: "Здравствуйте, Айгюнь! Хочу записаться на съёмку.", z: ["Имя", "Съёмка", "Кто", "Где", "День", "Пожелания"], tg: "Открыть в Telegram", wa: "Открыть в WhatsApp", ig: "Скопировать и открыть Instagram", hin: "Ваши данные на этой странице не сохраняются.", kop: "Текст скопирован, вставьте его в чат.", nk: "Скопируйте текст выше вручную.", datum: d => d.split("-").reverse().join(".") }
    : { frei: " freiwillig", was: "Wen fotografieren wir?", W: ["Kind", "Neugeborenes", "Familie", "Porträt", "Fest"], wer: "Wie viele seid ihr, wie alt sind die Kinder", wo: "Wo?", O: ["Draußen", "Bei uns zu Hause", "Noch offen"], stadt: "Ort", tag: "Welcher Tag passt", name: "Dein Name", text: "Was ist dir noch wichtig", fn: "Bitte schreib deinen Namen.", fw: "Bitte wähle aus, wen wir fotografieren.", hallo: "Hallo Aihiun! Ich möchte gern ein Shooting anfragen.", z: ["Name", "Shooting", "Wer", "Wo", "Tag", "Wünsche"], tg: "In Telegram öffnen", wa: "In WhatsApp öffnen", ig: "Kopieren und Instagram öffnen", hin: "Deine Angaben werden auf dieser Seite nicht gespeichert.", kop: "Text kopiert, füge ihn im Chat ein.", nk: "Bitte kopiere den Text oben von Hand.", datum: d => d.split("-").reverse().join(".") };
  const box = $("[data-form]"), { tg, wa, ig } = box.dataset; let nr = 0;
  function feld(titel, attr, frei, art = "input") { const id = "f" + ++nr, e = el("p", { class: "err", id: id + "e" }), i = el(art, { id, "aria-describedby": id + "e", ...attr }); i.addEventListener("input", () => { e.textContent = ""; i.removeAttribute("aria-invalid"); zeig(); }); return { wrap: el("div", { class: "feld" }, el("label", { for: id }, titel, frei && el("small", null, X.frei)), i, e), i, wert: () => i.value.trim(), falsch: t => { e.textContent = t; if (t) i.setAttribute("aria-invalid", "true"); } }; }
  function wahl(titel, liste) { let w = ""; const id = "w" + ++nr, e = el("p", { class: "err" }), b = liste.map(t => el("button", { type: "button", "aria-pressed": "false", onclick: () => { w = t; b.forEach(x => x.setAttribute("aria-pressed", String(x.textContent === t))); e.textContent = ""; zeig(); } }, t)); return { wrap: el("div", { class: "feld", role: "group", "aria-labelledby": id }, el("p", { id }, titel), el("div", { class: "wahl" }, ...b), e), i: b[0], wert: () => w, falsch: t => { e.textContent = t; } }; }
  const heute = new Date(), iso = `${heute.getFullYear()}-${String(heute.getMonth() + 1).padStart(2, "0")}-${String(heute.getDate()).padStart(2, "0")}`;
  const was = wahl(X.was, X.W), wer = feld(X.wer, { maxlength: 120 }, true), wo = wahl(X.wo, X.O), stadt = feld(X.stadt, { maxlength: 60, autocomplete: "address-level2" }, true), tag = feld(X.tag, { type: "date", min: iso }, true), name = feld(X.name, { maxlength: 60, autocomplete: "name" }), text = feld(X.text, { rows: 3, maxlength: 500 }, true, "textarea");
  const blase = el("div", { class: "blase" }), info = el("p", { role: "status" }, X.hin);
  const nachricht = () => [X.hallo, "", ...[name.wert(), was.wert(), wer.wert(), [wo.wert(), stadt.wert()].filter(Boolean).join(", "), tag.wert() && X.datum(tag.wert()), text.wert()].map((v, i) => v && `${X.z[i]}: ${v}`).filter(Boolean)].join("\n");
  function zeig() { blase.textContent = nachricht(); }
  function gut() { was.falsch(was.wert() ? "" : X.fw); name.falsch(name.wert().length > 1 ? "" : X.fn); const f = !was.wert() ? was : name.wert().length < 2 ? name : null; if (f) { f.wrap.scrollIntoView({ block: "center", behavior: "instant" }); f.i.focus({ preventScroll: true }); } return !f; }
  const telegram = [X.tg, () => `https://t.me/${tg}?text=${encodeURIComponent(nachricht())}`], whatsapp = [X.wa, () => `https://wa.me/${wa}?text=${encodeURIComponent(nachricht())}`], wege = ru ? [telegram, whatsapp] : [whatsapp, telegram];
  const offen = u => window.open(u, "_blank", "noopener");
  const f = el("form", { novalidate: true, onsubmit: e => { e.preventDefault(); if (gut()) offen(wege[0][1]()); } }, was.wrap, wer.wrap, wo.wrap, el("div", { class: "paar" }, stadt.wrap, tag.wrap), name.wrap, text.wrap);
  f.id = "anf"; box.append(f, el("div", { class: "post" }, blase, el("button", { class: "knopf rosa", form: "anf" }, wege[0][0]), el("button", { class: "knopf leer", type: "button", onclick: () => { if (gut()) offen(wege[1][1]()); } }, wege[1][0]), el("button", { class: "knopf leer", type: "button", onclick: async () => { if (!gut()) return; let ok = true; try { await navigator.clipboard.writeText(nachricht()); } catch { ok = false; } info.textContent = ok ? X.kop : X.nk; if (ok) offen(`https://ig.me/m/${ig}`); } }, X.ig), info)); zeig();
})();
