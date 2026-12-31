function startAtlas(atlas) {
const $=id=>document.getElementById(id)
const icon=name=>'<i aria-hidden="true" class="icon '+name+'"></i>'
const entries=new Map(atlas.entries.map(item=>[item.id,item]))
const sources=new Map(atlas.sources.map(source=>[source.id,source]))
const timeline=atlas.timeline
const worlds=[...timeline.pilot.decades,...timeline.earlyTwentiethCentury.decades,...timeline.lateTwentiethCentury.decades,...timeline.modern.worlds]
const eraName=y=>y<2000?y+'s':y===2025?'2025–now':y+'–'+String(y+4).slice(-2)
// Each stop is an original composite. Pins refer to individual archive records,
// not to claims that all of the objects shared a particular address.
const exhibitions = [
  [1800,'Washington, DC','The dessert table','A guest thought the macaroni was onions. What did the kitchen hide inside a warm pastry?','Lift the lid','873c38 f7e9d4 a1b3a1 802d37',[['Ice cream in pastry',216],['Macaroni pie',215],['A Kashmir shawl',212]]],
  [1810,'London, England','No pedals needed','A riding school on the Strand taught people to balance on two wheels. How did they start?','Try the hobbyhorse','355b46 ebeddb a4b4a1 345f51',[['The riding school',220],['The running machine',219]]],
  [1820,'European fashion','Loops and curls','Look in the dressing glass. How high could you pin your hair for an evening out?','See the hairstyle','803957 f7e5df daa9a8 7e4059',[['The Apollo knot',223],['A widening silhouette',222]]],
  [1830,'Lowell, USA','Room and board','Payday at the mill. Before you see a cent, the company takes its share for meals and a bed.','Check the ledger','954728 f4ead5 c9c6ac 8b4535',[['The weekly bill',229],['Mill housing',224],['A Boston newspaper',81]]],
  [1840,'Hartford, USA','Hold still','Step behind a portrait camera on Main Street. Who set up shop here after leaving teaching?','Meet the photographer','66513a f1e7d7 b49d84 494542',[['The studio',233],['A silvered image',230],['Dressing for a portrait',231]]],
  [1850,'Britain','Under the skirt','What gave a skirt its shape without all those heavy layers? Look inside the dressmaker’s shop.','Inspect the hoops','663e76 f1e5f2 cab3c8 813e88',[['A cage for a skirt',242],['A purple invention',241],['Ready-made shirts in the US',240]]],
  [1860,'On tour','Games on the road','Thirteen cricketers sail from Australia to England. By October, they’ll have played 47 matches.','Follow the tour','21604c e8efda 99af99 285845',[['Cricket in England',251],['Baseball by rail',252],['Football rules',249]]],
  [1870,'United States','The print stall','A detective returns next week. Beside his story, a catalog offers a new way to shop.','Pick up a serial','a43724 f6e5ce e7b370 973d28',[['Detective fiction',253],['Mail order',256],['A paper-lace card',259]]],
  [1880,'New Jersey, USA','A voice in wax','A cylinder could hold a voice. Could the mechanism fit inside a doll?','Explore the cylinder','784729 f2e1cb b69b72 355961',[['Wax cylinders',265],['A talking doll',267],['A box camera',264]]],
  [1890,'Massachusetts, USA','Fetch the ball','The first basketball players had a problem after every basket. How would they get the ball back?','Look up at the rail','9f4029 f3e7cf bb9466 385372',[['The peach basket',269],['Printed rules',270],['The Smith College game',272]]],
  [1900,'United States','The toy window','Two workshops, an ocean apart. How did each come to make a little stuffed bear?','Meet the bears','a32c33 f9edd2 9ebcaa b9423e',[['Toy bears',286],['Six photographs',285],['A game about land',289]]],
  [1910,'Brixton, London','One ticket, many films','The lights dim. A surviving cinema program tells us what a single ticket bought in Brixton.','Read the program','8a273c f5e1ce 743143 b42e37',[['A mixed bill',300],['American serials',299],['A silent feature in India',28]]],
  [1930,'Connecticut, USA','Across the counter','Take a stool at the diner. The cook, grill and coffee urn are all in plain sight.','Look behind the grill','12685e e1f0e4 91bdb3 bd4133',[['A diner counter',346],['Who owned a radio?',319],['Radio drama',329]]],
  [1940,'United States','Two ways to pay','Peas, soup and prunes. In a wartime grocery store, cash alone wouldn’t cover this list.','Count the points','6f5320 f3ebcc d1c49c 597346',[['The ration book',334],['Victory gardens',35],['Rationing in Australia',333]]],
  [1950,'Sydney, Australia','TV on the pavement','For Sydney’s first broadcast, some of the best seats were outside the shop window.','Join the crowd','ac333e fbe5da 7bc6c4 ce3847',[['Opening night',355],['American TV ownership',347],['Color comes in stages',37]]],
  [1960,'United States','On the air','It’s February 9, 1964. Pull up a chair. Four musicians are about to play for millions of Americans.','Tune in','aa391b fce9c6 e3ae57 c44529',[['A British band on TV',366],['The Detroit sound',363],['Reruns',373]]],
  [1970,'Japan & the US','One more turn','The last player has left. A number on the arcade screen dares you to beat it.','Chase the score','703989 eee2f5 41365c f4a531',[['High scores',383],['Early arcade controls',376],['From arcade to home',42],['Noodles in a cup',375]]],
  [1990,'United States','The thrift rack','Worn denim and heavy boots meet a plaid shirt. Follow a look with roots in Seattle.','Check the flannel','85304b efe6da 7d9ba2 7d2e3a',[['Grunge',404],['Low-slung jeans',49],['Sneaker materials',51]]],
  [2005,'Home gaming','Clear the floor','There’s a reason the coffee table has been pushed aside. What if the controller followed your swing?','Pick up the remote','006889 e5f3f6 adcfdc 2186a1',[['Motion controls',437],['A pet with a password',499],['Perforated clogs',498]]],
  [2010,'New York City','Before the doors open','A line forms outside a bakery. What happens when a croissant meets a doughnut?','Peek in the case','a43f57 f9e7df ecb5aa 297668',[['The pastry line',448],['Teen smartphones',444],['Playing on a phone',59]]],
  [2015,'City life','A table for two','One phone points at lunch. Another leads its owner down the block in search of a game.','Take a closer look','156355 e4f0e8 82baa9 e36b52',[['Photo before food',456],['A game on the map',454],['Phone access',461]]],
  [2020,'Online kitchens','Inside the bar','Snap a chocolate bar in two. How did a pistachio filling from Dubai travel through a screen?','Break it open','735135 f5e9d3 b5caa5 885840',[['Dubai chocolate',468],['Baking at home',466],['Short videos',464],['A test in India',465]]],
  [2025,'Global gaming','Pass the controller','The box is open. One new console, two seats on the sofa. Who gets the first turn?','Check the launch','343ba4 eaeaff 9d9cdc 464aca',[['Console sales',471],['Toy racing teams',470],['Streaming in the US',73],['Adjustable baggy jeans',74]]]
].map(([year,place,title,intro,cta,colors,stories])=>{
  const [accent,page,wall,paint]=colors.split(' ').map(c=>'#'+c)
  return {year,place,title,intro,cta,accent,page,wall,paint,
    pins:stories.map(([label,id])=>[label,null,null,'T'+id])}
})

const rooms=[...exhibitions,
 {year:1920,place:'Tokyo, Japan',title:'A seat for coffee',intro:'There’s a seat at the counter. Open the ledger to see how Tokyo’s coffee shops changed after the quake.',cta:'Open the ledger',asset:'cafe',alt:'A Tokyo coffee house with a barista pouring coffee, two patrons and an open ledger on a wooden counter.',
 pins:[['Shop ledger',74,58,'T315'],['The bob haircut',36,38,'T30'],['Coffee culture',91,30,'coffee']]},
 {year:1980,place:'Iowa, USA',title:'The gift box',intro:'How did a basketball shoe end up under an Iowa Christmas tree in 1985?',cta:'Unwrap the story',asset:'gift',alt:'An Iowa living room at Christmas with basketball shoes in an open box, a TV, VCR and boombox.',
 pins:[['Basketball shoes',60,77,'T397'],['Record a show',64,42,'T387'],['Music television',63,30,'T388'],['Sneakers in hip-hop',82,44,'T399']]},
 {year:2000,place:'United States',title:'Who’s online?',intro:'It’s after school. Would you call a friend or send an instant message?',cta:'Make your choice',asset:'desk',alt:'An early 2000s family computer desk with a landline, buddy list, music player and flared jeans.',
 pins:[['Buddy list',49,37,'T429'],['Landline',25,44,'phone'],['Pocket music',28,60,'T52'],['Follow the jeans',91,52,'jeans'],['Digital music',13,49,'T432']]}
].sort((a,b)=>a.year-b.year)
const homeRoom=rooms.findIndex(r=>r.year===1920)
function initialRoom(){
 const year=Number(location.hash.slice(1))
 const pos=rooms.findIndex(r=>r.year===year)
 return pos<0?homeRoom:pos
}
let index=initialRoom()
const dialog=$('drawer'),panel=$('panel')
const stack=[]
const sceneYears=rooms.map(r=>r.year)
let viewer
try {
  viewer=createViewer($('stage'),createButton,icon,openItem)
} catch (error) {
  console.info('Using the illustrated mode because WebGL is unavailable.',error)
}
function renderRoom(n,direction=1){
 index=(n+rooms.length)%rooms.length
 const r=rooms[index]
 document.body.dataset.era=r.year
 document.body.dataset.epoch=r.year>=2000?'digital':r.year>=1950?'postwar':r.year<1900?'early':'classic'
 document.body.style.setProperty('--red',r.accent||'')
 document.body.style.setProperty('--page',r.page||'')
 $('moreStories').innerHTML='Browse '+worlds.find(w=>w.start===r.year).entries.length+' stories'+icon('chevron-right')
 $('moreStories').onclick=()=>show(()=>search(String(r.year)))
 $('place').textContent=r.place
 $('date').innerHTML=r.year<2000?r.year+'<small>s</small>':eraName(r.year)
 $('title').textContent=r.title
 // Each sentence moves independently while the layout reserves its final height.
 const sentences=r.intro.split(/(?<=[.!?])\s+/)
 $('intro').replaceChildren(...sentences.map((text,i)=>{
  const line=document.createElement('span')
  line.textContent=(i?' ':'')+text
  return line
 }))
 $('action').innerHTML=r.cta+icon('arrow-up-right')
 const animate=motionEnabled()
 if(viewer)viewer.display(r,direction,animate?900:0)
 else showStill(r)
 if(animate)enterExhibit(direction)
 $('ruler').querySelectorAll('button').forEach((btn,i)=>{if(i===index)btn.setAttribute('aria-current','date');else btn.removeAttribute('aria-current')})
 centerTimeline()
 document.title=eraName(r.year)+' · '+r.title+' | Culture Atlas'
}
function showStill(r){
 if(!r.asset){
  const fallback=document.createElement('div')
  fallback.className='textExhibit'
  fallback.innerHTML='<h3>Objects in this room</h3>'
  r.pins.forEach(([name,,,id])=>linkRow(name,entries.get(id).title,()=>openItem(id),fallback))
  fallback.insertAdjacentHTML('beforeend','<p>3D viewing needs a browser with WebGL.</p>')
  $('stage').replaceChildren(fallback)
  return
 }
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
 if(r.asset==='gift'){label.style.top='87%';label.style.right='0'}
 if(r.asset==='desk'){label.style.top='13%';label.style.right='19%'}
 frame.append(label)
 positionLine()
}
function positionLine(){
 if(viewer)return
 const frame=$('stage').firstElementChild
 if(!frame||!frame.querySelector(".primary"))return
 const from=frame.querySelector('.primary'),to=frame.querySelector('.callout'),line=frame.querySelector('.leader')
 const x=from.offsetLeft,y=from.offsetTop,dx=to.offsetLeft+to.offsetWidth*.55-x,dy=to.offsetTop+to.offsetHeight*.5-y
 Object.assign(line.style,{left:x+'px',top:y+'px',width:Math.hypot(dx,dy)+'px',transform:'rotate('+Math.atan2(dy,dx)+'rad)'})
}
new ResizeObserver(positionLine).observe($('stage'))
window.addEventListener('resize',positionLine)
const timelineBar=document.querySelector('footer')
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)')
const motionEnabled=()=>!reducedMotion.matches&&typeof $('date').animate==='function'
let destination=index
let navigation='direct'
let direction=1
let changing=false
let motions=[]

