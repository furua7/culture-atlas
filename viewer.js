// The interface stays in screen space. Hotspots are projected from the same
// world coordinates as the furniture whenever the view changes.
function createViewer(stage,createButton,icon,openItem) {
  const T = window.THREE;
  const renderer = new T.WebGLRenderer({alpha:true, antialias:true});
  const canvas = renderer.domElement;
  renderer.setPixelRatio(Math.min(2,window.devicePixelRatio));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false;
  const scene = new T.Scene();
  const camera = new T.OrthographicCamera(-6,6,5,-5,.1,80);
  const ambient = new T.HemisphereLight(0xfff5e7,0xdcbaa0,1.68);
  const sun = new T.DirectionalLight(0xffe6c2,2.24);
  sun.position.set(3,10,6);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1536,1536);
  Object.assign(sun.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:.1,far:29});
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.bias = -.0003;
  sun.shadow.normalBias = .015;
  scene.add(ambient,sun);
  const root = document.createElement('div');
  root.className='viewer';
  root.innerHTML='<div class="markers"></div><div class="orbit"><span>Drag to rotate</span><button data-view="out" aria-label="Zoom out">−</button><button data-view="in" aria-label="Zoom in">+</button><button data-view="reset">Reset</button></div>';
  root.prepend(canvas);
  stage.replaceChildren(root);
  canvas.tabIndex=0;
  canvas.title='Drag to rotate · Shift-drag to pan · Scroll to zoom · Double-click to reset';
  canvas.setAttribute('aria-label','3D room. Drag to rotate, Shift-drag to pan, scroll to zoom, or use arrow keys, plus, minus and Home.');
  const markers=root.querySelector('.markers');
  const pointers=new Map();
  const cache=new Map();
  let panX=0,panY=0;
  let puzzle=false, review=false, model, yaw, tilt, zoom, width, height, frame=0, lastDistance=0;
  const clamp=(v,min,max)=>Math.min(max,Math.max(min,v));
  // Offsets belong to the camera, not a transformed screenshot. The room
  // turns in depth and every pin follows the same projection on every frame.
  let flight=null, shift=0, turn=0;
  function fly(x0,angle0,x1,angle1,duration,entering){
    shift=x0;
    turn=angle0;
    flight={x0,angle0,x1,angle1,duration,entering,start:null};
    markers.hidden=true;
    update();
  }
  function settle(){
    flight=null;
    shift=turn=0;
    markers.hidden=false;
    update();
  }
  function advanceFlight(now){
    const f=flight;
    if(!f)return;
    if(f.start===null)f.start=now;
    const t=clamp((now-f.start)/f.duration,0,1);
    // Slide in quickly, then let the last part of the turn settle into place.
    const slide=f.entering?1-(1-t)**4:t*t;
    const spin=f.entering?1-(1-t)**2.2:t*t;
    shift=f.x0+(f.x1-f.x0)*slide;
    turn=f.angle0+(f.angle1-f.angle0)*spin;
    if(f.entering&&t>.68)markers.hidden=false;
    if(t<1)update();
    else {
      shift=f.x1;
      turn=f.angle1;
      flight=null;
    }
  }
  function leave(direction,duration){
    fly(shift,turn,-direction*(1.2+zoom+Math.abs(panX)),turn-direction*.43,duration,false);
  }
  function draw(now){
    frame=0;
    if(!model||!height||!width)return;
    advanceFlight(now);
    const bearing=yaw+turn;
    const aspect=width/height;
    const half=Math.max(5.09,6.15/aspect)/zoom;
    Object.assign(camera,{left:-half*aspect,right:half*aspect,top:half,bottom:-half});
    const radius=18*Math.cos(tilt);
    camera.position.set(radius*Math.sin(bearing),2.06+18*Math.sin(tilt),radius*Math.cos(bearing));
    camera.lookAt(0,2.06,0);
    camera.translateX((panX-shift)*half*aspect);
    camera.translateY(panY*half);
    camera.updateProjectionMatrix();
    for(const [wall,visible] of [[model.wallLeft,Math.sin(bearing)>-.08],[model.wallBack,Math.cos(bearing)>-.08]]){
      if(wall.visible!==visible)renderer.shadowMap.needsUpdate=true;
      wall.visible=visible;
    }
    renderer.render(scene,camera);
    // Offset crowded labels only as far as necessary for a usable hit target.
    if(puzzle&&!review)return;
    const visible=[];
    for(const [i,anchor] of model.anchors.entries()){
      const point=new T.Vector3(...anchor).project(camera);
      const px=(point.x+1)*width/2,py=(1-point.y)*height/2;
      const pin=markers.children[i];
      pin.hidden=px<0||px>width||py<0||py>height;
      if(pin.hidden)continue;
      let x=clamp(px,18,width-18),y=clamp(py,18,height-18);
      const clear=(u,v)=>visible.every(p=>Math.hypot(p.x-u,p.y-v)>=38);
      if(!clear(x,y)){
        search: for(let r=4;r<=96;r+=4){
          for(let j=0;j<16;j++){
            const a=j*Math.PI/8;
            const u=x+r*Math.cos(a),v=y+r*Math.sin(a);
            if(u>=18&&u<=width-18&&v>=18&&v<=height-18&&clear(u,v)){
              x=u;y=v;break search;
            }
          }
        }
      }
      visible.push({x,y});
      pin.style.left=x+'px';
      pin.style.top=y+'px';
      pin.classList.toggle('right',x>width*.69);
      pin.classList.toggle('left',x<width*.31);
      pin.classList.toggle('low',y<60);
    }
  }
  function update(){
    if(!frame) frame=requestAnimationFrame(draw);
  }
  function size(){
    width=canvas.clientWidth;
    height=canvas.clientHeight;
    const pixelRatio=renderer.getPixelRatio();
    if(canvas.width!==Math.floor(width*pixelRatio)||canvas.height!==Math.floor(height*pixelRatio)){
      renderer.setSize(width,height,false);
    }
    update();
  }
  new ResizeObserver(size).observe(root);
  function reset(){
    settle();
    yaw=Math.PI*.232;
    tilt=.466;
    panX=panY=0;
    zoom=1;
    update();
  }
  function takeControl(){
    if(!flight?.entering)return;
    // Preserve the current viewing angle when a drag interrupts the arrival.
    yaw+=turn;
    settle();
  }
  function orbit(dx,dy){
    takeControl();
    yaw-=dx;
    tilt=clamp(tilt+dy,.115,1.39);
    update();
  }
  function magnify(factor){
    takeControl();
    zoom=clamp(zoom*factor,.68,puzzle?3.6:2.22);
    update();
  }
  root.querySelector('.orbit').onclick=e=>{
    const action=e.target.dataset.view;
    if(action==='reset') reset();
    if(action==='in') magnify(1.16);
    if(action==='out') magnify(1/1.16);
  };
  function distance(){
    const [a,b]=pointers.values();
    return Math.hypot(a.x-b.x,a.y-b.y);
  }
  canvas.onpointerdown=e=>{
    if(e.button!==0)return;
    takeControl();
    canvas.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(pointers.size===2)lastDistance=distance();
    canvas.classList.add('dragging');
  };
  canvas.onpointermove=e=>{
    const prev=pointers.get(e.pointerId);
    if(!prev)return;
    pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(pointers.size===2){
      const next=distance();
      if(lastDistance>1)magnify(next/lastDistance);
      // Each moving finger contributes half the change of the midpoint.
      panX=clamp(panX-(e.clientX-prev.x)/width,-1.05,1.05);
      panY=clamp(panY+(e.clientY-prev.y)/height,-1.05,1.05);
      update();
      lastDistance=next;
    }else if(pointers.size===1){
      if(e.shiftKey){
        panX=clamp(panX-2*(e.clientX-prev.x)/width,-.85,.85);
        panY=clamp(panY+2*(e.clientY-prev.y)/height,-.85,.85);
        update();
      }else orbit((e.clientX-prev.x)*5/width,(e.clientY-prev.y)*2.8/height);
    }
  };
  canvas.onpointercancel=canvas.onlostpointercapture=canvas.onpointerup=e=>{
    pointers.delete(e.pointerId);
    if(!pointers.size)canvas.classList.remove('dragging');
  };
  canvas.addEventListener('wheel',e=>{
    if(e.ctrlKey)return;
    e.preventDefault();
    magnify(Math.exp(-clamp(e.deltaY*(e.deltaMode===1?16:1),-130,130)*.00155));
  },{passive:false});
  canvas.ondblclick=reset;
  canvas.onkeydown=e=>{
    if(e.shiftKey&&e.key.startsWith('Arrow')){
      e.preventDefault();e.stopPropagation();
      panX=clamp(panX+(e.key==='ArrowLeft'?-.09:e.key==='ArrowRight'?.09:0),-1,1);
      panY=clamp(panY+(e.key==='ArrowDown'?-.09:e.key==='ArrowUp'?.09:0),-1,1);
      update();return;
    }
    const controls={ArrowRight:()=>orbit(.15,0),ArrowLeft:()=>orbit(-.15,0),ArrowUp:()=>orbit(0,.1),ArrowDown:()=>orbit(0,-.1),'+':()=>magnify(1.13),'=':()=>magnify(1.13),'-':()=>magnify(.88),Home:reset};
    if(Object.hasOwn(controls,e.key)){
      e.stopPropagation();
      e.preventDefault();
      controls[e.key]();
    }
  };
  canvas.addEventListener('webglcontextrestored',()=>{
    renderer.shadowMap.needsUpdate=true;
    update();
  });
  function display(room,direction,duration){
    if(model)scene.remove(model.room);
    puzzle=!!room.puzzle;
    review=false;
    const cacheKey=room.puzzle?.id||room.year;
    if(!cache.has(cacheKey))cache.set(cacheKey,makeRoom(T,room.year,room));
    model=cache.get(cacheKey);
    // Keep nearby visits fast without accumulating 26 rooms' GPU resources.
    cache.delete(cacheKey);
    cache.set(cacheKey,model);
    if(cache.size>3){
      const key=cache.keys().next().value;
      const resources=new Set();
      cache.get(key).room.traverse(part=>{
        if(!part.isMesh)return;
        if(part.isInstancedMesh)part.dispose();
        resources.add(part.geometry);
        resources.add(part.material);
        if(part.material.map)resources.add(part.material.map);
      });
      resources.forEach(resource=>resource.dispose());
      cache.delete(key);
    }
    canvas.setAttribute('aria-label',room.title+'. Drag to rotate, Shift-drag to pan, scroll to zoom, or use arrow keys, plus, minus and Home.');
    scene.add(model.room);
    ambient.color.set(room.year>=2000?0xe0edff:0xfff5e7);
    sun.color.set(room.year>=2000?0xffffff:0xffe6c2);
    renderer.shadowMap.needsUpdate=true;
    markers.replaceChildren();
    for(const [name,,,id] of room.pins){
      const pin=createButton(markers,'<span class="dot">'+icon('plus-lg')+'</span><span class="hint">'+name+'</span>',()=>openItem(id),'pin');
      pin.setAttribute('aria-label',name);
    }
    size();
    reset();
    if(duration)fly(direction*(puzzle?.19:2.04),direction*(puzzle?.29:.78),0,0,duration,true);
  }
  function clues(names=[],select){
    if(!puzzle)return;
    if(names.length&&flight)settle();
    review=names.length>0;
    markers.replaceChildren();
    names.forEach((name,i)=>{
      const pin=createButton(markers,'<span class="dot">'+(i+1)+'</span>',()=>select(i),'pin');
      pin.setAttribute('aria-label',name);
    });
    update();
  }
  return {display,leave,settle,clues,root,reset,size,
    diagnostics:()=>({cache:cache.size,draws:renderer.info.render.calls,triangles:renderer.info.render.triangles,...renderer.info.memory})};
}