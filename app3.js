/* ================= Nour v3 — step-by-step lesson ================= */
let LZ={lv:null,u:null,stage:0,q:0,ok:0,answered:false,rec:null,chunks:[],url:null,recording:false,done:false};
const LZ_STAGES=['شرح','تمرين','سجّل'];

function unitOf(code,n){
  const lv=levelByCode(code);
  const u=(lv.units||[]).find(function(x){return x.n===n;});
  return u?{lv:lv,u:u}:null;
}
function startLesson(code,n){
  if(typeof planUnlocked==='function' && !planUnlocked()){ toast('خطتك بتتبني بعد ما ترفع فيديو لنفسك. ابدأ من مهمة الكلام.'); go('level'); return; }
  const d=unitOf(code,n); if(!d){ toast('الوحدة مش موجودة'); return; }
  LZ={lv:d.lv,u:d.u,stage:0,q:0,ok:0,answered:false,rec:null,chunks:[],url:null,recording:false,done:false};
  S.level=code; S.lastUnit=code+'-u'+n; save();
  go('lesson');
}
function lzNext(){ LZ.stage++; LZ.q=0; LZ.answered=false; renderLesson(); window.scrollTo(0,0); }
function lzPrev(){ if(LZ.stage>0){ LZ.stage--; renderLesson(); window.scrollTo(0,0);} }

function lzBar(){
  const pct=Math.round((LZ.stage)/(LZ_STAGES.length)*100);
  return '<div class="lz-top"><button class="icon-btn" data-lz="back" aria-label="رجوع">→</button>'
    +'<div class="lz-bar"><i style="width:'+pct+'%"></i></div>'
    +'<span class="lz-count">'+(LZ.stage+1)+'/'+LZ_STAGES.length+'</span></div>';
}

function renderLesson(){
  const host=$('#sc-lesson'); if(!host) return;
  const u=LZ.u, lv=LZ.lv;
  if(LZ.done){
    const st=nextStep();
    host.innerHTML='<div class="lz-done"><div class="lz-tick">✓</div>'
      +'<h1>خلصت الوحدة '+u.n+'</h1>'
      +'<p class="muted small">'+u.title+'</p>'
      +(st?'<div class="card next-card" style="margin-top:16px"><div class="small muted">الخطوة الجاية</div><h2 style="margin:6px 0 2px">الوحدة '+st.u.n+' · '+st.u.title+'</h2><div class="wrap" style="margin-top:12px"><button class="btn primary big" data-lz="next-unit">يلا نكمّل</button><button class="btn soft" data-go="home">الرئيسية</button></div></div>'
           :'<p class="small muted">ده آخر حاجة في المسار. من المينيو تقدر تفتح IELTS والراديو والكتابة.</p><button class="btn primary" data-go="home" style="margin-top:12px">الرئيسية</button>')
      +'</div>';
    return;
  }
  let body='';
  if(LZ.stage===0) body=lzExplain();
  else if(LZ.stage===1) body=lzQuiz();
  else body=lzSpeak();
  host.innerHTML=lzBar()+body;
}

/* ---- stage 1: explain ---- */
function lzExplain(){
  const u=LZ.u;
  const rules=(u.grammar||[]).map(function(g,i){
    return '<div class="lz-rule"><div class="lz-rule-n">'+(i+1)+'</div><div><div>'+g.r+'</div>'
      +'<div class="lz-eg" dir="ltr"><span>'+g.e+'</span><button class="mini" data-say="'+esc(g.e)+'">🔊</button></div></div></div>';
  }).join('');
  const vocab=(u.vocab||[]).map(function(v){
    return '<div class="lz-word"><div><b dir="ltr">'+v[0]+'</b><span class="small muted">'+v[1]+'</span></div>'
      +'<button class="mini" data-say="'+esc(v[0])+'">🔊</button></div>';
  }).join('');
  const phrases=(u.phrases||[]).map(function(p){
    return '<div class="lz-phrase">'+p+'</div>';
  }).join('');
  return '<div class="lz-head"><span class="chip">الوحدة '+u.n+'</span><h1>'+u.title+'</h1><p class="small muted">'+u.aim+'</p></div>'
    +'<div class="card"><div class="lz-h2">① القاعدة</div>'+rules+'</div>'
    +(vocab?'<div class="card" style="margin-top:12px"><div class="lz-h2">② كلمات الوحدة</div>'+vocab+'</div>':'')
    +(phrases?'<div class="card" style="margin-top:12px"><div class="lz-h2">③ جُمل جاهزة</div>'+phrases+'</div>':'')
    +'<div class="lz-foot"><button class="btn primary big" data-lz="next">فهمت، يلا نتمرن →</button></div>';
}

