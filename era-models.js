// All dimensions are relative to the eight-unit plinth. This uses only the
// low-level Atlas kit: the gallery layouts and their props are never built.
function buildEraScene(K,q){
 const {room:X,wallLeft:L,wallBack:R,group:g,box:b,ball:s,cyl:c,ring:t,rod,wire,plant,books,framed,rug,shape,mesh,surface,oak:O,dark:D,brass:F,ebony:B,milk:A,lit,pi,T}=K
 let seed=q.seed
 const rnd=()=>((seed=seed*16807%2147483647)/2147483647)
 const Y=q.targetYear, style=q.finish[1], old=Y<1930, modern=Y>=1980
 const [C,U,V,W,Z]=[
 '754044 e2ac5d 30585b e9cfa5 948e65','244958 c56d35 bba55c b5c3ae 78918a',
 '934558 dc916e 46746c f2dcd1 c99795','315676 e8aa45 af4837 e3e1cb 829dba',
 '385d4f dfb26b 8d4130 dcd6be 84a18f','bd4c36 e4af5e 237474 f7dfb5 8fc3bc',
 '56537c c97c65 867548 e5dcee 9390b4','93432b dd9137 454f62 e6c49e b36c50',
 '207578 e3a85b b84536 eadac6 6496a3','b84663 e7b84e 30788d f5e1c8 80bec2'
 ][+q.finish[0]].split(' ').map(h=>'#'+h)
 const steel='#b4b8b9', ink='#252330', porcelain='#f6efe3', glass='#9bcacf',green='#538664'
 const trim=old?D:modern?porcelain:C, timber=old?O:modern?W:'#b67d50', sides=[-1,1]
 const palette=[C,U,V,'#658869','#de7343','#ebc77b','#47647c']
 const col=i=>palette[(i+q.seed)%palette.length]
 const line=(P,h,a,z,r=.019)=>rod(P,h,a,z,r)
 const disc=(P,m,x,y,z,r,d=.05)=>{let k=c(P,m,x,y,z,r,d);k.rotation.x=pi/2;return k}
 const art=(P,x,y,z,w,h,base,paint,light=false)=>b(P,surface(base,paint,light),x,y,z,w,h,.025)
 function lettering(P,x,y,z,w,h,word,bg=C,fg=A){
  art(P,x,y,z,w,h,bg,p=>{
   p.strokeStyle=fg;p.lineWidth=7;p.strokeRect(9,22,494,468)
   p.textAlign='center';p.fillStyle=fg;p.scale(1,2.4);p.font='bold 120px '+(old?'Georgia':'Arial')
   p.fillText(word,256,148,450)
  })
 }
 function leg(P,x,h,z,m=trim,r=.065){
  c(P,m,x,h/2,z,r,h,r*1.19)
  if(old)for(const y of [.105,h-.16])s(P,m,x,y,z,r*1.6,.079,r*1.6)
 }
 function bottle(P,x,y,z,i=1,k=1){
  const m=col(i),v=g(P,x,y,z);v.scale.setScalar(k)
  c(v,m,0,.195,0,.128,.39);c(v,A,0,.2,0,.13,.176);c(v,m,0,.428,0,.128,.089,.067);c(v,m,0,.52,0,.067,.133);c(v,F,0,.593,0,.073,.055)
 }
 function cup(P,x,y,z,m=A){
  c(P,m,x,y+.146,z,.116,.289,.153);c(P,B,x,y+.294,z,.134,.009);t(P,m,x+.142,y+.163,z,.075,.022,true)
 }
 function page(P,x,y,z,a=0,m=A){
  const v=g(P,x,y,z,a)
  b(v,m,0,.022,0,.52,.035,.636)
  b(v,C,0,.043,-.217,.4,.009,.054)
  for(let j=0;j<6;j++)b(v,'#776e63',-.015,.045,-.13+j*.062,.35-(j%3)*.05,.008,.012)
 }
 function book(P,x,y,z,i=0,a=.05){
  const v=g(P,x,y,z,a)
  b(v,col(i),0,.067,0,.68,.136,.505,.017);b(v,A,0,.069,.018,.659,.089,.49)
  b(v,F,0,.14,0,.321,.01,.104)
 }
 function pile(P,x,y,z,n=3){for(let j=0;j<n;j++)book(P,x,y+.146*j,z,j,rnd()*.38-.19)}
 function carton(P,x,y,z,i=0,w=.36,h=.59){
  b(P,col(i),x,y+h/2,z,w,h,w*.65,.014);b(P,A,x,y+.57*h,z+w*.328,w*.84,h*.27,.01)
  disc(P,col(i+2),x,y+.58*h,z+w*.35,w*.104,.01)
  b(P,U,x,y+h*.17,z+w*.34,w*.82,.026,.018)
 }
 function wheel(P,x,y,z,r,n=14){
  t(P,ink,x,y,z,r,.047,true);t(P,steel,x,y,z,r-.047,.017,true)
  for(let i=0;i<n;i++)line(P,steel,[x,y,z],[x+r*Math.cos(2*pi*i/n),y+r*Math.sin(2*pi*i/n),z],.012)
  disc(P,F,x,y,z,.081,.117)
 }
 function lamp(P,x,y,z){
  c(P,F,x,y+.044,z,.187,.083);c(P,F,x,y+.386,z,.028,.705)
  if(old){c(P,A,x,y+.754,z,.07,.466);s(P,lit,x,y+1.061,z,.049,.113,.05)}
  else {s(P,lit,x,y+.752,z,.117);c(P,col(1),x,y+.928,z,.326,.411,.167)}
 }
 function stand(P,h=1.2,w=2.16,d=1.35,m=timber){
  b(P,m,0,h-.071,0,w,.142,d,.046)
  for(const k of sides)for(const j of sides)leg(P,k*(w/2-.155),h-.127,j*(d/2-.122),old?D:trim)
 }
 function chest(P,h=1.25,w=2.11,d=1.34,n=3){
  b(P,trim,0,h/2,0,w-.05,h-.105,d-.097,.035)
  b(P,timber,0,h-.061,0,w,.122,d,.037)
  for(let i=0;i<n;i++){
   const y=.079+(i+.5)*(h-.23)/n
   b(P,timber,0,y,d/2,w-.162,(h-.25)/n-.025,.088,.026)
   for(const k of sides)disc(P,old?F:steel,k*w*.245,y,d/2+.069,.045,.084)
  }
 }
 // Different wall structures: bay, draped sash, storefront, workshop,
 // open canopy or a darkened performance room.
 const outdoor=style==='e', dark=style==='f', tile=outdoor||['Kitchen','Salon','General','Electronics'].includes(q.kind)
 L.rotation.y=pi/2
 b(X,trim,0,-.235,0,8.22,.408,8.22,.069)
 for(const k of sides){b(X,U,0,-.187,k*4.105,8.16,.046,.02);b(X,U,k*4.105,-.187,0,.02,.046,8.16)}
 if(tile)for(let i=0;i<10;i++)for(let j=0;j<10;j++)b(X,(i+j)%2?W:outdoor?'#cbb89e':Z,(i-4.5)*.812,-.024,(j-4.5)*.812,.803,.065,.803)
 else{
  for(let i=0;i<22;i++)b(X,modern?(i%3?'#d7b692':'#cda987'):i%3?O:'#ae7244',0,-.02,(i-10.5)*.37,8.13,.054,.366)
  if(!['Workshop','Transport','Laboratory'].includes(q.kind))rug(X,(q.seed%3-1)*.63,.55,4.98,4.07,[dark?V:C,old?'#f1d596':W])
 }
 const wallpaper=surface(dark?'#373042':W,p=>{
  for(let i=-1;i<17;i++)for(let j=0;j<8;j++){
   const x=i*32,y=j*64;p.fillStyle=dark?C:Z;p.globalAlpha=style==='d'?.55:.28
   if(style==='d'){p.strokeStyle='#604a39';p.lineWidth=1.35;p.strokeRect(x+j%2*16,y,32,64)}
   else if(old){p.beginPath();p.ellipse(x,y+29,7,18,0,0,pi*2);p.fill();p.fillRect(x+14,y,2,64);p.fillStyle=U;p.fillRect(x-2,y+24,4,10)}
   else if(modern){p.fillRect(x,y,1,64);if(q.seed%2)p.fillRect(x,y,32,1)}
   else{p.beginPath();p.arc(x,y+20,13,0,pi);p.fill();p.fillRect(x-1,y+19,2,45)}
  }
 })
 for(const wall of [L,R]){
  if(outdoor&&wall===L)continue
  b(wall,wallpaper,0,2.221,-4,8.12,4.44,.169)
  b(wall,dark?V:old?O:Z,0,.656,-3.893,8.04,1.31,.069)
  for(let i=-5;i<=5;i++)b(wall,trim,i*.77,.663,-3.839,.05,1.3,.065)
  for(const y of [.092,1.32,4.384])b(wall,trim,0,y,-3.836,8.145,.129,.194)
  b(wall,U,0,4.258,-3.855,8.11,.034,.102)
  for(const k of sides)b(wall,trim,k*3.949,2.21,-3.87,.145,4.48,.211)
 }
 const flip=q.seed%2===0&&!outdoor&&!dark, windowWall=flip?R:L, pictureWall=flip?L:R
 function drape(P,x,y,z,h,w){
  for(let i=0;i<8;i++)c(P,i%2?C:V,x+(i-3.5)*w/8,y,z+.036*(i%2),w/11,h,w/12)
  b(P,F,x,y-.22*h,z+.105,w+.04,.069,.06)
 }
 if(!outdoor){
  const wide=style==='c'?6.09:style==='b'?3.69:4.81
  const off=(q.seed%3-1)*.53
  const sky=surface('#b8d3dd',p=>windowLandscape(p,dark?2005:Y,rnd),true)
  framed(windowWall,off,2.82,-3.756,wide,2.442,sky,trim)
  for(let i=0;i<=4;i++)b(windowWall,trim,off+wide*(i/4-.5),2.824,-3.662,.066,2.44,.091)
  for(const y of [1.57,3.22,4.06])b(windowWall,trim,off,y,-3.66,wide+.177,.077,.114)
  b(windowWall,trim,off,1.536,-3.57,wide+.28,.108,.354)
  if(style==='b'||dark||style==='a')for(const k of sides)drape(windowWall,off+k*(wide/2-.106),2.748,-3.47,2.836,dark?1.17:.674)
  if(style==='d')for(let i=0;i<5;i++)b(windowWall,steel,off,4.01-i*.12,-3.54,wide,.059,.121).rotation.x=.32
 }else{
  for(let i=0;i<19;i++){
   const x=(i-9)*.423
   b(R,i%2?A:C,x,4.189,-2.99,.425,.075,1.853).rotation.x=.211
   b(R,i%2?A:C,x,3.867,-2.091,.425,.295,.079,.036)
  }
  for(const k of sides)c(R,trim,k*3.82,1.973,-2.096,.048,3.946)
 }
 const shop={Fashion:'ATELIER',Office:'OFFICE',General:'GOODS',Transport:'SERVICE',Music:'SOUND',Electronics:'ELECTRIC',Broadcast:'STUDIO',Toys:'TOYS',Education:'STUDY',Sports:'CLUB',Cinema:'CINEMA',Entertainment:'PLAY',Social:'CLUB',Salon:'SALON',Photography:'PHOTO',Stationery:'PAPER',Workshop:'WORKS',Laboratory:'LAB'}
 if(shop[q.kind]&&(style==='c'||style==='d'||outdoor||dark)){
  lettering(pictureWall,0,3.798,-3.702,4.111,.754,shop[q.kind],dark?V:C)
  b(pictureWall,U,0,3.355,-3.714,4.264,.05,.08)
 }
 // A setting has its own architectural vocabulary, independent of its palette.
 const wall=pictureWall
 if(q.kind==='Broadcast'||q.kind==='Music'){
  for(let i=-11;i<=11;i++)b(wall,i%2?D:V,i*.329,2.42,-3.714,.249,1.928,.109)
  for(let j=-1;j<=1;j++){
   const x=j*2.287
   b(wall,trim,x,2.486,-3.615,1.714,1.696,.084)
   disc(wall,ink,x,2.485,-3.542,.726)
   for(const r of [.487,.531,.577,.614])t(wall,'#534858',x,2.485,-3.503,r,.009,true)
   disc(wall,col(j+3),x,2.485,-3.491,.232)
   disc(wall,A,x,2.485,-3.46,.041)
  }
 }else if(['Office','Education','Laboratory','Workshop'].includes(q.kind)){
  // Pinned reference sheets, a wall clock and drafting notes.
  b(wall,trim,-.451,2.447,-3.718,4.438,1.774,.068)
  b(wall,'#a97143',-.451,2.447,-3.673,4.311,1.649,.039)
  for(let j=0;j<9;j++){
   const x=-2.254+j%5*.837+.157*rnd(),y=2.026+Math.floor(j/5)*.773
   const h=g(wall,x,y,-3.612);h.rotation.z=rnd()*.32-.16
   b(h,j%3?A:W,0,0,0,.543,.678,.022);s(h,C,0,.272,.024,.042)
   for(let i=0;i<5;i++)b(h,j%2?B:V,0,.16-i*.076,.017,.314+rnd()*.105,.013,.008)
  }
  disc(wall,trim,2.666,2.61,-3.626,.638,.16);disc(wall,A,2.666,2.61,-3.536,.557)
  for(let i=0;i<12;i++)disc(wall,B,2.666+.461*Math.sin(i*pi/6),2.61+.461*Math.cos(i*pi/6),-3.499,.024,.014)
  line(wall,B,[2.399,2.873,-3.462],[2.666,2.61,-3.462],.027);line(wall,B,[2.666,2.61,-3.462],[2.969,2.737,-3.462],.022)
 }else if(q.kind==='Kitchen'||q.kind==='General'||q.kind==='Social'||q.kind==='Salon'){
  for(let i=0;i<2;i++){
   const y=2.041+i*.812
   b(wall,trim,0,y,-3.601,7.506,.084,.519)
   for(let j=0;j<17;j++){
    const x=(j-8)*.417
    if(rnd()>.8)continue
    if(q.kind==='Salon'||j%3===0)bottle(wall,x,y+.043,-3.565,i+j,.671+rnd()*.452)
    else if(j%2)cup(wall,x,y+.043,-3.571,j%3?A:U)
    else for(let k=0;k<4;k++)c(wall,k%2?A:Z,x,y+.089+k*.069,-3.573,.181,.067,.21)
   }
  }
 }else if(q.kind==='Transport'){
  b(R,V,0,2.509,-3.68,7.897,1.671,.071)
  for(let j=0;j<7;j++){
   const x=(j-3)*1.015
   b(R,glass,x,2.55,-3.611,.915,1.157,.036)
   b(R,A,x,2.54,-3.582,.894,.054,.026)
   b(R,trim,x+.412,2.44,-3.559,.035,1.43,.047)
  }
  for(let i=0;i<9;i++)b(X,i%2?U:A,(i-4)*.851,.021,3.81,.791,.026,.146)
 }else if(q.kind==='Fashion'&&old){
  for(const j of [-1,0,1]){
   const x=j*2.237
   b(wall,D,x,2.591,-3.692,1.481,1.606,.067)
   b(wall,C,x,2.591,-3.644,1.347,1.493,.048)
   disc(wall,F,x,2.61,-3.602,.61);disc(wall,W,x,2.61,-3.568,.549)
   s(wall,B,x,2.783,-3.518,.224,.267,.043)
   s(wall,B,x+.19,2.88,-3.511,.115,.123,.048)
   s(wall,B,x,2.383,-3.523,.346,.197,.052)
   b(wall,B,x-.017,2.582,-3.504,.13,.164,.056)
   s(wall,B,x-.213,2.746,-3.506,.091,.05,.042)
  }
 }else if(q.kind==='Electronics'||q.kind==='Entertainment'){
  for(let j=0;j<4;j++){
   const x=(j-1.5)*1.864
   b(wall,trim,x,2.398,-3.732,1.782,1.538,.118)
   for(let v=0;v<2;v++)for(let u=0;u<5;u++)carton(wall,x+(u-2)*.321,1.714+v*.649,-3.526,j+v,.286,.513)
   for(let i=0;i<=2;i++)b(wall,Z,x,1.671+i*.648,-3.501,1.834,.06,.38)
  }
 }else for(const j of [-1,0,1]){
  const h=shop[q.kind]&&(style==='c'||style==='d'||outdoor||dark)?1.251:1.956
  const m=surface(A,p=>{
   const i=q.seed+j
   p.fillStyle=col(i);p.fillRect(20,20,472,472);p.fillStyle=U;p.beginPath();p.arc(160+i%3*86,148,87,0,2*pi);p.fill()
   if(old||i%3===0){for(let n=0;n<3;n++){p.fillStyle=[Z,V,C][n];p.beginPath();p.moveTo(20,485);p.lineTo(20,207+n*61);p.lineTo(113+(i+n)%4*74,122+n*91);p.lineTo(492,251+n*58);p.lineTo(492,485);p.fill()}}
   else for(let n=0;n<6;n++){p.strokeStyle=[W,V,U][n%3];p.lineWidth=18;p.beginPath();p.arc(258,269,n*31+35,i,i+4.12);p.stroke()}
   p.fillStyle=A;p.fillRect(86,423,341,13);p.fillRect(151,451,207,5)
  })
  framed(pictureWall,j*2.201,2.414+(h>1.6?.46:0),-3.754,1.39,h,m,trim)
 }
 if(!outdoor){
  const n=style==='d'?2:1
  for(let i=0;i<n;i++){
   const x=(i-(n-1)/2)*4.82,z=-.697
   c(X,B,x,4.131,z,.018,.818)
   if(Y<1900){for(let j=0;j<4;j++)line(X,F,[0,3.772,z],[.365*Math.sin(j*pi/2),3.778,z+.365*Math.cos(j*pi/2)]);t(X,F,x,3.778,z,.37,.032);for(let j=0;j<4;j++){const u=x+.365*Math.sin(j*pi/2),v=z+.365*Math.cos(j*pi/2);c(X,A,u,3.859,v,.041,.235);s(X,lit,u,4.03,v,.046,.094,.046)}}
   else{c(X,C,x,3.797,z,.451,.306,.121);s(X,lit,x,3.633,z,.216,.136,.216)}
  }
 }
 const anchors=[]
 function furnish(token,index){
  const [pos,kind]=token, id=token.slice(2),row=Math.floor(+pos/3),column=+pos%3
  let a=column===0&&row>0?pi/2:0
  if(row===0&&column===0)a=.585
  if(['chair','case','crate','trunk','barrel','hat','parcels','music','cycle','ford','camera','studio','bear'].includes(id)||+pos===4)a=(q.seed%5-2)*.158+.264
  if(row===2&&column!==0)a=.17*(q.seed%3-1)
  if(id==='ford')a=.34
  const base=g(X,(column-1)*2.611,.056,(row-1)*2.57,a)
  // Push backdrop furniture up against the wall; leave room for chairs.
  if(row===0&&column!==0&&kind==='f'&&!['bed','drums','plant','kiosk'].includes(id))base.position.z-=.493
  if(column===0&&row!==0&&kind==='f'&&!['ford','drums','sofa','kiosk'].includes(id))base.position.x-=.423
  if(kind==='f'&&['door','board','screen','mirror','curtain'].includes(id)&&row===0&&column>0)base.position.z-=.235
  if(index===0&&+pos===4)base.rotation.y=.18+(q.seed%4)*.164
  if(kind==='l'&&row===2)base.rotation.y+=.212
  const H={f:0,d:1.231,k:1.393,l:.66,p:1.44,t:1.108,w:1.29}[kind]
  if(kind==='k')chest(base,H,2.264,1.46)
  if(kind==='d'||kind==='w'||kind==='l'){
   stand(base,H,kind==='w'?2.35:2.141,kind==='w'?1.61:1.39,kind==='w'?O:timber)
   if(kind==='w'){b(base,trim,0,.308,0,2.124,.08,1.244);pile(base,-.46,.356,0,2);b(base,C,.54,.543,0,.651,.377,.721,.026);b(base,A,.54,.56,.366,.298,.108,.018)}
   if(kind==='d'){b(base,timber,0,H-.261,.075,1.794,.25,1.141);disc(base,F,0,H-.264,.663,.046)}
  }
  if(kind==='p'||kind==='t'){c(base,trim,0,H*.5,0,kind==='p'?.639:.147,H);c(base,trim,0,.079,0,.694,.141);c(base,timber,0,H-.07,0,kind==='p'?.923:1.127,.14);t(base,U,0,H-.083,0,kind==='p'?.921:1.122,.018)}
  const P=g(base,0,H,0)
  if(index<3){
   let y=H+(H? .43 :1.5)
   if(['pink','lp','deskphone','mobile','lowbook','tablet','hand','floppy','buds','word','triple','clip','charge','map','spinner','dual','train','smart','mp3','choc','cars'].includes(id))y=H+.23
   anchors.push(base.localToWorld(new T.Vector3(0,y,0)).toArray())
  }
  const signs=[-1,1], inSet=str=>str.split(' ').includes(id)

  // Lathed garments: ring radii, different front/back volume and waist seams.
  if(inSet('column flare puff balloon slope hoop half bustle shelf sbend hobble drop bias utility full circle mini glitter')){
   const waist=inSet('column flare')?2.366:inSet('drop')?1.594:2.014
   const hem=inSet('mini')?1.376:inSet('utility circle drop')?.975:inSet('full')?.599:.277
   const radius=({column:.477,flare:.713,puff:.717,balloon:.912,slope:.94,hoop:1.046,half:.96,bustle:.849,shelf:.781,sbend:.755,hobble:.369,drop:.52,bias:.747,utility:.592,full:1.032,circle:1.034,mini:.609,glitter:.944})[id]
   const m=id==='column'?A:id==='glitter'?U:inSet('slope puff bias')?V:C
   const rear=inSet('half bustle shelf sbend'),cage=inSet('hoop half')
   c(P,D,0,.056,0,.413,.112);c(P,F,0,1.565,0,.042,3.12);s(P,F,0,3.236,0,.087)
   const profile=[]
   for(let j=0;j<=10;j++){
    const u=j/10, r=.302+(radius-.302)*(id==='bias'?u**2.86:id==='hobble'?Math.sin(u*pi)*1.18+u:id==='balloon'||id==='hoop'?Math.sin(u*1.51):u**.798)
    const y=waist+(hem-waist)*u,z=rear?-Math.sin(u*2)*.308:0
    profile.push([r,y,z])
    if(j&&(!cage||j%2===0)){
     const [r0,y0,z0]=profile[j-1]
     if(!cage)c(P,m,0,(y+y0)/2,(z+z0)/2,r,y0-y+.009,r0).scale.z=.81
     if(cage||j===10||j===9||inSet('bustle shelf')&&j%2===0)t(P,cage?F:U,0,y,z,r,.021).scale.y=.816
    }
   }
   for(let k=0;k<16;k++){
    const a=k*pi/8,points=profile.filter((v,j)=>j%2===0).map(([r,y,z])=>[r*Math.sin(a),y,z+.81*r*Math.cos(a)])
    if(cage||k%2===0)wire(P,cage?A:id==='glitter'?lit:m,points,cage?.015:.011)
   }
   if(rear)for(let j=0;j<4;j++)s(P,m,0,waist-.171-j*.184,-.494-(id==='shelf'?.237:.077),.512,.206,.334)
   c(P,m,0,(waist+2.872)/2,0,.313,2.876-waist,.471).scale.z=.74
   s(P,m,0,2.846,0,.54,.215,.312);c(P,A,0,3.029,0,.166,.131)
   for(const k of signs){
    const p=id==='balloon'?.437:id==='puff'?.319:inSet('slope column flare')?.207:.139
    s(P,m,k*.492,2.743,0,p,p+.085,p)
    if(!inSet('drop mini circle glitter bias column flare'))c(P,m,k*.551,2.444,0,.105,.701,.16).rotation.z=k*.107
   }
   c(P,U,0,waist,.002,.334,.102,.346).scale.z=.8
   for(let j=0;j<4;j++)s(P,F,0,2.811-j*.104,.337-j*.017,.028)
   if(id==='column'){b(P,C,-.394,2.383,.248,.215,1.287,.097,.04);for(let j=0;j<4;j++)b(P,U,-.394,1.826+j*.074,.301,.213,.021,.015)}
   return
  }
  if(inSet('wash wide skinny baggy bells denim low cinch jean plaid shirt suit jacket wrap charm')){
   const trouser=!inSet('plaid shirt suit jacket wrap charm'),n=trouser&&id==='wide'?2:1
   for(const k of signs){b(P,trim,k*1.03,.074,0,.139,.144,.949);c(P,old?F:steel,k*1.03,1.684,0,.044,3.328)}
   line(P,old?F:steel,[-1.066,3.327,0],[1.066,3.327,0],.049)
   if(id==='wrap'){
    for(let i=0;i<15;i++){const x=(i-7)*.118;b(P,i%3===0?V:C,x,2.167,.041*Math.cos(i),.129,2.36,.151,.036);for(let j=0;j<3;j++)b(P,U,x,1.08+j*.129,.121,.112,.047,.022);c(P,C,x,.917,0,.022,.175)}
    return
   }
   for(let j=0;j<n;j++){
    const h=g(P,n>1?j-.5:0,3.045,0)
    t(h,F,0,.19,0,.123,.018,true)
    for(const k of signs)line(h,O,[0,.101,0],[k*.584,-.161,0],.035)
    line(h,O,[-.58,-.161,0],[.58,-.161,0],.039)
    if(trouser){
     const denim=id==='wash'?'#89a7bd':id==='jean'||j?'#2d425a':'#425f85'
     const wide=inSet('baggy cinch wide'),w=wide?.501:id==='skinny'?.289:.376
     if(n===2)h.scale.x=.821
     const top=id==='low'?-.355:-.23
     b(h,denim,0,top,0,wide?1.123:.932,.473,.201,.069)
     for(const k of signs){
      const v=g(h,k*(wide?.274:.211),top-.136,0);v.rotation.z=k*(inSet('bells low')?.078:.016)
      const bell=inSet('bells low'),low=bell?.646:w
      b(v,denim,0,-.481,0,w+.05,.983,.168,.055)
      for(let u=0;u<7;u++)b(v,denim,0,-1.012-u*.151,0,w+(low-w)*u/6,.17,.163,.021)
      b(v,'#91a5b5',0,-1.986,0,low,.064,.17)
      b(v,'#334e71',0,.049,.105,w*.716,.299,.037,.019)
      line(v,U,[-w*.311,.105,.129],[0,.031,.13],.011);line(v,U,[0,.031,.13],[w*.311,.105,.13],.011)
      for(let j=0;j<2;j++)line(v,'#a9bed2',[k*(w/2-.026-j*.025),-.163,.091],[k*(w/2-.026-j*.025),-.932,.091],.005)
      if(id==='jean')for(const z of signs)s(v,F,z*.104,.167,.134,.032)
      if(id==='wash')for(let i=0;i<43;i++)s(v,'#bdced3',rnd()*.29-.145,-.152-rnd()*1.734,.085,rnd()*.065+.013,rnd()*.05+.023,.006)
      if(id==='cinch'){b(v,B,k*.121,.285,.117,.399,.108,.043);b(v,F,k*.128,.286,.149,.113,.151,.021);b(v,B,k*.128,.286,.161,.066,.097,.013)}
     }
     b(h,U,.19,top+.158,.112,.214,.12,.025)
    }else if(id==='charm'){
     for(const k of signs){const v=g(h,k*.491,-1.072,0);t(v,D,0,.485,0,.411,.052,true);b(v,k<0?V:C,0,0,0,.903,.746,.46,.111);b(v,F,0,.135,.24,.133,.179,.046)
      for(let i=0;i<2;i++){const w=g(v,.224-i*.404,.212,.322);line(w,F,[0,.342,0],[0,.066,0]);s(w,i?Z:U,0,-.092,0,.159,.196,.13);s(w,i?Z:U,0,.042,0,.197,.159,.15);for(const a of signs){s(w,B,a*.07,.073,.133,.024);s(w,i?Z:U,a*.135,.155,0,.067)}}}
    }else{
     const m=id==='plaid'?surface('#a43337',p=>{for(let i=0;i<6;i++){p.fillStyle='#172936aa';p.fillRect(i*96,0,41,512);p.fillRect(0,i*96,512,41);p.fillStyle='#ffe39f';p.fillRect(i*96+52,0,5,512);p.fillRect(0,i*96+52,512,5)}}):id==='shirt'?A:id==='suit'?C:'#343545'
     b(h,m,0,-.938,0,1.119,1.66,.418,.134)
     for(const k of signs){b(h,m,k*.678,-.874,0,id==='suit'?.438:.349,1.484,.39,.11).rotation.z=k*.183;b(h,A,k*.172,-.351,.237,.229,.54,.087).rotation.z=k*-.524;b(h,m,k*.292,-1.271,.221,.347,.27,.047)}
     for(let j=0;j<6;j++)s(h,F,0,-.517-j*.201,.227,.037)
    }
   }
   return
  }
  if(inSet('pink boots white train foam')){
   for(const k of signs){
    const h=g(P,k*.371,0,.09*k,.19*k+.207),heel=id==='white'?.883:id==='boots'?.506:id==='train'?.366:.055,m=({pink:'#d58083',boots:D,white:porcelain,train:C,foam:U})[id]
    b(h,id==='train'?A:B,0,.073,0,.559,.12,1.036,.059);b(h,m,0,.196,0,.566,.226,1.05,.108);s(h,m,0,.198,.383,.275,.109,.213)
    c(h,m,0,.292+heel/2,-.226,.254,heel,.232)
    c(h,B,0,.298+heel,-.226,.187,.018)
    if(id==='foam'){for(let i=0;i<8;i++)s(h,D,(i%4-1.5)*.095,.307,.188+.112*Math.floor(i/4),.026,.009,.026);t(h,m,0,.349,-.209,.237,.038,true)}
    else if(id==='pink'){s(h,U,0,.308,.23,.149,.07,.064);s(h,C,0,.344,.235,.046)}
    else for(let i=0;i<5;i++)line(h,id==='white'?steel:A,[-.154,.27+i*.073,.227-i*.054],[.154,.291+i*.073,.227-i*.054],.02)
   }return
  }
  if(inSet('knot bob hat')){
   if(kind==='f'){c(P,D,0,.055,0,.433,.111);c(P,O,0,.814,0,.051,1.573)}
   const h=g(P,0,kind==='f'?1.533:0,0,.29)
   c(h,F,0,.128,0,.23,.252,.125);s(h,'#d89e72',0,.67,0,.369,.492,.362)
   s(h,B,0,.809,-.109,.441,.491,.365)
   for(const k of signs){s(h,B,k*.393,.712,.083,.129,.344,.216);s(h,B,k*.139,.701,.344,.029);s(h,F,k*.358,.501,.219,.048)}
   if(id==='knot')for(let i=0;i<5;i++){t(h,D,(i-2)*.102,1.336,0,.2,.084,true).rotation.y=i*.388;s(h,D,.339*Math.sin(i*2),1,.246,.138)}
   else{c(h,C,0,1.131,0,.475,.406,.326);c(h,U,0,1.018,0,.482,.069);c(h,C,0,.975,0,.569,.064)}
   return
  }
  if(id==='cycle'||id==='ford'){
   const car=id==='ford';P.scale.setScalar(car?.87:.72)
   for(const k of signs)for(const z of car?[-.741,.741]:[0])wheel(P,k*1.055,.631,z,.587)
   if(car){
    b(P,B,0,.764,0,3.367,.243,1.414,.094);b(P,C,.949,1.16,0,1.228,.769,1.278,.167)
    b(P,C,-.756,1.026,0,1.944,.57,1.511,.142);b(P,B,-1.481,1.497,0,.228,.566,1.492,.097)
    b(P,B,-.793,1.314,0,1.055,.141,1.399,.066);b(P,F,1.588,1.166,0,.048,.654,1.041)
    for(let j=0;j<9;j++)b(P,ink,1.619,1.178,(j-4)*.109,.026,.524,.042)
    for(const k of signs){s(P,lit,1.533,1.419,k*.609,.152);for(const x of [-1.551,.209])line(P,B,[x,1.253,k*.7],[x,2.437,k*.7],.039)
     b(P,ink,0,.68,k*.874,.984,.101,.435);for(let j=0;j<7;j++)b(P,F,.778+.093*j,1.177,k*.649,.028,.286,.019)}
    b(P,B,-.682,2.446,0,2.111,.144,1.728,.066);t(P,B,.032,1.713,.33,.27,.028,true).rotation.y=pi/2
   }else{
    for(const [a,z] of [[[-1.055,.631],[-.279,1.565]],[[-1.055,.631],[0,.467]],[[0,.467],[.767,1.378]],[[0,.467],[-.326,1.669]],[[1.055,.631],[.704,1.855]]])line(P,C,[...a,0],[...z,0],.046)
    s(P,B,-.322,1.676,0,.297,.075,.139);line(P,B,[.704,1.85,-.344],[.704,1.85,.344],.042);t(P,F,0,.467,.071,.204,.033,true)
   }return
  }

  function keys(v,x,y,z,n=11,rows=4,w=1.16,m=A){
   b(v,m,x,y,z,w,.083,.462,.031)
   for(let j=0;j<rows;j++)for(let i=0;i<n;i++)b(v,i%5?steel:Z,x+(i-(n-1)/2)*(w-.066)/n,y+.054,z+.098*(j-(rows-1)/2),w/n*.783,.039,.076)
  }
  function tripod(v,y){
   for(let i=0;i<3;i++)line(v,old?D:steel,[0,y,0],[.728*Math.sin(i*2*pi/3),0,.728*Math.cos(i*2*pi/3)],.054)
   c(v,B,0,y,0,.239,.19)
  }
  function horn(v,x,y,z,r){
   const a=g(v,x,y,z,-.098);a.rotation.x=-.32
   for(let j=0;j<7;j++)c(a,F,0,0,j*.101,.069+r*(j/7)**2,.107,.069+r*((j+1)/7)**2).rotation.x=pi/2
   for(let j=0;j<6;j++)disc(a,['#925326','#78421f','#653519','#502815','#3b2113','#201508'][j],0,0,.674+j*.006,(r+.045)*(1-j*.153),.011);t(a,U,0,0,.673,r+.062,.029,true)
  }
  function vinyl(v,x,y,z,r=.41){c(v,ink,x,y,z,r,.035);c(v,U,x,y+.024,z,r*.301,.019);c(v,steel,x,y+.047,z,.026,.073)}
  function cassette(v,x,y,z,k=1){
   const a=g(v,x,y,z,.16);a.scale.setScalar(k);b(a,ink,0,.051,0,.688,.104,.438,.025);b(a,A,0,.106,-.033,.598,.013,.267)
   for(const u of signs)c(a,B,u*.151,.122,-.029,.066,.021)
   b(a,C,0,.121,.129,.471,.012,.044)
  }
  function display(v,x,y,z,w,h,mode){
   const base=['ibm','home','scope'].includes(mode)?'#102829':mode==='mac'?'#eeeddb':mode==='woodtv'?'#818988':mode==='color'?'#364859':'#20497e'
   art(v,x,y,z,w,h,base,p=>{
    const rect=(m,x,y,w,h)=>{p.fillStyle=m;p.fillRect(x,y,w,h)}
    if(mode==='woodtv'||mode==='color'){
     for(let j=0;j<8;j++)rect(mode==='color'?['#eeeac5','#e2b23c','#67c4ae','#50905d','#c35e78','#c5473a','#44599b','#262d3d'][j]:'hsl(45,6%,'+(86-j*10)+'%)',j*64,0,64,512)
     rect('#111c',0,392,512,120);rect('#eeecdb',150,442,212,16)
    }else if(mode==='ibm'||mode==='home'){
     for(let j=0;j<13;j++)for(let i=0;i<5;i++)rect('#86e697',25+i*92,29+j*34,21+Math.floor(rnd()*54),9)
     rect('#dfffbc',25,475,24,21)
    }else if(mode==='coin'||mode==='hand'||mode==='dual'){
     rect('#273033',0,0,512,512)
     for(let j=0;j<4;j++)for(let i=0;i<7;i++)rect(mode==='hand'?'#91aa68':palette[(i+j)%7],20+i*69,48+j*46,56,31)
     rect('#f5cd64',115,426,156,24);rect('#dbf49a',216,331,28,28)
    }else if(mode==='word'){
     rect('#fffcf2',0,0,512,512)
     for(let i=0;i<5;i++)for(let j=0;j<6;j++)rect(j>=4?'#edece0':j===3||j===2&&i!==2?'#679664':i===1?'#c1a740':'#85929c',37+i*90,23+j*79,78,67)
    }else if(mode==='map'){
     rect('#9ec187',0,0,512,512);p.save();p.rotate(.26)
     for(let j=0;j<5;j++){rect('#fff4d7',-50,45+j*116,760,23);rect('#fff4d7',82+j*135,-180,22,730)}p.restore()
     for(const i of [0,1,2]){p.fillStyle=['#c04e32','#3269bc','#98245c'][i];p.beginPath();p.arc(129+i*114,148+i%2*191,32,0,2*pi);p.fill()}
    }else if(['smart','tablet','slim','flat','hybrid','console','video'].includes(mode)){
     for(let j=0;j<4;j++)for(let i=0;i<4;i++)rect(palette[(i*3+j)%7],29+i*122,37+j*112,89,81)
     rect('#fff',146,481,223,8)
    }else{
     const mono=mode==='mac',bg=mono?'#292929':mode==='profile'?'#c26199':'#2962ae'
     rect(bg,0,0,512,44);rect('#f4f2e8',42,81,427,363);rect(bg,49,89,413,35)
     for(let j=0;j<6;j++){rect(mono?'#444':col(j),72,149+j*48,37,30);rect(mono?'#444':'#83a9bb',132,152+j*48,236-(j%3)*28,14)}
     if(mode==='chat'||mode==='imac') {rect('#e6e6ff',283,29,213,394);rect('#4056ad',289,36,201,41);for(let j=0;j<9;j++){rect('#43b957',301,97+j*34,19,19);rect('#5273a1',332,99+j*34,116,11)}}
     if(mode==='profile'){rect('#fa81aa',66,148,153,141);rect('#d9a349',103,179,79,77)}
    }
   },true)
  }
  if(inSet('plate portraits card post serial poster posters paper pattern phonepad mapbook musicbook ink')){
   if(inSet('plate portraits card post')){
    for(let i=0;i<3;i++){
     const v=g(P,(i-1)*.678,.014,i===1?-.18:.096,(1-i)*.251);v.rotation.x=-.137
     b(v,id==='plate'?D:A,0,.43,0,.604,.838,.07,.026)
     if(inSet('card post')){for(let j=0;j<8;j++)for(const k of signs)s(v,U,k*.258,.085+j*.099,.043,.025)
      for(let j=0;j<7;j++)disc(v,j%2?C:green,.132*Math.sin(j),.421+.143*Math.cos(j),.049,.089,.019);disc(v,F,0,.421,.068,.097,.024)}
     else{disc(v,F,0,.46,.047,.268,.026);disc(v,'#a48562',0,.46,.068,.236,.017);s(v,B,0,.508,.092,.103,.118,.022);s(v,B,0,.346,.092,.154,.065,.026)}
     if(id==='plate')b(v,D,0,.023,.222,.601,.046,.505)
    }
    page(P,0,.01,.306,.15)
   }else if(id==='serial'){for(let j=0;j<3;j++)pile(P,(j-1)*.684,0,0,3+j)}
   else{page(P,-.174,0,.09,-.22);page(P,.123,.041,.017,.13);pile(P,.684,0,-.28,2)
    if(id==='ink'){c(P,B,-.651,.114,-.295,.122,.228);line(P,F,[-.67,.125,-.29],[-.381,.633,-.377]);s(P,A,-.383,.639,-.374,.066,.311,.023).rotation.z=-.564;lamp(P,.882,0,.381)}
    else {for(let i=0;i<4;i++)line(P,col(i),[-.933+i*.094,.028,.31],[-.903+i*.094,.028,-.28],.021);b(P,F,.344,.164,.042,.063,.038,.973).rotation.y=.685}}
   return
  }
  if(inSet('camera studio film boxcam brownie pocket')){
   const big=inSet('camera studio'),film=id==='film',v=g(P,0,0,0,big?.32:-.09)
   if(big)tripod(v,1.804)
   const w=g(v,0,big?2.281:film?.546:.434,0)
   if(!big&&!film){v.scale.setScalar(.836);v.position.x=-.168;page(P,.667,0,.039,-.266);pile(P,.709,.045,-.261,2)}
   b(w,id==='studio'?steel:id==='camera'?D:ink,0,0,-.132,big?1.168:.969,big?.947:.811,.849,.068)
   if(inSet('camera pocket'))for(let j=0;j<6;j++)b(w,j%2?B:'#503326',0,0,.307+j*.062,.811-j*.026,.707-j*.02,.067)
   const z=inSet('camera pocket')?.71:.317
   disc(w,F,0,0,z,.278,.175);disc(w,ink,0,0,z+.107,.213,.093);disc(w,'#426887',0,0,z+.16,.134,.031)
   b(w,F,-.32,.274,.307,.139,.137,.048);wire(w,B,[[-.319,.39,0],[-.23,.524,0],[.231,.524,0],[.329,.39,0]],.035)
   if(film){for(const k of signs){disc(w,B,k*.495,.718,0,.471,.169);disc(w,steel,k*.495,.718,.096,.411,.056);for(let j=0;j<5;j++)disc(w,B,k*.495+.254*Math.sin(j*pi*.4),.718+.254*Math.cos(j*pi*.4),.134,.106,.014)}b(w,D,0,-.448,0,1.419,.186,.91)}
   if(id==='studio'){b(w,B,0,.604,-.317,.58,.288,.517);for(const k of signs)disc(w,B,k*.319,.179,.411,.127,.309);wire(P,B,[[0,2.11,-.58],[.69,.917,-.792],[.781,.035,-.426],[.513,.029,.791]],.032)}
   return
  }
  if(id==='sewing'){
   stand(P,1.227,2.149,1.144,O)
   for(const k of signs)line(P,B,[k*.869,.092,.399],[k*.869,1.162,-.428],.054)
   b(P,B,0,.197,0,.919,.071,.588).rotation.x=.267
   const h=g(P,0,1.236,0)
   b(h,B,0,.069,0,1.811,.131,.766,.046);b(h,B,.481,.483,0,.314,.907,.494,.138)
   b(h,B,-.026,.863,0,1.369,.284,.372,.126);b(h,B,-.61,.699,0,.252,.529,.339,.082)
   b(h,F,0,.844,.195,1.103,.05,.029);c(h,steel,-.619,.289,0,.018,.391)
   const v=g(h,.806,.827,0,pi/2);wheel(v,0,0,0,.337,8);wheel(v,0,-1.417,0,.461,8)
   for(const k of signs)line(v,B,[k*.339,0,0],[k*.468,-1.421,0])
   c(h,C,.206,1.133,0,.096,.25);b(h,W,-.567,.16,.285,.584,.04,.802)
   return
  }
  if(id==='type'){
   b(P,ink,0,.18,0,1.47,.352,1.075,.089);b(P,B,0,.429,-.32,1.354,.646,.489,.101)
   c(P,ink,0,.795,-.341,.138,1.692).rotation.z=pi/2
   b(P,A,0,1.034,-.437,.966,.632,.022).rotation.x=-.106
   for(let j=0;j<4;j++)b(P,B,0,.929+j*.066,-.417-j*.007,.779-j*.063,.012,.019)
   for(let i=0;i<10;i++)for(let j=0;j<3;j++)c(P,A,(i-4.5)*.131,.355+j*.061,.393-j*.153,.05,.082)
   b(P,F,0,.394,.531,.724,.049,.083);for(const k of signs)disc(P,B,k*.384,.569,-.063,.172)
   line(P,steel,[-.667,.773,-.371],[-.962,.798,.183],.031);return
  }
  if(inSet('wax horn gram crystal')){
   b(P,D,0,.191,0,1.597,.372,.973,.051)
   b(P,F,0,.33,.491,1.511,.036,.021);for(const k of [-1,0,1])disc(P,F,k*.466,.175,.512,.098,.065)
   if(id==='wax'){c(P,'#cd9062',0,.558,.166,.185,1.158).rotation.z=pi/2;for(const k of signs)b(P,F,k*.604,.529,.163,.073,.449,.224)}
   if(id==='gram'){vinyl(P,-.142,.4,.076,.428);line(P,F,[.515,.748,-.239],[.163,.451,.217],.05)}
   if(id!=='crystal'){wire(P,F,[[.46,.361,-.286],[.446,.95,-.426],[-.024,1.242,-.212]],.074);horn(P,-.029,1.241,-.23,id==='horn'?.633:.492)}
   else{for(let j=0;j<4;j++){c(P,F,(j-1.5)*.289,.547,-.176,.087,.302);s(P,'#967456',(j-1.5)*.289,.707,-.176,.091)}
    t(P,B,0,.647,.325,.476,.031,true);for(const k of signs)disc(P,ink,k*.446,.497,.317,.154,.112)}
   return
  }
  if(inSet('stand rotary deskphone')){
   const upright=id==='stand',m=id==='deskphone'?C:ink
   if(upright){c(P,B,0,.078,0,.437,.156,.309);c(P,F,0,.672,0,.116,1.158);s(P,B,0,1.293,0,.176);c(P,B,0,1.344,.196,.084,.32,.229).rotation.x=pi/2;line(P,F,[0,1.123,0],[-.369,1.123,0]);c(P,B,-.33,.875,0,.15,.528,.066)}
   else{b(P,m,0,.202,0,1.054,.407,.786,.129);const h=g(P,0,.442,.144);h.rotation.x=-.328;c(h,A,0,0,0,.31,.069);c(h,B,0,.052,0,.124,.03)
    for(let i=0;i<10;i++)c(h,m,.222*Math.sin(i*pi/5),.047,.222*Math.cos(i*pi/5),.046,.026)
    b(P,m,0,.721,-.241,1.133,.15,.222,.071);for(const k of signs)c(P,m,k*.531,.591,-.241,.208,.357,.154)}
   wire(P,B,[[-.491,upright?1.046:.636,0],[-.879,.189,.105],[-.661,.036,.532],[.127,.045,.535],[.463,.158,.127]],.026);page(P,.801,.004,-.079,.23);return
  }
  if(inSet('radio trans woodtv color woodset colorstand scope')){
   if(kind==='f'){chest(P,1.12);P.position.y+=0}
   const a=g(P,0,kind==='f'?1.12:0,0)
   if(id==='trans'){a.scale.setScalar(.619);a.position.x=-.208;line(P,steel,[.091,.732,0],[.614,1.692,0],.022);pile(P,.688,0,-.211,2)}
   const isRadio=inSet('radio trans'),m=id==='trans'?C:inSet('scope color colorstand')?ink:O
   b(a,m,0,.691,0,1.784,1.312,.881,.129)
   if(isRadio){
    b(a,W,0,.714,.455,1.628,1.046,.041)
    for(let i=0;i<12;i++)b(a,m,-.721+.081*i,.701,.491,.04,.829,.041)
    disc(a,F,.523,.911,.505,.226);disc(a,B,.523,.911,.537,.179);line(a,A,[.515,.897,.567],[.42,1.013,.567])
   }else if(id==='scope'){
    disc(a,steel,-.227,.716,.452,.562);disc(a,'#153833',-.227,.716,.492,.503)
    wire(a,'#86fa86',[[-.61,.556,.537],[-.452,.871,.537],[-.228,.767,.537],[.123,.533,.537]],.014)
    for(const k of signs){b(a,C,k*.71,.086,.594,.337,.164,.286);c(a,B,k*.71,.218,.595,.069,.146)}
   }else{
    b(a,steel,-.164,.708,.463,1.348,1.136,.151,.073)
    display(a,-.164,.708,.548,1.212,.953,inSet('color colorstand')?'color':'woodtv')
    for(const k of signs)line(a,steel,[0,1.314,-.201],[k*.586,1.952,-.196])
   }
   for(let i=0;i<2;i++)disc(a,isRadio?B:A,isRadio?.427+i*.23:.683,isRadio?.412:.52+i*.344,.559,.096,.081)
   if(id==='trans')wire(a,B,[[-.533,1.291,0],[-.491,1.626,0],[.493,1.626,0],[.583,1.291,0]],.046)
   return
  }
  if(id==='mic'){c(P,ink,0,.067,0,.384,.13);c(P,steel,0,.494,0,.046,.944);t(P,steel,0,1.178,0,.481,.041,true);disc(P,B,0,1.178,0,.348,.201)
   for(let j=-3;j<=3;j++)b(P,steel,0,1.178+j*.072,.11,.475-Math.abs(j)*.042,.037,.034)
   for(const k of signs)for(const m of signs)line(P,F,[k*.203,1.178+m*.221,0],[k*.34,1.178+m*.34,0])
   page(P,.633,0,.143,.287);cup(P,-.696,0,-.147);return}
  if(id==='reel'||id==='filmreel'){
   b(P,steel,0,.693,0,1.791,1.384,.62,.071)
   for(const k of signs){disc(P,ink,k*.437,.89,.339,.417);disc(P,A,k*.437,.89,.383,.375);for(let j=0;j<3;j++)disc(P,B,k*.437+.218*Math.cos(j*2.094),.89+.218*Math.sin(j*2.094),.42,.104);disc(P,F,k*.437,.89,.448,.068);disc(P,B,k*.678,.196,.357,.101)}
   b(P,B,0,.231,.345,.76,.239,.137);wire(P,B,[[-.773,.709,.435],[-.537,.391,.435],[.54,.391,.435],[.777,.689,.435]],.023);return
  }

  if(inSet('dj lp')){
   const n=id==='dj'?2:1
   for(let i=0;i<n;i++){
    const v=g(P,n===2?i*1.262-.631:-.254,0,0);if(n===2)v.scale.setScalar(.753)
    b(v,B,0,.127,0,1.311,.254,1.154,.045);vinyl(v,-.053,.279,0,.506)
    c(v,steel, .49,.356,-.429,.069,.18);line(v,A,[.49,.437,-.429],[.241,.371,.174],.029)
   }
   if(n===2){b(P,steel,0,.137,0,.294,.27,.913);for(let j=0;j<4;j++)b(P,B,0,.3,-.31+j*.202,.194,.068,.078)}
   else for(let j=0;j<4;j++){b(P,col(j),.695,.492,-.427+j*.107,.582,.981,.062);disc(P,U,.695,.539,-.395+j*.107,.208)}
   return
  }
  if(inSet('floppy tape disc cd vcr micro walk movies sleeves')){
   if(inSet('walk disc')){
    const v=g(P,-.25,.091,.022,.174);v.rotation.x=.693
    if(id==='walk'){b(v,'#3667a1',0,.479,0,.799,.965,.27,.063);b(v,steel,0,.569,.146,.671,.556,.041);b(v,ink,0,.527,.174,.491,.274,.042);for(const k of signs)disc(v,A,k*.13,.544,.209,.061);for(let i=0;i<4;i++)b(v,i===0?C:A,-.277+i*.164,.986,0,.108,.079,.197)}
    else{c(v,ink,0,.186,0,.519,.249);c(v,steel,0,.329,0,.495,.069);c(v,C,0,.381,0,.137,.062);b(v,B,0,.381,.301,.337,.021,.131)}
    const h=g(P,.546,.032,.137,-.238)
    wire(h,ink,[[-.31,.157,.179],[-.329,.149,-.261],[0,.146,-.439],[.348,.156,-.278],[.325,.156,.19]],.038)
    for(const k of signs)s(h,U,k*.309,.143,.193,.109,.147,.155)
    wire(P,B,[[-.547,.288,.245],[-.747,.031,.601],[.123,.031,.56],[.32,.064,.271]],.018)
   }else if(inSet('cd vcr micro')){
    const is=id==='micro',h=is?1.024:.487
    b(P,is?A:B,0,h/2,-.09,1.843,h,.974,.058)
    b(P,ink,-.167,h*.52,.415,1.32,h*.738,.043,.021)
    b(P,is?'#454741':steel,-.183,h*.574,.451,1.176,is?.559:.114,.052)
    if(is)b(P,A,.382,.52,.521,.056,.61,.085)
    for(let j=0;j<3;j++)for(let k=0;k<(is?4:1);k++)disc(P,j?steel:C,.537+j*.109,.164+k*.147,.446,.039)
    b(P,'#54c8ac',.643,h*.775,.442,.324,.093,.03)
    if(!is)for(let i=0;i<3;i++){const v=g(P,-.314+i*.348,h+.048+i*.081,-.037,i*.176);b(v,id==='cd'?steel:ink,0,0,0,.799,.091,.65);if(id==='cd'){c(v,'#b2e4df',0,.052,0,.286,.022);c(v,V,0,.07,0,.077,.012)}else b(v,A,0,.051,0,.503,.208*.07,.219)}
   }else if(id==='tape'){
    for(let j=0;j<4;j++)cassette(P,-.49+j%2*.903,.008,Math.floor(j/2)*.584-.283,1.17)
    for(let i=0;i<8;i++)b(P,col(i),-.727+i*.205,.263,-.549,.156,.514,.117)
   }else{
    for(let j=0;j<5;j++){
     const v=g(P,-.843+j*.409,.013,j%2*.332-.192,.143);v.rotation.x=-.23
     b(v,id==='floppy'?ink:col(j),0,.393,0,.634,.767,.093,.014);b(v,A,0,.451,.051,.544,.391,.016);b(v,id==='floppy'?steel:V,0,.12,.062,.339,.172,.015)
    }
   }return
  }
  if(inSet('pc mac ibm home chat imac profile laptop slim flat')){
   if(id==='flat'){chest(P,.924);b(P,ink,0,1.831,-.123,2.234,1.412,.129,.049);display(P,0,1.833,-.048,2.123,1.283,'flat');b(P,B,0,1.041,0,.969,.225,.37);return}
   const thin=id==='slim'||id==='laptop',mac=id==='mac',color=id==='imac',laptop=id==='laptop',ibm=id==='ibm'
   const m=thin?steel:color?'#42c3c1':id==='home'?B:id==='profile'?'#626975':'#e5dec9'
   const y=laptop?.633:thin?1.002:ibm?1.027:mac?1.07:.812
   const w=laptop?1.6:thin?1.916:mac?.844:1.26,h=thin?.948:mac?.68:.943
   if(ibm||id==='pc'){b(P,A,0,.176,-.128,1.786,.351,1.108,.044);for(const k of signs)b(P,B,k*.377,.183,.436,.616,.072,.029)}
   if(thin){b(P,m,0,y,-.359,w+.103,h+.173,.106,.037)
    if(!laptop){b(P,C,0,.429,-.287,w+.113,.197,.084);b(P,C,0,.223,-.324,.28,.446,.116);b(P,C,0,.034,-.268,.741,.068,.419)}
    else b(P,steel,0,.049,.131,1.718,.089,1.024,.037)
   }else{
    b(P,m,0,y,-.141,w+.214,h+.208,1.003,color?.293:.091)
    b(P,color?A:m,0,y,.337,w+.189,h+.176,.156,.077)
    if(mac){b(P,m,0,.377,-.12,1.047,.697,1.057,.082);b(P,ink,.193,.438,.417,.497,.046,.022)}
    else if(!ibm&&id!=='pc')b(P,m,0,.192,-.098,1.038,.361,.805,.041)
    for(let i=0;i<7;i++)b(P,ink,-.411+i*.109,y+.104+h/2,-.168,.049,.013,.349)
   }
   display(P,0,y,thin?-.294:.426,w,h,id)
   const a=g(P,0,laptop?.057:0,thin?-.28:.059)
   if(id==='home')b(a,A,0,.113,.445,1.54,.202,.592,.061)
   keys(a,-.132,id==='home'?.232:.067,.477,12,4,1.296,mac||id==='home'?A:m)
   if(!inSet('home ibm laptop')){s(a,m,.806,.077,.461,.131,.066,.17);wire(a,B,[[.797,.047,.394],[.891,.039,-.081],[.607,.032,-.148]],.011)}
   if(laptop)b(P,'#90979d',0,.102,.462,.423,.015,.222)
   if(!laptop){
    wire(P,B,[[.27,.308,-.473],[.651,.055,-.601],[.899,.036,-.236],[1.106,.033,-.736],[.874,-H+.066,-.825],[.336,-H+.054,-.938]],.018)
    if(!thin&&id!=='home'){const pot=g(P,-.909,0,-.282);c(pot,C,0,.174,0,.123,.35);for(let i=0;i<5;i++)line(pot,col(i),[0,.211,0],[.122*Math.sin(i),.542+rnd()*.187,.117*Math.cos(i)],.022)}
   }else {cup(P,.958,0,-.211,C);b(P,ink,-.912,.033,.144,.241,.06,.481,.028)}
   if(id==='home')cassette(P,.819,.028,-.14,.633)
   return
  }
  function mobile(v,mode){
   const tab=mode==='tablet',back=mode==='triple'||mode==='charge'
   v.scale.setScalar(tab?1.26:1)
   const w=tab?.912:.56
   b(v,back?Z:ink,0,0,0,w,1.021,.093,.049)
   if(back){
    b(v,steel,-.102,.321,.059,.319,.315,.048,.023)
    for(const [x,y] of [[-.173,.39],[-.173,.247],[-.029,.319]]){disc(v,ink,x,y,.099,.066);disc(v,'#446892',x,y,.123,.039)}
    if(mode==='charge'){disc(v,A,0,-.081,.115,.214,.079);line(v,A,[0,-.261,.134],[0,-.593,.134],.018)}
   }else if(mode==='mobile'){
    b(v,C,0,0,.037,.493,.933,.074,.033);b(v,'#a5bc7e',0,.208,.081,.39,.323,.019)
    for(let i=0;i<12;i++)s(v,A,(i%3-1)*.135,-.071-.096*Math.floor(i/3),.082,.052,.029,.024)
   }else{
    display(v,0,.013,.057,w-.066,.807,mode);disc(v,steel,0,-.447,.055,.033,.014)
   }
  }
  if(inSet('smart mobile tablet map charge triple word video mp3 buds headset')){
   if(id==='video'){
    c(P,ink,0,.729,0,.036,1.419);for(let i=0;i<3;i++)line(P,ink,[0,.573,0],[.54*Math.sin(i*2.094),0,.54*Math.cos(i*2.094)],.038)
    t(P,ink,0,1.303,0,.831,.084,true);t(P,lit,0,1.311,.044,.832,.065,true);mobile(g(P,0,1.316,.121),'video');cup(P,-.863,0,.28)
   }else if(id==='headset'){
    const h=g(P,0,.483,.039,-.186)
    b(h,steel,0,0,.121,1.302,.632,.562,.262);b(h,'#22203a',0,0,.304,1.251,.606,.374,.18)
    b(h,'#685e8d',0,.128,.49,.709,.041,.013);b(h,A,0,0,-.443,1.115,.374,.166,.079)
    for(const k of signs)b(h,A,k*.553,0,-.218,.141,.312,.698,.069)
    wire(P,A,[[-.632,.472,0],[-.842,.114,.211],[-.681,.034,.47],[.136,.039,.561]],.023);b(P,steel,.319,.081,.563,.639,.143,.303,.058)
    c(P,ink,0,.151,0,.25,.31)
   }else if(id==='buds'){
    const h=g(P,-.16,.082,0,.3)
    b(h,porcelain,0,.152,0,.861,.36,.481,.151);b(h,A,0,.467,-.198,.842,.403,.134,.081).rotation.x=-.347
    for(const k of signs){s(h,steel,k*.174,.332,0,.173,.049,.124);c(h,A,k*.174,.402,0,.058,.379);s(h,porcelain,k*.21,.591,0,.131,.104,.118);s(h,B,k*.254,.611,.105,.043,.025,.027)}page(P,.636,0,.21,.267)
   }else if(id==='mp3'){
    const h=g(P,-.174,.436,.072,.184);h.rotation.x=-.52;b(h,A,0,0,0,.659,.998,.132,.065);b(h,'#99bec4',0,.218,.071,.537,.392,.023);disc(h,steel,0,-.209,.079,.212,.02);disc(h,A,0,-.209,.096,.087,.017)
    wire(P,A,[[-.187,.853,-.231],[-.73,.318,-.117],[-.562,.024,.531],[.682,.033,.389],[.654,.031,-.26]],.018)
    for(const k of signs)s(P,A,.628+k*.121,.067,-.298,.071)
   }else{
    const v=g(P,-.1,.474,.123,.279);v.rotation.x=-.567;mobile(v,id)
    b(P,steel,-.1,.083,.054,.651,.152,.566,.048)
    if(id==='mobile'){mobile(g(P,.59,.517,-.038,-.26),'mobile');b(P,B,.592,.04,0,.559,.082,.372)}
    else if(!inSet('tablet')){cup(P,.682,0,-.302,C);page(P,-.673,0,.224,.158)}
   }return
  }
  function pad(v,x,z,modernPad=false){
   const a=g(v,x,.077,z,x*.404)
   b(a,modernPad?'#464557':steel,0,0,0,.694,.139,.302,.062)
   if(modernPad)for(const k of signs)s(a,ink,k*.242,0,.12,.127,.091,.193)
   b(a,B,-.172,.083,0,.177,.036,.053);b(a,B,-.172,.083,0,.05,.036,.179)
   for(const k of signs)c(a,k<0?C:U,.174+k*.056,.083,0,.043,.036)
  }
  if(inSet('coin play joy nes ps dvd hand dual motion hybrid console pet figure')){
   if(id==='coin'){
    b(P,ink,0,1.577,0,1.696,3.147,1.171,.066)
    for(const k of signs)b(P,C,k*.837,1.601,0,.087,3.217,1.302,.031)
    lettering(P,0,2.89,.627,1.565,.381,'RALLY',C,U);display(P,0,2.069,.61,1.308,1.062,'coin')
    b(P,U,0,1.398,.671,1.697,.165,.585,.059)
    for(const k of signs)c(P,B,k*.463,1.55,.793,.093,.118)
    b(P,steel,0,.743,.61,.427,.485,.062);b(P,B,0,.812,.651,.077,.211,.015);return
   }
   if(id==='pet'){for(let j=0;j<3;j++){
    const v=g(P,(j-1)*.647,.436,j%2*.193-.137,.248-j*.247);s(v,col(j),0,0,0,.311,.389,.154);b(v,'#9ea964',0,0,.147,.292,.269,.017);t(v,steel,0,.474,0,.129,.021,true);for(const k of [-1,0,1])s(v,A,k*.087,-.216,.132,.033);c(v,B,0,-.389,0,.206,.096)}return}
   if(id==='hand'||id==='dual'){
    const v=g(P,0,id==='dual'?.113:.558,.042,.182);v.rotation.x=id==='dual'?0:-.531
    if(id==='hand'){b(v,W,0,0,0,.747,1.178,.215,.093);display(v,0,.196,.118,.557,.541,'hand');b(v,B,-.176,-.261,.119,.217,.044,.035);b(v,B,-.176,-.261,.12,.047,.21,.035);for(const k of signs)disc(v,C,.183+k*.061,-.241-k*.047,.131,.052)}
    else{b(v,Z,0,0,0,1.399,.167,.793,.059);const lid=g(v,0,.451,-.407);lid.rotation.x=-.227;b(lid,Z,0,0,0,1.389,.797,.126,.048);display(lid,0,0,.071,.951,.624,'dual');const a=g(v,0,.09,0);a.rotation.x=-pi/2;display(a,0,0,.008,.739,.582,'map');for(const k of signs)c(v,B,k*.544,.107,0,.079,.044)}
    for(let i=0;i<3;i++)b(P,col(i),-.733,.059+i*.076,.26,.33,.071,.428);return
   }
   if(id==='hybrid'||id==='console'){
    const h=g(P,0,.494,.091,.098);h.rotation.x=-.338
    if(id==='hybrid')h.scale.setScalar(.877)
    b(h,ink,0,0,0,1.497,.919,.146,.062);display(h,0,0,.084,1.367,.819,'hybrid')
    for(const k of signs){const color=k<0?'#46bdcd':'#ef613c';b(h,id==='hybrid'?color:ink,k*.87,0,0,.342,.923,.159,.076);disc(h,color,k*.865,k*-.145,.112,.121);disc(h,B,k*.865,k*-.145,.146,.098);for(let j=0;j<4;j++)disc(h,B,k*.865+.079*Math.cos(j*pi/2),k*.188+.079*Math.sin(j*pi/2),.109,.03)}
    b(P,ink,0,.066,0,1.377,.119,.54);return
   }
   if(id==='motion'){b(P,A,-.353,.612,-.198,.352,1.222,.874,.047).rotation.z=-.093;b(P,ink,-.342,.708,.247,.037,.761,.03)
    for(const k of signs){const v=g(P,.356+k*.237,.106,.111,.157);b(v,A,0,0,0,.264,.187,.974,.054);c(v,Z,0,.107,.023,.061,.034);b(v,B,0,.11,-.242,.157,.024,.053);b(v,B,0,.11,-.242,.049,.024,.161);t(v,steel,0,0,.527,.1,.012)}return}
   if(id==='figure'){c(P,ink,0,.107,0,.632,.211);c(P,glass,0,.231,0,.553,.055);s(P,C,0,.578,0,.232,.352,.196);s(P,U,0,.919,0,.346,.277,.314);for(const k of signs){s(P,B,k*.134,.941,.284,.037);s(P,C,k*.311,.634,0,.135);c(P,V,k*.171,1.219,0,.097,.27,.006)}wire(P,B,[[.609,.113,0],[.864,.043,.277],[.919,.03,-.544]],.021);return}
   const v=g(P,0,0,-.185)
   if(id==='dvd'){b(v,ink,0,.657,0,.429,1.307,.971,.027);for(let i=0;i<9;i++)b(v,B,0,.21+i*.101,.496,.427,.034,.028);b(v,glass,.087,.697,.524,.031,.818,.026)}
   else {
    b(v,id==='ps'||id==='nes'?steel:ink,0,.197,0,1.55,.389,.841,.056)
    if(id==='ps'){c(v,A,0,.406,0,.39,.059);for(const k of signs)c(v,Z,k*.589,.408,.082,.103,.052)}
    if(id==='nes'){b(v,B,0,.241,.423,1.371,.153,.034);b(v,A,-.18,.262,.449,.897,.122,.036)}
    if(id==='joy'){b(v,O,0,.176,.429,1.467,.132,.031);b(v,B,0,.486,0,.739,.451,.148);b(v,U,0,.531,.079,.537,.231,.015)}
    if(id==='play')for(const k of signs)c(v,steel,k*.468,.463,0,.163,.201)
   }
   for(const k of signs){
    if(id==='joy'){b(P,B,k*.641,.081,.466,.41,.154,.362);c(P,B,k*.641,.327,.466,.041,.427);s(P,C,k*.641,.564,.466,.079)}
    else if(id!=='play')pad(P,k*.56,.507,id!=='nes')
    wire(P,B,[[k*.324,.157,.155],[k*.803,.044,.23],[k*.592,.079,.447]],.016)
   }return
  }

  if(inSet('fridge oven sink')){
   if(id==='fridge'){
    b(P,A,0,1.598,0,1.809,3.144,1.523,.186);b(P,porcelain,0,1.692,.778,1.752,2.758,.236,.112)
    for(const j of [1.124,2.591])b(P,steel,-.811,j,.856,.135,.251,.101,.03)
    b(P,steel,.632,1.807,.944,.106,.728,.101,.048);b(P,C,0,2.719,.91,.316,.099,.026)
    for(let i=0;i<7;i++)b(P,B,0,.079+i*.033,.752,1.462,.013,.024)
    if(Y<1940){c(P,steel,0,3.409,0,.483,.488);for(let j=0;j<6;j++)t(P,B,0,3.267+j*.06,0,.479,.023)}
   }else{
    chest(P,1.496)
    if(id==='oven'){b(P,ink,0,.702,.748,1.787,1.01,.109,.052);b(P,steel,0,1.127,.872,1.52,.079,.126)
     for(const k of signs)for(const j of signs)t(P,B,k*.473,1.51,j*.313,.231,.046)
     for(let j=-2;j<3;j++)disc(P,A,j*.366,1.317,.72,.091)}
    else{b(P,steel,0,1.521,0,1.421,.072,.976,.024);b(P,ink,0,1.561,0,1.258,.018,.796)
     wire(P,steel,[[0,1.518,-.502],[0,2.148,-.494],[0,2.226,.021],[0,2.041,.089]],.054);bottle(P,-.844,1.511,-.336);cup(P,.81,1.504,.32)}
   }return
  }
  if(id==='filmcan'){
   for(let j=0;j<4;j++){c(P,steel,0,.062+.108*j,0,.501,.106);t(P,B,0,.083+.108*j,0,.501,.016)}
   for(let i=0;i<6;i++)c(P,B,.331*Math.sin(i*pi/3),.454,.331*Math.cos(i*pi/3),.111,.014)
   return
  }
  if(id==='windowbar'){
   chest(P,1.271,2.315,1.056)
   for(let j=0;j<5;j++)bottle(P,(j-2)*.37,1.272,-.19,j,.79)
   b(P,C,0,2.382,-.48,2.235,2.293,.073)
   b(P,B,0,2.397,-.419,2.106,2.077,.047)
   lettering(P,0,3.008,-.368,1.765,.437,'MENU',ink)
   for(let j=0;j<6;j++){b(P,A,-.267,2.604-j*.176,-.376,.831+j%3*.189,.033,.018);b(P,U,.659,2.604-j*.176,-.376,.208,.031,.018)}
   return
  }
  if(id==='pump'){
   b(P,C,0,1.232,0,1.256,2.452,.944,.157);b(P,W,0,2.077,0,1.294,.967,.989,.146)
   disc(P,steel,0,2.11,.509,.39);disc(P,A,0,2.11,.546,.347);line(P,B,[0,2.109,.585],[.164,2.316,.585],.024)
   for(let i=0;i<15;i++)disc(P,B,.29*Math.sin(i*.419),2.109+.29*Math.cos(i*.419),.58,.016,.01)
   disc(P,A,0,2.926,0,.414,.256);disc(P,C,0,2.926,.145,.288,.039)
   wire(P,ink,[[.622,2.196,0],[1.016,1.72,0],[.987,.346,0],[.714,.287,.24],[.718,1.527,.417]],.046);b(P,steel,.709,1.571,.38,.166,.447,.134).rotation.z=.22
   b(P,B,0,.086,0,1.534,.142,1.182);return
  }
  if(inSet('burger pastry bread choc tray noodle meal tea coffee fruit garden icecoffee jarsmall')){
   if(inSet('icecoffee jarsmall garden')){for(let j=0;j<6;j++)bottle(P,(j%3-1)*.451,.012,Math.floor(j/3)*.547-.313,id==='icecoffee'?4:j,1.236)
    if(id==='garden')for(let i=0;i<7;i++)s(P,i%3?'#af3922':green,rnd()*1.68-.84,.146,.412+rnd()*.22,.142);return}
   if(id==='tray'){for(const k of signs){b(P,steel,k*.516,.076,0,.971,.15,1.114,.073);for(let i=0;i<3;i++)b(P,['#995130','#658742','#ecd598'][i],k*.516+(i?i*.405-.612:0),.169,i?.246:-.213,i?.372:.791,.097,.374,.046)}return}
   if(id==='bread'){for(let j=0;j<2;j++){s(P,'#bf7434',-.403,.221,j*.616-.293,.629,.278,.29);for(let i=-1;i<=1;i++)b(P,W,-.4+i*.198,.487,j*.616-.298,.048,.024,.294).rotation.y=.45}
    c(P,'#c4a581',.619,.434,0,.292,.869);t(P,C,.619,.49,0,.291,.017);c(P,A,.619,.874,0,.32,.057);return}
   if(id==='choc'){for(const k of signs){const v=g(P,0,.075,k*.298,k*.126);b(v,'#512b23',0,.084,0,1.541,.212,.461);for(let i=0;i<5;i++)b(v,'#6c3526',-.604+i*.298,.204,0,.273,.108,.381,.036);b(v,'#9eae3e',0,.087,.234,1.498,.141,.03);for(let i=0;i<26;i++)b(v,U,rnd()*1.41-.705,.049+rnd()*.088,.258,.071,.016,.016).rotation.z=rnd()*2}
    return}
   if(id==='pastry'||id==='fruit'){
    b(P,id==='fruit'?O:steel,0,.058,0,2.014,.106,1.2,.046)
    for(let j=0;j<8;j++){const x=(j%4-1.5)*.476,z=Math.floor(j/4)*.539-.27
     if(id==='pastry')for(let i=0;i<5;i++)t(P,i===4?A:i%2?'#ce7531':'#e8a34c',x,.158+i*.053,z,.157,.066)
     else{s(P,j%3?C:green,x,.248,z,.211);c(P,B,x,.459,z,.018,.088)}}
    return
   }
   for(const k of signs){
    if(id==='noodle'){c(P,A,k*.414,.338,0,.221,.676,.343);c(P,C,k*.414,.383,0,.289,.215,.331);c(P,'#dc9c49',k*.414,.679,0,.329,.015);for(const j of signs)line(P,O,[k*.414,.624,0],[k*.414+.217+j*.071,1.188,0],.019);continue}
    c(P,A,k*.446,.037,0,.4,.062);t(P,U,k*.446,.075,0,.324,.012)
    if(id==='burger'){for(let j=0;j<4;j++)c(P,['#d18b42',green,B,U][j],k*.446,.119+j*.068,0,.293,.079);s(P,'#dc984f',k*.446,.361,0,.308,.138,.318)}
    else if(id==='meal'){for(let j=0;j<6;j++)s(P,col(j),k*.448+.179*Math.cos(j),.147,.176*Math.sin(j),.112,.083,.116)}
    else cup(P,k*.446,.078,0,porcelain)
    line(P,steel,[k*.886,.06,-.231],[k*.886,.056,.317],.022)
   }
   if(id==='tea'||id==='coffee'){s(P,C,0,.256,-.48,.231,.251,.24);c(P,F,0,.508,-.48,.151,.064);t(P,C,.212,.31,-.48,.139,.032,true)}
   return
  }
  if(inSet('toy bear')){
   const v=g(P,0,0,0,.126);v.scale.setScalar(kind==='f'?1.112:.669)
   s(v,O,0,.633,0,.443,.545,.384);s(v,O,0,1.329,0,.568,.475,.444);s(v,W,0,1.221,.39,.298,.158,.113);s(v,B,0,1.272,.513,.077)
   for(const k of signs){s(v,O,k*.412,1.671,0,.221);s(v,U,k*.412,1.671,.112,.144);s(v,ink,k*.183,1.429,.422,.047);s(v,O,k*.457,.732,.084,.173,.371,.18).rotation.z=k*.48;s(v,O,k*.307,.241,.269,.259,.241,.327)}
   t(v,C,0,.977,0,.338,.063)
   if(id==='toy'){b(v,A,.549,.739,.284,.344,.499,.022).rotation.z=.233;disc(v,C,.536,.822,.303,.095);pile(P,-.721,0,0,2)}
   return
  }
  if(id==='hoops'){for(let i=0;i<5;i++){const h=t(P,col(i),0,.996,.14*i-.29,.987,.043,true);h.rotation.x=i*.055};return}
  if(inSet('spring sticks blocks spinner mahjong cars ration skinset shades clip parts')){
   if(id==='spring'){
    for(let i=0;i<3;i++)b(P,col(i),0,.17+i*.17,.463-i*.45,1.826,.34+i*.34,.453)
    for(let i=0;i<35;i++){const a=i/34*pi;const h=t(P,steel,0,.714+.788*Math.sin(a)+.334*Math.cos(a),-.461*Math.cos(a),.229,.016);h.rotation.x=pi/2-a}
   }else if(id==='sticks'){
    for(const k of signs)for(const j of signs){for(let i=0;i<=2;i++){s(P,col(j+3+i),k*.465,.134+i*.464,j*.409,.121);if(i<2)c(P,O,k*.465,.38+i*.464,j*.409,.038,.475)
     line(P,U,[k*.465,.134+i*.464,j*.409],[k*.465,.134+i*.464,-j*.409],.032);line(P,C,[k*.465,.134+i*.464,j*.409],[-k*.465,.134+i*.464,j*.409],.033)}
     line(P,C,[k*.465,1.062,j*.409],[0,1.574,0],.035)}s(P,F,0,1.584,0,.107)
   }else if(id==='mahjong'){
    for(let j=0;j<4;j++){const v=g(P,0,0,0,j*pi/2);b(v,D,0,.066,.656,1.203,.102,.193)
     for(let i=0;i<8;i++){b(v,A,(i-3.5)*.141,.188,.633,.132,.229,.094,.022);disc(v,i%2?C:green,(i-3.5)*.141,.183,.692,.026,.02)}}
    for(let i=0;i<8;i++)b(P,A,(i%4-1.5)*.144,.061,Math.floor(i/4)*.246-.12,.133,.11,.222)
   }else if(id==='cars'){
    for(let i=0;i<3;i++){const v=g(P,(i-1)*.681,0,0,.16)
     b(v,col(i),0,.166,0,.314,.191,1.014);b(v,B,0,.304,-.061,.259,.157,.332,.06);b(v,col(i),0,.365,-.437,.649,.075,.112);b(v,col(i),0,.131,.502,.602,.062,.164)
     for(const k of signs)for(const j of signs)c(v,ink,k*.244,.149,j*.311,.15,.163).rotation.z=pi/2}
   }else if(id==='ration'){for(let i=0;i<2;i++){const v=g(P,i-.5,0,0,i?.17:-.18);b(v,W,0,.062,0,.867,.104,1.017);for(let j=0;j<15;j++)b(v,i?'#a24836':'#3e6992',(j%3-1)*.244,.122,Math.floor(j/3)*.171-.335,.218,.019,.151)}
   }else if(id==='shades'){for(let j=0;j<20;j++){const x=(j%10-4.5)*.201,z=.177-Math.floor(j/10)*.51;c(P,'hsl(24,47%,'+(23+j%10*6)+'%)',x,.264,z,.089,.524);c(P,ink,x,.621,z,.078,.186)}}
   else if(id==='spinner'||id==='clip'){for(let j=0;j<3;j++){const h=g(P,(j-1)*.61,.069,j%2*.482-.238,j*.468)
    if(id==='spinner'){for(let i=0;i<3;i++){const a=g(h,0,0,0,i*pi*2/3);b(a,col(j),0,0,.105,.108,.094,.21);t(a,col(j),0,0,.206,.086,.042);t(a,B,0,0,.206,.061,.019)}c(h,steel,0,0,0,.091,.151)}
    else{for(const k of signs)for(const u of signs)s(h,j===1?steel:col(j),k*.129,.031,u*.113,.134,.049,.11);b(h,F,0,.056,0,.044,.079,.426)}}}
   else if(id==='skinset'){for(let i=0;i<6;i++){c(P,col(i),(i%3-1)*.474,.092,Math.floor(i/3)*.444-.211,.188,.184);c(P,i%2?'#de907b':'#f0c39a',(i%3-1)*.474,.186,Math.floor(i/3)*.444-.211,.161,.021)}for(const k of signs)line(P,B,[k*.811,.049,.422],[k*.733,.049,-.379],.036)}
   else for(let j=0;j<14;j++){const x=(j%5-2)*.37,z=Math.floor(j/5)*.349-.371;if(id==='blocks')b(P,col(j),x,.159,z,.301,.312,.285,.024);else{t(P,j%2?steel:ink,x,.079,z,.128,.034);c(P,F,x,.066,z,.044,.13)}}
   return
  }
  if(inSet('bolts books jars tapes files shelfstock partsbin records rack tools flakes reels')){
   const n=id==='tapes'?5:4
   b(P,trim,0,1.713,-.356,2.086,3.361,.108)
   for(const k of signs)b(P,timber,k*1.033,1.718,0,.123,3.427,.876)
   for(let i=0;i<=n;i++){
    const y=.112+i*3.254/n;b(P,timber,0,y,0,2.163,.102,.913)
    if(i===n)continue
    if(id==='books'){books(P,-.847,y+.065,.053,9+Math.floor(rnd()*5));continue}
    if(id==='records'||id==='tapes'||id==='files'){
     for(let j=0;j<(id==='files'?7:13);j++){const x=-.884+j*(id==='files'?.289:.144),h=id==='tapes'?.526:.626
      b(P,col(i*3+j),x,y+h/2+.053,.047,id==='files'?.237:.124,h,.588);b(P,A,x,y+.283,.352,id==='files'?.191:.082,.162,.022)}
    }else for(let j=0;j<5;j++){
     const x=(j-2)*.385
     if(id==='jars')bottle(P,x,y+.055,.021,j+i,1.062)
     else if(id==='bolts'||id==='reels'){disc(P,id==='reels'?ink:col(i+j),x,y+.334,0,.19,.621);disc(P,id==='reels'?steel:A,x,y+.334,.319,.071,.02)}
     else if(id==='tools'||id==='rack'||id==='partsbin'){b(P,id==='rack'?ink:steel,x,y+.337,0,.35,.507,.658);disc(P,j%2?C:B,x,y+.388,.343,.081,.043);b(P,A,x,y+.184,.351,.223,.068,.016)}
     else carton(P,x,y+.059,.016,i+j,.332,.495+rnd()*.153)
    }
   }return
  }
  if(inSet('bed sofa chair bench seats booth')){
   const single=id==='chair',w=single?1.144:2.259,d=id==='bed'?1.934:1.024,h=single?.826:.664
   for(const k of signs)for(const j of signs)leg(P,k*(w/2-.114),h,j*(d/2-.107),D)
   b(P,trim,0,h-.094,0,w,.168,d,.053)
   if(id==='bed'){b(P,A,0,h+.113,0,w,.259,d,.126);b(P,C,.337,h+.246,0,1.585,.14,d,.046)
    for(const k of signs)b(P,A,-.734,h+.327,k*.468,.557,.217,.792,.093)
    for(let j=0;j<5;j++)b(P,Z,j*.297-.221,h+.321,0,.046,.012,d);return}
   const m=id==='bench'?O:C
   b(P,m,0,h+.048,0,w,.189,d,.084)
   if(!single)b(P,m,0,h+.466,-.422,w,.941,.226,.102)
   else{for(const k of signs)leg(P,k*.452,1.776,-.439);b(P,timber,0,1.563,-.439,1.067,.419,.124,.054)}
   if(inSet('sofa booth seats'))for(const k of signs){b(P,V,k*(w/2-.116),h+.245,0,.244,.55,d,.101);b(P,k<0?U:Z,k*.484,h+.41,-.158,.591,.55,.224,.081).rotation.z=k*.113}
   return
  }
  if(inSet('standee curtain door screen mirror board photos')){
   if(id==='curtain'){for(const k of signs)drape(P,k*.509,1.884,0,3.651,.996)}
   else{
    const m=id==='board'?'#30544a':id==='mirror'?glass:id==='door'?O:W
    b(P,trim,0,1.739,-.102,2.098,3.458,.15);b(P,m,0,1.767,0,1.914,3.197,.091)
    if(id==='door'){for(const k of signs)for(let j=0;j<2;j++)b(P,D,k*.439,.949+j*1.437,.06,.741,1.294,.067);s(P,F,.764,1.565,.17,.076)}
    if(id==='board')for(let j=0;j<9;j++)b(P,A,-.097,2.948-j*.214,.071,1.437-rnd()*.684,.031,.013)
    if(id==='mirror')for(const k of signs)b(P,'#e5f5ee',k*.159,1.803,.06,.098,2.762,.016).rotation.z=-.363
    if(id==='photos'||id==='standee')for(let i=0;i<6;i++){const x=(i%2-.5)*.868,y=.808+Math.floor(i/2)*.954;b(P,col(i),x,y,.071,.748,.836,.029);disc(P,A,x,y,.093,.216,.014)}
   }
   for(const k of signs)b(P,trim,k*.836,.06,0,.136,.122,.859);return
  }
  if(inSet('plant flora flower')){plant(P,0,0,0,id==='flower'?.804:1.915);if(id==='flower')for(let i=0;i<6;i++)s(P,col(i),.212*Math.sin(i),.926+rnd()*.18,.213*Math.cos(i),.128);return}
  if(inSet('locker drawers kiosk ticket')){chest(P,id==='locker'?3.29:1.543,2.13,1.29,id==='locker'?2:4)
   if(id==='ticket'||id==='kiosk'){for(const k of signs)c(P,C,k*.977,2.437,0,.057,1.976);b(P,C,0,3.431,0,2.194,.207,1.461);lettering(P,0,3.126,.458,1.994,.507,id==='ticket'?'TICKETS':'OPEN');for(let i=0;i<4;i++)carton(P,(i-1.5)*.415,1.55,0,i)}
   else if(id==='drawers'){lamp(P,-.657,1.558,0);pile(P,.401,1.557,.016)}return}
  if(inSet('trunk case crate box parcels barrel sacks mauve')){
   if(id==='barrel'||id==='sacks'){for(let i=0;i<3;i++){const h=g(P,(i-1)*.677,0,i%2*.53-.29)
    if(id==='sacks'){s(h,W,0,.538,0,.387,.523,.403);c(h,O,0,1.062,0,.057,.142,.139)}
    else{c(h,O,0,.598,0,.357,1.189);for(const y of [.118,.491,1.09])t(h,B,0,y,0,.362,.031)}}}
   else if(id==='mauve'){for(let i=0;i<5;i++){disc(P,i%2?'#6c4375':'#9755aa',.372*(i-2),.238,0,.182,1.138);disc(P,A,.372*(i-2),.238,.576,.082,.026)}b(P,'#9063b2',0,.105,.665,1.331,.888,.039)}
   else for(let j=0;j<(id==='parcels'||id==='case'?3:1);j++){
    const h=g(P,0,j*.463,0,j*.161);b(h,id==='crate'?O:id==='case'?C:old?D:'#bb875a',0,.24,0,1.593,.46,.942,.051)
    for(const k of signs)b(h,id==='parcels'?A:F,k*.524,.241,0,.063,.479,.951)
    b(h,F,0,.224,.492,.3,.079,.061)
    if(id==='crate'){
     for(let i=0;i<3;i++)b(h,O,0,.141+i*.174,.48,1.574,.115,.039)
     if(old||q.kind==='General')for(let i=0;i<8;i++)s(h,i%3?U:green,(i%4-1.5)*.368,.491+rnd()*.142,Math.floor(i/4)*.36-.178,.187)
     else for(let i=0;i<5;i++)carton(h,(i-2)*.293,.463,0,i,.273,.418)
    }
    if(id==='trunk')pile(h,-.041,.484,.021)}
   return
  }
  if(id==='speakers'){b(P,B,0,1.309,0,1.524,2.568,1.03,.082);for(const k of signs){disc(P,ink,0,1.327+k*.565,.533,.537);t(P,steel,0,1.327+k*.565,.577,.486,.028,true);disc(P,C,0,1.327+k*.565,.589,.217)}return}
  if(id==='piano'){chest(P,1.871,2.302,.938,2);b(P,ink,0,1.119,.694,2.278,.162,.623);for(let i=0;i<22;i++){b(P,A,(i-10.5)*.096,1.238,.712,.09,.095,.47);if(i%7!==0&&i%7!==3)b(P,B,(i-10)*.096,1.298,.626,.043,.092,.272)}page(P,0,1.891,0);return}
  if(id==='guitar'||id==='music'){tripod(P,1.199);if(id==='music'){b(P,B,0,1.556,0,1.353,.849,.076).rotation.x=-.286;for(const k of signs)b(P,A,k*.31,1.6,.059,.597,.734,.029).rotation.x=-.286}
   else{s(P,C,0,.612,.131,.508,.564,.144);s(P,C,0,1.124,.11,.389,.37,.14);b(P,O,0,1.896,.164,.197,1.713,.11);disc(P,B,0,.878,.264,.16);for(let i=-2;i<=2;i++)line(P,steel,[i*.031,.547,.3],[i*.031,2.687,.252],.006)}return}
  if(id==='drums'){disc(P,C,0,.544,.102,.544,.669);disc(P,A,0,.544,.443,.515);for(const k of signs){c(P,steel,k*.709,.827,-.244,.027,1.65);c(P,F,k*.709,1.654,-.244,.407,.043);c(P,C,k*.521,.979,-.041,.337,.421);c(P,A,k*.521,1.194,-.041,.349,.029)}return}
  if(id==='cable'){for(let j=0;j<9;j++)t(P,ink,0,.038+j*.043,0,.667+j*.013,.035);b(P,steel,.741,.091,.496,.43,.181,.271);return}
  throw Error('No model for '+id)
 }
 q.layout.forEach(furnish)
 batchFurniture(T,X,L,R)
 return {room:X,wallLeft:L,wallBack:R,anchors}
}
