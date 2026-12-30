/* Avvio immediato: i tasti di selezione rispondono subito, prima ancora
   che la libreria 3D e la scena siano pronte. Se il gioco principale
   non parte (file scaricato aperto dall'anteprima del telefono, WebGL
   non disponibile), compare un messaggio chiaro invece di tasti morti. */
(function(){
  /* Installazione come web app: se il browser offre l'installazione
     diretta (Chrome/Edge su desktop e Android) teniamo da parte
     l'evento, cosi il pulsante "Installa viviPunchi" nel menu
     impostazioni puo farla partire con un tocco. Dove non viene
     offerta (Safari iOS e simili) il menu mostra le istruzioni. */
  window.__deferredInstall=null;
  window.addEventListener("beforeinstallprompt",function(e){
    e.preventDefault();
    window.__deferredInstall=e;
  });
  window.addEventListener("appinstalled",function(){
    window.__deferredInstall=null;
    window.__appInstalled=true;
  });
  /* Service worker per l'uso offline, dove hosting e browser lo
     consentono (solo https: dal file scaricato non si registra). */
  if(/^https?:$/.test(location.protocol)&&"serviceWorker" in navigator){
    try{
      navigator.serviceWorker.register("data:application/javascript;base64,Lyogdml2aVB1bmNoaSAtIHNlcnZpY2Ugd29ya2VyOiB0aWVuZSBpbiBjYWNoZSBpbCBnaW9jbyBwZXIgbCd1c28gb2ZmbGluZQogICBkb3ZlIGlsIGJyb3dzZXIgZSBsJ2hvc3RpbmcgbG8gY29uc2VudG9uby4gTGEgdmVyc2lvbmUgbmVsbGEgY2FjaGUKICAgc2VndWUgbGEgdmVyc2lvbmUgZGVsIGdpb2NvOiBhIG9nbmkgYWdnaW9ybmFtZW50byBjYW1iaWEgbm9tZS4gKi8KdmFyIENBQ0hFID0gInZpdmlwdW5jaGktdjUzIjsKdmFyIENPUkUgPSBbIi4uL2luZGV4Lmh0bWwiLCAidGhyZWUubWluLmpzP3Y9NTMiLCAiZ2FtZS5qcz92PTUzIiwgInB1bmNoaS1rYXdhaWkuanBnIiwgIm1hbmlmZXN0LndlYm1hbmlmZXN0IiwgImljb24tMTkyLnBuZyIsICJpY29uLTUxMi5wbmciLCAiaWNvbi1tYXNrYWJsZS01MTIucG5nIiwgImljb24tMTgwLnBuZyJdOwoKc2VsZi5hZGRFdmVudExpc3RlbmVyKCJpbnN0YWxsIiwgZnVuY3Rpb24gKGUpIHsKICBlLndhaXRVbnRpbCgKICAgIGNhY2hlcy5vcGVuKENBQ0hFKS50aGVuKGZ1bmN0aW9uIChjKSB7IHJldHVybiBjLmFkZEFsbChDT1JFKTsgfSkuY2F0Y2goZnVuY3Rpb24gKCkge30pCiAgICAgIC50aGVuKGZ1bmN0aW9uICgpIHsgcmV0dXJuIHNlbGYuc2tpcFdhaXRpbmcoKTsgfSkKICApOwp9KTsKCnNlbGYuYWRkRXZlbnRMaXN0ZW5lcigiYWN0aXZhdGUiLCBmdW5jdGlvbiAoZSkgewogIGUud2FpdFVudGlsKAogICAgY2FjaGVzLmtleXMoKS50aGVuKGZ1bmN0aW9uIChrZXlzKSB7CiAgICAgIHJldHVybiBQcm9taXNlLmFsbChrZXlzLm1hcChmdW5jdGlvbiAoaykgewogICAgICAgIHJldHVybiBrID09PSBDQUNIRSA/IG51bGwgOiBjYWNoZXMuZGVsZXRlKGspOwogICAgICB9KSk7CiAgICB9KS50aGVuKGZ1bmN0aW9uICgpIHsgcmV0dXJuIHNlbGYuY2xpZW50cy5jbGFpbSgpOyB9KQogICk7Cn0pOwoKc2VsZi5hZGRFdmVudExpc3RlbmVyKCJmZXRjaCIsIGZ1bmN0aW9uIChlKSB7CiAgaWYgKGUucmVxdWVzdC5tZXRob2QgIT09ICJHRVQiKSByZXR1cm47CiAgdmFyIHVybCA9IG5ldyBVUkwoZS5yZXF1ZXN0LnVybCk7CiAgaWYgKHVybC5vcmlnaW4gIT09IHNlbGYubG9jYXRpb24ub3JpZ2luKSByZXR1cm47CiAgLyogcmV0ZSBwcmltYSBwZXIgbGEgcGFnaW5hIChjb3NpIGdsaSBhZ2dpb3JuYW1lbnRpIGFycml2YW5vIHN1Yml0byksCiAgICAgY2FjaGUgY29tZSByaXBpZWdvIG9mZmxpbmU7IGNhY2hlIHByaW1hIHBlciBpY29uZSBlIG1hbmlmZXN0LiAqLwogIGlmIChlLnJlcXVlc3QubW9kZSA9PT0gIm5hdmlnYXRlIiB8fCB1cmwucGF0aG5hbWUuZW5kc1dpdGgoImluZGV4Lmh0bWwiKSB8fCB1cmwucGF0aG5hbWUuZW5kc1dpdGgoIi8iKSkgewogICAgZS5yZXNwb25kV2l0aCgKICAgICAgZmV0Y2goZS5yZXF1ZXN0KS50aGVuKGZ1bmN0aW9uIChyZXMpIHsKICAgICAgICB2YXIgY29weSA9IHJlcy5jbG9uZSgpOwogICAgICAgIGNhY2hlcy5vcGVuKENBQ0hFKS50aGVuKGZ1bmN0aW9uIChjKSB7IGMucHV0KCIuLi9pbmRleC5odG1sIiwgY29weSk7IH0pLmNhdGNoKGZ1bmN0aW9uICgpIHt9KTsKICAgICAgICByZXR1cm4gcmVzOwogICAgICB9KS5jYXRjaChmdW5jdGlvbiAoKSB7CiAgICAgICAgcmV0dXJuIGNhY2hlcy5tYXRjaCgiLi4vaW5kZXguaHRtbCIpOwogICAgICB9KQogICAgKTsKICAgIHJldHVybjsKICB9CiAgLyogcmV0ZSBwcmltYSBhbmNoZSBwZXIgY29kaWNlIGUgbGlicmVyaWEgM0Q6IGxhIGNhY2hlIGUgc29sbyB1bgogICAgIHJpcGllZ28gb2ZmbGluZSwgY29zaSB1biBhZ2dpb3JuYW1lbnRvIG5vbiByZXN0YSBtYWkgYmxvY2NhdG8KICAgICBzdSB1bmEgdmVyc2lvbmUgdmVjY2hpYSBkZWwgZ2lvY28uICovCiAgZS5yZXNwb25kV2l0aCgKICAgIGZldGNoKGUucmVxdWVzdCkudGhlbihmdW5jdGlvbiAocmVzKSB7CiAgICAgIHZhciBjb3B5ID0gcmVzLmNsb25lKCk7CiAgICAgIGNhY2hlcy5vcGVuKENBQ0hFKS50aGVuKGZ1bmN0aW9uIChjKSB7IGMucHV0KGUucmVxdWVzdCwgY29weSk7IH0pLmNhdGNoKGZ1bmN0aW9uICgpIHt9KTsKICAgICAgcmV0dXJuIHJlczsKICAgIH0pLmNhdGNoKGZ1bmN0aW9uICgpIHsKICAgICAgcmV0dXJuIGNhY2hlcy5tYXRjaChlLnJlcXVlc3QpOwogICAgfSkKICApOwp9KTsK").catch(function(){});
    }catch(e){}
  }
  /* Schermata aiuto file locale: resta visibile solo dove il gioco non
     puo rispondere (anteprima File/QuickLook su iPhone/iPad, o file
     locale non aperto in un browser vero). Online, su PC e nel file
     aperto in Edge/Chrome/Firefox sparisce subito, senza tocchi extra. */
  var help=document.getElementById("browserHelp");
  if(help){
    var hideHelp=function(){help.style.display="none";};
    var ua=navigator.userAgent||"";
    var ios=/iPhone|iPad|iPod/.test(ua)||
      (navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
    var knownBrowser=/EdgiOS|CriOS|FxiOS|OPiOS/.test(ua);
    var online=/^https?:$/.test(location.protocol);
    /* La decisione sta nello script del logo (__vpNeedAppChoice):
       scelta app prima su smartphone/tablet, mai su PC e mai di
       nuovo una volta entrati nell'app scelta (segno gioca). */
    if(!window.__vpNeedAppChoice)hideHelp();
    else{
      /* finche non si sceglie l'app, sotto resta solo questa schermata:
         niente caricamento e niente scelta piattaforma in anticipo */
      var ps0=document.getElementById("platformSelect");
      if(ps0)ps0.classList.add("gone");
    }
    /* Gioca: parte qui, in questa stessa app/finestra. Nessun link,
       nessun reindirizzamento in chat, nessuna nuova scelta app:
       si chiude solo questa schermata e sotto c'e gia il gioco
       (schermata iniziale "Come vuoi giocare?"). Funziona allo
       stesso modo dentro Claude e nel browser vero, anche se la
       schermata di scelta viene mostrata per qualsiasi motivo. */
    var playHere=document.getElementById("playHereBtn");
    if(playHere){
      var playNow=function(e){
        if(e)e.preventDefault();
        window.__playHere=true;
        try{history.replaceState(null,"","#gioca");}catch(err){}
        hideHelp();
        var ps=document.getElementById("platformSelect");
        if(ps&&!window.__vpPick)ps.classList.remove("gone");
      };
      playHere.addEventListener("click",playNow);
      playHere.addEventListener("touchend",playNow,{passive:false});
    }
    /* Apri nel browser: si sceglie quale. Ogni browser ha il suo indirizzo speciale; se non e installato non succede nulla e resta il link da copiare */
    var bO=document.getElementById("bwOpen"),bP=document.getElementById("bwPick"),bB=document.getElementById("bwBar"),pk=document.getElementById("browserPick"),nt=document.getElementById("browserHelpNote"),h2=help.querySelector("h2"),n0=nt.textContent,t0=h2.textContent;
    var host=location.hostname,mio=online&&!/claude|anthropic/.test(host),L=window.__vpLink||(mio?location.origin+location.pathname:"https://essoftworks.github.io/vivipunchi/"),LG=L+"#gioca",nudo=L.replace(/^https?:\/\//,"")+"#gioca",andr=/Android/.test(ua);
    var BW=[["Predefinito","★","linear-gradient(160deg,#ff8fb8,#d9638f)",LG,"-"],["Safari","S","linear-gradient(160deg,#56b4f0,#1f6fd0)","x-safari-https://"+nudo,""],["Chrome","C","linear-gradient(160deg,#57a773,#2f7d50)","googlechromes://"+nudo,"com.android.chrome"],["Edge","E","linear-gradient(160deg,#37c2b8,#1668b4)","microsoft-edge-https://"+nudo,"com.microsoft.emmx"],
      ["Firefox","F","linear-gradient(160deg,#f0913f,#c94f6d)","firefox://open-url?url="+encodeURIComponent(LG),"org.mozilla.firefox"],["Brave","B","linear-gradient(160deg,#ff8a4c,#d9481f)","brave://open-url?url="+encodeURIComponent(LG),"com.brave.browser"],["Opera","O","linear-gradient(160deg,#ff6b7d,#c91f37)","touch-https://"+nudo,"com.opera.browser"]];
    function nota(x){nt.textContent=x;}
    function vista(si){bP.hidden=bB.hidden=!si;playHere.style.display=si?"none":"";pk.style.display=si?"none":"";h2.textContent=si?"Con quale browser?":t0;nota(si?"Se non si apre, quel browser non è installato: scegline un altro o copia il link.":n0);var k=document.getElementById("bwLink");if(k)k.remove();}
    BW.forEach(function(b){if(andr&&!b[4]||b[4]==="-"&&/claude\.ai/.test(L))return;/* un link di claude.ai riaprirebbe l'app Claude */var a=document.createElement("a");a.className="browserPickBtn";a.dataset.b=b[0];a.rel="noopener";a.target=b[4]==="-"||!mio?"_blank":"_self";
      a.href=andr&&b[4]!=="-"?"intent://"+nudo.replace("#gioca","?gioca")+"#Intent;scheme=https;package="+b[4]+";S.browser_fallback_url="+encodeURIComponent(LG)+";end":b[3];
      a.innerHTML='<span class="bDot" aria-hidden="true"></span><span class="bTxt"></span>';a.firstChild.style.background=b[2];a.firstChild.textContent=b[1];a.lastChild.textContent=b[0];
      a.addEventListener("click",function(){setTimeout(function(){if(!document.hidden)nota((b[4]==="-"?"Il browser":b[0])+" non si è aperto? Tocca «Copia il link» e incollalo nel browser che preferisci.");},1800);});bP.insertBefore(a,bP.lastElementChild);});
    bO.addEventListener("click",function(){vista(true);});document.getElementById("bwBack").addEventListener("click",function(){vista(false);});
    document.getElementById("bwCopy").addEventListener("click",function(){
      function mano(){var k=document.getElementById("bwLink");if(!k){k=document.createElement("input");k.id="bwLink";k.readOnly=true;k.setAttribute("aria-label","Link del gioco");k.value=LG;bB.parentNode.insertBefore(k,bB);}k.focus();k.setSelectionRange(0,999);var ok=false;try{ok=document.execCommand("copy");}catch(e){}nota(ok?"Link copiato: aprilo nel browser che preferisci.":"Tieni premuto sul link per copiarlo.");}
      try{navigator.clipboard.writeText(LG).then(function(){nota("Link copiato: aprilo nel browser che preferisci.");},mano);}catch(e){mano();}});
    /* fuori da Claude la versione dentro Claude non serve: e privata */
    if(mio){var cl=help.querySelector(".bhClaude");cl.style.display="none";pk.style.gridTemplateColumns="1fr";}
    /* dentro l'app Claude il link in Claude porta gia qui: resta solo il browser */
    if(online&&!knownBrowser&&!/Version\/[\d.]+.*Safari/.test(ua)){var bc=help.querySelector(".bhClaude");if(bc)bc.style.display="none";document.getElementById("browserPick").style.gridTemplateColumns="1fr";}
  }
  var coarse=window.matchMedia&&matchMedia("(pointer:coarse)").matches;
  var rec=document.getElementById(coarse?"btnModeMobile":"btnModePC");
  if(rec)rec.classList.add("recommended");
  function pick(mode,btn){
    if(window.__vpPick)return;window.__vpPick=mode;
    if(btn)btn.classList.add("recommended");
    /* audio e schermo intero si possono chiedere solo durante il tocco */
    try{var A=window.AudioContext||window.webkitAudioContext;if(A&&!window.__vpAC)window.__vpAC=new A();if(window.__vpAC)window.__vpAC.resume().catch(function(){});}catch(e){}
    if(mode==="mobile"&&Math.min(innerWidth,innerHeight)<=1024)try{var q=document.documentElement.requestFullscreen();if(q&&q.then)q.then(function(){return screen.orientation.lock("landscape");}).catch(function(){});}catch(e){}
    document.getElementById("platformSelect").classList.add("gone");
    window.__startSplash();
  }
  /* partita salvata su questo dispositivo: la proposta di continuarla e subito visibile */
  try{var R=JSON.parse(localStorage.getItem("viviPunchi-auto")||"null");
    if(R&&String(R.game||"").toLowerCase()==="vivipunchi"){var l=document.createElement("label");l.id="vpResumeRow";l.innerHTML='<input type="checkbox" id="vpResumeChk" checked><span></span>';
      l.querySelector("span").textContent="Continua la partita di "+(String(R.catName||"").slice(0,24)||"Punchi")+(R.savedAt?" (salvata il "+new Date(R.savedAt).toLocaleString("it-IT",{day:"numeric",month:"long",hour:"2-digit",minute:"2-digit"})+")":"");
      document.getElementById("platformCard").appendChild(l);}}catch(e){}
  [["btnModePC","pc"],["btnModeMobile","mobile"]].forEach(function(pair){
    var b=document.getElementById(pair[0]);
    if(!b)return;
    b.addEventListener("click",function(){pick(pair[1],b);});
    b.addEventListener("touchend",function(e){e.preventDefault();pick(pair[1],b);},{passive:false});
  });
  window.addEventListener("load",function(){
    var waited=0;
    (function check(){
      var d=document.getElementById("err");
      if(window.__punchiReady){
        /* avviato, anche se tardi: mai lasciare il banner sopra il gioco */
        if(d)d.style.display="none";
        return;
      }
      /* dietro il logo di avvio il caricamento puo durare qualche
         secondo in piu: si aspetta prima di dare l'errore */
      if(window.__bootStarted&&waited<30000){waited+=4000;setTimeout(check,4000);return;}
      if(!d)return;
      d.style.display="block";
      setTimeout(check,4000); /* se poi parte, il banner sparisce */
      d.textContent="Il gioco non si \u00e8 avviato in questa finestra. Se hai scaricato il file e lo hai aperto dall'anteprima (app File o simili), i tasti non possono funzionare: da File tieni premuto il file, tocca Condividi e scegli Edge o Chrome, oppure gioca con la versione online dal link pubblico: in Claude si apre subito.";
    })();
  });
})();