/* ---- stage 2: quiz ---- */
function lzQuiz(){
  const u=LZ.u; const qs=u.quiz||[];
  if(!qs.length){ return '<div class="card"><p>مفيش تمرين في الوحدة دي.</p><button class="btn primary" data-lz="next">التالي</button></div>'; }
  const q=qs[LZ.q];
  const pct=Math.round(LZ.q/qs.length*100);
  let answerArea;
  if(q.t==='gap'){
    answerArea='<div class="lz-gap"><input id="lz-in" class="name-in" dir="ltr" placeholder="…" autocomplete="off"><button class="btn primary" data-lz="check">تحقق</button></div>';
  }else{
    answerArea=(q.opts||[]).map(function(o,i){
      return '<button class="opt" dir="ltr" data-lzq="'+i+'">'+o+'</button>';
    }).join('');
  }
  const fb=LZ.answered
    ? '<div class="lz-fb '+(LZ.lastOk?'good':'bad')+'">'+(LZ.lastOk?'✅ صح':'❌ لأ')+(q.why?'<div class="small">'+q.why+'</div>':'')+'</div>'
      +'<button class="btn primary big" data-lz="nextq" style="width:100%;margin-top:10px">'+(LZ.q+1<qs.length?'السؤال اللي بعده →':'خلاص، يلا نتكلم →')+'</button>'
    : '';
  return '<div class="lz-head"><span class="chip">تمرين · '+LZ_STAGES[1]+'</span><h1 style="font-size:1.2rem">سؤال '+(LZ.q+1)+' من '+qs.length+'</h1></div>'
    +'<div class="bar" style="margin-bottom:14px"><i style="width:'+pct+'%"></i></div>'
    +'<div class="card"><h2 dir="ltr" style="font-size:1.15rem;margin-bottom:14px">'+q.q+'</h2>'+answerArea+fb+'</div>'
    +'<p class="small muted" style="margin-top:10px">مفيش عقاب على الغلط — الغلط هنا جزء من الدرس.</p>';
}

/* ---- stage 3: speak ---- */
function lzSpeak(){
  const u=LZ.u;
  const t=u.task||{title:'اتكلم دقيقة',steps:['اتكلم عن الوحدة بصوتك دقيقة واحدة.']};
  const steps=(t.steps||[]).map(function(s,i){ return '<li>'+s+'</li>'; }).join('');
  const say=(u.phrases||[]).slice(0,3).map(function(p){
    const clean=p.replace(/<[^>]+>/g,'');
    return '<button class="btn sm soft" data-say="'+esc(clean.split('—')[0])+'">🔊 '+clean.split('—')[0].slice(0,28)+'</button>';
  }).join('');
  return '<div class="lz-head"><span class="chip">'+LZ_STAGES[2]+'</span><h1 style="font-size:1.25rem">'+t.title+'</h1></div>'
    +'<div class="card"><ol class="lz-steps">'+steps+'</ol></div>'
    +'<div class="card" style="margin-top:12px"><div class="lz-h2">اسمع الجُمل الأول</div><div class="wrap">'+say+'</div></div>'
    +'<div class="card" style="margin-top:12px"><div class="lz-h2">سجّل نفسك</div>'
      +'<div class="wrap"><button class="btn '+(LZ.recording?'warm':'primary')+'" data-lz="rec">'+(LZ.recording?'⏹ وقّف':'🎙️ سجّل')+'</button></div>'
      +(LZ.url?'<audio controls src="'+LZ.url+'" style="width:100%;margin-top:10px"></audio>':'')
      +'<p class="small muted" style="margin-top:8px">التسجيل على جهازك بس، مفيش حاجة بتترفع لوحدها.</p></div>'
    +'<div class="lz-foot"><button class="btn soft" data-lz="prev">→ رجوع</button><button class="btn primary big" data-lz="finish">خلصت الوحدة ✓</button></div>';
}
function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;'); }

