/* ===== logo animato di eSSoftworks =====
   Parte appena si sceglie il dispositivo e dura 5 secondi; intanto, sotto, il gioco si carica.
   Se il video non puo partire si vede il logo fermo, con la stessa durata di sempre. */
(function(){
  var t=document.getElementById("teamIntro"),img=document.getElementById("teamLogo"),s=img.src;window.__teamLogo=s;
  document.querySelectorAll("[data-team]").forEach(function(i){i.src=s;});
  var W=1280,H=720;
  /* copre tutto lo schermo, senza bordi. Sugli schermi molto larghi si stringe appena in altezza (non si nota) cosi simbolo e scritta restano interi */
  function fit(v){var w=t.clientWidth,h=t.clientHeight;if(!w||!h)return;var k=Math.max(w/W,h/H),a=H*k,b=W*k;if(h/a<0.84)a=Math.max(h,a*Math.max(0.84,(h/a)/0.84));v.style.width=Math.ceil(b)+2+"px";v.style.height=Math.ceil(a)+2+"px";}
  function giro(){t.classList.toggle("giro",document.body.classList.contains("forced-land"));}
  window.__teamPlay=function(done){
    var v=null,url=null,end=false,on=false,rs=function(){giro();if(v)fit(v);};t.hidden=false;
    /* fuori dalla cornice del gioco: da un bordo all'altro dello schermo anche col telefono in verticale, dove il gioco e girato */
    var R=document.documentElement,th=document.querySelector('meta[name="theme-color"]'),c0=th&&th.content;R.classList.add("logoOn");if(th)th.content="#04070d";document.body.appendChild(t);giro();
    function fine(){if(end)return;end=true;R.classList.remove("logoOn");if(th)th.content=c0;clearTimeout(cap);done();t.classList.add("via");setTimeout(function(){removeEventListener("resize",rs);if(v){v.pause();v.removeAttribute("src");v.load();}if(url)URL.revokeObjectURL(url);t.remove();window.__teamVid=null;},480);}
    function fermo(){if(end||on||v&&!v.error&&v.currentTime>0)return;on=true;if(v)v.style.display="none";t.classList.add("fermo");setTimeout(fine,3000);}
    var cap=setTimeout(fine,9000);
    if(window.__noTeam){fine();return;}
    try{
      if(!window.__teamVid)throw 0;
      v=document.createElement("video");v.playsInline=true;v.setAttribute("playsinline","");v.setAttribute("webkit-playsinline","");v.disableRemotePlayback=true;v.preload="auto";v.volume=0.9;
      var b=atob(window.__teamVid),a=new Uint8Array(b.length);for(var i=0;i<b.length;i++)a[i]=b.charCodeAt(i);
      url=URL.createObjectURL(new Blob([a],{type:window.__teamTipo||"video/mp4"}));
      var piano=false;
      v.addEventListener("playing",function(){on=true;});v.addEventListener("ended",fine);
      v.addEventListener("error",function(){if(end)return;if(!piano){piano=true;v.src="data:"+(window.__teamTipo||"video/mp4")+";base64,"+window.__teamVid;avvia();return;}on=false;fermo();});
      function avvia(){var q=v.play();if(q&&q.catch)q.catch(function(e){if(end||e&&e.name!=="NotAllowedError")return;v.muted=true;var z=v.play();if(z&&z.catch)z.catch(fermo);});}
      v.src=url;t.appendChild(v);fit(v);addEventListener("resize",rs);avvia();setTimeout(fermo,2600);
    }catch(e){fermo();}
  };
})();
