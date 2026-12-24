/* V4 (Danyel's edits, 12/21): her navigation drop-downs, the strategy priorities (one open, its picture beside it), the 2030 dots,
   the flywheel (the stage's word in the middle, the wheel turning), the Claim Your Seat form, and Who We Serve (turns on its own, can be turned back). */
(function(){
var d=document,$=function(s,c){return (c||d).querySelector(s)},$$=function(s,c){return [].slice.call((c||d).querySelectorAll(s))};
var still=matchMedia('(prefers-reduced-motion:reduce)').matches;
d.documentElement.classList.add('js');

/* nav drop-downs: hover on a desktop, tap the arrow anywhere */
$$('.dd').forEach(function(dd){
  var b=$('.dd-btn',dd);
  b.addEventListener('click',function(e){e.stopPropagation();var on=!dd.classList.contains('open');
    $$('.dd.open').forEach(function(x){if(x!==dd){x.classList.remove('open');$('.dd-btn',x).setAttribute('aria-expanded','false')}});
    dd.classList.toggle('open',on);b.setAttribute('aria-expanded',on?'true':'false')});
  dd.addEventListener('keydown',function(e){if(e.key==='Escape'){dd.classList.remove('open');b.setAttribute('aria-expanded','false');b.focus()}});
});
d.addEventListener('click',function(e){if(!e.target.closest('.dd'))$$('.dd.open').forEach(function(x){x.classList.remove('open');$('.dd-btn',x).setAttribute('aria-expanded','false')})});
/* a menu link closes the phone menu */
$$('.v4-links a').forEach(function(a){a.addEventListener('click',function(){var m=$('#menu'),bu=$('.burger');if(m&&m.classList.contains('open')&&bu)bu.click()})});

/* the strategy priorities: one open at a time; its picture shows */
var prs=$$('.pr'),pics=$$('.pr-pic');
prs.forEach(function(p,i){$('button',p).addEventListener('click',function(){
  var was=p.classList.contains('on');
  prs.forEach(function(x,j){var on=j===i&&!was;x.classList.toggle('on',on);$('button',x).setAttribute('aria-expanded',on?'true':'false')});
  if(!was)pics.forEach(function(x,j){x.classList.toggle('on',j===i)});
})});

/* things that show once they are on screen */
var ins=$$('[data-in]');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.25});
  ins.forEach(function(x){io.observe(x)})}else ins.forEach(function(x){x.classList.add('in')});

/* 12/21 (his ask): the 2030 objective's glass balls (the light render from V3) move with ONE scroll: the frames load as the card
   comes near, and once it is on screen the whole film plays through by itself (6.4 s) and rests on its last frame. Wide screens
   draw 192 frames at 30 a second, phones 96 at 15. Motion off or data saver: no frames load, the picture shows the last frame. */
var bf=$('.obj-film');
if(bf){
  var bimg=$('img',bf),bcv=$('canvas',bf),bV=bf.getAttribute('data-v'),bsmall=matchMedia('(max-width:900px)').matches,
      bN=bsmall?96:192,bpre=bsmall?'m-':'d-',bfps=bsmall?15:30,
      bu=function(p,i){return 'img/balls/'+p+('00'+i).slice(-3)+'.webp?v='+bV};
  if(matchMedia('(prefers-reduced-motion: reduce)').matches||(navigator.connection&&navigator.connection.saveData)||!('IntersectionObserver' in window)){
    bimg.srcset=bu('m-',96)+' 960w, '+bu('d-',192)+' 1920w';
  }else{
    var bfr=[],bok=0,bseen=false,bplayed=false,bctx=bcv.getContext('2d');
    bcv.width=bsmall?960:1920;bcv.height=bsmall?540:1080;
    var bdraw=function(i){if(bfr[i]&&bfr[i].complete&&bfr[i].naturalWidth)bctx.drawImage(bfr[i],0,0,bcv.width,bcv.height)};
    var bplay=function(){if(bplayed||!bseen||bok<bN)return;bplayed=true;var t0=null;
      requestAnimationFrame(function step(t){if(t0===null)t0=t;var i=Math.min(bN-1,Math.floor((t-t0)/1000*bfps));bdraw(i);if(i<bN-1)requestAnimationFrame(step)})};
    var bload=function(){for(var i=1;i<=bN;i++){var im=new Image();im.decoding='async';
      im.onload=im.onerror=function(){bok++;if(bok===1||this===bfr[0]){bdraw(0);bf.classList.add('live')}bplay()};
      im.src=bu(bpre,i);bfr.push(im)}};
    var bnear=new IntersectionObserver(function(es){if(es[0].isIntersecting){bnear.disconnect();bload()}},{rootMargin:'150% 0px'});
    var bon=new IntersectionObserver(function(es){if(es[0].isIntersecting&&es[0].intersectionRatio>=.6){bseen=true;bon.disconnect();bplay()}},{threshold:[0,.6,1]});
    bnear.observe(bf);bon.observe(bsmall?bf:bf.closest('section'));
  }
}

/* the flywheel, as in the Target presentation: the stage's word in the middle and huge behind; the teal line runs from Build round to
   the stage; every point teal but the one before the stage. 12/21 (his note): it turns with the scroll. The wheel holds on screen while
   the page scrolls through the four stages and the teal line follows the scroll; a click scrolls to that stage. Motion off: taps only. */
