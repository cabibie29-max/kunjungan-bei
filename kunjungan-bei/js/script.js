/* =========================================================
   Kunjungan Industri – Bursa Efek Indonesia
   ISI DATA DIRI DI SINI (muncul otomatis di halaman)
   ========================================================= */
const PROFIL = {
  nama: "Salsabila Carisa Putri",
  kelas: "XI RPL 1",
  sekolah: "SMKN 2 JAKARTA"
};

/* ---------- Data ---------- */
const SEKTOR = [
  { n: "Energi", c: "#e8812a", d: "Perusahaan penghasil dan penyedia sumber energi, misalnya minyak, gas, dan batu bara." },
  { n: "Barang Baku", c: "#2f7d4f", d: "Penyedia bahan mentah untuk industri lain, seperti bahan kimia, logam, dan kertas." },
  { n: "Perindustrian", c: "#7a4fa8", d: "Pembuat mesin, alat berat, dan peralatan industri, serta jasa konstruksi dan perdagangan industri." },
  { n: "Barang Konsumen Primer", c: "#8a6a3c", d: "Kebutuhan pokok sehari-hari: makanan, minuman, dan produk rumah tangga." },
  { n: "Barang Konsumen Non-Primer", c: "#2b7fd1", d: "Barang dan jasa yang dibeli saat ada kelebihan dana, misalnya otomotif, ritel, dan hiburan." },
  { n: "Kesehatan", c: "#e0742f", d: "Rumah sakit, produsen obat, dan penyedia alat kesehatan." },
  { n: "Keuangan", c: "#d9a521", d: "Bank, perusahaan pembiayaan, dan asuransi yang mengelola uang masyarakat." },
  { n: "Properti dan Real Estat", c: "#d23a3a", d: "Pengembang dan pengelola perumahan, perkantoran, dan kawasan komersial." },
  { n: "Teknologi", c: "#2aa1d9", d: "Perusahaan perangkat lunak, layanan digital, dan platform berbasis internet." },
  { n: "Infrastruktur", c: "#d0305f", d: "Penyedia jalan tol, telekomunikasi, listrik, dan fasilitas dasar lain." },
  { n: "Transportasi dan Logistik", c: "#1f8f8a", d: "Perusahaan pengangkutan penumpang dan barang, pelabuhan, serta pergudangan." }
];

const KEGIATAN = [
  { label: "Getting started", judul: "Pengenalan Bursa Efek Indonesia", img: "galeri-edukasi.jpg",
    alt: "Papan ruang pamer bertuliskan Ekspektasi dan Realita, Nilai Uang, dan Perencanaan Keuangan",
    teks: "Kami mendapat gambaran tentang BEI, sejarah perkembangan bursa di Indonesia, dan peran pasar modal. Ruang pamer dibagi ke beberapa sudut belajar, termasuk Ekspektasi dan Realita, Nilai Uang, serta Perencanaan Keuangan." },
  { label: "Learning session", judul: "Menyimak materi pasar modal", img: "sesi-materi.jpg",
    alt: "Peserta duduk menyimak pemateri di ruang pamer BEI",
    teks: "Pemateri menjelaskan berbagai istilah dan instrumen, seperti saham, obligasi, dan bid, serta perbedaan saham script dan scriptless." },
  { label: "Market observation", judul: "Mengamati pergerakan saham", img: "main-hall.jpg",
    alt: "Layar LED melingkar di langit-langit Main Hall BEI menampilkan data pasar",
    teks: "Kami melihat tampilan indeks dan informasi pasar di Main Hall, lalu mengenal perbedaan sesi perdagangan di kawasan Asia, Eropa, dan Amerika." },
  { label: "Interactive challenge", judul: "Praktik simulasi investasi", img: "idx-mobile.jpg",
    alt: "Papan menyala bertuliskan IDX Mobile",
    teks: "Memakai aplikasi IDX Mobile, setiap peserta mendapat modal virtual Rp5.000.000. Kami mencoba memilih saham, lalu mengamati bagaimana nilainya berubah." },
  { label: "Q&A and reflection", judul: "Diskusi dan tanya jawab", img: "foto-bersama.jpg",
    alt: "Seluruh peserta berfoto bersama di depan papan indeks",
    teks: "Sesi penutup untuk bertanya hal yang belum dipahami dan merefleksikan apa yang didapat dari kunjungan. Kami menutup hari dengan foto bersama di Main Hall." }
];

