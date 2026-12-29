// Coordinates are in model units; Y is up. Each wall can move out of view independently.
function makeRoom(THREE, period) {
  const T = THREE, pi = Math.PI;
  const room = new T.Group();
  const wallLeft = new T.Group(), wallBack = new T.Group();
  room.add(wallLeft, wallBack);
  const materials = new Map();
  const shapes = new Map();
  const anchors = [];
  const brass = '#cf9141', ebony = '#302220', milk = '#fff1d3';
  let seed = 35;
  function random() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  function surface(color, draw, light = false) {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 512;
    const pen = canvas.getContext('2d');
    pen.fillStyle = color;
    pen.fillRect(0, 0, 512, 512);
    draw(pen);
    const map = new T.CanvasTexture(canvas);
    map.colorSpace = T.SRGBColorSpace;
    map.anisotropy = 4;
    return light ? new T.MeshBasicMaterial({map}) : new T.MeshStandardMaterial({map, roughness: .72});
  }
  function woodgrain(color) {
    return surface(color, p => {
      for (let i = 0; i < 1800; i++) {
        const y = random()*512, x = random()*750-260;
        p.strokeStyle = random() < .5 ? '#ffc57626' : '#2609002b';
        p.beginPath();
        p.moveTo(x,y);
        p.bezierCurveTo(x+100,y+random()*15,x+150,y-9,x+450,y+2);
        p.stroke();
      }
    });
  }
  const oak = woodgrain('#a4653c'), dark = woodgrain('#64351e');
  const lit = new T.MeshBasicMaterial({color: '#fff1bb'});
  function material(color) {
    if (color.isMaterial) return color;
    if (!materials.has(color)) materials.set(color, new T.MeshStandardMaterial({
      color, roughness: color === brass ? .31 : .69, metalness: color === brass ? .48 : .025
    }));
    return materials.get(color);
  }
  function group(parent,x=0,y=0,z=0,angle=0) {
    const g = new T.Group();
    g.position.set(x,y,z);
    g.rotation.y = angle;
    parent.add(g);
    return g;
  }
  function shape(key, build) {
    if (!shapes.has(key)) shapes.set(key,build());
    return shapes.get(key);
  }
  function mesh(parent,geometry,color,x,y,z) {
    const part = new T.Mesh(geometry,material(color));
    part.position.set(x,y,z);
    part.castShadow = !part.material.isMeshBasicMaterial;
    part.receiveShadow = true;
    parent.add(part);
    return part;
  }
  function box(parent,color,x,y,z,w,h,d,r=0) {
    if (!r) {
      const part = mesh(parent,shape('box',()=>new T.BoxGeometry()),color,x,y,z);
      part.scale.set(w,h,d);
      return part;
    }
    r = Math.min(r,w*.47,h*.47,d*.47);
    const geo = shape([w,h,d,r].join(':'),()=>{
      const base = new T.BoxGeometry(w,h,d,5,5,5);
      const v = base.attributes.position, normal = base.attributes.normal;
      const dir = new T.Vector3(), origin = new T.Vector3();
      const half = new T.Vector3(w/2-r,h/2-r,d/2-r), neg = half.clone().negate();
      for(let i=0;i<v.count;i++) {
        dir.fromBufferAttribute(v,i);
        origin.copy(dir).clamp(neg,half);
        dir.sub(origin).normalize();
        normal.setXYZ(i,dir.x,dir.y,dir.z);
        origin.addScaledVector(dir,r);
        v.setXYZ(i,origin.x,origin.y,origin.z);
      }
      return base;
    });
    return mesh(parent,geo,color,x,y,z);
  }
  function ball(parent,color,x,y,z,rx,ry=rx,rz=rx) {
    const part=mesh(parent,shape('sphere',()=>new T.SphereGeometry(1,20,14)),color,x,y,z);
    part.scale.set(rx,ry,rz);
    return part;
  }
  function cyl(parent,color,x,y,z,r,h,top=r) {
    const ratio=top/r;
    const geo=shape('cylinder'+ratio,()=>new T.CylinderGeometry(ratio,1,1,32));
    const part=mesh(parent,geo,color,x,y,z);
    part.scale.set(r,h,r);
    return part;
  }
  function ring(parent,color,x,y,z,r,tube,vertical=false) {
    const part=mesh(parent,shape('ring'+r+':'+tube,()=>new T.TorusGeometry(r,tube,8,40)),color,x,y,z);
    if(!vertical) part.rotation.x=pi/2;
    return part;
  }
  function rod(parent,color,a,b,r) {
    const start = new T.Vector3(...a), end = new T.Vector3(...b);
    const mid = start.clone().lerp(end,.5);
    const part = cyl(parent,color,...mid.toArray(),r,start.distanceTo(end));
    part.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),end.sub(start).normalize());
    return part;
  }
  function wire(parent,color,coords,r) {
    const path = new T.CatmullRomCurve3(coords.map(pt=>new T.Vector3(...pt)));
    mesh(parent,new T.TubeGeometry(path,Math.max(18,coords.length*3),r,7,false),color,0,0,0);
  }
  function lamp(parent,x,y,z,power,tint=0xffc474) {
    const l=new T.PointLight(tint,power,5,1.7);
    l.position.set(x,y,z);
    parent.add(l);
  }
  function framed(parent,x,y,z,w,h,color,trim=dark) {
    box(parent,trim,x,y,z,w+.11,h+.11,.09);
    box(parent,color,x,y,z+.051,w,h,.02);
  }
  function rug(parent,x,z,w,d,colors) {
    box(parent,colors[0],x,.033,z,w,.055,d,.022);
    for(const side of [-1,1]) {
      colors.slice(1).forEach((c,i)=>box(parent,c,x,.063,z+side*(d/2-.12-i*.115),w,.008,.065));
      for(let i=0;i<36;i++)box(parent,colors[1],x+w*(i/36-.48),.025,z+side*(d/2+.055),.035,.025,.14);
    }
  }
  function plant(parent,x,y,z,size=1) {
    const pot=group(parent,x,y,z);
    pot.scale.setScalar(size);
    cyl(pot,'#b76142',0,.23,0,.22,.46,.31);
    cyl(pot,'#d08150',0,.44,0,.34,.09);
    cyl(pot,ebony,0,.49,0,.30,.015);
    for(let i=0;i<13;i++) {
      const a=2.4*i, h=.72+random()*.68;
      const tip=[Math.sin(a)*.38,h,Math.cos(a)*.38];
      rod(pot,'#617434',[0,.4,0],tip,.014);
      const leaf=ball(pot,['#618343','#33472b','#8b9b4a'][i%3],...tip,.12,.27,.045);
      leaf.rotation.set(.85,a,.4);
    }
  }
  function books(parent,x,y,z,n) {
    for(let i=0;i<n;i++) {
      const h=.32+random()*.24;
      const c=['#ac473c','#f6e4b1','#437079','#473a53','#de9b41'][i%5];
      box(parent,c,x+i*.134,y+h/2,z,.124,h,.39);
      box(parent,milk,x+i*.134,y+h*.73,z+.2,.096,.023,.01);
    }
  }
  const modern=period===2000, cafe=period===1920;
  const wallColor=modern?'#c7c6f4':cafe?'#fde2ad':oak;
  const trim=modern?'#faf7ff':dark;
  box(room,modern?'#a7acda':dark,0,-.21,0,8.23,.39,8.23,.065);
  const planks=[oak,woodgrain("#945632"),woodgrain("#ba7849")];
  for(let i=0;i<22;i++) {
    const floor=modern?['#eadbc9','#f1e4d6'][i%2]:planks[i%3];
    box(room,floor,0,-.035,-3.91+i*.372,8.18,.07,.365);
  }
  wallLeft.rotation.y=pi/2;
  for(const wall of [wallLeft,wallBack]) {
    box(wall,wallColor,0,2.27,-4,8.13,4.54,.17);
    box(wall,trim,0,4.56,-4,8.23,.13,.26);
    box(wall,trim,0,.14,-3.87,8.16,.28,.16);
    for(const side of [-1,1])box(wall,trim,side*4,2.26,-3.94,.18,4.57,.25);
    if(!modern) {
      for(let i=-7;i<=7;i++)box(wall,dark,i*.5,cafe?.73:2.22,-3.90,.023,cafe?1.4:4.5,.03);
      box(wall,dark,0,1.5,-3.84,8,.13,.15);
    }
  }
  const glass=surface(modern?'#b4ddff':cafe?'#f6ce80':'#aac3d7',p=>{
    p.fillStyle=cafe?'#fff4d7':'#eaf1f6';p.fillRect(0,315,512,200);
    for(let i=0;i<28;i++){
      const x=random()*512,h=60+random()*230;
      p.fillStyle=cafe?'#d3a66e77':'#7b9cb450';
      p.fillRect(x,350-h,32,h);
      for(let row=0;row<h-30;row+=35)p.fillRect(x+5,360-h+row,10,15);
    }
    for(let i=0;i<700;i++){
      p.fillStyle=cafe?['#ec8b2c95','#b7521a44','#fdcd66bb'][i%3]:'#ffffffa6';
      p.beginPath();p.arc(random()*512,random()*512,cafe?random()*13:random()*3,0,2*pi);p.fill();
    }
  },true);
  framed(wallLeft,0,2.88,-3.81,5.8,2.77,glass,trim);
  for(let i=-3;i<=3;i++)box(wallLeft,trim,i*.96,2.88,-3.72,.063,2.8,.08);
  for(const h of [1.48,2.73,3.8,4.28])box(wallLeft,trim,0,h,-3.69,5.94,.08,.13);
  box(wallLeft,trim,0,1.44,-3.64,6.1,.125,.42);
  if (cafe) makeCafe();
  else if (modern) makeDesk();
  else makeGift();
  return {room,wallLeft,wallBack,anchors};

  function makeCafe(){
    const velvet='#9c3523', tile='#276062';
    for(let row=0;row<4;row++)for(let i=0;i<20;i++)
      box(wallBack,(i+row)%3?tile:'#326965',-3.8+i*.398,.25+row*.33,-3.80,.385,.314,.09,.016);
    for(let i=-6;i<6;i++){
      const x=i*.48;
      rod(wallLeft,brass,[x,3.84,-3.65],[x+.24,4.23,-3.65],.024);
      rod(wallLeft,brass,[x+.24,4.23,-3.65],[x+.48,3.84,-3.65],.024);
    }
    for(let i=0;i<3;i++){
      const z=-2.53+i*2.08;
      box(room,dark,-3.06,.42,z,1.35,.84,1.99,.06);
      box(room,velvet,-3.03,.91,z,1.36,.25,2,.1);
      box(room,velvet,-3.58,1.44,z,.32,1.32,2,.14);
      for(let j=0;j<5;j++)ball(room,'#712620',-3.41,1.57,z-.8+j*.4,.036);
      cyl(room,ebony,-1.74,.68,z,.094,1.36);
      cyl(room,ebony,-1.74,.09,z,.42,.11,.26);
      box(room,dark,-1.74,1.34,z,1.41,.14,1.42,.05);
      box(room,milk,-1.74,1.42,z,1.32,.025,1.32);
      cup(room,-1.98,1.44,z+.12);
      cyl(room,brass,-1.37,1.57,z-.35,.07,.26,.045);
      for(let j=0;j<3;j++)ball(room,['#f76540',milk,'#dc9f30'][j],-1.4+j*.05,1.75+random()*.1,z-.35,.065);
    }
    // Wooden counter, paneled front and foot rail.
    box(room,dark,1.64,.83,-.3,1.7,1.66,6.63,.07);
    for(let i=0;i<6;i++)box(room,oak,.78,.92,-3.02+i*1.08,.07,1.13,.96,.025);
    for(let i=0;i<6;i++){
      const z=-3.02+i*1.08;
      box(room,oak,2.495,.88,z,.06,1.20,.95,.025);
      box(room,dark,2.532,.88,z,.016,.99,.77);
    }
    for(let i=0;i<4;i++)box(room,tile,1.03+i*.405,.85,3.05,.393,1.43,.085);
    box(room,oak,1.62,1.72,-.3,2,.19,6.91,.088);
    box(room,brass,1.6,1.6,-.3,1.93,.055,6.8);
    rod(room,brass,[.45,.3,-3.4],[.45,.3,3],.042);
    for(const z of [-2.65,-1.13,.39,1.91]){
      cyl(room,ebony,-.04,.065,z,.38,.12,.25);
      cyl(room,ebony,-.04,.59,z,.1,1.12);
      ring(room,brass,-.04,.45,z,.29,.032);
      cyl(room,brass,-.04,1.13,z,.42,.1);
      cyl(room,velvet,-.04,1.24,z,.415,.17,.4);
    }
    const ledger=group(room,1.62,1.83,2.3,-.26);
    box(ledger,ebony,0,.038,0,1.38,.08,.88,.032);
    for(const side of [-1,1]){
      const page=group(ledger,side*.33,.12,0);
      page.rotation.z=side*.08;
      box(page,'#ffedbb',0,0,0,.65,.09,.83,.02);
      for(let j=-4;j<=4;j++)box(page,'#a78056',0,.047,j*.072,.56,.004,.008);
      for(const x of [-.17,.1])box(page,'#b55232',x,.049,0,.009,.004,.73);
    }
    for(const z of [-2.5,-1.62,.42,1.1])cup(room,1.2,1.82,z);
    cyl(room,milk,1.35,1.91,-.57,.52,.13);
    for(let i=0;i<5;i++)ball(room,'#e39a33',1.35+.28*Math.sin(i*1.26),2.05,-.57+.28*Math.cos(i*1.26),.16,.105,.15);
    for(const h of [1.86,2.82,3.78]){
      box(wallBack,dark,2.07,h,-3.45,3.47,.12,.82);
      for(let j=0;j<6;j++){
        if(h===1.86&&j>2)continue;
        const x=.7+j*.54;
        if(h===2.82)cup(wallBack,x,h+.07,-3.4);
        else {
          cyl(wallBack,j%2?brass:'#854a2b',x,h+.32,-3.43,.18,.51);
          cyl(wallBack,brass,x,h+.6,-3.43,.196,.065);
        }
      }
    }
    const mill=group(room,3.12,1.92,-3.31);
    box(mill,oak,0,.3,0,.72,.59,.65,.05);
    box(mill,dark,0,.29,.34,.52,.33,.03);
    ball(mill,brass,0,.29,.4,.062);
    cyl(mill,brass,0,.79,0,.12,.41,.36);
    rod(mill,ebony,[0,1,0],[0,1.24,0],.034);
    rod(mill,brass,[0,1.24,0],[.42,1.28,0],.025);
    ball(mill,dark,.43,1.31,0,.078);
    const poster=surface('#f9dfa9',p=>{
      p.fillStyle='#b5432b';p.beginPath();p.arc(345,142,78,0,pi*2);p.fill();
      p.fillStyle='#295052';p.beginPath();p.moveTo(0,340);p.lineTo(249,144);p.lineTo(512,350);p.lineTo(512,512);p.lineTo(0,512);p.fill();
      p.fillStyle='#fff8df';p.beginPath();p.moveTo(190,192);p.lineTo(249,144);p.lineTo(306,190);p.fill();
    });
    framed(wallBack,-1.58,3.14,-3.79,1.78,1.31,poster);
    for(const [x,z] of [[-2.02,-2.25],[-2,1.75],[1.38,-1.2],[1.4,1.95]]){
      cyl(room,brass,x,4.31,z,.026,.86);
      cyl(room,brass,x,3.94,z,.2,.18,.09);
      ball(room,lit,x,3.67,z,.294,.34,.294);
      lamp(room,x,3.43,z,2.7);
    }
    person(-2.91,-2.46,1.04,1.37,'#33434a',false);
    person(-2.9,1.61,1.04,1.9,'#b96936',true);
    person(3.08,.52,1.16,-1.36,'#fff5da',false,true);
    plant(room,-3.21,.01,3.39,1.16);
    anchors.push([1.64,2.04,2.36],[-2.9,2.53,1.61],[3.1,2.93,-3.2]);
  }
  function cup(parent,x,y,z){
    cyl(parent,milk,x,y+.023,z,.23,.042);
    cyl(parent,milk,x,y+.142,z,.108,.2,.153);
    cyl(parent,'#492317',x,y+.245,z,.132,.006);
    ring(parent,milk,x+.157,y+.15,z,.067,.018,true);
    ring(parent,brass,x,y+.227,z,.151,.011);
  }
  function person(x,z,y,angle,coat,hat,standing=false){
    const p=group(room,x,y,z,angle);
    const skin='#d99b6c', hair='#302122';
    for(const s of [-1,1]){
      rod(p,ebony,[s*.14,0,0],[s*.14,standing?-1.08:-.44,standing?0:.56],.118);
      if(standing)ball(p,ebony,s*.14,-1.07,.058,.127,.095,.206);
      if(!standing)rod(p,ebony,[s*.14,-.44,.56],[s*.14,-.95,.56],.1);
    }
    cyl(p,coat,0,.42,0,.34,.8,.28).scale.z=.255;
    if(standing){
      for(const side of [-1,1])rod(p,ebony,[side*.21,.88,-.064],[side*.094,.22,-.224],.024);
      cyl(p,ebony,0,.293,0,.35,.047,.34).scale.z=.258;
    }
    ball(p,coat,0,.8,0,.365,.171,.225);
    cyl(p,skin,0,.99,0,.116,.24);
    ball(p,skin,0,1.25,.04,.264,.323,.243);
    ball(p,hair,0,1.37,-.033,.281,.264,.252);
    ball(p,skin,0,1.215,.27,.043,.05,.05);
    for(const side of [-1,1]){
      ball(p,hair,side*.105,1.27,.258,.019,.026,.014);
      const elbow=[side*.36,standing?.78:.5,.34],hand=[side*.215,standing?.96:.54,standing?.88:.67];
      rod(p,coat,[side*.25,.81,0],elbow,.113);
      rod(p,coat,elbow,hand,.092);
      ball(p,skin,...hand,.094);
      if(hat)ball(p,hair,side*.223,1.21,-.031,.1,.242,.189);
    }
    if(hat){
      cyl(p,'#aa4026',0,1.48,0,.41,.05);
      ball(p,'#b74228',0,1.51,0,.314,.22,.304);
      cyl(p,ebony,0,1.56,0,.314,.061);
      ball(p,brass,.31,1.56,0,.063);
    }
    if(standing){
      box(p,ebony,0,.48,.184,.49,.72,.087,.04);
      cyl(p,brass,0,.96,.91,.19,.32,.122);
      cyl(p,ebony,0,1.14,.91,.136,.032);
      ball(p,brass,0,1.18,.91,.045);
      wire(p,brass,[[0,.91,1.02],[0,1.11,1.21],[0,1.09,1.35]],.03);
    }
  }

  function makeGift(){
    const red='#b32d25',pine='#17452f', metal='#bdb6a4';
    const plaid=surface('#a4492e',p=>{
      for(const axis of [0,1]){
        for(let i=0;i<512;i+=85){
          p.fillStyle='#341b1a75';p.fillRect(i,0,28,512);
          p.fillStyle='#f7c56c94';p.fillRect(i+34,0,4,512);
          p.fillStyle='#341b1a';p.fillRect(i+48,0,3,512);
        }
        if(!axis)p.transform(0,1,1,0,0,0);
      }
    });
    for(let i=0;i<8;i++) {
      const x=(i<4?-1:1)*(2.68+i%4*.205);
      cyl(wallLeft,i%2?'#bb6b31':'#e1aa62',x,2.49,-3.46,.172,3.73);
    }
    rug(room,.3,.65,5.78,4.85,['#ce9861',milk,'#893729','#2e5360',milk]);
    const sofa=group(room,-2.7,0,1.46,pi/2);
    box(sofa,dark,0,.23,0,4.38,.37,1.6,.1);
    box(sofa,plaid,0,.92,-.64,4.52,1.55,.5,.21);
    for(const s of [-1,1]){
      box(sofa,plaid,s*2.03,.75,.02,.49,1.09,1.93,.18);
      box(sofa,plaid,s*.87,.56,.16,1.71,.49,1.46,.14);
      box(sofa,plaid,s*.87,1.2,-.32,1.71,1.01,.47,.2).rotation.x=-.17;
      box(sofa,s===1?red:'#efe1c3',s*1.29,1.04,.11,.75,.72,.29,.14).rotation.z=s*.24;
    }
    const tree=group(room,-2.33,0,-2.27);
    cyl(tree,dark,0,.55,0,.18,1.1);
    for(let i=0;i<6;i++){
      const r=1.38-.19*i, h=.56+i*.53;
      cyl(tree,i%2?pine:'#255635',0,h+.66,0,r,1.32,.035);
      for(let j=0;j<15;j++){
        const a=j*2.4+i*.4, t=.05+random()*.33;
        ball(tree,j%3===0?red:j%3===1?lit:brass,Math.cos(a)*r*(1-t),h+t*1.32,Math.sin(a)*r*(1-t),j%3===1?.044:.077);
      }
    }
    for(let i=0;i<5;i++){
      const a=i*2*pi/5;
      const ray=ball(tree,lit,Math.sin(a)*.13,4.47+Math.cos(a)*.13,0,.065,.166,.049);
      ray.rotation.z=-a;
    }
    lamp(room,-1.5,2.13,-1.34,4);
    for(const [x,z,w,h,c] of [[-1.6,-.89,.8,.7,red],[-.76,-1.6,.63,.41,'#d89a4c'],[-.57,-2.63,.91,.75,red],[-2.59,-.75,.83,.42,pine]]){
      box(room,c,x,h/2,z,w,h,w*.83,.03);
      box(room,milk,x,h/2,z,.11,h+.015,w*.83+.02);
      box(room,milk,x,h/2,z,w+.02,h+.027,.1);
      for(const s of [-1,1])ball(room,brass,x+s*.074,h+.06,z,.115,.063,.06).rotation.z=s*.52;
    }
    box(room,dark,.56,.59,-3,2.29,1.18,1.42,.055);
    box(room,oak,.56,1.22,-3,2.45,.13,1.51);
    books(room,-.4,.14,-2.48,15);
    box(room,'#242120',.56,.92,-2.55,1.96,.36,.69,.033);
    box(room,'#090909',.26,.94,-2.196,.99,.09,.026);
    for(let j=0;j<4;j++)box(room,metal,.96+j*.13,.9,-2.18,.085,.06,.03);
    const tv=group(room,.56,1.29,-2.95);
    box(tv,dark,0,.89,0,2.17,1.78,1.29,.111);
    box(tv,ebony,0,.9,.65,2.03,1.61,.09);
    box(tv,'#697477',-.185,.89,.717,1.48,1.33,.28,.136);
    for(const y of [.95,1.37])cyl(tv,metal,.79,y,.744,.137,.124).rotation.x=pi/2;
    for(let i=0;i<7;i++)box(tv,'#100e10',.78,.3+i*.067,.715,.28,.03,.03);
    for(const side of [-1,1])rod(tv,metal,[0,1.76,0],[side*.71,2.83,.03],.017);
    const shelf=group(room,2.85,0,-3.23);
    for(const s of [-1,1])box(shelf,dark,s*.96,1.73,0,.114,3.46,1.19);
    for(const h of [.1,1.22,2.48,3.47])box(shelf,oak,0,h,0,2,.115,1.19);
    books(shelf,-.76,2.57,.12,12);
    books(shelf,-.76,.16,.15,8);
    plant(shelf,0,3.52,0,.78);
    box(shelf,metal,0,1.74,.15,1.73,.82,.64,.049);
    box(shelf,ebony,0,1.75,.48,1.65,.74,.037);
    box(shelf,metal,0,1.7,.51,.5,.36,.05);
    for(const s of [-1,1]){
      cyl(shelf,'#474143',s*.55,1.72,.533,.25,.061).rotation.x=pi/2;
      ring(shelf,metal,s*.55,1.72,.57,.25,.017,true);
      box(shelf,ebony,s*.58,2.24,.1,.049,.24,.06);
    }
    box(shelf,ebony,0,2.36,.1,1.21,.052,.061);
    ball(room,'#c15723',3.16,.49,-1.72,.49);
    for(let i=0;i<3;i++)ring(room,'#36211b',3.16,.49,-1.72,.49,.013,true).rotation.y=i*pi/3;
    ring(room,ebony,3.16,.49,-1.72,.49,.013);
    const table=group(room,-.38,0,.71);
    for(const x of [-.56,.56])for(const z of [-.97,.97])box(table,dark,x,.36,z,.124,.72,.124);
    box(table,oak,0,.77,0,1.47,.16,2.36,.06);
    cup(table,.02,.85,.54);
    cyl(table,red,0,1,-.36,.25,.3,.44);
    for(let i=0;i<38;i++)ball(table,random()>.5?milk:'#e8bd70',random()*.5-.25,1.14+random()*.131,-.61+random()*.5,.069);
    const gift=group(room,2.1,.07,2.01,-.15);
    box(gift,milk,0,.21,0,2.43,.34,1.75);
    for(const s of [-1,1]){
      box(gift,red,0,.29,s*.88,2.49,.57,.065);
      box(gift,red,s*1.21,.29,0,.067,.57,1.76);
    }
    box(gift,red,0,1.09,-1.18,2.5,1.68,.091,.035).rotation.x=-.38;
    for(const side of [-1,1]){
      const shoe=group(gift,0,.5,side*.394,-.02);
      box(shoe,milk,0,.067,0,2.11,.21,.665,.097);
      box(shoe,red,.01,-.027,0,2.13,.079,.673,.036);
      box(shoe,red,-.021,.251,0,2.065,.31,.64,.15);
      box(shoe,milk,.13,.406,0,1.44,.47,.652,.2);
      box(shoe,ebony,.578,.603,0,.83,.77,.635,.17);
      box(shoe,red,.615,.645,0,.75,.401,.674,.106);
      ball(shoe,ebony,.56,.96,0,.328,.067,.248);
      for(let i=0;i<5;i++)rod(shoe,ebony,[-.565+i*.18,.5+i*.088,-.23],[-.545+i*.18,.5+i*.088,.23],.037);
    }
    anchors.push([2.66,1.4,2.47],[.84,.96,-2.1],[.47,2.25,-2.08],[2.93,1.76,-2.62]);
  }

  function makeDesk(){
    const white='#fcf5fc', blue='#529fdf', metallic='#b6b8d8', aqua='#4cc4cd', lime='#c3df26', navy='#30366d';
    const desk=group(room,.04,0,-1.4);
    for(let j=0;j<11;j++)box(wallLeft,white,0,4.22-j*.154,-3.52,5.86,.07,.241,.025).rotation.x=.35;
    for(const x of [-2.31,2.31]){
      box(desk,'#a8acd6',x,.88,0,1.18,1.75,2.09,.069);
      for(let i=0;i<3;i++){
        box(desk,'#d1d4ed',x,.38+i*.53,1.06,1.11,.48,.1,.042);
        box(desk,metallic,x,.45+i*.53,1.13,.37,.064,.08,.024);
      }
    }
    box(desk,white,0,1.83,.06,6.64,.21,2.88,.1);
    const screen=surface('#82c9f6',p=>{
      p.fillStyle='#f3fbff';p.fillRect(52,47,408,421);
      p.fillStyle='#254bb4';p.fillRect(52,47,408,59);
      p.fillStyle='white';p.font='bold 29px sans-serif';p.fillText('Friends',74,86);
      for(let i=0;i<5;i++){
        p.fillStyle=i<3?'#87bf21':'#999cb3';p.beginPath();p.arc(100,157+63*i,15,0,pi*2);p.fill();
        p.fillStyle='#5074b6';p.fillRect(140,150+63*i,132+random()*125,13);
      }
    },true);
    const pc=group(desk,-.18,1.94,-.43,.15);
    box(pc,aqua,0,.87,-.12,2.11,1.74,1.62,.32);
    box(pc,white,0,.88,.593,2.04,1.64,.39,.19);
    box(pc,navy,0,.94,.794,1.724,1.31,.12,.059);
    box(pc,screen,0,.94,.859,1.62,1.218,.025);
    ball(pc,aqua,0,.197,.8,.074);
    for(const side of [-1,1]){
      const speaker=group(desk,side*1.54-.12,2.394,-.32,-side*.28);
      box(speaker,white,0,0,0,.42,.91,.52,.092);
      for(const h of [-.19,.19])cyl(speaker,metallic,0,h,.27,.155,.05).rotation.x=pi/2;
    }
    box(desk,blue,.03,1.976,1.05,2.28,.084,.69,.041);
    for(let i=0;i<4;i++)for(let j=0;j<14;j++)box(desk,white,-.967+j*.151,2.048,.83+i*.146,.135,.062,.124,.018);
    box(desk,navy,1.86,1.956,.95,.98,.027,.79);
    ball(desk,white,1.91,2.052,.95,.17,.113,.27);
    const phone=group(desk,-2.56,1.964,.31,.24);
    box(phone,lime,0,.179,0,.943,.373,.871,.14);
    box(phone,'#aac817',0,.395,-.21,1.092,.23,.248,.107);
    for(const x of [-.43,.43])ball(phone,lime,x,.365,-.21,.168,.167,.162);
    for(let i=0;i<3;i++)for(let j=0;j<3;j++)box(phone,milk,-.17+j*.17,.38,.017+i*.123,.112,.031,.074);
    wire(phone,'#99aa2a',[[-.5,.42,-.18],[-.7,.12,.08],[-.58,.039,.57],[-.26,.052,.62],[-.214,.15,.4]],.029);
    const player=group(desk,-1.704,1.965,1.098,-.31);
    box(player,white,0,.05,0,.496,.109,.72,.05);
    box(player,'#87adbc',0,.11,-.155,.397,.012,.234);
    cyl(player,metallic,0,.112,.14,.153,.014);
    cyl(player,white,0,.127,.14,.059,.02);
    wire(player,white,[[.18,.061,-.32],[.44,.041,-.38],[.55,.04,.08],[.437,.04,.25]],.015);
    ball(player,white,.434,.063,.263,.062);
    const lampX=2.65;
    cyl(desk,metallic,lampX,2.18,-.62,.301,.47,.17);
    cyl(desk,'#c4e72c',lampX,2.584,-.62,.16,.372,.305);
    cyl(desk,'#dcfa52',lampX,3.144,-.62,.305,.751,.131);
    cyl(desk,metallic,lampX,3.61,-.62,.141,.189,.074);
    lamp(desk,lampX,3,-.52,1.4,0xc9e9ff);
    for(let j=0;j<9;j++)cyl(desk,[aqua,metallic,'#b790d5'][j%3],-2.6,1.97+j*.047,-.75,.415,.044);
    cyl(desk,navy,-2.6,2.38,-.75,.069,.01);
    const chair=group(room,.47,0,1.3,-.34);
    for(let i=0;i<5;i++){
      const x=.84*Math.cos(i*1.257),z=.84*Math.sin(i*1.257);
      rod(chair,metallic,[0,.32,0],[x,.18,z],.071);
      ball(chair,navy,x,.153,z,.124);
    }
    cyl(chair,metallic,0,.68,0,.119,.91);
    box(chair,blue,0,1.114,0,1.56,.248,1.306,.12);
    box(chair,'#5376ba',0,1.86,.593,1.545,1.55,.238,.117).rotation.x=.17;
    cyl(room,'#b597cf',.464,.041,1.24,2.21,.07);
    for(let j=0;j<3;j++)ring(room,'#e3ccf2',.46,.079,1.24,2.05-j*.088,.024);
    framed(wallBack,1.42,3.31,-3.82,3.19,1.92,oak,white);
    for(let i=0;i<6;i++){
      const note=group(wallBack,.4+i%3*1.02,2.913+Math.floor(i/3)*.86,-3.708);
      note.rotation.z=random()*.42-.21;
      box(note,white,0,0,0,.666,.73,.039);
      box(note,['#cf888d','#8b88ca','#84bec5'][i%3],0,.048,.035,.559,.535,.024);
      ball(note,lime,0,.31,.084,.048);
    }
    box(wallBack,white,-2.22,3.36,-3.57,2.55,.116,.65);
    books(wallBack,-3.29,3.43,-3.51,10);
    plant(wallBack,-1.5,3.42,-3.53,.72);
    const rack=group(room,3.37,0,1.64,-pi/2);
    for(const s of [-1,1])cyl(rack,metallic,s*.97,1.774,0,.045,3.46);
    rod(rack,metallic,[-1.03,3.49,0],[1.03,3.49,0],.052);
    box(rack,'#3f568f',.26,2.957,.009,1.04,.68,.22,.069);
    for(const x of [-.005,.525]){
      box(rack,'#496daa',x,1.585,.037,.465,2.24,.224,.073);
      box(rack,'#263e72',x,.52,.039,.471,.08,.231);
      box(rack,'#e3b463',x+.191,1.59,.151,.014,2.135,.014);
    }
    ring(rack,'#814880',-.63,3.175,0,.284,.043,true);
    box(rack,'#b86fb2',-.623,2.712,.02,.794,.516,.305,.12);
    anchors.push([-.176,2.97,-.86],[-2.53,2.44,-1.1],[-1.67,2.13,-.33],[3.32,1.98,1.97],[-2.56,2.44,-2.15]);
  }
}
