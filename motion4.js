/* Every movement here has one job. If it has no job, it does not move.
   1 Doorway   the U is a door: it opens on the women the mission is about (12/13: the three women, filling the section)
   V4 (Danyel's edits, 12/21): the door goes from the light beige to the darker beige and opens on her on the stairs; Who We Are appears all at once
   3 Close     the mark drawn at the start is built again by your own scroll            */
(function(){
if(!window.gsap||!window.ScrollTrigger)return;
gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ignoreMobileResize:true});
var d=document,root=d.documentElement,$=function(s,c){return (c||d).querySelector(s)},$$=function(s,c){return [].slice.call((c||d).querySelectorAll(s))};
function split(el){
  if(el._w)return el._w;var list=[];
  (function walk(n){[].slice.call(n.childNodes).forEach(function(c){
    if(c.nodeType===3){var f=d.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(function(p){
      if(!p)return;if(/^\s+$/.test(p)){f.appendChild(d.createTextNode(' '));return}
      var w=d.createElement('span');w.className='w';var i=d.createElement('i');i.textContent=p;w.appendChild(i);f.appendChild(w);list.push(i)});
      n.replaceChild(f,c)}
    else if(c.nodeType===1&&c.tagName!=='SUP')walk(c)})})(el);
  return el._w=list;
}
var mm=gsap.matchMedia(),built=false;
mm.add({big:'(min-width:1101px) and (prefers-reduced-motion:no-preference)',small:'(max-width:1100px) and (prefers-reduced-motion:no-preference)'},function(ctx){
  if(built)return;built=true;                       /* rotating a tablet falls back to the still layout */
  var small=ctx.conditions.small;
  root.classList.add('mo');root.classList.toggle('small',!!small);

  /* 1. Doorway */
  var opening=$('.opening'),door=$('.door'),counter=$('.hero .u-counter'),k=null;
  function box(){                                    /* the U's opening, measured against the section it opens on (the picture is placed by v3.css) */
    var a=counter.getBoundingClientRect(),o=door.getBoundingClientRect();
    return k={t:Math.max(0,a.top-o.top),l:a.left-o.left,r:o.right-a.right,b:Math.max(0,o.bottom-a.bottom),w:a.width};
  }
  var q={crack:0,open:0};
  function paint(){
    var c=k||box(),e=q.open,n=1-e,half=c.w/2*(1-q.crack);
    var r=c.w*.2*n*q.crack+innerWidth*.14*Math.sin(Math.PI*e);
    door.style.clipPath=e>=.999?'none':'inset('+(c.t*n)+'px '+((c.r+half)*n)+'px '+(c.b*n)+'px '+((c.l+half)*n)+'px round 0px 0px '+r+'px '+r+'px)';
  }
  function vis(s){door.style.visibility=s.progress>.001?'visible':'hidden'}
  var tl=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:opening,pinSpacer:$('.opening-pin'),start:'bottom bottom',end:function(){return '+='+innerHeight*(small?1.3:1.45)},pin:true,scrub:.6,anticipatePin:1,invalidateOnRefresh:true,onToggle:vis,onUpdate:vis,onRefresh:function(s){k=null;box();paint();vis(s)}}});
  tl.to(q,{crack:1,duration:.14,ease:'power2.inOut',onUpdate:paint},0)
    .to(q,{open:1,duration:.38,ease:'power2.inOut',onUpdate:paint},.12)
    .to('.hero-copy',{autoAlpha:0,duration:.1},.17)
    .fromTo(door,{backgroundColor:'#FBFAF7'},{backgroundColor:'#EDE7E1',duration:.4},.12)
    .fromTo('.door .section-title, .door .section-line, .door .v4-who, .door .who-cap',{opacity:0},{opacity:1,duration:.08},.42);   /* her words: all at once (her doc) */
  /* 3. Close */
  gsap.fromTo('.ln-u path',{strokeDasharray:1,strokeDashoffset:1},{strokeDashoffset:0,ease:'none',scrollTrigger:{trigger:'.connect',start:'top 85%',end:'bottom bottom',scrub:.5}});

  return function(){root.classList.remove('mo','small');door.style.cssText='';setTimeout(function(){gsap.killTweensOf('*');gsap.set('.hero-copy,.door,.door .section-title,.door .section-line,.door .v4-who,.door .who-cap',{clearProps:'all'});door.style.cssText=''},120)};
});
addEventListener('load',function(){ScrollTrigger.refresh()});
if(d.fonts&&d.fonts.ready)d.fonts.ready.then(function(){ScrollTrigger.refresh()});
})();
