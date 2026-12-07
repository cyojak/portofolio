/* ==========================================================
   DATA PORTOFOLIO — cukup ubah bagian ini
   ========================================================== */

// Teks yang diketik otomatis di beranda
const teksJabatan = ["Web Developer", "UI/UX Enthusiast", "Mahasiswa Informatika", "Pembelajar Cepat"];

// Skill: ikon dari Bootstrap Icons (https://icons.getbootstrap.com), nilai 0-100
const daftarSkill = [
  { nama: "HTML & CSS",      nilai: 90, ikon: "bi-filetype-html" },
  { nama: "JavaScript",      nilai: 75, ikon: "bi-filetype-js" },
  { nama: "Bootstrap",       nilai: 85, ikon: "bi-bootstrap" },
  { nama: "UI/UX Design",    nilai: 70, ikon: "bi-palette" },
  { nama: "Database (SQL)",  nilai: 65, ikon: "bi-database" }
];

// Alat & teknologi
const daftarTools = [
  { nama: "VS Code",  ikon: "bi-code-square" },
  { nama: "Git",      ikon: "bi-git" },
  { nama: "GitHub",   ikon: "bi-github" },
  { nama: "Figma",    ikon: "bi-vector-pen" },
  { nama: "Node.js",  ikon: "bi-hdd-network" },
  { nama: "MySQL",    ikon: "bi-server" }
];

// Proyek: kosongkan "gambar" untuk memakai gambar pengganti. "kategori" dipakai untuk tombol filter.
const daftarProyek = [
  { judul: "Proyek Satu",  deskripsi: "Maaf proyek nya belum ada soalnya baru terjun ke dunia koding.",
    gambar: "img/logo-freepik.jpg", kategori: "Web",    tag: ["HTML", "Bootstrap"], link: "https://www.magnific.com/idn" },
  { judul: "Proyek Dua",   deskripsi: "Maaf proyek nya belum ada soalnya baru terjun ke dunia koding.",
    gambar: "img/pxbay.jpg", kategori: "Web",    tag: ["JavaScript", "API"], link: "https://pixabay.com/id/" },
  { judul: "Proyek Tiga",  deskripsi: "Maaf proyek nya belum ada soalnya baru terjun ke dunia koding.",
    gambar: "img/idlix.jpg", kategori: "Desain", tag: ["Figma", "UI/UX"],    link: "https://z3.idlixku.com/" },
  { judul: "Proyek Empat", deskripsi: "Maaf proyek nya belum ada soalnya baru terjun ke dunia koding.",
    gambar: "", kategori: "Desain", tag: ["Figma", "Mobile"],   link: "#" }
];

// Alamat email tujuan form kontak
const emailTujuan = "c4hyo.0408@gmail.com";

/* ==========================================================
   KODE PENGGERAK — biasanya tidak perlu diubah
   ========================================================== */

