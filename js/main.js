(function(){
  'use strict';
  document.documentElement.classList.add('js');
  const header=document.querySelector('.site-header');
  const progress=document.querySelector('.scroll-progress span');
  const toggle=document.querySelector('.menu-toggle');
  const nav=document.querySelector('.site-nav');
  const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.getElementById('year').textContent=new Date().getFullYear();

  function updateScroll(){
    const max=document.documentElement.scrollHeight-window.innerHeight;
    progress.style.width=(max>0?Math.min(100,window.scrollY/max*100):0)+'%';
    header.classList.toggle('is-scrolled',window.scrollY>48);
  }
  window.addEventListener('scroll',updateScroll,{passive:true});
  window.addEventListener('resize',updateScroll,{passive:true});
  updateScroll();

  function closeMenu(){
    toggle.setAttribute('aria-expanded','false');
    toggle.setAttribute('aria-label','Open menu');
    nav.classList.remove('is-open');
    document.body.classList.remove('menu-open');
  }
  toggle.addEventListener('click',()=>{
    const open=toggle.getAttribute('aria-expanded')!=='true';
    toggle.setAttribute('aria-expanded',String(open));
    toggle.setAttribute('aria-label',open?'Close menu':'Open menu');
    nav.classList.toggle('is-open',open);
    document.body.classList.toggle('menu-open',open);
  });
  nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
  window.addEventListener('keydown',event=>{if(event.key==='Escape')closeMenu()});

  const items=[...document.querySelectorAll('.reveal')];
  if(reduceMotion||!('IntersectionObserver'in window)){items.forEach(item=>item.classList.add('is-visible'))}
  else{
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}
    }),{threshold:.12,rootMargin:'0px 0px -35px 0px'});
    items.forEach(item=>observer.observe(item));
  }

  const gallery=[...document.querySelectorAll('.gallery-item')].map(button=>({
    src:button.querySelector('img').getAttribute('src'),
    alt:button.querySelector('img').alt,
    caption:button.querySelector('.gallery-caption b').textContent
  }));
  const dialog=document.querySelector('.lightbox');
  const photo=dialog.querySelector('figure img');
  const caption=dialog.querySelector('figcaption');
  const count=dialog.querySelector('.lightbox-count');
  let current=0,lastTrigger=null;
  function showImage(index){
    current=(index+gallery.length)%gallery.length;
    const item=gallery[current];photo.src=item.src;photo.alt=item.alt;caption.textContent=item.caption;
    count.textContent=String(current+1).padStart(2,'0')+' / '+String(gallery.length).padStart(2,'0');
  }
  document.querySelectorAll('.gallery-item').forEach(button=>button.addEventListener('click',()=>{
    lastTrigger=button;
    showImage(Number(button.dataset.gallery));
    if(typeof dialog.showModal==='function')dialog.showModal();
    else dialog.setAttribute('open','');
    dialog.querySelector('.lightbox-close').focus();
  }));
  const closeLightbox=()=>{
    if(typeof dialog.close==='function')dialog.close();
    else{dialog.removeAttribute('open');if(lastTrigger)lastTrigger.focus()}
  };
  dialog.addEventListener('close',()=>{if(lastTrigger)lastTrigger.focus()});
  if(typeof dialog.showModal!=='function')window.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&dialog.hasAttribute('open'))closeLightbox();
  });
  dialog.querySelector('.lightbox-close').addEventListener('click',closeLightbox);
  dialog.querySelector('.lightbox-prev').addEventListener('click',()=>showImage(current-1));
  dialog.querySelector('.lightbox-next').addEventListener('click',()=>showImage(current+1));
  dialog.addEventListener('click',event=>{if(event.target===dialog)closeLightbox()});
  dialog.addEventListener('keydown',event=>{
    if(event.key==='ArrowRight'){event.preventDefault();showImage(current+1)}
    if(event.key==='ArrowLeft'){event.preventDefault();showImage(current-1)}
  });
})();