function copyParts(){
 return [$('place'),$('date'),$('title'),...$('intro').children,$('action'),$('moreStories')]
}
function stopMotions(){
 for(const animation of motions)animation.cancel()
 motions=[]
}
reducedMotion.addEventListener('change',()=>{
 if(reducedMotion.matches){
  stopMotions()
  viewer?.settle()
 }
})

// The edge of the moving clip stays fixed at the line's baseline. The next
// line rises into view just after the previous one, without dimming the page.
const resting={translate:'0 0%',clipPath:'inset(-12% -28% -12% -28%)'}
function concealed(sign){
 return {translate:'0 '+(sign*108)+'%',clipPath:sign>0?
  'inset(0% -28% 100% -28%)':'inset(100% -28% 0% -28%)'}
}
function enterExhibit(sign){
 copyParts().forEach((part,i)=>{
  motions.push(part.animate([concealed(sign),resting],{
   duration:part.id==='date'?530:405,delay:i*82,fill:'backwards',
   easing:'cubic-bezier(.16,.78,.23,1)'
  }))
 })
 if(!viewer){
  motions.push($('stage').firstElementChild.animate([
   {translate:(sign*110)+'% 0'},{translate:'0% 0'}
  ],{duration:710,easing:'cubic-bezier(.16,.78,.23,1)'}))
 }
}
async function leaveExhibit(sign){
 // A new request may interrupt an entrance. Start each exit exactly where
 // its element is now rather than snapping unfinished lines to their ends.
 const parts=copyParts()
 const starts=parts.map(part=>{
  const css=getComputedStyle(part)
  return {translate:css.translate==='none'?resting.translate:css.translate,
          clipPath:css.clipPath==='none'?resting.clipPath:css.clipPath}
 })
 stopMotions()
 const duration=220
 parts.forEach((part,i)=>{
  motions.push(part.animate([starts[i],concealed(-sign)],{
   duration:duration-(parts.length-1)*10,delay:i*10,fill:'both',easing:'ease-in'
  }))
 })
 if(viewer)viewer.leave(sign,duration)
 else motions.push($('stage').firstElementChild.animate([
  {translate:'0% 0'},{translate:(-sign*110)+'% 0'}
 ],{duration,easing:'ease-in',fill:'both'}))
 await Promise.allSettled(motions.map(animation=>animation.finished))
 stopMotions()
}