/* ---- audio recorder ---- */
async function lzRecToggle(){
  if(LZ.recording){ try{ LZ.rec.stop(); }catch(e){} if(LZ.stream){ try{ LZ.stream.getTracks().forEach(function(t){t.stop();}); }catch(e){} LZ.stream=null; } return; }
  if(!navigator.mediaDevices||!window.MediaRecorder){ toast('التسجيل مش مدعوم في المتصفح ده'); return; }
  stopSpeech(); stopAudio();
  try{ LZ.stream=await navigator.mediaDevices.getUserMedia({audio:true}); }
  catch(e){ toast('اسمح بالوصول للميكروفون من إعدادات المتصفح'); return; }
  LZ.chunks=[]; const mr=new MediaRecorder(LZ.stream);
  mr.ondataavailable=function(e){ if(e.data.size) LZ.chunks.push(e.data); };
  mr.onstop=function(){
    if(LZ.stream){ (LZ.stream.getTracks()||[]).forEach(function(t){ t.stop(); }); }
    LZ.stream=null; LZ.rec=null;
    if(LZ.url) URL.revokeObjectURL(LZ.url);
    LZ.url=URL.createObjectURL(new Blob(LZ.chunks,{type:'audio/webm'}));
    LZ.recording=false; renderLesson();
  };
  LZ.rec=mr; mr.start(250); LZ.recording=true; renderLesson();
}

/* ---- clicks ---- */
document.addEventListener('click',function(e){
  const b=e.target.closest('[data-lz]');
  if(b){
    const a=b.dataset.lz;
    if(a==='next') return lzNext();
    if(a==='prev') return lzPrev();
    if(a==='back'){ return go('path'); }
    if(a==='rec'){ return lzRecToggle(); }
    if(a==='finish'){
      LZ.done=true;
      const code=LZ.lv.code, n=LZ.u.n;
      S.done[code+'-u'+n]=true; save();
      renderLesson(); window.scrollTo(0,0);
      speak(pick(LINES.encourage,'enc'));
      renderHome();
      return;
    }
    if(a==='next-unit'){ const st=nextStep(); if(st) startLesson(st.lv.code,st.u.n); return; }
    if(a==='check'){
      const inp=$('#lz-in'); const q=(LZ.u.quiz||[])[LZ.q];
      const val=(inp?inp.value:'').trim().toLowerCase().replace(/[.!?]/g,'');
      const good=(q.a||[]).some(function(x){ return x.toLowerCase().replace(/[.!?]/g,'')===val; });
      LZ.answered=true; LZ.lastOk=good; if(good) LZ.ok++;
      renderLesson(); window.scrollTo(0,0);
      return;
    }
    if(a==='nextq'){
      const qs=LZ.u.quiz||[];
      if(LZ.q+1<qs.length){ LZ.q++; LZ.answered=false; renderLesson(); window.scrollTo(0,0); }
      else { LZ.stage=2; renderLesson(); window.scrollTo(0,0); }
      return;
    }
  }
  const qo=e.target.closest('[data-lzq]');
  if(qo){
    const q=(LZ.u.quiz||[])[LZ.q];
    const good=parseInt(qo.dataset.lzq,10)===q.a;
    LZ.answered=true; LZ.lastOk=good; if(good) LZ.ok++;
    renderLesson(); window.scrollTo(0,0);
    return;
  }
  const sy=e.target.closest('[data-say]');
  if(sy){ speak(sy.dataset.say); return; }
});

/* ---- route ---- */
const _go3=go;
go=function(id){
  _go3(id);
  if(id==='lesson') renderLesson();
  window.scrollTo(0,0);
};
openUnit=function(code,n){ startLesson(code,n); };