const FOTO = [
  { f: "foto-bersama.jpg", k: "Bersama", c: "Foto bersama seluruh peserta di Main Hall", a: "Seluruh peserta berfoto bersama di depan papan indeks IDX Composite" },
  { f: "main-hall.jpg", k: "Main Hall", c: "Layar LED melingkar di Main Hall", a: "Layar LED melingkar dan globe merah di bawah langit-langit segitiga Main Hall" },
  { f: "financial-forum.jpg", k: "Main Hall", c: "Panggung Financial Forum", a: "Panggung Financial Forum di Main Hall dengan peserta berdiri di depannya" },
  { f: "idx-mobile.jpg", k: "Main Hall", c: "Papan IDX Mobile untuk tantangan simulasi", a: "Papan merah menyala bertuliskan IDX Mobile" },
  { f: "sesi-materi.jpg", k: "Bersama", c: "Sesi materi pasar modal", a: "Peserta duduk menyimak pemateri di ruang pamer" },
  { f: "teman-sekelompok.jpg", k: "Bersama", c: "Berfoto di bawah globe BEI", a: "Tujuh siswi berfoto di bawah lambang globe merah di langit-langit Main Hall" },
  { f: "galeri-edukasi.jpg", k: "Ruang pamer", c: "Sudut belajar perencanaan keuangan", a: "Papan Ekspektasi dan Realita, Nilai Uang, dan Perencanaan Keuangan" },
  { f: "kutipan-buffett.jpg", k: "Ruang pamer", c: "Kutipan Warren Buffett di dinding", a: "Dinding bertuliskan Always invest for the long term" },
  { f: "grafik-neon.jpg", k: "Ruang pamer", c: "Grafik neon perbandingan investasi 10 tahun", a: "Grafik lampu neon berwarna-warni membandingkan pertumbuhan investasi" },
  { f: "sektor-saham.jpg", k: "Ruang pamer", c: "Layar interaktif sektor saham", a: "Layar proyeksi peta kota dengan ikon sektor saham" }
];

const REFLEKSI = [
  { t: "Yang saya pelajari", p: [
    "Sebelum berkunjung, saya mengira bursa hanyalah tempat orang membeli dan menjual saham. Ternyata bursa adalah tempat perusahaan mencari modal untuk berkembang dan masyarakat ikut memiliki bagian dari pertumbuhan itu.",
    "Istilah seperti bid, obligasi, dan saham scriptless yang tadinya terdengar rumit menjadi lebih jelas setelah dijelaskan langsung dan dipraktikkan di IDX Mobile."
  ]},
  { t: "Yang paling berkesan", p: [
    "Grafik neon di ruang pamer paling melekat di ingatan saya. Garis saham, emas, obligasi, deposito, dan tabungan bergerak naik dengan kecepatan berbeda, dan itu menjelaskan pentingnya waktu lebih baik daripada rumus apa pun.",
    "Suasana Main Hall dengan papan indeks yang bergerak juga membuat pelajaran ekonomi terasa nyata."
  ]},
  { t: "Rencana ke depan", p: [
    "Saya ingin mulai membiasakan diri menyisihkan uang saku dan membuat perencanaan keuangan sederhana. Saya juga ingin melanjutkan latihan di IDX Mobile dengan modal virtual sebelum memikirkan investasi sungguhan.",
    "Pelajaran terpenting bagi saya: berinvestasi itu soal belajar, merencanakan, dan sabar."
  ]}
];

const INSTRUMEN = [
  { id: "saham", n: "Saham", r: 0.10, c: "#4d8dff" },
  { id: "emas", n: "Emas", r: 0.07, c: "#ff9f1c" },
  { id: "obligasi", n: "Obligasi", r: 0.06, c: "#3ddc84" },
  { id: "deposito", n: "Deposito", r: 0.04, c: "#ff5a5a" },
  { id: "tabungan", n: "Tabungan", r: 0.02, c: "#ffffff" }
];

const $ = (s, r = document) => r.querySelector(s);
const rp = v => "Rp" + Math.round(v).toLocaleString("id-ID");

/* ---------- Data diri ---------- */
document.querySelectorAll("[data-nama]").forEach(e => e.textContent = PROFIL.nama);
document.querySelectorAll("[data-kelas]").forEach(e => e.textContent = PROFIL.kelas);
document.querySelectorAll("[data-sekolah]").forEach(e => e.textContent = PROFIL.sekolah);

/* ---------- Ticker: gandakan isi agar berputar mulus ---------- */
const track = $("#tickerTrack");
track.innerHTML += track.innerHTML;
track.querySelectorAll(".t:nth-child(n+7)").forEach(e => e.setAttribute("aria-hidden", "true"));

