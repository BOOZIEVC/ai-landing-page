(function(){
  const SITE=window.SITE, IMG=window.IMAGES||{};
  const page=document.body.dataset.page||'home';
  const q=new URLSearchParams(location.search);
  const LS={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
  let lang=q.get('lang')||LS.get('lang')||'he';
  if(!SITE[lang])lang='he';
  const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const AR='<span class="ar" aria-hidden="true">&larr;</span>';
  const SLOT={hero:['waves',11],real0:['arcs',14],p0:['bars',3],p1:['nodes',5],p2:['rings',9],reasons:['arcs',2],teaser:['blocks',4],cta:['rings',17],contact:['waves',21],portrait:['nodes',31]};
  const EXART=['bars','grid','blocks','nodes','arcs','rings'];
  function media(slot,alt){const im=IMG[slot];if(im&&im.src)return `<img src="${esc(im.src)}" alt="${esc(alt||im.alt||'')}" loading="${slot=='hero'?'eager':'lazy'}">`;
    const s=SLOT[slot]||(slot.startsWith('ex')?[EXART[+slot.slice(2)%6],40+ +slot.slice(2)]:['waves',1]);return art(s[0],s[1])}
  const link=(p,hash)=>`${p}${lang!='he'?'?lang='+lang:''}${hash||''}`;
  const home=page=='home'?'':link('index.html');

  function header(t){const n=t.nav;
    return `<div class="draft">${esc(t.draft)}</div>
    <header class="hdr" id="hdr"><div class="wrap">
      <a class="brand" href="${link('index.html')}">${esc(t.brand)}</a>
      <nav class="nav" id="nav">
        <a href="${home}#work">${esc(n.work)}</a><a href="${home}#real">${esc(n.real)}</a>
        <a href="${home}#how">${esc(n.how)}</a><a href="${home}#faq">${esc(n.faq)}</a>
        <a href="${link('about.html')}" class="${page=='about'?'on':''}">${esc(n.about)}</a>
      </nav>
      <button class="lang" id="lang" lang="${t.other}">${esc(t.otherLabel)}</button>
      <a class="btn hide-m" href="${home}#contact">${esc(n.cta)} ${AR}</a>
      <button class="burger" id="burger" aria-label="menu"><span></span><span></span></button>
    </div></header>`}

  function contact(t){const c=t.contact,C=SITE.contact;const ph=(C.phone||'').replace(/\D/g,'');
    const wa=ph?`https://wa.me/${ph.replace(/^0/,'972')}`:'';
    const b=(href,label,cls)=>href?`<a class="btn ${cls}" href="${esc(href)}" ${href.startsWith('http')?'target="_blank" rel="noopener"':''}>${esc(label)}</a>`:`<span class="btn ghost soon">${esc(label)} <em>· ${esc(c.soon)}</em></span>`;
    return `<section class="contact sec" id="contact"><div class="art">${media('contact')}</div><div class="wrap cwrap"><div>
      <h2 class="rv">${esc(c.title)}</h2><p class="lead rv" style="--d:120">${esc(c.lead)}</p>
      <div class="cbtns rv" style="--d:220">
        ${b('mailto:'+C.email,C.email,'light')}${b(wa,c.whatsapp,'ghost')}${b(ph?'tel:'+C.phone:'',c.phone,'ghost')}${b(C.linkedin,c.linkedin,'ghost')}
      </div></div><figure class="cover rv" style="--d:200">${media('cta')}<figcaption><span>${esc(c.cover)}</span><b>${esc(t.hero.cta)}</b></figcaption></figure></div></section>
    <footer class="ftr"><div class="wrap"><span>${esc(t.brand)} · ${esc(c.foot)}</span><span>${esc(t.footNote)}</span></div></footer>`}

  function homePage(t){const h=t.hero,how=t.how,r=t.real,cs=t.cases;
    const words=h.title.split(' ').map((w,i)=>`<span class="w" style="--i:${i}">${esc(w)}</span>`).join(' ');
    const realCard=(it,i)=>`<article class="rc ${i==0?'big':'side'} rv" style="--d:${i*110}">
        <div class="top"><b>${esc(r.label)} · ${esc(it.who)}</b><span>${esc(it.when)}</span></div>
        ${i==0?`<div class="fig" data-fig="${esc(it.fig)}">${esc(it.fig)} <small>${esc(it.figLabel)}</small></div><h3>${esc(it.title)}</h3><p>${esc(it.text)}</p><div class="vis">${media('real0')}</div>`
          :`<div class="fig" data-fig="${esc(it.fig)}">${esc(it.fig)}</div><div class="body"><h3>${esc(it.title)}</h3><p>${esc(it.text)}</p></div>`}
        <div class="src">${esc(r.source)}: <a href="${esc(it.url)}" target="_blank" rel="noopener">${esc(it.src)}</a></div></article>`;
    const max=6;
    return header(t)+`<main>
    <section class="hero"><div class="media">${media('hero')}</div><div class="wrap">
      ${h.kicker?`<div class="eyebrow rv">${esc(h.kicker)}</div>`:''}
      <h1 class="split" id="h1"><span class="hl">${words}</span></h1>
      <p class="sub rv" style="--d:500"><span class="hl hl2">${esc(h.sub)}</span></p><p class="line rv" style="--d:620">${esc(h.line)}</p>
      <div class="acts rv" style="--d:760"><a class="btn light" href="#contact">${esc(h.cta)} ${AR}</a>${h.ctaNote?`<span class="note">${esc(h.ctaNote)}</span>`:''}</div>
    </div></section>

    <section class="intro sec"><div class="wrap">
      <div class="rv"><span class="eyebrow">${esc(t.aboutTeaser.title)}</span><h2>${esc(t.brand)}</h2></div>
      <div class="rv" style="--d:150">${h.intro.map(p=>`<p>${esc(p)}</p>`).join('')}</div>
    </div></section>

    <section class="sec" id="work"><div class="wrap">
      <div class="sec-head"><h2 class="rv">${esc(t.pillars.title)}</h2></div>
      <div class="cards">${t.pillars.items.map((p,i)=>`<article class="card rv" style="--d:${i*120}"><div class="img">${media('p'+i,p[0])}</div>
        <span class="eyebrow">0${i+1}</span><h3>${esc(p[0])}</h3><p>${esc(p[1])}</p></article>`).join('')}</div>
    </div></section>

    <section class="sec hours" id="hours" style="background:var(--mist)"><div class="wrap">
      <div class="ruler rv" id="ruler"><h2>${esc(how.rulerTitle)}</h2><p class="rs">${esc(how.rulerSub)}</p>
        ${how.ruler.map(row=>{let i=0;return `<div class="rrow"><span class="who">${esc(row[0])}</span><div class="bar">${row[1].map(sg=>`<span class="seg ${sg[0]}" style="--h:${sg[1]};--i:${i++}">${esc(sg[2])}</span>`).join('')}</div></div>`}).join('')}
        <div class="scale"><span></span><div class="ticks">${[0,1,2,3,4,5,6].map(n=>`<span>${n}</span>`).join('')}</div></div>
        <p class="rn">${esc(how.rulerNote)}</p></div>
    </div></section>

    <section class="sec" id="build"><div class="wrap">
      <div class="sec-head"><div><h2 class="rv">${esc(cs.title)}</h2><p class="lead rv" style="--d:100">${esc(cs.sub)}</p></div>
        <div class="strip-nav rv"><button data-dir="-1" aria-label="prev">&rarr;</button><button data-dir="1" aria-label="next">&larr;</button></div></div>
      <div class="strip" id="strip">${cs.items.slice(0,max).map((c,i)=>`<article class="ex"><div class="img">${media('ex'+i,c[0])}</div><div class="in">
        <span class="tag">${esc(cs.label)}</span><h3>${esc(c[0])}</h3>
        <dl><div><dt>${esc(cs.labels[0])}</dt><dd>${esc(c[1])}</dd></div><div><dt>${esc(cs.labels[1])}</dt><dd>${esc(c[2])}</dd></div><div><dt>${esc(cs.labels[2])}</dt><dd>${esc(c[3])}</dd></div></dl>
      </div></article>`).join('')}<article class="ex more"><div class="in"><span class="tag">${esc(cs.label)}</span><h3>${esc(cs.more.title)}</h3><p>${esc(cs.more.text)}</p><a class="lnk" href="#contact">${esc(cs.more.cta)} ${AR}</a></div></article></div>
    </div></section>

    <section class="real sec" id="real"><div class="wrap">
      <div class="sec-head"><div><h2 class="rv">${esc(r.title)}</h2><p class="lead rv" style="--d:100">${esc(r.sub)}</p></div></div>
      <div class="real-grid">${r.items.map(realCard).join('')}</div>
    </div></section>

    <section class="how sec" id="how"><div class="wrap">
      <div class="sec-head"><div><h2 class="rv">${esc(how.title)}</h2><p class="lead rv" style="--d:100">${esc(how.sub)}</p></div></div>
      <div class="grid">${how.steps.map((s,i)=>`<div class="step rv" style="--d:${i*120}"><span class="n">0${i+1}</span><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p></div>`).join('')}</div>
    </div></section>

    <section class="reasons sec" style="background:var(--mist)"><div class="wrap">
      <div class="img rv">${media('reasons')}</div>
      <div><h2 class="rv">${esc(t.promise.title)}</h2><ol>${t.promise.items.map((p,i)=>`<li class="rv" style="--d:${i*120}">${esc(p)}</li>`).join('')}</ol>
      <p class="wink rv" style="--d:400"><i aria-hidden="true">&#9786;</i><span>${esc(t.wink)}</span></p></div>
    </div></section>


    <section class="sec"><div class="wrap"><div class="teaser rv">
      <div class="txt"><span class="eyebrow">${esc(t.nav.about)}</span><h2>${esc(t.aboutTeaser.title)}</h2><p class="lead">${esc(t.aboutTeaser.text)}</p>
      <a class="lnk" href="${link('about.html')}">${esc(t.aboutTeaser.link)} ${AR}</a></div><div class="img">${media('teaser')}</div></div></div></section>

    <section class="faq sec" id="faq" style="padding-top:0"><div class="wrap">
      <div><h2 class="rv">${esc(t.faq.title)}</h2><p class="lead rv" style="--d:100">${esc(t.faq.sub)}</p></div>
      <div>${t.faq.items.map((f,i)=>`<details class="qa rv" style="--d:${Math.min(i,5)*60}"${i==0?' open':''}><summary>${esc(f[0])}<span class="pm"></span></summary><div class="ans">${esc(f[1])}</div></details>`).join('')}</div>
    </div></section>
    </main>`+contact(t)}

  function aboutPage(t){const a=t.about;
    return header(t)+`<main>
    <section class="ahero"><div class="wrap">
      <div><span class="eyebrow rv" style="color:#8fb0ff">${esc(t.nav.about)}</span><h1 class="rv" style="--d:80">${esc(t.brand)}</h1>
        <p class="intro-l rv" style="--d:180">${esc(a.intro)}</p><div class="bio rv" style="--d:280">${a.bio.map(p=>`<p>${esc(p)}</p>`).join('')}</div></div>
      <div class="portrait rv" style="--d:200">${media('portrait')}${IMG.portrait?'':`<span class="ph">${lang=='he'?'כאן תיכנס תמונה שלך':'Your photo goes here'}</span>`}</div>
    </div></section>
    <section class="sec"><div class="wrap"><h2 class="rv" style="margin-bottom:36px">${esc(a.degreeTitle)}</h2>
      <div class="deg">${a.degrees.map((d,i)=>`<div class="d rv" style="--d:${i*120}"><h3>${esc(d[0])}</h3><p>${esc(d[1])}</p></div>`).join('')}</div></div></section>
    <section class="sec" style="background:var(--mist)"><div class="wrap"><h2 class="rv" style="margin-bottom:36px">${esc(a.certTitle)}</h2>
      <div class="certs">${a.certs.map((c,i)=>`<div class="cert rv" style="--d:${(i%3)*90}"><b>${esc(c[0])}</b><span>${esc(c[1])}</span></div>`).join('')}</div></div></section>
    <section class="sec"><div class="wrap two">
      <div class="rv"><h2>${esc(a.expTitle)}</h2>${a.exp.map(e=>`<div class="cert" style="border-top:1px solid var(--line)"><b>${esc(e[0])}</b><span>${esc(e[1])}</span></div>`).join('')}</div>
      <div class="rv" style="--d:120"><h2>${esc(a.specTitle)}</h2><div class="tags">${a.spec.map(s=>`<span>${esc(s)}</span>`).join('')}</div>
        <h2 style="margin-top:48px">${esc(a.toolsTitle)}</h2><div class="tags">${a.tools.map(s=>`<span>${esc(s)}</span>`).join('')}</div></div>
    </div><div class="wrap" style="margin-top:56px"><a class="lnk" href="${link('index.html')}">${esc(a.back)} ${AR}</a></div></section>
    </main>`+contact(t)}

  function wire(){
    const hdr=document.getElementById('hdr');
    const onS=()=>hdr.classList.toggle('scrolled',scrollY>20);onS();addEventListener('scroll',onS,{passive:true});
    document.getElementById('burger').onclick=()=>hdr.classList.toggle('open');
    document.querySelectorAll('.nav a').forEach(a=>a.addEventListener('click',()=>hdr.classList.remove('open')));
    document.getElementById('lang').onclick=()=>{lang=SITE[lang].other;LS.set('lang',lang);
      const u=new URL(location.href);lang=='he'?u.searchParams.delete('lang'):u.searchParams.set('lang',lang);try{history.replaceState(null,'',u)}catch(e){}render(true)};
    const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);
      if(e.target.querySelector('[data-fig]'))e.target.querySelectorAll('[data-fig]').forEach(count)}}),{threshold:.15,rootMargin:'0px 0px -6% 0px'});
    document.querySelectorAll('.rv,.step,.ruler,.split').forEach(el=>io.observe(el));
    const sweep=()=>{const H=innerHeight*.94;document.querySelectorAll('.rv:not(.in),.step:not(.in),.ruler:not(.in)').forEach(el=>{if(el.getBoundingClientRect().top<H){el.classList.add('in');el.querySelectorAll('[data-fig]').forEach(count)}})};
    let tk=0;addEventListener('scroll',()=>{if(!tk){tk=1;requestAnimationFrame(()=>{tk=0;sweep()})}},{passive:true});setTimeout(sweep,300);
    const h1=document.getElementById('h1');if(h1)requestAnimationFrame(()=>setTimeout(()=>h1.classList.add('in'),60));
    const st=document.getElementById('strip');
    document.querySelectorAll('.strip-nav button').forEach(b=>b.onclick=()=>{const d=+b.dataset.dir*(document.dir=='rtl'?-1:1);st.scrollBy({left:d*st.clientWidth*.8,behavior:'smooth'})});
  }
  function count(el){if(el.dataset.done)return;el.dataset.done=1;const m=/^(\d+)(%?)$/.exec(el.dataset.fig);if(!m||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const n=+m[1],node=el.firstChild,t0=performance.now();const step=t=>{const p=Math.min(1,(t-t0)/1400),v=Math.round(n*(1-Math.pow(1-p,3)));node.nodeValue=v+m[2]+' ';if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)}
  function render(keep){const t=SITE[lang];const y=scrollY;
    document.documentElement.lang=t.lang;document.documentElement.dir=t.dir;
    document.title=(page=='about'?t.about.title+' · ':'')+t.brand+' · '+t.hero.kicker;
    document.getElementById('app').innerHTML=page=='about'?aboutPage(t):homePage(t);wire();
    if(keep){scrollTo(0,y);document.querySelectorAll('.rv,.step,.ruler,.split').forEach(el=>{if(el.getBoundingClientRect().top<innerHeight)el.classList.add('in')})}}
  render();
})();
