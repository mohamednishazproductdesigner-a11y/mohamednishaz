(()=>{
  const root=document.documentElement;
  const homeTitle=document.title, tint=$('meta[name="theme-color"]');
  const links=$$('a[href="#contact"]');
  const topLink=$('.base a');
  function route(initial=false){
    const story=['#about','#chapters','#story-contact'].includes(location.hash);
    const thinking=['#thinking','#thinking-contact'].includes(location.hash);
    const changed=root.classList.contains('reading')!==story||root.classList.contains('thinking')!==thinking;
    root.classList.toggle('thinking',thinking);
    root.classList.toggle('reading',story);
    document.title=thinking?'Thinking — Mohamed Nishaz':story?'My story — Mohamed Nishaz':homeTitle;
    tint.content=(thinking||story)?'#130700':'#faf9f4';
    links.forEach(a=>a.hash=thinking?'#thinking-contact':story?'#story-contact':'#contact');
    topLink.hash=thinking?'#thinking':story?'#about':'#home';
    if(changed||initial){
      const el=document.getElementById(location.hash.slice(1));
      if(changed||story||thinking){
        if(el)el.scrollIntoView({behavior:'instant',block:'start'});
        else window.scrollTo({top:0,behavior:'instant'});
      }
      if(changed&&(thinking||story)&&!location.hash.endsWith('-contact'))$(thinking?'#thinking':'#about').focus({preventScroll:true});
      if(changed&&menu.open)menu.close();
      lastSection=null;
    }
    updateHeader();
    requestAnimationFrame(updateHeader);
  }
  route(true);
  addEventListener('hashchange',()=>route());
  addEventListener('pageshow',()=>route());
  const notes=$$('.notes button');
  notes.forEach(button=>button.addEventListener('click',()=>{
    notes.forEach(other=>{
      const open=other===button;
      other.setAttribute('aria-expanded',open);
      document.getElementById(other.getAttribute('aria-controls')).hidden=!open;
    });
  }));
  const rail=$('.photo-strip'),photos=$$('.photo-strip img'),viewer=$('#viewer');
  let current=0;
  function choose(n){
    current=(n+photos.length)%photos.length;
    const image=photos[current];
    const shown=$('#viewer img');
    shown.src=image.src;shown.alt=image.alt;
    $('#viewer figcaption').textContent=image.alt;
    $('.viewer-controls span').textContent=(current+1)+' / '+photos.length;
  }
  photos.forEach((image,i)=>image.parentNode.onclick=()=>{
    choose(i);viewer.showModal();
  });
  $('#viewer .close').onclick=()=>viewer.close();
  viewer.onclick=e=>{if(e.target===viewer)viewer.close()};
  $('.viewer-controls button:first-child').onclick=()=>choose(current-1);
  $('.viewer-controls button:last-child').onclick=()=>choose(current+1);
  viewer.onkeydown=e=>{
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
      e.preventDefault();choose(current+(e.key==='ArrowRight'?1:-1));
    }
  };
  swipe($('#viewer figure'),n=>choose(current+n));
  const indicators=$('.story-album .dots');
  let stops=[];
  function activeDot(){
    const nearest=stops.reduce((nearest,pos,i)=>Math.abs(rail.scrollLeft-pos)<Math.abs(rail.scrollLeft-stops[nearest])?i:nearest,0);
    [...indicators.children].forEach((b,i)=>b.setAttribute('aria-pressed',i===nearest));
  }
  function measure(){
    if(!rail.clientWidth)return;
    const max=rail.scrollWidth-rail.clientWidth;
    stops=[0];
    photos.forEach(img=>{
      const x=Math.min(max,img.parentNode.offsetLeft-photos[0].parentNode.offsetLeft);
      if(x-stops.at(-1)>6)stops.push(x);
    });
    indicators.replaceChildren();
    if(max>0)dots(indicators,stops.map((_,i)=>['Photo group '+(i+1)]),i=>rail.scrollTo({left:stops[i],behavior:motion.matches?'instant':'smooth'}));
    activeDot();
  }
  new ResizeObserver(measure).observe(rail);
  rail.addEventListener('scroll',activeDot,{passive:true});
  const opening=$('.opening'), glow=$('.story-glow');
  opening.addEventListener('pointermove',e=>{
    if(!fine.matches||motion.matches)return;
    glow.style.translate=((e.clientX/innerWidth-.5)*7)+'% '+((e.clientY/innerHeight-.5)*4)+'%';
  });
  opening.onpointerleave=()=>glow.style.translate='';
})();