// Gambar pengganti (SVG) jika foto belum tersedia
function gambarPengganti(teks, w = 400, h = 400) {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}'>
    <defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>
      <stop offset='0' stop-color='#0b3a27'/><stop offset='1' stop-color='#05160e'/></linearGradient></defs>
    <rect width='100%' height='100%' fill='url(#g)'/>
    <text x='50%' y='50%' fill='#34d399' font-family='Arial' font-size='22' text-anchor='middle' dominant-baseline='middle'>${teks}</text></svg>`;
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

// Foto profil & foto tentang: pakai pengganti jika file tidak ditemukan
document.getElementById("foto-profil").onerror = function () {
  this.onerror = null; this.src = gambarPengganti("Taruh Foto Kamu");
};
document.getElementById("foto-tentang").onerror = function () {
  this.onerror = null; this.src = gambarPengganti("Foto Kedua", 400, 500);
};

// ---------- Preloader ----------
window.addEventListener("load", () => {
  setTimeout(() => document.getElementById("preloader").classList.add("selesai"), 600);
});

// ---------- Efek mengetik ----------
(function mengetik() {
  const el = document.getElementById("teks-mengetik");
  let i = 0, j = 0, hapus = false;
  function langkah() {
    const kata = teksJabatan[i];
    el.textContent = kata.substring(0, j);
    if (!hapus && j < kata.length) { j++; setTimeout(langkah, 90); }
    else if (!hapus) { hapus = true; setTimeout(langkah, 1600); }
    else if (j > 0) { j--; setTimeout(langkah, 45); }
    else { hapus = false; i = (i + 1) % teksJabatan.length; setTimeout(langkah, 350); }
  }
  langkah();
})();

// ---------- Render skill, tools, proyek ----------
document.getElementById("daftar-skill").innerHTML = daftarSkill.map(s => `
  <div class="skill-item">
    <div class="skill-head"><span><i class="bi ${s.ikon}"></i>${s.nama}</span><span class="skill-persen" data-nilai="${s.nilai}">0%</span></div>
    <div class="skill-bar"><div class="skill-isi" data-nilai="${s.nilai}"></div></div>
  </div>`).join("");

document.getElementById("daftar-tools").innerHTML = daftarTools.map((t, i) => `
  <div class="col-4 col-md-4">
    <div class="tool-kartu reveal" style="--d:${i * 0.08}s"><i class="bi ${t.ikon}"></i><span>${t.nama}</span></div>
  </div>`).join("");

// Filter proyek
const kategori = ["Semua", ...new Set(daftarProyek.map(p => p.kategori))];
document.getElementById("filter-proyek").innerHTML = kategori
  .map((k, i) => `<button class="filter-btn ${i === 0 ? "aktif" : ""}" data-filter="${k}">${k}</button>`).join("");

document.getElementById("daftar-proyek").innerHTML = daftarProyek.map((p, i) => `
  <div class="col-md-6 col-lg-4 proyek-item reveal" data-kategori="${p.kategori}" style="--d:${i * 0.1}s">
    <div class="kartu-proyek tilt">
      <div class="proyek-gambar">
        <img src="${p.gambar || gambarPengganti('Gambar ' + p.judul, 640, 400)}" alt="${p.judul}">
        <div class="proyek-overlay"><a href="${p.link}" target="_blank" aria-label="Buka ${p.judul}"><i class="bi bi-arrow-up-right"></i></a></div>
      </div>
      <div class="proyek-isi">
        <h5>${p.judul}</h5>
        <p>${p.deskripsi}</p>
        <div>${p.tag.map(t => `<span class="tag">${t}</span>`).join("")}</div>
      </div>
    </div>
  </div>`).join("");

document.getElementById("filter-proyek").addEventListener("click", e => {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;
  document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("aktif"));
  btn.classList.add("aktif");
  const f = btn.dataset.filter;
  document.querySelectorAll(".proyek-item").forEach(item => {
    item.classList.toggle("sembunyi", f !== "Semua" && item.dataset.kategori !== f);
  });
});

// ---------- Animasi muncul saat scroll ----------
function hitungAngka(el) {
  const target = +el.dataset.hitung;
  const akhiran = el.dataset.plus ? "+" : el.dataset.persen ? "%" : "";
  const mulai = performance.now(), durasi = 1800;
  (function frame(t) {
    const p = Math.min((t - mulai) / durasi, 1);
    el.textContent = Math.floor(target * (1 - Math.pow(1 - p, 3))) + (p === 1 ? akhiran : "");
    if (p < 1) requestAnimationFrame(frame);
  })(mulai);
}

const pengamat = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target;
    el.classList.add("tampil-anim");
    el.querySelectorAll("[data-hitung]").forEach(hitungAngka);
    el.querySelectorAll(".skill-isi").forEach(bar => bar.style.width = bar.dataset.nilai + "%");
    el.querySelectorAll(".skill-persen").forEach(p => {
      const target = +p.dataset.nilai, mulai = performance.now();
      (function frame(t) {
        const pr = Math.min((t - mulai) / 1600, 1);
        p.textContent = Math.floor(target * pr) + "%";
        if (pr < 1) requestAnimationFrame(frame);
      })(mulai);
    });
    pengamat.unobserve(el);
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal, .reveal-kiri, .reveal-kanan, .reveal-zoom").forEach(el => pengamat.observe(el));

// ---------- Scroll: navbar, progress, tombol ke atas, menu aktif ----------
const navbar = document.getElementById("navbar");
const progress = document.getElementById("scroll-progress");
const keAtas = document.getElementById("ke-atas");
const sections = [...document.querySelectorAll("main section")];
const navLinks = [...document.querySelectorAll(".navbar .nav-link")];

function saatScroll() {
  const y = window.scrollY;
  const tinggi = document.documentElement.scrollHeight - window.innerHeight;
  navbar.classList.toggle("scrolled", y > 40);
  progress.style.width = (y / tinggi * 100) + "%";
  keAtas.classList.toggle("tampil", y > 500);
  let aktif = sections[0].id;
  sections.forEach(s => { if (y >= s.offsetTop - 160) aktif = s.id; });
  navLinks.forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + aktif));
}
window.addEventListener("scroll", saatScroll, { passive: true });
saatScroll();
keAtas.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// Tutup menu mobile setelah klik link
navLinks.forEach(l => l.addEventListener("click", () => {
  const menu = document.getElementById("menuNav");
  if (menu.classList.contains("show")) bootstrap.Collapse.getOrCreateInstance(menu).hide();
}));

// ---------- Cahaya mengikuti kursor ----------
const glow = document.getElementById("cursor-glow");
window.addEventListener("mousemove", e => { glow.style.left = e.clientX + "px"; glow.style.top = e.clientY + "px"; });

// ---------- Efek miring 3D pada kartu ----------
document.addEventListener("mousemove", e => {
  document.querySelectorAll(".tilt").forEach(k => {
    const r = k.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) {
      k.style.transform = ""; return;
    }
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    k.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-6px)`;
  });
});

