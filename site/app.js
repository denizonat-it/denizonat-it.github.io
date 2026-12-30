const $=q=>document.querySelector(q), repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const root=document.documentElement
let en=0,filter=''
try{en=Number(localStorage.language==='en');root.classList.toggle('dark',localStorage.mode==='dark')}catch{}
const t=(a,b)=>en?b:a, tr=a=>a[en]
function board(y,color,side,trace,top=false){
return `<g transform="translate(300 ${y})"><path d="M-225 0L0 122 225 0V12L0 134 -225 12Z" fill="${side}" stroke="#161616"/>
<g transform="matrix(.9 .488 -.9 .488 0 0)" stroke="#191a18">
<rect x="-125" y="-125" width="250" height="250" rx="6" fill="${color}" stroke-width="2"/>
${repeat(4,j=>`<g transform="rotate(${90*j})"><circle cx="109" cy="109" r="7" fill="#222" stroke="#ddd" stroke-width="3"/>
<g stroke="${trace}" fill="none" stroke-width="1.3">${repeat(12,k=>`<path d="M${k*7-39} -30v-${24+k%4*6}l${k*4-22} -18v-${9+k%3*9}"/><circle cx="${k*11-61}" cy="-${81+k%4*6+k%3*9}" r="2"/>`)}
<path d="M-97 -113v43l31 31v21h-45v-69M-89 -112v38l30 30v28M-107 -12h49"/></g>
${repeat(8,k=>`<rect x="${k*8-32}" y="-119" width="5" height="9" fill="#ead7ae"/>`)}
${top?repeat(3,k=>`<rect x="-88" y="${k*13-16}" width="17" height="8" fill="#262626" stroke="#eee" stroke-width="2"/>`):''}</g>`)}
${top?`<rect x="-46" y="-46" width="92" height="92" fill="#222"/>${repeat(4,j=>`<g transform="rotate(${90*j})">${repeat(13,k=>`<rect x="${k*6-38}" y="-52" width="4" height="13" fill="#eee"/>`)}</g>`)}<rect x="-49" y="-49" width="84" height="84" rx="4" fill="#30302f" stroke="#aaa"/><circle cx="-40" cy="-40" r="3" fill="white"/><text x="-7" y="0" text-anchor="middle" fill="white" stroke="none" font-family="monospace" font-size="21">D/O</text>`:''}</g></g>`
}
const art=`<svg viewBox="0 0 600 535" aria-hidden="true"><defs><pattern id="dots" width="15" height="15" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1" fill="currentColor" opacity=".21"/></pattern></defs>
<rect width="600" height="535" fill="url(#dots)"/>
<path d="M75 110V378M525 110V378M300 24V517" stroke="currentColor" stroke-dasharray="4 6" opacity=".5"/>
<path d="M74 368L300 493 526 368 300 245Z" fill="#0002" style="filter:blur(11px)"/>
${board(345,'#282a29','#111','#898d85')}${board(254,'#e7e6df','#a1a39e','#51524f')}
<g class="float">${board(159,'#ff6027','#bb3b0d','#842a0b',true)}</g>
<g fill="none" stroke="currentColor"><path d="M373 91l58 -55h87M117 278L63 322H6M405 417l48 48h96"/></g>
<g fill="#fa5520"><circle cx="117" cy="278" r="5"/><circle cx="405" cy="417" r="5"/></g>
<g font-family="monospace" font-size="12" fill="currentColor"><text x="434" y="28">01 / MCU</text><text x="5" y="315">02 / I/O</text><text x="453" y="484">03 / BUS</text></g></svg>`
function pipeline(place){
const labels=t(['Eingang','Prüfung','Bibliothek','Sicherung'],['Input','Checks','Library','Backup'])
return `<svg role="img" aria-label="${labels.join(' → ')}" viewBox="0 0 360 210" width="100%" style="display:block;border-radius:inherit">
<defs><pattern id="mesh-${place}" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="6" cy="6" r=".8" fill="#ffffff38"/></pattern></defs>
<rect width="360" height="210" fill="#232523"/><rect width="360" height="210" fill="url(#mesh-${place})"/>
<g fill="none" stroke="#ff6732" stroke-width="2"><path d="M75 66H151m58 0h74m12 54v38h-88M144 61l7 5-7 5m132-10 7 5-7 5m-61 87 7-5m-7 5 7 5"/>
<g stroke="#f8f8f4"><path d="M25 51h20l6 7h24v28H25zM26 63h48"/>
${repeat(3,k=>`<rect x="283" y="${43+k*16}" width="50" height="13" rx="3"/><circle cx="323" cy="${49+k*16}" r="2" fill="#ff6732" stroke="none"/>`)}
<ellipse cx="180" cy="144" rx="23" ry="7"/><path d="M157 144v28c0 10 46 10 46 0v-28m-46 14c0 10 46 10 46 0"/></g></g>
<circle cx="180" cy="66" r="26" fill="#ff6732"/><path d="M167 66l9 9 17-19" fill="none" stroke="#232523" stroke-width="4"/>
<g text-anchor="middle" fill="#fff" font-family="monospace" font-size="12">${labels.map((l,i)=>`<text x="${[50,180,308,180][i]}" y="${i===3?196:112}">${l}</text>`).join('')}</g></svg>`
}
function cover(p,i){
if(p.diagram)return pipeline('card')
if(p.image)return `<img alt="" src="media/projekte/${p.image}">`
return `<svg viewBox="0 0 360 210" style="background:${['#232523','#ff6732','#deded6','#deded6','#232523','#ff6732'][i%6]}">${[
'<g transform="translate(-65 -60) scale(.8)">'+board(183,'#343634','#111','#deded6',true)+'</g>',
repeat(3,k=>`<g transform="translate(60 ${35+k*49})"><rect width="240" height="43" rx="7" fill="#222"/>${repeat(14,j=>`<rect x="${12+j*14}" y="14" width="10" height="14" fill="#666"/>`)}<circle cx="222" cy="21" r="4" fill="#ff6732"/></g>`),
repeat(17,k=>`<path fill="none" stroke="${k===8?'#fa5520':'#222'}" stroke-width="${k===8?4:1}" d="M-10 ${60+k*6} Q60 ${-100+k*22} 120 105T250 105T380 105"/>`)
][[0,1,2,2,0,1][i%6]]}</svg>`
}
function gallery(){
$('#filters').innerHTML=['',...categories].map(c=>`<button aria-pressed="${c===filter}" class="${c===filter?'active':''}">${c||t('Alle','All')}</button>`).join('')
$('#filters').querySelectorAll('button').forEach((el,i)=>el.onclick=()=>{filter=categories[i-1]||'';gallery();$('#filters').children[i].focus()})
$('#grid').innerHTML=projects.map((p,i)=>filter&&filter!==p.category?'':`<button class="card" data-id="${i}">${cover(p,i)}<div><em>${p.tags}</em><h3>${tr(p.title)} ↗</h3></div></button>`).join('')
}
$('#grid').onclick=$('#steps').onclick=e=>{
const id=e.target.closest('button')?.dataset.id
if(id==null)return
const p=projects[id]
$('#detail').innerHTML=`<em>${p.tags}</em><h3>${tr(p.title)}</h3><p>${tr(p.text)}</p>`+(p.diagram?pipeline('dialog'):'')+(p.sections||[]).map(([label,body])=>`<h3>${tr(label)}</h3><p>${tr(body)}</p>`).join('')+p.screens.map(s=>`<img src="media/screenshots/${s.file}" alt="${tr(s.alt)}">`).join('')
if(p.cloud){
 const image=document.createElement('img')
 image.src='media/projekte/cloud.svg'
 image.alt=t('Client über HTTPS zu Nextcloud, Datenbank, Redis und Speicher','Client over HTTPS to Nextcloud, database, Redis and storage')
 const link=document.createElement('a')
 link.href='media/screenshots/cloud-lab.html?lang='+root.lang
 link.textContent=t('Synthetische Laboransichten öffnen ↗','Open synthetic lab views ↗')
 link.target='_blank'
 link.rel='noopener noreferrer'
 $('#detail').append(image,link)
}
$('dialog').showModal()
$('dialog').scrollTop=0
}
$('#closeBtn').onclick=()=>$('dialog').close()
function render(){
root.lang=t('de','en')
$('nav').innerHTML=['intro','projects','career'].map((id,i)=>`<a href="#${id}">${t(['Über mich','Projekte','Werdegang'],['About','Projects','Career'])[i]}</a>`).join('')
$('#lang').innerHTML=t('DE / <span>EN</span>','EN / <span>DE</span>')
$('#lang').ariaLabel=t('Switch to English','Auf Deutsch wechseln')
$('#theme').ariaLabel=t('Farbschema wechseln','Toggle theme')
$('#theme').innerHTML='<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">'+(root.classList.contains('dark')?'<circle cx="12" cy="12" r="5"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>':'<path d="M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z"/>')+'</svg>'
$('#bio').textContent=tr(intro)
$('#actions').innerHTML=`<a href="#projects">${t('Projekte ansehen','View projects')} <strong>↓</strong></a><a href="https://github.com/denizonat-it" rel="noreferrer">GitHub <strong>↗</strong></a>`+(cv?`<a href="media/lebenslauf/${cv}">${t('Lebenslauf','CV')} ↓</a>`:'')
$('#art').innerHTML=photo?`<img src="media/profil/${photo}" alt="Deniz Onat">`:art
$('#projects b').textContent=t('Auswahl','Selected work')
$('#projects h2').textContent=t('Projektgalerie','Project gallery')
$('#career b').textContent=t('Berufliche Stationen','Career timeline')
$('#career h2').textContent=t('Werdegang','Career')
const entry=s=>`<article class="${s.date?'step':'study'}">${s.date?`<i></i><em>${tr(s.date)}</em>`:''}<h3>${tr(s.title)}</h3><p>${tr(s.text)}</p>${s.extra?`<p>${tr(s.extra)}</p>`:''}${s.links?`<div class="related"><em>${t('Passende Projekte','Related projects')}</em>${s.links.map(id=>`<button data-id="${id}" aria-haspopup="dialog">${tr(projects[id].title)} ↗</button>`).join('')}</div>`:''}</article>`
$('#steps').innerHTML=`<ul class="strengths">${strengths.map(x=>`<li>${tr(x)}</li>`).join('')}</ul>`+career.map(entry).join('')+`<h2>${t('Eigene Projekte und Weiterbildung','Independent projects and learning')}</h2>`+independent.map(entry).join('')
$('#closeBtn').ariaLabel=t('Schließen','Close')
gallery()
}
$('#theme').onclick=()=>{root.classList.toggle('dark');render();try{localStorage.mode=root.className}catch{}}
$('#lang').onclick=()=>{en=1-en;render();try{localStorage.language=root.lang}catch{}}
render()
