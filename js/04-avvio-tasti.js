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
        /* scelta fatta: ora parte il caricamento con logo e
           musichetta, una sola schermata in tutto il flusso */
        if(window.__startSplash)window.__startSplash();
        var ps=document.getElementById("platformSelect");
        if(ps&&!window.__platformChoice)ps.classList.remove("gone");
      };
      playHere.addEventListener("click",playNow);
      playHere.addEventListener("touchend",playNow,{passive:false});
    }
    /* dentro l'app Claude il link in Claude porta gia qui: resta solo il browser */
    if(online&&!knownBrowser&&!/Version\/[\d.]+.*Safari/.test(ua)){var bc=help.querySelector(".bhClaude");if(bc)bc.style.display="none";document.getElementById("browserPick").style.gridTemplateColumns="1fr";}
  }
  var coarse=window.matchMedia&&matchMedia("(pointer:coarse)").matches;
  var rec=document.getElementById(coarse?"btnModeMobile":"btnModePC");
  if(rec)rec.classList.add("recommended");
  function pick(mode,btn){
    if(window.__platformChoice)return;
    window.__platformChoice=mode;
    if(btn)btn.classList.add("recommended");
    if(window.__choosePlatform){window.__choosePlatform(mode);return;}
    var sub=document.getElementById("platformSub");
    if(sub)sub.textContent="Un attimo, carico la casa di Punchi\u2026";
  }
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
