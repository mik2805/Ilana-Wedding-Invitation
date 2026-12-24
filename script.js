const $ = s => document.querySelector(s);
const C = CONFIG;

// Fill in text
document.querySelectorAll("[data-f]").forEach(el => el.textContent = C[el.dataset.f]);
$(".names").textContent = `${C.bride} & ${C.groom}`;
document.title = `Walimatulurus ${C.bride} & ${C.groom}`;
const q = encodeURIComponent(C.mapSearch);
$("#gmaps").href = `https://www.google.com/maps/search/?api=1&query=${q}`;
$("#waze").href = `https://waze.com/ul?q=${q}&navigate=yes`;
$("#wa").href = `https://wa.me/${C.whatsapp}?text=${encodeURIComponent("Assalamualaikum, saya ingin bertanya tentang majlis.")}`;

// Music (browsers only allow sound after a tap)
const audio = new Audio(C.music); audio.loop = true;
const musicBtn = $("#music");
const showState = () => { musicBtn.textContent = audio.paused ? "♪" : "❚❚"; };
audio.onplay = audio.onpause = showState;
audio.onerror = () => musicBtn.hidden = true;   // no music file yet
musicBtn.onclick = () => audio.paused ? audio.play().catch(() => {}) : audio.pause();
$("#open").onclick = () => {
  $("#cover").classList.add("gone");
  document.body.classList.remove("locked");
  if (!audio.error) { musicBtn.hidden = false; audio.play().catch(() => {}); }
};

// Countdown
function tick() {
  const ms = new Date(C.start) - Date.now();
  if (ms <= 0) { $("#count").textContent = "Alhamdulillah, hari bahagia telah tiba."; $("#count").style.display = "block"; return; }
  const parts = [["Hari", ms / 864e5], ["Jam", ms / 36e5 % 24], ["Minit", ms / 6e4 % 60], ["Saat", ms / 1e3 % 60]];
  $("#count").innerHTML = parts.map(([l, v]) => `<div><b>${Math.floor(v)}</b>${l}</div>`).join("");
}
tick(); setInterval(tick, 1000);

// Gallery
C.photos.forEach((src, i) => {
  const b = document.createElement("button"), img = new Image();
  img.src = src; img.alt = `Gambar ${i + 1}`; img.loading = "lazy";
  img.onerror = () => { b.textContent = `Gambar ${i + 1}`; b.disabled = true; };
  b.onclick = () => { $("#viewer img").src = src; $("#viewer").showModal(); };
  b.append(img); $("#gallery").append(b);
});

// Google Forms submission
function send(cfg, data) {
  const body = new URLSearchParams();
  for (const [key, value] of data) body.append(cfg[key], value);
  return fetch(`https://docs.google.com/forms/d/e/${cfg.formId}/formResponse`,
    { method: "POST", mode: "no-cors", body });
}
function handle(form, cfg, after) {
  form.onsubmit = async e => {
    e.preventDefault();
    const btn = form.querySelector("button"), status = form.querySelector(".status");
    const data = new FormData(form);
    if (!cfg.formId) { status.textContent = "Mod demo: belum disambung, tiada apa dihantar."; after?.(data); return; }
    btn.disabled = true;
    try {
      await send(cfg, data);
      status.textContent = "Dihantar. Terima kasih!";
      after?.(data); form.reset();
    } catch { status.textContent = "Gagal dihantar. Semak internet dan cuba lagi."; }
    btn.disabled = false;
  };
}
handle($("#rsvp"), C.rsvp);
$("#rsvp").elements.attend.onchange = e => {   // no guest count if not attending
  const g = $("#rsvp").elements.guests, no = e.target.value === "Tidak hadir";
  g.min = no ? 0 : 1; g.value = no ? 0 : 1; g.readOnly = no;
};

// Wishes
function addWish(name, message) {
  const li = document.createElement("li"), b = document.createElement("strong"), p = document.createElement("p");
  b.textContent = name; p.textContent = message;   // textContent blocks injected HTML
  li.append(b, p); $("#wishes").prepend(li);
}
handle($("#wish"), C.wishes, d => addWish(d.get("name"), d.get("message")));

function parseCSV(text) {
  const rows = [[""]]; let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i], row = rows[rows.length - 1];
    if (c === '"') { if (quoted && text[i + 1] === '"') { row[row.length - 1] += '"'; i++; } else quoted = !quoted; }
    else if (c === "," && !quoted) row.push("");
    else if (c === "\n" && !quoted) rows.push([""]);
    else if (c !== "\r") row[row.length - 1] += c;
  }
  return rows;
}
if (C.wishes.csvUrl) fetch(C.wishes.csvUrl)
  .then(r => { if (!r.ok) throw 0; return r.text(); })
  .then(t => parseCSV(t).slice(1).forEach(r => r[2] && addWish(r[1], r[2])))
  .catch(() => $("#wish .status").textContent = "Ucapan tidak dapat dimuatkan.");
