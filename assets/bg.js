/* Living background: soft flowing lines on a light page. They drift on their own and bend away from the pointer. */
(function(){
  if(document.getElementById('bgfx'))return;
  const cv=document.createElement('canvas');cv.id='bgfx';cv.setAttribute('aria-hidden','true');document.body.prepend(cv);
  const ctx=cv.getContext('2d');let W=0,H=0,dpr=1,lines=[],t=0,last=0,raf=0;
  const mouse={x:-9999,y:-9999,tx:-9999,ty:-9999,on:0,a:0};
  const still=()=>document.documentElement.classList.contains('a11y-still');const calm=matchMedia('(prefers-reduced-motion: reduce)');
  function size(){dpr=Math.min(devicePixelRatio||1,1.5);W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
    const n=W<700?14:24;lines=[];for(let i=0;i<n;i++){const acc=i%6==2;lines.push({y:(i+.5)/n,amp:18+((i*37)%29),f:.0016+((i*13)%7)*.00042,sp:.18+((i*11)%9)*.035,ph:i*1.7,acc})}}
  function draw(dt){t+=dt;ctx.clearRect(0,0,W,H);const dark=document.documentElement.classList.contains('theme-dark');
    if(dark){const g=ctx.createRadialGradient(W*.7,H*.25,0,W*.7,H*.25,Math.max(W,H)*.75);g.addColorStop(0,'rgba(47,91,234,.42)');g.addColorStop(1,'rgba(7,26,43,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}
    mouse.x+=(mouse.tx-mouse.x)*.12;mouse.y+=(mouse.ty-mouse.y)*.12;mouse.a+=((mouse.on?1:0)-mouse.a)*.06;
    const R=Math.max(200,Math.min(W,H)*.32),step=W<700?14:10;
    for(const L of lines){const base=L.y*H;ctx.beginPath();
      for(let x=-20;x<=W+20;x+=step){let y=base+Math.sin(x*L.f+t*L.sp+L.ph)*L.amp+Math.sin(x*L.f*.37-t*L.sp*.6+L.ph*2)*L.amp*.6;
        if(mouse.a>.01){const dx=x-mouse.x,dy=y-mouse.y,d2=dx*dx+dy*dy,g=Math.exp(-d2/(R*R));y+=Math.tanh(dy/36)*g*110*mouse.a}
        x==-20?ctx.moveTo(x,y):ctx.lineTo(x,y)}
      ctx.strokeStyle=dark?(L.acc?'rgba(95,224,224,.45)':'rgba(143,176,255,.16)'):(L.acc?'rgba(0,163,163,.36)':'rgba(47,91,234,.17)');ctx.lineWidth=L.acc?1.4:1;ctx.stroke()}
    if(mouse.a>.01){const g=ctx.createRadialGradient(mouse.x,mouse.y,0,mouse.x,mouse.y,R);g.addColorStop(0,`rgba(95,224,224,${(dark?.2:.16)*mouse.a})`);g.addColorStop(1,'rgba(95,224,224,0)');ctx.fillStyle=g;ctx.fillRect(mouse.x-R,mouse.y-R,R*2,R*2)}}
  function loop(now){raf=0;const dt=Math.min(.05,(now-(last||now))/1000);last=now;if(document.hidden)return;
    if(still()){t=0;mouse.on=0;mouse.a=0;draw(0);return}draw(dt*(calm.matches?.5:1));raf=requestAnimationFrame(loop)}
  function kick(){if(!raf){last=0;raf=requestAnimationFrame(loop)}}
  addEventListener('resize',()=>{size();kick()});
  addEventListener('pointermove',e=>{mouse.tx=e.clientX;mouse.ty=e.clientY;if(mouse.x<-999){mouse.x=e.clientX;mouse.y=e.clientY}mouse.on=1},{passive:true});
  document.addEventListener('pointerleave',()=>{mouse.on=0});addEventListener('blur',()=>{mouse.on=0});
  document.addEventListener('visibilitychange',kick);
  new MutationObserver(kick).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
  size();kick();
})();