var fw=$('.fw4');
if(fw){
  var lis=$$('.fw4-li',fw),words=$$('.fw4-word',fw),nodes=$$('.fw4-node',fw),ghosts=$$('.fw4-ghost',fw),arc=$('.fw4-arc',fw),track=$('.fw4-track',fw),cur=-1;
  function stage(i){if(i===cur)return;cur=i;lis.forEach(function(x,j){x.classList.toggle('on',j===i);$('button',x).setAttribute('aria-pressed',j===i?'true':'false')});
    words.forEach(function(x,j){x.classList.toggle('on',j===i)});ghosts.forEach(function(x,j){x.classList.toggle('on',j===i)});
    nodes.forEach(function(x,j){x.classList.toggle('hollow',i>0&&j===i-1)})}
  function line(l){if(arc){l=Math.max(.001,Math.min(1,l));arc.style.strokeDasharray=l+' '+(1-l)}}
  var scrolled=!still&&track&&getComputedStyle(track).height!=='auto'&&track.offsetHeight>innerHeight*1.5;
  function prog(){var r=track.getBoundingClientRect(),run=track.offsetHeight-(innerHeight-(parseFloat(getComputedStyle($('.fw4-pin',fw)).top)||parseFloat(getComputedStyle($('.fw4-grid',fw)).top)||0));return Math.max(0,Math.min(1,-r.top/Math.max(1,run)))}
  function onScroll(){var p=prog();stage(Math.min(3,Math.floor(p*4)));line(.036+p*(1-.036))}
  if(scrolled){
    var ticking=false;addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(function(){ticking=false;onScroll()})}},{passive:true});
    addEventListener('resize',onScroll);onScroll();
    lis.forEach(function(x,i){$('button',x).addEventListener('click',function(){var r=track.getBoundingClientRect(),run=track.offsetHeight-(innerHeight-(parseFloat(getComputedStyle($('.fw4-pin',fw)).top)||parseFloat(getComputedStyle($('.fw4-grid',fw)).top)||0));
      scrollTo({top:scrollY+r.top+run*(i+.5)/4,behavior:'smooth'})})});
  }else{
    lis.forEach(function(x,i){$('button',x).addEventListener('click',function(){stage(i);line(i/4+.036)})});
    stage(0);line(.036);
  }
}

/* Claim Your Seat: every button opens the same form */
var cl=$('dialog.claim');
if(cl&&window.HTMLDialogElement){
  var last=null;
  function open(e){if(e)e.preventDefault();last=d.activeElement;cl.showModal();var f=$('input,select',cl);if(f)f.focus();if(window.AU&&AU.track)AU.track('claim_open',{from:last&&last.textContent.trim().slice(0,40)})}
  $$('[data-claim]').forEach(function(b){b.addEventListener('click',open)});
  $('.x',cl).addEventListener('click',function(){cl.close()});
  cl.addEventListener('click',function(e){if(e.target===cl)cl.close()});
  cl.addEventListener('close',function(){if(last&&last.focus)last.focus()});
  if(window.AU&&AU.bindForm)AU.bindForm($('form',cl));
  if(location.hash==='#claim')setTimeout(open,300);
}

/* Who We Serve: the pictures turn on their own and can be turned back; a tab picks one */
var sv=$('.sv4');
if(sv){
  var tabs=$$('[role=tab]',sv),panels=$$('[role=tabpanel]',sv),cards=$$('.sv-card',sv),n=cards.length,i0=0,timer=null,paused=still,pb=$('.sv4-pause',sv);
  function show(i,focus){i0=(i+n)%n;tabs.forEach(function(t,j){var on=j===i0;t.setAttribute('aria-selected',on?'true':'false');t.tabIndex=on?0:-1;if(on&&focus)t.focus()});
    panels.forEach(function(p,j){p.hidden=j!==i0});cards.forEach(function(c,j){c.classList.toggle('on',j===i0)})}
  function tick(){clearInterval(timer);timer=null;if(!paused)timer=setInterval(function(){show(i0+1)},5000)}
  function setPause(p){paused=p;pb.setAttribute('aria-label',p?'Play':'Pause');pb.textContent=p?'►':'❚❚';tick()}
  tabs.forEach(function(t,j){t.addEventListener('click',function(){show(j);tick()});
    t.addEventListener('keydown',function(e){var k=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(k){e.preventDefault();show(i0+k,true);tick()}})});
  $('.sv4-prev',sv).addEventListener('click',function(){show(i0-1);tick()});
  $('.sv4-next',sv).addEventListener('click',function(){show(i0+1);tick()});
  pb.addEventListener('click',function(){setPause(!paused)});
  /* swipe on a phone */
  var x0=null,st=$('.sv4-cards',sv);
  st.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
  st.addEventListener('touchend',function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>40){show(i0+(dx<0?1:-1));tick()}});
  sv.addEventListener('focusin',function(){clearInterval(timer);timer=null});
  sv.addEventListener('focusout',function(e){if(!sv.contains(e.relatedTarget))tick()});
  if('IntersectionObserver' in window)new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)tick();else{clearInterval(timer);timer=null}})},{threshold:.3}).observe(sv);
  if(still)setPause(true);
  show(0);
}
})();
