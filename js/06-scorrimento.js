/* ===== barre di scorrimento trascinabili per menu, tabelle ed elenchi =====
   Ogni elenco che scorre ha la sua barra sempre visibile nello spazio
   riservato al bordo destro (o sotto, per la barra oggetti orizzontale):
   la maniglia si trascina col dito o col mouse per far scorrere tutto,
   un tocco sulla pista salta in quel punto, e con la tastiera si usano
   frecce/PagSu/PagGiu. Funziona uguale su PC e nel frame orizzontale di
   smartphone e tablet (li il trascinamento verticale e in realta un
   movimento orizzontale del dito sullo schermo ruotato). La barra non
   copre mai testo, pulsanti o X: sta tutta nel suo spazio riservato e
   sparisce da sola quando l'elenco ci sta tutto senza scorrere. */
(function(){
  "use strict";
  function turn(){return document.body.classList.contains("forced-land")?window.__vpFitState.turn:0;}
  function attach(el,opts){
    if(!el)return null;
    if(el.__vpBarSync)return el.__vpBarSync;
    opts=opts||{};
    var axis=opts.axis==="x"?"x":"y";
    var host=opts.host||el.parentElement;
    if(!host)return null;
    if(getComputedStyle(host).position==="static")host.style.position="relative";
    el.classList.add("vpHasBar");
    var track=document.createElement("div");
    track.className="vpBar"+(axis==="x"?" vpBarX":"")+(opts.light?" light":"");
    track.setAttribute("role","scrollbar");
    track.setAttribute("aria-orientation",axis==="x"?"horizontal":"vertical");
    track.setAttribute("aria-label",opts.label||"Barra di scorrimento: trascina per scorrere");
    track.setAttribute("aria-valuemin","0");
    track.setAttribute("aria-valuemax","100");
    track.setAttribute("aria-valuenow","0");
    track.tabIndex=0;
    var thumb=document.createElement("div");
    thumb.className="vpBarThumb";
    track.appendChild(thumb);
    host.appendChild(track);
    function maxScroll(){
      return axis==="x"?el.scrollWidth-el.clientWidth
                       :el.scrollHeight-el.clientHeight;
    }
    function cur(){return axis==="x"?el.scrollLeft:el.scrollTop;}
    function setCur(v){if(axis==="x")el.scrollLeft=v;else el.scrollTop=v;}
    function sync(){
      var max=maxScroll();
      if(max<=4||(!el.offsetWidth&&!el.offsetHeight)){
        track.style.display="none";return;
      }
      if(axis==="y"){
        var top=el.offsetTop+(opts.topInset||0);
        var h=el.offsetHeight-(opts.topInset||0)-(opts.bottomInset||0);
        if(h<48){track.style.display="none";return;}
        track.style.top=top+"px";track.style.height=h+"px";
        track.style.left="auto";track.style.width="";
        track.style.right=(host.clientWidth-(el.offsetLeft+el.offsetWidth)+
          (opts.rightInset!=null?opts.rightInset:7))+"px";
      }else{
        var left=el.offsetLeft+(opts.leftInset||0);
        var w=el.offsetWidth-(opts.leftInset||0)-(opts.rightInset||0);
        if(w<48){track.style.display="none";return;}
        track.style.left=left+"px";track.style.width=w+"px";
        track.style.right="auto";track.style.height="";
        track.style.top=(el.offsetTop+el.offsetHeight+
          (opts.topGap!=null?opts.topGap:5))+"px";
      }
      track.style.display="block";
      var trackLen=axis==="x"?track.clientWidth:track.clientHeight;
      if(!trackLen)return;
      var view=axis==="x"?el.clientWidth:el.clientHeight;
      var total=Math.max(1,axis==="x"?el.scrollWidth:el.scrollHeight);
      var thumbLen=Math.max(40,Math.min(trackLen,trackLen*view/total));
      var pos=max>0?(trackLen-thumbLen)*cur()/max:0;
      if(axis==="x"){
        thumb.style.width=thumbLen+"px";thumb.style.left=pos+"px";
        thumb.style.top="1px";thumb.style.bottom="1px";thumb.style.height="auto";
      }else{
        thumb.style.height=thumbLen+"px";thumb.style.top=pos+"px";
        thumb.style.left="1px";thumb.style.right="1px";thumb.style.width="auto";
      }
      track.setAttribute("aria-valuenow",
        String(max>0?Math.round(cur()/max*100):0));
    }
    track.addEventListener("pointerdown",function(ev){
      ev.preventDefault();ev.stopPropagation();
      var max=maxScroll();if(max<=0)return;
      var trackLen=axis==="x"?track.clientWidth:track.clientHeight;
      var thumbLen=axis==="x"?thumb.offsetWidth:thumb.offsetHeight;
      var startX=ev.clientX,startY=ev.clientY,startScroll=cur();
      if(ev.target===track){ /* tocco sulla pista: salta li */
        var r=track.getBoundingClientRect(),frac;
        if(axis==="y")frac=turn()===90?(r.right-ev.clientX)/r.width:turn()?(ev.clientX-r.left)/r.width
                                   :(ev.clientY-r.top)/r.height;
        else frac=turn()===90?(ev.clientY-r.top)/r.height:turn()?(r.bottom-ev.clientY)/r.height
                          :(ev.clientX-r.left)/r.width;
        frac=Math.max(0,Math.min(1,frac));
        setCur((frac*trackLen-thumbLen/2)/Math.max(1,trackLen-thumbLen)*max);
        startScroll=cur();sync();
      }
      try{track.setPointerCapture(ev.pointerId);}catch(e){}
      function move(e2){
        var d;
        if(axis==="y")d=(turn()===90?-(e2.clientX-startX):turn()?(e2.clientX-startX):(e2.clientY-startY))/(turn()?window.__vpFitState.k:1);
        else d=(turn()===90?(e2.clientY-startY):turn()?-(e2.clientY-startY):(e2.clientX-startX))/(turn()?window.__vpFitState.k:1);
        setCur(startScroll+d/Math.max(1,trackLen-thumbLen)*max);
      }
      function up(){
        track.removeEventListener("pointermove",move);
        track.removeEventListener("pointerup",up);
        track.removeEventListener("pointercancel",up);
      }
      track.addEventListener("pointermove",move);
      track.addEventListener("pointerup",up);
      track.addEventListener("pointercancel",up);
    });
    track.addEventListener("click",function(ev){
      ev.preventDefault();ev.stopPropagation();
    });
    track.addEventListener("keydown",function(ev){
      var page=(axis==="x"?el.clientWidth:el.clientHeight)*0.85,step=48,v=null;
      if(ev.key==="ArrowDown"||ev.key==="ArrowRight")v=cur()+step;
      else if(ev.key==="ArrowUp"||ev.key==="ArrowLeft")v=cur()-step;
      else if(ev.key==="PageDown")v=cur()+page;
      else if(ev.key==="PageUp")v=cur()-page;
      else if(ev.key==="Home")v=0;
      else if(ev.key==="End")v=maxScroll();
      if(v!=null){ev.preventDefault();ev.stopPropagation();setCur(v);}
    });
    el.addEventListener("scroll",sync,{passive:true});
    addEventListener("resize",sync);
    if(window.ResizeObserver){
      var ro=new ResizeObserver(sync);ro.observe(el);ro.observe(host);
    }
    if(window.MutationObserver){
      var queued=false;
      new MutationObserver(function(){
        if(queued)return;queued=true;
        requestAnimationFrame(function(){queued=false;sync();});
      }).observe(el,{childList:true,subtree:true,characterData:true});
    }
    el.__vpBar=track;el.__vpBarSync=sync;
    sync();requestAnimationFrame(sync);setTimeout(sync,90);
    return sync;
  }
  window.__vpAttachScrollbar=attach;
  function wrapCard(id,light,label){
    var card=document.getElementById(id);if(!card)return;
    var sc=document.createElement("div");sc.className="cardScroll";
    while(card.firstChild)sc.appendChild(card.firstChild);
    card.appendChild(sc);
    attach(sc,{host:card,light:light,label:label});
  }
  attach(document.getElementById("menuScroll"),
    {label:"Barra di scorrimento del menu impostazioni"});
  document.querySelectorAll(".panelScroll").forEach(function(el){
    attach(el,{light:true,label:"Barra di scorrimento delle opzioni"});
  });
  attach(document.getElementById("tutText"),
    {light:true,label:"Barra di scorrimento del tutorial"});
  attach(document.getElementById("ownerDialogueText"),
    {light:true,topInset:58,label:"Barra di scorrimento del dialogo"});
  wrapCard("startCard",false,"Barra di scorrimento della scheda di avvio");
})();
