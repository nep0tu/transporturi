(function(){
  if(!/[?&]host=1/.test(location.search))return;
  var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
  var ctx=null,master=null,on=true,started=false,timer=null,next=0,step=0;
  var BPM=92,S=60/BPM/2;
  var CH=[[57,60,64],[53,57,60],[48,52,55],[55,59,62]];
  var ARP=[0,1,2,1,2,0,1,2];
  function hz(n){return 440*Math.pow(2,(n-69)/12)}
  function tone(f,t,d,type,vol,dest){var o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.setValueAtTime(f,t);
    g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(vol,t+Math.min(.08,d/3));g.gain.exponentialRampToValueAtTime(0.0001,t+d);
    o.connect(g);g.connect(dest||master);o.start(t);o.stop(t+d+.05)}
  function kick(t){var o=ctx.createOscillator(),g=ctx.createGain();o.frequency.setValueAtTime(110,t);o.frequency.exponentialRampToValueAtTime(40,t+.18);
    g.gain.setValueAtTime(.5,t);g.gain.exponentialRampToValueAtTime(0.0001,t+.25);o.connect(g);g.connect(master);o.start(t);o.stop(t+.3)}
  function hat(t){var n=ctx.sampleRate*.04,b=ctx.createBuffer(1,n,ctx.sampleRate),d=b.getChannelData(0);for(var i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n);
    var s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();s.buffer=b;f.type='highpass';f.frequency.value=7000;g.gain.value=.12;s.connect(f);f.connect(g);g.connect(master);s.start(t)}
  function sched(){while(next<ctx.currentTime+.25){var bar=Math.floor(step/8)%4,c=CH[bar],i=step%8;
      if(i===0)c.forEach(function(n){tone(hz(n),next,S*8,'triangle',.05)});
      if(i===0)tone(hz(c[0]-12),next,S*4,'sine',.22);if(i===4)tone(hz(c[0]-12),next,S*4,'sine',.18);
      tone(hz(c[ARP[i]]+12),next,S*.9,'square',.018);
      if(i===0||i===4)kick(next);if(i%2===1)hat(next);
      next+=S;step++}}
  function start(){if(started){if(ctx.resume)ctx.resume();return}started=true;
    try{ctx=new AC();master=ctx.createGain();master.gain.value=on?.35:0;master.connect(ctx.destination);next=ctx.currentTime+.1;timer=setInterval(sched,60)}catch(e){}}
  function btn(){var c=document.getElementById('ctrl');if(!c){setTimeout(btn,500);return}
    var b=document.createElement('button');b.textContent='🎵 Muzică: da';
    b.onclick=function(e){e.stopPropagation();start();on=!on;if(master)master.gain.value=on?.35:0;b.textContent=on?'🎵 Muzică: da':'🔇 Muzică: nu'};c.appendChild(b)}
  document.addEventListener('click',start,true);document.addEventListener('keydown',start,true);
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',btn);else btn();
})();
