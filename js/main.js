function imp(o,ex){
var th='';for(var i=0;i<10;i++){var w=92-i*4.2,x=100-w/2;th+='<rect x="'+x+'" y="'+(200+i*19)+'" width="'+w+'" height="15" rx="7.500" fill="url(#mt)"/>'}
var c=ex?'translate(34,-70)':'',k=ex?'translate(16,-26)':'',b=ex?'translate(0,6)':'';
var s='<svg viewBox="0 0 200 420" role="img" aria-label="Dental implant"><defs><linearGradient id="mt'+o+'" x1="0" x2="1"><stop offset="0" stop-color="#6e767c"/><stop offset=".3" stop-color="#f4f6f7"/><stop offset=".55" stop-color="#9aa2a8"/><stop offset=".8" stop-color="#e3e7ea"/><stop offset="1" stop-color="#5d656b"/></linearGradient><linearGradient id="cr'+o+'" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#e3ebf0"/><stop offset="1" stop-color="#b9c7d0"/></linearGradient></defs>';
s+='<ellipse cx="100" cy="408" rx="46" ry="7" fill="#16191d" opacity=".12"/>';
s+='<g transform="'+b+'">'+th.replace(/url\(#mt\)/g,'url(#mt'+o+')')+'</g>';
s+='<g transform="'+k+'"><rect x="72" y="148" width="56" height="44" rx="8" fill="url(#mt'+o+')"/></g>';
s+='<g transform="'+c+'"><path d="M42 40C40 6 82 8 100 20c18-12 60-14 58 20-1 36-14 56-18 88-3 22-12 32-20 22-6-8-10-14-20-14s-14 6-20 14c-8 10-17 0-20-22-4-32-17-52-18-88Z" fill="url(#cr'+o+')"/><path d="M62 30c8-10 22-8 30 0" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".9"/></g></svg>';
return s}
function fix(h,o){return h.replace(/url\(#mt\)/g,'url(#mt'+o+')')}
var IMG='assets/implant.png';
document.getElementById('imp1').insertAdjacentHTML('afterbegin','<img src="'+IMG+'" alt="3D titanium dental implant with ceramic crown" width="170" height="395">');
(function(){var e=document.getElementById('imp2');e.style.width='min(52vw,250px)';e.innerHTML='<img src="'+IMG+'" alt="Exploded dental implant" width="170" height="395">';e.firstChild.style.transform='rotate(-24deg)'})();
var names=['Johann','Marie','Alex'],sh=['#b8c0c6','#d5d9dc','#7c858c'];
document.getElementById('pt').innerHTML=names.map(function(n,i){return '<div class="pc"><svg viewBox="0 0 120 160" preserveAspectRatio="xMidYMax slice"><circle cx="60" cy="62" r="24" fill="'+sh[i]+'"/><path d="M12 160c0-34 20-50 48-50s48 16 48 50Z" fill="'+sh[i]+'"/></svg><a class="btn" href="#contact">View '+n+' case</a></div>'}).join('');
var mt=document.getElementById('mt'),dr=document.getElementById('drawer');
mt.onclick=function(){var o=dr.classList.toggle('open');mt.setAttribute('aria-expanded',o)};
dr.querySelectorAll('a').forEach(function(a){a.onclick=function(){dr.classList.remove('open')}});
var tr=document.getElementById('trk');
document.getElementById('nx').onclick=function(){tr.scrollBy({left:246,behavior:'smooth'})};
document.getElementById('pv').onclick=function(){tr.scrollBy({left:-246,behavior:'smooth'})};
var cs=tr.children;tr.onscroll=function(){};[].forEach.call(cs,function(c){c.onclick=function(){[].forEach.call(cs,function(x){x.classList.remove('on')});c.classList.add('on')}});
document.getElementById('f').onsubmit=function(e){e.preventDefault();var b=document.getElementById('sb');b.textContent='Thank you!'};
if(matchMedia('(min-width:640px)').matches)document.getElementById('loc').style.display='inline';
window.addEventListener('load',function(){try{
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
gsap.registerPlugin(ScrollTrigger);
var $=function(s){return gsap.utils.toArray(s)},E='expo.out';
function split(n){[].slice.call(n.childNodes).forEach(function(c){if(c.nodeType===3){var f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(function(t){if(!t)return;if(/^\s+$/.test(t)){f.appendChild(document.createTextNode(' '));return}var w=document.createElement('span');w.className='w';var i=document.createElement('span');i.className='wi';i.textContent=t;w.appendChild(i);f.appendChild(w)});c.replaceWith(f)}else if(c.nodeType===1&&c.tagName!=='BR')split(c)})}
$('.t-hero,.t-sec').forEach(function(h){h.setAttribute('aria-label',h.textContent.replace(/\s+/g,' ').trim());split(h)});
/* progress bar */
var pb=document.createElement('div');pb.id='pb';document.body.appendChild(pb);
gsap.to(pb,{scaleX:1,ease:'none',scrollTrigger:{start:0,end:'max',scrub:.3}});
/* hero intro */
gsap.timeline({defaults:{ease:E}})
.from('header',{y:-24,opacity:0,duration:.9})
.from('.hero-grid .wi',{yPercent:115,duration:1.2,stagger:.045},.1)
.from('#imp1',{scale:.72,rotation:-10,opacity:0,duration:1.6},.15)
.from('.hero-grid .btn,.mob-btn .btn',{y:24,opacity:0,duration:.9},.8)
.from('.ann u',{scale:0,duration:.6,stagger:.12},1)
.from('.ann i',{scaleX:0,duration:.8,stagger:.12,transformOrigin:function(i){return i?'0% 50%':'100% 50%'}},1.05)
.from('.ann .lbl',{opacity:0,x:function(i){return i?12:-12},duration:.7,stagger:.12},1.2);
gsap.to('#imp1 img',{y:-14,duration:3.2,ease:'sine.inOut',repeat:-1,yoyo:true});
gsap.to('#imp1 img',{yPercent:12,rotation:7,ease:'none',scrollTrigger:{trigger:'.stage',start:'top 40%',end:'bottom top',scrub:1}});
gsap.to('.hero-grid .l',{y:-50,ease:'none',scrollTrigger:{trigger:'#top',start:'top top',end:'bottom top',scrub:true}});
gsap.to('.hero-grid .r',{y:-25,ease:'none',scrollTrigger:{trigger:'#top',start:'top top',end:'bottom top',scrub:true}});
/* counters + parallax numbers */
function cnt(el,end,fmt,tr){var o={v:0};el.textContent=fmt(0);gsap.to(o,{v:end,duration:2,ease:'power3.out',scrollTrigger:{trigger:tr||el,start:'top 92%',once:true},onUpdate:function(){el.textContent=fmt(Math.round(o.v))}})}
var p2=function(v){return('0'+v).slice(-2)};
$('.big').forEach(function(el){cnt(el,parseInt(el.textContent),p2)});
cnt(document.querySelector('.s1350 b'),1350,function(v){return v+'+'});
$('.stats .big').forEach(function(el,i){gsap.fromTo(el,{y:i?20:60},{y:i?-60:-20,ease:'none',scrollTrigger:{trigger:'.stats',start:'top bottom',end:'bottom top',scrub:1}})});
/* generic reveals */
$('.rv').forEach(function(el){if(el.matches('.t-hero,.t-sec')||el.querySelector('.t-hero,.t-sec'))return;gsap.from(el,{y:36,opacity:0,duration:1,ease:E,scrollTrigger:{trigger:el,start:'top 92%',once:true}})});
$('.t-sec').forEach(function(h){gsap.from(h.querySelectorAll('.wi'),{yPercent:115,rotation:3,transformOrigin:'0% 100%',duration:1.1,ease:E,stagger:.05,scrollTrigger:{trigger:h,start:'top 88%',once:true}})});
$('.panel:not(#top)').forEach(function(p){gsap.from(p,{y:60,opacity:0,duration:1.2,ease:E,scrollTrigger:{trigger:p,start:'top 96%',once:true}})});
/* cards */
var trk=document.getElementById('trk');
gsap.from('.card',{x:90,opacity:0,scale:.94,duration:1.1,ease:E,stagger:.12,scrollTrigger:{trigger:trk,start:'top 88%',once:true}});
$('.card .n').forEach(function(n){cnt(n,parseInt(n.textContent),p2,trk)});
$('.card').forEach(function(c){c.addEventListener('mouseenter',function(){gsap.to(c,{y:-8,duration:.4,ease:'power2.out'})});c.addEventListener('mouseleave',function(){gsap.to(c,{y:0,duration:.8,ease:'elastic.out(1,.6)'})})});
/* exploded implant */
gsap.fromTo('#imp2 img',{rotation:-62,scale:.7,y:80},{rotation:-24,scale:1,y:0,ease:'none',scrollTrigger:{trigger:'#imp2',start:'top 95%',end:'center 45%',scrub:1}});
/* services */
gsap.from('.list details',{x:50,opacity:0,duration:.9,ease:E,stagger:.1,scrollTrigger:{trigger:'.list',start:'top 88%',once:true}});
$('.list details').forEach(function(d){var m=d.querySelector('.more');if(!m)return;m.style.overflow='hidden';d.querySelector('summary').addEventListener('click',function(e){e.preventDefault();if(d.open){gsap.to(m,{height:0,paddingTop:0,opacity:0,duration:.32,ease:'power2.inOut',onComplete:function(){d.removeAttribute('open')}})}else{d.setAttribute('open','');gsap.fromTo(m,{height:0,paddingTop:0,opacity:0},{height:'auto',paddingTop:10,opacity:1,duration:.32,ease:'power2.out'})}})});
/* portraits */
$('.pc').forEach(function(p,i){var tr={trigger:'#pt',start:'top 85%',once:true},s=p.querySelector('svg');
gsap.from(p,{clipPath:'inset(100% 0% 0% 0%)',duration:1.3,ease:E,delay:i*.15,scrollTrigger:tr});
gsap.from(s,{scale:1.35,duration:1.8,ease:E,delay:i*.15,scrollTrigger:tr});
gsap.from(p.querySelector('.btn'),{y:30,opacity:0,duration:.8,delay:.7+i*.15,ease:E,scrollTrigger:tr});
p.addEventListener('mouseenter',function(){gsap.to(s,{scale:1.07,duration:.9,ease:'power3.out',overwrite:'auto'})});p.addEventListener('mouseleave',function(){gsap.to(s,{scale:1,duration:.9,ease:'power3.out',overwrite:'auto'})})});
/* contact */
gsap.from('.dots i',{scale:0,duration:.9,ease:'elastic.out(1,.5)',stagger:.12,scrollTrigger:{trigger:'.dots',start:'top 95%',once:true}});
gsap.from('.addr>div',{y:24,opacity:0,stagger:.1,duration:.9,ease:E,scrollTrigger:{trigger:'.addr',start:'top 92%',once:true}});
gsap.from('.form input',{y:30,opacity:0,duration:.9,ease:E,stagger:.1,scrollTrigger:{trigger:'#f',start:'top 88%',once:true}});
var wd=document.querySelector('.word');wd.setAttribute('aria-label','IVORY');
wd.innerHTML=wd.textContent.split('').map(function(c){return '<span class="wi" aria-hidden="true">'+c+'</span>'}).join('');
gsap.from('.word .wi',{yPercent:105,duration:1.4,ease:E,stagger:.09,scrollTrigger:{trigger:'.word',start:'top 95%',once:true}});
/* drawer + magnetic buttons */
var mt=document.getElementById('mt'),dr=document.getElementById('drawer');
mt.addEventListener('click',function(){if(dr.classList.contains('open'))gsap.from(dr.children,{y:-14,opacity:0,duration:.5,stagger:.06,ease:'power3.out'})});
if(matchMedia('(hover:hover) and (pointer:fine)').matches)$('.btn').forEach(function(b){b.addEventListener('mousemove',function(e){var r=b.getBoundingClientRect();gsap.to(b,{x:(e.clientX-r.left-r.width/2)*.3,y:(e.clientY-r.top-r.height/2)*.4,duration:.4,ease:'power3.out'})});b.addEventListener('mouseleave',function(){gsap.to(b,{x:0,y:0,duration:.9,ease:'elastic.out(1,.4)'})})});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){ScrollTrigger.refresh()});
}catch(e){}});
