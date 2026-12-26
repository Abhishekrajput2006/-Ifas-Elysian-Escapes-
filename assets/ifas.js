(function(){
var md=document.querySelector('.md'),btn=document.querySelector('.mh button');
function set(o){md.classList.toggle('open',o);btn.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':''}
if(md){btn.onclick=function(){set(true)};md.querySelector('.md-bg').onclick=md.querySelector('.md-x').onclick=function(){set(false)};
md.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){set(false)})});
document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false)})}
var f=document.querySelector('.cf form');
if(f)window.addEventListener('submit',function(e){if(e.target!==f)return;e.preventDefault();e.stopImmediatePropagation();
var m=['Contact enquiry'];f.querySelectorAll('input,textarea').forEach(function(i){if(i.value)m.push(i.placeholder+': '+i.value)});
location.href='https://wa.me/917006230699?text='+encodeURIComponent(m.join('\n'))},true);
function open1(e){var c=e.target.closest&&e.target.closest('.wpte-trips-accordion .wpte-card--ac');if(!c)return;
c.parentElement.querySelectorAll('.wpte-card--ac').forEach(function(x){var on=x===c,b=x.querySelector('.wpte-card__trigger'),w=x.querySelector('.wpte-card__content-wrap');if(b)b.setAttribute('aria-expanded',on);if(w)w.setAttribute('aria-hidden',!on)})}
document.addEventListener('mouseover',open1);document.addEventListener('click',open1);
if(!('IntersectionObserver'in window))return;
var q='[data-elementor-type="wp-page"] .elementor-widget:not(.elementor-widget-spacer),[data-elementor-type="footer"] .elementor-widget,.lt-card,.lt-sec>h2,.ns h2,.ns .sub,.step,.mos a,.sg>div,.faq details,.faq img,.cta a,.ct>div,.cf form,.cf iframe,[data-a]';
var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');o.unobserve(e.target);
setTimeout(function(){e.target.classList.remove('rv','r','in')},1000)}})},{rootMargin:'0px 100px 0px 100px'});
var n=0;document.querySelectorAll(q).forEach(function(el){
if(el.closest('.swiper,.swiper-container')||el.parentElement.closest('.rv')||el.querySelector('.lt-card,form .flatpickr-input'))return;
el.classList.add('rv');if(n++%2)el.classList.add('r');o.observe(el)});
})();
/* popular trips: one card at a time, right to left (own slider, the theme's one does not start) */
window.addEventListener('load',function(){var box=document.querySelector('[data-id="48570401"]');if(!box)return;var w=box.querySelector('.swiper-wrapper');if(!w||w.children.length<2)return;var busy=false,hold=false;
function x(){return new DOMMatrix(getComputedStyle(w).transform).m41}
function step(){return w.children[1].offsetLeft-w.children[0].offsetLeft}
function move(dir){if(busy)return;busy=true;var base=x(),d=step();
if(dir<0){w.style.transition='none';w.prepend(w.lastElementChild);w.style.transform='translate3d('+(base-d)+'px,0,0)';w.offsetWidth}
w.style.transition='transform .7s ease';w.style.transform='translate3d('+(dir>0?base-d:base)+'px,0,0)';
setTimeout(function(){w.style.transition='none';if(dir>0){w.append(w.firstElementChild);w.style.transform='translate3d('+base+'px,0,0)'}busy=false},750)}
[['prev',-1],['next',1]].forEach(function(a){var b=box.querySelector('.wpte-swiper-btn-'+a[0]);if(b)b.addEventListener('click',function(){move(a[1])})});
box.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')hold=true});box.addEventListener('pointerleave',function(){hold=false});
setInterval(function(){if(!hold&&!document.hidden)move(1)},2500)});
(function(){var b=document.querySelector('[data-id="48570401"]');if(!b)return;function fit(){var s=b.querySelector('.swiper'),w=b.querySelector('.swiper-wrapper');if(!s||!w)return;
if(innerWidth<768){b.style.setProperty('--sw',s.clientWidth+'px');w.style.transition='none';w.style.transform='translate3d('+(-(s.clientWidth+12)*2)+'px,0,0)'}}
addEventListener('load',fit);addEventListener('resize',fit)})();
