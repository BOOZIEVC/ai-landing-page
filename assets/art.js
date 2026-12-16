/* Calm colour panels used until real photos are added to img/ (see images.js). No generated artwork. */
(function(){
  const T=[['#0b2440','#163a63'],['#e9eef5','#d7e1ee'],['#2f5bea','#5a7ff0'],['#eaf6f6','#cdeceb'],['#f3f5f7','#e4e9ef'],['#10304f','#1d4a73']];
  window.art=function(kind,seed){seed=seed||1;
    if(kind==='waves'){return `<svg viewBox="0 0 1200 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><radialGradient id="h${seed}" cx="78%" cy="18%" r="85%"><stop offset="0" stop-color="#1b3f6b"/><stop offset=".55" stop-color="#0b2440"/><stop offset="1" stop-color="#071a2b"/></radialGradient></defs><rect width="1200" height="900" fill="url(#h${seed})"/></svg>`}
    const c=T[seed%T.length];
    return `<svg viewBox="0 0 1200 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><linearGradient id="g${seed}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient></defs><rect width="1200" height="900" fill="url(#g${seed})"/></svg>`};
})();
