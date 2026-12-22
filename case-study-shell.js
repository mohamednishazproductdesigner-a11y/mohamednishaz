(()=>{
 const names=[['air-arabia','Air Arabia'],['circlo','Circlo'],['kinetic','Kinetic'],['terralens','TerraLens'],['fit-assistant','Fit Assistant'],['amazon-review','Amazon Review Experience'],['pulsewise','Pulsewise'],['lumen','Lumen Learning Scan'],['store-admin','Store Admin Portal'],['design-handoff','Design Handoff']];
 const current=location.pathname.split('/').pop().replace('.html','');
 const next=names[(names.findIndex(([slug])=>slug===current)+1)%names.length];
 const slides=['kinetic','terralens'].includes(current);
 if(slides){
  const css=document.createElement('style');
  css.textContent='@media screen {body{zoom:1!important}.slide{zoom:var(--deck-scale,1)}.slide:focus-visible{outline:6px solid #ff3545;outline-offset:-6px}}';
  document.head.append(css);
  function size(){document.body.style.setProperty('--deck-scale',Math.min(1,document.documentElement.clientWidth/1640))}
  addEventListener('resize',size);size();
  const controls=document.createElement('div');
  controls.innerHTML='<button type="button" aria-pressed="false">Enlarge slides</button>';
  controls.style.cssText='position:sticky;top:0;display:flex;justify-content:center;z-index:50;padding:10px;background:#faf9f4';
  const button=controls.firstElementChild;
  button.style.cssText='font:500 16px Arial,sans-serif;padding:9px 18px;border-radius:30px;background:#210c02;color:white;border:none;cursor:pointer';
  const cards=[...document.querySelectorAll('.slide')];
  cards[0].before(controls);
  cards.forEach(slide=>{
   const viewport=document.createElement('div');
   viewport.className='slide-window';slide.before(viewport);viewport.appendChild(slide);
  });
  css.textContent+='@media(min-width:1200px), print{.deck-controls{display:none!important}}.slide-window{overflow:auto;overscroll-behavior-x:contain}.expanded .slide{zoom:1!important}.expanded .slide-window{margin-bottom:20px}.expanded .slide-window .slide{margin-bottom:0}';
  controls.className='deck-controls';
  function toggleZoom(on){
    const visible=cards.find(card=>card.parentNode.getBoundingClientRect().bottom>75)||cards[0];
    document.body.classList.toggle('expanded',on);
    button.setAttribute('aria-pressed',on);button.textContent=on?'Fit to screen':'Enlarge slides';
    visible.parentNode.scrollIntoView({block:'start',behavior:'instant'});window.scrollBy({top:-controls.offsetHeight,behavior:'instant'});
  }
  button.onclick=()=>toggleZoom(!document.body.classList.contains('expanded'));
  matchMedia('(min-width:1200px)').onchange=e=>{if(e.matches&&document.body.classList.contains('expanded'))toggleZoom(false)};
 }
 const home='../index.html';
 for(const host of document.querySelectorAll('[data-portfolio-shell]')){
  const root=host.attachShadow({mode:'open'});
  root.innerHTML='<style>:host{display:block;background:#faf9f4;color:#210c02;font:500 18px/1.3 Arial,sans-serif;letter-spacing:-.02em}nav{width:min(86%,1300px);margin:auto;display:flex;align-items:center;gap:30px;min-height:88px}a{color:inherit;text-decoration:none}a:hover{text-decoration:underline;text-underline-offset:4px}a:first-child{margin-right:auto}img{display:block;width:43px}.next{color:#d92739;font-size:clamp(22px,3.2vw,58px);letter-spacing:-.04em;font-weight:600}.bottom{padding:55px 0;flex-wrap:wrap}.next small{display:block;color:#210c02;font-size:16px;font-weight:400;letter-spacing:0;margin-bottom:9px}@media(max-width:590px){nav{font-size:16px;min-height:68px;width:90%;gap:18px}img{width:33px}.bottom{padding:28px 0}}</style>'+
    (host.dataset.portfolioShell==='header'?'<nav><a href="'+home+'"><img alt="Mohamed Nishaz home" src="../assets/mark.svg"></a><a href="'+home+'#projects">All work</a><a href="'+home+'#contact">Let’s talk</a></nav>':'<nav class="bottom"><a class="next" href="'+next[0]+'.html"><small>Next case study</small>'+next[1]+'</a><a href="'+home+'#projects">All work</a><a href="#top" id="up">Back to top ↑</a></nav>');
  if(root.querySelector('#up'))root.querySelector('#up').onclick=e=>{e.preventDefault();window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})};
 }
})();