async function travel(i,source='direct'){
 if(dialog.open)dialog.close()
 direction=i<destination?-1:1
 destination=(i+rooms.length)%rooms.length
 navigation=source
 if(changing)return
 if(destination===index){centerTimeline();return}
 changing=true
 try{
  // Coalesce scroll bursts during the exit, but never lock the timeline
  // while the new text and room are arriving.
  if(motionEnabled())await leaveExhibit(direction)
  const top=timelineBar.getBoundingClientRect().top
  renderRoom(destination,direction)
  if(navigation==='history')return
  const key='#'+rooms[index].year
  if(location.hash!==key)history.pushState(null,'',key)
  if(navigation==='wheel'||navigation==='swipe')window.scrollBy(0,timelineBar.getBoundingClientRect().top-top)
  else window.scrollTo(0,0)
 }finally{
  changing=false
 }
}
function createButton(host,markup,action,cls='row'){
 const b=document.createElement('button')
 b.className=cls;b.innerHTML=markup;b.onclick=action;host.append(b);return b
}
const ruler=$('ruler')
rooms.forEach((room,i)=>{
 const button=createButton(ruler,eraName(room.year),()=>travel(i),'tick')
 button.title=room.title
 button.setAttribute('aria-label',eraName(room.year)+' · '+room.title)
})
function centerTimeline(){
 const active=ruler.children[index]
 const distance=active.getBoundingClientRect().left-ruler.getBoundingClientRect().left
 ruler.scrollLeft+=distance+(active.getBoundingClientRect().width-ruler.clientWidth)/2
}
new ResizeObserver(centerTimeline).observe(ruler)

