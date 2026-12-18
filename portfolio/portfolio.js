// Edit the selected projects here when the original photographs and films arrive.
// Add image file paths (relative to portfolio/) in images, and use a descriptive alt.
const projects = [
 {title:'Monterey Car Week',category:'Automotive photography',tags:['automotive'],year:'2025–2026',description:'Independent automotive coverage from Monterey Car Week in 2025 and 2026. A place for the strongest images of rare vehicles, the people around them, and the atmosphere of the week.',images:[]},
 {title:'Ferrari Challenge',category:'Motorsport photography & film',tags:['automotive','film'],year:'Motorsport',description:'Motorsport coverage with a focus on the circuit, the details of the cars, and the energy of a race weekend.',images:[]},
 {title:'Velocity Invitational',category:'Automotive photography',tags:['automotive'],year:'2026',description:'Independent coverage of Velocity Invitational, featuring automotive culture and historic and modern competition cars.',images:[]},
 {title:'Marin Water',category:'Award-winning film',tags:['film','other'],year:'2026',description:'Winner of the 2026 Marin Water video contest. The film and its context will be added here.',images:[]},
 {title:'Personal photography',category:'Editorial & personal work',tags:['other'],year:'Selected work',description:'A curated collection of personal photographs outside motorsport and automotive events.',images:[]},
 {title:'Live performance',category:'Event photography & film',tags:['film','other'],year:'Selected work',description:'Selected coverage of theater and live music performances.',images:[]}
];
const grid=document.querySelector('#projects');
const dialog=document.querySelector('#project-dialog');
let filter='all',activeIndex=0,visibleProjects=projects.slice(),lastTrigger=null;
const el=(tag,className,text)=>{const n=document.createElement(tag);if(className)n.className=className;if(text)n.textContent=text;return n};
function imageOrPlaceholder(container,images,label){if(images.length){const pic=el('img');pic.src=images[0].src;pic.alt=images[0].alt;pic.loading='lazy';container.append(pic)}else{container.classList.add('pending');const span=el('span','frame-center',label);span.append(el('small','', 'Original media to be added'));container.append(span)}}
function renderProjects(){
 visibleProjects=projects.filter(p=>filter==='all'||p.tags.includes(filter));
 grid.replaceChildren();
 visibleProjects.forEach((p,i)=>{
  const b=el('button','project');b.type='button';b.setAttribute('aria-label','View '+p.title);
  const frame=el('div','frame');imageOrPlaceholder(frame,p.images,p.tags.includes('film')&&!p.tags.includes('automotive')?'Film & stills':'Photography');
  const meta=el('div','project-meta'),left=el('div');left.append(el('span','project-title',p.title),el('span','project-category',p.category));meta.append(left,el('span','project-year',p.year));b.append(frame,meta);
  b.addEventListener('click',()=>{activeIndex=i;lastTrigger=b;showProject();dialog.showModal()});grid.append(b);
 });
}
function showProject(){
 const p=visibleProjects[activeIndex];if(!p)return;
 document.querySelector('#dialog-title').textContent=p.title;
 document.querySelector('#dialog-category').textContent=p.category+' · '+p.year;
 document.querySelector('#dialog-description').textContent=p.description;
 const gallery=document.querySelector('#dialog-gallery');gallery.replaceChildren();
 if(p.images.length){p.images.forEach(i=>{const image=el('img');image.src=i.src;image.alt=i.alt;image.loading='lazy';gallery.append(image)})}
 else{const slot=el('div','frame');imageOrPlaceholder(slot,[],'Project gallery');gallery.append(slot)}
 document.querySelector('#prev-project').disabled=activeIndex===0;
 document.querySelector('#next-project').disabled=activeIndex===visibleProjects.length-1;
 dialog.scrollTop=0;
}
document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{filter=b.dataset.filter;document.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));renderProjects()}));
document.querySelector('#close-dialog').addEventListener('click',()=>dialog.close());
document.querySelector('#prev-project').addEventListener('click',()=>{if(activeIndex>0){activeIndex--;showProject()}});
document.querySelector('#next-project').addEventListener('click',()=>{if(activeIndex<visibleProjects.length-1){activeIndex++;showProject()}});
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
dialog.addEventListener('close',()=>lastTrigger?.focus());
renderProjects();
