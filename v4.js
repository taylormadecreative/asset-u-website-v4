/* V4 (Danyel's edits, 12/21; her "Final Changes", 12/27): the menu bar and its drop-downs, the strategy priorities (one open, its picture
   beside it), the 2030 spheres, the flywheel, the three forms and their thank-you screens, Danyel's bio, Who We Serve, and the team photos. */
(function(){
var d=document,root=d.documentElement,$=function(s,c){return (c||d).querySelector(s)},$$=function(s,c){return [].slice.call((c||d).querySelectorAll(s))};
var still=matchMedia('(prefers-reduced-motion:reduce)').matches;
root.classList.add('js');
function track(e,p){if(window.AU&&AU.track)AU.track(e,p||{})}

/* the menu bar gets slimmer after 80 pixels of scroll and goes back at the top; only the bar moves */
var slim=null;
function bar(){var on=scrollY>80;if(on===slim)return;slim=on;root.classList.toggle('nav-slim',on)}
addEventListener('scroll',bar,{passive:true});bar();

/* nav drop-downs: hover on a desktop, tap the arrow anywhere */
$$('.dd').forEach(function(dd){
  var b=$('.dd-btn',dd);
  b.addEventListener('click',function(e){e.stopPropagation();var on=!dd.classList.contains('open');
    $$('.dd.open').forEach(function(x){if(x!==dd){x.classList.remove('open');$('.dd-btn',x).setAttribute('aria-expanded','false')}});
    dd.classList.toggle('open',on);b.setAttribute('aria-expanded',on?'true':'false')});
  dd.addEventListener('keydown',function(e){if(e.key==='Escape'){dd.classList.remove('open');b.setAttribute('aria-expanded','false');b.focus()}});
});
function shut(){$$('.dd.open').forEach(function(x){x.classList.remove('open');$('.dd-btn',x).setAttribute('aria-expanded','false')})}
d.addEventListener('click',function(e){if(!e.target.closest('.dd'))shut()});
/* a menu link closes the phone menu */
function closeMenu(){var m=$('#menu'),bu=$('.burger');if(m&&m.classList.contains('open')&&bu)bu.click();shut();if(d.activeElement&&d.activeElement.blur&&d.activeElement.closest('.dd-menu'))d.activeElement.blur()}
$$('.v4-links a').forEach(function(a){a.addEventListener('click',closeMenu)});

/* the gold line under the menu marks the section people are in: a whole menu stays marked through its sections */
var tops=$$('.v4-links [data-secs]');
if(tops.length&&$('main section[id]')&&!$('.mm-page')){
  var secs=[];tops.forEach(function(a){a.getAttribute('data-secs').split(' ').forEach(function(id){var el=d.getElementById(id);if(el)secs.push([el,a])})});
  var marked=null;
  function mark(){var y=innerHeight*.4,best=null;secs.forEach(function(p){var r=p[0].getBoundingClientRect();if(r.top<=y&&r.bottom>y)best=p[1]});
    if(best===marked)return;marked=best;tops.forEach(function(a){if(a===best)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')})}
  var mt=false;addEventListener('scroll',function(){if(!mt){mt=true;requestAnimationFrame(function(){mt=false;mark()})}},{passive:true});addEventListener('resize',mark);mark();
}
/* the footer's year updates by itself */
$$('.yr').forEach(function(y){y.textContent=new Date().getFullYear()});
/* what has a date: LIVE goes up on its day; a date comes off a list the day after it passes */
var today=(function(){var t=new Date();return t.getFullYear()+'-'+('0'+(t.getMonth()+1)).slice(-2)+'-'+('0'+t.getDate()).slice(-2)})();
$$('[data-from]').forEach(function(x){x.hidden=today<x.getAttribute('data-from')});
$$('[data-until]').forEach(function(x){x.hidden=today>x.getAttribute('data-until')});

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
    bimg.srcset=bu('m-',96)+' 960w, '+bu('d-',192)+' 1920w';bimg.src=bu('d-',192);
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

/* the flywheel: the stage's word in the middle; the teal line runs from Build round to the stage; the white dot is always on the current
   turn (top for Build, right for Own, bottom for Amplify, left for Protect). 12/21 (his note): it turns with the scroll. The wheel holds on
   screen while the page scrolls through the four stages; a click scrolls to that stage. Motion off: taps only. */
var fw=$('.fw4');
if(fw){
  var lis=$$('.fw4-li',fw),words=$$('.fw4-word',fw),nodes=$$('.fw4-node',fw),arc=$('.fw4-arc',fw),track_=$('.fw4-track',fw),cur=-1;
  function stage(i){if(i===cur)return;cur=i;lis.forEach(function(x,j){x.classList.toggle('on',j===i);$('button',x).setAttribute('aria-pressed',j===i?'true':'false')});
    words.forEach(function(x,j){x.classList.toggle('on',j===i)});
    nodes.forEach(function(x,j){x.classList.toggle('hollow',j===i)})}
  function line(l){if(arc){l=Math.max(.001,Math.min(1,l));arc.style.strokeDasharray=l+' '+(1-l)}}
  var scrolled=!still&&track_&&getComputedStyle(track_).height!=='auto'&&track_.offsetHeight>innerHeight*1.5;
  function hold(){return parseFloat(getComputedStyle($('.fw4-pin',fw)).top)||parseFloat(getComputedStyle($('.fw4-grid',fw)).top)||0}
  function run(){return Math.max(1,track_.offsetHeight-(innerHeight-hold()))}
  function prog(){var r=track_.getBoundingClientRect();return Math.max(0,Math.min(1,(hold()-r.top)/run()))}
  function onScroll(){var p=prog();stage(Math.min(3,Math.floor(p*4)));line(.036+p*(1-.036))}
  if(scrolled){
    var ticking=false;addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(function(){ticking=false;onScroll()})}},{passive:true});
    addEventListener('resize',onScroll);onScroll();
    lis.forEach(function(x,i){$('button',x).addEventListener('click',function(){var r=track_.getBoundingClientRect();
      scrollTo({top:scrollY+r.top-hold()+run()*(i+.5)/4,behavior:'smooth'})})});
  }else{
    lis.forEach(function(x,i){$('button',x).addEventListener('click',function(){stage(i);line(i/4+.036)})});
    stage(0);line(.036);
  }
}

/* the windows: Claim your seat (the community form), the partner form, the investor form and Danyel's bio. Each locks the page while it is
   open; the x or a click outside closes it and gives the place back to what opened it. */
function modal(dlg){
  var opener=null;
  dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close()});
  $$('.x',dlg).forEach(function(x){x.addEventListener('click',function(){dlg.close()})});
  dlg.addEventListener('close',function(){d.body.classList.remove('locked');if(opener&&opener.focus&&d.contains(opener))opener.focus({preventScroll:true})});
  return function(from){opener=from||d.activeElement;$$('dialog[open]').forEach(function(o){if(o!==dlg)o.close()});if(!dlg.open){dlg.showModal();d.body.classList.add('locked');dlg.scrollTop=0}};
}
if(window.HTMLDialogElement){
  $$('dialog.claim form[data-au-form], .cn-nl-form').forEach(function(f){if(window.AU&&AU.bindForm)AU.bindForm(f)});
  $$('textarea[data-grow]').forEach(function(t){t.addEventListener('input',function(){t.style.height='auto';t.style.height=t.scrollHeight+'px'})});
  var cl=$('#claim');
  if(cl){
    var openClaim=modal(cl);
    d.addEventListener('click',function(e){
      var b=e.target.closest('[data-claim]');if(!b)return;e.preventDefault();closeMenu();
      var dv=b.getAttribute('data-div'),who=b.getAttribute('data-iam'),sel=$('#cl-5',cl);
      if(dv!==null)$$('.cl-box input',cl).forEach(function(c,j){c.checked=j===+dv});        /* the division they clicked is checked; they can still change it */
      if(who!==null&&sel)sel.selectedIndex=+who+1;                                             /* the person they chose is under "I am" */
      openClaim(b.closest('.dd-menu')?$('.dd-btn',b.closest('.dd')):b);
      if(!$('.au-form.sent',cl)){var f=$('#cl-0',cl);if(f)f.focus({preventScroll:true})}
      track('claim_open',{from:(b.textContent||'').trim().slice(0,40),division:dv,person:who});
    });
    if(location.hash==='#claim')setTimeout(function(){var b=$('[data-claim]');if(b)b.click()},300);
  }
  var pt=$('#partner'),po=$('#openPartner');
  if(pt&&po){var openPartner=modal(pt);po.addEventListener('click',function(){openPartner(po);if(!$('.au-form.sent',pt)){var f=$('#pt-0',pt);if(f)f.focus({preventScroll:true})}})}
  /* the investor form is built and waits: the Investor Interest button keeps opening an email until the form is connected and tested (her section 19).
     AU.openInvestor() opens it for review; so does ?investor in the address. */
  var iv=$('#investor');
  if(iv){var openInv=modal(iv);window.AU=window.AU||{};AU.openInvestor=function(){openInv($('#openInvestor'))};if(/[?&]investor\b/.test(location.search))setTimeout(AU.openInvestor,400)}
  var bio=$('#bio');
  if(bio){var openBio=modal(bio);$$('[data-bio]').forEach(function(b){b.addEventListener('click',function(){openBio(b);$('.bio-body',bio).scrollTop=0;$('.x',bio).focus({preventScroll:true})})})}
}

