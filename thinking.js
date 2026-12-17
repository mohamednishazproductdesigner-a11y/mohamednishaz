(()=>{
  const track=$('.process-track'),stage=$('.process-stage'),light=$('.process-light');
  const row=$('.phase-tabs'),tabs=$$('.phase-tabs button'),panels=$$('.phase-panels [role=tabpanel]');
  const bars=$$('.phase-meter button'),last=tabs.length-1;
  const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
  const visible=()=>document.documentElement.classList.contains('thinking');
  const title=$('.process-intro h2');
  const words=title.textContent.split(' ');
  title.setAttribute('aria-label',title.textContent);
  title.replaceChildren();
  words.forEach((text,i)=>{
    const word=document.createElement('span');
    word.setAttribute('aria-hidden','true');word.textContent=text;
    word.style.setProperty('--word',i);
    if(i)title.append(' ');
    title.append(word);
  });
  panels.forEach(panel=>{
    const h=panel.querySelector('h2'), label=h.textContent;
    h.setAttribute('aria-label',label);h.replaceChildren();
    let position=0;
    label.split(' ').forEach((word,i)=>{
      const group=document.createElement('span');group.className='phase-word';group.setAttribute('aria-hidden','true');
      for(const char of word){
        const letter=document.createElement('span');letter.className='phase-char';
        letter.style.setProperty('--pos',position++);letter.textContent=char;group.append(letter);
      }
      if(i)h.append(' ');
      h.append(group);
    });
  });
  const positions=[-6,5,-10,6,11,-5,3];
  const levels=[27,19,15,12,8,4,4];
  let active=-1,destination=null,finishTimer=0,frame=0;
  const resources=()=>({top:track.getBoundingClientRect().top,unit:(track.offsetHeight-stage.offsetHeight)/last});
  function positionRail(index){
    row.style.setProperty('--offset',-tabs[index].offsetLeft+'px');
  }
  function select(index){
    if(index===active)return;
    const followFocus=row.contains(document.activeElement);
    stage.style.setProperty('--shift',index<active?'-.4em':'.4em');
    light.style.setProperty('--light-x',positions[index]+'%');
    tabs.forEach((tab,i)=>{
      const selected=index===i;
      tab.tabIndex=selected?0:-1;
      tab.setAttribute('aria-selected',selected);
      panels[i].hidden=!selected;
      bars[i].style.setProperty('--height',levels[Math.abs(index-i)]+'px');
      if(selected)bars[i].setAttribute('aria-current','step');
      else bars[i].removeAttribute('aria-current');
    });
    active=index;
    positionRail(active);
    if(followFocus)tabs[index].focus({preventScroll:true});
  }
  function paint(){
    frame=0;
    if(!visible())return;
    const {top,unit}=resources();
    if(!unit)return;
    const progress=clamp(-top/unit,0,last);
    stage.classList.toggle('started',top<stage.offsetHeight*.68);
    if(destination!==null&&Math.abs(top+destination*unit)<2)destination=null;
    const index=destination??Math.round(progress);
    select(index);
    tabs.forEach((tab,i)=>{
      const fill=clamp(-top/unit-i+.5,0,1);
      tab.style.setProperty('--fill',fill);
    });
  }
  const update=()=>{if(!frame&&visible())frame=requestAnimationFrame(paint)};
  function release(){
    destination=null;clearTimeout(finishTimer);update();
  }
  function jump(i){
    if(!visible())return;
    const {top,unit}=resources();
    destination=clamp(i,0,last);select(destination);
    window.scrollTo({top:window.scrollY+top+unit*destination,behavior:motion.matches?'instant':'smooth'});
    clearTimeout(finishTimer);
    finishTimer=setTimeout(release,1450);
    update();
  }
  tabs.forEach((tab,i)=>{
    tab.addEventListener('click',()=>jump(i));
    bars[i].addEventListener('click',()=>jump(i));
  });
  row.addEventListener('keydown',event=>{
    const keys={ArrowRight:(active+1)%tabs.length,ArrowLeft:(active+last)%tabs.length,Home:0,End:last};
    if(!Object.hasOwn(keys,event.key))return;
    event.preventDefault();jump(keys[event.key]);
  });
  let start=null,swiped=false;
  stage.addEventListener('touchstart',event=>{
    release();swiped=false;start=event.touches.length===1?event.touches[0]:null;
  },{passive:true});
  stage.addEventListener('touchend',event=>{
    if(!start)return;
    const end=event.changedTouches[0],dx=end.clientX-start.clientX,dy=end.clientY-start.clientY;
    start=null;
    if(Math.abs(dx)>42&&Math.abs(dx)>1.45*Math.abs(dy)){
      swiped=true;jump(active+(dx<0?1:-1));
    }
  },{passive:true});
  stage.addEventListener('touchcancel',()=>{start=null});
  stage.addEventListener('click',e=>{
    if(swiped&&e.detail){e.preventDefault();e.stopPropagation();swiped=false}
  },true);
  addEventListener('wheel',release,{passive:true});
  addEventListener('scroll',update,{passive:true});
  addEventListener('hashchange',release);
  addEventListener('pageshow',update);
  const resize=()=>{
    if(!visible())return;
    paint();
    if(active>=0)positionRail(active);
  };
  new ResizeObserver(resize).observe(stage);
  document.fonts.ready.then(resize);
  paint();
})();

