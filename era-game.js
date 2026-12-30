// Practice draws without replacement. Daily selection is pure and independent
// of practice state; no daily cap or persistent identity is enabled.
window.EraRules=(()=>{
 function shuffle(list,random){
  const bag=list.slice()
  for(let n=bag.length-1;n>0;n--){const i=Math.floor(random()*(n+1));[bag[n],bag[i]]=[bag[i],bag[n]]}
  return bag
 }
 function daily(day,bank){
  let x=17
  for(const char of day)x=(x*31+char.charCodeAt(0))%2147483647
  return shuffle(bank,()=>((x=x*16807%2147483647)/2147483647)).slice(0,3)
 }
 function score(q,year){
  if(!Number.isInteger(year)||year<1800||year>2025)throw new RangeError('Choose a whole year from 1800 to 2025.')
  const distance=Math.max(q.earliest-year,year-q.latest,0)
  return {distance,accepted:distance===0,points:Math.round(1000*Math.exp(-distance/13)),early:year<q.earliest}
 }
 // Future challenge storage can persist {day, ids, guesses} locally. Preserve
 // the original IDs so adding to the bank never reshuffles a started game.
 function challenge(day,bank,saved){
  const ids=saved?.day===day?saved.ids:daily(day,bank).map(r=>r.id)
  const rounds=ids.map(id=>bank.find(q=>q.id===id))
  if(ids.length!==3||new Set(ids).size!==3||rounds.some(q=>!q))throw new Error('Invalid daily lineup')
  const guesses=saved?.day===day?saved.guesses.slice(0,3):[]
  const results=guesses.map((year,i)=>score(rounds[i],year))
  const total=results.reduce((sum,r)=>sum+r.points,0)
  const complete=results.length===3
  const share=complete?'EraGuessr · '+day+' · '+total+'/3000\n'+results.map(r=>r.accepted?'●':r.distance<=5?'◐':'○').join(' '):null
  return {day,ids,guesses,total,complete,share,next:rounds[guesses.length]}
 }
 return {score,daily,shuffle,challenge}
})()

