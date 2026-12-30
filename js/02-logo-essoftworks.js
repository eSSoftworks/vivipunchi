/* ===== logo animato di eSSoftworks =====
   Parte appena si sceglie il dispositivo e dura 5 secondi; intanto, sotto, il gioco si carica.
   Se il video non puo partire si vede il logo fermo, con la stessa durata di sempre. */
(function(){
  var t=document.getElementById("teamIntro"),img=document.getElementById("teamLogo"),s=img.src;window.__teamLogo=s;
  document.querySelectorAll("[data-team]").forEach(function(i){i.src=s;});
  var W=1280,H=720;
  /* simbolo e scritta sempre interi; dove il video non arriva, ai lati, continua sfumato lo stesso sfondo */
  function fit(v){var w=t.clientWidth,h=t.clientHeight;if(!w||!h)return;var k=Math.min(Math.max(w/W,h/H),h/(H*0.965),w/(W*0.62));v.className=W*k<w-2?"lati":H*k<h-2?"alti":"";v.style.width=Math.ceil(W*k)+"px";v.style.height=Math.ceil(H*k)+"px";}
  window.__teamPlay=function(done){
    var v=null,url=null,end=false,on=false,rs=function(){if(v)fit(v);};t.hidden=false;
    function fine(){if(end)return;end=true;clearTimeout(cap);done();t.classList.add("via");setTimeout(function(){removeEventListener("resize",rs);if(v){v.pause();v.removeAttribute("src");v.load();}if(url)URL.revokeObjectURL(url);t.remove();window.__teamVid=null;},480);}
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
      /* sfondo: lo stesso video piccolissimo e ingrandito, quindi morbido */
      var c=document.createElement("canvas"),x=c.getContext("2d");c.width=32;c.height=16;t.insertBefore(c,v);
      (function sf(){if(end)return;try{if(v.className&&v.currentTime>0)x.drawImage(v,0,0,32,16);}catch(e){}setTimeout(sf,70);})();
    }catch(e){fermo();}
  };
})();
