const $=s=>document.querySelector(s),RM=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ZIPPER INTRO */
const zip=$('#zip'),pull=$('#zpull');
['l','r'].forEach(c=>{const d=document.createElement('div');d.className='zp '+c;d.innerHTML='<b>AK</b>';zip.prepend(d)});
let y=0,drag=false,opened=false;
const H=()=>innerHeight,setY=v=>{y=v;zip.style.setProperty('--y',v+'px');zip.style.setProperty('--gap',(v/H())*(innerWidth/2)*1.2+'px')};
function open(){if(opened)return;opened=true;setY(H());zip.classList.add('done');document.body.classList.remove('lock');setTimeout(()=>zip.remove(),1100);start()}
pull.addEventListener('pointerdown',e=>{drag=true;pull.setPointerCapture(e.pointerId)});
pull.addEventListener('pointermove',e=>{if(drag)setY(Math.max(0,Math.min(H(),e.clientY-30)))});
const rel=()=>{if(!drag)return;drag=false;if(y>H()*.8)return open();(function back(){if(drag||opened)return;setY(y*.82);if(y>1)requestAnimationFrame(back);else setY(0)})()};
pull.addEventListener('pointerup',rel);pull.addEventListener('pointercancel',rel);
pull.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '||e.key==='ArrowDown'){e.preventDefault();open()}});
$('#zskip').onclick=open;

/* TEXT SCRAMBLE + ROLE TYPER */
function scramble(el,txt){if(RM){el.textContent=txt;return}const ch='!<>-_\\/[]{}=+*^?#01';let f=0;const t=setInterval(()=>{el.textContent=[...txt].map((c,i)=>c===' '||i<f/2?c:ch[Math.random()*ch.length|0]).join('');if(++f>txt.length*2+6){el.textContent=txt;clearInterval(t)}},34)}
const roles=['Penetration Tester','Malware Analyst','Cybersecurity Analyst','AI Prompt Engineer','Digital Polymath'];
function start(){const h=$('#h1');scramble(h,h.dataset.t);let r=0,el=$('#role');setInterval(()=>{r=(r+1)%roles.length;scramble(el,roles[r])},2600)}

/* BACKGROUND NETWORK */
const cv=$('#bg'),cx=cv.getContext('2d');let W,Hh,pts=[],mx=-999,my=-999;
function size(){const d=Math.min(devicePixelRatio||1,1.5);W=cv.width=innerWidth*d;Hh=cv.height=innerHeight*d;cx.setTransform(d,0,0,d,0,0);const n=innerWidth<700?34:64;pts=Array.from({length:n},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35}))}
function draw(){cx.clearRect(0,0,innerWidth,innerHeight);for(const p of pts){if(!RM){p.x+=p.vx;p.y+=p.vy}if(p.x<0||p.x>innerWidth)p.vx*=-1;if(p.y<0||p.y>innerHeight)p.vy*=-1}
for(let i=0;i<pts.length;i++){const a=pts[i];cx.fillStyle='rgba(168,85,247,.8)';cx.fillRect(a.x,a.y,2,2);for(let j=i+1;j<pts.length;j++){const b=pts[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<130){cx.strokeStyle=`rgba(168,85,247,${.22*(1-d/130)})`;cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke()}}
const m=Math.hypot(a.x-mx,a.y-my);if(m<170){cx.strokeStyle=`rgba(34,211,238,${.5*(1-m/170)})`;cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(mx,my);cx.stroke()}}
if(!RM&&!document.hidden)requestAnimationFrame(draw)}
size();addEventListener('resize',size);addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY},{passive:true});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)draw()});draw();

/* SCROLL BAR, REVEAL, SPOTLIGHT, TILT */
const bar=$('#bar');let tk=false;addEventListener('scroll',()=>{if(tk)return;tk=true;requestAnimationFrame(()=>{const m=document.documentElement.scrollHeight-innerHeight;bar.style.transform=`scaleX(${m>0?scrollY/m:0})`;tk=false})},{passive:true});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.card,.sec h2,.mind blockquote,.cf,.links').forEach((el,i)=>{el.classList.add('rv');el.style.transitionDelay=(i%4)*80+'ms';io.observe(el)});
document.querySelectorAll('.spot').forEach(c=>c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px')}));
const tl=$('.tilt');if(tl&&matchMedia('(hover:hover)').matches&&!RM){tl.addEventListener('pointermove',e=>{const r=tl.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;tl.style.transform=`perspective(700px) rotateY(${x*18}deg) rotateX(${-y*18}deg)`});tl.addEventListener('pointerleave',()=>tl.style.transform='')}

/* CONTACT FORM */
$('#cf').addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.target),t=`Hi Aftab, I'm ${f.get('name')} (${f.get('email')}).\n\n${f.get('message')}`;open_('https://wa.me/918437519784?text='+encodeURIComponent(t));$('#fn').textContent='Opening WhatsApp. Your message is ready to send.';e.target.reset()});
const open_=u=>window.open(u,'_blank','noopener,noreferrer');

/* TERMINAL */
const term=$('#term'),out=$('#tout'),inp=$('#tcmd');
const cmds={
help:'Commands: whoami, projects, arsenal, mind, contact, sudo hire, clear, exit',
whoami:'<b>Aftab Khan</b>\nPenetration tester, malware analyst, builder.\nINTJ. IQ 136. Hafiz-e-Quran (27 Paara). BSc Computer Science.\nMotto: Break. Learn. Rebuild.',
projects:'The Aftab Archive  - web + Android + Aftab AI (live)\nORBIT AI           - research console (Supabase, OCR)\nAK Studio          - private creator app',
arsenal:'Offense: web/network pentest, vuln assessment\nMalware: static + dynamic analysis\nBuild: Supabase, Android, secure auth + RLS\nAI: prompt engineering, workflows',
mind:'"Existence has no inherent meaning. We write our own."\nTopics: quantum physics, singularity, consciousness, free will.',
contact:'help.24x7.ak@gmail.com\nWhatsApp +91 84375 19784\nInstagram @aftab.khan.in'};
const log=(h)=>{out.insertAdjacentHTML('beforeend',h+'\n');out.scrollTop=out.scrollHeight};
function tOpen(){term.hidden=false;if(!out.textContent)log('AK terminal v2050. Type <b>help</b>.');inp.focus()}
const tClose=()=>{term.hidden=true};
$('#tbtn').onclick=()=>term.hidden?tOpen():tClose();$('#tx').onclick=tClose;
addEventListener('keydown',e=>{if(e.key==='~'&&document.activeElement.tagName!=='INPUT'&&document.activeElement.tagName!=='TEXTAREA'){e.preventDefault();term.hidden?tOpen():tClose()}if(e.key==='Escape')tClose()});
inp.addEventListener('keydown',e=>{if(e.key!=='Enter')return;const c=inp.value.trim().toLowerCase();inp.value='';log('<b>$</b> '+c.replace(/</g,'&lt;'));
if(c==='clear')out.innerHTML='';else if(c==='exit')tClose();else if(c==='sudo hire'){log('Access granted. Opening WhatsApp...');open_('https://wa.me/918437519784?text='+encodeURIComponent('Hi Aftab, I found your terminal. Let\'s talk.'))}
else if(cmds[c])log(cmds[c]);else if(c)log('command not found: '+c.replace(/</g,'&lt;')+'. Try help.')});