// On touch screens, a deliberate horizontal swipe changes eras. Let
// vertical swipes scroll the page and let taps activate the year buttons.
let touchStart, swipeAt=-Infinity
ruler.addEventListener('pointerdown',event=>{
 if(event.pointerType==='touch'&&event.isPrimary){
  touchStart={id:event.pointerId,x:event.clientX,y:event.clientY}
  swipeAt=-Infinity
 }
})
ruler.addEventListener('pointercancel',()=>{touchStart=null})
ruler.addEventListener('pointerup',event=>{
 if(touchStart?.id!==event.pointerId)return
 const dx=event.clientX-touchStart.x, dy=event.clientY-touchStart.y
 touchStart=null
 if(Math.abs(dx)<36||Math.abs(dx)<1.5*Math.abs(dy))return
 swipeAt=performance.now()
 const next=destination+(dx<0?1:-1)
 if(next>=0&&next<rooms.length)travel(next,'swipe')
})
ruler.addEventListener('click',event=>{
 if(event.detail&&performance.now()-swipeAt<450){
  event.preventDefault()
  event.stopPropagation()
 }
},true)
// Wheel only owns the bottom strip. Leave horizontal trackpad swipes,
// browser zoom and the 3D canvas's own zoom controls alone.
let wheelDirection=0,lastWheel=-Infinity,lastStep=-Infinity,wheelPixels=0
timelineBar.addEventListener('wheel',event=>{
 if(dialog.open||event.ctrlKey||event.metaKey||!event.deltaY||
    Math.abs(event.deltaX)>Math.abs(event.deltaY))return
 event.preventDefault()
 const now=performance.now(),direction=Math.sign(event.deltaY)
 const fresh=now-lastWheel>145||direction!==wheelDirection
 if(fresh){
  wheelPixels=0
  lastStep=-Infinity
 }
 lastWheel=now
 wheelDirection=direction
 // Line and page events already represent discrete steps. Pixel events
 // can be a mouse notch or a stream of small trackpad deltas.
 if(event.deltaMode===0){
  const distance=Math.abs(event.deltaY)
  if(distance>=80){
   if(now-lastStep<65)return
  }else{
   // A gentle beginning needs little travel. Require a deliberate continued
   // movement after the first step, ignoring momentum during the cooldown.
   if(now-lastStep<260)return
   wheelPixels+=distance
   if(wheelPixels<(lastStep===-Infinity?12:52))return
  }
 }
 wheelPixels=0
 lastStep=now
 const next=destination+direction
 if(next>=0&&next<rooms.length)travel(next,'wheel')
},{passive:false})
window.addEventListener('popstate',()=>{
 if(location.hash==='#play'){launchGame();return}
 if(gameActive)exitGame()
 travel(initialRoom(),'history')
})
$('prev').onclick=()=>travel(destination-1)
$('next').onclick=()=>travel(destination+1)
$('action').onclick=()=>openItem(rooms[index].pins[0][3])
$('home').onclick=()=>travel(homeRoom)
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
 panel.innerHTML='<h2>Explore eras</h2><div class="periods" id="periods"></div>'
 for(const [label,first,last] of [['1800–99',1800,1890],['1900–49',1900,1940],['1950–99',1950,1990],['2000–now',2000,2025]]){
  const group=document.createElement('details')
  group.open=rooms[index].year>=first&&rooms[index].year<=last
  group.innerHTML='<summary>'+label+'</summary>'
  rooms.forEach((r,i)=>{
   if(r.year>=first&&r.year<=last){
    linkRow(eraName(r.year)+' · '+r.title,r.place,()=>travel(i),group)
    if(i===index)group.lastElementChild.setAttribute('aria-current','date')
   }
  })
  $('periods').append(group)
 }
 panel.insertAdjacentHTML('beforeend','<h3>Follow a trend</h3>')
 linkRow('From bootcut to baggy','Six stops through the history of jeans',()=>openItem('jeans'))
 linkRow('All story paths',atlas.paths.length+' ways to connect objects across time',()=>show(paths))
 panel.insertAdjacentHTML('beforeend','<h3>Browse the archive</h3>')
 linkRow('All periods',atlas.entries.length+' stories · '+atlas.topicGuide.length+' topics',()=>show(()=>search()))
 linkRow('Earlier and cross-period stories','Ancient objects, early modern life and broad dates',()=>show(()=>search('other')))
 linkRow('Jump to a year','Find a room or filter the archive',()=>show(()=>search()))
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
 panel.innerHTML='<h2>Search the atlas</h2><input id="query" type="search" placeholder="Try 1995, jeans, jazz or Tokyo" aria-label="Search all stories"><div class="controls"><select id="period" aria-label="Period"><option value="">All periods</option><option value="other">Earlier &amp; shared</option></select><select id="topic" aria-label="Topic"><option value="">All topics</option></select></div><p id="count" class="meta" role="status"></p><div id="results"></div>'
 const period=$('period'),subject=$('topic'),input=$('query'),results=$('results'),count=$('count')
 worlds.forEach(w=>period.add(new Option(eraName(w.start),w.start)))
 atlas.topicGuide.forEach(t=>subject.add(new Option(t.topic,t.topic)))
 period.value=initial;subject.value=topic;input.value=query
 function list(){
  const term=input.value.trim().toLowerCase()
  const date=/^\d{4}$/.test(term)?Number(term):null
  const stop=date&&worlds.find(w=>date>=w.start&&date<=Math.min(w.end||w.start+9,2026))
  const words=term.split(/\s+/)
  const matches=atlas.entries.filter(c=>{
   const home=homes.get(c.id)||'other'
   if(period.value&&home!==period.value||subject.value&&!c.topics.includes(subject.value))return false
   if(stop)return home===String(stop.start)
   const data=[c.title,c.place,c.claim,c.period,...c.topics,home==='other'?'':eraName(Number(home))].join(' ').toLowerCase()
   return words.every(s=>data.includes(s))
  })
  count.textContent=stop?matches.length+' stories from '+eraName(stop.start):matches.length===0?'No stories found. Try another period or search term.':matches.length+' '+(matches.length===1?'story':'stories')
  results.replaceChildren()
  const dest=stop?stop.start:Number(period.value)
  const i=sceneYears.indexOf(dest)
  if(i>=0&&(!period.value||dest===Number(period.value)))linkRow('Enter '+eraName(dest)+' in 3D',rooms[i].title,()=>travel(i),results)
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
 if(id==='coffee'){show(coffeeStory);return}
 show(()=>story(id))
}
function coffeeStory(){
 panel.innerHTML='<p class="meta">China, Ottoman markets, Tokyo & the US · 1600s–1990s</p><h2>Where do you take your coffee?</h2><p class="story-lead">Start with an empty cup. In the 1600s, growing demand for coffee equipment drew Chinese porcelain into Ottoman markets. Local workshops made their own cups in different shapes and sizes, too.</p><p>Now take a seat at the Tokyo counter. Here the cup comes with a place to sit. By 1928 the city counted 671 kissaten, or coffee shops. Imagine arranging to meet a friend: which door would you tell them to look for?</p><p>One last stop, at a shop fridge in the US. The Henry Ford preserves a bottled Frappuccino from about 1997. Suddenly you can take the drink home, leave it unopened and decide later where to have it.</p>'
 references({sources:sourcesFor(['T147','T315','T415'])})
 linkRow('Browse more coffee stories','Food & drinks',()=>show(()=>search('','Food & drinks','coffee')))
 return 'Food & drinks'
}
function sourcesFor(ids){
 return [...new Set(ids.flatMap(k=>entries.get(k).sources))]
}
// Stories that make a comparison also cite the other object in the scene.
const comparisons={
 T220:['T219'],T270:['T269','T271'],T264:['T233'],T272:['T271'],T215:['T216'],
 T253:['T245'],T404:['T49'],T397:['T399'],T399:['T397'],T347:['T355'],
 T37:['T355'],T319:['T329'],T444:['T461'],T74:['T49'],T212:['T222'],T30:['T315']
}
function story(id){
 const c=entries.get(id==='phone'?'T429':id)
 panel.innerHTML='<p class="meta">'+escapeText(c.place)+' · '+escapeText(c.period)+'</p><h2>'+escapeText(c.title)+'</h2>'
 const copy=t=>panel.insertAdjacentHTML('beforeend','<p>'+escapeText(t)+'</p>')
 const paragraphs=objectStories[id]
 if(paragraphs){
  for(const paragraph of paragraphs)copy(paragraph)
  panel.querySelector('h2 + p').classList.add('story-lead')
 }
 if(id==='T315'){
  copy('Japan’s National Diet Library gives two city counts for kissaten, or coffee shops. Compare the pages:')
  choice(['After the 1923 quake','1928'],['<strong class="number">55</strong> shops in the city count just after the Great Kantō earthquake.','<strong class="number">671</strong> shops in the 1928 count.'],0)
  copy('The first count came just after a disaster, and cafés and restaurants sometimes overlapped in the records. The figures count establishments, not cups of coffee.')
 }else if(id==='T334'){
  copy('Try trading peas for beans, or prunes for apples.')
  const basket=document.createElement('div')
  basket.className='basket'
  basket.innerHTML='<label>Vegetable<select><option value="8">Canned peas · 8</option><option value="3">String beans · 3</option></select></label><label>Soup<span>Chicken soup · 5</span></label><label>Fruit<select><option value="1">Dried prunes · 1</option><option value="0">Fresh apples · 0</option></select></label><output aria-live="polite"></output>'
  const [veg,fruit]=basket.querySelectorAll('select')
  function tally(){
   const points=Number(veg.value)+5+Number(fruit.value)
   basket.querySelector('output').innerHTML='<strong class="number">'+points+'</strong> blue stamp points, plus cash.'+(points<14?' You saved '+(14-points)+' '+(points===13?'point.':'points.'):'')
  }
  basket.onchange=tally;tally();panel.append(basket)
  copy('These values come from one example in the film. Ration values could change, and the package size mattered.')
 }else if(id==='T269'){
  copy('A ball lands in the peach basket. How does it get back to the players?')
  choice(['Original baskets','A few years later'],['Someone waiting at the balcony had to lift the ball out after a score.','Once the bottoms were cut away, the ball could fall through.'],0)
  copy('The lower rail of the gym balcony was ten feet above the floor. That’s where Naismith attached the baskets.')
 }else if(id==='T461'||id==='T73'){
  const rows=id==='T461'?[['2014–15',73],['2018',95]]:[['Streaming',44.8],['Broadcast and cable',44.2]]
  copy(id==='T461'?'US teens aged 13–17 who owned or had access to a smartphone, according to Pew Research Center.':'Share of US television usage in May 2025, according to Nielsen.')
  rows.forEach(([label,n])=>panel.insertAdjacentHTML('beforeend','<div class="metric">'+label+'<strong>'+n+'%</strong></div><div class="track"><div style="width:'+n+'%"></div></div>'))
  copy(id==='T461'?'That’s a 22 percentage point increase in access. It doesn’t tell us how much time teens spent on their phones.':'Streaming led by 0.6 percentage points. Other kinds of TV use account for the remainder.')
 }else if(c.id==='T429'){
  copy('In late 2000, Pew asked US internet users aged 12–17 how they usually reached friends when they were apart.')
  choice(['Call','Instant message'],['<strong class="number">71%</strong> named the telephone.','<strong class="number">19%</strong> named instant messaging.'],id==='phone'?0:1)
  copy('Using something and choosing it first were different: 74% of these teens used instant messaging.')
 }else if(!paragraphs){
  copy(c.claim)
  if(!/^(Do not|Keep |Avoid |Show |Use |Separate |Compare |Treat |Check |Never |Not a |Don’t )/.test(c.limit))panel.insertAdjacentHTML('beforeend','<p class="meta">'+escapeText(c.limit)+'</p>')
 }
 const room=rooms.find(r=>r.pins.some(p=>p[3]===id))
 if(room){
  const index=room.pins.findIndex(p=>p[3]===id)
  const next=room.pins[index+1]
  if(next)linkRow('Next: '+next[0],room.title+' · '+(index+2)+' of '+room.pins.length,()=>openItem(next[3]))
 }
 references({sources:sourcesFor([c.id,...(comparisons[c.id]||[])])})
 panel.insertAdjacentHTML('beforeend','<h3>Keep exploring</h3>')
 const year=homes.get(c.id)
 if(year&&sceneYears.includes(Number(year)))linkRow('Explore the '+eraName(Number(year)),rooms[sceneYears.indexOf(Number(year))].title,()=>travel(sceneYears.indexOf(Number(year))))
 if(id==='T315')linkRow('Coffee stories around the world','Food & drinks',()=>openItem('coffee'))
 if(id==='T397')linkRow('From the court to hip-hop','New York · 1986',()=>openItem('T399'))
 if(c.id==='T429')linkRow('Who was instant messaging?','2004 · United States',()=>openItem('T55'))
 if(c.topics.includes('Clothing'))linkRow('From bootcut to baggy','Explore six periods',()=>openItem('jeans'))
 const related=rooms.find(r=>r.year>Number(year)&&r.pins.some(p=>entries.get(p[3])?.topics.includes(c.topics[0])))
 if(related){
  const pin=related.pins.find(p=>entries.get(p[3])?.topics.includes(c.topics[0]))
  linkRow('Next in '+c.topics[0],eraName(related.year)+' · '+pin[0],()=>openItem(pin[3]))
 }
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
// These drawings compare silhouettes, not measured garment dimensions.
function denimShape(i){
 const [name,top,hem,knee,color]=[
  ['Low-rise flare',31,30,13,'#7597b6'],['Bootcut',23,23,15,'#496d93'],
  ['Slim boyfriend',20,18,18,'#6c8fb2'],['High-rise skinny',7,10,13,'#273d64'],
  ['Wide leg',14,29,27,'#739abe'],['Adjustable baggy',14,32,31,'#52739c']
 ][i]
 const leg='<path d="M0 '+top+' H31 Q38 47 35 65 L'+(knee+7)+' 115 L'+(hem+8)+' 178 H8 L4 116 L0 63Z" fill="'+color+'" stroke="#253c56" stroke-width="1.2"/><path d="M2 '+(top+8)+'H32 M13 '+(top+9)+'Q15 '+(top+26)+' 34 '+(top+26)+' M8 172 H'+(hem+7)+'" fill="none" stroke="#e0c29a" stroke-width="1.4"/>'
 return '<figure><svg viewBox="-48 0 96 185" aria-hidden="true">'+leg+'<g transform="scale(-1 1)">'+leg+'</g><circle cx="0" cy="'+(top+4)+'" r="2.2" fill="#e1b782"/></svg><figcaption>'+eraName(2000+i*5)+'<br>'+name+'</figcaption></figure>'
}
function jeans(){
 panel.innerHTML='<h2>From bootcut to baggy</h2><p>Lay two pairs of jeans side by side. Start at the knee and follow each seam down to the shoe. Now look at the waistband. Did the two move together?</p>'
 const ids=['T431','T435','T478','T451','T68','T74']
 const notes=[
  'On a low-rise flare, the eye travels from a waistband down on the hips to a hem spreading out over the shoe. Over the next few years, watch what happens below the knee.',
  'The change could happen one wardrobe at a time. A pair that needed room for a boot might hang beside a pair that tucked neatly inside it.',
  'Imagine asking for skinny jeans and leaving with a bootcut hem. The labels overlap because a close fit through the thigh still leaves a designer choices at the ankle.',
  'Here the ankle stays narrow while the waistband climbs. Looking at the hem alone, you’d miss half the story.',
  'For the first nine months of 2023, the US women’s market gives us a different clue: purchases. That growing share belongs to three cuts together, not to baggy jeans alone.',
  'Look at the back of the pair in the miniature. The adjustment that used to mean reaching for another pair can now be made at the waist.'
 ]
 const group=document.createElement('div'),detail=document.createElement('div')
 group.className='pair';detail.setAttribute('aria-live','polite')
 function pick(i){
  Array.from(group.children).forEach((b,k)=>b.setAttribute('aria-pressed',i===k))
  const c=entries.get(ids[i])
  detail.innerHTML='<div class="denim">'+denimShape(i===0?0:i-1)+denimShape(i===0?1:i)+'</div><p class="meta">Illustrative cuts, not a ranking of the most popular styles.</p><h3>'+escapeText(c.title)+'</h3><p>'+escapeText(c.claim)+'</p>'
  detail.insertAdjacentHTML('beforeend','<p>'+escapeText(notes[i])+'</p>')
  linkRow('Read the evidence',c.place,()=>openItem(c.id),detail)
  linkRow('Visit '+eraName(2000+i*5),rooms[sceneYears.indexOf(2000+i*5)].title,()=>travel(sceneYears.indexOf(2000+i*5)),detail)
  if(i===4)linkRow('What sold at Levi’s?','US and Canada vs China',()=>openItem('T72'),detail)
 }
 ids.forEach((id,i)=>createButton(group,eraName(2000+i*5),()=>pick(i),'choice'))
 panel.append(group,detail);pick(0)
 return 'Clothing'
}
function about(){
 panel.innerHTML='<h2>Culture Atlas</h2><p>Explore everyday life through the objects people wore, played with and kept close.</p><p>These 26 miniature rooms are imagined settings. They bring together related objects, sometimes from different places or nearby years. Each story gives its own location and dates. Select the marked objects to see what the sources actually tell us.</p><p>Scroll anywhere on the bottom timeline: up to go back, down to move forward. You can also choose a date or use the arrows.</p><p>Drag to rotate a 3D room. Hold Shift while dragging to move it sideways or up and down. Scroll or pinch to zoom. Double-click to reset. With the room focused, use arrow keys to rotate, + and − to zoom, or Home to reset.</p><p>Hover over a word in the text to underline it, then click or tap for a definition. With the keyboard, Tab to a paragraph, move between words with the arrow keys and press Enter. Press Escape to dismiss the definition.</p><p>The archive takes a global view with a US emphasis. A single object can document a design without telling us how many people owned it.</p><p class="meta">Research through 25 December 2026. The latest period is still unfolding. Source links open online.</p>'
 linkRow('Browse the research','All periods and topics',()=>show(()=>search()))
 return 'About'
}
document.addEventListener('keydown',e=>{
 if(gameActive||dialog.open||e.ctrlKey||e.altKey||e.metaKey)return
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();travel(destination+(e.key==='ArrowRight'?1:-1))}
 if(e.key==='/'){e.preventDefault();show(()=>search())}
})
let gameActive=false,gameLoading,game
const inspector=['localhost','127.0.0.1','[::1]',''].includes(location.hostname)&&new URLSearchParams(location.search).get('inspect')==='1'
const games=[{title:'EraGuessr',intro:'What year is this?',run:launchGame}]
$('play').onclick=()=>show(()=>{
 panel.innerHTML='<h2>Play</h2><p>Step into a new miniature world. Look closely at what people wore, played and kept, then place the scene in time.</p>'
 for(const item of games)linkRow(item.title,item.intro,item.run)
 panel.insertAdjacentHTML('beforeend','<p class="meta">Unlimited practice · No timer · 1,000 points per round</p>')
 if(inspector)linkRow('Scene inspector','Local development only',()=>launchGame(true))
 return 'Culture Atlas'
})
function loadGame(){
 if(window.startEraGame&&window.EraBank&&typeof buildEraScene==='function')return Promise.resolve()
 if(!gameLoading)gameLoading=Promise.all(['era-bank.js','era-models.js','era-game.js'].map(path=>new Promise((resolve,reject)=>{
  const script=document.createElement('script')
  script.src=path;script.onload=resolve;script.onerror=reject
  document.head.append(script)
 }))).catch(error=>{gameLoading=null;throw error})
 return gameLoading
}
async function launchGame(inspect=false){
 if(gameActive||changing)return
 if(!viewer){
  show(()=>{panel.innerHTML='<h2>3D view unavailable</h2><p>EraGuessr needs WebGL to show the clues fairly. Try a WebGL-enabled browser, or explore these illustrated stories instead.</p>'
   linkRow('Browse the archive','All stories',()=>show(()=>search()))
   return 'Play'})
  return
 }
 try{
  await loadGame()
  if(gameActive||changing)return
  if(dialog.open)dialog.close()
  game??=window.startEraGame({viewer,atlas,entries,sources,exit:exitGame,inspector})
  gameActive=true
  if(location.hash!=='#play')history.pushState(null,'','#play')
  $('atlas').hidden=true;document.body.classList.add('playing')
  game.open(inspector&&inspect===true)
 }catch(error){
  if(gameActive)exitGame()
  console.error(error)
  show(()=>{panel.innerHTML='<h2>Unable to open the game</h2><p>Check your connection and try again.</p>';linkRow('Retry','EraGuessr',()=>launchGame());return 'Play'})
 }
}
function exitGame(year){
 if(!gameActive)return
 gameActive=false
 game.hide()
 $('atlas').hidden=false;document.body.classList.remove('playing')
 $('stage').append(viewer.root)
 if(location.hash==='#play')history.replaceState(null,'','#'+rooms[index].year)
 renderRoom(index)
 if(year){
  const n=rooms.findLastIndex(r=>r.year<=year)
  if(n>=0)travel(n)
 }
 $('play').focus({preventScroll:true})
}
renderRoom(index)
if(inspector||location.hash==='#play')launchGame(inspector)
}
