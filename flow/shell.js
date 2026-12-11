// Shared behaviour for the flow pages: phone scaling, toasts, and the Sports/Casino switcher.
(function(){
  const $=s=>document.querySelector(s);

  // Animated variant: open any flow page with ?anim (e.g. casino.html?anim). It carries across the flow pages; ?anim=0 turns it off.
  const q=new URLSearchParams(location.search);
  // Coming in from outside the flow without ?anim means the plain (static) link, so reset it.
  const fromFlow=document.referrer.startsWith(location.origin+location.pathname.replace(/[^/]*$/,''));
  if(q.has('anim')) sessionStorage.setItem('fabAnim',q.get('anim')==='0'?'':'1');
  else if(!fromFlow) sessionStorage.removeItem('fabAnim');
  if(sessionStorage.getItem('fabAnim')) document.documentElement.classList.add('fab-anim');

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

  // BetGPT: icon in the yellow header on every page; it opens the BetGPT screen (Figma export) over the page
  const GPT_ICON='<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="2.07"/><circle cx="14.55" cy="14.55" r="1.37"/><circle cx="5.46" cy="14.55" r="1.37"/><circle cx="14.55" cy="5.45" r="1.37"/><circle cx="5.45" cy="5.46" r="1.37"/><circle cx="10" cy=".9" r=".9"/><circle cx=".9" cy="10" r=".9"/><circle cx="19.1" cy="10" r=".9"/><circle cx="10" cy="19.1" r=".9"/><circle cx="19.1" cy="5.45" r=".73"/><circle cx="5.45" cy="19.1" r=".73"/><circle cx=".91" cy="5.45" r=".73"/><circle cx="14.55" cy=".9" r=".73"/><circle cx="5.45" cy=".91" r=".73"/><circle cx=".91" cy="14.55" r=".73"/><circle cx="19.09" cy="14.55" r=".73"/><circle cx="14.55" cy="19.1" r=".73"/><path d="M14.72 11.1c.9-.45 1.81-.78 2.8-1 .03-.03.05-.13.03-.16-.04-.05-1.84-.45-2.82-1.03l-.84-.52-.73-.55-.75-.72-.6-.72-.58-.91-.45-.91-.4-1.04-.27-1.04c-.04-.03-.1-.07-.14-.07-.03 0-.08.09-.09.13-.21.97-.54 1.88-1 2.76-1.34 2.5-3.57 3.94-6.3 4.55-.06.01-.14.07-.14.11 0 .04.07.12.12.14 1.15.24 2.21.66 3.22 1.26 1.24.74 2.23 1.78 2.95 3.03l.57 1.17.35.94.24.89c0 .05.05.12.08.13.04 0 .12-.02.14-.03l.26-.97.38-1.02.5-1.03c.89-1.55 1.91-2.54 3.49-3.4z"/></svg>';
  document.querySelectorAll('.ftn-bar .r').forEach(r=>r.insertAdjacentHTML('afterbegin','<a href="#" class="gpt" data-gpt aria-label="BetGPT">'+GPT_ICON+'</a>'));
  const host=$('#device')||document.body;
  host.insertAdjacentHTML('beforeend','<div class="gpt-sheet" id="gptSheet" role="dialog" aria-label="BetGPT"><div class="shot"><img src="img/betgpt.jpg" alt="BetGPT: today\'s suggestions and a question field"><a href="#" data-gpt-close aria-label="Close BetGPT" style="left:80%;top:6.4%;width:20%;height:6.2%"></a><a href="#" data-gpt-add aria-label="Add" style="left:61%;top:11%;width:35%;height:42%"></a><a href="#" data-toast="Asking BetGPT" aria-label="Ask BetGPT" style="left:3%;top:83%;width:94%;height:7%"></a></div></div>');

  document.addEventListener('click',e=>{
    // Sports <-> Casino round button: press-in animation, then open the other product
    const f=e.target.closest('.fab');
    if(f){ e.preventDefault(); f.classList.add('go'); setTimeout(()=>{ location.href=f.getAttribute('href'); },160); return; }
    if(e.target.closest('[data-gpt]')){ e.preventDefault(); $('#gptSheet').classList.add('open'); return; }
    if(e.target.closest('[data-gpt-close]')){ e.preventDefault(); $('#gptSheet').classList.remove('open'); return; }
    if(e.target.closest('[data-gpt-add]')){ e.preventDefault(); (typeof window.toast==='function'?window.toast:toast)('Added to your bet slip'); return; }
    const t=e.target.closest('[data-toast]');
    if(t){ e.preventDefault(); (typeof window.toast==='function'?window.toast:toast)(t.dataset.toast+" isn't part of this prototype"); }
    const top=e.target.closest('[data-top]');
    if(top){ e.preventDefault(); const sc=matchMedia('(min-width:600px)').matches?$('#scroller'):document.scrollingElement; sc.scrollTo({top:0,behavior:'smooth'}); }
  });
})();
