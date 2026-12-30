// Small-scale materials and painted surfaces. All props still exist as meshes;
// these drawings supply the weave, ink, wallpaper and views through the glass.
function fabricPattern(surface, base, edge, year){
  return surface(base,p=>{
    p.lineWidth=5;
    for(let i=0;i<5;i++){
      p.strokeStyle=i%2?base:edge;
      p.strokeRect(8+i*6,8+i*6,496-i*12,496-i*12);
    }
    p.translate(256,256);
    for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){
      p.save();p.translate(i*48,j*48);
      p.globalAlpha=(i+j)%2?.29:.7;p.fillStyle=edge;
      if(year<1950){
        p.rotate(Math.PI/4);p.fillRect(-10,-10,20,20);
        p.fillStyle=base;p.fillRect(-6,-6,12,12);
        for(let k=0;k<4;k++){p.rotate(Math.PI/2);p.fillStyle=edge;p.fillRect(13,-2,5,5)}
      }else{
        p.rotate((i+j)%2?Math.PI/2:0);
        p.beginPath();p.arc(0,0,18,0,Math.PI);p.fill();
      }
      p.restore();
    }
    p.globalAlpha=.1;p.fillStyle='#ffecce';
    for(let i=-256;i<256;i+=3)p.fillRect(-256,i,512,1);
  });
}

function windowLandscape(p,year,random){
  const night=[1890,1960,2005,2025].includes(year), old=year<1910;
  const sky=p.createLinearGradient(0,0,0,450);
  sky.addColorStop(0,night?'#233d69':old?'#96c5d6':'#7ebadc');
  sky.addColorStop(.7,night?'#c26c68':'#fff0c7');
  sky.addColorStop(1,night?'#51425b':'#f4c97f');
  p.fillStyle=sky;p.fillRect(0,0,512,512);
  const spot=(x,y,r,col)=>{p.fillStyle=col;p.beginPath();p.arc(x,y,r,0,Math.PI*2);p.fill()};
  p.fillStyle=night?'#fff9d2':'#fff4cf';
  p.beginPath();p.ellipse(year%40===0?385:106,98,21,42,0,0,Math.PI*2);p.fill();
  for(let i=0;i<20;i++){
    const x=random()*512,y=random()*173;
    if(night)spot(x,y,random()*1.8,'#fff9c7');
    else {p.fillStyle='#fffbe652';p.fillRect(x,y,15+random()*119,3+random()*11)}
  }
  for(let layer=0;layer<2;layer++){
    const count=layer?7:15;
    for(let i=-1;i<=count;i++){
      const x=i*540/count+random()*14,w=layer?75:39;
      const top=(old?271:174)+random()*117+57*layer;
      p.fillStyle=night?(layer?'#28354d':'#5c5367'):layer?['#bb7459','#9d5c43','#dea165','#ad7658'][Math.abs(i)%4]:'#919d9d';
      p.fillRect(x,top,w,512-top);p.fillRect(x+7,top-26,7,31);
      p.fillStyle=night?'#253047':'#615355';p.beginPath();p.moveTo(x-3,top);p.lineTo(x+w*.45,top-(old?41:11));p.lineTo(x+w+3,top);p.fill();
      for(let u=0;u<3;u++)for(let v=0;v<5;v++){
        p.fillStyle=night&&random()>.43?'#ffd689':layer?'#614538':'#c9d6cc';
        p.fillRect(x+w*(u*.29+.12),top+11+v*39,w*.14,21);
      }
    }
  }
  if(year===1950){
    // Harbour water, a steel arch, masonry pylons and a passing ferry.
    p.fillStyle='#72b8c9';p.fillRect(0,299,512,213);
    for(let i=0;i<90;i++){p.fillStyle=i%2?'#438ea4':'#bde5dc';p.fillRect(random()*512,308+random()*205,random()*47,3)}
    p.strokeStyle='#364859';p.lineWidth=9;
    for(const top of [33,81]){
      p.beginPath();p.moveTo(51,283);p.quadraticCurveTo(256,2*top-283,461,283);p.stroke();
    }
    p.lineWidth=3;
    for(let i=1;i<24;i++){
      const x=51+i*410/24;const t=i/24;
      p.beginPath();p.moveTo(x,283-1000*t*(1-t));p.lineTo(x,276);p.stroke();
    }
    p.fillStyle='#364859';p.fillRect(0,267,512,18);
    for(const x of [32,457]){p.fillStyle='#978676';p.fillRect(x,172,28,151);p.fillStyle='#665849';p.fillRect(x-2,166,32,11)}
    p.fillStyle='#195367';p.fillRect(180,402,123,22);p.fillStyle='#ffe4aa';p.fillRect(191,371,98,31);
    p.fillStyle='#255460';for(let i=0;i<6;i++)p.fillRect(195+i*16,379,9,14);
    p.fillRect(185,362,111,9);p.fillRect(234,337,13,26);
  }
  if([1830,1880,2010].includes(year)){
    for(const x of [72,330]){
      if(year===2010){
        p.fillStyle='#75584c';p.fillRect(x,133,55,76);p.fillRect(x+4,209,5,116);p.fillRect(x+44,209,5,116);
        p.fillStyle='#4a464b';p.beginPath();p.moveTo(x-7,135);p.lineTo(x+27,107);p.lineTo(x+62,135);p.fill();
        for(let i=0;i<4;i++)p.fillRect(x,143+i*19,55,3);
      }else{
        p.fillStyle='#a05b45';p.fillRect(x,96,18,284);p.fillRect(x-4,92,26,13);
        for(let j=0;j<12;j++)spot(x+10+6*j,78-j*5,9+j,'#f7f3e535');
      }
    }
  }
  if((old&&![1830,1880,1890].includes(year))||year===2015||year===2020){
    const foliage=year%30===0?['#b0512a','#e79d48','#f0c065']:['#4f7851','#79964b','#abc169'];
    for(let k=0;k<6;k++){
      const x=42+random()*434,y=322+random()*142;
      p.fillStyle='#62492e';p.fillRect(x,y,8,265);
      for(let j=0;j<30;j++)spot(x+random()*73-36,y+random()*112-56,random()*18+14,foliage[j%3]);
    }
  }
  p.fillStyle='#fffbdf1f';p.fillRect(0,0,512,512);
  p.fillStyle='#ffffff28';p.transform(1,0,-.38,1,0,0);
  for(const x of [141,179,398,472])p.fillRect(x,0,x===398?62:16,512);
}

