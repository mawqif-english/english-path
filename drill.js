/* ================= تدريب: إملاء / ترتيب كلمات / كتابة من المعنى =================
   بيستخدم الـ4 جُمل الجاهزة بتاعة كل وحدة، مش جُمل جديدة.
   العيّنة دلوقتي على وحدة واحدة بس: A1-1. */
/* التدريب متاح في أي وحدة ليها جُمل (مش قائمة ثابتة) */
const DRILL_TYPES=[['dict','✍️ إملاء'],['order','🔀 ترتيب كلمات'],['mean','💬 كتابة من المعنى']];
const DRILL_N=4;

let DR={code:'',n:0,type:'dict',i:0,words:[],pool:[],picked:[],msg:'',res:null,checked:false,score:0,acc:[],first:true};

function drillUnit(code,n){
  const lv=levelByCode(code);
  return lv&&lv.units?lv.units.find(function(u){return u.n===n;}):null;
}
function drillSentences(code,n){
  const u=drillUnit(code,n); if(!u||!u.phrases) return [];
  return u.phrases.map(function(p){
    const s=String(p);
    const m=s.match(/<span class="en">([\s\S]*?)<\/span>/);
    const en=m?m[1].replace(/<[^>]+>/g,''):s.split('—')[0];
    const ar=s.split('—').slice(1).join('—').replace(/<[^>]+>/g,'').trim();
    return {en:cleanLine(en), ar:cleanLine(ar)};
  }).filter(function(x){return x.en;}).slice(0,DRILL_N);
}
function drillKey(type){ return 'drill:'+DR.code+'-'+DR.n+':'+type; }
function drillBest(type){ const v=LS.get(drillKey(type),null); return (typeof v==='number')?v:null; }
function drillWordsTotal(code,n){
  return drillSentences(code,n).reduce(function(a,s){return a+normWords(s.en).length;},0);
}
function normWords(s){ return String(s).replace(/[’‘]/g,"'").split(/\s+/).filter(Boolean); }
function norm(s){
  return String(s).toLowerCase().replace(/[’‘]/g,"'").replace(/[.,!?;:"“”()]/g,'').replace(/\s+/g,' ').trim();
}
function shuffle(a,seed){
  const r=a.slice(); let x=seed||7;
  for(let i=r.length-1;i>0;i--){ x=(x*1103515245+12345)%2147483648; const j=x%(i+1); const t=r[i]; r[i]=r[j]; r[j]=t; }
  return r;
}

function startDrill(code,n,type){
  DR={code:code,n:n,type:type||'dict',i:0,words:[],pool:[],picked:[],msg:'',res:null,checked:false,score:0,acc:[],first:true};
  DR.sent=drillSentences(code,n);
  go('drill');
  drillLoad();
}
function drillLoad(){
  const s=DR.sent[DR.i]; DR.msg=''; DR.res=null; DR.checked=false; DR.got='';
  if(!s) return;
  if(DR.type==='dict'){
    const ws=normWords(s.en).map(function(w){return w.replace(/[.,!?;:"“”()]/g,'');}).filter(Boolean);
    DR.words=ws.map(function(w){return {want:w, got:'', ok:null, shown:false};});
  } else if(DR.type==='order'){
    const ws=normWords(s.en);
    DR.pool=shuffle(ws, 13+DR.i*7); DR.picked=[];
  }
  renderDrill();
}
function drillNext(){
  if(DR.i>=DR.sent.length) return;
  if(DR.type==='dict'){
    DR.acc.push(DR.words.filter(function(w){return w.ok===true;}).length);
  } else {
    DR.acc.push(DR.res==='ok'?1:0);
  }
  if(DR.i+1>=DR.sent.length){ drillFinish(); return; }
  DR.i++; drillLoad();
}
function drillFinish(){
  DR.score = DR.acc.reduce(function(a,b){return a+b;},0);
  DR.prevBest = drillBest(DR.type);
  if(DR.prevBest===null||DR.score>DR.prevBest) LS.set(drillKey(DR.type),DR.score);
  DR.i = DR.sent.length;
  renderDrill();
}
function drillTypeTab(t){
  DR.type=t; DR.i=0; DR.score=0; DR.acc=[]; drillLoad();
}

function drillHeader(){
  const tabs=DRILL_TYPES.map(function(t){
    return '<button class="btn sm '+(DR.type===t[0]?'primary':'')+'" data-drill-tab="'+t[0]+'">'+t[1]+'</button>';
  }).join('');
  const s=DR.sent[DR.i]||{};
  const pct=Math.round((DR.i/DR.sent.length)*100);
  return '<div class="lz-top"><button class="icon-btn" data-drill="back" aria-label="رجوع">→</button>'
    +'<div class="lz-bar"><i style="width:'+pct+'%"></i></div>'
    +'<span class="lz-count">'+(DR.i+1)+'/'+DR.sent.length+'</span></div>'
    +'<div class="lz-head"><span class="chip">الوحدة '+DR.n+'</span><h1 style="font-size:1.15rem">'+drillTypeName()+'</h1>'
    +'<p class="small muted">'+drillTypeHint()+'</p></div>'
    +'<div class="wrap" style="margin-bottom:12px">'+tabs+'</div>';
}
function drillTypeName(){
  return DR.type==='dict'?'إملاء':DR.type==='order'?'ترتيب كلمات':'كتابة من المعنى';
}
function drillTypeHint(){
  if(DR.type==='dict') return 'اسمع الجملة كاملة، وبعدين اكتب كل كلمة في مكانها. التصحيح فوري لكل كلمة.';
  if(DR.type==='order') return 'دوس على الكلمات بالترتيب اللي يكوّن الجملة. دوس على الكلمة في السطر ترجّعها.';
  return 'المعنى العربي قدامك. اكتب الجملة الإنجليزية، والتصحيح بيقبل فروق بسيطة في علامات الترقيم.';
}
function drillBody(){
  const s=DR.sent[DR.i];
  if(!s) return '<div class="card small muted">مفيش جُمل في الوحدة دي.</div>';
  if(DR.type==='dict') return drillDictBody(s);
  if(DR.type==='order') return drillOrderBody(s);
  return drillMeanBody(s);
}
function drillDictBody(s){
  const ws=DR.words;
  const cells=DR.words.map(function(w,i){
    const cls = w.ok===true?'dz ok':(w.ok===false?'dz no':'dz');
    const wdt = Math.max(4, Math.min(14, w.want.length+2));
    const shown = (w.ok===false)?'<span class="dz-fix" dir="ltr">'+esc(w.want)+'</span>':'';
    return '<span class="dz-cell">'
      +'<input class="'+cls+'" data-dz="'+i+'" dir="ltr" autocomplete="off" spellcheck="false" '
      +'style="width:'+(wdt*0.62+2)+'rem" value="'+esc(w.got)+'" '+(w.ok!==null?'disabled':'')+'>'
      +shown+'</span>';
  }).join('');
  const done=DR.words.every(function(w){return w.ok!==null;});
  return '<div class="card">'
    +'<div class="wrap" style="align-items:center;gap:8px;margin-bottom:10px">'
    +'<button class="btn primary sm" data-drill="play">🔊 اسمع الجملة</button>'
    +'<button class="btn soft sm" data-drill="slow">🐢 أبطأ</button>'
    +'<span class="chip">'+ws.length+' كلمة</span></div>'
    +'<div class="dz-line" dir="ltr">'+cells+'</div>'
    +'<p class="small muted" style="margin-top:10px">'+esc(s.ar)+'</p>'
    +'</div>'
    +(done?'<div class="card" id="dz-done" style="margin-top:12px"><div class="wrap" style="justify-content:space-between;align-items:center">'
      +'<b class="small">الجملة كاملة: <span dir="ltr">'+esc(s.en)+'</span></b>'
      +'<button class="btn primary sm" data-drill="next">'+(DR.i+1<DR.sent.length?'الجملة اللي بعدها →':'النتيجة →')+'</button></div></div>':'');
}
function drillOrderBody(s){
  const pool=DR.pool.map(function(w,i){
    const used=DR.picked.indexOf(i)>=0;
    return '<button class="chip-w '+(used?'used':'')+'" data-pick="'+i+'" dir="ltr"'+(used?' disabled':'')+'>'+esc(w)+'</button>';
  }).join('');
  const line=DR.picked.length?DR.picked.map(function(idx,k){
    return '<button class="chip-w picked" data-unpick="'+k+'" dir="ltr">'+esc(DR.pool[idx])+'</button>';
  }).join(''):'<span class="small muted">دوس على الكلمات تحت بالترتيب</span>';
  const full=DR.picked.length===DR.pool.length;
  return '<div class="card">'
    +'<div class="dz-line" style="min-height:52px;display:flex;flex-wrap:wrap;gap:6px;align-items:center">'+line+'</div>'
    +'<div class="wrap" style="gap:6px;margin-top:12px">'+pool+'</div>'
    +'<div class="wrap" style="margin-top:12px">'
    +'<button class="btn primary sm" data-drill="check"'+(full?'':' disabled')+'>تحقق</button>'
    +'<button class="btn soft sm" data-drill="reset">مسح</button></div>'
    +'<p class="small muted" style="margin-top:10px">'+esc(s.ar)+'</p>'
    +drillResultBlock(s)
    +'</div>';
}
function drillMeanBody(s){
  return '<div class="card">'
    +'<p class="lz-h2" style="margin-bottom:6px">اكتبها بالإنجليزي</p>'
    +'<p style="font-size:1.05rem;margin-bottom:12px">'+esc(s.ar)+'</p>'
    +'<input id="drill-in" class="name-in" dir="ltr" autocomplete="off" spellcheck="false" placeholder="Type the sentence…" value="'+esc(DR.got||'')+'" style="width:100%">'
    +'<div class="wrap" style="margin-top:12px"><button class="btn primary sm" data-drill="check">تحقق</button>'
    +'<button class="btn soft sm" data-drill="hint">💡 أول كلمة</button></div>'
    +drillResultBlock(s)
    +'</div>';
}
function drillResultBlock(s){
  if(!DR.res) return '';
  return '<div class="lz-fb '+(DR.res==='ok'?'good':'bad')+'" style="margin-top:12px">'
    +(DR.res==='ok'?'✅ صح':'❌ لأ')+
    '<div class="small" dir="ltr" style="margin-top:4px">'+esc(s.en)+'</div>'
    +'</div>'
    +'<div class="wrap" style="margin-top:10px"><button class="btn primary sm" data-drill="next">'
    +(DR.i+1<DR.sent.length?'الجملة اللي بعدها →':'النتيجة →')+'</button></div>';
}
function drillDone(){
  const tot = DR.type==='dict'?drillWordsTotal(DR.code,DR.n):DR.sent.length;
  const prev = (typeof DR.prevBest==='number')?DR.prevBest:null;
  return '<div class="card" style="text-align:center">'
    +'<div style="font-size:2rem">'+(DR.score>=tot?'🎉':DR.score>=Math.ceil(tot*0.7)?'👏':'💪')+'</div>'
    +'<h2 style="margin:6px 0">خلصت '+drillTypeName()+'</h2>'
    +'<p class="small muted">نتيجتك: '+DR.score+' من '+tot+((prev!==null&&prev>DR.score)?' · أحسن نتيجة قبل كده: '+prev+'/'+tot:'')+'</p>'
    +'<div class="wrap" style="justify-content:center;margin-top:12px">'
    +'<button class="btn primary sm" data-drill="again">🔄 عيد</button>'
    +'<button class="btn soft sm" data-drill="back">رجوع للوحدات</button></div></div>';
}

function renderDrill(){
  const host=$('#sc-drill'); if(!host) return;
  if(DR.i>=DR.sent.length){ host.innerHTML=drillHeader().replace(/<span class="lz-count">[^<]*<\/span>/,'<span class="lz-count">'+DR.sent.length+'/'+DR.sent.length+'</span>')+drillDone(); wireDrill(); return; }
  host.innerHTML=drillHeader()+drillBody();
  wireDrill();
}
function wireDrill(){
  $$('#sc-drill [data-drill-tab]').forEach(function(b){ b.onclick=function(){ drillTypeTab(b.dataset.drillTab); }; });
  $$('#sc-drill [data-drill]').forEach(function(b){
    b.onclick=function(){
      const a=b.dataset.drill;
      if(a==='back'){ go('lessons'); return; }
      if(a==='next'){ drillNext(); return; }
      if(a==='again'){ DR.i=0; DR.score=0; DR.acc=[]; drillLoad(); return; }
      if(a==='play'){ const s=DR.sent[DR.i]; speak(s.en,'en'); return; }
      if(a==='slow'){ const s=DR.sent[DR.i]; speakSlow(s.en); return; }
      if(a==='check'){ drillCheck(); return; }
      if(a==='reset'){ DR.picked=[]; DR.res=null; renderDrill(); return; }
      if(a==='hint'){ const s=DR.sent[DR.i]; DR.msg=normWords(s.en)[0]; renderDrill(); const el=$('#drill-in'); if(el){ el.value=DR.got||''; } toast('أول كلمة: <bdi>'+esc(normWords(s.en)[0])+'</bdi>'); return; }
    };
  });
  $$('#sc-drill [data-pick]').forEach(function(b){
    b.onclick=function(){ if(DR.res) return; DR.picked.push(parseInt(b.dataset.pick,10)); renderDrill(); };
  });
  $$('#sc-drill [data-unpick]').forEach(function(b){
    b.onclick=function(){ if(DR.res) return; DR.picked.splice(parseInt(b.dataset.unpick,10),1); renderDrill(); };
  });
  $$('#sc-drill [data-dz]').forEach(function(inp){
    const i=parseInt(inp.dataset.dz,10);
    inp.onkeydown=function(e){ if(e.key==='Enter'){ e.preventDefault(); drillCheckWord(i,true); } };
    inp.onchange=function(){ DR.words[i].got=inp.value; drillCheckWord(i,false); };
  });
  const mi=$('#drill-in');
  if(mi){
    mi.oninput=function(){ DR.got=mi.value; };
    mi.onkeydown=function(e){ if(e.key==='Enter'){ e.preventDefault(); DR.got=mi.value; drillCheck(); } };
  }
}
function drillCheckWord(i,fromEnter){
  const w=DR.words[i]; if(!w||w.ok!==null) return;
  const el=document.querySelector('#sc-drill [data-dz="'+i+'"]');
  if(el) w.got=el.value;
  const got=norm(w.got);
  if(!got) return;
  w.ok = (got===norm(w.want));
  if(el){
    el.className = w.ok?'dz ok':'dz no';
    el.disabled = true;
    if(!w.ok){
      const cell=el.parentNode;
      if(cell&&!cell.querySelector('.dz-fix')){
        const sp=document.createElement('span');
        sp.className='dz-fix'; sp.setAttribute('dir','ltr'); sp.textContent=w.want;
        cell.appendChild(sp);
      }
    }
  }
  if(w.ok) focusNextBlank(i);
  drillMaybeDone();
}
function drillMaybeDone(){
  const done=DR.words.every(function(w){return w.ok!==null;});
  if(!done) return;
  const host=$('#sc-drill'); if(!host||document.getElementById('dz-done')) return;
  const sent=DR.sent[DR.i];
  const box=document.createElement('div');
  box.id='dz-done'; box.className='card'; box.style.marginTop='12px';
  box.innerHTML='<div class="wrap" style="justify-content:space-between;align-items:center">'
    +'<b class="small">الجملة كاملة: <span dir="ltr">'+esc(sent.en)+'</span></b>'
    +'<button class="btn primary sm" data-drill="next">'+(DR.i+1<DR.sent.length?'الجملة اللي بعدها →':'النتيجة →')+'</button></div>';
  host.appendChild(box);
  wireDrill();
}
function focusNextBlank(i){
  const nxt=document.querySelector('#sc-drill [data-dz="'+(i+1)+'"]');
  if(nxt&&!nxt.disabled) nxt.focus();
}
function drillCheck(){
  const s=DR.sent[DR.i];
  if(DR.type==='order'){
    const got=DR.picked.map(function(idx){return DR.pool[idx];}).join(' ');
    DR.res = norm(got)===norm(s.en)?'ok':'no';
    renderDrill(); return;
  }
  if(DR.type==='mean'){
    const el=$('#drill-in'); if(el) DR.got=el.value;
    DR.res = norm(DR.got||'')===norm(s.en)?'ok':'no';
    renderDrill(); return;
  }
}
function speakSlow(text){
  if(!S.sound||!text) return;
  try{
    stopAudio(); stopSpeech();
    const u=new SpeechSynthesisUtterance(text);
    u.lang='en-US'; u.rate=0.7;
    speechSynthesis.speak(u);
  }catch(e){}
}
/* زرار التدريب في كارت الوحدة (للعيّنة بس) */
function drillButton(code,n){
  const key=code+'-'+n;
  if(!drillSentences(code,n).length) return '';
  return '<button class="btn sm soft" data-drill-open="'+key+'">✍️ تدريب</button>';
}
document.addEventListener('click',function(e){
  const b=e.target.closest('[data-drill-open]');
  if(!b) return;
  const p=b.dataset.drillOpen.split('-');
  startDrill(p[0],parseInt(p[1],10),'dict');
});
