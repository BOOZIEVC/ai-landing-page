/* Abstract placeholder art, drawn in code. Swapped for real photos once they are added to img/. */
(function(){
  const P={navy:'#071a2b',navy2:'#0f2a44',blue:'#2f5bea',sky:'#8fb0ff',teal:'#00a3a3',aqua:'#5fe0e0',mist:'#f3f5f7',line:'#dde3e8'};
  function rnd(seed){let s=seed>>>0||1;return()=>((s=Math.imul(s^s>>>15,1|s),s^=s+Math.imul(s^s>>>7,61|s),((s^s>>>14)>>>0)/4294967296))}
  const W=1200,H=900;
  const k={
    waves(r,dark=true){let o=`<rect width="${W}" height="${H}" fill="${dark?P.navy:P.mist}"/>`;
      o+=`<defs><radialGradient id="g" cx="70%" cy="30%" r="70%"><stop offset="0" stop-color="${P.blue}" stop-opacity=".55"/><stop offset="1" stop-color="${P.navy}" stop-opacity="0"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#g)"/>`;
      for(let i=0;i<46;i++){const y=140+i*15,a=40+r()*60,f=.004+r()*.003,ph=r()*6;let d=`M0 ${y}`;for(let x=0;x<=W;x+=20)d+=` L${x} ${(y+Math.sin(x*f+ph+i*.12)*a).toFixed(1)}`;
        o+=`<path d="${d}" fill="none" stroke="${i%7==0?P.aqua:P.sky}" stroke-opacity="${(i%7==0?.55:.16).toFixed(2)}" stroke-width="${i%7==0?1.6:1}"/>`}
      for(let x=60;x<W;x+=60)for(let y=60;y<H;y+=60)if(r()<.18)o+=`<circle cx="${x}" cy="${y}" r="1.6" fill="#fff" fill-opacity=".35"/>`;return o},
    arcs(r){let o=`<rect width="${W}" height="${H}" fill="${P.navy2}"/>`;const cx=W*.78,cy=H*.95;
      for(let i=1;i<22;i++)o+=`<circle cx="${cx}" cy="${cy}" r="${i*48}" fill="none" stroke="${i%5==0?P.aqua:P.sky}" stroke-opacity="${i%5==0?.7:.18}" stroke-width="${i%5==0?2:1}"/>`;
      o+=`<circle cx="${cx}" cy="${cy}" r="140" fill="${P.blue}" fill-opacity=".85"/>`;return o},
    bars(r){let o=`<rect width="${W}" height="${H}" fill="${P.mist}"/>`;const n=14,bw=W/n;
      for(let i=0;i<n;i++){const h=160+r()*560*(0.4+i/n);o+=`<rect x="${i*bw+14}" y="${H-h}" width="${bw-28}" height="${h}" fill="${i==n-3?P.blue:(i%3==0?P.navy2:'#c9d4df')}"/>`}
      o+=`<path d="M0 ${H*.62} C ${W*.3} ${H*.55}, ${W*.55} ${H*.35}, ${W} ${H*.12}" fill="none" stroke="${P.teal}" stroke-width="4"/>`;return o},
    nodes(r){let o=`<rect width="${W}" height="${H}" fill="${P.navy}"/>`;const pts=[];for(let i=0;i<34;i++)pts.push([80+r()*(W-160),80+r()*(H-160)]);
      for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){const d=Math.hypot(pts[i][0]-pts[j][0],pts[i][1]-pts[j][1]);if(d<230)o+=`<line x1="${pts[i][0]}" y1="${pts[i][1]}" x2="${pts[j][0]}" y2="${pts[j][1]}" stroke="${P.sky}" stroke-opacity="${(.5-d/600).toFixed(2)}"/>`}
      pts.forEach((p,i)=>o+=`<circle cx="${p[0]}" cy="${p[1]}" r="${i%6==0?9:4}" fill="${i%6==0?P.aqua:'#fff'}" fill-opacity="${i%6==0?1:.7}"/>`);return o},
    blocks(r){let o=`<rect width="${W}" height="${H}" fill="${P.blue}"/>`;const c=6,rw=W/c,rh=H/5;
      for(let x=0;x<c;x++)for(let y=0;y<5;y++){const v=r();if(v<.42)o+=`<rect x="${x*rw}" y="${y*rh}" width="${rw}" height="${rh}" fill="${v<.14?P.navy:(v<.28?P.sky:'#4d72f0')}"/>`;else if(v<.52)o+=`<circle cx="${x*rw+rw/2}" cy="${y*rh+rh/2}" r="${rh/2.4}" fill="${P.aqua}"/>`}
      return o},
    grid(r){let o=`<rect width="${W}" height="${H}" fill="#e9eef3"/>`;for(let x=0;x<=W;x+=50)o+=`<line x1="${x}" y1="0" x2="${x}" y2="${H}" stroke="#cfd8e1"/>`;for(let y=0;y<=H;y+=50)o+=`<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="#cfd8e1"/>`;
      for(let i=0;i<7;i++){const x=Math.floor(r()*20)*50+100,y=Math.floor(r()*13)*50+100,w=(2+Math.floor(r()*6))*50,h=(1+Math.floor(r()*4))*50;o+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${['#fff',P.navy2,P.blue,'#fff',P.teal,'#fff','#fff'][i]}" ${i%2?'':'stroke="'+P.navy2+'"'}/>`}return o},
    rings(r){let o=`<rect width="${W}" height="${H}" fill="${P.navy}"/>`;for(let i=0;i<9;i++){const x=150+r()*900,y=150+r()*600,R=40+r()*170;o+=`<circle cx="${x}" cy="${y}" r="${R}" fill="none" stroke="${i%3?P.sky:P.aqua}" stroke-width="${i%3?1.2:2.4}" stroke-opacity="${i%3?.5:.9}"/>`}
      o+=`<rect x="${W*.08}" y="${H*.7}" width="${W*.5}" height="3" fill="${P.blue}"/>`;return o}
  };
  window.art=function(kind,seed){const r=rnd(seed||7);const f=k[kind]||k.waves;
    return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${f(r)}</svg>`};
})();
