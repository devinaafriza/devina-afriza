/* ==========================================================
   DAFTAR TUGAS
   Mau nambah tugas? Taruh file-nya di folder  assets/tugas/
   lalu salin satu blok { ... } di bawah, tempel di akhir daftar
   (jangan lupa koma), dan ganti isinya.
   Tipe ikon (PDF/DOC) otomatis dari ekstensi file.
   ========================================================== */
const ASSIGNMENTS = [
  {
    category: "ALGORITMA DAN PEMROGRAMAN",
    title: "Flowchart — Jangkauan Maksimum Gerak Parabola",
    desc: "Diagram alir untuk menghitung jangkauan maksimum (Xmax), dilengkapi simbol flowchart, rumus, variabel, dan contoh perhitungan.",
    tags: ["FLOWCHART", "GERAK PARABOLA"],
    file: "assets/tugas/01.Flowchart___Jangkauan_Maksimum_Gerak_Parabola.pdf"
  },
  {
    category: "ALGORITMA DAN PEMROGRAMAN",
    title: "Resume Pembelajaran Runtunan (Sequence)",
    desc: "Resume mengenai pengertian sequence, tipe data Python, sintaks dasar, contoh operasi, pembukaan file, dan kesimpulan pembelajaran.",
    tags: ["SEQUENCE", "PYTHON"],
    file: "assets/tugas/02.Resume_Pembelajaran_Runtunan_Sequence.docx"
  },
  {
    category: "ALGORITMA DAN PEMROGRAMAN",
    title: "Resume Pembelajaran dan Analisis Kode Python — Looping",
    desc: "Kumpulan contoh dan analisis perulangan for, while, nested loop, range, serta simulasi fisika gerak jatuh bebas.",
    tags: ["LOOPING", "FOR & WHILE"],
    file: "assets/tugas/03.Resume_Pembelajaran_dan_Analisis_Kode_Python___Looping.docx"
  },
  {
    category: "LAPORAN PENGAMATAN",
    title: "Kunjungan Pameran Teknologi — Sustainable Development Expo 2026",
    desc: "Laporan pengamatan booth EduNexia, Petualangan Daulat Digital, dan Industrial Logic-Trainer (ILT KIT), serta kaitannya dengan algoritma dan pemrograman.",
    tags: ["KUNJUNGAN", "TEKNOLOGI"],
    file: "assets/tugas/04.Kunjungan_Pameran_Teknologi___Sustainable_Development_Expo_2026.pdf"
  }
  // ← tambahkan tugas baru di sini, contoh:
  // ,{
  //   category: "ALGORITMA DAN PEMROGRAMAN",
  //   title: "Judul Tugas",
  //   desc: "Deskripsi singkat tugas.",
  //   tags: ["TAG 1", "TAG 2"],
  //   file: "assets/tugas/05.Nama_File.pdf"
  // }
];

/* ---------- render ---------- */
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}

function renderAssignments(){
  const box = document.getElementById("assignmentList");
  if(!box) return;
  if(!ASSIGNMENTS.length){ box.innerHTML = '<div class="empty-note">Belum ada tugas.</div>'; return; }
  box.innerHTML = ASSIGNMENTS.map((a,i)=>{
    const ext = (a.file.split(".").pop()||"").toLowerCase();
    const kind = ext==="pdf" ? ["pdf","PDF"] : (ext==="doc"||ext==="docx") ? ["doc","DOC"] : ["other",ext.toUpperCase().slice(0,4)];
    const href = encodeURI(a.file);
    return `<article class="assignment-card reveal">
      <div class="assignment-number">${String(i+1).padStart(2,"0")}</div>
      <div class="file-icon ${kind[0]}">${esc(kind[1])}</div>
      <div class="assignment-info"><span class="category">${esc(a.category)}</span><h3>${esc(a.title)}</h3><p>${esc(a.desc)}</p>
        <div class="chips">${(a.tags||[]).map(t=>`<span>${esc(t)}</span>`).join("")}</div></div>
      <div class="file-actions"><a href="${href}" target="_blank" rel="noopener">BUKA ↗</a><a class="download" href="${href}" download>UNDUH ↓</a></div>
    </article>`;
  }).join("");
}

document.documentElement.classList.add("js");
renderAssignments();

/* ---------- misc ---------- */
document.getElementById("year").textContent = new Date().getFullYear();

const nav = document.getElementById("nav"), toggle = document.getElementById("menuToggle");
toggle.addEventListener("click",()=>{
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));

/* highlight menu sesuai bagian yang sedang dilihat + animasi muncul */
if("IntersectionObserver" in window){
  const links = [...nav.querySelectorAll("a")];
  const spy = new IntersectionObserver(es=>es.forEach(e=>{
    if(e.isIntersecting) links.forEach(l=>l.classList.toggle("active", l.getAttribute("href")==="#"+e.target.id));
  }),{rootMargin:"-45% 0px -50% 0px"});
  document.querySelectorAll("main section[id]").forEach(s=>spy.observe(s));

  const rev = new IntersectionObserver(es=>es.forEach(e=>{
    if(e.isIntersecting){e.target.classList.add("show");rev.unobserve(e.target)}
  }),{threshold:.12});
  document.querySelectorAll(".reveal, .profile-grid>article, .project-card, .live-site, .section-heading")
    .forEach(el=>{el.classList.add("reveal");rev.observe(el)});
}else{
  document.querySelectorAll(".reveal").forEach(el=>el.classList.add("show"));
}
