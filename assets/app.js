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
  function media(slot,alt){const im=IMG[slot];if(im&&im.src)return `<img src="${esc(im.src)}" alt="${esc(alt||im.alt||'')}"${im.pos?` style="object-position:${esc(im.pos)}"`:''} loading="${slot=='hero'?'eager':'lazy'}">${im.by?`<span class="credit" dir="ltr">© ${esc(im.by)} · Unsplash</span>`:''}`;
    const WAVES={hero:11,contact:21,cta:17};return WAVES[slot]?art('waves',WAVES[slot]):''}
  const bgw=seed=>`<div class="bgw" aria-hidden="true">${art('waves',seed)}</div>`;
  const link=(p,hash)=>`${p}${lang!='he'?'?lang='+lang:''}${hash||''}`;
  const home=page=='home'?'':link('index.html');

  function header(t){const n=t.nav;
    return `${t.draft?`<div class="draft">${esc(t.draft)}</div>`:''}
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
    const b=(href,label,cls,extra='')=>href?`<a class="btn ${cls}" href="${esc(href)}" ${href.startsWith('http')||href.startsWith('tel:')?'target="_blank" rel="noopener"':''}${extra}>${label}</a>`:`<span class="btn ghost soon">${esc(label)} <em>· ${esc(c.soon)}</em></span>`;
    return `<section class="contact sec curtain" id="contact"><div class="art">${media('contact')}</div><div class="wrap cwrap"><div>
      <h2 class="rv">${esc(c.title)}</h2><p class="lead rv" style="--d:120">${esc(c.lead)}</p>
      <div class="cbtns rv" style="--d:220">
        ${b('mailto:'+C.email,esc(C.email),'light')}${b(wa,esc(c.whatsapp),'ghost')}${b(ph?'tel:+972'+ph.replace(/^0/,''):'',`${esc(c.phone)} <span class="num" dir="ltr">${esc(C.phone)}</span>`,'ghost',' id="telbtn"')}${b(C.linkedin,esc(c.linkedin),'ghost')}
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
    <footer class="ftr"><div class="wrap"><span>${esc(t.brand)} · ${esc(c.foot)}</span><span>${esc(t.footNote)}</span></div></footer>`}

  function homePage(t){const h=t.hero,how=t.how,r=t.real,cs=t.cases;
    const words=h.title.split(' ').map((w,i)=>`<span class="w" style="--i:${i}">${esc(w)}</span>`).join(' ');
    const realCard=(it,i)=>`<article class="rc ${i==0?'big':'side'} rv" style="--d:${i*110}">
        <div class="top"><b>${esc(r.label)} · ${esc(it.who)}</b><span>${esc(it.when)}</span></div>
        ${i==0?`<div class="fig" data-fig="${esc(it.fig)}">${esc(it.fig)} <small>${esc(it.figLabel)}</small></div><h3>${esc(it.title)}</h3><p>${esc(it.text)}</p>${bgw(14)}`
          :`<div class="fig" data-fig="${esc(it.fig)}">${esc(it.fig)}</div><div class="body"><h3>${esc(it.title)}</h3><p>${esc(it.text)}</p></div>`}
        <div class="src">${esc(r.source)}: <a href="${esc(it.url)}" target="_blank" rel="noopener">${esc(it.src)}</a></div></article>`;
    const max=6;
    return header(t)+`<main>
    <section class="hero" id="hero"><div class="glow" aria-hidden="true"></div><div class="media">${media('hero')}</div><div class="wrap">
      ${h.kicker?`<div class="eyebrow rv">${esc(h.kicker)}</div>`:''}
      <h1 class="split" id="h1"><span class="hl">${words}</span></h1>
      <p class="sub rv" style="--d:500"><span class="hl hl2">${esc(h.sub)}</span></p><p class="line rv" style="--d:620">${esc(h.line)}</p>${h.typed?`<p class="typed rv" style="--d:700"><span>${esc(h.typedLead)}</span> <b id="typed" data-words="${esc(JSON.stringify(h.typed))}"></b><i class="caret" aria-hidden="true"></i></p>`:''}
      <div class="acts rv" style="--d:760"><a class="btn light" href="#contact">${esc(h.cta)} ${AR}</a>${h.ctaNote?`<span class="note">${esc(h.ctaNote)}</span>`:''}</div>
    </div></section>

    <section class="intro sec curtain">${bgw(27)}<div class="wrap">
      <div class="rv"><span class="eyebrow">${esc(t.aboutTeaser.title)}</span><h2>${esc(t.brand)}</h2></div>
      <div class="rv" style="--d:150">${h.intro.map(p=>`<p>${esc(p)}</p>`).join('')}</div>
    </div></section>

    <section class="sec" id="work"><div class="wrap">
      <div class="sec-head"><h2 class="rv">${esc(t.pillars.title)}</h2></div>
      <div class="cards">${t.pillars.items.map((p,i)=>`<article class="card rv" style="--d:${i*120}"><div class="img">${media('p'+i,p[0])}</div>
        <span class="eyebrow">0${i+1}</span><h3>${esc(p[0])}</h3><p>${esc(p[1])}</p></article>`).join('')}</div>
    </div></section>

    <section class="sec hours curtain" id="hours" style="background:var(--mist)"><div class="wrap">
      <div class="ruler rv" id="ruler">${bgw(33)}<h2>${esc(how.rulerTitle)}</h2><p class="rs">${esc(how.rulerSub)}</p>
        ${(()=>{const he=lang=='he',dur=h=>he?({1:'שעה',1.5:'שעה וחצי',2:'שעתיים'}[h]||h+' שעות'):(h==1?'1 hour':h+' hours');
          return `<div class="hrs"><span class="clock" aria-hidden="true"><b id="clock">0:00</b><small>${he?'שעות':'hours'}</small></span><div class="hgrid">${[1,2,3,4,5,6].map(n=>`<span style="--n:${n}"><b>${n}</b>${he?'שעה':'hour'}</span>`).join('')}</div></div>`+
          how.ruler.map(row=>{let i=0,at=0;return `<div class="rrow"><span class="who">${esc(row[0])}</span><div class="bar">${row[1].map(sg=>`<span class="seg ${sg[0]}" style="grid-column:span ${Math.round(sg[1]*2)};--i:${i++};--at:${(at+=sg[1])-sg[1]};--len:${sg[1]}"><b>${esc(sg[2])}</b><small>${esc(dur(sg[1]))}</small></span>`).join('')}</div></div>`}).join('')+
          `<div class="total"><span></span><div class="brace"><span>${he?'סה״כ 6 שעות':'6 hours in total'}</span></div></div>`})()}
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

    <section class="real sec curtain" id="real"><div class="wrap">
      <div class="sec-head"><div><h2 class="rv">${esc(r.title)}</h2><p class="lead rv" style="--d:100">${esc(r.sub)}</p></div></div>
      <div class="real-grid">${r.items.map(realCard).join('')}</div>
    </div></section>

    <section class="how sec" id="how"><div class="wrap">
      <div class="sec-head"><div><h2 class="rv">${esc(how.title)}</h2><p class="lead rv" style="--d:100">${esc(how.sub)}</p></div></div>
      <div class="grid">${how.steps.map((s,i)=>`<div class="step rv" style="--d:${i*120}"><span class="n">0${i+1}</span><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p></div>`).join('')}</div>
    </div></section>

    <section class="reasons sec curtain" style="background:var(--mist)"><div class="wrap">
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
    <section class="ahero">${bgw(41)}<div class="wrap">
      <div><span class="eyebrow rv" style="color:#8fb0ff">${esc(t.nav.about)}</span><h1 class="rv" style="--d:80">${esc(t.brand)}</h1>
        <p class="intro-l rv" style="--d:180">${esc(a.intro)}</p><div class="bio rv" style="--d:280">${a.bio.map(p=>`<p>${esc(p)}</p>`).join('')}</div></div>
      ${IMG.portrait?`<div class="portrait rv" style="--d:200">${media('portrait')}</div>`:''}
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
    wireContact();motion(io);
    const st=document.getElementById('strip');
    document.querySelectorAll('.strip-nav button').forEach(b=>b.onclick=()=>{const d=+b.dataset.dir*(document.dir=='rtl'?-1:1);st.scrollBy({left:d*st.clientWidth*.8,behavior:'smooth'})});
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
      if(C.formEndpoint&&!/(^|\.)claude\.(ai|site)$|claudeusercontent/.test(location.hostname)){let r=null;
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
  function motion(io){const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
    // auto-reveal headings, cards and rows that have no reveal yet, staggered among siblings
    document.querySelectorAll('main h2,.card,.ex,.faq details,.formats>*,.hgrid span,.rrow,.steps>*,.cform label').forEach(el=>{
      if(el.classList.contains('rv')||el.closest('.rv:not(.ruler)')&&!el.matches('.hgrid span,.rrow,.cform label'))return;
      const i=[...el.parentNode.children].indexOf(el);el.classList.add('rv','auto');el.style.setProperty('--d',Math.min(i,8)*90);io.observe(el)});
    // scroll progress + gentle parallax
    let bar=document.getElementById('prog');if(!bar){bar=document.createElement('div');bar.id='prog';bar.className='prog';document.body.appendChild(bar)}
    const par=[...document.querySelectorAll('.reasons .img img,.cover>img,.teaser .img img,.portrait img,.card .img img')];
    let tk=0;const tick=()=>{tk=0;const h=document.documentElement.scrollHeight-innerHeight;bar.style.transform=`scaleX(${h>0?scrollY/h:0})`;
      if(still)return;const H=innerHeight;par.forEach(im=>{const r=im.parentNode.getBoundingClientRect();if(r.bottom<0||r.top>H)return;const p=((r.top+r.height/2)-H/2)/H;im.style.setProperty('--py',(p*-28).toFixed(1)+'px')})};
    addEventListener('scroll',()=>{if(!tk){tk=1;requestAnimationFrame(tick)}},{passive:true});tick();
    if(still){const c=document.getElementById('clock');if(c)c.textContent='6:00';const R=document.getElementById('ruler');if(R)R.classList.add('done')}
    if(!still){heroFx();typed();tilt();stripAuto();curtains();rulerClock()}
    // magnetic buttons
    if(!still&&matchMedia('(hover:hover)').matches)document.querySelectorAll('.btn').forEach(b=>{
      b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.setProperty('--mx',((e.clientX-r.left)/r.width*100)+'%');b.style.translate=`${(e.clientX-r.left-r.width/2)/r.width*6}px ${(e.clientY-r.top-r.height/2)/r.height*6}px`});
      b.addEventListener('pointerleave',()=>{b.style.translate=''})});
  }
  function heroFx(){const hero=document.getElementById('hero');if(!hero||!matchMedia('(hover:hover)').matches)return;
    let tx=0,ty=0,x=0,y=0,raf=0;const media=hero.querySelector('.media');
    const loop=()=>{x+=(tx-x)*.06;y+=(ty-y)*.06;media.style.translate=`${x*-26}px ${y*-18}px`;hero.style.setProperty('--gx',(50+x*50)+'%');hero.style.setProperty('--gy',(50+y*50)+'%');
      raf=Math.abs(tx-x)+Math.abs(ty-y)>.001?requestAnimationFrame(loop):0};
    hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect();tx=(e.clientX-r.left)/r.width*2-1;ty=(e.clientY-r.top)/r.height*2-1;hero.classList.add('lit');if(!raf)raf=requestAnimationFrame(loop)});
    hero.addEventListener('pointerleave',()=>{tx=ty=0;hero.classList.remove('lit');if(!raf)raf=requestAnimationFrame(loop)})}
  function typed(){const el=document.getElementById('typed');if(!el)return;let W=[];try{W=JSON.parse(el.dataset.words)}catch(e){return}
    let w=0,c=0,del=false;clearTimeout(typed.t);
    const step=()=>{if(!el.isConnected)return;const word=W[w];c+=del?-1:1;el.textContent=word.slice(0,c);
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
    stripAuto.t=setInterval(()=>{if(hold||!seen||document.hidden||!st.isConnected)return;const rtl=document.dir=='rtl',card=st.firstElementChild;if(!card)return;
      const stepW=card.getBoundingClientRect().width+24,max=st.scrollWidth-st.clientWidth,pos=Math.abs(st.scrollLeft);
      if(pos>=max-8)st.scrollTo({left:0,behavior:'smooth'});else st.scrollBy({left:(rtl?-1:1)*stepW,behavior:'smooth'})},3800)}
  function curtains(){const secs=[...document.querySelectorAll('.curtain')];if(!secs.length)return;let tk=0;
    const f=()=>{tk=0;const H=innerHeight;secs.forEach(s=>{const r=s.getBoundingClientRect();const p=Math.min(1,Math.max(0,(H-r.top)/(H*.55)));s.style.setProperty('--cv',(1-p).toFixed(3))})};
    addEventListener('scroll',()=>{if(!tk){tk=1;requestAnimationFrame(f)}},{passive:true});addEventListener('resize',f);f()}
  function rulerClock(){const r=document.getElementById('ruler'),el=document.getElementById('clock');if(!r||!el)return;
    const run=()=>{const D=3600,t0=performance.now();const s=t=>{const p=Math.min(1,(t-t0-300)/D);if(p<0)return requestAnimationFrame(s);const m=Math.round(p*360);el.textContent=Math.floor(m/60)+':'+String(m%60).padStart(2,'0');if(p<1)requestAnimationFrame(s);else r.classList.add('done')};requestAnimationFrame(s)};
    if(r.classList.contains('in'))run();else{const o=new MutationObserver(()=>{if(r.classList.contains('in')){o.disconnect();run()}});o.observe(r,{attributes:true,attributeFilter:['class']})}}
  function count(el){if(el.dataset.done)return;el.dataset.done=1;const m=/^(\d+)(%?)$/.exec(el.dataset.fig);if(!m||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const n=+m[1],node=el.firstChild,t0=performance.now();const step=t=>{const p=Math.min(1,(t-t0)/1400),v=Math.round(n*(1-Math.pow(1-p,3)));node.nodeValue=v+m[2]+' ';if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)}
  function render(keep){const t=SITE[lang];const y=scrollY;
    document.documentElement.lang=t.lang;document.documentElement.dir=t.dir;
    document.title=(page=='about'?t.about.title+' · ':'')+t.brand+' · '+t.hero.kicker;
    document.getElementById('app').innerHTML=page=='about'?aboutPage(t):homePage(t);wire();
    if(keep){scrollTo(0,y);document.querySelectorAll('.rv,.step,.ruler,.split').forEach(el=>{if(el.getBoundingClientRect().top<innerHeight)el.classList.add('in')})}}
  render();
})();
