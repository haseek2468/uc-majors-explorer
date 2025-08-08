
// app_full.js - loads data/majors_full.json and renders list + detail with filters
async function loadMajors(){
  const res = await fetch('data/majors_full.json');
  const majors = await res.json();
  return majors;
}
function createCard(major){
  const el = document.createElement('div'); el.className='card';
  el.innerHTML = `<strong>${major.name}</strong><div class="meta">${major.campus} • ${major.area}</div><div class="short">${major.short}</div>`;
  el.onclick = ()=> showDetail(major);
  return el;
}
function showDetail(major){
  const d=document.getElementById('detailInner');
  d.innerHTML = `<h2>${major.name}</h2><p class="tag">Area: ${major.area}</p><p class="tag">Campus: ${major.campus}</p>
  <h3>What this major is about</h3><p>${major.about}</p><h3>Typical classes (sample)</h3><ul>${major.classes.map(c=>`<li><strong>${c.title}</strong> — ${c.desc}</li>`).join('')}</ul>
  <h3>Careers to consider</h3><ul>${major.careers.map(c=>`<li>${c}</li>`).join('')}</ul>`;
  d.scrollIntoView({behavior:'smooth'});
}
function populateFilters(majors){
  const areas=[...new Set(majors.map(m=>m.area))].sort();
  const campuses=[...new Set(majors.map(m=>m.campus))].sort();
  const a=document.getElementById('areaFilter');
  areas.forEach(x=>a.appendChild(Object.assign(document.createElement('option'),{value:x,text:x})));
  const c=document.getElementById('campusFilter');
  campuses.forEach(x=>c.appendChild(Object.assign(document.createElement('option'),{value:x,text:x})));
}
function renderList(majors){const list=document.getElementById('list'); list.innerHTML=''; majors.forEach(m=>list.appendChild(createCard(m)));}
function setupSearch(majors){
  const search=document.getElementById('search'); const areaF=document.getElementById('areaFilter'); const campusF=document.getElementById('campusFilter');
  function filterAndRender(){
    const q=search.value.trim().toLowerCase(); const area=areaF.value; const campus=campusF.value;
    const results=majors.filter(m=>{ if(area && m.area!==area) return false; if(campus && m.campus!==campus) return false; if(!q) return true; return (m.name+m.area+(m.campus||'')+m.short+(m.about||'')+(m.careers||'').join(' ')).toLowerCase().includes(q); });
    renderList(results);
  }
  search.addEventListener('input', filterAndRender); areaF.addEventListener('change', filterAndRender); campusF.addEventListener('change', filterAndRender);
}
(async function(){ const majors=await loadMajors(); populateFilters(majors); renderList(majors); setupSearch(majors); })();
