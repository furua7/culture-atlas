// Coordinates are in model units; Y is up. Each wall can move out of view independently.
function makeRoom(THREE, period, exhibit) {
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
  // A profile row is [height, half-width, half-depth, rear offset, gathers].
  // Keep the three axes independent, including when viewed in profile.
  function garment(parent,id,cloth,accent,shawl=false){
    const P=group(parent), is=keys=>keys.split(' ').includes(id);
    const high=is('column flare'),cage=is('hoop half'),hip=id==='drop';
    const waist=high?2.43:hip?1.59:id==='puff'?2.18:2.01;
    const hem=id==='mini'?1.34:is('utility circle drop')?.92:id==='full'?.58:.27;
    const waistX=high?.283:hip?.336:id==='mini'?.306:.232;
    const waistZ=high?.201:hip?.207:.176;
    const rim=({column:.449,flare:.692,puff:.757,balloon:.96,slope:.947,hoop:1.07,half:.934,bustle:.806,shelf:.736,sbend:.741,hobble:.286,drop:.445,bias:.686,utility:.502,full:1.064,circle:1.114,mini:.446,glitter:.941})[id];
    const pleats=is('column flare')?16:is('drop utility')?10:18;
    const stand='#af743a',linen='#ffefd4',edge=accent;
    cyl(P,dark,0,.055,0,.394,.104,.365);cyl(P,stand,0,.122,0,.256,.043,.205);
    cyl(P,brass,0,1.61,0,.039,2.994);cyl(P,oak,0,2.976,0,.127,.273,.111);
    cyl(P,brass,0,3.116,0,.135,.043,.092);ball(P,brass,0,3.19,0,.063,.075,.063);
    function point(row,a,lift=0){
      const [y,x,d,z=0,gather=0]=row;
      const fold=1+gather*(Math.cos(pleats*a)+.21*Math.cos(2*pleats*a));
      return [(x*fold+lift)*Math.sin(a),y,z+(d*fold+lift)*Math.cos(a)];
    }
    // Indexed closed seam with smooth normals. Build upward, including the
    // inside lip at the hem and the shoulder slope up to the neck.
    function fabric(rows,color,lift=0){
      const N=96,v=[],ix=[];
      rows.forEach((row,j)=>{
        for(let i=0;i<N;i++){
          v.push(...point(row,i*2*pi/N,lift));
          if(!j)continue;
          const a=(j-1)*N+i,b=(j-1)*N+(i+1)%N;
          ix.push(a,b,a+N,b,b+N,a+N);
        }
      });
      const geometry=new T.BufferGeometry();
      geometry.setAttribute('position',new T.Float32BufferAttribute(v,3));
      geometry.setIndex(ix);geometry.computeVertexNormals();
      mesh(P,geometry,color,0,0,0);
    }
    const bodice=[[waist,waistX,waistZ]];
    if(hip)bodice.push([1.79,.329,.213],[2.04,.307,.196]);
    if(!high)bodice.push([2.32,id==='mini'?.324:hip?.313:.274,.202]);
    const lean=id==='sbend'?.104:0;
    bodice.push([2.49,.317,.235,lean*.7],[2.59,.351,.249,lean],[2.70,.357,.214,lean*.8],
      [2.786,id==='utility'?.432:.39,.177,lean*.4],[2.834,.352,.16],[2.906,.184,.135],[2.919,.112,.116]);
    fabric(bodice,cloth);
    const neck=is('column flare puff bias glitter circle full')?2:1;
    fabric(bodice.slice(-neck-1),is('column flare')?edge:linen,.006);
    function skirtAt(u){
      const y=waist-(waist-hem)*u;
      let f=u**.78,z=0,ratio=.81;
      if(high)f=.38*(1-Math.exp(-u*6))+.62*u;
      if(is('hoop half balloon'))f=Math.sin(1.45*u**.84);
      if(is('full circle'))f=Math.sin(1.22*u**.85)/Math.sin(1.22);
      if(is('utility bias glitter hobble sbend mini')){
        const hip=(id==='mini'?.035:.13)*Math.sin(Math.min(1,u*3.3)*pi/2)*Math.pow(1-u,1.35);
        f=u**(id==='glitter'?1.7:is('bias sbend')?3.32:1.12);
        if(id==='hobble')f=1-Math.pow(1-u,3);
        let x=waistX+(rim-waistX)*f+hip;
        if(id==='sbend')z=-.224*Math.sin(u*1.8);
        return [y,x,waistZ+(x-waistX)*.74,z,.012+.038*u];
      }
      if(id==='half')z=-.347*Math.sin(u*1.65);
      if(is('bustle shelf')){
        const shelf=id==='shelf';
        const volume=(1-Math.exp(-Math.max(0,u-.026)*(shelf?24:7)))*(shelf?.452:.349)*(1-.55*u);
        const x=waistX+(rim-waistX)*u**.86;
        return [y,x,waistZ+.44*u+volume,-volume,.021+.025*u];
      }
      const x=waistX+(rim-waistX)*f;
      return [y,x,waistZ+(rim*ratio-waistZ)*f,z,cage?0:(id==='column'?.032:.053)*(.38+.62*u)];
    }
    const rows=Array.from({length:33},(_,i)=>skirtAt(i/32));
    if(cage){
      for(let j=1;j<=8;j++){
        const [y,x,d,z]=skirtAt(j/8);
        ring(P,brass,0,y,z,x,.018).scale.y=d/x;
      }
      for(let j=0;j<12;j++)wire(P,linen,rows.filter((_,k)=>k%4===0).map(row=>point(row,j*pi/6)),.014);
    }else{
      fabric([[hem,.035,.035,rows[32][3]],...rows.slice().reverse()],cloth);
      const band=(u,h,tone)=>fabric([skirtAt(u),skirtAt(u-h)],tone,.008);
      band(.984,id==='circle'?.092:.018,edge);
      if(!is('mini utility bias'))band(.94,.009,id==='column'?edge:linen);
      if(is('bustle shelf')){
        for(let j=0;j<4;j++){
          const u=.23+j*.135;
          const trim=[];
          for(let n=0;n<=28;n++){
            const v=n/28;
            trim.push(point(skirtAt(u+.087*Math.sin(pi*v)),pi*(.47+v*1.06),.012));
          }
          wire(P,j%2?cloth:edge,trim,.022);
        }
      }
      if(id==='glitter')for(let i=0;i<72;i++)ball(P,i%3?brass:lit,...point(skirtAt(.16+(i%9)*.089),i*2.4,.005),.015);
    }
    fabric([[waist-.055,...skirtAt(.055/(waist-hem)).slice(1)],[waist,waistX,waistZ],[waist+.039,waistX+.009,waistZ+.005]],edge,.01);
    for(const k of [-1,1]){
      const big=id==='balloon',mid=id==='puff',short=high||is('full circle drop mini');
      const width=big?.329:mid?.231:short?.132:id==='slope'?.142:.114;
      const sleeve=group(P,k*(big?.583:mid?.51:.399),id==='slope'?2.59:2.663,0);
      sleeve.rotation.z=k*(big?.23:.135);
      if(!is('bias glitter')){
        const h=big?.328:mid?.245:short?.147:.183;
        ball(sleeve,cloth,0,0,0,width,h,width*.96);
        if(!short){
          const len=big?.493:.617;
          cyl(sleeve,cloth,0,-h*.61-len/2,0,.082,len,big?.174:mid?.14:.108).scale.z*=.92;
          cyl(sleeve,linen,0,-h*.61-len,0,.09,.052,.096);
        }else ring(sleeve,edge,0,-h*.66,0,width*.76,.013);
      }
    }
    if(id==='drop'){
      // Alternating strands fringe the dropped hem; the tie sits at the hip.
      for(let i=0;i<40;i++){
        const [x,y,z]=point(skirtAt(.98),i*pi/20,.002);
        rod(P,i%4===0?edge:cloth,[x,y,z],[x*1.035,hem-(i%2?.12:.085),z*1.035],.012);
      }
      ball(P,edge,.263,waist,.157,.088,.079,.047);
      for(const k of [-1,1])rod(P,edge,[.263,waist,.157],[.268+k*.058,waist-.289,.21],.026);
    }
    if(id==='utility'){
      for(const k of [-1,1]){
        wire(P,linen,[[k*.23,2.84,.14],[k*.16,2.66,.218],[0,2.45,.234]],.022);
        const flap=box(P,cloth,k*.226,1.683,.193,.172,.092,.041,.015);
        flap.rotation.y=k*.538;
        ball(P,brass,k*.227,1.683,.222,.016);
      }
    }
    if(high){
      // Tie at the back, with the ends following the drape rather than
      // a rigid scarf cutting through the front of the skirt.
      for(const k of [-1,1]){
        ball(P,edge,k*.083,waist,-.223,.11,.052,.041).rotation.z=k*.28;
        wire(P,edge,rows.slice(0,k>0?12:15).map((row,i)=>point(row,pi+k*(.05+i*.026),.015)),.022);
      }
    }else if(!is('bias glitter drop mini'))for(const row of bodice.slice(1,-3))ball(P,brass,0,row[0],row[2]+(row[3]||0)+.009,.021);
    if(shawl){
      for(const k of [-1,1]){
        const path=[[k*.35,2.79,-.105],[k*.39,2.71,.122],[k*.321,2.51,.21],[k*.348,2.06,.23],[k*.397,1.44,.203]];
        for(let i=-3;i<=3;i++)wire(P,Math.abs(i)===2?brass:edge,path.map(([x,y,z])=>[x+i*.026,y,z-i*k*.015]),.019);
        for(let i=-3;i<=3;i++)rod(P,brass,[k*.397+i*.026,1.44,.203-i*k*.015],[k*.397+i*.028,1.32,.21-i*k*.015],.009);
      }
    }
    return P;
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
    box(parent,fabricPattern(surface,colors[0],colors[1],period),x,.033,z,w,.055,d,.022);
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
  function finishRoom(){
    refineRoom({T,period,exhibit,room,wallLeft,wallBack,surface,shape,mesh,group,
      box,cyl,ring,ball,rod,wire,lamp,framed,plant,random,pi,oak,dark,brass,ebony,milk,lit});
    batchFurniture(T,room,wallLeft,wallBack);
    return {room,wallLeft,wallBack,anchors};
  }
  // The puzzle builder shares primitives, not any existing exhibition.
  if(exhibit?.puzzle)return buildEraScene({T,garment,room,wallLeft,wallBack,surface,shape,mesh,
    group,box,cyl,ring,ball,rod,wire,lamp,framed,rug,plant,books,pi,oak,dark,brass,ebony,milk,lit},exhibit.puzzle);
  if(exhibit?.paint)return gallery(exhibit);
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
  return finishRoom();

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
    const skin=period===1950?(x>0?'#bb805d':'#e5ae79'):'#d99b6c', hair='#302122';
    for(const s of [-1,1]){
      rod(p,ebony,[s*.14,0,0],[s*.14,standing?-1.08:-.44,standing?0:.56],.118);
      if(standing)ball(p,ebony,s*.14,-1.07,.058,.127,.095,.206);
      if(!standing)rod(p,ebony,[s*.14,-.44,.56],[s*.14,-.95,.56],.1);
    }
    cyl(p,coat,0,.42,0,.34,.8,.28).scale.z=.255;
    if(standing&&period===1920){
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
      if(period===1950){elbow[1]=.4;elbow[2]=.06;hand[1]=.14;hand[2]=.17;hand[0]=side*.36;}
      rod(p,coat,[side*.25,.81,0],elbow,.113);
      rod(p,coat,elbow,hand,.092);
      ball(p,skin,...hand,.094);
      if(hat)ball(p,hair,side*.223,1.21,-.031,.1,.242,.189);
    }
    // A cuff, a parted hairline and a collar still read at dollhouse scale.
    for(const k of [-1,1]){
      ball(p,skin,k*.253,1.228,.006,.055,.077,.04);
      rod(p,milk,[k*.177,.899,.147],[k*.036,.811,.224],.031);
      if(!standing)ball(p,ebony,k*.14,-.938,.624,.139,.067,.183);
    }
    for(let j=0;j<3;j++)ball(p,brass,0,.351+j*.153,.245,.026);
    if(!hat){
      for(let j=0;j<5;j++)ball(p,hair,-.169+j*.076,1.47+.033*Math.sin(j),.133,.097,.082,.103);
    }
    if(period===1950&&hat){
      cyl(p,coat,0,-.117,0,.493,.659,.332);
      ring(p,milk,0,-.423,0,.49,.017);
    }
    if(hat){
      cyl(p,'#aa4026',0,1.48,0,.41,.05);
      ball(p,'#b74228',0,1.51,0,.314,.22,.304);
      cyl(p,ebony,0,1.56,0,.314,.061);
      ball(p,brass,.31,1.56,0,.063);
    }
    if(standing&&period===1920){
      box(p,ebony,0,.48,.184,.49,.72,.087,.04);
      cyl(p,brass,0,.96,.91,.19,.32,.122);
      cyl(p,ebony,0,1.14,.91,.136,.032);
      ball(p,brass,0,1.18,.91,.045);
      wire(p,brass,[[0,.91,1.02],[0,1.11,1.21],[0,1.09,1.35]],.03);
    }
    return p;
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
  // Additional galleries use the same units, lighting and camera as the three
  // original rooms. Items attached to a wall cut away with that wall.
  function gallery(exhibit) {
    const {year:Y,paint:C,wall:W}=exhibit;
    const A=milk,B=ebony,F=brass,D=dark,O=oak,steel='#a4aaac',ink='#222331';
    const late=Y>=1950, newer=Y>=2005;
    const trim=late?(newer?'#fff6ea':C):D;
    const counter=late?A:O;
    const X=room,L=wallLeft,R=wallBack;
    const g=(x,z,angle=0,y=0)=>group(X,x,y,z,angle);
    const b=box,s=ball,c=cyl,t=ring;
    const mark=(...points)=>anchors.push(...points);
    function board(P,x,y,z,w,h,label,bg=C,fg=A){
      const print=surface(bg,p=>{
        p.textAlign='center';p.textBaseline='middle';p.fillStyle=fg;
        p.font='bold 120px '+(late?'Arial':'Georgia');
        p.save();p.translate(256,260);p.scale(428/Math.max(1,p.measureText(label).width),2.46);
        p.fillText(label,0,0);p.restore();
        p.strokeStyle=fg;p.lineWidth=6;p.strokeRect(12,19,488,474);
      });
      framed(P,x,y,z,w,h,print,trim);
    }
    function page(P,x,y,z,w=.82,d=1.04,a=0,col=A){
      const q=group(P,x,y,z,a);
      b(q,col,0,.026,0,w,.05,d);
      for(let i=0;i<7;i++)b(q,i?B:C,0,.054,(i-3)*d*.106,w*(i===0?.55:.78),.006,i?.013:.053);
      return q;
    }
    function table(x,z,w,d,h=1.4,top=counter,leg=trim,a=0){
      const q=g(x,z,a,h);
      b(q,top,0,-.075,0,w,.15,d,.045);
      b(q,leg,0,-.22,0,w-.19,.18,d-.19);
      for(const i of [-1,1])for(const j of [-1,1]){
        const u=i*(w/2-.17),v=j*(d/2-.16);
        c(q,leg,u,-h/2,v,.074,h,.102);
        c(q,leg,u,.095-h,v,.107,.105);
      }
      return q;
    }
    function stool(x,z,a=0,col=C,back=true){
      const q=table(x,z,1,1,.92,trim,trim,a);
      b(q,col,0,.08,0,1.04,.18,1.04,.08);
      if(back){
        for(const i of [-1,1])c(q,trim,i*.425,.56,.42,.056,1.17);
        b(q,col,0,.85,.42,.98,.55,.14,.06);
      }
      return q;
    }
    function chest(x,z,w,h=1.47,col=O,a=0){
      const q=g(x,z,a,h);
      b(q,col,0,-h/2,0,w,h,1.27,.05);
      b(q,counter,0,-.05,0,w+.13,.12,1.4,.04);
      for(let i=0;i<3;i++){
        b(q,col,0,-.15-(i+.5)*(h-.2)/3,.66,w-.18,(h-.25)/3-.023,.08,.03);
        for(const k of [-1,1])s(q,F,k*w*.28,-.15-(i+.5)*(h-.2)/3,.73,.056);
      }
      return q;
    }
    function candle(P,x,z,h=.72){
      c(P,F,x,.04,z,.17,.075);c(P,F,x,h*.4,z,.048,h*.8);
      c(P,F,x,h*.74,z,.102,.12);c(P,A,x,h,z,.064,h*.49);
      s(P,lit,x,h*1.31,z,.045,.116,.045);
    }
    function flowers(P,x,z,col=C){
      s(P,'#49828b',x,.25,z,.206,.28,.206);c(P,'#49828b',x,.49,z,.09,.24,.135);
      for(let i=0;i<8;i++){
        const a=i*2.4,u=x+.24*Math.sin(a),v=z+.22*Math.cos(a),h=.75+random()*.32;
        rod(P,'#50834d',[x,.48,z],[u,h,v],.018);
        s(P,i%2?col:'#ffc063',u,h,v,.105,.116,.105);
      }
    }
    function jars(P,x,y,z,n,col=C,scale=1){
      for(let i=0;i<n;i++){
        const q=group(P,x+i*.48*scale,y,z);q.scale.setScalar(scale);
        const h=.45+.14*(i%3);
        c(q,[col,'#ac4c34','#e7ae55','#507e72'][i%4],0,h/2,0,.203,h);
        c(q,A,0,h*.5,0,.205,h*.42);c(q,F,0,h,0,.216,.06);
      }
    }
    function rack(P,x,y,w,n=3,type='books'){
      for(let i=0;i<n;i++){
        const h=y+i*.88;
        b(P,trim,x,h,-3.53,w,.1,.73);
        if(type==='books')books(P,x-w*.5+.15,h+.06,-3.46,Math.floor((w-.22)/.134));
        else jars(P,x-w*.5+.28,h+.06,-3.49,Math.floor(w/.48));
      }
    }
    function pendant(x,z,h=3.45,col=C){
      c(X,B,x,(4.64+h)/2,z,.019,4.64-h);
      c(X,col,x,h,z,.41,.34,.15);s(X,lit,x,h-.15,z,.18);
      c(X,F,x,h+.2,z,.09,.12);
    }
    function poster(P,x,y,z,w,h,palette=[C,'#e5ab52','#355f62']){
      const art=surface('#f6e3c5',p=>artPrint(p,Y,palette,x<-.5?0:x>.5?2:1));
      framed(P,x,y,z,w,h,art,trim);
    }
    function windowBay(P,x,w,curtains=false){
      const sky=surface('#adc9dd',p=>windowLandscape(p,Y,random),true);
      framed(P,x,2.85,-3.8,w,2.59,sky,trim);
      for(let i=0;i<=4;i++)b(P,trim,x+(i/4-.5)*w,2.85,-3.72,.066,2.65,.09);
      for(let j=0;j<3;j++)b(P,trim,x,1.55+j*1.3,-3.72,w+.1,.075,.1);
      b(P,trim,x,1.5,-3.64,w+.39,.12,.38);
      if(curtains)for(const k of [-1,1])for(let i=0;i<5;i++)
        c(P,C,x+k*(w*.5-i*.113),2.8,-3.55+i%2*.08,.11,2.92,.093);
    }
    function dress(x,z,col,hoops=false,a=.45){
      const id=hoops?'hoop':Y===1800?'column':Y===1820?'puff':'slope';
      return garment(g(x,z,a),id,col,Y===1800?C:F,Y===1800);
    }
    function screen(P,x,y,z,w,h,col,frame=ink,label=''){
      b(P,frame,x,y,z,w,h,.32,.1);
      b(P,col,x,y,z+.168,w-.18,h-.18,.045,.021);
      if(label)board(P,x,y,z+.218,w*.61,h*.42,label,ink,A);
    }
    function bear(P,x,y,z,size,col='#b97643'){
      const q=group(P,x,y,z,.28);q.scale.setScalar(size);
      s(q,col,0,.52,0,.45,.52,.36);s(q,col,0,1.15,0,.47,.42,.405);
      s(q,'#efc796',0,1.049,.32,.262,.186,.128);
      s(q,B,0,1.089,.442,.075,.053,.046);
      for(const i of [-1,1]){
        s(q,col,i*.35,1.47,0,.172);s(q,'#efc796',i*.35,1.47,.087,.111);
        s(q,B,i*.178,1.2,.379,.041);
        s(q,col,i*.49,.62,0,.16,.289,.166).rotation.z=i*.44;
        s(q,col,i*.319,.23,.337,.22,.231,.31);
      }
      c(q,C,0,.832,0,.342,.084);
    }
    function sofa(x,z,w,col,a=0){
      const q=g(x,z,a);
      b(q,col,0,.43,0,w,.67,1.76,.16);
      b(q,col,0,1.15,-.78,w,1.65,.43,.2);
      for(let i=0;i<3;i++){
        const u=(w-.52)/3;
        b(q,col,(i-1)*u,.83,.09,u-.022,.32,1.47,.14);
        b(q,col,(i-1)*u,1.42,-.52,u-.021,1.05,.39,.16).rotation.x=-.11;
      }
      for(const i of [-1,1]){
        b(q,col,i*(w/2-.15),.89,0,.37,.997,1.79,.17);
        b(q,i<0?A:'#edaa43',i*(w/2-.76),1.3,-.15,.81,.8,.31,.14).rotation.z=i*.29;
      }
      return q;
    }
    function phone(P,x,y,z,angle=0){
      const q=group(P,x,y,z,angle);
      b(q,ink,0,0,0,.55,.093,.97,.044);b(q,'#76d5e7',0,.052,0,.46,.02,.76);
      for(let i=0;i<3;i++)for(let j=0;j<2;j++)b(q,[C,A,'#fed353'][i],j*.19-.1,.072,i*.177-.218,.124,.02,.112);
      return q;
    }
    function trousers(P,x,y,z,col,wide=.4){
      b(P,col,x,y,z,wide*2+.065,.49,.18,.05);
      for(const k of [-1,1]){
        b(P,col,x+k*(wide/2+.022),y-1.18,z,wide,2,.16,.035);
        b(P,'#93adcf',x+k*(wide/2+.022),y-2.094,z,wide+.01,.108,.184);
        b(P,'#334874',x+k*wide*.51,y-.045,z+.095,wide*.67,.252,.024);
      }
      b(P,'#b88a56',x+.23,y+.164,z+.101,.214,.122,.026);
    }
    function shoe(P,x,y,z,col,boot=false){
      const q=group(P,x,y,z,-.43);
      b(q,A,0,.083,0,.451,.16,.91,.069);
      b(q,col,0,.22,0,.465,.239,.89,.115);
      b(q,col,0,boot?.47:.298,-.217,.417,boot?.59:.29,.452,.096);
      for(let i=0;i<3;i++)b(q,A,0,.354,.018+i*.094,.279,.023,.031);
    }
    // Recessed paneling, tile and shop fronts vary by decade.
    L.rotation.y=pi/2;
    b(X,trim,0,-.22,0,8.24,.42,8.24,.07);
    const tiled=[1930,1940,2010,2020].includes(Y);
    if(tiled){
      for(let i=0;i<10;i++)for(let j=0;j<10;j++)
        b(X,(i+j)%2?A:W,(i-4.5)*.81,-.036,(j-4.5)*.81,.799,.07,.799);
    }else{
      const woods=late?[W,'#cbb393','#d4b995']: [O,woodgrain('#9b6037'),woodgrain('#b77747')];
      for(let i=0;i<22;i++)b(X,late?(Y===1970?'#423651':woods[1+i%2]):woods[i%3],0,-.035,-3.91+i*.372,8.18,.07,.365);
    }
    for(const P of [L,R]){
      b(P,W,0,2.27,-4,8.13,4.54,.17);
      b(P,trim,0,4.56,-4,8.23,.13,.26);
      b(P,trim,0,.14,-3.87,8.16,.28,.16);
      for(const k of [-1,1])b(P,trim,k*4,2.26,-3.94,.18,4.57,.25);
      if(!newer||tiled){
        b(P,trim,0,1.445,-3.841,8,.098,.142);
        for(let i=0;i<16;i++)b(P,late?C:O,i*.5-3.75,.764,-3.89,.476,1.195,.092);
      }
    }
    if(![1870,1910,1950,1970,2010,2015].includes(Y))windowBay(L,0,5.57,[1800,1820,1840,1960,2005].includes(Y));
    if([1800,1820,1840,1850,1880,1900,1960,2005,2025].includes(Y))rug(X,.08,.76,5.69,3.91,[C,A,'#de9e4b',A]);
    switch(Y){
      case 1800:{
        const q=table(.32,.45,4.86,2.42,1.48,A,D,-.11);
        b(q,A,0,-.32,0,4.87,.51,2.43,.08);
        for(const k of [-1,1]){
          candle(q,k*1.86,-.72,1.09);
          for(const i of [-1,1]){
            c(q,'#62828a',k*1.26,.047,i*.68,.427,.073);
            c(q,A,k*1.26,.093,i*.68,.378,.04);
            rod(q,F,[k*1.26+.47,.06,i*.68-.28],[k*1.26+.47,.06,i*.68+.28],.024);
          }
          stool(.31+k*1.26,2.38,-.11);stool(.31+k*1.26,-1.48,pi-.11);
        }
        c(q,F,-.524,.14,0,.27,.28,.08);c(q,A,-.524,.31,0,.6,.089);
        c(q,'#c78736',-.524,.49,0,.492,.29,.43);
        s(q,A,-.524,.65,0,.344,.27,.344);s(q,'#9b302c',-.52,.91,0,.082);
        c(q,C,.687,.124,0,.5,.212,.57);
        for(let i=0;i<24;i++)s(q,'#f3cb64',.67+.42*Math.sin(i*1.31)*Math.sqrt(i/24),.239,.44*Math.cos(i*1.31)*Math.sqrt(i/24),.104,.055,.083);
        dress(2.74,-2.41,A);
        const h=chest(-1.48,-3,3.28);flowers(h,-.93,0);jars(h,.11,.02,0,3);
        poster(R,-1.36,3.239,-3.79,2.57,1.68);mark([-.22,2.32,.38],[.98,1.8,.54],[2.86,2.84,-2.13]);break;
      }
      case 1810:{
        board(R,0,3.39,-3.8,4.92,.93,'377  STRAND');rack(R,-2.89,1.8,1.44,1);
        const q=g(.06,.55,.54);
        for(const i of [-1,1]){
          const x=i*1.68;
          t(q,D,x,1.076,0,1.007,.087,true);t(q,B,x,1.076,0,1.084,.032,true);
          for(let j=0;j<16;j++)rod(q,O,[x,1.076,0],[x+Math.cos(j*pi/8),1.076+Math.sin(j*pi/8),0],.021);
          for(const k of [-1,1])rod(q,O,[x,1.076,k*.12],[x-i*.28,2.31,k*.12],.064);
          s(q,F,x,1.076,0,.153);
        }
        rod(q,O,[-1.48,2.28,0],[1.47,2.33,0],.124);
        s(q,B,-.47,2.47,0,.45,.135,.24);
        rod(q,D,[1.41,2.3,0],[1.23,2.96,0],.085);
        rod(q,D,[1.23,2.96,-.49],[1.23,2.96,.49],.068);
        wire(q,B,[[1.23,2.966,.12],[.3,2.37,.17],[-1.56,2.22,.13]],.015);
        const h=table(1.83,-2.91,3.48,1.12,1.21);page(h,.69,0,0,.9,.76,.21);books(h,-1.36,.02,-.12,6);
        stool(-2.84,2.49,.37);
        mark([0,3.34,-3.69],[1.511,1.32,-.311]);break;
      }
      case 1820:{
        const q=chest(-1.26,-2.62,3.88,1.51);
        s(q,F,0,1.454,-.36,1.146,1.396,.129);s(q,'#b8d7d6',0,1.454,-.298,1.026,1.278,.124);
        for(const k of [-1,1]){candle(q,k*1.61,.06);jars(q,k*1.12,0,.34,1,C,.67)}
        const m=group(q,0,.03,.33,.2);
        c(m,F,0,.25,0,.33,.49,.12);s(m,'#ecc49a',0,.844,0,.43,.55,.41);
        s(m,B,0,1.073,-.106,.489,.52,.442);
        for(const i of [-1,1]){
          for(let j=0;j<3;j++)t(m,D,i*.381,1.02-j*.122,.184,.092,.045,true);
          t(m,D,i*.152,1.718,0,.243,.079,true).scale.y=1.36;
        }
        c(m,F,0,1.435,0,.33,.066);stool(-.86,-1,.45,C,false);
        dress(2.18,.116,'#ba5772');poster(R,2.08,3,-3.8,1.75,1.84);
        const h=table(-2.856,2.44,1.3,1.41,1.257);flowers(h,0,0);mark([-1.26,3.36,-2.29],[2.23,2.59,.2]);break;
      }
      case 1830:{
        for(const x of [-2.66,.04]){
          const q=g(x,-1.89);
          b(q,D,0,.577,0,2.04,.26,3.55);b(q,A,0,.845,0,1.91,.347,3.49,.151);
          b(q,C,0,1.041,.591,1.98,.15,2.208,.064);
          for(let i=0;i<6;i++)b(q,A,0,1.121,1.35-i*.24,1.966,.014,.033);
          b(q,D,0,1.23,-1.735,2,.89,.162,.068);
          b(q,'#f8edd7',0,1.132,-1.083,1.284,.282,.694,.135);
          for(const i of [-1,1])for(const k of [-1,1]){
            c(q,D,k*.936,.89,i*1.662,.076,1.78);s(q,D,k*.936,1.78,i*1.662,.115);
          }
        }
        const q=table(.69,1.97,3.72,1.61);
        page(q,-.9,0,0,.936,1.24,.13);page(q,.914,0,0,1.17,1.32,-.129,'#ddc49b');candle(q,-.113,-.41);
        stool(-1.89,1.56,1.65);chest(2.688,-2.981,2.121);rack(R,2.65,2.02,2.11,2);
        mark([-.21,1.51,1.97],[-2.69,1.177,-1.52],[1.603,1.511,1.97]);break;
      }
      case 1840:{
        const q=g(1.95,1.86,-2.83);
        for(const a of [0,2.094,4.189])rod(q,D,[0,2.02,0],[1.099*Math.sin(a),0,1.099*Math.cos(a)],.073);
        b(q,O,0,2.369,0,1.426,1.022,1.531,.065);
        for(let i=0;i<5;i++)b(q,B,0,2.369,.193+i*.112,1.456,1.063,.057);
        for(let i=0;i<3;i++)c(q,i===2?ink:F,0,2.39,.841+i*.146,.296-i*.024,.224).rotation.x=pi/2;
        b(q,B,0,2.406,-.802,1.135,.81,.05);
        stool(-1.3,-1.83,-2.45);dress(-2.786,1.316,'#456777');
        const h=chest(2.04,-2.93,3.133);b(h,B,-.356,.078,.11,1.227,.131,.87);b(h,steel,-.356,.156,.11,1.074,.03,.707);
        flowers(h,1.011,-.091);poster(R,-1.32,2.833,-3.775,2.423,2.389);board(R,2.176,3.459,-3.794,2.77,.653,'PORTRAITS');
        mark([1.93,2.63,1.96],[1.68,1.69,-2.83],[-2.63,2.509,1.36]);break;
      }
      case 1850:{
        dress(1.88,1.07,C,true);dress(-2.335,-1.7,'#9354ae');
        const q=table(1,-2.64,4.26,1.69);
        for(let j=0;j<6;j++){
          const col=['#91429c','#c46278',A,'#3f7b75','#ce9d3b','#804274'][j];
          c(q,col,-1.679+j*.464,.421,-.381,.19,.817);c(q,A,-1.679+j*.464,.848,-.381,.08,.049);
        }
        b(q,C,-.61,.023,.356,2.126,.045,.65);b(q,O,-.57,.057,.39,1.717,.033,.134).rotation.y=-.122;
        for(let j=0;j<4;j++)b(q,j%2?A:'#a4bed9',1.349,.097+j*.147,.22,1.07,.148,.796,.063);
        board(R,.144,3.427,-3.78,3.813,.852,'MODES');stool(-2.41,1.977,.4,C,false);
        mark([1.891,1.134,1.045],[-2.363,2.298,-1.65],[2.324,2.019,-2.395]);break;
      }
      case 1860:{
        board(R,0,3.368,-3.78,3.715,.94,'CLUB  ROOM');
        const q=table(-.43,-2.617,5.699,1.52,1.12);
        for(const k of [-1,1]){
          const u=group(q,k*1.492,.46,.02,.11*k);
          b(u,'#965333',0,0,0,1.761,.881,1.059,.119);
          for(const i of [-1,1])b(u,B,i*.562,0,0,.118,.916,1.101,.043);
          b(u,F,0,.091,.558,.265,.198,.043);
        }
        const bat=g(-1.9,1.53,-.28);
        for(let j=-1;j<=1;j++)c(bat,A,j*.248,1.03,0,.051,2.06);
        b(bat,O,0,2.053,0,.699,.086,.073);
        const club=group(bat,.618,.076,.448);club.rotation.z=-.23;
        b(club,'#e5b87d',0,.953,0,.497,1.868,.221,.091);c(club,B,0,2.294,0,.081,.951);
        s(bat,'#a12e22',.27,.191,1.05,.185);
        const h=table(1.948,1.59,2.203,1.591,1.111);
        s(h,A,-.59,.258,.126,.265);t(h,'#b44b34',-.59,.258,.127,.264,.013,true);
        s(h,'#965128',.426,.508,0,.513);
        for(let j=0;j<4;j++)t(h,B,.426,.51,0,.512,.012,true).rotation.y=j*pi/4;
        page(q,0,0,.094);plant(X,3.021,.01,-2.455);
        mark([-.92,1.412,1.929],[1.365,1.371,1.736],[2.39,1.731,1.59]);break;
      }
      case 1870:{
        windowBay(L,0,6.286);board(R,0,3.644,-3.766,5.612,.96,'BOOKS  &  PAPERS',A,C);
        rack(R,0,1.327,7.621,2);
        for(const k of [-1,1])rod(X,D,[k*3.833,4.142,.144],[k*3.833,4.474,-3.871],.063);
        for(let j=0;j<18;j++){
          const x=(j-8.5)*.441;
          b(X,j%2?C:A,x,4.432,-.739,.445,.092,1.938).rotation.x=.187;
          b(X,j%2?C:A,x,4.121,.207,.443,.368,.102,.047);
        }
        for(const k of [-1,1])c(X,D,k*3.833,2.11,.144,.078,4.228);
        const h=chest(.041,1.262,6.536,1.511,C);
        for(let j=0;j<6;j++){
          for(let k=0;k<3;k++)b(h,[A,'#d4a753','#51968d'][j%3],j-2.5,.077+.112*k,0,.878,.115,1.02);
          page(h,j-2.5,.36,0,.84,.994,.044,j%2?'#edcc8c':A);
        }
        const q=table(2.93,-1.738,1.339,1.199,1.538);flowers(q,.21,-.19);
        b(q,A,-.346,.391,.279,.536,.814,.058);s(q,C,-.346,.402,.323,.145,.152,.032);
        mark([-1.481,1.949,1.254],[1.514,1.939,1.272],[2.609,1.976,-1.46]);break;
      }
      case 1880:{
        rack(R,-1.973,2.055,3.258,2,'jars');poster(R,1.632,3.198,-3.78,1.803,1.944);
        const q=table(-.068,.798,5.92,2.098,1.369);
        b(q,D,0,.202,0,2.61,.37,1.372,.059);
        for(const k of [-1,1])b(q,F,k*.891,.76,0,.117,.759,.292);
        c(q,B,0,1.003,0,.376,1.953).rotation.z=pi/2;
        for(let i=0;i<12;i++)t(q,F,(i-5.5)*.131,1.003,0,.376,.009).rotation.z=pi/2;
        const horn=group(q,0,1.352,-.11,-.357);horn.rotation.x=.782;
        c(horn,F,0,.878,0,.092,1.76,.819);c(horn,'#794324',0,1.766,0,.768,.012);
        t(horn,F,0,1.792,0,.824,.052);page(q,-2.139,0,.058);
        chest(1.868,-2.821,3.163);const doll=person(1.94,-2.317,1.49,.378,'#9d4346',true);
        doll.scale.setScalar(.698);
        b(q,B,2.142,.459,0,.914,.916,1.294,.056);c(q,F,2.142,.487,.68,.21,.143).rotation.x=pi/2;
        c(q,ink,2.142,.487,.759,.17,.042).rotation.x=pi/2;
        stool(-2.162,2.868,-.26,C,false);mark([-.43,2.454,.872],[1.93,2.456,-2.254],[2.079,1.91,1.4]);break;
      }
      case 1890:{
        // The original basket had a bottom, not a modern hoop and net.
        b(R,O,0,3.39,-3.329,7.95,.16,1.13);b(R,D,0,4.366,-2.836,7.92,.12,.122);
        for(let i=-9;i<=9;i++)c(R,D,i*.412,3.914,-2.839,.039,.93);
        c(R,'#dca954',0,3.027,-2.479,.387,.725,.528);
        for(let i=0;i<19;i++){
          const a=i*2*pi/19;rod(R,O,[.387*Math.sin(a),2.664,-2.479+.387*Math.cos(a)],[.532*Math.sin(a),3.389,-2.479+.532*Math.cos(a)],.022);
        }
        c(R,'#845026',0,3.396,-2.479,.478,.008);t(R,D,0,3.4,-2.479,.532,.035);
        for(let i=0;i<3;i++)t(R,D,0,2.753+i*.253,-2.479,.41+i*.05,.023);
        const q=table(-2.966,.379,4.566,1.02,.698,O,D,pi/2);
        page(q,-1.25,0,0,.897,.83,.121);
        for(let i=0;i<3;i++)b(q,C,.851,.086+i*.138,0,1.202,.141,.701,.064);
        const h=g(1.288,1.349);
        s(h,'#ac6736',0,.483,0,.486);
        for(let i=0;i<4;i++)t(h,B,0,.483,0,.485,.012,true).rotation.y=i*pi/4;
        for(const i of [-1,1])rod(X,D,[2.32+i*.343,0,-.5],[2.32+i*.343,3.481,-2.481],.061);
        for(let i=0;i<7;i++)rod(X,O,[1.981,.318+i*.463,-.681-i*.264],[2.664,.318+i*.463,-.681-i*.264],.044);
        mark([0,3.21,-2.411],[-2.966,.792,1.627],[-2.96,1.117,-.478]);break;
      }
      case 1900:{
        board(R,0,3.88,-3.758,4.307,.772,'TOYS  &  GAMES');
        const q=chest(.257,-2.943,6.462,1.278);
        for(let j=0;j<4;j++)bear(q,-2.563+j*1.211,0,0,.77+j*.084,j%2?'#ac5e32':'#dfac70');
        const h=table(-1.43,.711,2.666,2.11,1.088);
        bear(h,-.11,0,.12,1.479);const p=table(2.038,1.547,2.361,1.787,1.147);
        b(p,'#52796b',0,.056,0,1.716,.103,1.485);
        for(const i of [-1,1])for(let k=-3;k<=3;k++){
          b(p,k%2?A:'#dd984d',k*.204,.118,i*.613,.186,.025,.183);
          b(p,k%2?A:'#dd984d',i*.738,.118,k*.162,.163,.023,.139);
        }
        for(const k of [-1,1])c(p,k===1?C:A,k*.46,.206,.116,.087,.197,.062);
        b(q,B,2.434,.431,0,.872,.852,1.136,.057);
        c(q,steel,2.434,.434,.596,.217,.132).rotation.x=pi/2;c(q,B,2.434,.434,.681,.151,.054).rotation.x=pi/2;
        pendant(1.87,-.348);mark([-1.5,2.616,.863],[2.68,1.729,-2.294],[2.074,1.311,1.481]);break;
      }
      case 1910:{
        const film=surface('#fff4d4',p=>{
          p.fillStyle='#716e68';p.beginPath();p.arc(381,144,82,0,pi*2);p.fill();
          for(let i=0;i<18;i++){
            const h=random()*209+52;p.fillStyle=i%2?'#443e35':'#252521';p.fillRect(i*31,512-h,32,h);
          }
          p.fillStyle='#241e1c';p.fillRect(96,163,11,293);p.fillRect(178,166,10,267);
          p.beginPath();p.moveTo(0,231);p.lineTo(121,98);p.lineTo(246,231);p.fill();
        },true);
        framed(R,0,2.801,-3.66,5.817,2.781,film,B);
        b(X,D,0,.233,-3.101,7.929,.47,1.623);b(X,F,0,.459,-2.292,7.939,.055,.058);
        for(const k of [-1,1])for(let i=0;i<6;i++)c(R,C,k*(3.951-i*.174),2.483,-3.317+(i%2)*.117,.189,4.119,.145);
        for(let i=0;i<3;i++)poster(L,i*2.413-2.376,2.894,-3.736,1.569,2.171,[['#493935','#a97d37','#6d302d'][i],A,B]);
        for(let row=0;row<3;row++)for(let k=0;k<5;k++){
          const q=g((k-2)*1.235+(k>1?.34:-.34),-.987+row*1.639);
          b(q,D,0,.399,0,.72,.78,.59);b(q,C,0,.749,0,1.04,.234,.924,.103);
          b(q,C,0,1.166,.412,1.08,1.092,.282,.138).rotation.x=.121;
          for(const j of [-1,1])b(q,O,j*.526,.887,0,.118,.142,.833,.054);
          if(row===2&&k===3)page(q,0,.87,-.066,.677,.692,.19);
        }
        mark([1.569,.964,2.226],[-3.681,2.78,.024],[0,2.786,-3.573]);break;
      }
      case 1930:{
        board(R,-.11,3.806,-3.755,4.358,.862,'DINER',A,C);
        const h=chest(.042,-2.962,6.994,1.432,'#d5dbcb');
        for(let j=0;j<2;j++){
          const x=-2.586+j*.927;
          c(h,steel,x,.729,.028,.384,1.225);c(h,B,x,1.359,.028,.397,.071);
          s(h,steel,x,1.391,.028,.368,.137,.368);s(h,B,x,1.566,.028,.074);
          rod(h,B,[x,.48,.331],[x,.481,.661],.048);
        }
        b(h,steel,.124,.172,0,2.268,.334,1.201,.059);
        for(let j=0;j<8;j++)b(h,B,-.794+j*.251,.351,0,.14,.044,1.104);
        b(h,D,2.432,.614,.075,1.939,1.184,.822,.181);
        for(let j=0;j<8;j++)b(h,F,1.742+.117*j,.622,.498,.054,.844,.068);
        for(const y of [.376,.824])c(h,A,2.986,y,.52,.147,.118).rotation.x=pi/2;
        const q=chest(0,.388,6.921,1.493,C);
        b(q,steel,0,-.148,.682,6.848,.076,.067);
        for(let i=0;i<5;i++){
          const x=i*1.379-2.76;
          c(X,steel,x,.591,1.989,.086,1.169);c(X,steel,x,.092,1.989,.45,.103,.272);
          t(X,steel,x,.416,1.989,.344,.032);c(X,C,x,1.136,1.989,.451,.224);
          c(X,steel,x,1.039,1.989,.452,.069);cup(q,x,.02,.08);
        }
        for(const x of [-2.298,0,2.298])pendant(x,.198,3.597);
        mark([.221,1.929,-2.656],[2.838,2.146,-2.46],[-1.363,1.805,.511]);break;
      }
      case 1940:{
        rack(R,-1.796,1.848,3.924,3,'jars');rack(R,2.101,1.848,3.362,3,'jars');
        const h=chest(0,-2.951,7.201,1.228);
        jars(h,-3.181,.01,.146,14,C,.94);
        const q=table(.44,1.062,4.946,1.997,1.354);
        page(q,.033,.016,.26,1.112,.911,.151);
        for(let i=0;i<2;i++)for(let j=0;j<4;j++)b(q,'#578ba2',-.422+j*.219,.096,.077+i*.221,.189,.017,.171);
        jars(q,1.047,.03,-.063,3,'#417450');
        b(q,D,-1.608,.269,0,1.217,.514,1.586);
        for(let i=0;i<21;i++)s(q,i%3?'#b44328':'#87a944',-1.617+.442*Math.sin(i*1.44),.539+random()*.144,.598*Math.cos(i*1.948),.149);
        for(let i=0;i<4;i++)plant(L,-1.736+1.162*i,1.558,-3.471,.667);
        pendant(1.683,1.012);mark([.414,1.485,1.277],[-1.226,1.95,1.011],[2.015,1.801,1.031]);break;
      }
      case 1950:{
        // Shop-window viewing, with a pavement and a striped canopy.
        for(let i=0;i<8;i++)b(X,i%2?'#a3a7a3':'#b8bbb4',0,.009,i*.758-1.601,8.114,.039,.753);
        windowBay(L,0,5.568);board(R,0,3.872,-3.756,5.783,.872,'TELEVISION',C,A);
        b(X,C,0,.432,-2.745,7.949,.864,2.34);b(X,A,0,.909,-2.745,7.981,.106,2.353);
        for(let j=-1;j<=1;j++){
          const x=j*2.531;
          const q=g(x,-2.708,0,.991);
          for(const k of [-1,1])rod(q,D,[k*.77,.58,0],[k*.898,0,.116],.058);
          b(q,j?D:O,0,1.019,0,2.357,1.529,1.194,.107);
          b(q,B,-.169,1.066,.617,1.79,1.279,.14,.071);
          b(q,'#9ea9a8',-.169,1.062,.699,1.656,1.128,.2,.091);
          for(const k of [-1,1])c(q,A,.937,1.078+k*.246,.649,.125,.141).rotation.x=pi/2;
          for(let i=-3;i<=3;i++)b(q,['#8a9191','#ced4d0','#697774'][Math.abs(i+j)%3],-.169+i*.202,1.056,.806,.197,.583,.019);
        }
        for(let j=0;j<18;j++){
          const x=(j-8.5)*.443;
          b(X,j%2?A:C,x,4.483,-2.752,.444,.082,2.167).rotation.x=.176;
          b(X,j%2?A:C,x,4.164,-1.692,.444,.32,.119,.051);
        }
        for(let i=0;i<4;i++){
          const x=(i-1.52)*1.39,z=i%2?.489:1.835;
          person(x,z,1.114,pi+x*.071,['#214957','#df8842','#a73733','#366e7a'][i],i===1,true);
        }
        mark([0,2.214,-1.924],[-2.641,2.103,-1.927],[2.456,2.125,-1.928]);break;
      }
      case 1960:{
        sofa(-2.605,.411,5.422,'#bf4f26',pi/2);poster(R,-2.121,3.114,-3.761,2.46,2.181);
        const q=chest(1.413,-2.871,4.238,1.011);
        b(q,D,.019,.946,0,3.153,1.876,1.297,.156);
        b(q,B,-.258,.964,.696,2.371,1.653,.166,.076);
        b(q,'#91b8b3',-.258,.964,.788,2.166,1.413,.219,.106);
        for(let i=0;i<4;i++){
          const x=-1.028+i*.516;
          s(q,ink,x,1.193,.908,.151,.183,.046);s(q,ink,x,.708,.909,.226,.356,.046);
        }
        for(const k of [-1,1]){
          c(q,A,1.276,1.011+k*.287,.722,.133,.147).rotation.x=pi/2;
          rod(q,B,[0,1.886,0],[k*.816,2.832,0],.019);
        }
        const h=table(1.084,1.65,3.313,1.818,.917);
        b(h,O,-.494,.127,0,1.91,.23,1.522,.061);c(h,B,-.552,.264,0,.654,.053);
        c(h,C,-.552,.303,0,.207,.041);rod(h,steel,[.242,.366,-.583],[.012,.353,.317],.034);
        for(let i=0;i<3;i++)b(h,[C,W,'#26675c'][i],1.003,.049+i*.066,0,1.129,.066,1.13).rotation.y=i*.149;
        plant(X,3.266,0,.107,1.622);pendant(-1.341,1.163,3.45);
        mark([1.158,1.938,-1.941],[.538,1.268,1.649],[2.689,2.198,-2.147]);break;
      }
      case 1970:{
        board(R,0,4.013,-3.763,4.396,.761,'ARCADE','#262440','#ffba39');
        const neon=['#39dce6','#fda438','#fa67a8'];
        for(let j=0;j<3;j++){
          const x=(j-1)*2.429;const q=g(x,-2.563,0);
          b(q,ink,0,.882,0,1.976,1.764,1.766,.086);
          for(const i of [-1,1])b(q,neon[j],i*.979,1.781,-.176,.113,3.556,1.563,.048);
          b(q,B,0,3.254,-.177,1.973,.651,1.564);
          board(q,0,3.226,.647,1.698,.43,['ORBIT','SCORE','RALLY'][j],ink,neon[j]);
          screen(q,0,2.314,.187,1.835,1.377,'#132641');
          b(q,neon[j],0,1.711,.598,1.953,.194,1.088,.049);
          c(q,steel,-.497,1.956,.859,.032,.283);s(q,C,-.497,2.097,.859,.104);
          for(let i=0;i<3;i++)c(q,ink,.122+i*.258,1.858,.831,.093,.08);
          b(q,steel,0,.962,.897,.448,.617,.054);b(q,B,0,1.113,.937,.082,.156,.049);
          stool(x,-.274,0,neon[j],false);
        }
        for(let i=0;i<3;i++)poster(L,i*2.139-2.178,2.731,-3.795,1.75,2.074,[neon[i],B,neon[(i+1)%3]]);
        const h=table(-1.518,2.532,3.611,1.239,1.258,ink,steel);
        for(const x of [-1,.111,1.116]){
          c(h,A,x,.362,0,.212,.711,.307);c(h,C,x,.428,0,.286,.236,.304);
          c(h,'#e49b37',x,.719,0,.279,.044);
          for(const k of [-1,1])rod(h,O,[x,.667,0],[x+.157+k*.082,1.231,.133],.016);
        }
        mark([0,2.538,-2.427],[-2.482,1.838,-1.736],[2.445,2.544,-2.394],[-1.437,2.011,2.54]);break;
      }
      case 1990:{
        board(R,-.389,3.992,-3.724,4.42,.664,'SECOND HAND',C,A);
        const plaid=surface('#8d2b35',p=>{
          for(let i=0;i<6;i++){
            for(const [color,w,off] of [['#142b38a8',34,0],['#221f2baf',9,44],['#f3cf9077',5,61]]){
              p.fillStyle=color;p.fillRect(i*85+off,0,w,512);p.fillRect(0,i*85+off,512,w);
            }
          }
        });
        for(const k of [-1,1]){
          c(X,steel,k*3.191,1.715,-2.344,.059,3.426);b(X,steel,k*3.191,.089,-2.344,.26,.173,1.66);
        }
        rod(X,steel,[-3.231,3.413,-2.344],[3.231,3.413,-2.344],.062);
        for(let i=0;i<4;i++){
          const x=i*1.494-2.326;
          t(X,steel,x,3.302,-2.344,.143,.025,true);
          if(i%2)trousers(X,x,2.876,-2.344,i===1?'#55789b':'#314a68',.482);
          else{
            const col=i? '#414649':plaid;
            b(X,col,x,2.249,-2.344,1.034,1.767,.35,.127);
            for(const k of [-1,1]){
              b(X,col,x+k*.604,2.4,-2.344,.334,1.411,.362,.101).rotation.z=k*.181;
              b(X,A,x+k*.127,3.004,-2.142,.231,.187,.052).rotation.z=k*.478;
            }
            for(let j=0;j<5;j++)s(X,A,x,2.749-j*.271,-2.151,.031);
          }
        }
        const h=table(1.397,1.645,3.879,1.784,1.121);
        for(let j=0;j<5;j++)shoe(h,-1.481+j*.717,.015,0,j<2?B:j===2?C:'#ede6da',j<2);
        const q=chest(-2.695,1.484,2.837,1.332,O,pi/2);
        for(let j=0;j<5;j++)b(q,j%2?plaid:'#385674',0,.104+j*.188,0,1.626,.194,1.123,.078);
        pendant(1.54,.389,3.577,ink);mark([-2.342,2.446,-2.116],[-.816,1.626,-2.208],[2.381,1.472,1.82]);break;
      }
      case 2005:{
        sofa(-2.534,.097,5.507,'#487384',pi/2);
        const q=chest(1.342,-2.889,4.661,.921,A);
        screen(q,-.219,1.382,0,3.216,2.135,'#76ba85');
        for(let i=-1;i<=1;i++)b(q,A,-.22,1.422+i*.644,.199,2.235,.043,.026);
        for(let i of [-1,1])b(q,A,-.22+i*1.091,1.43,.199,.039,1.335,.026);
        c(q,ink,-.211,.21,0,.102,.41);b(q,ink,-.218,.059,0,1.111,.095,.56);
        b(q,A,1.755,.571,.079,.29,1.102,.691,.046);b(q,C,1.757,.701,.437,.061,.637,.018);
        const h=table(2.932,.991,1.228,3.191,.844,O,steel);
        for(const i of [-1,1]){
          const u=group(h,.197*i,.103,.059,i*.12);
          b(u,A,0,0,0,.324,.199,1.226,.074);c(u,C,0,.122,.058,.083,.046);
          b(u,ink,0,.111,-.31,.192,.021,.053);b(u,ink,0,.112,-.31,.054,.023,.192);
          wire(u,steel,[[0,0,.6],[.06,-.052,.9],[.2,-.05,1.039],[.099,-.05,.696]],.017);
        }
        bear(X,-2.113,.992,1.963,.879);
        for(const i of [-1,1]){
          shoe(X,-.494+i*.286,.074,2.412,'#a8cd39');
          for(let j=0;j<3;j++)s(X,-1===i?ink:B,-.494+i*.286+.081*j-.21,.404,2.638,.036,.018,.036);
        }
        poster(R,-2.18,2.877,-3.773,1.847,2.029);plant(X,-2.714,0,-3.132,1.155);
        mark([2.962,1.051,1.122],[-2.073,1.941,1.971],[-.445,.453,2.539]);break;
      }
      case 2010:{
        windowBay(L,0,5.817);board(R,.168,3.804,-3.769,5.24,.871,'BAKERY',A,C);
        const h=chest(.139,-2.972,6.85,1.443,A);
        for(let i=0;i<9;i++){
          const x=-2.89+i*.722;
          s(h,'#c5803f',x,.636,0,.263,.824,.244).rotation.z=-.249;
          for(let j=0;j<3;j++)b(h,'#eab87a',x+j*.067-.041,.53+j*.221,.221,.299,.039,.034).rotation.z=-.31;
        }
        const q=chest(-.491,.233,5.076,1.348,W);
        for(const i of [-1,1])for(const j of [-1,1])c(q,F,i*2.489,.611,j*.628,.036,1.209);
        for(let k=0;k<2;k++){
          const h=.047+k*.612;
          b(q,A,0,h,0,5.057,.053,1.361);
          for(let i=0;i<7;i++)for(let j of [-1,1]){
            const x=(i-3)*.686;
            c(q,'#b16b30',x,h+.176,j*.314,.271,.266);
            for(let v=0;v<3;v++)t(q,v===2?[A,'#ec9684','#7d4534'][i%3]:'#efad5c',x,h+.156+v*.081,j*.314,.234,.059);
          }
        }
        const glass=new T.MeshStandardMaterial({color:'#ceffff',opacity:.16,transparent:true,depthWrite:false});
        b(q,glass,0,.621,.67,5.049,1.23,.043);b(q,glass,0,1.231,0,5.084,.065,1.361);
        for(const k of [-1,1])b(q,F,0,1.214,k*.656,5.104,.048,.064);
        const p=table(2.679,1.879,1.599,1.63,1.471);phone(p,-.339,.064,.075,-.134);cup(p,.364,0,-.19);
        const u=table(-2.256,2.744,1.913,1.453,1.36);phone(u,.369,.061,.053,.298);flowers(u,-.514,-.067);
        for(const k of [-1,1])pendant(k*1.711,-.286,3.761,C);
        mark([-.444,2.35,.557],[2.34,1.563,1.936],[-1.885,1.461,2.781]);break;
      }
      case 2015:{
        windowBay(R,-.879,4.954);board(L,0,3.763,-3.773,4.371,.809,'LUNCH',A,C);
        for(let j=0;j<16;j++){
          const x=(j-7.5)*.438;b(R,j%2?C:A,x,4.293,-2.894,.441,.094,2.024).rotation.x=.288;
          b(R,j%2?C:A,x,3.898,-1.934,.441,.368,.093,.036);
        }
        const q=table(-1.237,.841,3.487,2.072,1.398,A,'#347363',-.139);
        for(const k of [-1,1]){
          const x=k*.825;c(q,'#377978',x,.091,0,.616,.172,.707);c(q,A,x,.185,0,.678,.053);
          for(let i=0;i<16;i++)s(q,['#67a24a','#db5335','#fcc34e','#41804a'][i%4],x+.387*Math.sin(i*1.197),.267+random()*.077,.369*Math.cos(i*1.197),.151,.09,.119);
          stool(-1.276+k*.921,2.655,-.16,C);cup(q,x,.018,-.714);
        }
        phone(q,.041,.064,.317,.25);
        const h=g(2.787,-1.166,.415);
        b(h,'#246c67',0,1.739,0,1.939,3.433,.189,.071);
        b(h,A,0,2.023,.132,1.746,2.423,.097);
        for(let i=0;i<5;i++){
          b(h,i%2?'#61a5b2':'#dbb679',i*.288-.553,2.02,.193,.067,2.169,.012).rotation.z=.18;
          b(h,'#72a275',0,1.236+i*.374,.206,1.513,.063,.012).rotation.z=-.122;
        }
        for(const k of [-1,1])s(h,C,k*.399,2+k*.575,.234,.128,.13,.059);
        const f=table(2.437,2.377,1.599,1.42,1.217);phone(f,0,.069,0,-.288);
        plant(X,-2.887,.01,-2.537,1.978);plant(X,3.013,0,-3.094,1.411);pendant(-1.22,.054,3.713);
        mark([-1.937,1.799,.805],[2.77,2.201,-.881],[2.434,1.329,2.327]);break;
      }
      case 2020:{
        const h=chest(.059,-2.922,7.255,1.559,A);
        rack(R,-1.826,2.326,3.79,2,'jars');rack(R,1.986,2.326,3.476,2,'jars');
        plant(h,-2.981,0,0,.911);
        b(h,C,1.964,.634,0,1.99,1.273,1.235,.091);
        b(h,ink,1.941,.541,.639,1.669,.795,.073,.033);
        for(const k of [-1,1])c(h,A,1.934+.621*k,1.069,.663,.109,.094).rotation.x=pi/2;
        const q=chest(-.476,.966,5.208,1.484,W);
        b(q,O,.714,.079,.031,2.301,.111,1.206,.038);
        for(const k of [-1,1]){
          const u=group(q,.677+k*.563,.142,.011,k*.108);
          b(u,'#532919',0,.169,0,.965,.317,.959,.051);
          for(let i=0;i<3;i++)for(let j=0;j<3;j++)b(u,'#6c3520',(i-1)*.313,.343,(j-1)*.313,.293,.149,.299,.057);
          b(u,'#99b348',0,.164,.482,.863,.194,.018);
          for(let j=0;j<10;j++)s(u,'#dec45b',random()*.78-.39,.118+random()*.085,.496,.029);
        }
        s(q,'#b16c38',-1.469,.391,.018,.747,.463,.574);
        for(let i=0;i<4;i++)s(q,'#ebc080',-1.831+i*.233,.816-Math.abs(i-1.5)*.057,0,.051,.043,.342).rotation.y=.329;
        const u=g(2.783,1.353,.41);
        for(let j=0;j<3;j++)rod(u,ink,[0,1.386,0],[.716*Math.cos(j*2.094),0,.716*Math.sin(j*2.094)],.035);
        c(u,ink,0,1.987,0,.048,1.41);t(u,ink,0,2.81,0,.89,.091,true);
        t(u,lit,0,2.81,.043,.889,.065,true);
        const mobile=phone(u,0,2.783,.066);mobile.rotation.x=pi/2;
        phone(h,-1.313,.074,.089,-.182);
        mark([.273,1.882,1.438],[-1.944,2.244,.937],[2.809,2.851,1.403],[-1.265,1.694,-2.794]);break;
      }
      case 2025:{
        sofa(-2.641,.39,5.003,'#7475cd',pi/2);
        const q=chest(-.533,-2.969,4.897,.799,A);
        screen(R,-.434,2.608,-3.657,4.744,2.5,ink);
        const colors=['#f1725c','#71c4c3','#8389ff','#f1bd59','#b582e7'];
        for(let i=0;i<5;i++)for(let j=0;j<2;j++){
          const x=-2.159+i*.856,y=2.098+j*.914;
          b(R,colors[(i+j*2)%5],x,y,-3.46,.753,.792,.024);
          s(R,colors[(i+j*2+3)%5],x,y,-3.429,.238,.235,.014);
        }
        const h=table(.452,1.588,3.244,1.858,.932,A,C);
        const u=group(h,0,.222,0,-.175);u.rotation.x=-.223;
        b(u,ink,0,0,0,1.816,.139,1.096,.065);b(u,'#5499bf',0,.078,0,1.66,.019,.935);
        for(let i=0;i<4;i++)b(u,colors[i],i*.356-.536,.094,0,.308,.015,.453);
        for(const i of [-1,1]){
          b(u,i<0?'#5dcfe5':'#ef6e58',i*1.087,0,0,.411,.185,1.096,.091);
          c(u,ink,i*1.085,.129,i*.218,.122,.117);
          for(let j=0;j<4;j++)c(u,ink,i*1.085+.088*Math.sin(j*pi/2),.124,-i*.226+.088*Math.cos(j*pi/2),.043,.054);
        }
        for(let i=0;i<3;i++){
          const q=group(R,2.993,1.255+i*1.167,-3.375);
          b(q,A,0,-.085,0,1.84,.133,.964);
          b(q,colors[i],0,.19,0,1.474,.209,.477,.06);
          b(q,ink,.08,.348,0,.481,.218,.402,.064);
          b(q,colors[i],-.65,.418,0,.119,.101,.763);
          for(const k of [-1,1])for(const j of [-1,1])c(q,ink,k*.477,.188,j*.323,.197,.166).rotation.x=pi/2;
        }
        const r=g(3.068,.085,.22);
        for(const k of [-1,1]){c(r,steel,k*.75,1.526,0,.046,3.048);b(r,steel,k*.75,.047,0,.142,.089,1.196)}
        rod(r,steel,[-.77,3.048,0],[.77,3.048,0],.048);trousers(r,0,2.823,0,'#406187',.611);
        plant(X,-2.978,.01,-2.997,1.486);mark([.44,1.239,1.67],[2.972,2.652,-3.084],[-.47,2.677,-3.391],[3.091,1.843,.176]);break;
      }
    }
    return finishRoom();
  }
}
