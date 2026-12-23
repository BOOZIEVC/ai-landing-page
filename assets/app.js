(function(){
  const SITE=window.SITE, IMG=window.IMAGES||{};
  const page=document.body.dataset.page||'home';
  const q=new URLSearchParams(location.search);
  const LS={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
  let lang=q.get('lang')||LS.get('lang')||'he';
  if(!SITE[lang])lang='he';
  const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const A11Y_OPTS=['contrast','gray','links','spacing','cursor','still'];
  const A11Y=(()=>{let o={};try{o=JSON.parse(LS.get('a11y')||'{}')||{}}catch(e){}return o})();
  function applyA11y(){const h=document.documentElement;A11Y_OPTS.forEach(k=>h.classList.toggle('a11y-'+k,!!A11Y[k]));
    const z=[1,1.12,1.25,1.4][A11Y.size|0]||1;h.style.setProperty('--a11y-zoom',z);h.classList.toggle('a11y-zoomed',z>1);LS.set('a11y',JSON.stringify(A11Y))}
  applyA11y();
  let THEME=LS.get('theme')=='dark'?'dark':'light';
  const applyTheme=()=>{document.documentElement.classList.toggle('theme-dark',THEME=='dark');LS.set('theme',THEME)};applyTheme();
  const STILL=()=>!!A11Y.still||matchMedia('(prefers-reduced-motion: reduce)').matches;
  const AR='<span class="ar" aria-hidden="true">&larr;</span>';
  const SLOT={hero:['waves',11],real0:['arcs',14],p0:['bars',3],p1:['nodes',5],p2:['rings',9],reasons:['arcs',2],teaser:['blocks',4],cta:['rings',17],contact:['waves',21],portrait:['nodes',31]};
  const EXART=['bars','grid','blocks','nodes','arcs','rings'];
  function media(slot,alt){const im=IMG[slot];if(im&&im.src)return `<img src="${esc(im.src)}" alt="${esc(alt||im.alt||'')}"${im.pos?` style="object-position:${esc(im.pos)}"`:''} loading="${slot=='hero'?'eager':'lazy'}">${im.by?`<span class="credit" dir="ltr">© ${esc(im.by)} · Unsplash</span>`:''}`;
    const WAVES={hero:11,contact:21,cta:17};return WAVES[slot]?art('waves',WAVES[slot]):''}
  const bgw=seed=>`<div class="bgw" aria-hidden="true">${art('waves',seed)}</div>`;
  const link=(p,hash)=>`${p}${lang!='he'?'?lang='+lang:''}${hash||''}`;
  const home=page=='home'?'':link('index.html');

  function header(t){const n=t.nav;
    const A=t.a11y;
    return `<a class="skip" href="#main">${esc(A.skip)}</a>${t.draft?`<div class="draft">${esc(t.draft)}</div>`:''}
    <header class="hdr" id="hdr"><div class="wrap">
      <a class="brand" href="${link('index.html')}">${esc(t.brand)}</a>
      <nav class="nav" id="nav">
        <a href="${link('about.html')}" class="nav-about ${page=='about'?'on':''}"${page=='about'?' aria-current="page"':''}>${esc(n.about)}</a>
        <a href="${home}#work">${esc(n.work)}</a><a href="${home}#real">${esc(n.real)}</a>
        <a href="${home}#how">${esc(n.how)}</a><a href="${home}#faq">${esc(n.faq)}</a>
      </nav>
      <button class="a11y-btn" id="a11y-btn" aria-expanded="false" aria-controls="a11y-panel" aria-label="${esc(A.menu)}"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><circle cx="12" cy="4" r="2" fill="currentColor"/><path d="M4 8.5l8 1.6 8-1.6M12 10.1v4.6l-3.4 6.8M12 14.7l3.4 6.8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><span>${esc(A.btn)}</span></button>
      <button class="theme-btn" id="theme-btn" aria-pressed="${THEME=='dark'}" aria-label="${esc(THEME=='dark'?t.theme.toLight:t.theme.toDark)}" title="${esc(THEME=='dark'?t.theme.toLight:t.theme.toDark)}"><svg class="i-moon" viewBox="0 0 24 24" width="19" height="19" aria-hidden="true" focusable="false"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg><svg class="i-sun" viewBox="0 0 24 24" width="19" height="19" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>
      <button class="lang" id="lang" lang="${t.other}">${esc(t.otherLabel)}</button>
      <a class="btn hide-m" href="${home}#contact">${esc(n.cta)} ${AR}</a>
      <button class="burger" id="burger" aria-label="menu"><span></span><span></span></button>
    </div></header>
    <div class="a11y-panel" id="a11y-panel" role="dialog" aria-modal="false" aria-labelledby="a11y-h" hidden>
      <div class="a11y-top"><h2 id="a11y-h"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><circle cx="12" cy="4" r="2" fill="currentColor"/><path d="M4 8.5l8 1.6 8-1.6M12 10.1v4.6l-3.4 6.8M12 14.7l3.4 6.8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>${esc(A.menu)}</h2><button class="a11y-x" id="a11y-x" aria-label="${esc(A.close)}">&times;</button></div>
      <div class="a11y-size" role="group" aria-label="${esc(A.size)}"><span>${esc(A.size)}</span>
        <button data-sz="-1" aria-label="${esc(A.smaller)}">A−</button><b id="a11y-sz" aria-live="polite">${Math.round(([1,1.12,1.25,1.4][A11Y.size|0]||1)*100)}%</b><button data-sz="1" aria-label="${esc(A.bigger)}">A+</button></div>
      <div class="a11y-grid">${A.opts.map(o=>`<button class="a11y-opt" data-k="${o[0]}" aria-pressed="${A11Y[o[0]]?'true':'false'}"><i aria-hidden="true"></i>${esc(o[1])}</button>`).join('')}</div>
      <div class="a11y-foot"><button class="a11y-reset" id="a11y-reset">${esc(A.reset)}</button><a href="${link('accessibility.html')}">${esc(A.statement)}</a></div>
    </div>`}

  function contact(t){const c=t.contact,C=SITE.contact;const ph=(C.phone||'').replace(/\D/g,'');
    const wa=ph?`https://wa.me/${ph.replace(/^0/,'972')}`:'';
    const b=(href,label,cls,extra='')=>href?`<a class="btn ${cls}" href="${esc(href)}" ${href.startsWith('http')||href.startsWith('tel:')?'target="_blank" rel="noopener"':''}${extra}>${label}</a>`:`<span class="btn ghost soon">${esc(label)} <em>· ${esc(c.soon)}</em></span>`;
    return `<section class="contact sec" id="contact"><div class="wrap cwrap"><div>
      <h2 class="rv">${esc(c.title)}</h2><p class="lead rv" style="--d:120">${esc(c.lead)}</p>
      <div class="cbtns rv" style="--d:220">
        ${b('mailto:'+C.email,'<i class="ci mail" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" focusable="false"><rect x="2.5" y="5" width="19" height="14" rx="3" fill="#2f5bea"/><path d="M4 7l8 6 8-6" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></i>'+esc(c.emailBtn||C.email),'ghost')}${b(wa,'<i class="ci wa" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" focusable="false"><path d="M12 2.2a9.8 9.8 0 0 0-8.5 14.7L2.2 21.8l5-1.3A9.8 9.8 0 1 0 12 2.2z" fill="#25d366"/><path d="M9.1 7.3c-.2-.5-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.2 1.4 3.5c.2.2 2.3 3.6 5.6 4.9 2.8 1.1 3.3.9 3.9.8.6-.1 1.9-.8 2.2-1.5.3-.8.3-1.4.2-1.5-.1-.1-.3-.2-.6-.4l-2.1-1c-.3-.1-.5-.2-.7.1l-.9 1.2c-.2.2-.3.2-.6.1-.3-.2-1.3-.5-2.5-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.5.3-.5c.1-.2 0-.4 0-.5l-.9-2.2z" fill="#fff"/></svg></i>'+esc(c.whatsapp),'ghost')}${b(ph?'tel:+972'+ph.replace(/^0/,''):'',`<i class="ci ph" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" focusable="false"><rect x="2" y="2" width="20" height="20" rx="6" fill="#00a3a3"/><path d="M9.2 6.5l1.3 2.6c.2.4.1.8-.2 1.1l-1 .9a8.4 8.4 0 0 0 3.6 3.6l.9-1c.3-.3.7-.4 1.1-.2l2.6 1.3c.4.2.6.7.5 1.1l-.4 1.4c-.2.6-.7 1-1.4 1A11.2 11.2 0 0 1 6.2 8.3c0-.7.4-1.2 1-1.4l1.4-.4c.4-.1.9.1 1.1.5z" fill="#fff"/></svg></i>${esc(c.phone)} <span class="num" dir="ltr">${esc(C.phone)}</span>`,'ghost',' id="telbtn"')}${b(C.linkedin,'<i class="ci li" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" focusable="false"><rect x="2" y="2" width="20" height="20" rx="4" fill="#0a66c2"/><circle cx="7.4" cy="7.6" r="1.6" fill="#fff"/><path d="M6 10.2h2.8V18H6zM10.6 10.2h2.7v1.1c.4-.7 1.3-1.3 2.6-1.3 2.4 0 2.9 1.6 2.9 3.6V18H16v-3.9c0-.9 0-2.1-1.3-2.1s-1.5 1-1.5 2V18h-2.6z" fill="#fff"/></svg></i>'+esc(c.linkedin),'ghost')}
      </div>
      <form class="cform rv" id="cform" style="--d:300" novalidate>
        <h3>${esc(c.form.title)}</h3>
        <input id="f-gotcha" name="_gotcha" tabindex="-1" autocomplete="off" aria-hidden="true" class="hp">
        <div class="fg">
          <label><span>${esc(c.form.name)}</span><input id="f-name" name="name" autocomplete="name" required></label>
          <label><span>${esc(c.form.role)}</span><input id="f-role" name="role" autocomplete="organization-title"></label>
          <label class="wide"><span>${esc(c.form.hours)} <em>${esc(c.form.hoursHint)}</em></span><input id="f-hours" name="hours" inputmode="numeric" pattern="[0-9]*" maxlength="4"></label>
          <label class="wide"><span>${esc(c.form.project)}</span><textarea id="f-project" name="project" rows="3"></textarea></label>
          <label><span>${esc(c.form.phone)}</span><input id="f-phone" name="phone" type="tel" autocomplete="tel" dir="ltr"></label>
          <label><span>${esc(c.form.email)}</span><input id="f-email" name="email" type="email" autocomplete="email" dir="ltr"></label>
        </div>
        <div class="fsend"><button class="btn light" type="submit"><span id="f-label">${esc(c.form.send)}</span><span class="ar">${t.dir=='rtl'?'←':'→'}</span></button><p class="fmsg" id="f-msg" role="status" aria-live="polite"></p></div>
      </form></div><figure class="cover rv" style="--d:200">${media('cta')}<figcaption><span>${esc(c.cover)}</span><b>${esc(t.hero.cta)}</b></figcaption></figure></div></section>
    <footer class="ftr"><div class="wrap"><span>${esc(t.brand)} · ${esc(c.foot)}</span><span>${esc(t.footNote)}</span><a href="${link('accessibility.html')}">${esc(t.a11y.footLink)}</a></div></footer>`}

  function dur(h){return lang=='he'?({0.5:'חצי שעה',1:'שעה',1.5:'שעה וחצי',2:'שעתיים'}[h]||h+' שעות'):(h==1?'1 hour':h+' hours')}
  function homePage(t){const h=t.hero,how=t.how,r=t.real,cs=t.cases;
    const words=h.title.split(' ').map((w,i)=>`<span class="w" style="--i:${i}">${esc(w)}</span>`).join(' ');
    const realCard=(it,i)=>`<article class="rc ${i==0?'big':'side'} rv" style="--d:${i*110}">
        <div class="top"><b>${esc(r.label)} · ${esc(it.who)}</b><span>${esc(it.when)}</span></div>
        ${i==0?`<div class="fig" data-fig="${esc(it.fig)}">${esc(it.fig)} <small>${esc(it.figLabel)}</small></div><h3>${esc(it.title)}</h3><p>${esc(it.text)}</p>${bgw(14)}`
          :`<div class="fig" data-fig="${esc(it.fig)}">${esc(it.fig)}</div><div class="body"><h3>${esc(it.title)}</h3><p>${esc(it.text)}</p></div>`}
        <div class="src">${esc(r.source)}: <a href="${esc(it.url)}" target="_blank" rel="noopener">${esc(it.src)}</a></div></article>`;
    const max=6;
    return header(t)+`<main id="main" tabindex="-1">
    <section class="hero" id="hero"><div class="glow" aria-hidden="true"></div><div class="wrap">
      ${h.kicker?`<div class="eyebrow rv">${esc(h.kicker)}</div>`:''}
      <h1 class="split" id="h1"><span class="hl">${words}</span></h1>
      <p class="sub rv" style="--d:500"><span class="hl hl2">${esc(h.sub)}</span></p><p class="line rv" style="--d:620">${esc(h.line)}</p>${h.typed?`<p class="typed rv" style="--d:700"><span>${esc(h.typedLead)}</span> <b id="typed" data-words="${esc(JSON.stringify(h.typed))}"></b><i class="caret" aria-hidden="true"></i></p>`:''}
      <div class="acts rv" style="--d:760"><a class="btn light" href="#contact">${esc(h.cta)} ${AR}</a>${h.ctaNote?`<span class="note">${esc(h.ctaNote)}</span>`:''}</div>
    </div></section>

    <nav class="jump" aria-label="${esc(t.jump.title)}"><div class="wrap"><h2 class="jt rv">${esc(t.jump.title)}</h2><div class="jgrid">${t.jump.items.map((j,i)=>`<a class="jtile rv${j[3]?' hot':''}" style="--d:${i*70}" href="${j[0]=='about'?link('about.html'):'#'+j[0]}" data-jump="${j[0]}"><b>${esc(j[1])}</b><span>${esc(j[2])}</span><i aria-hidden="true">${lang=='he'?'&larr;':'&rarr;'}</i></a>`).join('')}</div></div></nav>

    <section class="intro sec"><div class="wrap">
      <div class="rv"><span class="eyebrow">${esc(t.aboutTeaser.title)}</span><h2>${esc(t.brand)}</h2></div>
      <div class="rv" style="--d:150">${h.intro.map(p=>`<p>${esc(p)}</p>`).join('')}</div>
    </div></section>

    <section class="sec" id="work" data-fold><div class="wrap">
      <div class="sec-head"><h2 class="rv">${esc(t.pillars.title)}</h2></div>
      <div class="cards">${t.pillars.items.map((p,i)=>`<article class="card rv" style="--d:${i*120}"><div class="img">${media('p'+i,p[0])}</div>
        <span class="eyebrow">0${i+1}</span><h3>${esc(p[0])}</h3><p>${esc(p[1])}</p></article>`).join('')}</div>
    </div></section>

    <section class="sec hours" id="hours" data-fold><div class="wrap">
      <div class="ruler rv" id="ruler">${bgw(33)}<h2>${esc(how.rulerTitle)}</h2><p class="rs">${esc(how.rulerSub)}</p>
        <div class="hrs"><span class="clock" aria-hidden="true"><b id="clock">0:00</b><small>${lang=='he'?'שעות':'hours'}</small></span><div class="hgrid">${[1,2,3,4,5,6].map(n=>`<span style="--n:${n}"><b>${n}</b>${lang=='he'?'שעה':'hour'}</span>`).join('')}</div></div>
        ${how.ruler.map((row,ri)=>{let i=0,at=0;return `<div class="rrow ex-row" data-p="${ri}" role="button" tabindex="0" title="${esc(t.builder.copy)}"><span class="who">${esc(row[0])}<em>${esc(t.builder.copy)} ↓</em></span><div class="bar">${row[1].map(sg=>`<span class="seg ${sg[0]}" style="grid-column:span ${Math.round(sg[1]*2)};--i:${i++};--at:${(at+=sg[1])-sg[1]};--len:${sg[1]}"><b>${esc(sg[2])}</b><small>${esc(dur(sg[1]))}</small></span>`).join('')}</div></div>`}).join('')}
        <div class="total"><span></span><div class="brace"><span>${lang=='he'?'סה״כ 6 שעות':'6 hours in total'}</span></div></div>
        <div class="mine-head"><p class="rn">${esc(t.builder.mix)}</p><button class="pre clr" id="b-clear">${esc(t.builder.clear)}</button></div>
        <div class="rrow mine"><span class="who">${esc(t.builder.mine)}<span class="mclock"><b id="mclock">0:00</b> ${esc(t.builder.of)}</span></span><div class="track" id="track"></div></div>
        <div class="palette"><span>${esc(t.builder.add)}:</span>${t.builder.blocks.map((b,i)=>`<button class="pal ${b[1]}" data-b="${i}"><i>+</i>${esc(b[0])}<small>${esc(dur(b[2]))}</small></button>`).join('')}</div>
        <p class="b-hint">${esc(t.builder.fromEx)} ${esc(t.builder.hint)}</p>
        <div class="b-send" id="b-send"><p>${esc(t.builder.send)}</p><div><a class="btn light" id="b-wa" target="_blank" rel="noopener">${esc(t.builder.wa)} ${AR}</a><button class="btn ghost" id="b-form">${esc(t.builder.form)}</button></div></div></div>
    </div></section>

    <section class="sec" id="build"><div class="wrap">
      <div class="sec-head"><div><h2 class="rv">${esc(cs.title)}</h2><p class="lead rv" style="--d:100">${esc(cs.sub)}</p></div>
        <div class="strip-nav rv"><button data-dir="-1" aria-label="prev">&rarr;</button><button data-dir="1" aria-label="next">&larr;</button></div></div>
      <div class="strip" id="strip">${cs.items.slice(0,max).map((c,i)=>`<article class="ex"><div class="img">${media('ex'+i,c[0])}</div><div class="in">
        <span class="tag">${esc(cs.label)}</span><h3>${esc(c[0])}</h3>
        <dl><div><dt>${esc(cs.labels[0])}</dt><dd>${esc(c[1])}</dd></div><div><dt>${esc(cs.labels[1])}</dt><dd>${esc(c[2])}</dd></div><div><dt>${esc(cs.labels[2])}</dt><dd>${esc(c[3])}</dd></div></dl>
      </div></article>`).join('')}<article class="ex more"><div class="in"><span class="tag">${esc(cs.label)}</span><h3>${esc(cs.more.title)}</h3><p>${esc(cs.more.text)}</p><a class="lnk" href="#contact">${esc(cs.more.cta)} ${AR}</a></div></article></div>
    </div></section>

    <section class="real sec" id="real" data-fold><div class="wrap">
      <div class="sec-head"><div><h2 class="rv">${esc(r.title)}</h2><p class="lead rv" style="--d:100">${esc(r.sub)}</p></div></div>
      <div class="real-grid">${r.items.map(realCard).join('')}</div>
    </div></section>

    <section class="how sec" id="how" data-fold><div class="wrap">
      <div class="sec-head"><div><h2 class="rv">${esc(how.title)}</h2><p class="lead rv" style="--d:100">${esc(how.sub)}</p></div></div>
      <div class="grid">${how.steps.map((s,i)=>`<div class="step rv" style="--d:${i*120}"><span class="n">0${i+1}</span><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p></div>`).join('')}</div>
    </div></section>

    <section class="reasons sec" data-fold><div class="wrap">
      <div class="img rv">${media('reasons')}</div>
      <div><h2 class="rv">${esc(t.promise.title)}</h2><ol>${t.promise.items.map((p,i)=>`<li class="rv" style="--d:${i*120}">${esc(p)}</li>`).join('')}</ol>
      <p class="wink rv" style="--d:400"><i aria-hidden="true">&#9786;</i><span>${esc(t.wink)}</span></p></div>
    </div></section>


    <section class="sec"><div class="wrap"><div class="teaser rv">
      <div class="txt"><span class="eyebrow">${esc(t.nav.about)}</span><h2>${esc(t.aboutTeaser.title)}</h2><p class="lead">${esc(t.aboutTeaser.text)}</p>
      <a class="lnk" href="${link('about.html')}">${esc(t.aboutTeaser.link)} ${AR}</a></div><div class="img">${media('teaser')}</div></div></div></section>

    <section class="faq sec" id="faq" style="padding-top:0" data-fold><div class="wrap">
      <div><h2 class="rv">${esc(t.faq.title)}</h2><p class="lead rv" style="--d:100">${esc(t.faq.sub)}</p></div>
      <div>${t.faq.items.map((f,i)=>`<details class="qa rv" style="--d:${Math.min(i,5)*60}"${i==0?' open':''}><summary>${esc(f[0])}<span class="pm"></span></summary><div class="ans">${esc(f[1])}</div></details>`).join('')}</div>
    </div></section>
    </main>`+contact(t)+mbar(t)}

  function mbar(t){const C=SITE.contact,B=t.jump.bar,ph=(C.phone||'').replace(/\D/g,''),wa=ph?'https://wa.me/'+ph.replace(/^0/,'972'):'';
    return `<div class="mbar" id="mbar"><a class="mb-cta" href="#contact">${esc(B.cta)}</a>${wa?`<a class="mb-ic wa" href="${wa}" target="_blank" rel="noopener" aria-label="${esc(B.wa)}"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.4-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.2c0-.1-.2-.2-.4-.3z"/></svg></a>`:''}${ph?`<a class="mb-ic" href="tel:${ph}" aria-label="${esc(B.call)}"><svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true" focusable="false"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/></svg></a>`:''}</div>`}
  function wireFold(){const J=SITE[lang].jump,mq=matchMedia('(max-width:760px)'),secs=[...document.querySelectorAll('section[data-fold]')];if(!secs.length)return;
    const open=JSON.parse(sessionStorage.getItem('fold')||'{}');
    secs.forEach((s,i)=>{const id=s.id||'f'+i,w=s.querySelector('.wrap');w.id=w.id||'fw-'+id;
      const b=document.createElement('button');b.type='button';b.className='fold-btn';b.setAttribute('aria-controls',w.id);s.appendChild(b);
      const set=o=>{s.classList.toggle('folded',mq.matches&&!o);b.hidden=!mq.matches;b.setAttribute('aria-expanded',String(!!o||!mq.matches));
        b.innerHTML=`<span>${esc(o?J.less:J.more)}</span><i aria-hidden="true">${o?'&uarr;':'&darr;'}</i>`};
      s._fold=o=>{open[id]=o;try{sessionStorage.setItem('fold',JSON.stringify(open))}catch(e){}set(o)};
      b.onclick=()=>{const o=!s.classList.contains('folded');s._fold(!o);if(o)s.scrollIntoView({behavior:STILL()?'auto':'smooth',block:'start'})};
      s.addEventListener('focusin',e=>{if(s.classList.contains('folded')&&e.target!==b)s._fold(true)});
      set(!!open[id]);mq.addEventListener('change',()=>set(!!open[id]))});
    const go=h=>{const s=h&&h.length>1&&document.getElementById(h.slice(1));const sec=s&&s.closest('section[data-fold]');if(sec&&sec.classList.contains('folded'))sec._fold(true)};
    document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',()=>go(a.getAttribute('href'))));
    addEventListener('hashchange',()=>go(location.hash));if(location.hash){go(location.hash);setTimeout(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView(),60)}
    const bar=document.getElementById('mbar'),ct=document.getElementById('contact');
    if(bar&&ct){let past=false;new IntersectionObserver(es=>es.forEach(x=>bar.classList.toggle('away',x.isIntersecting)),{threshold:.05}).observe(ct);
      const onS=()=>{const p=scrollY>innerHeight*.6;if(p!==past){past=p;bar.classList.toggle('on',p);document.documentElement.classList.toggle('has-mbar',p)}};onS();addEventListener('scroll',onS,{passive:true})}}
  function toolLogo(n){const I=(SITE.toolIcons||{})[n],M=(SITE.toolMono||{})[n];
    const P=(SITE.toolImgs||{})[n];if(P)return `<img class="tl img${n=='Runway'?' inv':''}" src="${esc(P)}" width="18" height="18" alt="">`;
    if(I)return `<svg class="tl" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path d="${I.d}" fill="${I.c||'currentColor'}"/></svg>`;
    if(M)return `<span class="tl mono" aria-hidden="true"${M[1]?` style="background:${M[1]};color:#fff"`:''}>${esc(M[0])}</span>`;return ''}
  function aboutPage(t){const a=t.about;
    return header(t)+`<main id="main" tabindex="-1">
    <section class="ahero"><div class="wrap">
      <div><span class="eyebrow rv">${esc(t.nav.about)}</span><h1 class="rv" style="--d:80">${esc(t.brand)}</h1>
        <p class="intro-l rv" style="--d:180">${esc(a.intro)}</p><div class="bio rv" style="--d:280">${a.bio.map(p=>`<p>${esc(p)}</p>`).join('')}</div></div>
      ${IMG.portrait?`<div class="portrait rv" style="--d:200">${media('portrait')}</div>`:''}
    </div></section>
    <section class="sec edu"><div class="wrap"><h2 class="rv" style="margin-bottom:36px">${esc(a.eduTitle||a.degreeTitle)}</h2>
      <div class="deg2">${a.degrees.map((d,i)=>`<div class="dg rv" style="--d:${i*120}"><span class="ic"><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" focusable="false"><path d="M12 4 2 9l10 5 10-5-10-5zM6 11.2V16c0 1.3 2.7 3 6 3s6-1.7 6-3v-4.8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M22 9v5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></span><div><small>${esc(a.degreeLabel)}</small><h3>${esc(d[0])}</h3>${d[1]?`<span class="dg-org">${esc(d[1])}</span>`:''}${d[2]?`<p>${esc(d[2])}</p>`:''}</div></div>`).join('')}</div>
      ${a.gallery?`<h3 class="gal-title rv">${esc(a.gallery.title)}</h3><p class="gal-hint rv">${esc(a.gallery.hint)}</p>
      <ul class="gal">${(()=>{let k=0;return a.gallery.items.map((g,i)=>{const date=g[3].includes('-')?g[3].split('-').reverse().join('.'):g[3];
        const top=g[0]?`<button class="gal-open" data-i="${k++}" aria-label="${esc(a.gallery.open)}: ${esc(g[1])}"><img src="${esc(g[0])}" alt="${esc(a.gallery.alt+g[1])}" loading="lazy"></button>`
          :`<div class="gal-noimg" aria-hidden="true"><span>${esc(g[2].split(' · ')[0])}</span></div>`;
        return `<li class="rv" style="--d:${(i%3)*90}">${top}<div class="gal-cap"><b>${esc(g[1])}</b><span>${esc(g[2])} · ${esc(date)}</span>${g[5]?`<p class="gal-desc">${esc(g[5])}</p>`:''}${g[4]?`<a href="${esc(g[4])}" target="_blank" rel="noopener">${esc(a.gallery.verify)} ↗</a>`:''}</div></li>`}).join('')})()}</ul>
      <dialog class="lb" id="lb" aria-label="${esc(a.gallery.title)}"><button class="lb-x" data-lb="x" aria-label="${esc(a.gallery.close)}">&times;</button>
        <button class="lb-nav lb-prev" data-lb="-1" aria-label="${esc(a.gallery.prev)}">&rsaquo;</button><figure><img id="lb-img" alt=""><figcaption id="lb-cap"></figcaption></figure><button class="lb-nav lb-next" data-lb="1" aria-label="${esc(a.gallery.next)}">&lsaquo;</button></dialog>`:''}</div></section>
    <section class="sec"><div class="wrap two">
      <div class="rv"><h2>${esc(a.expTitle)}</h2>${a.exp.map(e=>`<div class="cert" style="border-top:1px solid var(--line)"><b>${esc(e[0])}</b><span>${esc(e[1])}</span></div>`).join('')}</div>
      <div class="rv" style="--d:120"><h2>${esc(a.specTitle)}</h2><div class="tags">${a.spec.map(s=>`<span>${esc(s)}</span>`).join('')}</div>
        <h2 style="margin-top:48px">${esc(a.toolsTitle)}</h2><div class="tags tools">${a.tools.map(s=>{const u=(SITE.toolLinks||{})[s];return u?`<a href="${esc(u)}" target="_blank" rel="noopener" aria-label="${esc(s)} (${esc(a.newTab)})" dir="ltr">${toolLogo(s)}${esc(s)}<i aria-hidden="true">↗</i></a>`:`<span>${esc(s)}</span>`}).join('')}</div></div>
    </div><div class="wrap" style="margin-top:56px"><a class="lnk" href="${link('index.html')}">${esc(a.back)} ${AR}</a></div></section>
    </main>`+contact(t)}

  function a11yPage(t){const P=t.a11y.page,C=SITE.contact,ph=(C.phone||'').replace(/\D/g,'');
    const block=b=>Array.isArray(b)?`<ul>${b.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:`<p>${esc(b)}</p>`;
    return header(t)+`<main id="main" tabindex="-1"><section class="sec a11y-page"><div class="wrap narrow">
      <h1 class="rv">${esc(P.title)}</h1><p class="upd rv" style="--d:80">${esc(P.updated)}</p><p class="lead rv" style="--d:140">${esc(P.intro)}</p>
      ${P.sections.map(x=>`<h2>${esc(x[0])}</h2>${block(x[1])}`).join('')}
      <div class="a11y-contact"><h2>${esc(P.contactTitle)}</h2><p>${esc(P.contactText)}</p>
        <dl><div><dt>${esc(P.coord)}</dt><dd>${esc(P.name)}</dd></div>
        <div><dt>${esc(P.phone)}</dt><dd><a href="tel:+972${ph.replace(/^0/,'')}" dir="ltr">${esc(C.phone)}</a></dd></div>
        <div><dt>${esc(P.email)}</dt><dd><a href="mailto:${esc(C.email)}" dir="ltr">${esc(C.email)}</a></dd></div></dl></div>
      <p style="margin-top:48px"><a class="lnk" href="${link('index.html')}">${esc(P.back)} ${AR}</a></p>
    </div></section></main>
    <footer class="ftr"><div class="wrap"><span>${esc(t.brand)} · ${esc(t.contact.foot)}</span><span>${esc(t.footNote)}</span><a href="${link('accessibility.html')}" aria-current="page">${esc(t.a11y.footLink)}</a></div></footer>`}

  function wireA11y(){const btn=document.getElementById('a11y-btn'),pn=document.getElementById('a11y-panel');if(!btn||!pn)return;
    const open=v=>{pn.hidden=!v;btn.setAttribute('aria-expanded',v);if(v)pn.querySelector('button').focus();else if(pn.contains(document.activeElement)||v===false)btn.focus()};
    btn.onclick=()=>open(pn.hidden);document.getElementById('a11y-x').onclick=()=>open(false);
    pn.addEventListener('keydown',e=>{if(e.key=='Escape'){e.stopPropagation();open(false)}});
    document.addEventListener('pointerdown',e=>{if(!pn.hidden&&!pn.contains(e.target)&&!btn.contains(e.target)){pn.hidden=true;btn.setAttribute('aria-expanded',false)}});
    pn.querySelectorAll('[data-sz]').forEach(b=>b.onclick=()=>{A11Y.size=Math.max(0,Math.min(3,(A11Y.size|0)+(+b.dataset.sz)));applyA11y();
      document.getElementById('a11y-sz').textContent=Math.round([1,1.12,1.25,1.4][A11Y.size]*100)+'%'});
    pn.querySelectorAll('.a11y-opt').forEach(b=>b.onclick=()=>{const k=b.dataset.k;A11Y[k]=!A11Y[k];b.setAttribute('aria-pressed',!!A11Y[k]);applyA11y();if(k=='still')clearTimeout(typed.t),A11Y.still||typed()});
    document.getElementById('a11y-reset').onclick=()=>{Object.keys(A11Y).forEach(k=>delete A11Y[k]);applyA11y();
      pn.querySelectorAll('.a11y-opt').forEach(b=>b.setAttribute('aria-pressed','false'));document.getElementById('a11y-sz').textContent='100%';typed()}}

  function wireTheme(){const b=document.getElementById('theme-btn');if(!b)return;
    b.onclick=()=>{const go=()=>{THEME=THEME=='dark'?'light':'dark';applyTheme();const t=SITE[lang].theme,l=THEME=='dark'?t.toLight:t.toDark;b.setAttribute('aria-pressed',THEME=='dark');b.setAttribute('aria-label',l);b.title=l};
      if(document.startViewTransition&&!STILL())document.startViewTransition(go);else go()}}
  function wireGallery(){const lb=document.getElementById('lb');if(!lb)return;const G=SITE[lang].about.gallery.items.filter(g=>g[0]),A=SITE[lang].about.gallery;let i=0,from=null;
    const show=n=>{i=(n+G.length)%G.length;const g=G[i];const im=document.getElementById('lb-img');im.src=g[0];im.alt=A.alt+g[1];document.getElementById('lb-cap').textContent=g[1]+' · '+g[2]};
    document.querySelectorAll('.gal-open').forEach(b=>b.onclick=()=>{from=b;show(+b.dataset.i);lb.showModal()});
    lb.addEventListener('click',e=>{const d=e.target.closest('[data-lb]');if(d){d.dataset.lb=='x'?lb.close():show(i+(+d.dataset.lb)*(document.dir=='rtl'?-1:1))}else if(e.target==lb)lb.close()});
    lb.addEventListener('keydown',e=>{if(e.key=='ArrowLeft'||e.key=='ArrowRight'){e.preventDefault();show(i+((e.key=='ArrowRight')==(document.dir=='rtl')?-1:1))}});
    lb.addEventListener('close',()=>{if(from)from.focus()})}
  function wire(){wireA11y();wireTheme();wireGallery();wireFold();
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
    wireContact();motion(io);advisor();
    const st=document.getElementById('strip');
    document.querySelectorAll('.strip-nav button').forEach(b=>b.onclick=()=>{const d=+b.dataset.dir*(document.dir=='rtl'?-1:1);st.scrollBy({left:d*st.clientWidth*.8,behavior:'smooth'})});
  }
  const CHAT='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M4 4h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9l-5 4v-4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm3 6.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm5 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm5 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z"/></svg>';
  function advisorShell(t){const A=t.advisor;if(!A)return'';
    return `<div class="adv" id="adv"><div class="adv-teaser" id="adv-teaser" hidden><button class="x" id="adv-tx" aria-label="${esc(A.close)}">×</button><p>${esc(A.teaser)}</p></div>
      <button class="adv-launch" id="adv-launch" aria-expanded="false" aria-controls="adv-panel" aria-label="${esc(A.launch)}">${CHAT}<span>${esc(A.launch)}</span></button>
      <section class="adv-panel" id="adv-panel" role="dialog" aria-label="${esc(A.title)}" hidden>
        <header><div class="av">${CHAT}</div><div><b>${esc(A.title)}</b><small>${esc(A.sub)}</small></div><button class="x" id="adv-x" aria-label="${esc(A.close)}">×</button></header>
        <div class="adv-log" id="adv-log" aria-live="polite"></div><div class="adv-opts" id="adv-opts"></div></section></div>`}
  function advisor(){const t=SITE[lang],A=t.advisor,C=SITE.contact;if(!A)return;const $=id=>document.getElementById(id);
    const panel=$('adv-panel'),log=$('adv-log'),opts=$('adv-opts'),launch=$('adv-launch'),teaser=$('adv-teaser');let started=false,ans={},timers=[];
    const later=(f,ms)=>timers.push(setTimeout(f,ms));
    const bot=(html,cls='')=>{const typing=document.createElement('div');typing.className='msg bot typing';typing.innerHTML='<i></i><i></i><i></i>';log.appendChild(typing);log.scrollTop=log.scrollHeight;
      return new Promise(r=>later(()=>{typing.className='msg bot '+cls;typing.innerHTML=html;log.scrollTop=log.scrollHeight;r()},650))};
    const me=txt=>{const m=document.createElement('div');m.className='msg me';m.textContent=txt;log.appendChild(m);log.scrollTop=log.scrollHeight};
    const ask=(list,key,next)=>{opts.innerHTML=list.map((o,i)=>`<button class="chip" data-i="${i}" style="--k:${i}">${esc(o)}</button>`).join('');
      opts.querySelectorAll('.chip').forEach(b=>b.onclick=()=>{ans[key]=+b.dataset.i;opts.innerHTML='';me(list[ans[key]]);next()})};
    const run=async()=>{log.innerHTML='';opts.innerHTML='';ans={};
      await bot(esc(A.hi));await bot(esc(A.q1));ask(A.who,'who',async()=>{await bot(esc(A.q2));ask(A.pain,'pain',async()=>{await bot(esc(A.q3));ask(A.how,'how',result)})})};
    const pick=()=>{const {who,pain,how}=ans,group=who>=2;
      const CASE=[0,4,5,2,who==0?3:1,[3,0,4,2][who]][pain];
      const PIL=pain==5?[0,2,1][how]:[0,1,1,2,0][pain];
      const FMT=pain==5?3:how==0?2:how==1?(group?0:1):(group?0:2);return{c:t.cases.items[CASE],p:(A.services||t.pillars.items)[PIL],f:t.how.formats[FMT]}};
    const result=async()=>{await bot(esc(A.thinking));const {c,p,f}=pick();
      await bot(`<b class="rt">${esc(A.resTitle)}</b>
        <div class="rcard"><span class="lbl">${esc(A.service)}</span><h4>${esc(p[0])}</h4><p>${esc(p[1])}</p></div>
        <div class="rcard"><span class="lbl">${esc(A.format)}</span><h4>${esc(f[0])} <em>· ${esc(f[2])}</em></h4><p>${esc(f[3])}</p></div>
        <div class="rcard ex"><span class="lbl">${esc(A.example)}</span><h4>${esc(c[0])}</h4><p><b>${esc(A.build)}:</b> ${esc(c[2])}</p><p><b>${esc(A.keep)}:</b> ${esc(c[3])}</p></div>
        <small class="nt">${esc(A.note)}</small>`,'res');
      const sum=`${A.summary}\n${A.q1} ${A.who[ans.who]}\n${A.q2} ${A.pain[ans.pain]}\n${A.q3} ${A.how[ans.how]}\n→ ${p[0]} · ${f[0]}`;
      const ph=(C.phone||'').replace(/\D/g,'').replace(/^0/,'972');
      await bot(esc(A.next));
      opts.innerHTML=`${ph?`<a class="chip go wa" href="https://wa.me/${ph}?text=${encodeURIComponent(sum)}" target="_blank" rel="noopener">${esc(A.wa)}</a>`:''}<button class="chip go" id="adv-form">${esc(A.form)}</button><button class="chip ghost" id="adv-re">${esc(A.restart)}</button>`;
      $('adv-re').onclick=run;
      $('adv-form').onclick=()=>{close();const pr=$('f-project');if(pr){pr.value=sum;pr.dispatchEvent(new Event('input',{bubbles:true}))}
        const fm=$('cform');if(fm){fm.scrollIntoView({behavior:'smooth',block:'center'});setTimeout(()=>$('f-name')?.focus({preventScroll:true}),700)}else location.href=link('index.html','#contact')}};
    const open=()=>{panel.hidden=false;requestAnimationFrame(()=>panel.classList.add('on'));launch.setAttribute('aria-expanded','true');launch.classList.add('on');teaser.hidden=true;LS.set('advSeen','1');
      if(!started){started=true;run()}};
    const close=()=>{panel.classList.remove('on');launch.setAttribute('aria-expanded','false');launch.classList.remove('on');setTimeout(()=>{if(!panel.classList.contains('on'))panel.hidden=true},300)};
    launch.onclick=()=>panel.classList.contains('on')?close():open();$('adv-x').onclick=close;
    addEventListener('keydown',e=>{if(e.key=='Escape'&&panel.classList.contains('on'))close()});
    $('adv-tx').onclick=e=>{e.stopPropagation();teaser.hidden=true;LS.set('advSeen','1')};teaser.onclick=open;
    if(!LS.get('advSeen'))later(()=>{if(panel.classList.contains('on'))return;teaser.hidden=false;
      later(()=>{teaser.classList.add('bye');later(()=>{teaser.hidden=true;teaser.classList.remove('bye')},450)},6500)},7000);
    const box=document.getElementById('adv'),fm=document.getElementById('cform');
    if(fm)new IntersectionObserver(es=>{const v=es[0].isIntersecting&&!panel.classList.contains('on');box.classList.toggle('away',v);if(v)teaser.hidden=true},{threshold:.15}).observe(fm);
  }
  function builder(){const t=SITE[lang],B=t.builder,how=t.how,$=id=>document.getElementById(id),trk=$('track'),R=$('ruler');if(!trk)return;
    let plan=[],uid=0,auto=true,shown=0,cyc=null;const KEY='plan6';
    const kindOf=l=>{const b=B.blocks.find(x=>x[0]==l);return b?b[1]:null};
    const total=()=>plan.reduce((a,b)=>a+b.h,0);
    const fmt=h=>Math.floor(h)+':'+(h%1?'30':'00');
    const clock=to=>{const el=$('mclock'),from=shown,t0=performance.now(),D=700;shown=to;
      const s=n=>{const p=Math.min(1,(n-t0)/D),v=from+(to-from)*(1-Math.pow(1-p,3)),m=Math.round(v*60);el.textContent=Math.floor(m/60)+':'+String(m%60).padStart(2,'0');if(p<1)requestAnimationFrame(s)};requestAnimationFrame(s);
      R.classList.toggle('full',to>=6)};
    const save=()=>{if(!auto)LS.set(KEY,JSON.stringify(plan.map(b=>[b.l,b.k,b.h])))};
    const draw=(mode)=>{let at=0;
      trk.innerHTML=plan.map((b,i)=>{const html=`<div class="blk ${b.k} ${mode=='fill'?'fill':''} ${b.fresh?'fresh':''}" data-i="${i}" style="--n:${Math.round(b.h*2)};--at:${at};--len:${b.h};view-transition-name:blk${b.id}" tabindex="0">
          <b>${esc(b.l)}</b><small>${esc(dur(b.h))}</small>
          <span class="ctl"><button data-a="-" aria-label="${esc(B.less)}">−</button><button data-a="+" aria-label="${esc(B.more)}">+</button><button data-a="x" aria-label="${esc(B.remove)}">×</button></span></div>`;at+=b.h;b.fresh=false;return html}).join('')+
        (total()<6?`<div class="slot" style="--n:${Math.round((6-total())*2)}">${plan.length?`+ ${esc(fmt(6-total()))} ${esc(B.free)}`:esc(B.empty)}</div>`:'');
      clock(total());
      const sum=`${B.plan}\n`+plan.map(b=>`• ${b.l} – ${dur(b.h)}`).join('\n')+`\n= ${fmt(total())} / 6:00`;
      const ph=(SITE.contact.phone||'').replace(/\D/g,'').replace(/^0/,'972');$('b-wa').href=`https://wa.me/${ph}?text=${encodeURIComponent(sum)}`;$('b-send').dataset.sum=sum;
      $('b-send').classList.toggle('on',plan.length>0);save()};
    const update=(fn,mode)=>{const go=()=>{fn();draw(mode)};if(document.startViewTransition&&mode!='fill'&&!STILL())document.startViewTransition(go);else go()};
    const load=i=>{const row=how.ruler[i];update(()=>{plan=row[1].map(sg=>({id:++uid,l:sg[2],k:sg[0],h:sg[1],fresh:true}))});document.querySelector('.rrow.mine')?.scrollIntoView({behavior:'smooth',block:'center'})};
    const stop=()=>{if(!auto)return;auto=false;clearInterval(cyc)};
    const add=bi=>{stop();const b=B.blocks[bi],left=6-total();if(left<.5){R.classList.add('shake');setTimeout(()=>R.classList.remove('shake'),450);toast(B.full);return}
      update(()=>{plan.push({id:++uid,l:b[0],k:b[1],h:Math.min(b[2],left),fresh:true})})};
    R.querySelectorAll('.ex-row').forEach(r=>{r.onclick=()=>load(+r.dataset.p);r.onkeydown=e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();load(+r.dataset.p)}}});
    $('b-clear').onclick=()=>{stop();update(()=>{plan=[]})};
    R.querySelectorAll('.pal').forEach(p=>p.onclick=()=>add(+p.dataset.b));
    trk.addEventListener('click',e=>{const btn=e.target.closest('button[data-a]');if(!btn)return;stop();const i=+btn.closest('.blk').dataset.i,b=plan[i],a=btn.dataset.a;
      if(a=='x')update(()=>plan.splice(i,1));
      else if(a=='-'){if(b.h>.5)update(()=>{b.h-=.5})}
      else{if(total()<6)update(()=>{b.h+=.5});else{toast(B.full)}}});
    // drag to reorder
    let drag=null;
    trk.addEventListener('pointerdown',e=>{const el=e.target.closest('.blk');if(!el||e.target.closest('button'))return;stop();drag={el,i:+el.dataset.i,x:e.clientX,y:e.clientY,on:false};el.setPointerCapture(e.pointerId)});
    trk.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(!drag.on&&Math.hypot(dx,dy)<6)return;drag.on=true;
      drag.el.classList.add('drag');drag.el.style.translate=`${dx}px ${dy}px`;
      const over=[...trk.querySelectorAll('.blk')].find(b=>{if(b==drag.el)return false;const r=b.getBoundingClientRect();return e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top-20&&e.clientY<=r.bottom+20});
      trk.querySelectorAll('.blk.tgt').forEach(b=>b.classList.remove('tgt'));if(over)over.classList.add('tgt');drag.to=over?+over.dataset.i:null});
    const end=()=>{if(!drag)return;const d=drag;drag=null;d.el.classList.remove('drag');d.el.style.translate='';
      if(d.on&&d.to!=null&&d.to!==d.i)update(()=>{const [m]=plan.splice(d.i,1);plan.splice(d.to,0,m)});else trk.querySelectorAll('.blk.tgt').forEach(b=>b.classList.remove('tgt'))};
    trk.addEventListener('pointerup',end);trk.addEventListener('pointercancel',end);
    trk.addEventListener('keydown',e=>{const el=e.target.closest('.blk');if(!el)return;const i=+el.dataset.i;
      if(e.key=='Delete'||e.key=='Backspace'){stop();update(()=>plan.splice(i,1))}
      else if(e.key=='ArrowLeft'||e.key=='ArrowRight'){stop();const dir=(e.key=='ArrowLeft')==(document.dir=='rtl')?1:-1,j=i+dir;if(j>=0&&j<plan.length){update(()=>{[plan[i],plan[j]]=[plan[j],plan[i]]});setTimeout(()=>trk.querySelector(`.blk[data-i="${j}"]`)?.focus(),50)}}});
    $('b-form').onclick=()=>{const pr=$('f-project');if(pr){pr.value=$('b-send').dataset.sum;pr.dispatchEvent(new Event('input',{bubbles:true}))}
      const hr=$('f-hours');if(hr){hr.value=String(Math.ceil(total()));hr.dispatchEvent(new Event('input',{bubbles:true}))}$('cform')?.scrollIntoView({behavior:'smooth',block:'center'})};
    // start: saved plan, else a demo that cycles the examples until someone touches it
    let saved=null;try{saved=JSON.parse(LS.get(KEY)||'null')}catch(e){}
    const begin=()=>{auto=false;if(saved&&saved.length)plan=saved.map(([l,k,h])=>({id:++uid,l,k,h,fresh:true}));draw()};
    if(R.classList.contains('in'))begin();else{const o=new MutationObserver(()=>{if(R.classList.contains('in')){o.disconnect();begin()}});o.observe(R,{attributes:true,attributeFilter:['class']})}
  }
  function toast(msg){let el=document.getElementById('toast');if(!el){el=document.createElement('div');el.id='toast';el.className='toast';document.body.appendChild(el)}
    el.textContent=msg;el.classList.add('on');clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove('on'),2200)}
  function wireContact(){const t=SITE[lang],c=t.contact,F=c.form,C=SITE.contact;
    const tb=document.getElementById('telbtn');if(tb)tb.addEventListener('click',()=>{try{navigator.clipboard.writeText(C.phone).then(()=>toast(c.phoneCopied),()=>{})}catch(e){}});
    const f=document.getElementById('cform');if(!f)return;const $=id=>document.getElementById(id),msg=$('f-msg');
    $('f-hours').addEventListener('input',e=>{const v=e.target.value.replace(/\D/g,'');if(v!==e.target.value)e.target.value=v});
    const say=(html,cls)=>{msg.className='fmsg '+(cls||'');msg.innerHTML=html};
    f.addEventListener('submit',async e=>{e.preventDefault();
      const d={name:$('f-name').value.trim(),role:$('f-role').value.trim(),hours:$('f-hours').value.trim(),project:$('f-project').value.trim(),phone:$('f-phone').value.trim(),email:$('f-email').value.trim()};
      if(!d.name||!(d.phone||d.email)){say(esc(F.req),'bad');f.classList.add('shake');setTimeout(()=>f.classList.remove('shake'),500);return}
      const body=[[F.name,d.name],[F.role,d.role],[F.hours,d.hours],[F.project,d.project],[F.phone,d.phone],[F.email,d.email]].map(([k,v])=>k+': '+(v||'-')).join('\n');
      const btn=f.querySelector('button');btn.disabled=true;$('f-label').textContent=F.sending;
      const done=()=>{btn.disabled=false;$('f-label').textContent=F.send};
      const offSite=/(^|\.)claude\.(ai|site)$|claudeusercontent/.test(location.hostname);
      if(C.scriptEndpoint&&!offSite){let j=null;
        try{const r=await fetch(C.scriptEndpoint,{method:'POST',body:new URLSearchParams({name:d.name,role:d.role,hours:d.hours,project:d.project,phone:d.phone,email:d.email,lang,_gotcha:$('f-gotcha').value})});j=await r.json()}catch(x){j=null}
        if(j&&j.ok){say(esc(d.email?F.okMail:F.ok),'good');f.reset();done();return}
        if(j&&j.error=='missing'){say(esc(F.req),'bad');done();return}
        /* script unreachable: fall through to a ready email */}
      else if(C.formEndpoint&&!offSite){let r=null;
        try{r=await fetch(C.formEndpoint,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},
          body:JSON.stringify({_subject:F.subject+' · '+d.name,name:d.name,role:d.role,hours:d.hours,project:d.project,phone:d.phone,email:d.email,_gotcha:$('f-gotcha').value})})}catch(x){r=null}
        if(r&&r.ok){say(esc(F.ok),'good');f.reset();done();return}
        if(r){let m='';try{const j=await r.json();m=(j.errors||[]).map(x=>x.message).join(' ')}catch(x){}
          say(esc(m?m+' ':F.err)+(m?'':`<a href="mailto:${esc(C.email)}">${esc(C.email)}</a>`),'bad');done();return}
        /* network blocked: fall through to a ready email */}
      const url=`mailto:${C.email}?subject=${encodeURIComponent(F.subject+' · '+d.name)}&body=${encodeURIComponent(body)}`;
      const ph=(C.phone||'').replace(/\D/g,'').replace(/^0/,'972'),wa=ph?`https://wa.me/${ph}?text=${encodeURIComponent(F.subject+'\n\n'+body)}`:'';
      say(`${esc(F.fallback)}<span class="fopts">${wa?`<a class="fopt wa" href="${esc(wa)}" target="_blank" rel="noopener">${esc(F.viaWa)}</a>`:''}<a class="fopt" href="${esc(url)}" target="_blank" rel="noopener">${esc(F.viaMail)}</a><button type="button" class="fopt" id="f-copy">${esc(F.copy)}</button></span><small>${esc(F.noMail)}<b dir="ltr">${esc(C.email)}</b></small>`,'good');
      $('f-copy').onclick=()=>{try{navigator.clipboard.writeText(body).then(()=>{$('f-copy').textContent=F.copied},()=>{})}catch(x){}};
      done()});
  }
  function motion(io){const still=STILL();
    // auto-reveal headings, cards and rows that have no reveal yet, staggered among siblings
    document.querySelectorAll('main h2,.card,.ex,.faq details,.formats>*,.hgrid span,.rrow,.steps>*,.cform label').forEach(el=>{
      if(el.classList.contains('rv')||el.closest('.rv:not(.ruler)')&&!el.matches('.hgrid span,.rrow,.cform label'))return;
      const i=[...el.parentNode.children].indexOf(el);el.classList.add('rv','auto');el.style.setProperty('--d',Math.min(i,8)*90);io.observe(el)});
    // scroll progress + gentle parallax
    let bar=document.getElementById('prog');if(!bar){bar=document.createElement('div');bar.id='prog';bar.className='prog';document.body.appendChild(bar)}
    const par=[...document.querySelectorAll('.reasons .img img,.cover>img,.teaser .img img,.portrait img,.card .img img')];
    let tk=0;const tick=()=>{tk=0;const h=document.documentElement.scrollHeight-innerHeight;bar.style.transform=`scaleX(${h>0?scrollY/h:0})`;
      if(STILL())return;const H=innerHeight;par.forEach(im=>{const r=im.parentNode.getBoundingClientRect();if(r.bottom<0||r.top>H)return;const p=((r.top+r.height/2)-H/2)/H;im.style.setProperty('--py',(p*-28).toFixed(1)+'px')})};
    addEventListener('scroll',()=>{if(!tk){tk=1;requestAnimationFrame(tick)}},{passive:true});tick();
    typed();stripAuto();curtains();rulerClock();builder();if(!still){heroFx();tilt()}
    // magnetic buttons
    if(!still&&matchMedia('(hover:hover)').matches)document.querySelectorAll('.btn').forEach(b=>{
      b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.setProperty('--mx',((e.clientX-r.left)/r.width*100)+'%');b.style.translate=`${(e.clientX-r.left-r.width/2)/r.width*6}px ${(e.clientY-r.top-r.height/2)/r.height*6}px`});
      b.addEventListener('pointerleave',()=>{b.style.translate=''})});
  }
  function heroFx(){const hero=document.getElementById('hero');if(!hero||!matchMedia('(hover:hover)').matches)return;
    let tx=0,ty=0,x=0,y=0,raf=0;const media=hero.querySelector('.media');
    const loop=()=>{x+=(tx-x)*.06;y+=(ty-y)*.06;if(media)media.style.translate=`${x*-26}px ${y*-18}px`;hero.style.setProperty('--gx',(50+x*50)+'%');hero.style.setProperty('--gy',(50+y*50)+'%');
      raf=Math.abs(tx-x)+Math.abs(ty-y)>.001?requestAnimationFrame(loop):0};
    hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect();tx=(e.clientX-r.left)/r.width*2-1;ty=(e.clientY-r.top)/r.height*2-1;hero.classList.add('lit');if(!raf)raf=requestAnimationFrame(loop)});
    hero.addEventListener('pointerleave',()=>{tx=ty=0;hero.classList.remove('lit');if(!raf)raf=requestAnimationFrame(loop)})}
  function typed(){const el=document.getElementById('typed');if(!el)return;let W=[];try{W=JSON.parse(el.dataset.words)}catch(e){return}
    let w=0,c=0,del=false;clearTimeout(typed.t);
    if(A11Y.still){el.textContent=W[0];return}
    const step=()=>{if(!el.isConnected)return;if(A11Y.still){el.textContent=W[w];return}const word=W[w];c+=del?-1:1;el.textContent=word.slice(0,c);
      let d=del?32:70;if(!del&&c>=word.length){del=true;d=1700}else if(del&&c<=0){del=false;w=(w+1)%W.length;d=350}
      typed.t=setTimeout(step,d)};typed.t=setTimeout(step,1600)}
  function tilt(){if(!matchMedia('(hover:hover)').matches)return;
    document.querySelectorAll('.card,.ex,.rc').forEach(el=>{
      el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;
        el.style.setProperty('--rx',((.5-py)*9).toFixed(2)+'deg');el.style.setProperty('--ry',((px-.5)*11).toFixed(2)+'deg');
        el.style.setProperty('--sx',(px*100)+'%');el.style.setProperty('--sy',(py*100)+'%');el.classList.add('tilt')});
      el.addEventListener('pointerleave',()=>{el.classList.remove('tilt');el.style.setProperty('--rx','0deg');el.style.setProperty('--ry','0deg')})})}
  function stripAuto(){const st=document.getElementById('strip');if(!st)return;let hold=false,seen=false;clearInterval(stripAuto.t);
    const stop=()=>{hold=true},go=()=>{hold=false};
    ['pointerenter','focusin','touchstart','wheel'].forEach(ev=>st.addEventListener(ev,stop,{passive:true}));['pointerleave','focusout'].forEach(ev=>st.addEventListener(ev,go));
    new IntersectionObserver(es=>{seen=es[0].isIntersecting}).observe(st);
    stripAuto.t=setInterval(()=>{if(A11Y.still||hold||!seen||document.hidden||!st.isConnected)return;const rtl=document.dir=='rtl',card=st.firstElementChild;if(!card)return;
      const stepW=card.getBoundingClientRect().width+24,max=st.scrollWidth-st.clientWidth,pos=Math.abs(st.scrollLeft);
      if(pos>=max-8)st.scrollTo({left:0,behavior:'smooth'});else st.scrollBy({left:(rtl?-1:1)*stepW,behavior:'smooth'})},3800)}
  function curtains(){const secs=[...document.querySelectorAll('.curtain')];if(!secs.length)return;let tk=0;
    const f=()=>{tk=0;const H=innerHeight;secs.forEach(s=>{const r=s.getBoundingClientRect();const p=Math.min(1,Math.max(0,(H-r.top)/(H*.55)));s.style.setProperty('--cv',(1-p).toFixed(3))})};
    addEventListener('scroll',()=>{if(!tk){tk=1;requestAnimationFrame(f)}},{passive:true});addEventListener('resize',f);f()}
  function rulerClock(){const r=document.getElementById('ruler'),el=document.getElementById('clock');if(!r||!el)return;if(A11Y.still){el.textContent='6:00';r.classList.add('done');return}
    const run=()=>{const D=3600,t0=performance.now();const s=t=>{const p=Math.min(1,(t-t0-300)/D);if(p<0)return requestAnimationFrame(s);const m=Math.round(p*360);el.textContent=Math.floor(m/60)+':'+String(m%60).padStart(2,'0');if(p<1)requestAnimationFrame(s);else r.classList.add('done')};requestAnimationFrame(s)};
    if(r.classList.contains('in'))run();else{const o=new MutationObserver(()=>{if(r.classList.contains('in')){o.disconnect();run()}});o.observe(r,{attributes:true,attributeFilter:['class']})}}
  function count(el){if(el.dataset.done)return;el.dataset.done=1;const m=/^(\d+)(%?)$/.exec(el.dataset.fig);if(!m)return;
    const n=+m[1],node=el.firstChild,t0=performance.now();const step=t=>{const p=Math.min(1,(t-t0)/1400),v=Math.round(n*(1-Math.pow(1-p,3)));node.nodeValue=v+m[2]+' ';if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)}
  function render(keep){const t=SITE[lang];const y=scrollY;
    document.documentElement.lang=t.lang;document.documentElement.dir=t.dir;
    document.title=(page=='about'?t.about.title+' · ':page=='a11y'?t.a11y.page.title+' · ':'')+t.brand+(t.hero.kicker?' · '+t.hero.kicker:'');
    document.getElementById('app').innerHTML=(page=='about'?aboutPage(t):page=='a11y'?a11yPage(t):homePage(t))+advisorShell(t);wire();
    if(keep){scrollTo(0,y);document.querySelectorAll('.rv,.step,.ruler,.split').forEach(el=>{if(el.getBoundingClientRect().top<innerHeight)el.classList.add('in')})}}
  render();
})();