window.startEraGame=function({viewer,atlas,entries,sources,exit,inspector}){
 const {records,assets,sources:extra}=window.EraBank
 const {score,shuffle}=window.EraRules
 const game=document.createElement('div')
 game.id='era';game.hidden=true
 document.body.append(game)
 game.innerHTML=`
  <div class="eg-head"><button id="eg-exit" aria-label="Back to Culture Atlas">← <span>Culture Atlas</span></button><strong>EraGuessr</strong><button id="eg-help">How to play</button></div>
  <div id="eg-dev" hidden></div>
  <div class="eg-board">
   <section id="eg-stage" aria-label="Inspect the miniature"></section>
   <section class="eg-aside" aria-label="Round">
    <div id="eg-guess">
     <div class="eg-kicker" id="eg-round"></div>
     <h2 tabindex="-1" id="eg-heading">What year<br> is this?</h2>
     <p id="eg-location"></p>
     <form id="eg-form">
      <div class="eg-input"><label for="eg-year">Your guess</label><input id="eg-year" type="number" required min="1800" max="2025" step="1" inputmode="numeric"></div>
      <input id="eg-range" type="range" min="1800" max="2025" step="1" aria-label="Choose a year">
      <div class="eg-extents"><span>1800</span><span>2025</span></div>
      <button class="eg-primary" type="submit">Submit guess <span>→</span></button>
     </form>
    </div>
    <article id="eg-answer" hidden></article>
   </section>
  </div>
  <dialog id="eg-info" aria-label="How to play"><button id="eg-dismiss">Close ×</button><h2>How to play</h2>
   <p>Look around the room. Try dating the newest object, then check it against the clothes, furniture and things left in use.</p>
   <p>Drag to turn, scroll to zoom or hold Shift and drag to pan. On a phone, pinch or move two fingers together. With the scene focused, use arrows to orbit, Shift + arrows to pan, +/− to zoom and Home to reset.</p>
   <p>Tap or click a word in the explanations to see its meaning.</p>
   <p>Choose a year between 1800 and 2025. These are imagined settings, not dated photographs. Every year in the accepted window earns all 1,000 points. Outside it, points fall with distance from the nearest edge.</p>
   <p>After answering, turn on the numbered clues and compare them with the evidence. Play as many rounds as you like, without a timer.</p>
  </dialog>`
 const el=id=>game.querySelector('#eg-'+id)
 const make=(tag,parent,txt,cls)=>{
  const node=document.createElement(tag)
  if(txt!==undefined)node.textContent=txt
  if(cls)node.className=cls
  parent.append(node);return node
 }
 let q,round=0,bag=[],answered=false,dev=false,pool=records,practice=null
 const input=el('year'),range=el('range'),answer=el('answer'),guess=el('guess')
 const sync=y=>{
  range.value=y
  range.style.setProperty('--pct',((Number(range.value)-1800)/225*100)+'%')
 }
 input.oninput=()=>{if(input.validity.valid)sync(input.value)}
 range.oninput=()=>{input.value=range.value;sync(range.value)}
 el('exit').onclick=()=>exit()
 el('help').onclick=()=>el('info').showModal()
 el('dismiss').onclick=()=>el('info').close()
 function draw(question,inspect=false){
  q=question;answered=false
  answer.hidden=true;answer.replaceChildren();guess.hidden=false
  el('round').textContent='Practice  /  Round '+round
  el('location').textContent=q.location
  input.value=1912;sync(input.value)
  viewer.display({year:q.targetYear,puzzle:q,title:'Mystery environment',pins:[]},1,inspect||matchMedia('(prefers-reduced-motion: reduce)').matches?0:470)
  document.title='EraGuessr · Culture Atlas'
  if(inspect)reveal(null)
  else el('heading').focus({preventScroll:true})
  window.scrollTo(0,0)
  game.querySelector('.eg-aside').scrollTop=0
 }
 function next(){
  if(!bag.length){
   bag=shuffle(records,Math.random)
   if(q&&bag.at(-1)===q)bag.unshift(bag.pop())
  }
  round++
  draw(bag.pop())
 }
 function review(container){
  const toggle=make('button',container,'Show clues in 3D','eg-link')
  toggle.setAttribute('aria-pressed','false')
  const list=make('ol',container,undefined,'eg-clues')
  const names=q.clues.map(k=>assets[k].name)
  for(const key of q.clues){
   const m=assets[key],li=make('li',list)
   li.tabIndex=-1;make('strong',li,m.name+'. ');li.append(m.explanation)
  }
  toggle.onclick=()=>{
   const show=toggle.getAttribute('aria-pressed')==='false'
   toggle.setAttribute('aria-pressed',String(show));toggle.textContent=show?'Hide numbered clues':'Show clues in 3D'
   viewer.clues(show?names:[],i=>{
    const li=list.children[i];li.focus({preventScroll:true});li.scrollIntoView({block:'nearest'})
   })
   if(show&&innerWidth<=800)el('stage').scrollIntoView({block:'start'})
  }
 }
 function reveal(y){
  if(answered)return
  answered=true;guess.hidden=true;answer.hidden=false;answer.replaceChildren()
  const result=y===null?null:score(q,y)
  let headline='Scene inspection'
  if(result){
   const {distance:d,accepted,points,early}=result
   const side=early?'early':'late'
   headline=accepted?y===q.targetYear?'Exactly right!':'Within range!':d<4?'Very close!':d<=10?'A little too '+side:'Too '+side
   make('div',answer,(accepted?'Correct':'Incorrect')+'  /  '+points.toLocaleString('en-US')+' of 1,000 points','eg-kicker')
  }
  const heading=make('h2',answer,headline);heading.tabIndex=-1
  const line=make('div',answer,undefined,'eg-results')
  for(const [label,n] of [['Your guess',y],['Target',q.targetYear],['Accepted',q.earliest===q.latest?q.earliest:q.earliest+'–'+q.latest]]){
   if(n===null)continue
   const cell=make('div',line);make('small',cell,label);make('strong',cell,n)
  }
  if(result&&!result.accepted)make('p',answer,result.distance+' year'+(result.distance===1?'':'s')+' too '+(result.early?'early':'late')+' for the accepted window.')
  const advance=()=>{if(dev){const i=pool.indexOf(q);selectScene(pool[(i+1)%pool.length])}else next()}
  const btn=make('button',answer,'Next '+(dev?'scene':'round')+'  →','eg-primary');btn.onclick=advance
  make('div',answer,q.location+'  /  '+q.kind+'  /  '+q.difficulty,'eg-kicker eg-caption')
  make('h3',answer,q.title)
  make('p',answer,q.description)
  review(answer)
  make('h4',answer,'Why this window?')
  make('p',answer,q.rationale)
  make('p',answer,'An illustrated composite. The range is an editorial estimate of when these clues fit together, not a cutoff for using an older object.','eg-caption')
  make('h4',answer,'Sources')
  const seen=new Set()
  for(const key of q.refs){
   const refs=extra[key]?[extra[key]]:entries.get('T'+key).sources.map(id=>sources.get(id))
   for(const ref of refs){
    if(seen.has(ref.url))continue
    seen.add(ref.url)
    const link=make('a',answer,ref.name+' ↗')
    link.href=ref.url;link.target='_blank';link.rel='noopener noreferrer'
   }
  }
  make('button',answer,'Explore this era in Culture Atlas →','eg-link').onclick=()=>exit(q.targetYear)
  make('button',answer,'Next '+(dev?'scene':'round')+'  →','eg-primary').onclick=advance
  game.querySelector('.eg-aside').scrollTop=0
  viewer.size()
  heading.focus({preventScroll:true})
  if(innerWidth<=800&&!dev)answer.scrollIntoView({block:'start'})
 }
 el('form').onsubmit=e=>{e.preventDefault();if(input.validity.valid&&!answered)reveal(Number(input.value))}
 function selectScene(record){
  if(!record)return
  el('scene').value=record.id;draw(record,true)
  requestAnimationFrame(()=>game.oninspection())
 }
 function initInspector(){
  const bar=el('dev');bar.hidden=false;bar.replaceChildren()
  const fields=[]
  const issues=[]
  const ids=new Set(),plans=new Set()
  for(const r of records){
   const plan=r.layout.join(' ')
   const check=(valid,why)=>{if(!valid)issues.push(r.id+': '+why)}
   check(!ids.has(r.id)&&!plans.has(plan),'duplicate ID or layout')
   ids.add(r.id);plans.add(plan)
   check(r.earliest>=1800&&r.earliest<=r.targetYear&&r.targetYear<=r.latest&&r.latest<=2025,'year ordering')
   check(r.clues.length===3&&new Set(r.clues).size===3&&r.clues.every((k,i)=>assets[k]&&k===r.layout[i].slice(2)&&assets[k].sourceIds.every(id=>r.refs.includes(id))),'clue or citation mismatch')
   check(new Set(r.layout.map(t=>t[0])).size===r.layout.length,'duplicate placement')
   check(r.layout.every(t=>!assets[t.slice(2)]||assets[t.slice(2)].from<=r.earliest),'premature prop')
   check(r.refs.length&&r.refs.every(k=>extra[k]?.url||entries.get('T'+k)?.sources.some(id=>sources.get(id)?.url)),'missing source')
  }
  if(issues.length)make('p',bar,issues.join(' · '))
  const period=q=>Math.floor(q.targetYear/10)*10+'s'
  for(const [name,get] of [['Decade',period],['Setting',q=>q.kind],['Difficulty',q=>q.difficulty]]){
   const field=make('select',bar);field.setAttribute('aria-label',name)
   field.add(new Option('All · '+name,''))
   for(const v of [...new Set(records.map(get))].sort())field.add(new Option(v,v))
   fields.push([field,get]);field.onchange=filter
  }
  const picker=make('select',bar);picker.id='eg-scene';picker.setAttribute('aria-label','Scene')
  const count=make('small',bar)
  const diag=make('small',bar);diag.id='eg-metrics'
  game.oninspection=()=>{const v=viewer.diagnostics();diag.textContent=v.cache+' cached · '+v.draws+' draws · '+v.textures+' textures'}
  function filter(){
   pool=records.filter(r=>fields.every(([f,get])=>!f.value||f.value===get(r)))
   picker.replaceChildren();count.textContent=pool.length+' / '+records.length+(issues.length?' · Check metadata':' · Metadata OK')
   for(const r of pool)picker.add(new Option(r.id+' · '+r.targetYear+' · '+r.title,r.id))
   picker.disabled=!pool.length
   game.querySelector('.eg-board').hidden=!pool.length
   if(pool.length)selectScene(pool[0])
  }
  picker.onchange=()=>selectScene(pool.find(r=>r.id===picker.value))
  filter()
 }
 return {
  open(inspect){
   dev=inspect&&inspector;game.hidden=false;el('stage').append(viewer.root)
   el('dev').hidden=!dev;game.querySelector('.eg-board').hidden=false
   if(dev)initInspector()
   else if(practice){draw(practice.q);input.value=practice.y;sync(practice.y);if(practice.done)reveal(Number(practice.y))}
   else next()
  },
  hide(){
   if(!dev)practice={q,y:input.validity.valid?input.value:range.value,done:answered}
   if(dev)el('dev').replaceChildren()
   game.hidden=true;viewer.clues([]);window.scrollTo(0,0)
  }
 }
}