function artPrint(p,year,palette,variant){
  const [accent,gold,deep]=palette;
  const disk=(x,y,r,col)=>{p.fillStyle=col;p.beginPath();p.arc(x,y,r,0,Math.PI*2);p.fill()};
  if(year===1910||year===1970){
    p.fillStyle=year===1970?'#191736':'#402232';p.fillRect(0,0,512,512);
    const title=(year===1970?['NOVA','VECTOR','ORBIT']:['SERIAL','DRAMA','COMEDY'])[variant%3];
    for(let j=0;j<24;j++){
      const a=j*Math.PI/12;
      p.beginPath();p.moveTo(256,262);p.lineTo(256+400*Math.sin(a),262+400*Math.cos(a));
      p.lineTo(256+400*Math.sin(a+.08),262+400*Math.cos(a+.08));p.fillStyle=accent+'65';p.fill();
    }
    disk(256,246,145,accent);disk(289,226,114,deep);
    if(year===1970){
      p.strokeStyle=gold;p.lineWidth=18;p.beginPath();p.ellipse(256,247,224,54,-.45,0,Math.PI*2);p.stroke();
    }else{
      p.fillStyle=gold;p.fillRect(123,251,251,77);disk(252,195,78,gold);
      disk(220,201,16,deep);disk(282,201,16,deep);
    }
    p.font='bold 65px Georgia';p.textAlign='center';p.fillStyle='#ffebc8';p.fillText(title,256,462,441);
  }else if(year===1960||year===2005){
    for(let i=9;i>0;i--)disk(year===1960?188:342,254,i*39,[deep,gold,accent,'#fbefd1'][i%4]);
    if(year===2005){p.fillStyle=deep;p.fillRect(0,365,512,147);p.fillStyle='white';p.font='bold 72px Arial';p.fillText('PLAY',44,458)}
  }else if(year===1840||year===1880){
    p.fillStyle=deep;p.fillRect(0,0,512,512);p.fillStyle='#c4a16a';p.beginPath();p.ellipse(256,255,190,229,0,0,Math.PI*2);p.fill();
    p.fillStyle='#3b2826';p.beginPath();p.ellipse(251,206,83,111,-.25,0,Math.PI*2);p.fill();disk(189,153,52,'#3b2826');
    p.fillRect(211,262,73,111);p.beginPath();p.ellipse(251,383,126,73,.12,0,Math.PI*2);p.fill();
    p.beginPath();p.moveTo(317,163);p.lineTo(353,216);p.lineTo(313,227);p.fill();
    p.strokeStyle='#fff0cd';p.lineWidth=9;p.beginPath();p.arc(248,285,65,0,Math.PI);p.stroke();
  }else{
    disk(315,150,81,'#f0ad56');
    for(let i=0;i<3;i++){
      p.fillStyle=[deep,accent,'#394f4d'][i];p.beginPath();p.moveTo(0,175+i*110);
      p.quadraticCurveTo(175+i*63,72+i*145,545,243+i*72);p.lineTo(512,512);p.lineTo(0,512);p.fill();
    }
    for(const x of [68,120,386,409]){
      p.fillStyle='#253f32';p.beginPath();p.moveTo(x,145+x%95);p.lineTo(x-29,420);p.lineTo(x+29,420);p.fill();
    }
  }
  p.lineWidth=8;p.strokeStyle='#fff2cf';p.strokeRect(10,10,492,492);
}

// Reuse buffers for repeating geometry, keeping each cutaway wall independent.
// The rooms are static: only the camera, wall visibility and HTML pins move.
function batchFurniture(T,room,wallLeft,wallBack){
  room.updateMatrixWorld(true);
  for(const root of [room,wallLeft,wallBack]){
    const sets=new Map();
    function visit(node){
      if(node!==root&&(node===wallLeft||node===wallBack))return;
      if(node.isMesh&&!node.material.transparent){
        const key=[node.geometry.id,node.material.id,node.castShadow,node.receiveShadow].join(':');
        if(!sets.has(key))sets.set(key,[]);
        sets.get(key).push(node);
      }
      node.children.forEach(visit);
    }
    visit(root);
    const inverse=root.matrixWorld.clone().invert();
    const matrix=new T.Matrix4();
    for(const list of sets.values()){
      if(list.length<5)continue;
      const first=list[0];
      const batch=new T.InstancedMesh(first.geometry,first.material,list.length);
      batch.castShadow=first.castShadow;
      batch.receiveShadow=first.receiveShadow;
      list.forEach((piece,i)=>{
        batch.setMatrixAt(i,matrix.multiplyMatrices(inverse,piece.matrixWorld));
        piece.removeFromParent();
      });
      root.add(batch);
    }
  }
}

