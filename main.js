const $=q=>document.querySelector(q), $$=q=>Array.from(document.querySelectorAll(q));
$$('[data-copy-email]').forEach(link=>link.addEventListener('click',()=>navigator.clipboard?.writeText(link.dataset.copyEmail).catch(()=>{})));
const motion=matchMedia('(prefers-reduced-motion: reduce)'), fine=matchMedia('(pointer:fine)');
const menu=$('#menu'), burger=$('.burger');
burger.onclick=()=>{menu.showModal();burger.setAttribute('aria-expanded',true)};
menu.onclick=e=>{if(e.target.closest('a,button'))menu.close()};
menu.onclose=()=>burger.setAttribute('aria-expanded',false);
const header=$('header'), badge=$('.badge'), hero=$('.hero'), sections=$$('main>section,footer'),nav=$$('.mainnav a');
let lastSection;
function updateHeader(){
 const reading=document.documentElement.classList.contains('reading');
 const current=sections.filter(s=>s.offsetHeight&&s.getBoundingClientRect().top<=85).at(-1)||(reading?$('.opening'):hero);
 header.classList.toggle('scrolled',scrollY>38);
 header.classList.toggle('on-dark',current.classList.contains('dark'));
 badge.classList.toggle('away',$('footer').getBoundingClientRect().top<innerHeight-55);
 badge.classList.toggle('past',scrollY>(reading?$('.opening'):hero).offsetHeight*.8);
 if(current===lastSection)return;
 lastSection=current;
 const which=document.documentElement.classList.contains('thinking')?'thinking':reading?'about':{skillset:'thinking',intro:'about',experience:'about',principles:'thinking',crafts:'projects'}[current.id]||current.id;
 for(const a of nav) if(a.hash==='#'+which)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');
}
const planes=[$('.display'),...$$('.phone'),$('.pointer')],depth=[-12,8,11,14,18,24],speed=[-.06,.04,.05,.07,.09,.1];
let x=0,y=0,px=0,py=0,raf=0,scrollPos=0;
function render(){
 raf=0;
 if(motion.matches||!hero.offsetHeight||scrollY>hero.offsetHeight)return;
 px+=(x-px)*.095;py+=(y-py)*.095;scrollPos+=(scrollY-scrollPos)*.14;
 const scale=Math.min(1,innerWidth/1210);
 planes.forEach((el,i)=>el.style.transform='translate3d('+(depth[i]*px*scale)+'px,'+((py*depth[i]+scrollPos*speed[i])*scale)+'px,0) rotate('+(i===0?0:px*(i===5?3:.75))+'deg)');
 if(Math.abs(x-px)+Math.abs(y-py)+Math.abs(scrollPos-scrollY)>.003)requestRender()
}
function requestRender(){if(!raf)raf=requestAnimationFrame(render)}
motion.onchange=()=>{planes.forEach(el=>el.style.transform='');requestRender()};
const peek=$('.peek');
addEventListener('pointermove',e=>{
 if(!fine.matches||motion.matches)return;
 x=e.clientX/innerWidth*2-1;y=e.clientY/innerHeight*2-1;requestRender();
 peek.style.transform='translate3d('+(e.clientX-58)+'px,'+(e.clientY+32)+'px,0)'
});
document.documentElement.onpointerleave=()=>{x=y=0;requestRender();peek.classList.remove('shown')};
nav.forEach(a=>{
 a.onpointerenter=()=>{if(fine.matches&&!motion.matches){peek.firstElementChild.src='assets/'+a.dataset.peek+'.webp';peek.classList.add('shown')}};
 a.onpointerleave=a.onclick=()=>peek.classList.remove('shown')
});
const action=$('.action');
action.onpointermove=e=>{if(fine.matches&&!motion.matches){const r=action.getBoundingClientRect();action.style.translate=(e.clientX-r.x-r.width/2)*.16+'px '+(e.clientY-r.y-r.height/2)*.3+'px'}};
action.onpointerleave=()=>action.style.translate='';
addEventListener('scroll',()=>{updateHeader();requestRender()},{passive:true});
addEventListener('resize',()=>{updateHeader();requestRender()});
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('wait');observer.unobserve(e.target)}}),{rootMargin:'0px 0px -5% 0px'});
$$('.reveal').forEach(el=>{if(!el.offsetHeight||el.getBoundingClientRect().top>innerHeight)el.classList.add('wait');observer.observe(el)});
function dots(container,data,choose){
 data.forEach(([name],i)=>{let b=document.createElement('button');b.setAttribute('aria-label',name);b.onclick=()=>choose(i);container.append(b)});
 return active=>Array.from(container.children).forEach((el,i)=>el.setAttribute('aria-pressed',i===active));
}
function swipe(el,move){
 let origin,block=false;
 el.addEventListener('touchstart',e=>{origin=e.touches[0];block=false},{passive:true});
 el.addEventListener('touchend',e=>{if(!origin)return;const dx=e.changedTouches[0].clientX-origin.clientX,dy=e.changedTouches[0].clientY-origin.clientY;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.4){block=true;move(dx<0?1:-1)}origin=null},{passive:true});
 el.addEventListener('click',e=>{if(block&&e.detail){e.preventDefault();e.stopPropagation();block=false}},true)
}
const skills=[
 ['Product Strategy & Ownership','character-thinking-notes','I connect user needs with business goals, define product priorities, and make informed decisions that create measurable value.'],
 ['UX Research & Problem Solving','ui-presentation','I uncover user behaviours, motivations, and pain points through research, journey mapping, and usability testing to identify meaningful opportunities.'],
 ['UI Design & Visual Craft','kinetic','I create intuitive, visually refined interfaces with thoughtful typography, purposeful interactions, and a strong attention to detail across web and mobile.'],
 ['Design Systems & Scalability','wireframe-review','I build reusable components, design tokens, and accessible design systems that maintain consistency, accelerate delivery, and support growing products.'],
 ['AI-Assisted Design & Prototyping','character-thinking-laptop','I integrate ChatGPT, Claude, Figma Make, and Cursor into my workflow to explore ideas faster, build functional prototypes, and validate design decisions before development.']
];
const skillList=$('.skill-cards');let skill=0;
const skillDots=dots($('.skills .dots'),skills,index=>selectSkill(index));
skills.forEach(([name,img,desc],i)=>{
 const b=document.createElement('button');b.className='skill';b.setAttribute('aria-label',name);
 b.innerHTML='<img loading="lazy" alt="" src="assets/'+img+'.webp"><div class="skill-copy"><h3>'+name+'</h3><p>'+desc+'</p></div>';
 b.onclick=()=>selectSkill(i);skillList.append(b)
});
function selectSkill(i){
 skill=(i+skills.length)%skills.length;skillDots(skill);
 Array.from(skillList.children).forEach((el,k)=>{const pos=(k-skill+skills.length)%skills.length;el.style.order=pos;el.classList.toggle('active',pos===0);el.setAttribute('aria-pressed',pos===0);el.tabIndex=innerWidth<=700&&pos>1?-1:0});
}
selectSkill(0);swipe(skillList,n=>selectSkill(skill+n));
const jobs=[
 ['INDEX Holding','2024 – Present','UI/UX Designer in Dubai. I design conference platforms and maintain a shared design system across subsidiaries.','design-workshop','Product design workshop at INDEX Holding'],
 ['PickMe','2023 – 2024','Product Designer in Colombo. I redesigned the food checkout flow and made accessibility reviews part of each release.','recognition-2024','Recognition at PickMe in 2024'],
 ['RootcodeLabs','2021 – 2023','UX Designer in Colombo. I worked on enterprise software for education, automotive, fitness and gaming clients.','ui-presentation','Presenting a design at RootcodeLabs'],
 ['Expert Republic','2020','Associate UI/UX Designer. I created site maps, usability reports and design documentation for client projects.','video-consultation','Expert Republic video consultation experience'],
 ['Ellipsis','2019 – 2020','Trainee UI Engineer in Colombo. I started my career working on graphic design and user interfaces.','character-thinking-laptop','Illustration of Nishaz working on a laptop']
];
let job=-1;
jobs.forEach(([name,years,body],i)=>{
 const row=document.createElement('div');row.innerHTML='<button aria-controls="job'+i+'">'+name+'<span>'+years+'</span></button><p id="job'+i+'">'+body+'</p>';
 const b=row.firstElementChild;b.onclick=b.onfocus=()=>selectJob(i);b.onpointerenter=()=>{if(fine.matches)selectJob(i)};$('.job-list').append(row)
});
function selectJob(i){
 if(job===i)return;job=i;
 $$('.job-list button').forEach((b,k)=>{b.setAttribute('aria-expanded',k===i);b.nextElementSibling.hidden=k!==i});
 const im=$('.job-img img');im.src='assets/'+jobs[i][3]+'.webp';im.alt=jobs[i][4];im.classList.remove('fade');void im.offsetWidth;im.classList.add('fade')
}
selectJob(0);
const projects=[
 ['Air Arabia','air-arabia','Flight booking · Independent UX study','air-arabia/cover.webp'],
 ['Circlo','circlo','Social calendar · Mobile UX','circlo.webp'],
 ['Kinetic','kinetic','Gym membership · iOS & Android','kinetic.webp'],
 ['TerraLens','terralens','Agriculture and mapping · Web dashboard','terralens.webp'],
 ['Fit Assistant','fit-assistant','Size finder · Responsive web','fit-assistant.jpg'],
 ['Amazon Review Experience','amazon-review','Product reviews · Mobile concept','amazon-review.webp'],
 ['Pulsewise','pulsewise','Healthcare education · Mobile, web and admin','pulsewise.svg'],
 ['Lumen Learning Scan','lumen','Student research · Analytics dashboard','lumen.webp'],
 ['Store Admin Portal','store-admin','Gaming and rewards · Desktop web','store-admin.webp'],
 ['Design Handoff','design-handoff','Design operations · Workflow and standards','wireframe-review.webp']
];
const gallery=$('.gallery'),view=$('#view');
let project=0,all=false;
const galleryDots=dots($('.control .dots'),projects,i=>show(i));
projects.forEach(([name,slug,desc,img],i)=>{
 const a=document.createElement('a');a.className='card';a.href='case-studies/'+slug+'.html';a.innerHTML='<div class="cover"><img loading="lazy" src="assets/'+img+'" alt=""></div><div class="caption"><h3>'+name+'</h3><span>'+desc+'</span></div>';
 a.onclick=()=>{try{sessionStorage.setItem('work-view',JSON.stringify([i,false]))}catch{}};gallery.append(a)
});
function show(i){
 project=(i+projects.length)%projects.length;
 galleryDots(project);gallery.classList.toggle('all',all);
 Array.from(gallery.children).forEach((el,k)=>{
 const pos=(k-project+projects.length)%projects.length;
 el.hidden=!all&&pos>2;el.style.order=all?k:pos;el.classList.toggle('active',!all&&pos===0);
 el.tabIndex=all||pos===0?0:-1;
 el.setAttribute('aria-label',(!all&&pos?'Preview ':'Open ')+projects[k][0]);
 });
}
$$('[data-step]').forEach(b=>b.onclick=()=>show(project+Number(b.dataset.step)));
swipe(gallery,n=>{if(!all)show(project+n)});
try{if(location.hash==='#projects'||performance.getEntriesByType('navigation')[0].type==='back_forward'){[project,all]=JSON.parse(sessionStorage.getItem('work-view'))||[0,false]}}catch{}
show(project);
for(const [node,handle] of [[$('.work'),n=>{if(!all)show(project+n)}],[$('.skills'),n=>selectSkill(skill+n)]])node.addEventListener('keydown',e=>{if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();handle(e.key==='ArrowRight'?1:-1)}});
const videos=$$('video');
const playVisibleVideo=video=>{if(!motion.matches&&video.muted)video.play().catch(()=>{})};
const vidObserver=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{if(isIntersecting)playVisibleVideo(target);else target.pause()}),{threshold:.32});
videos.forEach(video=>{video.autoplay=false;vidObserver.observe(video)});
motion.addEventListener('change',()=>videos.forEach(video=>{if(motion.matches)video.pause();else if(video.getBoundingClientRect().top<innerHeight&&video.getBoundingClientRect().bottom>0)playVisibleVideo(video)}));
$$('details').forEach((d,i)=>d.ontoggle=()=>{if(d.open){$$('details').forEach(other=>{if(other!==d)other.open=false});$('.mindset img').src='assets/'+['character-thinking-notes','character-presenting','character-thinking-laptop','character-presenting'][i]+'.webp'}});
const copy=$('#copy');
copy.onclick=async()=>{const mail=$('.mail a');try{await navigator.clipboard.writeText(mail.textContent);copy.textContent='Copied!'}catch{const range=document.createRange();range.selectNodeContents(mail);getSelection().removeAllRanges();getSelection().addRange(range);copy.textContent='Email selected'}setTimeout(()=>copy.textContent='Copy email',2200)};
function clock(){$('time').textContent=new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Dubai',hour:'numeric',minute:'2-digit'}).format(new Date())}
clock();setInterval(clock,15000);updateHeader();requestRender();