/* Who We Serve: one list. It changes by itself every 6 seconds; once someone picks a name it stops for good. It never moves with motion off.
   A name in the menu opens the section with that person already chosen. */
var sv=$('.sv4');
if(sv){
  var its=$$('.sv-it',sv),cards=$$('.sv-card',sv),n=its.length,i0=0,timer=null,stopped=still,cta=$('.sv4-btn',sv);
  function show(i){i0=(i+n)%n;its.forEach(function(t,j){var on=j===i0;t.classList.toggle('on',on);$('button',t).setAttribute('aria-expanded',on?'true':'false')});
    cards.forEach(function(c,j){c.classList.toggle('on',j===i0)});if(cta)cta.setAttribute('data-iam',i0)}
  function stop(){stopped=true;clearInterval(timer);timer=null}
  function tick(){clearInterval(timer);timer=null;if(!stopped)timer=setInterval(function(){show(i0+1)},6000)}
  its.forEach(function(t,j){$('button',t).addEventListener('click',function(){stop();show(j)})});
  function pick(i,jump){stop();show(i);var y=sv.getBoundingClientRect().top+scrollY-(parseFloat(getComputedStyle(root).getPropertyValue('--nav2'))||72);
    scrollTo({top:y,behavior:jump||still?'auto':'smooth'})}
  $$('a[data-sv]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();closeMenu();pick(+a.getAttribute('data-sv'));history.replaceState(null,'','#who-we-serve-'+a.getAttribute('data-sv'))})});
  var hm=/^#who-we-serve-(\d)$/.exec(location.hash);
  if(hm)addEventListener('load',function(){setTimeout(function(){pick(+hm[1],true)},350)});
  if('IntersectionObserver' in window)new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)tick();else{clearInterval(timer);timer=null}})},{threshold:.3}).observe(sv);
  show(hm?+hm[1]:0);
}

