/* Web app: installazione diretta dove il dispositivo la offre, altrimenti i passi giusti per quel dispositivo */
(function(){
  var U=location.href.split("#")[0],$=function(i){return document.getElementById(i);},box=$("webAppBox"),body=$("waBody"),tabs=$("waTabs"),desk=null,deskS="";try{$("waIco").src=document.querySelector('link[rel="apple-touch-icon"]').href;}catch(e){}
  var ua=navigator.userAgent||"",ios=/iPhone|iPad|iPod/.test(ua)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,andr=/Android/.test(ua),solo=false;try{solo=matchMedia("(display-mode:standalone)").matches||navigator.standalone===true;}catch(e){}
  var top0=true;try{top0=window.top===window;}catch(e){top0=false;}
  if(solo){$("btnWebApp").hidden=true;$("btnWebApp").style.display="none";}
  /* se il gioco e su un sito tuo, l'app si crea da li; altrimenti dalla pagina del gioco su Claude */
  var link=/^https:$/.test(location.protocol)&&top0?location.href.split("#")[0]:U;
  function link1(t){return t+'<span class="waUrl">'+link.replace(/&/g,"&amp;").replace(/</g,"&lt;")+'</span><button type="button" class="waCopy">Copia l\u2019indirizzo</button>';}
  var here=top0&&/^https:$/.test(location.protocol);
  var P={
    ios:["iPhone e iPad",function(){return [here&&/Safari/.test(ua)?"Sei già nel browser: continua da qui":link1("Apri <b>Safari</b> e incolla questo indirizzo nella barra in alto:"),"Tocca <b>Condividi</b> (il quadrato con la freccia; se non lo vedi, prima tocca <b>\u2026</b>)","Scegli <b>Aggiungi alla schermata Home</b>","Lascia acceso <b>Apri come web app</b> e tocca <b>Aggiungi</b>"];},"L\u2019icona compare tra le tue app e il gioco si apre senza le barre del browser. Sull\u2019iPhone la web app tiene i salvataggi per conto suo: lì potresti partire con una partita nuova."],
    android:["Android",function(){return [here?"Sei già nel browser: continua da qui":link1("Apri <b>Chrome</b> e incolla questo indirizzo:"),"Tocca il menu <b>\u22ee</b> in alto a destra","Scegli <b>Aggiungi a schermata Home</b>, poi <b>Installa</b>"];},"L\u2019icona compare nella schermata Home."],
    pc:["PC e Mac",function(){return [here?"Sei già nel browser: continua da qui":link1("Apri <b>Chrome</b> o <b>Edge</b> e incolla questo indirizzo:"),"<b>Chrome:</b> menu <b>\u22ee</b>, poi <b>Trasmetti, salva e condividi</b> e <b>Installa pagina come app</b>","<b>Edge:</b> menu <b>\u2026</b>, poi <b>App</b> e <b>Installa questo sito come app</b>","<b>Safari su Mac:</b> menu <b>File</b>, poi <b>Aggiungi al Dock</b>"];},"Si apre in una finestra tutta sua, dal desktop o dal menu Start."]
  };
  function show(k){
    [].forEach.call(tabs.children,function(b){var on=b.dataset.k===k;b.classList.toggle("on",on);b.setAttribute("aria-selected",on?"true":"false");});
    var q=P[k],h="";if(k==="pc"&&(deskS==="available"||deskS==="installed"))h='<button type="button" class="waGo" data-go="desk">'+(deskS==="installed"?"Apri l\u2019app viviPunchi":"Installa viviPunchi su questo computer")+'</button>';
    else if(window.__deferredInstall&&(k==="android"&&andr||k==="pc"&&!andr&&!ios))h='<button type="button" class="waGo" data-go="web">Installa viviPunchi adesso</button>';
    body.innerHTML=h+'<ol>'+q[1]().map(function(s){return "<li>"+s+"</li>";}).join("")+'</ol><p class="waN">'+q[2]+(here?"":" La prima volta può chiederti di accedere a Claude.")+'</p>';
    var g=body.querySelector(".waGo");if(g)g.addEventListener("click",function(){
      if(g.dataset.go==="desk"){(deskS==="installed"?desk.install.open():desk.install.request()).then(function(s){if(s==="installed"){deskS="installed";show(k);}else if(s==="failed"||s==="unavailable")g.textContent="Non riesco a installarla da qui: segui i passi qui sotto";}).catch(function(){g.textContent="Non riesco a installarla da qui: segui i passi qui sotto";});return;}
      var e=window.__deferredInstall;if(!e)return;e.prompt();e.userChoice.then(function(c){if(c&&c.outcome==="accepted"){g.textContent="Fatto: trovi l\u2019icona tra le tue app";window.__deferredInstall=null;}});});
    var c=body.querySelector(".waCopy");if(c)c.addEventListener("click",function(){function ok(){c.textContent="Copiato \u2713";}function no(){var u=body.querySelector(".waUrl"),r=document.createRange();r.selectNodeContents(u);var s=getSelection();s.removeAllRanges();s.addRange(r);c.textContent="Selezionato: tieni premuto e copia";}
      try{navigator.clipboard.writeText(link).then(ok,no);}catch(e){no();}});
  }
  ["ios","android","pc"].forEach(function(k){var b=document.createElement("button");b.type="button";b.dataset.k=k;b.setAttribute("role","tab");b.textContent=P[k][0];b.addEventListener("click",function(){show(k);});tabs.appendChild(b);});
  function open(){box.hidden=false;box.style.display="flex";show(ios?"ios":andr?"android":"pc");$("waX").focus();}
  function close(){box.hidden=true;box.style.display="none";$("btnWebApp").focus();}
  box.style.display="none";
  $("btnWebApp").addEventListener("click",open);$("waX").addEventListener("click",close);box.addEventListener("click",function(e){if(e.target===box)close();});document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!box.hidden)close();});
  window.__openWebApp=open;
  /* dentro l'app Claude per computer si installa con un tocco */
  try{if(window.claude&&claude.use)claude.use("desktop").then(function(d){if(!d||!d.install)return;desk=d;if(d.app&&d.app.dock)icon(d);return d.install.state().then(function(s){deskS=s;if(!box.hidden)show("pc");});}).catch(function(){});}catch(e){}
  function icon(d){try{var l=document.querySelector('link[rel="icon"]'),m=new Image();if(!l)return;m.onload=function(){try{var c=document.createElement("canvas");c.width=c.height=256;var g=c.getContext("2d");g.beginPath();g.moveTo(56,0);g.arcTo(256,0,256,256,56);g.arcTo(256,256,0,256,56);g.arcTo(0,256,0,0,56);g.arcTo(0,0,256,0,56);g.clip();g.drawImage(m,0,0,256,256);d.app.dock.setIcon(c.toDataURL("image/png")).catch(function(){});}catch(e){}};m.src=l.href;}catch(e){}}
})();

/* si apre anche senza rete, e chiede al telefono di non cancellare i salvataggi */
if("serviceWorker" in navigator&&location.protocol==="https:")addEventListener("load",function(){navigator.serviceWorker.register("sw.js").catch(function(){});});
if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(function(){});