/* ---------- Navigasi ---------- */
const toggle = $(".nav-toggle"), menu = $("#menu");
toggle.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});
menu.addEventListener("click", e => {
  if (e.target.tagName === "A") { menu.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); }
});
const links = [...menu.querySelectorAll("a")];
const spy = new IntersectionObserver(es => {
  es.forEach(en => {
    if (en.isIntersecting) {
      links.forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + en.target.id));
    }
  });
}, { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("main section[id]").forEach(s => spy.observe(s));

/* ---------- Sektor ---------- */
const chipsEl = $("#sektorChips"), panelEl = $("#sektorPanel");
function showSektor(i) {
  const s = SEKTOR[i];
  chipsEl.querySelectorAll(".chip").forEach((c, j) => c.setAttribute("aria-selected", j === i));
  panelEl.style.setProperty("--c", s.c);
  panelEl.innerHTML = `<h4>${s.n}</h4><p>${s.d}</p>`;
}
SEKTOR.forEach((s, i) => {
  const b = document.createElement("button");
  b.className = "chip"; b.setAttribute("role", "tab"); b.textContent = s.n;
  b.addEventListener("click", () => showSektor(i));
  chipsEl.appendChild(b);
});
showSektor(0);

/* ---------- Tahapan kegiatan ---------- */
const listEl = $("#stepList"), detailEl = $("#stepDetail");
let cur = 0;
function renderStep() {
  const s = KEGIATAN[cur];
  listEl.querySelectorAll(".step-btn").forEach((b, i) => {
    if (i === cur) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current");
    b.classList.toggle("done", i < cur);
  });
  detailEl.innerHTML = `
    <img src="assets/img/${s.img}" alt="${s.alt}">
    <div class="step-body">
      <p class="eyebrow">Tahap ${cur + 1} dari ${KEGIATAN.length} · ${s.label}</p>
      <h3>${s.judul}</h3>
      <p>${s.teks}</p>
      <div class="step-nav">
        <button class="btn" id="stPrev" ${cur === 0 ? "disabled" : ""}>Sebelumnya</button>
        <button class="btn" id="stNext" ${cur === KEGIATAN.length - 1 ? "disabled" : ""}>Berikutnya</button>
      </div>
    </div>`;
  $("#stPrev").onclick = () => { cur--; renderStep(); };
  $("#stNext").onclick = () => { cur++; renderStep(); };
}
KEGIATAN.forEach((s, i) => {
  const li = document.createElement("li");
  li.innerHTML = `<button class="step-btn"><span class="no">${i + 1}</span><span class="ttl">${s.judul}</span></button>`;
  li.firstChild.addEventListener("click", () => { cur = i; renderStep(); });
  listEl.appendChild(li);
});
renderStep();

/* ---------- Simulasi pertumbuhan modal ---------- */
const modalIn = $("#simModal"), yearsIn = $("#simYears"), yearsOut = $("#simYearsOut");
const legend = $("#simLegend"), svg = $("#simChart");
const aktif = new Set(INSTRUMEN.map(i => i.id));

INSTRUMEN.forEach(it => {
  const li = document.createElement("li");
  li.innerHTML = `<button type="button" aria-pressed="true" style="--c:${it.c}">
    <span class="dot"></span><span>${it.n} <small>(${Math.round(it.r * 100)}%/thn)</small></span><span class="val" data-v="${it.id}"></span></button>`;
  li.firstChild.addEventListener("click", e => {
    const b = e.currentTarget, on = b.getAttribute("aria-pressed") !== "true";
    b.setAttribute("aria-pressed", on);
    on ? aktif.add(it.id) : aktif.delete(it.id);
    drawSim();
  });
  legend.appendChild(li);
});

function drawSim() {
  const P = Math.max(100000, Number(modalIn.value) || 5000000);
  const Y = Number(yearsIn.value);
  yearsOut.textContent = Y;
  const W = 640, H = 320, L = 52, R = 16, T = 14, B = 30;
  const shown = INSTRUMEN.filter(i => aktif.has(i.id));
  const maxV = Math.max(P * 1.2, ...shown.map(i => P * Math.pow(1 + i.r, Y)));
  const step = Math.pow(10, Math.floor(Math.log10(maxV / 4)));
  const nice = Math.ceil(maxV / (step * 4)) * step * 4;
  const x = t => L + (t / Y) * (W - L - R);
  const y = v => H - B - (v / nice) * (H - T - B);
  let out = "";
  for (let g = 0; g <= 4; g++) {
    const v = nice * g / 4, yy = y(v);
    out += `<line x1="${L}" x2="${W - R}" y1="${yy}" y2="${yy}" stroke="#1d2a40"/>
            <text x="${L - 8}" y="${yy + 4}" text-anchor="end">${(v / 1e6).toLocaleString("id-ID", { maximumFractionDigits: 1 })} jt</text>`;
  }
  const every = Y > 10 ? 3 : Y > 6 ? 2 : 1;
  for (let t = 0; t <= Y; t += every) {
    out += `<text x="${x(t)}" y="${H - 8}" text-anchor="middle">${t === 0 ? "awal" : "th " + t}</text>`;
  }
  shown.forEach(i => {
    let d = "";
    for (let t = 0; t <= Y; t += 0.25) d += (t ? "L" : "M") + x(t).toFixed(1) + " " + y(P * Math.pow(1 + i.r, t)).toFixed(1);
    out += `<path d="${d}" fill="none" stroke="${i.c}" stroke-width="3" stroke-linecap="round" style="filter:drop-shadow(0 0 4px ${i.c})"/>`;
  });
  svg.innerHTML = out;
  INSTRUMEN.forEach(i => {
    legend.querySelector(`[data-v="${i.id}"]`).textContent = rp(P * Math.pow(1 + i.r, Y));
  });
  $("#simDesc").textContent = `Setelah ${Y} tahun, modal ${rp(P)} menjadi: ` +
    INSTRUMEN.map(i => `${i.n} ${rp(P * Math.pow(1 + i.r, Y))}`).join(", ") + ".";
}
modalIn.addEventListener("input", drawSim);
yearsIn.addEventListener("input", drawSim);
drawSim();

/* ---------- Galeri + lightbox ---------- */
const gal = $("#gallery"), filt = $("#galFilter");
const kategori = ["Semua", ...new Set(FOTO.map(f => f.k))];
FOTO.forEach((f, i) => {
  const li = document.createElement("li");
  li.dataset.k = f.k;
  li.innerHTML = `<button class="gal-btn" aria-label="Perbesar foto: ${f.c}">
    <img src="assets/img/${f.f}" alt="${f.a}" loading="lazy"><span class="cap">${f.c}</span></button>`;
  li.firstChild.addEventListener("click", () => openLb(i));
  gal.appendChild(li);
});
kategori.forEach((k, i) => {
  const b = document.createElement("button");
  b.className = "chip"; b.textContent = k; b.setAttribute("aria-pressed", i === 0);
  b.addEventListener("click", () => {
    filt.querySelectorAll(".chip").forEach(c => c.setAttribute("aria-pressed", c === b));
    gal.querySelectorAll("li").forEach(li => li.hidden = !(k === "Semua" || li.dataset.k === k));
  });
  filt.appendChild(b);
});

const lb = $("#lightbox"), lbImg = $("#lbImg"), lbCap = $("#lbCap");
let idx = 0;
const visible = () => FOTO.map((f, i) => i).filter(i => !gal.children[i].hidden);
function showLb(i) {
  idx = i; const f = FOTO[i];
  lbImg.src = "assets/img/" + f.f; lbImg.alt = f.a; lbCap.textContent = f.c;
}
function openLb(i) { showLb(i); if (!lb.open) lb.showModal(); }
function moveLb(d) {
  const v = visible(); const p = v.indexOf(idx);
  showLb(v[(p + d + v.length) % v.length]);
}
$("#lbClose").onclick = () => lb.close();
$("#lbPrev").onclick = () => moveLb(-1);
$("#lbNext").onclick = () => moveLb(1);
lb.addEventListener("click", e => { if (e.target === lb) lb.close(); });
lb.addEventListener("keydown", e => {
  if (e.key === "ArrowLeft") moveLb(-1);
  if (e.key === "ArrowRight") moveLb(1);
});

/* ---------- Refleksi ---------- */
const tabs = $("#refTabs"), panel = $("#refPanel");
function showRef(i) {
  tabs.querySelectorAll(".chip").forEach((c, j) => c.setAttribute("aria-selected", j === i));
  panel.innerHTML = REFLEKSI[i].p.map(t => `<p>${t}</p>`).join("");
}
REFLEKSI.forEach((r, i) => {
  const b = document.createElement("button");
  b.className = "chip"; b.setAttribute("role", "tab"); b.textContent = r.t;
  b.addEventListener("click", () => showRef(i));
  tabs.appendChild(b);
});
showRef(0);
