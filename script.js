const OWNER="devinaafriza",REPO="devina-afriza";
const expected=[
  ["01.Flowchart___Jangkauan_Maksimum_Gerak_Parabola.pdf","Flowchart — Jangkauan Maksimum Gerak Parabola","PDF","01 · FLOWCHART"],
  ["02.Resume_Pembelajaran_Runtunan_Sequence.docx","Resume Pembelajaran Runtunan (Sequence)","DOCX","02 · RUNTUNAN"],
  ["03.Resume_Pembelajaran_dan_Analisis_Kode_Python___Looping.docx","Resume Pembelajaran dan Analisis Kode Python — Looping","DOCX","03 · LOOPING"],
  ["04.Kunjungan_Pameran_Teknologi___Sustainable_Development_Expo_2026.pdf","Kunjungan Pameran Teknologi — Sustainable Development Expo 2026","PDF","04 · KUNJUNGAN PAMERAN"]
];
const list=document.getElementById("task-list");
const count=document.getElementById("task-count");
const status=document.getElementById("repo-status");

function getMeta(file){
  const item=expected.find(row=>row[0].toLowerCase()===file.name.toLowerCase());
  if(item)return {title:item[1],type:item[2],category:item[3]};
  const ext=file.name.split(".").pop().toUpperCase();
  return {title:file.name.replace(/\.[^.]+$/,"").replace(/[_-]+/g," "),type:ext,category:"EXTRA ITEM"};
}
async function loadTasks(){
  try{
    // Dokumen tugas saat ini berada di root repository, sejajar dengan index.html.
    const response=await fetch(`https://api.github.com/repos/${OWNER}/${REPO}/contents`,{
      headers:{Accept:"application/vnd.github+json"}
    });
    if(!response.ok) throw new Error("GitHub API: "+response.status);
    const entries=await response.json();
    const files=entries
      .filter(file=>file.type==="file" && /\.(pdf|docx)$/i.test(file.name))
      .sort((a,b)=>a.name.localeCompare(b.name));
    count.textContent=String(files.length).padStart(2,"0");
    status.textContent="WORLD LINK: CONNECTED";
    if(!files.length){
      list.innerHTML='<div class="loading">CHEST IS EMPTY — UPLOAD PDF OR DOCX FILES TO THE REPOSITORY ROOT.</div>';
      return;
    }
    list.innerHTML=files.map(file=>{
      const meta=getMeta(file);
      const icon=meta.type==="PDF"?"PDF":meta.type==="DOCX"?"DOC":"FILE";
      const size=file.size?Math.max(1,Math.round(file.size/1024))+" KB":"GITHUB STORAGE";
      return `<article class="item-row">
        <div class="item-icon">${icon}</div>
        <div class="item-info">
          <small>${meta.category}</small>
          <strong>${meta.title}</strong>
          <p>${meta.type} · ${size}</p>
        </div>
        <a class="open-item" href="${file.download_url}" target="_blank" rel="noopener">OPEN ITEM ↗</a>
      </article>`;
    }).join("");
  }catch(error){
    status.textContent="WORLD LINK: RETRY";
    count.textContent="--";
    list.innerHTML='<div class="loading">CANNOT LOAD THE INVENTORY RIGHT NOW. PLEASE REFRESH IN A MOMENT.</div>';
    console.error(error);
  }
}
loadTasks();