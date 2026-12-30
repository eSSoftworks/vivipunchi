/* Il gioco e sempre e solo in orizzontale: su smartphone e tablet in
   verticale l'intero contenitore (caricamento, scelta app, icone,
   interfaccia) ruota di 90 gradi fin dal primo istante, volente o
   nolente. Su PC nessuna rotazione. */
(function(){
  var ua=navigator.userAgent||"";
  var touch=/iPhone|iPad|iPod|Android/.test(ua)||
    (navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1)||
    !!(window.matchMedia&&matchMedia("(pointer:coarse)").matches);
  window.__vpTouchDevice=touch;
  /* La schermata e una sola, orizzontale. Le sue misure sono quelle del
     telefono in orizzontale: in verticale la stessa identica schermata viene
     solo ruotata (con lo stesso lato in alto) e ridotta per starci intera, senza
     cambiare impaginazione, comandi o inquadratura. */
  var F=window.__vpFitState={turn:0,k:1,last:90,land:null},probe=null,KEY="viviPunchi-schermo",was=null,turnT=0;
  function scr(){return Math.min(screen.width,screen.height)+"x"+Math.max(screen.width,screen.height);}
  try{var o=JSON.parse(localStorage.getItem(KEY)||"null");if(o&&o.s===scr()){F.land=o.l;F.last=o.a||90;}}catch(e){}
  function sync(){
    var b=document.body;
    if(b.classList.contains("mode-pc")||!(touch||b.classList.contains("mode-mobile"))){F.up=false;F.turn=0;F.k=1;b.classList.remove("forced-land");return;}
    if(!probe){probe=document.createElement("div");probe.style.cssText="position:fixed;left:0;top:0;width:var(--safe-w);height:var(--safe-h);visibility:hidden;pointer-events:none;z-index:-1";b.appendChild(probe);}
    var w=probe.offsetWidth||innerWidth,h=probe.offsetHeight||innerHeight,up=innerHeight>innerWidth;
    var ae=document.activeElement,typing=!!ae&&/INPUT|TEXTAREA/.test(ae.tagName);
    /* tastiera aperta in verticale: la pagina si accorcia ma il telefono non e stato girato */
    if(typing&&F.up&&!up&&innerWidth===F.iw){up=true;h=F.ih||h;}
    F.up=up;F.iw=innerWidth;if(!typing)F.ih=h;
    if(was!==null&&was!==up){ /* durante il giro la schermata sparisce un attimo e ricompare gia a posto */
      b.classList.add("vpTurning");clearTimeout(turnT);turnT=setTimeout(function(){b.classList.remove("vpTurning");},260);}
    was=up;
    if(!up){
      var a=screen.orientation&&screen.orientation.angle!=null?screen.orientation.angle:window.orientation;
      if(a===270||a===-90)F.last=-90;else if(a===90)F.last=90;
      /* la tastiera aperta non conta come schermo piu basso */
      if(!typing&&h>=200&&w/h<3.6){F.land=[w,h];try{localStorage.setItem(KEY,JSON.stringify({s:scr(),l:F.land,a:F.last}));}catch(e){}}
      F.turn=0;F.k=1;
    }else{
      var L=F.land||[h,w];F.turn=F.last;F.k=Math.min(h/L[0],w/L[1]);
      b.style.setProperty("--lw",L[0]+"px");b.style.setProperty("--lh",L[1]+"px");
      b.style.setProperty("--lk",F.k.toFixed(4));b.style.setProperty("--turn",F.turn+"deg");
    }
    b.classList.toggle("forced-land",up);
  }
  window.__vpFit=sync;
  sync();
  addEventListener("resize",sync);
  addEventListener("orientationchange",function(){setTimeout(sync,120);});
  /* barra degli indirizzi di Edge/Chrome che appare e sparisce,
     schermo intero che entra/esce: il gioco segue subito la
     nuova altezza della pagina, senza restare tagliato */
  if(window.visualViewport)visualViewport.addEventListener("resize",sync);
  document.addEventListener("fullscreenchange",function(){
    sync();setTimeout(sync,120);setTimeout(sync,400);});
})();
