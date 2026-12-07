(function(){
  'use strict';
  const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer=window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if(finePointer&&!reduceMotion){
    document.querySelectorAll('[data-tilt]').forEach(frame=>{
      let bounds;
      frame.addEventListener('pointerenter',()=>{bounds=frame.getBoundingClientRect()});
      frame.addEventListener('pointermove',event=>{
        if(!bounds)bounds=frame.getBoundingClientRect();
        const x=(event.clientX-bounds.left)/bounds.width-.5;
        const y=(event.clientY-bounds.top)/bounds.height-.5;
        frame.style.transform='perspective(1100px) rotateY('+(-x*1.8)+'deg) rotateX('+(y*1.4)+'deg)';
      });
      frame.addEventListener('pointerleave',()=>{frame.style.transform='';bounds=null});
    });
  }

  const canvas=document.querySelector('.particle-field');
  if(!canvas||reduceMotion||!canvas.getContext)return;
  let context;
  try{context=canvas.getContext('2d',{alpha:true})}catch(error){return}
  if(!context)return;

  const hero=canvas.parentElement;
  const lowPower=(navigator.hardwareConcurrency||4)<=2||navigator.connection&&navigator.connection.saveData;
  const pointerActive=finePointer;
  const pointer={x:-1000,y:-1000};
  let width=0,height=0,dpr=1,particles=[],frame=0,lastFrame=0,paused=document.hidden;

  function resize(){
    const bounds=hero.getBoundingClientRect();
    dpr=Math.min(window.devicePixelRatio||1,1.5);
    width=Math.max(1,bounds.width);height=Math.max(1,bounds.height);
    canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
    context.setTransform(dpr,0,0,dpr,0,0);
    const count=lowPower?12:(width<640?18:Math.min(56,Math.round(width/24)));
    particles=Array.from({length:count},()=>({
      x:Math.random()*width,y:Math.random()*height,
      radius:.55+Math.random()*1.05,
      vx:(Math.random()-.5)*.18,vy:-.08-Math.random()*.2,
      phase:Math.random()*Math.PI*2,
      red:Math.random()>.78
    }));
    pointer.x=-1000;pointer.y=-1000;
  }

  function draw(now){
    if(paused)return;
    frame=requestAnimationFrame(draw);
    if(now-lastFrame<1000/30)return;
    lastFrame=now;
    context.clearRect(0,0,width,height);
    for(const particle of particles){
      particle.phase+=.012;
      particle.x+=particle.vx+Math.sin(particle.phase)*.12;
      particle.y+=particle.vy;
      if(pointerActive){
        const dx=particle.x-pointer.x,dy=particle.y-pointer.y,distance=Math.hypot(dx,dy);
        if(distance<90&&distance>0){particle.x+=dx/distance*.28;particle.y+=dy/distance*.28}
      }
      if(particle.y<-8){particle.y=height+8;particle.x=Math.random()*width}
      if(particle.x<-8)particle.x=width+8;
      if(particle.x>width+8)particle.x=-8;
      const alpha=.16+((Math.sin(particle.phase)+1)*.12);
      context.beginPath();context.arc(particle.x,particle.y,particle.radius,0,Math.PI*2);
      context.fillStyle=particle.red?'rgba(227,38,62,'+alpha+')':'rgba(240,242,244,'+alpha+')';
      context.fill();
    }
  }

  function start(){if(!paused&&!frame)frame=requestAnimationFrame(draw)}
  function stop(){paused=true;if(frame){cancelAnimationFrame(frame);frame=0}}
  function onVisibility(){
    paused=document.hidden;
    if(paused){if(frame){cancelAnimationFrame(frame);frame=0}}
    else start();
  }

  resize();paused=document.hidden;start();
  window.addEventListener('resize',resize,{passive:true});
  document.addEventListener('visibilitychange',onVisibility);
  window.addEventListener('pagehide',stop,{once:true});
  if(pointerActive)hero.addEventListener('pointermove',event=>{
    const bounds=canvas.getBoundingClientRect();pointer.x=event.clientX-bounds.left;pointer.y=event.clientY-bounds.top;
  },{passive:true});
})();
