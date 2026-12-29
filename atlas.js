function startAtlas(atlas) {
const $=id=>document.getElementById(id)
const icon=name=>'<i aria-hidden="true" class="icon '+name+'"></i>'
const entries=new Map(atlas.entries.map(item=>[item.id,item]))
const sources=new Map(atlas.sources.map(source=>[source.id,source]))
const timeline=atlas.timeline
const worlds=[...timeline.pilot.decades,...timeline.earlyTwentiethCentury.decades,...timeline.lateTwentiethCentury.decades,...timeline.modern.worlds]
const eraName=y=>y<2000?y+'s':y===2025?'2025–now':y+'–'+String(y+4).slice(-2)
const rooms=[
 {year:1920,place:'Tokyo, Japan',title:'A seat for coffee',intro:'Step inside a Tokyo kissaten and open the shop ledger.',cta:'Open the ledger',asset:'cafe',alt:'A Tokyo coffee house with a barista pouring coffee, two patrons and an open ledger on a wooden counter.',
 pins:[['Shop ledger',74,58,'T315'],['The bob haircut',36,38,'T30'],['Coffee culture',91,30,'coffee']]},
 {year:1980,place:'Iowa, USA',title:'The gift box',intro:'How did a basketball shoe end up under an Iowa Christmas tree in 1985?',cta:'Unwrap the story',asset:'gift',alt:'An Iowa living room at Christmas with basketball shoes in an open box, a TV, VCR and boombox.',
 pins:[['Basketball shoes',60,77,'T397'],['Record a show',64,42,'T387'],['Music television',63,30,'T388'],['Sneakers in hip-hop',82,44,'T399']]},
 {year:2000,place:'United States',title:'Who’s online?',intro:'It’s after school. Would you call a friend or send an instant message?',cta:'Make your choice',asset:'desk',alt:'An early 2000s family computer desk with a landline, buddy list, music player and flared jeans.',
 pins:[['Buddy list',49,37,'T429'],['Landline',25,44,'phone'],['Pocket music',28,60,'T52'],['Follow the jeans',91,52,'jeans'],['Digital music',13,49,'T432']]}
]
let index=0
const dialog=$('drawer'),panel=$('panel')
const stack=[]
const sceneYears=rooms.map(r=>r.year)
let display3D
try {
  display3D=createViewer($('stage'),createButton,icon,openItem)
} catch (error) {
  console.info('Using the illustrated mode because WebGL is unavailable.',error)
}
function renderRoom(n){
 index=(n+rooms.length)%rooms.length
 const r=rooms[index]
 document.body.dataset.era=r.year
 $('place').textContent=r.place
 $('date').innerHTML=r.year<2000?r.year+'<small>s</small>':eraName(r.year)
 $('title').textContent=r.title
 $('intro').textContent=r.intro
 $('action').innerHTML=r.cta+icon('arrow-up-right')
 $('copy').getAnimations().forEach(a=>a.cancel())
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)$('copy').animate([{opacity:0},{opacity:1}],{duration:290})
 if(display3D) display3D(r)
 else showStill(r)
 $('ruler').querySelectorAll('button').forEach((btn,i)=>{if(i===index)btn.setAttribute('aria-current','date');else btn.removeAttribute('aria-current')})
 document.title=eraName(r.year)+' · '+r.title+' | Culture Atlas'
}
function showStill(r){
 const art=$(r.asset).content.cloneNode(true)
 $('stage').replaceChildren(art)
 const frame=$('stage').firstElementChild
 frame.querySelector('img').alt=r.alt
 frame.insertAdjacentHTML('beforeend','<span class="leader"></span>')
 r.pins.forEach(([name,x,y,id],i)=>{
  const pin=document.createElement('button')
  pin.className='pin'+(i?'':' primary')+(x>75?' right':'')
  pin.style.left=x+'%';pin.style.top=y+'%'
  pin.setAttribute('aria-label',name)
  pin.innerHTML='<span class="dot">'+icon('plus-lg')+'</span>'+(i?'<span class="hint">'+name+'</span>':'')
  pin.onclick=()=>openItem(id)
  frame.append(pin)
 })
 const label=document.createElement('button')
 label.className='callout'
 label.textContent=r.pins[0][0]
 label.onclick=()=>openItem(r.pins[0][3])
 if(index===1){label.style.top='87%';label.style.right='0'}
 if(index===2){label.style.top='13%';label.style.right='19%'}
 frame.append(label)
 positionLine()
}
function positionLine(){
 if(display3D)return
 const frame=$('stage').firstElementChild
 if(!frame)return
 const from=frame.querySelector('.primary'),to=frame.querySelector('.callout'),line=frame.querySelector('.leader')
 const x=from.offsetLeft,y=from.offsetTop,dx=to.offsetLeft+to.offsetWidth*.55-x,dy=to.offsetTop+to.offsetHeight*.5-y
 Object.assign(line.style,{left:x+'px',top:y+'px',width:Math.hypot(dx,dy)+'px',transform:'rotate('+Math.atan2(dy,dx)+'rad)'})
}
new ResizeObserver(positionLine).observe($('stage'))
window.addEventListener('resize',positionLine)
function travel(i){
 if(dialog.open)dialog.close()
 renderRoom(i)
 window.scrollTo(0,0)
}
function createButton(host,markup,action,cls='row'){
 const b=document.createElement('button')
 b.className=cls;b.innerHTML=markup;b.onclick=action;host.append(b);return b
}
rooms.forEach((room,i)=>createButton($('ruler'),eraName(room.year),()=>travel(i),'tick'))
for(let k=1;k<24;k++){
 if(k%8===4)continue
 const tick=document.createElement('span')
 tick.className='minor';tick.style.left=k/24*100+'%';$('ruler').append(tick)
}
$('prev').onclick=()=>travel(index-1)
$('next').onclick=()=>travel(index+1)
$('action').onclick=()=>openItem(rooms[index].pins[0][3])
$('home').onclick=()=>travel(0)
$('explore').onclick=()=>show(eraIndex)
$('about').onclick=()=>show(about)
$('search').onclick=()=>show(()=>search())
$('close').onclick=()=>dialog.close()
dialog.onclose=()=>{stack.length=0}
dialog.onclick=e=>{if(e.target===dialog&&e.clientX<dialog.getBoundingClientRect().left)dialog.close()}
$('back').onclick=()=>{
 if(!stack.length){dialog.close();return}
 const last=stack.pop()
 panel.replaceChildren(...last.nodes)
 setBar(last.label)
 dialog.scrollTop=last.scroll
 last.focus?.focus({preventScroll:true})
}
function setBar(label){
 $('section').textContent=label
 $('back').style.visibility=stack.length?'visible':'hidden'
}
function show(build){
 if(dialog.open)stack.push({nodes:[...panel.childNodes],scroll:dialog.scrollTop,label:$('section').textContent,focus:document.activeElement})
 panel.replaceChildren()
 if(!dialog.open)dialog.showModal()
 const label=build()
 setBar(label)
 dialog.scrollTop=0
 if(!$('query')||!panel.contains($('query')))$('close').focus({preventScroll:true})
}
const escapeText=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
function linkRow(title,subtitle,fn,host=panel){
 createButton(host,'<span>'+escapeText(title)+(subtitle?'<small>'+escapeText(subtitle)+'</small>':'')+'</span>'+icon('chevron-right'),fn)
}
function eraIndex(){
 panel.innerHTML='<h2>Explore eras</h2><h3>Illustrated rooms</h3>'
 rooms.forEach((r,i)=>linkRow(eraName(r.year)+' · '+r.title,r.place,()=>travel(i)))
 panel.insertAdjacentHTML('beforeend','<h3>Follow a trend</h3>')
 linkRow('From bootcut to baggy','Six stops through the history of jeans',()=>openItem('jeans'))
 linkRow('All story paths',atlas.paths.length+' ways to connect objects across time',()=>show(paths))
 panel.insertAdjacentHTML('beforeend','<h3>Browse the archive</h3>')
 linkRow('All periods',atlas.entries.length+' stories · '+atlas.topicGuide.length+' topics',()=>show(()=>search()))
 linkRow('Earlier and cross-period stories','Ancient objects, early modern life and broad dates',()=>show(()=>search('other')))
 for(const w of worlds)linkRow(eraName(w.start),w.entries.length+' stories',()=>show(()=>search(String(w.start))))
 return 'Culture Atlas'
}
function paths(){
 panel.innerHTML='<h2>Story paths</h2>'
 for(const p of atlas.paths)linkRow(p.name,p.entries.length+' stops',()=>show(()=>journey(p)))
 return 'Explore eras'
}
function journey(p){
 panel.innerHTML='<h2>'+escapeText(p.name)+'</h2>'
 p.entries.forEach(id=>{const c=entries.get(id);linkRow(c.title,c.period+' · '+c.place,()=>openItem(id))})
 return 'Story paths'
}
const homes=new Map(worlds.flatMap(w=>w.entries.map(id=>[id,String(w.start)])))
function search(initial='',topic='',query=''){
 panel.innerHTML='<h2>Search the atlas</h2><input id="query" type="search" placeholder="Try jeans, jazz or Tokyo" aria-label="Search all stories"><div class="controls"><select id="period" aria-label="Period"><option value="">All periods</option><option value="other">Earlier &amp; shared</option></select><select id="topic" aria-label="Topic"><option value="">All topics</option></select></div><p id="count" class="meta" role="status"></p><div id="results"></div>'
 const period=$('period'),subject=$('topic'),input=$('query'),results=$('results'),count=$('count')
 worlds.forEach(w=>period.add(new Option(eraName(w.start),w.start)))
 atlas.topicGuide.forEach(t=>subject.add(new Option(t.topic,t.topic)))
 period.value=initial;subject.value=topic;input.value=query
 function list(){
  const words=input.value.trim().toLowerCase().split(/\s+/)
  const matches=atlas.entries.filter(c=>{
   const home=homes.get(c.id)||'other'
   if(period.value&&home!==period.value||subject.value&&!c.topics.includes(subject.value))return false
   const data=[c.title,c.place,c.claim,c.period,...c.topics,home==='other'?'':eraName(Number(home))].join(' ').toLowerCase()
   return words.every(s=>data.includes(s))
  })
  count.textContent=matches.length===0?'No stories found. Try another period or search term.':matches.length+' '+(matches.length===1?'story':'stories')
  results.replaceChildren()
  let cursor=0
  function more(){
   for(const c of matches.slice(cursor,cursor+30))linkRow(c.title,c.period+' · '+c.place,()=>openItem(c.id),results)
   cursor+=30
   if(cursor<matches.length){const b=createButton(results,'Show more stories',()=>{b.remove();more()},'choice')}
  }
  more()
 }
 input.oninput=period.onchange=subject.onchange=list
 list()
 if(!initial&&!topic&&!query)input.focus()
 return 'Archive'
}
function references(c){
 const area=document.createElement('section')
 area.innerHTML='<h3>'+(c.sources.length>1?'Sources':'Source')+'</h3>'
 for(const id of c.sources){
  const s=sources.get(id),a=document.createElement('a')
  a.textContent=s.name+' ';a.href=s.url;a.rel='noopener noreferrer';a.target='_blank';a.insertAdjacentHTML('beforeend',icon('arrow-up-right'));area.append(a)
 }
 panel.append(area)
}
function openItem(id){
 if(id==='jeans'){show(jeans);return}
 if(id==='coffee'){show(()=>search('','Food & drinks','coffee'));return}
 show(()=>story(id))
}
function story(id){
 const c=entries.get(id==='phone'?'T429':id)
 panel.innerHTML='<p class="meta">'+escapeText(c.place)+' · '+escapeText(c.period)+'</p><h2>'+escapeText(c.title)+'</h2>'
 const copy=t=>panel.insertAdjacentHTML('beforeend','<p>'+escapeText(t)+'</p>')
 if(id==='T315'){
  copy('Kissaten are Japanese coffee shops. Turn the page of this imagined ledger to see how many Tokyo establishments the city put in that category.')
  choice(['After the 1923 quake','1928'],['<strong class="number">55</strong> shops in the city count just after the Great Kantō earthquake.','<strong class="number">671</strong> shops in the 1928 count.'],0)
  copy('The first count came just after a disaster, and cafés and restaurants sometimes overlapped in the records. The figures count establishments, not cups of coffee.')
 }else if(c.id==='T429'){
  copy('In 2000, Pew asked online US teens how they most often kept in touch with friends they weren’t with. Which would you pick?')
  choice(['Call','Instant message'],['<strong class="number">71%</strong> named the telephone.','<strong class="number">19%</strong> named instant messaging.'],id==='phone'?0:1)
  copy('Using something and choosing it first were different: 74% of these teens used instant messaging.')
 }else{
  copy(c.claim)
  if(id==='T397')copy('The shoes are preserved at The Henry Ford. The room and wrapping are imagined; the museum records a family purchase, not a pair worn on the court by Jordan.')
  else if(!/^(Do not|Keep |Avoid |Show |Use |Separate |Compare |Treat |Check |Never |Not a |Don’t )/.test(c.limit))panel.insertAdjacentHTML('beforeend','<p class="meta">'+escapeText(c.limit)+'</p>')
 }
 references(c)
 panel.insertAdjacentHTML('beforeend','<h3>Keep exploring</h3>')
 const year=homes.get(c.id)
 if(year&&sceneYears.includes(Number(year)))linkRow('Explore the '+eraName(Number(year)),rooms[sceneYears.indexOf(Number(year))].title,()=>travel(sceneYears.indexOf(Number(year))))
 if(id==='T315')linkRow('Coffee stories around the world','Food & drinks',()=>openItem('coffee'))
 if(id==='T397')linkRow('From the court to hip-hop','New York · 1986',()=>openItem('T399'))
 if(c.id==='T429')linkRow('Who was instant messaging?','2004 · United States',()=>openItem('T55'))
 if(c.topics.includes('Clothing'))linkRow('From bootcut to baggy','Explore six periods',()=>openItem('jeans'))
 for(const t of c.topics)linkRow(t,'Across all periods',()=>show(()=>search('',t)))
 return c.topics[0]
}
function choice(labels,answers,initial){
 const group=document.createElement('div'),out=document.createElement('p')
 group.className='pair';out.className='answer';out.setAttribute('aria-live','polite')
 function choose(i){
  Array.from(group.children).forEach((b,k)=>b.setAttribute('aria-pressed',k===i))
  out.innerHTML=answers[i]
 }
 labels.forEach((label,i)=>createButton(group,label,()=>choose(i),'choice'))
 panel.append(group,out);choose(initial)
}
function jeans(){
 panel.innerHTML='<h2>From bootcut to baggy</h2><p>Follow the hem and the waistband. Which changed first?</p>'
 const ids=['T431','T435','T478','T451','T68','T74']
 const group=document.createElement('div'),detail=document.createElement('div')
 group.className='pair';detail.setAttribute('aria-live','polite')
 function pick(i){
  Array.from(group.children).forEach((b,k)=>b.setAttribute('aria-pressed',i===k))
  const c=entries.get(ids[i])
  detail.innerHTML='<h3>'+escapeText(c.title)+'</h3><p>'+escapeText(c.claim)+'</p>'
  linkRow('Read the evidence',c.place,()=>openItem(c.id),detail)
  if(i===4)linkRow('What sold at Levi’s?','US and Canada vs China',()=>openItem('T72'),detail)
 }
 ids.forEach((id,i)=>createButton(group,eraName(2000+i*5),()=>pick(i),'choice'))
 panel.append(group,detail);pick(0)
 return 'Clothing'
}
function about(){
 panel.innerHTML='<h2>Culture Atlas</h2><p>Explore everyday life through the objects people wore, played with and kept close.</p><p>These three miniature rooms are imagined settings built around documented stories. Select the marked objects to see what the sources actually tell us.</p><p>Drag to rotate a 3D room. Hold Shift while dragging to move it sideways or up and down. Scroll or pinch to zoom. Double-click to reset. With the room focused, use arrow keys to rotate, + and − to zoom, or Home to reset.</p><p>The archive takes a global view with a US emphasis. A single object can document a design without telling us how many people owned it.</p><p class="meta">Research through 25 December 2026. The latest period is still unfolding. Source links open online.</p>'
 linkRow('Browse the research','All periods and topics',()=>show(()=>search()))
 return 'About'
}
document.addEventListener('keydown',e=>{
 if(dialog.open||e.ctrlKey||e.altKey||e.metaKey)return
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();travel(index+(e.key==='ArrowRight'?1:-1))}
 if(e.key==='/'){e.preventDefault();show(()=>search())}
})
renderRoom(0)
}
