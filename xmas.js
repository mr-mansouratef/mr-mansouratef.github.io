/* زينة الكريسمس — نسخة خفيفة: الرسم الثابت مرة واحدة + حركة CSS (transform/opacity) بس */
(function(){
  if(!document.body) return;
  if(document.getElementById('xmasAnim')) return;
  var reduce=false;
  try{ reduce=!!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); }catch(e){}

  function mk(id,z){var d=document.createElement('div');d.id=id;d.style.cssText='position:fixed;inset:0;z-index:'+z+';pointer-events:none;overflow:hidden';return d;}
  var backD=document.getElementById('xmasBack'), frontD=document.getElementById('xmasFront');
  var cb=document.getElementById('xmasBackCv'), cf=document.getElementById('xmasStars');
  if(!cb){cb=document.createElement('canvas'); cb.id='xmasBackCv'; cb.style.cssText='width:100%;height:100%;display:block';}
  if(!cf){cf=document.createElement('canvas'); cf.id='xmasStars'; cf.style.cssText='width:100%;height:100%;display:block';}
  if(!backD){backD=mk('xmasBack',0); backD.appendChild(cb);}
  if(!frontD){frontD=mk('xmasFront',9999); frontD.appendChild(cf);}
  var animD=mk('xmasAnim',0);
  document.body.insertBefore(animD, document.body.firstChild);

  var st=document.createElement('style'); st.id='mns-xmas-css';
  st.textContent='@keyframes mnsFall{from{transform:translate3d(0,0,0)}to{transform:translate3d(0,var(--fall,100vh),0)}}'+
    '@keyframes mnsFade{0%{opacity:0}12%{opacity:var(--a,.15)}84%{opacity:var(--a,.15)}100%{opacity:0}}'+
    '@keyframes mnsTwinkle{0%,100%{opacity:calc(var(--a,.9)*.35)}50%{opacity:var(--a,.9)}}';
  document.head.appendChild(st);

  var ctx=cf.getContext('2d'), ctxb=cb.getContext('2d');
  var W=0,H=0,DPR=Math.min(window.devicePixelRatio||1,2), ctx_f=ctx;

  function rnd(a,b){return a+Math.random()*(b-a);}
  var GOLD='255,214,140', WARM='255,232,176', WHITE='255,252,242';

  var N=18, stars=[];
  for(var i=0;i<N;i++){
    var big=Math.random()<0.3;
    stars.push({x:rnd(0.10,0.90), off:rnd(0,1), speed:big?rnd(24,38):rnd(40,72),
      r:big?rnd(3.0,4.8):rnd(1.1,2.2), sway:rnd(7,18), ph:rnd(0,6.283), tw:rnd(.5,1.3),
      warm:Math.random()<0.55});
  }
  function drawStar(t,s){
    var y=((s.off*H + t*s.speed) % (H+160)) - 80;
    var x=s.x*W + Math.sin(t*0.34+s.ph)*s.sway;
    var edge=Math.min(1,Math.max(0,(y+80)/140))*Math.min(1,Math.max(0,(H+80-y)/200));
    var a=0.95*edge*edge;
    var col=s.warm?WARM:WHITE;
    var g=ctx.createRadialGradient(x,y,0,x,y,s.r*8.5);
    g.addColorStop(0,'rgba('+col+','+(.24*a)+')');
    g.addColorStop(.4,'rgba('+col+','+(.09*a)+')');
    g.addColorStop(1,'rgba('+col+',0)');
    ctx.fillStyle=g; ctx.beginPath(); ctx.arc(x,y,s.r*8.5,0,6.2832); ctx.fill();
    var g2=ctx.createRadialGradient(x,y,0,x,y,s.r);
    g2.addColorStop(0,'rgba(255,255,255,'+(.95*a)+')');
    g2.addColorStop(1,'rgba('+col+','+(.12*a)+')');
    ctx.fillStyle=g2; ctx.beginPath(); ctx.arc(x,y,s.r,0,6.2832); ctx.fill();
    if(s.r>3){
      ctx.strokeStyle='rgba('+col+','+(.28*a)+')'; ctx.lineWidth=1;
      ctx.beginPath();
      ctx.moveTo(x-s.r*3.4,y); ctx.lineTo(x+s.r*3.4,y);
      ctx.moveTo(x,y-s.r*3.4); ctx.lineTo(x,y+s.r*3.4); ctx.stroke();
    }
  }

  function bellShape(r,pulse){
    // draws one bell centred at (0,0) with its mouth at the bottom
    var g=ctx.createRadialGradient(0,r*0.55,0,0,r*0.55,r*2.6);
    g.addColorStop(0,'rgba('+GOLD+','+(.30*pulse)+')');
    g.addColorStop(1,'rgba('+GOLD+',0)');
    ctx.fillStyle=g; ctx.beginPath(); ctx.arc(0,r*0.55,r*2.6,0,6.2832); ctx.fill();

    ctx.beginPath();
    ctx.moveTo(-r*1.02, r*0.98);
    ctx.bezierCurveTo(-r*1.02, -r*0.35, -r*0.62, -r*1.15, 0, -r*1.15);
    ctx.bezierCurveTo(r*0.62, -r*1.15, r*1.02, -r*0.35, r*1.02, r*0.98);
    ctx.quadraticCurveTo(0, r*1.30, -r*1.02, r*0.98);
    ctx.closePath();
    var bg=ctx.createLinearGradient(-r*0.9,-r,r*0.9,r*1.1);
    bg.addColorStop(0,'rgba(255,252,232,'+(.99*pulse)+')');
    bg.addColorStop(.25,'rgba(255,232,168,'+(.99*pulse)+')');
    bg.addColorStop(.60,'rgba(240,196,104,'+(.98*pulse)+')');
    bg.addColorStop(1,'rgba(150,108,36,'+(.96*pulse)+')');
    ctx.fillStyle=bg; ctx.fill();
    ctx.lineWidth=Math.max(1.4,r*0.10);
    ctx.strokeStyle='rgba(255,250,232,'+(.85*pulse)+')';
    ctx.beginPath(); ctx.moveTo(-r*1.04, r*0.99); ctx.quadraticCurveTo(0, r*1.33, r*1.04, r*0.99); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-r*0.55,-r*0.55);
    ctx.bezierCurveTo(-r*0.78,-r*0.05,-r*0.74,r*0.45,-r*0.55,r*0.80);
    ctx.strokeStyle='rgba(255,255,248,'+(.70*pulse)+')'; ctx.lineWidth=Math.max(1.3,r*0.12); ctx.stroke();
    ctx.strokeStyle='rgba(255,244,210,'+(.9*pulse)+')'; ctx.lineWidth=Math.max(1.2,r*0.08);
    ctx.beginPath(); ctx.moveTo(0, r*1.12); ctx.lineTo(0, r*1.44); ctx.stroke();
    var cg=ctx.createRadialGradient(0,r*1.54,0,0,r*1.54,r*0.36);
    cg.addColorStop(0,'rgba(255,255,250,'+(.99*pulse)+')');
    cg.addColorStop(1,'rgba(198,150,66,'+(.95*pulse)+')');
    ctx.fillStyle=cg; ctx.beginPath(); ctx.arc(0,r*1.54,r*0.32,0,6.2832); ctx.fill();
  }

  function bellPair(x,y,r,sway,pulse){
    ctx.save(); ctx.translate(x,y); ctx.rotate(sway);
    // small bow / knot above the two bells
    // ribbon bow: two filled loops + knot + hanging ring
    ctx.fillStyle='rgba(255,232,168,'+(.97*pulse)+')';
    ctx.beginPath(); ctx.ellipse(-r*0.40,-r*1.92,r*0.38,r*0.22,-0.55,0,6.2832); ctx.fill();
    ctx.beginPath(); ctx.ellipse( r*0.40,-r*1.92,r*0.38,r*0.22, 0.55,0,6.2832); ctx.fill();
    ctx.strokeStyle='rgba(255,250,226,'+(.55*pulse)+')'; ctx.lineWidth=Math.max(1,r*0.05);
    ctx.beginPath(); ctx.ellipse(-r*0.40,-r*1.92,r*0.38,r*0.22,-0.55,0,6.2832); ctx.stroke();
    ctx.beginPath(); ctx.ellipse( r*0.40,-r*1.92,r*0.38,r*0.22, 0.55,0,6.2832); ctx.stroke();
    ctx.beginPath(); ctx.arc(0,-r*1.90,r*0.17,0,6.2832); ctx.fillStyle='rgba(255,250,230,'+(.99*pulse)+')'; ctx.fill();
    ctx.strokeStyle='rgba(255,246,214,'+(.9*pulse)+')'; ctx.lineWidth=Math.max(1.3,r*0.08);
    ctx.beginPath(); ctx.arc(0,-r*2.14,r*0.13,0,6.2832); ctx.stroke();
    // two bells, mouths splayed outwards
    ctx.strokeStyle='rgba(255,244,208,'+(.75*pulse)+')'; ctx.lineWidth=Math.max(1.1,r*0.07);
    ctx.beginPath(); ctx.moveTo(0,-r*1.80); ctx.lineTo(-r*1.16,-r*1.28);
    ctx.moveTo(0,-r*1.80); ctx.lineTo( r*1.16,-r*1.28); ctx.stroke();
    ctx.save(); ctx.translate(-r*1.34,-r*0.02); ctx.rotate(0.34); bellShape(r,pulse); ctx.restore();
    ctx.save(); ctx.translate( r*1.34,-r*0.02); ctx.rotate(-0.34); bellShape(r,pulse); ctx.restore();
    ctx.restore();
  }

  // ---- Christmas bells: two pairs, mouths splayed outward ---------------
  function bells(t){
    // one pair at the middle of each side, both bells fully on screen
    var r=Math.max(8, Math.min(W*0.023, 22));
    var y=H*0.50;
    var half=2.34*r;               // half the pair width
    var cx=Math.max(3, 2+half);    // keep the whole pair inside the edge
    var sway=0;
    bellPair(cx, y, r, sway, 1);
    ctx.save(); ctx.translate(W-cx, y); ctx.scale(-1,1);
    bellPair(0, 0, r, -sway, 1);
    ctx.restore();
  }

  // the big Christmas star (East side)
  function starPos(){
    var hm=headerMetrics();
    var y=Math.max(44, hm.hb*0.42);
    var R=Math.min(Math.max(16, W*0.045), Math.max(16,(hm.hb-6)*0.34));
    return {x:W*(W<700?0.17:0.095), y:y, R:R, sTop:hm.sTop};
  }
  function bigStar(t){
    var P=starPos(), cx=P.x, cy=P.y, R=P.R;
    var pulse=1;
    var halo=ctx.createRadialGradient(cx,cy,0,cx,cy,R*2.3);
    halo.addColorStop(0,'rgba(255,240,190,'+(.42*pulse)+')');
    halo.addColorStop(.28,'rgba(255,214,126,'+(.26*pulse)+')');
    halo.addColorStop(.62,'rgba(255,196,96,'+(.10*pulse)+')');
    halo.addColorStop(1,'rgba(255,190,90,0)');
    ctx.fillStyle=halo; ctx.beginPath(); ctx.arc(cx,cy,R*2.3,0,6.2832); ctx.fill();
    ctx.save(); ctx.translate(cx,cy);
    // long thin rays (4-point sparkle)
    var wdt=Math.max(2,R*0.11);
    var downMax=Math.max(R*1.2, (P.sTop-10)-cy);
    var dirs=[{a:-Math.PI/2,L:R*4.6},{a:Math.PI/2,L:Math.min(R*4.6,downMax)},{a:0,L:Math.min(R*2.9,W-cx-6)},{a:Math.PI,L:Math.min(R*2.9,cx-6)}];
    for(var q=0;q<4;q++){
      var L=dirs[q].L;
      ctx.save(); ctx.rotate(dirs[q].a);
      var fg=ctx.createLinearGradient(0,0,L,0);
      fg.addColorStop(0,'rgba(255,251,230,'+(.80*pulse)+')');
      fg.addColorStop(.55,'rgba(255,236,180,'+(.34*pulse)+')');
      fg.addColorStop(1,'rgba(255,232,170,0)');
      ctx.fillStyle=fg;
      ctx.fillRect(0,-wdt/2,L,wdt);
      ctx.restore();
    }
    // 4-point body
    ctx.beginPath();
    for(var k=0;k<8;k++){
      var rad=(k%2===0)? R : R*0.15;
      var ang=-Math.PI/2 + k*Math.PI/4;
      var px=Math.cos(ang)*rad, py=Math.sin(ang)*rad;
      if(k===0) ctx.moveTo(px,py); else ctx.lineTo(px,py);
    }
    ctx.closePath();
    var sg=ctx.createRadialGradient(0,0,0,0,0,R);
    sg.addColorStop(0,'rgba(255,255,253,'+(.99*pulse)+')');
    sg.addColorStop(.40,'rgba(255,243,198,'+(.98*pulse)+')');
    sg.addColorStop(1,'rgba(246,200,104,'+(.92*pulse)+')');
    ctx.fillStyle=sg; ctx.fill();
    var core=ctx.createRadialGradient(0,0,0,0,0,R*0.34);
    core.addColorStop(0,'rgba(255,255,255,'+(.99*pulse)+')');
    core.addColorStop(1,'rgba(255,255,255,0)');
    ctx.fillStyle=core; ctx.beginPath(); ctx.arc(0,0,R*0.34,0,6.2832); ctx.fill();
    ctx.restore();
  }
  var XCOL=['#ff3b30','#ffb020','#38d67b','#3aa0ff','#ff5fa2','#b56cff'];
  var hdrCache=null, hdrKey='';
  function headerMetrics(){
    var key=W+'x'+H; if(hdrKey===key&&hdrCache) return hdrCache;
    hdrKey=key;
    var hb=110, xEnd=W-14, sTop=1e9;
    try{
      var hd=document.querySelector('header');
      if(hd){ var hr=hd.getBoundingClientRect(); if(hr.bottom>20) hb=hr.bottom; }
      try{
        var sIn=document.querySelector('input[type="search"], input[type="text"], form input, .search input');
        if(sIn){ var sr=sIn.getBoundingClientRect(); if(sr.top>hb-6&&sr.top<sTop) sTop=sr.top; }
      }catch(e2){}
      var ctrls=document.querySelectorAll('header button, header a, header img, #mns-settings-btn, .brand, .brand-img');
      var pad=Math.max(24, W*0.030);
      for(var i=0;i<ctrls.length;i++){
        var r=ctrls[i].getBoundingClientRect();
        if(r.width>0&&r.height>0&&r.top<Math.max(96,hb)&&r.left>W*0.45&&r.left<xEnd) xEnd=r.left-pad;
      }
    }catch(e){}
    if(xEnd<W*0.5) xEnd=W*0.5;
    if(sTop===1e9) sTop=hb+14;
    hdrCache={hb:hb,xEnd:xEnd,sTop:sTop}; return hdrCache;
  }
  function bulb(x,y,r,col){
    var g=ctx.createRadialGradient(x,y,0,x,y,r*3.6);
    g.addColorStop(0,col.replace('ALPHA','0.55'));
    g.addColorStop(0.28,col.replace('ALPHA','0.26'));
    g.addColorStop(0.62,col.replace('ALPHA','0.09'));
    g.addColorStop(1,col.replace('ALPHA','0'));
    ctx.fillStyle=g; ctx.beginPath(); ctx.arc(x,y,r*3.6,0,6.2832); ctx.fill();
    ctx.fillStyle=col.replace('ALPHA','1'); ctx.beginPath(); ctx.arc(x,y,r,0,6.2832); ctx.fill();
    ctx.fillStyle='rgba(255,255,255,0.62)'; ctx.beginPath(); ctx.arc(x-r*0.30,y-r*0.32,r*0.36,0,6.2832); ctx.fill();
  }
  function lightString(t){
    var hm=headerMetrics();
    var r=Math.max(4.0, W*0.0128);
    var sp=W*0.060, amp=r*1.15;
    var base=hm.hb - 2*r - 8;
    if(base<14) base=14;
    var x0=-sp*0.5, x1=hm.xEnd-r*2.6; if(x1<x0+sp) x1=x0+sp;
    function triY(x){
      var p=x/sp, fr=p-Math.floor(p);
      return base + amp*(1-4*Math.abs(fr-0.5));
    }
    ctx.save();
    ctx.beginPath();
    var first=true;
    for(var x=x0;x<=x1;x+=2){
      var y=triY(x);
      if(first){ctx.moveTo(x,y);first=false;} else ctx.lineTo(x,y);
    }
    ctx.lineJoin='round'; ctx.lineCap='round';
    ctx.strokeStyle='rgba(226,236,255,0.20)'; ctx.lineWidth=1.2; ctx.stroke();
    ctx.restore();
    var k=0;
    for(var bx=x0+sp*0.5;bx<=x1;bx+=sp){
      var by=triY(bx);
      var c=XCOL[k%XCOL.length].replace('#','');
      var R=parseInt(c.substr(0,2),16), G=parseInt(c.substr(2,2),16), B=parseInt(c.substr(4,2),16);
      bulb(bx,by,r,'rgba('+R+','+G+','+B+',ALPHA)');
      k++;
    }
  }

  function baseGlow(){
    var g=ctx.createLinearGradient(0,0,0,H*0.45);
    g.addColorStop(0,'rgba(255,246,214,0.055)');
    g.addColorStop(1,'rgba(255,246,214,0)');
    ctx.fillStyle=g; ctx.fillRect(0,0,W,H*0.45);
  }

  function paintStatic(){
    if(!W||!H) return;
    ctx.clearRect(0,0,W,H); ctxb.clearRect(0,0,W,H);
    ctx=ctxb; baseGlow(); ctx=ctx_f;
    lightString(); bells(0); bigStar(0);
  }

  function buildAnim(){
    animD.innerHTML='';
    if(reduce) return;
    var n=Math.max(14,Math.min(30,Math.round(W/50))), i, el, d, len, dur, alpha;
    for(i=0;i<n;i++){
      d=0.25+0.75*Math.random();
      len=H*(0.10+0.20*d)+H*0.06*Math.random();
      alpha=(0.13+0.25*d).toFixed(3);
      dur=Math.max(8,(H+len*2)/(H*(0.010+0.030*d)*(0.85+0.30*Math.random()))).toFixed(1);
      el=document.createElement('div');
      el.style.cssText='position:absolute;left:'+(Math.random()*100).toFixed(2)+'%;top:'+(-Math.ceil(len))+'px;width:'+(2.5+6.5*d).toFixed(1)+'px;height:'+Math.ceil(len)+'px;border-radius:3px;opacity:0;box-shadow:0 0 7px rgba(255,246,214,0.30);background:linear-gradient(to bottom,rgba(255,244,208,0),rgba(255,248,222,'+alpha+') 55%,rgba(255,252,236,'+(alpha*0.6).toFixed(3)+'));will-change:transform,opacity;--fall:'+Math.ceil(H+len*2)+'px;--a:'+alpha+';animation:mnsFall '+dur+'s linear infinite,mnsFade '+dur+'s linear infinite;animation-delay:-'+(Math.random()*dur).toFixed(1)+'s';
      animD.appendChild(el);
    }
    for(i=0;i<2;i++){
      el=document.createElement('div');
      el.style.cssText='position:absolute;left:0;top:'+(-Math.round(H*0.34))+'px;width:100%;height:'+Math.round(H*0.68)+'px;background:linear-gradient(to bottom,rgba(255,242,204,0),rgba(255,246,214,0.13) 50%,rgba(255,242,204,0));will-change:transform;--fall:'+Math.round(H*1.68)+'px;animation:mnsFall 12s linear infinite;animation-delay:'+(-i*6)+'s';
      animD.appendChild(el);
    }
    for(i=0;i<9;i++){
      var r=2+Math.random()*2.5, sz=(r*4).toFixed(1);
      el=document.createElement('div');
      el.style.cssText='position:absolute;left:'+(8+Math.random()*84).toFixed(1)+'%;top:-40px;width:'+sz+'px;height:'+sz+'px;border-radius:50%;opacity:0;background:radial-gradient(circle,rgba(255,255,255,0.95),rgba(255,232,176,0.35) 42%,rgba(255,232,176,0) 70%);will-change:transform,opacity;--fall:'+Math.round(H+80)+'px;--a:0.9;animation:mnsFall '+(28+i*6)+'s linear infinite,mnsTwinkle '+(2.2+i*0.5).toFixed(1)+'s ease-in-out infinite;animation-delay:-'+(Math.random()*18).toFixed(1)+'s';
      animD.appendChild(el);
    }
  }

  var rt=null;
  function size(){
    var w=cf.clientWidth, h=cf.clientHeight;
    if(!w||!h) return;
    var changed=(w!==W||h!==H);
    W=w; H=h;
    cf.width=Math.round(W*DPR); cf.height=Math.round(H*DPR); ctx.setTransform(DPR,0,0,DPR,0,0);
    cb.width=Math.round(W*DPR); cb.height=Math.round(H*DPR); ctxb.setTransform(DPR,0,0,DPR,0,0);
    paintStatic();
    if(changed) buildAnim();
  }
  function onResize(){ if(rt) clearTimeout(rt); rt=setTimeout(size,180); }
  addEventListener('resize',onResize,{passive:true});
  addEventListener('orientationchange',onResize,{passive:true});
  size();
  setTimeout(size,600); setTimeout(size,1600);
  if(document.readyState!=='complete') addEventListener('load',function(){ size(); },{once:true});
})();