(()=>{
  const steps=$$('.wk-step h3 button'),walk=$('#wk-walk'),toggle=$('#wk-checkout');
  const compact=matchMedia('(max-width:760px)');
  function indicateActive(){
    steps.forEach(b=>{
      if(!compact.matches&&b.getAttribute('aria-expanded')==='true')b.setAttribute('aria-disabled','true');
      else b.removeAttribute('aria-disabled');
    });
  }
  indicateActive();
  function showStep(index,fromHero=false){
    const selected=steps[index];
    steps.forEach((button,i)=>{
      button.setAttribute('aria-expanded',String(index===i));
      document.getElementById(button.getAttribute('aria-controls')).hidden=index!==i;
    });
    indicateActive();
    if(fromHero||compact.matches||selected.getBoundingClientRect().top<88||selected.getBoundingClientRect().bottom>innerHeight-220){
      const anchor=!compact.matches&&fromHero?$('#wk-title'):selected.closest('.wk-step');
      selected.focus({preventScroll:true});
      anchor.scrollIntoView({block:'start',behavior:motion.matches?'instant':'smooth'});
    }
  }
  steps.forEach((b,i)=>b.addEventListener('click',()=>{
    if(b.getAttribute('aria-disabled')==='true')return;
    if(b.getAttribute('aria-expanded')==='true'&&compact.matches){
      b.setAttribute('aria-expanded','false');
      document.getElementById(b.getAttribute('aria-controls')).hidden=true;
    }else showStep(i);
  }));
  compact.addEventListener('change',()=>{
    if(!compact.matches&&!steps.some(b=>b.getAttribute('aria-expanded')==='true')){
      steps[0].setAttribute('aria-expanded','true');$('#wk-body-0').hidden=false;
    }
  });
  compact.addEventListener('change',indicateActive);
  $$('[data-wk-open]').forEach(b=>b.addEventListener('click',()=>showStep(Number(b.dataset.wkOpen),true)));
  const planMode=$('#plan-mode'),planName=$('#plan-name'),result=$('#plan-result');
  function showTiming(){
    result.textContent=['Starting now · Invite friends who are free','Friday at 7 pm','Vote on a time · Friday at 7 pm or Saturday at 6 pm'][planMode.selectedIndex];
  }
  planMode.onchange=showTiming;
  $('#wk-reset').onclick=()=>{
    planName.value=planName.defaultValue;
    planMode.selectedIndex=1;
    showTiming();
  };
  toggle.onclick=()=>{
    walk.hidden=!walk.hidden;
    toggle.setAttribute('aria-expanded',String(!walk.hidden));
    if(!walk.hidden){
      const intro=walk.querySelector('.process-intro');
      intro.tabIndex=-1;intro.focus({preventScroll:true});
      intro.scrollIntoView({behavior:motion.matches?'instant':'smooth'});
    }
  };
})();