// ---------- Partikel latar ----------
(function partikel() {
  const canvas = document.getElementById("partikel");
  const ctx = canvas.getContext("2d");
  let w, h, titik = [];
  function ukur() {
    w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight;
    const jumlah = Math.min(Math.floor(w * h / 17000), 90);
    titik = Array.from({ length: jumlah }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - .5) * .4, vy: (Math.random() - .5) * .4, r: Math.random() * 1.8 + .6
    }));
  }
  function gambar() {
    ctx.clearRect(0, 0, w, h);
    titik.forEach((p, i) => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(52, 211, 153, .65)"; ctx.fill();
      for (let j = i + 1; j < titik.length; j++) {
        const q = titik[j], d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < 130) {
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(52, 211, 153, ${.18 * (1 - d / 130)})`; ctx.stroke();
        }
      }
    });
    requestAnimationFrame(gambar);
  }
  window.addEventListener("resize", ukur);
  ukur(); gambar();
})();

// ---------- Form kontak (membuka aplikasi email) ----------
function tampilToast(pesan) {
  document.getElementById("toast-isi").textContent = pesan;
  bootstrap.Toast.getOrCreateInstance(document.getElementById("toast"), { delay: 3500 }).show();
}
document.getElementById("form-kontak").addEventListener("submit", function (e) {
  e.preventDefault();
  const kolom = ["nama", "email", "pesan"].map(id => document.getElementById(id));
  let valid = true;
  kolom.forEach(k => {
    const ok = k.value.trim() !== "" && (k.type !== "email" || /^\S+@\S+\.\S+$/.test(k.value));
    k.classList.toggle("is-invalid", !ok);
    if (!ok) valid = false;
  });
  if (!valid) { tampilToast("Mohon lengkapi semua kolom dengan benar."); return; }
  const [nama, email, pesan] = kolom.map(k => k.value.trim());
  const subjek = encodeURIComponent("Pesan dari " + nama);
  const isi = encodeURIComponent(pesan + "\n\nDari: " + nama + " (" + email + ")");
  tampilToast("Membuka aplikasi email kamu...");
  window.location.href = `mailto:${emailTujuan}?subject=${subjek}&body=${isi}`;
});

// ---------- Tahun di footer ----------
document.getElementById("tahun").textContent = new Date().getFullYear();
