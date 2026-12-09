'use strict';
const get=id=>document.getElementById(id);
const element=(tag,text)=>{const n=document.createElement(tag);n.textContent=text;return n;};
let imageURL='';
function release(){if(imageURL)URL.revokeObjectURL(imageURL);imageURL='';get('preview').hidden=true;get('preview').removeAttribute('src');}
function draw(){const g=examples.guide[get('sign').value];get('guide-title').textContent=g[0];get('guide').replaceChildren(...g[1].map(t=>element('li',t)));}
get('sign').addEventListener('change',draw);
get('photo').addEventListener('change',()=>{
 release();const f=get('photo').files[0]; if(!f){get('photo-status').textContent='';return;}
 if(!['image/png','image/jpeg','image/webp'].includes(f.type)||f.size===0||f.size>5*1024*1024){get('photo').value='';get('photo-status').textContent='Choose a nonempty PNG, JPEG, or WebP file no larger than 5 MB.';return;}
 const url=URL.createObjectURL(f);imageURL=url;
 const probe=new Image();
 probe.onload=()=>{if(imageURL===url){get('preview').src=url;get('preview').hidden=false;get('photo-status').textContent='Photo preview ready. The text export never embeds the image.';}};
 probe.onerror=()=>{if(imageURL===url){release();get('photo').value='';get('photo-status').textContent='This file could not be read as an image.';}};
 probe.src=url;
});
get('sample').addEventListener('click',()=>{if(get('plant').value.trim()||get('notes').value.trim()||get('photo').files.length){get('note-status').textContent='Clear the workspace before replacing it with the example.';return;}get('plant').value=examples.sample.plant;get('notes').value=examples.sample.notes;get('sign').value='spots';draw();get('note-status').textContent='Fictional observation loaded.';});
get('download').addEventListener('click',()=>{
 const plant=get('plant').value.trim(), notes=get('notes').value.trim();if(!plant||!notes){get('note-status').textContent='Enter a plant label and observation notes first.';(plant?get('notes'):get('plant')).focus();return;}
 const txt='Plant observation\nPlant: '+plant+'\nSign: '+examples.guide[get('sign').value][0]+'\n\n'+notes+'\n\nManual observation only; not a diagnosis.\n';
 const url=URL.createObjectURL(new Blob([txt],{type:'text/plain;charset=utf-8'})),a=element('a','');a.href=url;a.download='plant-observation.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),3000);get('note-status').textContent='Text download started.';
});
get('clear').addEventListener('click',()=>{for(const id of ['plant','notes','photo'])get(id).value='';release();get('photo-status').textContent='';get('sign').value='spots';draw();get('note-status').textContent='Workspace cleared.';get('plant').focus();});
window.addEventListener('pagehide',release);draw();
