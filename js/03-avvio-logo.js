/* Logo di avvio (stile Clash of Clans): compare subito, con barra di
   caricamento (senza percentuali) e musichetta. La barra si riempie
   con un'animazione CSS entro circa 2,7 secondi e il logo sparisce
   comunque entro 3 secondi: libreria 3D e gioco si scaricano in
   parallelo e la scena si costruisce a blocchi in background,
   lasciando respirare il telefono tra una sezione e l'altra. */
(function(){
  var splash=document.getElementById("splash");
  var status=document.getElementById("splashStatus");
  /* un segno lasciato all'avvio: se resta, la volta prima la memoria non e bastata */
  try{window.__vpLite=localStorage.getItem("viviPunchi-avvio")==="1"||localStorage.getItem("viviPunchi-leggero")==="1";if(window.__vpLite)localStorage.setItem("viviPunchi-leggero","1");}catch(e){}
  var t0=0,dismissed=false,bootDone=false,started=false,shown=0,timer=0;
  window.__bootStarted=true;
  /* respiro per il thread principale durante la costruzione:
     se l'ultimo blocco e durato piu di ~14ms si cede il passo,
     cosi barra, logo e tocchi restano fluidi */
  var lastYield=performance.now();
  /* barra vera: conta i pezzi di casa costruiti, poi le preparazioni grafiche */
  var pct=0,yields=0,fill=document.getElementById("splashFill");
  function prog(k){k=Math.min(1,k);if(k>pct)pct=k;}
  /* la barra sale con calma fino al punto vero, anche se durante il video il gioco e gia andato avanti */
  function barra(){shown=Math.min(pct,shown+Math.max(0.004,(pct-shown)*0.09));var k=shown;
    if(fill)fill.style.transform="translateZ(0) scaleX("+k.toFixed(3)+")";
    if(status&&!dismissed)status.textContent=(k<0.3?"Costruisco la casa":k<0.62?"Sistemo mobili e giardino":k<0.85?"Preparo colori e luci":"Sveglio Punchi")+"\u2026 "+Math.round(k*100)+"%";
    if(k>=1&&dismissed)clearInterval(timer);}
  window.__vpProg=function(k){prog(0.62+0.38*k);};
  window.__vpYield=function(){
    yields++;prog(0.62*Math.min(1,yields/169));
    var now=performance.now();
    if(now-lastYield<8)return Promise.resolve();
    lastYield=now;
    return new Promise(function(r){setTimeout(function(){lastYield=performance.now();r();},0);});
  };
  /* musichetta di avvio, circa 2,8 secondi: carillon allegro e un
     miagolio finale. I browser bloccano l'audio prima di un tocco:
     se succede, parte al primo tocco finche il logo e a schermo. */
  var jingleDone=false,jingleUnlock=null;
  function jingle(){
    if(jingleDone)return;
    var AC=window.AudioContext||window.webkitAudioContext;
    if(!AC){jingleDone=true;return;}
    var ctx;
    try{ctx=window.__vpAC||new AC();}catch(e){jingleDone=true;return;}
    var play=function(){
      if(jingleDone)return;jingleDone=true;
      var t=ctx.currentTime+0.03;
      var master=ctx.createGain();master.gain.value=0.5;master.connect(ctx.destination);
      function note(f,at,dur,vol,type){
        /* tempo naturale, non velocizzato: la musichetta e accorciata
         tagliando la frase in piu, adattata ai 3 secondi del logo */
        var o=ctx.createOscillator(),g=ctx.createGain();
        o.type=type||"triangle";o.frequency.value=f;
        g.gain.setValueAtTime(0,t+at);
        g.gain.linearRampToValueAtTime(vol,t+at+0.015);
        g.gain.exponentialRampToValueAtTime(0.0001,t+at+dur);
        o.connect(g);g.connect(master);o.start(t+at);o.stop(t+at+dur+0.05);
      }
      /* melodia: do mi sol do' / si sol la sol mi re do */
      var mel=[[523.25,0],[659.25,.2],[783.99,.4],[1046.5,.6],[987.77,.92],
               [783.99,1.12],[880,1.32],[783.99,1.52],[659.25,1.72],[587.33,1.92],
               [659.25,2.12],[523.25,2.32]]; /* chiusura entro il logo */
      mel.forEach(function(n){note(n[0],n[1],0.4,0.16);note(n[0]*2,n[1],0.18,0.035,"sine");});
      note(130.81,0,1.0,0.10,"sine");note(98,.92,0.8,0.09,"sine");
      note(130.81,1.72,0.9,0.10,"sine");note(130.81,2.32,0.55,0.10,"sine");
      /* miagolio finale */
      var o=ctx.createOscillator(),g=ctx.createGain();
      o.type="sine";
      o.frequency.setValueAtTime(760,t+2.52);
      o.frequency.exponentialRampToValueAtTime(1240,t+2.64);
      o.frequency.exponentialRampToValueAtTime(840,t+2.84);
      g.gain.setValueAtTime(0,t+2.52);
      g.gain.linearRampToValueAtTime(0.07,t+2.60);
      g.gain.exponentialRampToValueAtTime(0.0001,t+2.88);
      o.connect(g);g.connect(master);o.start(t+2.52);o.stop(t+2.92);
    };
    if(ctx.state==="running")play();
    else{
      jingleUnlock=function(){
        if(dismissed)return;
        ctx.resume().then(function(){if(!dismissed)play();}).catch(function(){});
        removeEventListener("pointerdown",jingleUnlock);
        removeEventListener("keydown",jingleUnlock);
        jingleUnlock=null;
      };
      addEventListener("pointerdown",jingleUnlock);
      addEventListener("keydown",jingleUnlock);
      ctx.resume().then(function(){if(ctx.state==="running")play();}).catch(function(){});
    }
  }
  function dismiss(){
    if(dismissed)return;dismissed=true;
    if(jingleUnlock){
      removeEventListener("pointerdown",jingleUnlock);
      removeEventListener("keydown",jingleUnlock);
      jingleUnlock=null;jingleDone=true;
    }
    if(status)status.textContent="Pronto!";
    /* solo adesso il gioco e pronto davvero: riceve la scelta fatta prima */
    window.__platformChoice=window.__vpPick;
    try{if(window.__choosePlatform)window.__choosePlatform(window.__vpPick);}catch(e){console.error(e);}
    if(splash){
      splash.classList.add("ready");
      setTimeout(function(){
        splash.classList.add("done");
        setTimeout(function(){if(splash.parentNode)splash.parentNode.removeChild(splash);},340);
      },110);
    }
  }
  function finish(){
    bootDone=true;prog(1);if(!t0)return;
    /* il logo resta finche tutto e pronto davvero */
    var wait=Math.max(150,2900-(performance.now()-t0));
    setTimeout(dismiss,wait);
  }
  function boot(){
    var p;
    try{
      if(!window.THREE||typeof window.__bootGame!=="function")
        throw new Error("file di gioco incompleto");
      try{localStorage.setItem('viviPunchi-avvio','1');}catch(e){}p=window.__bootP||(window.__bootP=window.__bootGame()); /* scena a blocchi, con pause di respiro */
    }catch(e){p=Promise.reject(e);}
    Promise.resolve(p).then(function(){return window.__vpWarm?Promise.race([window.__vpWarm(),new Promise(function(r){setTimeout(r,60000);})]):0;}).then(finish,function(e){
      var d=document.getElementById("err");
      if(d){d.style.display="block";
        d.textContent="Il gioco non è riuscito ad avviarsi ("+(e&&e.message||e)+"). Ricarica la pagina; se hai scaricato il file, aprilo con Safari o Chrome e non dall'anteprima.";}
      finish();
    });
  }
  /* parte appena libreria e codice sono arrivati (scaricati in
     parallelo con defer), senza aspettare altro */
  var bootTries=0;
  function tryBoot(){
    if(!window.THREE||typeof window.__bootGame!=="function"){
      if(++bootTries>300){boot();return;} /* ~15s: boot() mostra l'errore */
      setTimeout(tryBoot,50);return;
    }
    boot();
  }
  /* Ordine di avvio, uguale ovunque: si sceglie il dispositivo, si vede il
     logo eSSoftworks mentre il gioco si carica, poi il logo di viviPunchi
     con la barra e la musichetta, e infine l'intro. */
  function mostra(){
    if(t0)return;t0=performance.now();timer=setInterval(barra,40);jingle();if(bootDone)finish();
  }
  function startSplash(){
    if(started)return;started=true;
    if(splash)splash.style.display="";
    prog(0.02);tryBoot();
    if(window.__teamPlay)window.__teamPlay(mostra);else mostra();
  }
  window.__startSplash=startSplash;
  var ua=navigator.userAgent||"";
  var ios=/iPhone|iPad|iPod/.test(ua)||
    (navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
  var android=/Android/.test(ua);
  var coarse=!!(window.matchMedia&&matchMedia("(pointer:coarse)").matches);
  /* Ordine voluto: su smartphone e tablet prima si sceglie da quale
     app giocare (Claude o il browser, oppure "Gioca" se si
     e gia in una di queste app), poi parte l'unico caricamento con
     logo e musichetta. Su PC nessuna scelta: si apre subito nel
     browser principale. Una volta entrati nell'app scelta la
     schermata non riappare: i pulsanti portano con se il segno
     gioca nell'indirizzo e "Gioca" lo scrive in questa scheda. */
  var alreadyChose=/(^|[#&])gioca\b/.test(location.hash||"")||
    /(^|[?&])gioca(=|&|$)/.test(location.search||"");
  window.__vpNeedAppChoice=!!((ios||android||coarse)&&!alreadyChose);
  if(splash)splash.style.display="none";
  /* mentre si sceglie, la casa si prepara gia in sottofondo */
  (function pre(){
    if(started||window.__bootP)return;
    if(!window.THREE||typeof window.__bootGame!=="function"){setTimeout(pre,60);return;}
    setTimeout(function(){if(started||window.__bootP)return;
      try{localStorage.setItem('viviPunchi-avvio','1');}catch(e){}window.__bootP=window.__bootGame();window.__bootP.then(function(){if(window.__vpWarm)return window.__vpWarm();}).catch(function(){});},350);
  })();
})();