// All coordinates use the original eight-unit plinth. Furniture is attached
// to the floor; wall pieces are culled with the wall when the viewer turns.
function refineRoom({T,period,exhibit,room,wallLeft,wallBack,surface,shape,mesh,
  group,box,cyl,ring,ball,rod,wire,lamp,framed,plant,random,pi,oak,dark,brass,ebony,milk,lit}){
  const Y=period,X=room,L=wallLeft,R=wallBack;
  const C=exhibit.paint||({1920:'#903221',1980:'#ac2c2a',2000:'#497ec0'})[Y];
  const W=exhibit.wall,A=milk,F=brass,B=ebony,D=dark,O=oak,steel='#b6b5b4',ink='#222638';
  const b=box,c=cyl,t=ring,s=ball,g=group;
  const enamel=(color)=>new T.MeshBasicMaterial({color});
  const glow=enamel('#ffda83');
  const sides=[-1,1];
  // Inlaid edge and seams give the platform a finished underside at low angles.
  for(const k of sides){
    for(const y of [-.31,-.09]){
      const col=y===-.31?B:Y<1950?F:'#fff5d3';
      b(X,col,0,y,k*4.119,8.17,.023,.016);
      b(X,col,k*4.119,y,0,.016,.023,8.17);
    }
  }
  if(W){
    const finish=surface(W,p=>{
      const tiles=[1930,1940,2010,2020].includes(Y);
      p.strokeStyle=tiles?'#fff8de8c':'#4225192c';p.lineWidth=tiles?2.7:1.2;
      for(let j=0;j<8;j++)for(let i=-1;i<16;i++){
        const u=i*32+(j%2)*16,v=j*64;
        if(tiles)p.strokeRect(u,v,32,64);
        else if(Y<1900){
          p.beginPath();p.moveTo(u,v-29);p.lineTo(u+15,v);p.lineTo(u,v+29);p.lineTo(u-15,v);p.closePath();p.stroke();
          p.fillStyle='#ffefbb40';
          for(let k=0;k<4;k++){
            const a=k*Math.PI/2;p.beginPath();p.ellipse(u+4*Math.cos(a),v+10*Math.sin(a),2.4,6,0,0,2*Math.PI);p.fill();
          }
        }else if(Y===1960||Y===1970){
          p.fillStyle=i%2?'#fff1bb2b':'#521a3d1c';p.beginPath();p.ellipse(u,v,12,29,0,0,Math.PI*2);p.fill();
        }else if(Y<2000)p.strokeRect(i*32,0,32,512);
      }
      const shade=p.createLinearGradient(0,0,0,512);
      shade.addColorStop(0,'#29151244');shade.addColorStop(.13,'#ffffff04');
      shade.addColorStop(.68,'#ffffff06');shade.addColorStop(1,'#2a182041');
      p.fillStyle=shade;p.fillRect(0,0,512,512);
    });
    for(const P of [L,R]){
      b(P,finish,0,2.913,-3.91,7.926,3.166,.009);
      b(P,Y<1910?D:Y===1970?C:A,0,4.408,-3.835,8.01,.093,.186);
      b(P,Y<1910?F:Y===1970?glow:C,0,4.321,-3.813,8,.042,.103);
      if(Y<1910){
        for(let j=-3;j<=3;j++){
          for(const k of sides)b(P,D,j*1.1+k*.472,.805,-3.82,.029,.928,.029);
          for(const h of [.342,1.268])b(P,D,j*1.1,h,-3.82,.966,.029,.029);
        }
      }
    }
  }
  function sign(P,x,y,z,w,h,text,color=C,fg=A){
    const print=surface(color,p=>{
      p.fillStyle=fg;p.textAlign='center';p.textBaseline='middle';
      p.font=(Y<1950?'bold 90px Georgia':'bold 90px Arial');
      const ratio=Math.min(450/p.measureText(text).width,3.2*h/w);
      p.translate(256,257);p.scale(ratio,Math.min(3.4,ratio*w/h));p.fillText(text,0,0);
    });
    b(P,print,x,y,z,w,h,.033);
  }
  function flat(P,x,y,z,w,d,mat,angle=0){
    const m=mesh(P,shape('paper-plane',()=>new T.PlaneGeometry(1,1)),mat,x,y,z);
    m.rotation.order='YXZ';m.rotation.set(-pi/2,angle,0);m.scale.set(w,d,1);
    m.castShadow=false;return m;
  }
  function mat(x,z,w,d,col,angle=0){
    flat(X,x,.019,z,w,d,fabricPattern(surface,col,'#f6d49a',Y),angle);
  }
  function clock(P,x,y,z,r=.446,scale=false){
    const dial=surface('#fff1cd',p=>{
      p.translate(256,256);
      for(let j=0;j<60;j++){
        p.fillStyle='#412217';p.fillRect(-3,-228,j%5?5:11,j%5?16:38);p.rotate(pi/30);
      }
      p.lineCap='round';p.lineWidth=17;p.strokeStyle='#31211c';p.beginPath();
      if(scale){
        p.fillStyle='#49352e';p.font='bold 40px Georgia';p.textAlign='center';
        for(let i=0;i<10;i++){const a=i*pi/5;p.fillText(i,157*Math.sin(a),-157*Math.cos(a)+13)}
        p.font='bold 48px Georgia';p.fillText('LB',0,98);
        p.strokeStyle='#b43126';p.moveTo(-28,8);p.lineTo(185,-56);
      }else{p.moveTo(-94,-61);p.lineTo(0,0);p.lineTo(124,-125)}
      p.stroke();
      p.fillStyle=C;p.beginPath();p.arc(0,0,18,0,pi*2);p.fill();
    });
    c(P,D,x,y,z,r,.129).rotation.x=pi/2;
    const face=mesh(P,new T.CircleGeometry(r*.925,48),dial,x,y,z+.069);
    face.castShadow=false;
    t(P,F,x,y,z+.076,r*.931,.026,true);
  }
  function shade(P,x,y,z,col=C){
    const q=g(P,x,y,z);
    c(q,F,0,.04,0,.271,.083,.216);c(q,F,0,.611,0,.037,1.16);
    s(q,lit,0,1.068,0,.162);c(q,col,0,1.303,0,.419,.521,.256);
    t(q,F,0,1.053,0,.411,.017);t(q,F,0,1.56,0,.251,.017);s(q,F,0,1.62,0,.054);
    lamp(q,0,.985,0,.86);
  }
  function chest(P,x,y,z,w=1.66,col='#8c4728',angle=0){
    const q=g(P,x,y,z,angle);q.scale.setScalar(w/1.66);
    b(q,col,0,.411,0,1.66,.82,.968,.064);
    b(q,col,0,.863,0,1.697,.166,1.005,.056);
    for(const k of sides){
      b(q,B,k*.537,.476,0,.097,.96,1.022,.033);
      b(q,F,k*.537,.684,.524,.152,.169,.025);
      b(q,B,k*.537,.679,.539,.079,.097,.022);
    }
    b(q,F,0,.546,.502,.21,.237,.038);
    wire(q,B,[[-.193,.549,.52],[-.143,.456,.611],[.143,.456,.611],[.193,.549,.52]],.029);
    return q;
  }
  function paper(P,x,y,z,w,d,title,angle=0,col='#fff0ce'){
    const q=g(P,x,y,z,angle);
    b(q,col,0,.026,0,w,.052,d);
    const print=surface(col,p=>{
      p.fillStyle='#402b26';p.textAlign='center';p.font='bold 59px Georgia';p.fillText(title,256,80,438);
      p.fillRect(30,103,452,5);
      for(let j=0;j<14;j++)for(let i=0;i<2;i++)p.fillRect(i*233+31,137+j*24,160+random()*52,6);
      p.fillStyle=C;p.fillRect(263,132,209,139);p.fillStyle=col;
      p.beginPath();p.arc(362,197,45,0,pi*2);p.fill();
    });
    flat(q,0,.056,0,w,d,print);return q;
  }
  function inkwell(P,x,y,z){
    c(P,ink,x,y+.13,z,.139,.246,.11);t(P,F,x,y+.243,z,.106,.021);
    rod(P,B,[x,y+.21,z],[x+.41,y+.929,z-.07],.018);
    s(P,A,x+.341,y+.831,z-.06,.082,.298,.031).rotation.z=-.52;
  }
  function teapot(P,x,y,z,col=A){
    const q=g(P,x,y,z,.31);s(q,col,0,.275,0,.342,.312,.334);
    c(q,F,0,.518,0,.25,.061,.177);s(q,col,0,.613,0,.078);
    t(q,col,-.335,.29,0,.177,.039,true);
    wire(q,col,[[.21,.203,0],[.412,.254,0],[.572,.55,0],[.671,.61,0]],.062);
  }
  function basket(P,x,y,z,r=.46){
    const q=g(P,x,y,z);
    c(q,'#ae7038',0,.227,0,r*.78,.442,r);
    for(let j=0;j<6;j++)t(q,j%2?'#e3b270':'#ce8a46',0,.04+j*.079,0,r*(.792+j*.042),.028);
    for(let j=0;j<10;j++)rod(q,'#734426',[r*.8*Math.sin(j*pi/5),.02,r*.8*Math.cos(j*pi/5)],[r*Math.sin(j*pi/5),.46,r*Math.cos(j*pi/5)],.014);
    return q;
  }
  function bag(P,x,y,z,col,angle=.16){
    const q=g(P,x,y,z,angle);
    b(q,col,0,.471,0,1.074,.942,.482,.036);
    b(q,'#653521',0,.944,0,.995,.011,.417);
    for(const k of sides)wire(q,B,[[-.26,.824,k*.255],[-.256,1.131,k*.179],[0,1.268,k*.164],[.256,1.131,k*.179],[.26,.824,k*.255]],.02);
    return q;
  }
  function records(P,x,y,z,count=5){
    const q=g(P,x,y,z,.19);
    b(q,O,0,.265,0,1.264,.53,1.125,.029);
    for(let j=0;j<count;j++){
      const d=group(q,0,.721,.387-j*.155);d.rotation.x=-.14+j*.058;
      const col=['#db673a','#eac578','#31776e','#9f3842','#f8e5c1'][j%5];
      b(d,col,0,0,0,1.125,1.13,.064);
      c(d,ink,0,.118,.043,.352,.027).rotation.x=pi/2;
      c(d,A,0,.118,.063,.101,.018).rotation.x=pi/2;
    }
    for(const h of [.185,.455])b(q,D,0,h,.572,1.263,.069,.063);
  }
  function bottle(P,x,y,z,col,height=.76){
    const q=g(P,x,y,z);q.scale.setScalar(height/.76);
    c(q,col,0,.22,0,.139,.44);c(q,col,0,.496,0,.139,.127,.066);
    c(q,col,0,.625,0,.066,.135);c(q,F,0,.721,0,.081,.064);
    c(q,A,0,.241,0,.143,.174);
  }
  function canvasArt(P,x,y,z,w,h,draw,base='#f7ebc5',litFace=false){
    const art=surface(base,draw,litFace);
    b(P,art,x,y,z,w,h,.023);
  }
  function stool(x,z,col=O){
    const q=g(X,x,0,z);
    for(const k of sides)for(const i of sides)rod(q,D,[k*.334,0,i*.334],[k*.269,.845,i*.269],.047);
    c(q,col,0,.864,0,.493,.137);
    return q;
  }
  function printPhoto(P,x,y,z,w,h){
    const art=surface('#bd9968',p=>artPrint(p,1840,[C,A,'#443333'],0));
    framed(P,x,y,z,w,h,art,D);
    b(P,F,x,y-h*.367,z+.072,w*.32,.048,.032);
  }
  function pennant(P,x,y,z,col,text){
    const q=g(P,x,y,z);
    b(q,F,0,.44,0,1.181,.041,.057);
    b(q,col,0,.033,0,1.024,.774,.046);
    b(q,col,0,-.351,0,.724,.724,.044).rotation.z=pi/4;
    sign(q,0,.032,.038,.957,.36,text,col);
    for(const k of sides)s(q,F,k*.59,.439,0,.052);
  }
  switch(Y){
    case 1800:{
      // Silver covers, a patterned runner, fruit and the four molds of the inventory.
      const q=g(X,.32,1.489,.45,-.11);
      flat(q,0,.005,0,4.856,.679,fabricPattern(surface,'#8d2d30','#f4d084',Y));
      for(const k of sides){
        const x=k*2.012;
        c(q,F,x,.027,.324,.237,.051);
        s(q,steel,x,.208,.324,.162,.172,.163);
        c(q,F,x,.411,.324,.075,.218,.047);
        s(q,steel,x,.534,.324,.106,.067,.105);
        for(const j of sides){
          const u=k*1.244-.498;
          rod(q,steel,[u,.024,j*.675-.238],[u,.024,j*.675+.236],.019);
          s(q,steel,u,.028,j*.675-.239,.068,.019,.103);
        }
      }
      for(let i=0;i<4;i++){
        const x=-2.61+.651*i;
        c(X,steel,x,1.645,-2.641,.202,.322,.161);
        t(X,F,x,1.79,-2.641,.166,.018);
        for(let j=0;j<10;j++)c(X,steel,x+.181*Math.cos(j*pi/5),1.649,-2.641+.181*Math.sin(j*pi/5),.026,.272);
      }
      for(const k of sides){const x=-1.324+k*1.864;b(R,F,x,3.25,-3.75,.084,.68,.155);s(R,lit,x,3.657,-3.7,.088,.176,.088)}
      break;
    }
    case 1810:{
      // A second wheel on the repair stand, with a tool rail and riding tack.
      const q=g(X,-3.318,0,-.405,1.31);
      for(const k of sides)rod(q,D,[k*.697,0,0],[0,1.412,0],.075);
      t(q,B,0,1.392,.06,.927,.066,true);t(q,O,0,1.392,.06,.846,.042,true);
      for(let j=0;j<14;j++)rod(q,F,[0,1.392,.073],[.856*Math.sin(j*pi/7),1.392+.856*Math.cos(j*pi/7),.073],.016);
      s(q,F,0,1.392,.139,.139);b(R,D,1.949,2.334,-3.71,3.327,.117,.186);
      for(let j=0;j<5;j++){
        const x=.724+j*.559;
        c(R,O,x,2.111,-3.581,.052,.481);
        b(R,steel,x,1.895,-3.581,j%2?.274:.143,.142,.109,.023);
      }
      t(X,B,2.81,1.257,-2.874,.333,.052);
      const hat=g(X,-2.826,1.034,2.446);
      c(hat,ink,0,.05,0,.43,.056);c(hat,ink,0,.276,0,.276,.431,.312);c(hat,C,0,.154,0,.298,.109);
      mat(.019,2.912,3.814,1.029,'#324f45');break;
    }
    case 1820:{
      const q=g(X,-1.26,1.539,-2.62);
      for(let j=0;j<13;j++)s(q,'#ffead2',.689+.302*Math.sin(j*.39),.061,.35+.162*Math.cos(j*.39),.046);
      b(q,'#83554d',-.815,.041,.371,.679,.054,.131,.013);
      for(let j=0;j<12;j++)b(q,'#efe3b6',-1.11+j*.052,.025,.53,.024,.043,.226);
      // A hatbox stack and loose silk ribbons beside the gown.
      for(let j=0;j<2;j++){
        const x=1.615+j*.094,z=-2.891,h=.033+j*.659;
        c(X,j?A:C,x,h+.309,z,.699-j*.144,.615);
        c(X,j?C:A,x,h+.613,z,.726-j*.142,.102);
        t(X,F,x,h+.168,z,.699-j*.144,.015);
      }
      const p=stool(-.44,2.68,C);b(p,A,0,1.055,0,.82,.278,.661,.074);
      b(p,C,0,1.202,0,.834,.033,.17);for(const k of sides)t(p,C,k*.12,1.248,0,.106,.034,true);
      clock(R,-3.341,2.987,-3.748,.322);
      break;
    }
    case 1830:{
      // A shared washstand and a mended quilt for each bed.
      for(const x of [-2.66,.04]){
        flat(X,x,1.135,-1.298,1.948,2.155,fabricPattern(surface,x<0?'#9f4537':'#3f6769','#eed6a8',Y));
        chest(X,x,.026,.486,1.421,x<0?'#714232':'#a35a32');
      }
      const q=g(X,2.688,1.493,-2.98);
      c(q,A,-.318,.142,0,.328,.282,.498);t(q,'#326576',-.318,.291,0,.493,.022);
      c(q,'#a0c6c3',-.318,.294,0,.439,.009);
      s(q,A,.526,.294,-.064,.254,.315,.254);c(q,A,.526,.596,-.064,.095,.269,.164);
      t(q,A,.754,.392,-.06,.154,.033,true);
      paper(X,1.616,1.468,1.979,1.171,1.318,'MORNING POST',-.129);
      inkwell(X,.602,1.419,2.481);clock(R,-1.443,3.402,-3.782);
      const p=basket(X,3.139,.03,-.432,.518);
      for(let j=0;j<3;j++)b(p,j%2?A:'#a6b4b1',0,.481+j*.114,0,.794,.129,.56,.057).rotation.y=.12*j;
      break;
    }
    case 1840:{
      // Bellows, ground-glass frame, dark cloth and a tray of encased plates.
      const q=g(X,1.95,0,1.86,-2.83);
      for(const k of sides){
        b(q,F,k*.671,2.464,-.786,.054,.791,.049);
        for(const j of sides)s(q,F,k*.621,2.37+j*.399,-.833,.046);
      }
      b(q,'#332737',0,2.949,-.457,1.456,.099,.772,.044);
      for(let j=0;j<8;j++)b(q,j%2?'#332839':'#443149',.747,2.394,-.768+j*.091,.092,1.136+.14*Math.sin(j),.098,.041);
      const h=g(X,2.04,1.698,-2.927);
      b(h,F,-.354,0,.113,1.062,.054,.701);
      flat(h,-.354,.031,.113,.965,.644,surface('#af8756',p=>artPrint(p,1840,[C,A,B],0)));
      for(const k of [-1,0,1])printPhoto(R,.893+k*1.002,2.339,-3.699,.648,.866);
      chest(X,-.631,.079,2.786,1.495,'#543328',-.247);
      clock(L,-3.378,3.173,-3.734,.329);break;
    }
    case 1850:{
      // Cast-iron sewing machine, thread path, spools, cloth and tailor’s shears.
      const q=g(X,-1.181,0,1.458,.13);
      for(const k of sides){b(q,D,k*.883,.702,0,.118,1.41,.992);b(q,B,k*.883,.084,0,.293,.116,1.196)}
      b(q,O,0,1.44,0,2.312,.139,1.283,.054);
      b(q,ink,0,1.556,0,1.623,.101,.736,.047);b(q,F,0,1.612,0,1.47,.027,.655);
      b(q,B,.514,1.998,0,.298,.817,.43,.116);b(q,B,0,2.348,0,1.296,.253,.317,.118);
      c(q,B,-.524,2.153,0,.16,.492);c(q,steel,-.524,1.78,0,.018,.256);
      t(q,ink,.814,2.201,0,.337,.049,true).rotation.y=pi/2;
      for(let j=0;j<6;j++)rod(q,F,[.813,2.201,0],[.813,2.201+.329*Math.cos(j*pi/3),.329*Math.sin(j*pi/3)],.014);
      c(q,C,.433,2.571,0,.114,.212);
      wire(q,A,[[.448,2.672,0],[-.514,2.553,.06],[-.534,1.761,.12]],.009);
      b(q,C,-.544,1.65,.247,.781,.043,.756);
      const h=basket(X,3.112,0,-1.298,.472);
      for(let j=0;j<6;j++)s(h,[C,'#527687',A][j%3],.287*Math.cos(j),.486,.264*Math.sin(j),.176);
      for(const i of sides){
        t(X,F,1.623+i*.107,1.474,-2.239,.105,.019);
        rod(X,steel,[1.624+i*.09,1.47,-2.333],[1.623-i*.137,1.472,-2.846],.023);
      }
      break;
    }
    case 1860:{
      // Club colors, a chalk fixture board, leather-laced football and bats.
      pennant(R,-2.737,3.254,-3.675,'#9f3628','1869');pennant(R,2.741,3.254,-3.675,C,'1868');
      mat(-.218,1.392,6.896,3.81,'#467462');
      const q=g(X,-2.992,0,-.466);
      c(q,D,0,.487,0,.419,.964,.459);for(const y of [.16,.763,.952])t(q,B,0,y,0,.42+.04*y,.038);
      for(let j=0;j<4;j++){
        const bat=g(q,-.262+j*.16,.347,.144*Math.sin(j));bat.rotation.z=(j-1.6)*.147;
        c(bat,j%2?O:'#d79e64',0,1.072,0,.067,2.143,.129);t(bat,A,0,1.87,0,.122,.013);
      }
      sign(R,-.248,2.297,-3.735,2.647,.552,'HOME    •    AWAY','#264c43');
      for(let j=0;j<6;j++)b(X,A,2.378,2.127,1.423+j*.059,.148,.021,.019);
      paper(X,-.441,1.184,-2.525,.882,.98,'FIXTURES',.102);break;
    }
    case 1870:{
      // Six distinct covers and bundles tied for delivery.
      for(let j=0;j<6;j++)paper(X,j-2.466,1.941,1.266,.839,.992,['CASE FILE','CATALOG','JOURNAL','POST','GAZETTE','TALES'][j],.044,j%2?'#ffdc97':A);
      for(let j=0;j<3;j++){
        const q=g(X,-2.881+j*1.434,0,2.952,j*.126);
        for(let k=0;k<5;k++)b(q,k%2?'#d5b47c':A,0,.094+k*.135,0,1.124,.124,.817,.037);
        paper(q,0,.711,0,1.117,.811,'PRESS');
        for(const i of sides)b(q,B,i*.336,.393,0,.031,.818,.854);
      }
      for(let j=0;j<9;j++)s(X,glow,-3.496+j*.874,3.916,.19,.065);
      clock(L,3.391,3.118,-3.686,.355);
      break;
    }
    case 1880:{
      // Cables, cylinders in sleeves, a test record and a fluted brass horn.
      const q=g(X,-.068,1.369,.798);
      const horn=g(q,0,1.352,-.11,-.357);horn.rotation.x=.782;
      for(let j=0;j<14;j++){
        const a=j*pi/7;
        rod(horn,F,[.109*Math.sin(a),.021,.109*Math.cos(a)],[.823*Math.sin(a),1.761,.823*Math.cos(a)],.014);
      }
      c(horn,'#452517',0,1.787,0,.477,.012);t(horn,'#bf7434',0,1.801,0,.508,.018);
      for(let j=0;j<3;j++){
        const x=-2.578+j*.417;c(q,'#d8a35d',x,.351,-.667,.164,.69);
        c(q,A,x,.362,-.667,.169,.318);c(q,B,x,.71,-.667,.175,.054);
      }
      inkwell(q,-1.526,.02,.601);shade(X,.791,1.489,-2.937,'#2c6d57');
      chest(X,-2.591,0,-2.698,1.843,'#71422b');
      for(let j=0;j<2;j++)bottle(X,-2.973+.418*j,.996,-2.698,'#687341',.74);
      break;
    }
    case 1890:{
      // A working gym: wall bars, equipment bench and an original curved basket.
      for(let j=0;j<8;j++)rod(R,D,[-3.503,.379+j*.387,-3.485],[-1.583,.379+j*.387,-3.485],.051);
      for(const x of [-3.541,-1.544])b(R,O,x,1.707,-3.497,.119,3.362,.153);
      for(let j=0;j<3;j++){
        const a=j*pi*.675;
        const x=-2.666+.391*Math.cos(a),z=-2.233+.394*Math.sin(a);
        s(X,'#985229',x,.362,z,.358);t(X,B,x,.357,z,.358,.011,true).rotation.y=j;
      }
      for(const k of sides)pennant(R,k*2.096,3.942,-2.781,k>0?'#334e83':'#94412a',k>0?'SMITH':'1891');
      paper(X,-2.964,.794,1.622,1.078,.799,'THE TRIANGLE',1.47);
      for(let j=0;j<2;j++){
        const q=g(X,-1.578+j*.619,.159,2.695,-.264);
        b(q,B,0,.033,0,.446,.335,.794,.143);b(q,B,0,.287,-.156,.41,.524,.422,.133);
        for(let i=0;i<4;i++)b(q,A,0,.218+i*.083,.071,.243,.026,.041);
      }
      break;
    }
    case 1900:{
      // A wooden pull train and a row of picture blocks at the shop window.
      const train=g(X,-.197,.067,2.987,-.124);
      for(let j=0;j<4;j++){
        const q=g(train,-1.734+j*1.169,0,0),body=[C,'#447063','#ce8731','#456888'][j];
        b(q,D,0,.196,0,1.147,.116,.621);
        for(const k of sides)for(const n of sides){
          c(q,ink,n*.351,.158,k*.314,.164,.107).rotation.x=pi/2;
          c(q,F,n*.351,.159,k*.382,.068,.037).rotation.x=pi/2;
        }
        b(q,body,0,.449,0,1.014,.409,.596,.051);
        if(!j){
          c(q,B,-.317,.814,0,.089,.397,.149);b(q,body,.28,.832,0,.463,.5,.575);
          b(q,ink,.261,1.104,0,.609,.089,.764);b(q,A,.275,.884,.299,.258,.23,.049);
        }else for(const k of [-1,0,1])s(q,[A,C,'#f3ad37'][k+1],k*.284,.691,0,.146);
      }
      for(let j=0;j<6;j++){
        const x=-3.046+(j%3)*.441,h=.242+Math.floor(j/3)*.439;
        b(X,[C,'#d1a04b','#3b827e'][j%3],x,h,-1.388,.424,.424,.432,.031);
        sign(X,x,h,-1.158,.37,.341,'ABC123'[j],[C,'#d1a04b','#3b827e'][j%3]);
      }
      for(const i of sides)s(R,F,i*2.596,3.919,-3.659,.166);
      break;
    }
    case 1910:{
      // Scalloped drapery, footlights, brass sconces and seat numbers.
      for(let i=-3;i<=3;i++){
        s(R,'#922239',i*.876,4.291,-3.392,.596,.369,.172);
        wire(R,F,[[i*.876-.482,4.22,-3.217],[i*.876,3.946,-3.217],[i*.876+.482,4.22,-3.217]],.024);
      }
      for(let i=-7;i<=7;i++){c(X,B,i*.475,.531,-2.506,.106,.072);s(X,glow,i*.475,.607,-2.506,.097,.069,.097)}
      for(const x of [-1.212,1.212]){
        b(L,F,x,2.741,-3.639,.129,.707,.129);s(L,lit,x,3.173,-3.589,.149,.236,.151);
        lamp(L,x,3.093,-3.376,1.17);
      }
      for(let j=0;j<3;j++)for(let k=0;k<5;k++){
        const x=(k-2)*1.235+(k>1?.34:-.34);
        b(X,F,x,1.294,-.407+j*1.639,.204,.089,.026);
      }
      flat(X,0,.011,.986,.791,5.979,fabricPattern(surface,'#7e2032','#deab53',Y));
      paper(X,1.569,.943,2.219,.68,.716,'SCALA',.19);break;
    }
    case 1920:{
      // A pour-over station, china, menus and a clock visible from the booths.
      const q=g(X,1.988,1.825,-1.925);
      c(q,F,0,.044,0,.376,.073);c(q,F,-.273,.681,0,.041,1.319);
      rod(q,F,[-.272,1.321,0],[.192,1.321,0],.029);
      t(q,F,0,.843,0,.229,.036);c(q,A,0,.979,0,.051,.369,.282);
      c(q,'#422b19',0,1.17,0,.257,.014);s(q,'#895134',0,.382,0,.217,.252,.217);
      t(q,F,0,.512,0,.197,.031);t(q,B,.231,.362,0,.14,.028,true);
      for(let j=0;j<3;j++){
        const h=g(X,-1.252,1.439,-2.131+j*2.08,-.321);
        b(h,D,0,.231,0,.317,.463,.038);sign(h,0,.241,.027,.282,.399,'珈琲','#ffe6b5','#58241c');
      }
      b(X,B,1.977,1.871,1.612,.023,.027,.657).rotation.y=-.623;
      clock(L,3.422,3.335,-3.634,.338);
      for(let i=0;i<4;i++){b(X,F,2.496,.803,-2.91+i*1.784,.078,.048,.968)}
      // Delicate gold rims read clearly when zoomed in.
      for(let j=0;j<4;j++)t(X,F,1.228,2.063,[-2.5,-1.62,.42,1.1][j],.147,.009);
      mat(3.338,.262,1.194,5.561,'#225a57');
      break;
    }
    case 1930:{
      // A pie under a glass bell, bottles, orders on the pass and swivel stools.
      const q=g(X,2.721,1.522,.047);
      c(q,steel,0,.141,0,.219,.246,.093);c(q,A,0,.309,0,.538,.089);
      c(q,'#9b5028',0,.48,0,.416,.244,.427);t(q,'#edb362',0,.59,0,.402,.042);
      for(let i=-1;i<=1;i++)for(let j=0;j<2;j++)b(q,'#eeb56c',j?i*.177:0,.611+j*.014,j?0:i*.177,j?.053:.69,.028,j?.69:.053);
      const glass=new T.MeshStandardMaterial({color:'#bfe6e1',opacity:.19,transparent:true,depthWrite:false});
      s(q,glass,0,.353,0,.531,.516,.531).castShadow=false;
      s(q,steel,0,.916,0,.064);
      for(const x of [-2.242,.68]){bottle(X,x,1.51,.166,'#bb3827',.708);bottle(X,x+.314,1.51,.131,'#dfa529',.613)}
      for(let i=-1;i<=1;i++)b(R,A,i*.373,2.966,-3.566,.303,.448,.026).rotation.z=i*.116;
      b(R,steel,0,3.182,-3.565,1.846,.043,.077);
      clock(R,-3.081,3.729,-3.69,.452);
      for(const k of sides)rod(X,steel,[k*3.057,.318,1.364],[k*3.057,.318,.983],.053);
      rod(X,steel,[-3.062,.318,1.364],[3.062,.318,1.364],.053);
      break;
    }
    case 1940:{
      // Dial scale with brass pan and slatted produce crates.
      const q=g(X,-2.996,0,.712,.14);
      b(q,O,0,.641,0,1.405,1.282,1.447,.054);b(q,D,0,1.283,0,1.493,.092,1.523);
      b(q,C,0,1.407,0,.984,.2,.938,.061);
      c(q,C,0,1.836,0,.417,.716).rotation.x=pi/2;clock(q,0,1.837,.37,.357,true);
      c(q,F,0,2.264,0,.112,.268);c(q,F,0,2.456,0,.276,.199,.608);
      for(let i=0;i<6;i++)s(q,i%2?'#91a552':'#a83829',.298*Math.sin(i*1.047),2.609,.287*Math.cos(i*1.047),.166);
      for(let j=0;j<2;j++){
        const h=g(X,-2.759+j*1.72,.025,2.914,.053);
        b(h,D,0,.057,0,1.581,.114,1.27);
        for(const k of sides){
          for(let i=0;i<3;i++)b(h,O,0,.181+i*.199,k*.612,1.606,.16,.077);
          b(h,O,k*.768,.332,0,.09,.644,1.11);
        }
        for(let i=0;i<12;i++)s(h,j?'#de9533':'#9db053',-.522+(i%4)*.355,.544+random()*.138,-.378+Math.floor(i/4)*.371,.191);
        sign(h,0,.397,.681,1.039,.263,j?'ORANGES':'APPLES','#fcdf9d',B);
      }
      sign(X,.433,1.138,2.077,1.445,.309,'POINTS',A,'#3c5d7d');
      break;
    }
    case 1950:{
      // Street clock, pavement joints, shop-window cards and a sidewalk board.
      for(let i=0;i<7;i++)for(let j=-1;j<=1;j++)b(X,'#888d88',j*2.237+(i%2)*.957,.033,-1.513+i*.764,.021,.016,.721);
      for(let j=-1;j<=1;j++){
        const x=j*2.531;
        sign(X,x,1.116,-1.679,1.001,.303,j===0?'TCN 9':'TV',A,'#8f3931');
        for(const k of sides)rod(X,B,[x,2.775,-2.683],[x+k*.486,3.394,-2.719],.017);
      }
      const q=g(X,2.843,.025,2.623,.187);
      for(const k of sides)b(q,D,0,.799,k*.277,1.156,1.637,.079).rotation.x=-k*.322;
      const f=g(q,0,.81,.327);f.rotation.x=-.322;
      b(f,'#1b4648',0,0,0,1.023,1.452,.058);
      sign(f,0,.356,.049,.936,.429,'TV','#1b4648');sign(f,0,-.069,.049,.911,.277,'TONIGHT','#1b4648');
      for(let i=0;i<3;i++)b(f,A,0,-.34-.078*i,.049,.643-i*.062,.017,.013);
      clock(L,-3.382,3.543,-3.542,.375);
      plant(X,-3.209,.039,3.019,1.229);break;
    }
    case 1960:{
      // Record crate, starburst clock, hi-fi speakers, grooves and sleeve.
      records(X,-.999,.03,-2.741);clock(R,1.086,3.805,-3.77,.314);
      for(let i=0;i<16;i++){
        const a=i*pi/8;
        rod(R,F,[1.086+.334*Math.sin(a),3.805+.334*Math.cos(a),-3.679],[1.086+.642*Math.sin(a),3.805+.642*Math.cos(a),-3.679],.024);
      }
      for(let j=0;j<6;j++)t(X,'#4d4544',.532,1.212,1.65,.318+j*.051,.005);
      const q=g(X,3.198,0,-1.469,.044);
      b(q,D,0,.829,0,1.053,1.658,.837,.056);
      for(const [r,h] of [[.343,.557],[.214,1.221]]){
        c(q,B,0,h,.424,r,.046).rotation.x=pi/2;t(q,F,0,h,.471,r,.025,true);s(q,'#493733',0,h,.473,r*.44,r*.44,.051);
      }
      const h=g(X,2.076,1.135,1.647,.299);
      flat(h,0,.018,0,1.132,1.134,surface('#ffd785',p=>artPrint(p,1960,[C,A,'#235964'],0)));
      for(let j=0;j<3;j++)t(X,'#c74d22',-2.389,1.416,-.316+j*.837,.164,.029,true).rotation.y=pi/2;
      break;
    }
    case 1970:{
      // Coin slots, backlit score ribbons and geometric carpet. The screen
      // patterns are original designs rather than copies of game artwork.
      const carpet=surface('#261f40',p=>{
        for(let i=0;i<680;i++){
          p.save();p.translate(random()*512,random()*512);p.rotate(random()*pi);
          p.fillStyle=['#5b5399','#324b67','#844060','#d1a24e'][i%4];p.fillRect(0,0,5,1.55);p.restore();
        }
      });
      flat(X,0,.014,0,8.04,8.05,carpet);
      const cols=['#5af1e4','#ffc350','#fc78ac'];
      for(let j=0;j<3;j++){
        const x=(j-1)*2.429,q=g(X,x,0,-2.563);
        const neon=enamel(cols[j]);
        for(const k of sides)b(q,neon,k*.866,2.349,.397,.026,1.132,.023);
        canvasArt(q,0,2.334,.389,1.624,1.088,p=>{
          p.fillStyle=cols[j];p.textAlign='center';p.font='bold 70px monospace';p.fillText(['01  00170','HI 02480','02  00520'][j],256,112);
          for(let i=0;i<60;i++){p.fillStyle='#c4d9fe';p.fillRect(random()*512,133+random()*366,3,3)}
          p.strokeStyle=cols[j];p.lineWidth=6;
          for(let i=0;i<6;i++){
            p.beginPath();p.ellipse(255,286,41+i*21,29+i*16,j*.7,0,pi*2);p.stroke();
          }
          p.fillStyle='#f7ec89';p.fillRect(214,429,87,15);
        },'#0c1629',true);
        b(q,neon,0,3.539,.575,1.903,.047,.081);
        for(const k of sides)b(q,neon,k*.723,.811,.911,.046,1.411,.019);
        lamp(q,0,2.437,.636,1.2,cols[j]);
      }
      for(let j=0;j<6;j++)c(X,F,-1.896+j*.041,1.3+j*.031,2.824,.122,.028);
      const q=g(X,3.039,.045,2.366,.29);
      b(q,ink,0,.968,0,1.144,1.933,1.007,.085);sign(q,0,1.584,.526,1.034,.345,'CHANGE','#d95634');
      b(q,steel,0,1.066,.516,.633,.362,.04);b(q,ink,0,1.065,.542,.418,.053,.032);
      b(q,B,0,.489,.53,.666,.264,.067);break;
    }
    case 1980:{
      const q=g(X,-.38,.864,.71);
      b(q,ink,-.303,.067,.676,.308,.133,.751,.047);
      for(let i=0;i<12;i++)b(q,i===0?C:A,-.379+i%3*.077,.14,.454+Math.floor(i/3)*.095,.046,.017,.039);
      const tape=g(X,2.679,.038,-.377,.134);
      for(let j=0;j<3;j++){
        b(tape,ink,0,.109+.194*j,0,1.289,.182,.773,.026);b(tape,A,0,.109+.194*j,.394,.964,.106,.013);
      }
      for(const k of sides){c(tape,B,k*.37,.601,0,.171,.013);c(tape,'#ddd5c9',k*.37,.614,0,.104,.022)}
      canvasArt(X,.375,2.179,-2.075,1.301,1.107,p=>{
        for(let j=0;j<7;j++){
          p.fillStyle=['#65dad1','#f5d957','#ee6e65','#a04898','#5776aa','#3a374f','#eeebc9'][j];p.fillRect(74*j,0,75,360);
        }
        p.fillStyle='#222';p.fillRect(0,359,512,158);p.fillStyle='#fff5d8';p.font='bold 62px monospace';p.fillText('CH  03',38,454);
        p.fillStyle='#0002';for(let y=0;y<512;y+=7)p.fillRect(0,y,512,3);
      },'#666677',true);
      for(let j=0;j<13;j++){
        const x=j*.598-3.64,y=4.289-.278*Math.abs(Math.sin(j*pi/6));
        s(R,'#245c35',x,y,-3.656,.344,.141,.172);s(R,j%2?C:glow,x,y-.136,-3.528,.069);
      }
      const ribbon=g(X,1.477,.077,3.226);
      for(let j=0;j<5;j++)t(ribbon,j%2?C:F,j*.194,.063,.081*Math.sin(j),.116,.021,true).rotation.y=j*.47;
      break;
    }
    case 1990:{
      // Wire hangers with paper tags, a full-length mirror and boxed stock.
      for(let j=0;j<4;j++){
        const x=j*1.494-2.326;
        for(const k of sides)rod(X,steel,[x,3.241,-2.344],[x+k*.454,3.079,-2.344],.022);
        rod(X,A,[x+.192,2.988,-2.151],[x+.284,2.721,-2.068],.009);
        const q=g(X,x+.28,2.679,-2.056);q.rotation.z=.145;
        b(q,A,0,0,0,.17,.236,.018);b(q,C,0,.03,.014,.118,.038,.013);
      }
      const q=g(X,3.163,0,-.507,-.138);q.rotation.x=-.071;
      b(q,D,0,1.847,0,1.361,3.673,.132);
      canvasArt(q,0,1.85,.087,1.183,3.461,p=>{
        p.fillStyle='#fafafa66';p.transform(1,0,-.724,1,0,0);p.fillRect(214,0,49,512);p.fillRect(309,0,139,512);p.fillRect(692,0,36,512);
      },'#94babd');
      const h=bag(X,-1.953,.014,2.997,'#cf9d5f',-.16);sign(h,0,.476,.265,1.02,.33,'THRIFT','#cf9d5f',B);
      for(let j=0;j<3;j++){
        const x=-1.201+.079*j,z=-.979;
        b(X,j%2?C:A,x,.162+j*.327,z,1.231,.316,.738,.033);
        b(X,ink,x,.298+j*.327,z,1.261,.078,.768,.018);
        b(X,A,x-.238,.133+j*.327,z+.371,.443,.158,.021);
      }
      mat(.265,.411,3.374,3.91,'#415e61',-.136);break;
    }
    case 2000:{
      // Tangled leads, a pencil pot, removable media and a school bag.
      const q=g(X,.04,1.945,-1.4);
      c(q,'#754ead',2.902,.217,.719,.211,.419);
      for(let j=0;j<7;j++){
        const x=2.913+.11*Math.cos(j),z=.726+.11*Math.sin(j);
        rod(q,[C,'#f1c44f','#de6687'][j%3],[x,.117,z],[x+.122*Math.cos(j),.771+.039*j,z+.17*Math.sin(j)],.029);
      }
      wire(q,'#d7dae8',[[1.91,.113,.749],[2.024,.061,.299],[1.118,.056,.328],[.773,.058,-.279]],.018);
      wire(q,A,[[-1.717,.136,1.454],[-1.371,.067,1.641],[-.94,.04,1.362],[-1.357,.049,.774],[-1.624,.055,.696]],.014);
      for(let j=0;j<3;j++){
        const d=g(X,-3.153+j*.053,.06+.085*j,1.034,j*.199);
        b(d,j%2?'#7962b1':C,0,0,0,1.151,.079,1.196,.019);
        c(d,'#b5d5fa',0,.053,0,.528,.017);t(d,'#e6d3f6',0,.069,0,.39,.038);c(d,ink,0,.075,0,.094,.016);
      }
      const h=g(X,-2.793,0,2.632,.531);
      b(h,'#514594',0,.808,0,1.219,1.574,.802,.347);t(h,'#565084',0,1.581,0,.18,.038,true);
      b(h,C,0,.601,.428,.955,.736,.31,.138);b(h,'#e2e653',0,.823,.58,.726,.043,.022);
      b(h,A,0,.545,.591,.301,.175,.019);s(h,'#e2e653',-.389,.776,.618,.049);
      for(let i=0;i<6;i++)for(let j=0;j<3;j++)b(R,'#675288',.4+i%3*1.02,2.884+Math.floor(i/3)*.86-j*.086,-3.61,.303-j*.044,.014,.014);
      break;
    }
    case 2005:{
      // Motion controller straps, the plush animal's online code tag and game cases.
      const q=g(X,-1.061,0,-2.934,.137);
      for(let j=0;j<5;j++){
        b(q,j%2?'#2583ad':A,0,.089+j*.16,0,1.024,.154,1.347,.023);
        b(q,j%2?A:C,.186,.091+j*.16,.681,.47,.058,.013);
      }
      b(X,A,-1.724,1.595,2.159,.274,.349,.043).rotation.z=.24;
      sign(X,-1.723,1.59,2.192,.235,.123,'CODE',A,C);
      wire(X,ink,[[1.111,.965,-2.739],[1.47,.291,-2.125],[2.498,.069,-1.736],[3.151,.041,-2.346]],.025);
      const h=g(X,1.642,.099,2.687,-.314);
      paper(h,0,0,0,.961,1.136,'QUICK START',.03,A);
      for(let k=0;k<2;k++){
        const m=g(h,.427+.183*k,.143,.224,.39);
        c(m,steel,0,0,0,.069,.493).rotation.x=pi/2;
        c(m,B,0,0,.174,.074,.142).rotation.x=pi/2;
      }
      clock(R,3.196,3.763,-3.695,.417);
      for(let j=0;j<9;j++)b(X,A,.219+j*.231,2.119,-2.676,.11,.045,.022);
      break;
    }
    case 2010:{
      // A chalk menu, an open pastry carton, takeaway cups and queue barriers.
      const menu=g(R,-2.836,2.884,-3.778);
      b(menu,D,0,0,0,1.944,1.853,.107);
      canvasArt(menu,0,0,.073,1.758,1.697,p=>{
        p.textAlign='center';p.fillStyle='#faeac9';p.font='italic bold 68px Georgia';p.fillText('Today',256,90);p.fillRect(41,121,430,5);
        p.font='43px Georgia';['Croissant','Brioche','Coffee'].forEach((v,i)=>p.fillText(v,256,213+i*91));
        p.fillStyle='#e1af73';p.fillRect(154,452,201,7);
      },'#244a47');
      for(let j=0;j<3;j++){
        const x=-3.011+j*1.749;
        c(X,F,x,.565,3.279,.046,1.084);c(X,B,x,.074,3.279,.239,.117,.163);s(X,F,x,1.144,3.279,.109);
        if(j<2)wire(X,'#943a42',[[x,1.126,3.279],[x+.874,.783,3.279],[x+1.749,1.126,3.279]],.038);
      }
      const q=g(X,3.012,0,-.568,.221);
      b(q,D,0,.761,0,1.122,1.493,1.128,.05);
      for(let j=0;j<5;j++)b(q,j%2?A:W,0,1.62+j*.208,0,1.178,.193,.983,.019);
      for(let j=0;j<3;j++)c(X,A,-2.311,2.664+j*.057,.237,.126,.299,.171);
      break;
    }
    case 2015:{
      // A street cycle, curbside flower tubs and a loop of café lights.
      const bike=g(X,-.29,.036,-1.953,.16);bike.scale.setScalar(.81);
      for(const k of sides){
        const u=k*1.114;
        t(bike,ink,u,.702,0,.676,.063,true);t(bike,steel,u,.702,0,.601,.018,true);
        for(let j=0;j<10;j++)rod(bike,steel,[u,.702,0],[u+.601*Math.sin(j*pi/5),.702+.601*Math.cos(j*pi/5),0],.011);
        s(bike,F,u,.702,0,.073);
      }
      for(const [a,d] of [[[-1.114,.702],[-.262,1.568]],[[-1.114,.702],[0,.604]],[[0,.604],[-.318,1.863]],[[0,.604],[.842,1.594]],[[-.262,1.568],[.842,1.594]],[[1.114,.702],[.749,1.944]]])rod(bike,'#b94629',[...a,.038],[...d,.038],.048);
      s(bike,B,-.323,1.871,.05,.267,.082,.142);rod(bike,ink,[.741,1.948,-.279],[.741,1.948,.402],.039);t(bike,steel,0,.604,.114,.193,.028,true);
      for(let j=0;j<3;j++){
        const h=basket(X,-3.197,.043,-1.19+j*1.039,.423);
        for(let i=0;i<8;i++){
          const u=.29*Math.cos(i),v=.26*Math.sin(i),y=.725+random()*.264;
          rod(h,'#317854',[0,.347,0],[u,y,v],.021);s(h,j%2?'#ed6a50':'#f5c359',u,y,v,.118);
        }
      }
      wire(L,B,[[-3.349,4.05,-3.364],[0,2.992,-3.364],[3.349,4.05,-3.364]],.018);
      for(let j=-5;j<=5;j++)s(L,glow,j*.614,2.898+.0358*j*j,-3.364,.078,.125,.078);
      break;
    }
    case 2020:{
      // A bowl of pistachios, snapped shell, stand mixer and starter jar.
      const q=g(X,-.391,1.591,.872);
      c(q,'#ab553b',-.507,.121,0,.169,.23,.34);
      for(let j=0;j<23;j++)s(q,j%3?'#7d943d':'#e3c27c',-.507+.231*Math.sin(2.4*j)*Math.sqrt(j/22),.245+random()*.047,.241*Math.cos(2.4*j)*Math.sqrt(j/22),.067,.046,.04);
      const h=g(X,-.039,1.583,-2.849,.41);
      b(h,'#b7473a',0,.067,0,1.203,.145,.722,.061);b(h,'#b7473a',-.422,.636,0,.337,1.136,.517,.135);
      b(h,'#b7473a',.007,1.196,0,1.352,.449,.588,.199);
      b(h,steel,.008,1.185,.298,1.064,.087,.023);s(h,B,-.386,.713,.304,.078);
      c(h,steel,.241,.392,0,.236,.491,.424);t(h,A,.241,.646,0,.421,.031);
      c(h,steel,.241,.849,0,.032,.427);for(let i=0;i<3;i++)t(h,steel,.241,.773,0,.149,.012,true).rotation.y=i*pi/3;
      c(X,'#dfb987',-2.183,1.931,-2.821,.279,.687);c(X,A,-2.183,2.309,-2.821,.308,.081);
      sign(X,-2.183,1.933,-2.539,.449,.171,'STARTER',A,B);
      const k=basket(X,-3.078,.014,2.669,.58);
      for(let j=0;j<3;j++)s(k,'#db9a55',-.238+j*.239,.627,0,.148,.591,.152).rotation.z=(j-1)*.327;
      break;
    }
    case 2025:{
      // Charging dock, headphones, waist adjusters and a pair of unpacked boxes.
      const h=g(X,-1.559,.839,-2.742);
      b(h,ink,0,.374,0,1.473,.708,.621,.058);
      b(h,'#3f436c',0,.716,0,1.336,.031,.298);
      s(h,glow,.523,.569,.322,.038);wire(h,B,[[.712,.23,.001],[1.059,.036,.017],[1.494,.04,-.28],[1.577,.342,-.671]],.023);
      const q=g(X,.141,.829,-2.751,.23);
      c(q,ink,0,.093,0,.294,.134);c(q,steel,0,.646,0,.032,1.119);
      wire(q,ink,[[-.41,.55,0],[-.375,1.009,0],[0,1.217,0],[.375,1.009,0],[.41,.55,0]],.06);
      for(const k of sides){
        s(q,C,k*.419,.567,0,.147,.274,.223);s(q,B,k*.318,.567,0,.087,.248,.199);
      }
      const r=g(X,3.068,0,.085,.22);
      for(const k of sides){
        const m=g(r,k*.418,2.884,-.116);m.rotation.z=k*.091;
        b(m,'#263852',0,0,0,.373,.111,.045);b(m,F,k*.068,0,-.029,.113,.126,.025);
        b(m,B,k*.068,0,-.047,.063,.08,.013);
        // Twin topstitched outer seams, pocket rivets and a stitched hem.
        for(const u of [.578,.605])b(r,'#98a9b7',k*u,1.586,.082,.009,1.765,.009);
        for(const u of [-1,1])s(r,F,k*.312+u*.165,2.846,.116,.019);
        for(const u of [0,1])rod(r,'#d6ae74',[k*.134,2.826-u*.031,.113],[k*.472,2.779-u*.031,.113],.008);
        b(r,'#dcba84',k*.329,.748,.097,.591,.012,.008);
        b(r,'#2d4b70',k*.482,2.946,.105,.074,.203,.047,.009);
      }
      for(let i=0;i<2;i++){
        const j=g(X,2.998,.251+i*.459,2.872,.222-i*.282);
        b(j,i?C:ink,0,0,0,1.545,.454,1.043,.049);b(j,A,0,.203,0,1.569,.063,1.054);
        sign(j,0,-.03,.536,1.103,.264,i?'RACING':'PIT LANE',i?C:ink);
      }
      for(const k of sides){
        const color=enamel(k<0?'#73e5ff':'#ed99fe');
        b(R,color,-.442,2.625+k*1.299,-3.81,4.836,.044,.068);
        lamp(R,-.431+k*1.856,2.556,-3.252,1.101,k<0?0x59ccff:0xf583ff);
      }
      break;
    }
  }

}
