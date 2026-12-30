// Enrich only published prose. Never operate on the search query, headings,
// links, buttons, game inputs, or the hidden question bank.
;(()=>{
 const prose='#intro, #place, #panel p:not(#count), #panel .answer, #panel output, #panel figcaption, #panel .metric, #eg-location, #eg-info p, #eg-answer p, #eg-answer .eg-clues li, #eg-answer .eg-caption'
 const skip='h1,h2,h3,h4,h5,h6,button,a,summary,select,input,textarea,svg,script,style,[contenteditable],.dict-word,#definition'
 const words=/(?<![\p{L}\p{N}])\p{L}[\p{L}\p{M}]*(?:[’'][\p{L}\p{M}]+)*(?![\p{L}\p{N}])/gu
 const local=new Map()
 const glossary=`
the|article|Points to a particular person, place, thing or group already known or being discussed.
a an|article|Introduces one example of a person or thing, without specifying which one.
and|conjunction|Joins related words or ideas, or adds another to the list.
of|preposition|Shows a connection, such as what something belongs to, contains or is made from.
to|preposition|Shows a destination, recipient or purpose. Also introduces a verb, as in “to play.”
for|preposition|Shows who benefits, what something is meant to do, or how long it lasts.
by|preposition|Indicates who did something, how it happened, a nearby position or a deadline.
in|preposition|Within a place, period, group or situation.
at|preposition|Points to a place, time or level.
on|preposition|In contact with a surface, or connected to a particular day, subject or medium.
with|preposition|Together with, having, or using something.
from|preposition|Identifies a source, origin or starting point.
under|preposition|Below something, or subject to its influence or rules.
over|preposition|Above, across, more than, or during a period of time.
as|conjunction|Introduces a role, a comparison or two things happening at the same time.
if|conjunction|Introduces a condition or a possibility.
but|conjunction|Connects two ideas that contrast with each other.
or|conjunction|Introduces another possibility or way of saying something.
nor|conjunction|Adds another negative possibility.
than|conjunction|Introduces the second part of a comparison.
into|preposition|Moving to the inside of something, or changing to a new state.
during|preposition|Within the time that something happens.
through|preposition|Across or inside something, from one end to another.
between|preposition|In the space or time separating things, or linking them.
beside|preposition|Next to or alongside.
among|preposition|In the middle of a group or shared by its members.
without|preposition|Not having, using or doing something.
per|preposition|For each one of a stated unit.
toward towards|preposition|In the direction of someone, something or a goal.
against|preposition|Touching, opposing or being compared with something.
because|conjunction|Introduces the reason for something.
whether|conjunction|Introduces possibilities when the answer is uncertain.
until|preposition|Up to a particular time or event.
onto|preposition|Moving to a position on a surface.
amid|preposition|Surrounded by or in the middle of something.
about|preposition|Concerning a subject. Before a number it can also mean approximately.
who whom|pronoun|Refers to a person or asks which person is meant.
what|pronoun|Asks for or identifies a thing, fact or idea.
whose|determiner|Asks or explains who something belongs to.
when whenever|adverb|Asks about a time or introduces the time something happens.
where|adverb|Asks for or indicates a place.
how|adverb|Asks about a method, a condition or the extent of something.
which|determiner|Picks out a person or thing from a set of possibilities.
this these|determiner|Points to something nearby or just mentioned.
that those|determiner|Points to a particular person, thing or idea. “That” can also introduce a related statement.
i me|pronoun|The person speaking or writing.
you|pronoun|The person or people being addressed.
we us|pronoun|The speaker and one or more other people.
he him|pronoun|A male person or character being discussed.
she her|pronoun|A female person or character being discussed. “Her” can also show possession.
they them|pronoun|The people, things or individual being discussed.
it|pronoun|Refers to a thing, situation or idea already understood.
its|determiner|Belonging to the thing just mentioned.
their theirs|determiner|Belonging to the people or individual being discussed.
my mine|determiner|Belonging to the speaker.
his|determiner|Belonging to him.
our ours|determiner|Belonging to the speaker and others.
your yours|determiner|Belonging to the person or people addressed.
herself himself itself themselves oneself|pronoun|Refers back to the same person or thing that performs the action.
everything|pronoun|All the things in a group or situation.
everyone everybody|pronoun|Every person in a group.
something|pronoun|A thing or idea that has not been named precisely.
be is was were are been being am|verb|Links a subject to a description or state, or helps another verb express an action.
do did does done|verb|To carry out an action. Also used to form questions and negatives.
has have had|verb|To own, contain or experience something. Also helps describe completed actions.
can could|verb|Expresses ability, permission or the possibility of something happening.
cannot can't|verb|Not able or not allowed to do something.
would|verb|Describes an imagined outcome, a future event seen from the past, or a past habit.
should|verb|Indicates what is expected or advisable.
will|verb|Indicates what someone intends or expects to happen.
may might|verb|Shows that something is possible or permitted.
don't|contraction|A shorter way to say “do not.”
doesn't|contraction|A shorter way to say “does not.”
didn't|contraction|A shorter way to say “did not.”
wasn't|contraction|A shorter way to say “was not.”
wouldn't|contraction|A shorter way to say “would not.”
hasn't|contraction|A shorter way to say “has not.”
you're|contraction|A shorter way to say “you are.”
you'd|contraction|A shorter way to say “you would” or “you had.”
you'll|contraction|A shorter way to say “you will.”
they're|contraction|A shorter way to say “they are.”
they'll|contraction|A shorter way to say “they will.”
we've|contraction|A shorter way to say “we have.”
it's|contraction|A shorter way to say “it is” or “it has.”
there's|contraction|A shorter way to say “there is” or “there has.”
that's|contraction|A shorter way to say “that is” or “that has.”
who's|contraction|A shorter way to say “who is” or “who has.”
women|noun|More than one woman.
men|noun|More than one man.
else|adverb|Other, different or additional.
culture|noun|The shared habits, ideas, art and ways of life of a group of people.
atlas|noun|A collection of maps or illustrations organized to help you explore a subject.
eraguessr|game|The Culture Atlas game in which you date a miniature scene by looking for historical clues.
era|noun|A stretch of time known for a particular style, event or way of life.
period|noun|A span of time, often marked by shared styles, events or customs.
window|noun|An opening that admits light. A time window is a range of possible dates.
range|noun|The interval between two limits, such as the earliest and latest plausible years.
dress|noun|A one-piece garment with a top and skirt joined together. It can also mean clothing in general.
fashion|noun|A style of clothing, appearance or behavior that is popular at a particular time.
style|noun|A recognizable way of designing, wearing or doing something.
silhouette|noun|The outline of a person or object. In clothing, it means the overall shape a garment creates.
muslin|noun|Light cotton cloth woven in a simple crossing pattern, often used for airy gowns.
bodice|noun|The part of a dress that covers the upper body, above the skirt.
hem|noun|The finished edge of a piece of cloth, especially the bottom of a skirt or trouser leg.
waist|noun|The area between the ribs and hips, or the part of a garment fitted around it.
seam|noun|The line where two pieces of material are joined, usually with stitches.
cut|noun|The shape given to a garment by how its pieces are made and joined. As a verb, to divide or shape with a sharp edge.
bias|noun|A diagonal direction across woven cloth. Cutting this way lets fabric stretch and fall in softer folds.
bustle|noun|A support worn beneath the back of a skirt to make the fabric project behind the wearer.
crinoline|noun|A stiff petticoat or framework of hoops worn under a skirt to give it volume.
crinolettes|noun|Small skirt supports that concentrate fullness toward the back rather than all around the wearer.
petticoat|noun|A layer worn beneath a skirt to add shape, warmth or coverage.
slim|adjective|Narrow or close-fitting, especially through the legs of a pair of trousers.
bootcut|adjective|Cut to widen slightly below the knee so the hem can fit over boots.
slippers|noun|Light, low shoes. Historical dress slippers could be worn for formal occasions, not just at home.
column|noun|A tall, straight form. A column dress falls almost vertically instead of spreading into a wide skirt.
clip|noun|A small fastener that grips something, or a short piece of recorded sound or video.
hoop|noun|A rigid circular band, used for play or to hold a skirt out from the body.
train|noun|A connected set of railway vehicles, or the long back of a formal dress that trails along the ground.
appliqué|noun|A decorative piece of fabric stitched or fixed onto another fabric.
macaroni|noun|Pasta made in short, hollow tubes, sometimes curved.
ledger|noun|A book or file for recording transactions, names, amounts or other business details.
kissaten|noun|A Japanese café where customers can sit down for coffee, tea or a light meal.
café cafés cafe|noun|A small place that serves drinks, snacks or light meals.
barista|noun|A person who prepares and serves coffee drinks.
knafeh|noun|A dessert made with fine pastry or semolina, a rich filling and sweet syrup. Crisp pastry strands also appear in chocolate bars.
earthquake quake|noun|A sudden shaking of the ground caused by movement beneath the Earth’s surface.
porcelain|noun|A hard, fine ceramic made by firing clay at a high temperature. Thin pieces can let light through.
archive|noun|A collection of records, objects or documents kept for future reference.
miniature|noun|A small-scale model or representation of something larger.
composite|noun|Something made by combining several parts. Here, an imagined scene assembled from historical evidence.
model|noun|A representation of a real thing, often at a smaller scale, or a particular version of a product.
record|noun|Information kept for later use, or a disc that stores sound. As a verb, to capture sound, images or information.
broadcast|noun|A program sent out over radio, television or a network for an audience to receive.
smartphone|noun|A mobile phone that can run apps, connect to the internet and perform many computer tasks.
app|noun|A software program designed for a particular task, usually on a phone or computer.
boombox|noun|A portable music system with built-in speakers and a handle, often combining a radio and cassette deck.
vhs|abbreviation|Video Home System, a format for recording and playing video on magnetic tape in cassettes.
crt|abbreviation|A cathode-ray tube, the deep glass display used in many older televisions and computer monitors.
cd|abbreviation|Compact disc, a small optical disc for storing music or digital information.
dvd|abbreviation|A digital optical disc commonly used to store films and other data.
console|noun|An electronic system designed for playing video games, often connected to a television.
cartridge|noun|A removable case containing parts or data, such as the chip that stores a video game.
video|noun|Moving images recorded, displayed or transmitted electronically.
trackpad|noun|A flat touch-sensitive surface used to move a computer pointer with your fingers.
toolbar|noun|A row of on-screen buttons for common actions in an application.
earbud|noun|A small earphone that fits in or just outside the ear canal.
webgl|abbreviation|A browser technology that uses the device’s graphics hardware to draw interactive scenes.
orbit|verb|To move around a central point. Here, to turn the camera around the miniature.
pan|verb|To move your view sideways or up and down without turning the model.
zoom|verb|To make something appear closer or farther away by changing the view.
pinch|verb|To move two fingertips together on a touchscreen, usually to change the magnification.
tap|verb|To touch a screen briefly to choose something.
drag|verb|To move something by holding down a mouse button or keeping a finger on the screen.
hover|verb|To hold a pointer over something without clicking.
rewind|verb|To wind a recording back to an earlier point.
selfie|noun|A photograph someone takes of themselves, often with a phone.
emoji|noun|A small digital picture or symbol used in a message to express an idea or feeling.
streetwear|noun|Casual clothing influenced by youth, skateboarding, sports and music scenes.
menswear|noun|Clothing designed or marketed for men.
womenswear|noun|Clothing designed or marketed for women.
lookbook|noun|A collection of photographs showing how a designer or shop puts outfits together.
daywear|noun|Clothing intended for daytime activities rather than evening events.
overshirt|noun|A shirt worn as an outer layer over another top.
headwear|noun|Clothing or accessories worn on the head.
daguerreotype|noun|An early photograph made directly on a silver-coated metal plate. Each plate carries a unique image.
daguerreotypists|noun|Photographers who made pictures on silver-coated plates using the daguerreotype process.
treadle|noun|A pedal moved by the foot to power a machine, such as a sewing machine.
wider|adjective|Measuring more from side to side.
narrower|adjective|Measuring less from side to side.
newer newest|adjective|Made, introduced or acquired more recently than the things being compared.
earlier|adjective|Happening before a particular time or another event.
later|adjective|Happening after a particular time or another event.
slightly|adverb|By a small amount.
quilters|noun|People who stitch layers of cloth together to make quilts.
multiplayer|adjective|Designed so that several people can play a game together.
kente|noun|A patterned cloth made by weaving narrow strips and joining them together, associated especially with Ghana.
cuju|noun|An early Chinese ball game played by kicking a ball.
kabuki|noun|A Japanese form of theater known for stylized movement, striking costumes and dramatic makeup.
ramen|noun|A Japanese noodle dish typically served in broth with toppings.
microgroove|noun|One of the very fine grooves used to store sound on a long-playing record.
chocolatier|noun|Someone who makes or sells chocolate confections.
reseller|noun|Someone who buys goods and sells them again.
rulebook|noun|A collection of the rules for a game or activity.
manasseh|name|Manasseh Cutler was a congressman who described the ice cream served inside a pastry at a presidential meal.
latham mitchill|name|Samuel Latham Mitchill was a guest whose account describes ice cream staying frozen inside warm pastry.
monticello|place|Thomas Jefferson’s Virginia estate, now a historic site and a source of research about life there.
karl drais|name|Karl Drais demonstrated an early two-wheeled running machine pushed along with the rider’s feet.
perkin|name|William Henry Perkin was the chemist behind an early synthetic purple dye, mauveine.
jardwadjali gunditjmara wotjobaluk|proper noun|The name of a First Nations people in western Victoria, Australia. Men from these communities toured England as cricketers in 1868.
stockmen|noun|People who work with livestock, often on large cattle or sheep stations.
scorebook|noun|A book used to record the scores and details of games.
san francisco|place|In the phrase San Francisco, the name of a city on the northern California coast.
kodak|name|A photography company known for cameras and photographic film.
senda berenson|name|Senda Berenson taught basketball at Smith College and adapted the rules for women’s teams.
clifford berryman|name|Clifford Berryman drew the hunting cartoon associated with the American teddy bear story.
theodore|name|Here, Theodore Roosevelt, the US president whose nickname was Teddy.
steiff|name|A German toy maker associated with early stuffed bears designed by Richard Steiff.
magie|name|Elizabeth Magie designed The Landlord’s Game to illustrate how wealth could become concentrated.
scala|name|In this story, a cinema in Brixton where several short attractions could share one program.
brixton|place|A district in south London, England.
lambeth|place|A London borough that includes Brixton. Its archives preserve records of local life.
bfi|abbreviation|British Film Institute, an organization that preserves and studies moving images.
dadasaheb phalke|name|Dadasaheb Phalke directed Raja Harishchandra, an early Indian silent feature.
harishchandra|name|The king whose story is told in the silent film Raja Harishchandra.
kantō|place|A region of eastern Japan that includes Tokyo and Yokohama.
eton|name|In “Eton crop,” the name of a British school used to describe a very short, sleek haircut.
fairfield|place|A town in Connecticut. Its diner appears in a photograph of work behind the counter.
nbc|abbreviation|National Broadcasting Company, a US radio and television network.
cbs|abbreviation|An American broadcast network originally known as the Columbia Broadcasting System.
tcn|name|The call sign of a television station in Sydney, Australia.
gyngell|name|Bruce Gyngell was a presenter who welcomed Australian viewers to television on TCN 9.
marvelettes|name|An American vocal group that recorded for Motown.
tomohiro nishikado|name|Tomohiro Nishikado designed the arcade game Space Invaders.
taito|name|A Japanese entertainment company known for arcade games.
nolan dabney|name|Nolan Bushnell and Ted Dabney were the collaborators behind the arcade machine Computer Space.
spacewar|name|An early computer game in which two players steer spaceships.
atari|name|A video game company known for arcade machines and home game systems.
momofuku ando|name|Momofuku Ando developed instant noodles and later a version packaged in a cup.
rca|abbreviation|Radio Corporation of America, a company associated with broadcasting and home electronics.
selectavision|name|A brand RCA used for home video equipment.
betamax|name|A home videotape format using smaller cassettes than VHS. The two formats were incompatible.
martha quinn|name|Martha Quinn was one of the first presenters introducing music videos on MTV.
mtv|abbreviation|Music Television, a cable channel originally built around music videos.
vjs|noun|Video jockeys: presenters who introduce music videos.
dmc|name|Part of the name Run-DMC, a New York hip-hop group.
adidas|name|A sportswear company known for athletic shoes and clothing.
tommy hilfiger|name|Tommy Hilfiger is an American fashion designer and the name of his clothing brand.
itunes|name|Apple software for organizing and playing digital media, linked to a music store.
wii|name|A Nintendo home game console known for a controller that responds to movement.
ganz|name|The Canadian company behind the Webkinz stuffed animals and their online companions.
webkinz|name|Plush toys that came with codes for playing with virtual versions online.
crocs|name|A footwear brand known for molded foam clogs with ventilation holes.
brea|place|A city in Orange County, California.
smithsonian|name|A group of museums, research centers and other cultural institutions in the United States.
ansel|name|In this story, Dominique Ansel, the pastry chef behind the Cronut.
cronut|noun|A ring of layered, croissant-like dough fried and finished like a doughnut.
tandoh|name|Ruby Tandoh is a British food writer who has written about photographing food before eating it.
pokémon|name|A series of games about collecting and training imaginary creatures.
superdata|name|A research business that estimated sales and use of digital games.
vehera|name|Maria Vehera shared a widely viewed video of a filled chocolate bar from Dubai.
fadi kattan|name|Fadi Kattan is a Palestinian chef who has described sharing knafeh with his family.
youtube|name|A website and app for sharing and watching videos.
instagram|name|A social network for sharing photographs and videos.
nintendo|name|A Japanese company that makes games, toys and video game systems.
disdéri|name|André-Adolphe-Eugène Disdéri was a photographer associated with small card-mounted portraits.
sony|name|A Japanese company known for audio, video and gaming equipment.
ibm|abbreviation|International Business Machines, a company known for business equipment and computers.
imac|name|A family of desktop computers that combine the display and computer in one case.
ipad|name|Apple’s line of touchscreen tablet computers.
customizable|adjective|Able to be changed to suit a particular person’s needs or taste.
repurposed|verb|Put to a different use from the one originally intended.
rollout|noun|The introduction of a product or service, often in stages or in different places.
multi|prefix|Having several parts, functions or examples of something.
ultrathin|adjective|Extremely thin, often compared with an earlier version of the same object.
tracksuit|noun|A matching jacket and trousers for exercise or casual wear.
tallest|adjective|Having the greatest height among the things being compared.
tightest|adjective|Fitting most closely or allowing the least movement.
narrowest|adjective|Having the least width from side to side.
smallest|adjective|Having the least size or amount in a group.
softer|adjective|Less firm, hard, intense or loud than something else.
looser|adjective|Less tightly fitted or fastened.
wore worn|verb|Past forms of “wear”: to have clothing or accessories on the body.
cream|noun|The rich, fatty part of milk. In ice cream, dairy or another creamy base is churned and frozen.
ice|noun|Water frozen solid. Ice cream is a frozen dessert.
scene|noun|A setting where something happens, or a representation of that setting.
film|noun|A motion picture, or the light-sensitive material used in traditional photography and cinema.
shape|noun|The outer form or outline of something.
media|noun|Ways of storing or sharing information, such as print, recordings, television and the internet.
shop|noun|A place that sells goods or services. As a verb, to look for or buy things.
coffee|noun|A drink made by brewing roasted, ground coffee beans in water.
coffeehouse|noun|A place serving coffee where people meet, talk, read or work.
television|noun|A system for sending moving pictures and sound to viewers, or the device used to watch them.
turn|noun|A chance to act or play. As a verb, to rotate or change direction.
seat|noun|A place to sit, such as a chair or stool.
counter|noun|A long raised surface where a shop or café serves its customers.
countertop|noun|The flat work surface on top of a kitchen unit or counter.
tokyo|place|Japan’s capital, on the eastern side of the island of Honshu.
japan|place|An island country in East Asia.
clue|noun|A detail that helps you work out an answer.
library|noun|A collection of books or other materials, or a place that provides access to them.
source|noun|Where something comes from. In the Atlas, a record that helps support a historical claim.
wax|noun|A material that softens with heat. Early sound recorders could cut grooves into wax cylinders.
floppy|adjective|Flexible or easily bent. A floppy disk stores computer files on a thin magnetic disc inside a case.
mouse|noun|A small animal, or a handheld device for moving a computer pointer.
disco|noun|A dance music style with a steady beat, or a club where people dance to it.
food|noun|What people or animals eat to live and grow.
sport|noun|A game or physical activity involving skill, exercise or competition.
medium|noun|A way to share or store information. As an adjective, between two extremes.
tin|noun|A silvery metal. A tin can is a metal container used to preserve food.
trainers|noun|Athletic shoes, also called sneakers.
silk|noun|A fine, smooth fiber from silkworm cocoons, or the cloth woven from it.
ribbon|noun|A narrow decorative strip of fabric.
mobile|adjective|Easy to carry or move. A mobile phone works over a wireless network.
invention|noun|A new device, method or process, or the act of creating it.
screen|noun|A surface on which a picture is displayed or projected.
denim|noun|Strong cotton fabric woven with diagonal ribs, often dyed blue and used for jeans.
jeans|noun|Trousers made from denim, originally worn for hard physical work.
baggy|adjective|Cut with extra room so the fabric hangs loosely around the body.
skinny|adjective|Very narrow or close-fitting, especially through the legs of jeans.
fitting|noun|A session to check how clothes sit on a person and where alterations are needed.
wrap|noun|A length of fabric worn around the shoulders or body. As a verb, to cover or surround.
slimmed|verb|Made narrower or less bulky.
cloth|noun|A flexible material made from fibers by weaving, knitting or another process.
main|adjective|Most important or central to the subject.
handheld|noun|A device designed to be held and used in the hands.
`
 for(const row of glossary.trim().split('\n')){
  const [forms,type,meaning]=row.split('|')
  for(const word of forms.split(' '))local.set(word,[type,meaning])
 }
 const popup=document.createElement('div')
 popup.id='definition'
 popup.setAttribute('role','dialog')
 popup.setAttribute('aria-label','Dictionary')
 popup.setAttribute('popover','auto')
 popup.innerHTML='<div class="dict-top"><span>Dictionary</span><button type="button" aria-label="Close definition">×</button></div><div class="dict-head"></div><div class="dict-body" aria-live="polite"></div><div class="dict-credit"></div>'
 const title=popup.querySelector('.dict-head'),body=popup.querySelector('.dict-body'),credit=popup.querySelector('.dict-credit')
 let anchor,loading,controller
 function enrich(root){
  if(root.closest(skip))return
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[]
  while(walker.nextNode()){
   const node=walker.currentNode
   if(!node.parentElement.closest(skip)&&/\p{L}/u.test(node.data))nodes.push(node)
  }
  let hasStop=!!root.querySelector('.dict-word[tabindex="0"]')
  for(const node of nodes){
   let cursor=0
   const fragment=document.createDocumentFragment()
   for(const match of node.data.matchAll(words)){
    const token=document.createElement('span')
    token.className='dict-word';token.textContent=match[0]
    token.setAttribute('aria-haspopup','dialog')
    token.tabIndex=hasStop?-1:0
    hasStop=true
    fragment.append(node.data.slice(cursor,match.index),token)
    cursor=match.index+match[0].length
   }
   fragment.append(node.data.slice(cursor));node.replaceWith(fragment)
  }
 }
 function refresh(changes){
  observer.disconnect()
  const blocks=new Set()
  for(const change of changes){
   const parent=change.target.closest?.(prose)
   if(parent)blocks.add(parent)
   for(const node of change.addedNodes){
    if(node.nodeType!==1||node===popup||node.closest(skip))continue
    if(node.matches(prose))blocks.add(node)
    node.querySelectorAll(prose).forEach(el=>blocks.add(el))
   }
  }
  blocks.forEach(enrich)
  if(anchor&&(!anchor.isConnected||!anchor.getClientRects().length))close()
  observer.observe(document.body,{subtree:true,childList:true})
 }
 const observer=new MutationObserver(refresh)
 refresh([{target:document.body,addedNodes:[document.body]}])
 function clear(){
  controller?.abort()
  anchor?.classList.remove('dict-selected')
  anchor=null
 }
 function close(){
  if(popup.matches(':popover-open'))popup.hidePopover()
  clear()
 }
 popup.addEventListener('beforetoggle',e=>{if(e.newState==='closed')clear()})
 popup.querySelector('button').onclick=()=>{const old=anchor;close();old?.focus({preventScroll:true})}
 function position(){
  if(!anchor||!anchor.isConnected)return
  const rect=anchor.getBoundingClientRect(),w=popup.offsetWidth,h=popup.offsetHeight
  const left=Math.max(10,Math.min(document.documentElement.clientWidth-w-10,rect.left+rect.width/2-w/2))
  const below=rect.bottom+10
  const top=below+h<innerHeight-8?below:rect.top-h-10
  popup.style.left=left+'px'
  popup.style.top=Math.max(8,Math.min(innerHeight-h-8,top))+'px'
 }
 function paint(entries,source,url){
  body.replaceChildren();credit.replaceChildren()
  for(const [part,definition] of entries){
   const line=document.createElement('div'),tag=document.createElement('em')
   tag.textContent=({adj:'adjective',adv:'adverb'})[part]||part
   const text=definition.charAt(0).toUpperCase()+definition.slice(1)
   line.append(tag,' ',text+(/[.!?…]$/.test(text)?'':'.'));body.append(line)
  }
  if(url){
   const link=document.createElement('a')
   link.href=url;link.rel='noopener noreferrer';link.target='_blank';link.textContent=source+' ↗'
   credit.append(link)
  }else credit.textContent=source
  position()
 }
 function lexicon(){
  if(window.AtlasLexicon)return Promise.resolve(window.AtlasLexicon)
  return loading??=new Promise((resolve,reject)=>{
   const script=document.createElement('script')
   script.src='atlas-words.js'
   script.onload=()=>resolve(window.AtlasLexicon)
   script.onerror=()=>{loading=null;script.remove();reject(new Error('Dictionary unavailable'))}
   document.head.append(script)
  })
 }
 const cache=new Map()
 async function lookup(token,keyboard=false){
  if(anchor===token){close();return}
  close()
  anchor=token;token.classList.add('dict-selected')
  const literal=token.textContent
  const exact=literal.toLowerCase().replaceAll('’',"'")
  const word=exact.replace(/'s$/,'')
  title.textContent=literal;body.textContent='Looking up…';credit.replaceChildren()
  ;(token.closest('dialog')||document.body).append(popup)
  popup.showPopover();position()
  if(keyboard)popup.querySelector('button').focus({preventScroll:true})
  if(/^(William|Richard)$/.test(literal))return paint([['name','A masculine given name.']],'Culture Atlas')
  if(literal==='UK')return paint([['abbreviation','United Kingdom.']],'Culture Atlas')
  if(literal==='US'||literal==='USA')return paint([['abbreviation','United States of America.']],'Culture Atlas')
  const known=local.get(exact)||local.get(word)||local.get(word.replace(/s$/,''))||local.get(word.replace(/es$/,''))
  if(known)return paint([known],'Culture Atlas')
  try{
   const {defs,forms}=await lexicon()
   if(anchor!==token)return
   const key=Object.hasOwn(forms,word)?forms[word]:word
   if(local.has(key))return paint([local.get(key)],'Culture Atlas')
   if(Object.hasOwn(defs,key))return paint(defs[key],'Princeton WordNet 3.0','https://wordnet.princeton.edu/')
  }catch{if(anchor!==token)return}
  // Only the single published word, never surrounding text or typed input,
  // is requested when no local definition exists.
  const url='https://api.dictionaryapi.dev/api/v2/entries/en/'+encodeURIComponent(word)
  const cancel=new AbortController();controller=cancel
  const timer=setTimeout(()=>cancel.abort(),3800)
  try{
   if(!cache.has(word)){
    const response=await fetch(url,{signal:cancel.signal,referrerPolicy:'no-referrer'})
    if(response.ok){
     const data=await response.json()
     const entries=data[0].meanings.slice(0,2).map(m=>[m.partOfSpeech,m.definitions[0].definition])
     if(entries.length)cache.set(word,entries)
    }
   }
   if(anchor===token&&cache.has(word))return paint(cache.get(word),'Free Dictionary API',url)
  }catch{}finally{clearTimeout(timer)}
  if(anchor===token)paint([['reference','No entry found here. This may be a name, a place or a specialized term.']],'Look up “'+literal+'”','https://en.wikipedia.org/wiki/Special:Search?search='+encodeURIComponent(literal))
 }
 document.addEventListener('click',event=>{
  const token=event.target.closest('.dict-word')
  if(token&&!event.getModifierState?.('Control')&&window.getSelection()?.isCollapsed!==false)lookup(token)
 })
 document.addEventListener('keydown',event=>{
  if(event.key==='Escape'&&anchor){event.preventDefault();event.stopPropagation();const old=anchor;close();old.focus({preventScroll:true});return}
  if(!event.target.matches?.('.dict-word')||event.ctrlKey||event.altKey||event.metaKey||event.shiftKey)return
  const target=event.target
  if(event.key==='Enter'||event.key===' '){event.preventDefault();event.stopPropagation();lookup(target,true);return}
  if(!['ArrowLeft','ArrowRight'].includes(event.key)||!target.matches(':focus-visible'))return
  const tokens=[...target.closest(prose).querySelectorAll('.dict-word')]
  const neighbor=tokens[tokens.indexOf(target)+(event.key==='ArrowRight'?1:-1)]
  event.preventDefault();event.stopPropagation()
  if(neighbor){close();target.tabIndex=-1;neighbor.tabIndex=0;neighbor.focus()}
 },true)
 document.addEventListener('pointerdown',event=>{
  if(anchor&&!popup.contains(event.target)&&!event.target.closest('.dict-word'))close()
 },true)
 document.addEventListener('scroll',event=>{
  if(!anchor||popup.contains(event.target))return
  const box=anchor.getBoundingClientRect()
  if(box.bottom<0||box.top>innerHeight)close()
  else position()
 },true)
 document.addEventListener('close',event=>{if(event.target.contains(popup))close()},true)
 window.addEventListener('resize',position)
})()
