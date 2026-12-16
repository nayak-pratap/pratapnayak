(function(){
  var root=document.documentElement, header=document.getElementById('siteHeader');
  function $(s,c){ return (c||document).querySelector(s); }
  function $$(s,c){ return Array.prototype.slice.call((c||document).querySelectorAll(s)); }

  /* Theme follows the device until the reader chooses */
  var tb=$('#themeToggle');
  function cur(){ return root.getAttribute('data-theme') || (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark':'light'); }
  function lab(){ if(tb){ var n=cur()==='dark'?'light':'dark'; tb.setAttribute('aria-label','Switch to '+n+' theme'); tb.title='Switch to '+n+' theme'; } }
  if(tb){ tb.addEventListener('click',function(){ var n=cur()==='dark'?'light':'dark'; root.setAttribute('data-theme',n); try{ localStorage.setItem('pn-theme',n); }catch(e){} lab(); }); lab(); }

  /* Mobile menu */
  var mb=$('#menuToggle'), nav=$('.top-nav');
  function closeNav(){ nav.classList.remove('is-open'); mb.setAttribute('aria-expanded','false'); }
  if(mb&&nav){
    mb.addEventListener('click',function(){ var o=nav.classList.toggle('is-open'); mb.setAttribute('aria-expanded',o); });
    nav.addEventListener('click',function(e){ if(e.target.closest('a')) closeNav(); });
    document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&nav.classList.contains('is-open')){ closeNav(); mb.focus(); } });
  }

  /* Header line, reading progress, back to top */
  var bar=$('.progress'), top=$('.to-top'), tick=false;
  function onScroll(){
    var y=window.scrollY, h=document.documentElement.scrollHeight-window.innerHeight;
    if(header) header.classList.toggle('is-scrolled',y>4);
    if(bar) bar.style.width=(h>0?Math.min(100,y/h*100):0)+'%';
    if(top) top.classList.toggle('is-visible',y>700);
    tick=false;
  }
  window.addEventListener('scroll',function(){ if(!tick){ tick=true; requestAnimationFrame(onScroll); } },{passive:true}); onScroll();
  if(top) top.addEventListener('click',function(){ window.scrollTo({top:0,behavior:'smooth'}); });

  /* Career scale: pick a segment to read that role */
  var segs=$$('.seg');
  if(segs.length){
    var panels=segs.map(function(s){ return document.getElementById(s.getAttribute('aria-controls')); });
    var select=function(i,focus){
      segs.forEach(function(s,k){ var on=k===i; s.setAttribute('aria-selected',on); s.tabIndex=on?0:-1; panels[k].hidden=!on; });
      if(focus) segs[i].focus();
    };
    segs.forEach(function(s,i){
      s.addEventListener('click',function(){ select(i); });
      s.addEventListener('keydown',function(e){
        if(e.key==='ArrowRight'||e.key==='ArrowDown'){ e.preventDefault(); select((i+1)%segs.length,true); }
        if(e.key==='ArrowLeft'||e.key==='ArrowUp'){ e.preventDefault(); select((i-1+segs.length)%segs.length,true); }
      });
    });
    select(segs.length-1);
    var hint=$('.scale-hint'); if(hint) hint.hidden=false;
  }
})();
