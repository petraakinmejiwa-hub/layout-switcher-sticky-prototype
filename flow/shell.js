// Shared behaviour for the flow pages: phone scaling, toasts, and the Sports/Casino switcher.
(function(){
  const $=s=>document.querySelector(s);

  // Pages with their own scaling (sports.html) set window.FLOW_OWN_FIT.
  // Otherwise zoom the Figma frame width (--w) to the device: real screen width on phones, iPhone 16 (393x852) on desktop.
  function fitPhone(){
    const p=$('.phone'), d=$('#device'); if(!p||!d) return;
    const desk=matchMedia('(min-width:600px)').matches;
    const W=parseFloat(getComputedStyle(p).getPropertyValue('--w'))||375;
    // On phones use the screen width: a frame wider than the screen (402 / 390) would otherwise widen innerWidth itself
    const k=(desk?393:Math.min(window.innerWidth,screen.width||window.innerWidth))/W;
    p.style.zoom=k; document.documentElement.style.setProperty('--k',k);
    d.style.zoom=desk?Math.min(1,(window.innerHeight-56)/852):'';
  }
  if(!window.FLOW_OWN_FIT){ addEventListener('resize',fitPhone); fitPhone(); }

  function toast(msg){
    const t=$('#toast'); if(!t) return;
    t.textContent=msg; t.classList.add('show');
    clearTimeout(toast._t); toast._t=setTimeout(()=>t.classList.remove('show'),2000);
  }
  window.flowToast=toast;

  document.addEventListener('click',e=>{
    // Switcher: slide the highlight across, then open the other product
    const s=e.target.closest('.seg a');
    if(s){
      e.preventDefault();
      if(s.getAttribute('aria-current')==='page') return;
      s.closest('.seg').dataset.active=s.dataset.to;
      setTimeout(()=>{ location.href=s.getAttribute('href'); },230);
      return;
    }
    const t=e.target.closest('[data-toast]');
    if(t){ e.preventDefault(); toast(t.dataset.toast+" isn't part of this prototype"); }
    const top=e.target.closest('[data-top]');
    if(top){ e.preventDefault(); const sc=matchMedia('(min-width:600px)').matches?$('#scroller'):document.scrollingElement; sc.scrollTo({top:0,behavior:'smooth'}); }
  });
})();
