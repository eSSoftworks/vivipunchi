/* ===== X di chiusura: funziona sempre, per ogni menu e dialogo =====
   Un solo gestore per tutte le X (data-close), attivo da subito anche
   mentre il gioco carica. La chiusura scatta al rilascio del dito
   (pointerup e touchend, oltre al click del mouse): su smartphone e
   tablet nel frame orizzontale il solo click puo perdersi, perche il
   tocco viene scambiato per l'inizio di uno scorrimento. Il tocco
   sulla X viene fermato qui: non raggiunge mai il gioco sotto (niente
   joystick, niente icona che riapre il menu appena chiuso). */
(function(){
  "use strict";
  var guard={t:0,x:-999,y:-999};
  function q(s){return document.querySelector(s);}
  function off(el){if(el)el.classList.remove("on");}
  /* ripiego se il codice di gioco non e ancora partito: nasconde
     comunque menu/dialogo; a gioco avviato decide __vpCloseByKind,
     che rimette anche in moto il gioco (pausa tolta, stato pulito) */
  function fallback(kind){
    if(kind==="menu")off(q("#menu"));
    else if(kind==="stats")document.body.classList.remove("tabOpen");
    else if(kind==="wheel"){off(q("#wheelWrap"));
      document.body.classList.remove("wheelOpen");}
    else if(kind==="ownerDialogue"){off(q("#ownerDialogue"));
      document.body.classList.remove("ownerDialogueOpen");}
    else if(kind==="panels"){
      document.querySelectorAll(".vpPanel.on,#vpHayBar.on,#vpScatoloneFloat.on")
        .forEach(off);
      document.body.classList.remove("vpHayOpen");}
    else if(kind==="modal")off(q(".vpModal"));
    else if(kind==="customize"){off(q("#customize"));off(q("#previewFrame"));}
    else if(kind==="ownerCustomize"){off(q("#ownerCustomize"));
      off(q("#previewFrame"));}
    else if(kind==="choice")off(q("#choice"));
    else if(kind==="swing")off(q("#swingChoice"));
    else if(kind==="hammock")off(q("#hammockChoice"));
    else if(kind==="courier")off(q("#courierChoice"));
    else if(kind==="photo")document.body.classList.remove("photo");
    else if(kind==="warm")off(q("#warmPopup"));
    else if(kind==="celebrate")off(q("#vpCelebrate"));
  }
  function kindOf(e){
    var t=e.target;
    if(!t||!t.closest)return null;
    var btn=t.closest("[data-close],[data-vp-close],#vpHayClose");
    if(btn)return btn.getAttribute("data-close")||"panels";
    return null;
  }
  function point(e){
    if(e.changedTouches&&e.changedTouches[0])
      return {x:e.changedTouches[0].clientX,y:e.changedTouches[0].clientY};
    return {x:e.clientX||0,y:e.clientY||0};
  }
  /* pressione sulla X: si ferma qui, non parte joystick ne trascinamenti */
  document.addEventListener("pointerdown",function(e){
    if(kindOf(e)){e.preventDefault();e.stopPropagation();}
  },{capture:true,passive:false});
  function onRelease(e){
    var kind=kindOf(e);
    if(!kind)return;
    e.preventDefault();e.stopPropagation();
    if(e.stopImmediatePropagation)e.stopImmediatePropagation();
    var p=point(e),now=Date.now();
    /* lo stesso tocco genera pointerup, touchend e click: chiudi una
       volta sola, ma ingoia anche gli eventi seguenti dello stesso
       tocco, cosi non riaprono niente sotto la X */
    if(now-guard.t<400&&Math.abs(p.x-guard.x)<28&&Math.abs(p.y-guard.y)<28)
      return;
    guard={t:now,x:p.x,y:p.y};
    var done=false;
    if(window.__vpCloseByKind){
      try{done=window.__vpCloseByKind(kind)!==false;}catch(err){done=false;}
    }
    if(!done)fallback(kind);
  }
  ["pointerup","touchend","click"].forEach(function(ev){
    document.addEventListener(ev,onRelease,{capture:true,passive:false});
  });
  /* PC: Esc chiude la finestra aperta piu in alto */
  document.addEventListener("keydown",function(e){
    if(e.code!=="Escape"&&e.key!=="Escape")return;
    var order=[[".vpModal.on","modal"],[".vpPanel.on,#vpHayBar.on","panels"],
      ["#menu.on","menu"],["#customize.on","customize"],
      ["#ownerCustomize.on","ownerCustomize"],["#wheelWrap.on","wheel"]];
    for(var i=0;i<order.length;i++){
      if(q(order[i][0])){
        var done=false;
        if(window.__vpCloseByKind){
          try{done=window.__vpCloseByKind(order[i][1])!==false;}
          catch(err){done=false;}
        }
        if(!done)fallback(order[i][1]);
        return;
      }
    }
    if(document.body.classList.contains("tabOpen")){
      var d2=false;
      if(window.__vpCloseByKind){
        try{d2=window.__vpCloseByKind("stats")!==false;}catch(err){d2=false;}
      }
      if(!d2)fallback("stats");
    }
  },true);
})();