/* Meet The ASSETS: the three photos slide. Swipe on a phone; on a computer the arrows or the teal dot. The dot moves along as the photos move.
   It never plays by itself. */
var row=$('.ast-row');
if(row){
  var dot=$('.ast-dot'),barEl=$('.ast-bar'),prev=$('.ast-prev'),next=$('.ast-next'),phs=$$('.ast-ph',row);
  function max(){return Math.max(0,row.scrollWidth-row.clientWidth)}
  function sync(){var m=max(),p=m?row.scrollLeft/m:0;dot.style.left='calc('+(p*100)+'% - '+(p*20)+'px)';dot.setAttribute('aria-valuenow',Math.round(p*100));
    prev.disabled=!m||p<.01;next.disabled=!m||p>.99;barEl.parentNode.style.visibility=m?'visible':'hidden'}
  function go(k){var c=row.scrollLeft+row.clientWidth/2,best=0,bd=1e9;phs.forEach(function(f,j){var m=f.offsetLeft+f.offsetWidth/2,dd=Math.abs(m-c);if(dd<bd){bd=dd;best=j}});
    var t=phs[Math.max(0,Math.min(phs.length-1,best+k))];row.scrollTo({left:t.offsetLeft+t.offsetWidth/2-row.clientWidth/2,behavior:still?'auto':'smooth'})}
  prev.addEventListener('click',function(){go(-1)});next.addEventListener('click',function(){go(1)});
  row.addEventListener('scroll',sync,{passive:true});$$('img',row).forEach(function(im){im.addEventListener('load',sync)});if(window.ResizeObserver)new ResizeObserver(sync).observe(row);addEventListener('resize',sync);addEventListener('load',sync);sync();
  function at(x){var r=barEl.getBoundingClientRect();row.scrollLeft=max()*Math.max(0,Math.min(1,(x-r.left-10)/(r.width-20)))}
  var dragging=false;
  barEl.addEventListener('pointerdown',function(e){dragging=true;barEl.setPointerCapture(e.pointerId);row.classList.add('drag');at(e.clientX);e.preventDefault()});
  barEl.addEventListener('pointermove',function(e){if(dragging)at(e.clientX)});
  ['pointerup','pointercancel'].forEach(function(ev){barEl.addEventListener(ev,function(){dragging=false;row.classList.remove('drag')})});
  dot.addEventListener('keydown',function(e){var k=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(k){e.preventDefault();row.scrollLeft+=k*max()/10}});
  /* a mouse can also drag the photos themselves */
  var px=null,sl=0;
  row.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;px=e.clientX;sl=row.scrollLeft;row.classList.add('drag');row.setPointerCapture(e.pointerId)});
  row.addEventListener('pointermove',function(e){if(px!==null)row.scrollLeft=sl-(e.clientX-px)});
  ['pointerup','pointercancel'].forEach(function(ev){row.addEventListener(ev,function(){px=null;row.classList.remove('drag')})});
}

/* the Micro Masterclasses page: the buttons filter the course cards */
var mf=$('.mm-filter');
if(mf){
  var fb=$$('button',mf),cs=$$('.mm-card'),none=$('.mm-none');
  fb.forEach(function(b){b.addEventListener('click',function(){var k=b.getAttribute('data-f'),nn=0;
    fb.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});
    cs.forEach(function(c){var on=!k||c.getAttribute('data-skill')===k;c.hidden=!on;if(on)nn++});if(none)none.hidden=nn>0;track('mml_filter',{skill:k||'all'})})});
}
})();
