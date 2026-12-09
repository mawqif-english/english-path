/* ================= Nour v2 — guided experience ================= */
const PLAN_ORDER=['A1','A2','B1','B2','C1','C2'];
/* ---- الخطة بتتبني بعد ما فيديو المستخدم يوصل الدرايف ويرجع الملف ---- */
function planUnlocked(){
  try{
    const lvs=['A1','A2','B1','B2','C1','C2'];
    for(let i=0;i<lvs.length;i++){ if(LS.get('sentTask_'+lvs[i],false)) return true; }
  }catch(e){}
  return false;
}
function planLockedCard(){
  return '<div class="card next-card" style="border:2px dashed var(--line)">'
    +'<div class="wrap" style="justify-content:space-between"><span class="chip soft-chip">خطتك لسه مقفولة</span><span class="chip">🔒</span></div>'
    +'<h2 style="margin:8px 0 2px">الخطة بتتبني بعد فيديو منك</h2>'
    +'<p class="small muted">سجّل فيديو لنفسك في مهمة الكلام. أول ما الرفع ينجح ويرجع الملف، الخطة هتتفتح على مقاسك.</p>'
    +'<div class="wrap" style="margin-top:12px"><button class="btn primary big" data-go="level">🎙️ سجّل فيديو نفسك</button></div></div>';
}
function planLevels(){ return PLAN_ORDER.map(c=>ALL_LEVELS().find(l=>l.code===c)).filter(Boolean); }
function planStart(){ return LS.get('planStart','')||S.level||'A1'; }
function planIndex(){ const i=planLevels().findIndex(l=>l.code===planStart()); return i<0?0:i; }
function levelIndex(code){ return planLevels().findIndex(l=>l.code===code); }
function isLevelOpen(code){ const i=levelIndex(code); return i>=0 && i<=planIndex(); }
function planLabel(){ const lv=levelByCode(planStart()); const last=planLevels()[planLevels().length-1]; if(!last||lv.code===last.code) return 'مستوى '+lv.code; return 'من '+lv.code+' لحد '+last.code; }

function nextStep(){
  const order=planLevels(); const si=planIndex();
  for(let i=si;i<order.length;i++){
    const lv=order[i];
    for(const u of (lv.units||[])){
      if(u.pending) continue;
      if(!S.done[ukey(lv,u)]) return {lv:lv,u:u,idx:i};
    }
  }
  return null;
}
function pendingAhead(){
  const order=planLevels();
  for(let i=planIndex();i<order.length;i++){
    const lv=order[i];
    if((lv.units||[]).some(u=>u.pending)) return lv;
  }
  return null;
}
function levelDone(code){
  const lv=levelByCode(code); const us=(lv.units||[]).filter(u=>!u.pending);
  return us.length>0 && us.every(u=>S.done[ukey(lv,u)]);
}
function doneCount(lv){ return (lv.units||[]).filter(u=>!u.pending&&S.done[ukey(lv,u)]).length; }
function unitCount(lv){ return (lv.units||[]).filter(u=>!u.pending).length; }

function openUnit(code,n){
  if(!planUnlocked()){ toast('خطتك بتتبني بعد ما ترفع فيديو لنفسك. ابدأ من مهمة الكلام.'); go('level'); return; }
  S.level=code; S.lastUnit=code+'-u'+n; save();
  go('lessons');
  setTimeout(function(){
    const d=document.querySelector('[data-unit="'+code+'-'+n+'"]');
    if(d){ d.open=true; d.scrollIntoView({block:'center',behavior:'smooth'}); }
  },120);
}
function completeStep(code,n){
  const _L=levelByCode(code); const _u=(_L.units||[]).find(x=>x.n===n); S.done[ukey(_L,_u)]=true; save();
  const st=nextStep();
  const soon2=st?null:pendingAhead();
  toast(st?('✅ تمام. الخطوة اللي بعدها: الوحدة '+st.u.n+' في <bdi>'+st.lv.code+'</bdi>'):(soon2?('✅ خلّصت كل الوحدات المتاحة. وحدات <bdi>'+soon2.code+'</bdi> لسه بتتجهز.'):'🎉 خلّصت المسار كله!'));
  speak(pick(LINES.encourage,'enc'));
  renderHome();
  if($('#sc-path').classList.contains('active')) renderPath();
  window.scrollTo({top:0,behavior:'smooth'});
}

/* ---------- home (guided) ---------- */
function renderHome(){
  if(!S.gender){ renderOnboard(); return; }
  const st=nextStep();
  const lv=levelByCode(S.level); const pr=levelProgress(lv);
  const away=S.lastVisit?Math.floor((Date.now()-S.lastVisit)/864e5):0;
  let greet;
  if(!S.name){ greet='أهلاً! أنا '+coach().name+'. إيه اسمك؟'; }
  else if(away>=2){ greet=pick(LINES.greetAway,'away').replace('{days}',away).replace('{where}',wherePhrase()); }
  else if(S.lastUnit && (!st || S.lastUnit.indexOf(st.lv.code+'-u')===0)){ greet=pick(LINES.greetBack,'back').replace('{where}',wherePhrase()); }
  else if(S.lastUnit && st){ greet=pick(LINES.greetNew,'new'); }
  else { greet=pick(LINES.greetNew,'new'); }

  const roadmap=planLevels().map(function(l){
    const open=isLevelOpen(l.code);
    const cur=l.code===planStart();
    const dc=doneCount(l), tc=unitCount(l);
    const pct=tc?Math.round(dc/tc*100):0;
    return '<div class="rm-step '+(open?'open':'locked')+(cur?' cur':'')+'">'
      +'<span class="rm-dot">'+(open?(pct===100?'✓':pct+'%'):'🔒')+'</span>'
      +'<div class="rm-body"><b>'+l.code+' · '+l.name+'</b>'
      +'<span class="small muted">'+dc+' من '+tc+' وحدة</span>'
      +'<div class="bar" style="margin-top:6px"><i style="width:'+pct+'%"></i></div></div></div>';
  }).join('');

  const soon = st?null:pendingAhead();
  const cta = !planUnlocked() ? planLockedCard() : st
    ? '<div class="card next-card">'
      +'<div class="wrap" style="justify-content:space-between"><span class="chip soft-chip">خطوتك الجاية</span><span class="chip">'+st.lv.code+'</span></div>'
      +'<h2 style="margin:8px 0 2px">الوحدة '+st.u.n+' · '+st.u.title+'</h2>'
      +'<p class="small muted">'+(st.u.aim||'درس واحد بس، وبعده نروح للي بعده.')+'</p>'
      +'<div class="wrap" style="margin-top:12px"><button class="btn primary big" data-open="'+st.lv.code+':'+st.u.n+'">ابدأ الدرس</button>'
      +'<button class="btn soft" data-complete="'+st.lv.code+':'+st.u.n+'">خلصته ✅</button></div></div>'
    : (soon
        ? '<div class="card next-card"><div class="wrap" style="justify-content:space-between"><span class="chip soft-chip">خطوتك الجاية</span><span class="chip">'+soon.code+'</span></div>'
          +'<h2 style="margin:8px 0 2px">وحدات '+soon.code+' لسه بتتجهز</h2>'
          +'<p class="small muted">انت خلّصت كل الوحدات المتاحة. وحدات '+soon.code+' هتنزل هنا أول ما تجهز — لحد ساعتها راجع أي وحدة خلصتها أو اتدرب في الأدوات.</p>'
          +'<div class="wrap" style="margin-top:12px"><button class="btn primary" data-go="lessons">كل الوحدات</button><button class="btn soft" data-go="speak">اتدرب كلام</button></div></div>'
        : '<div class="card next-card"><h2 style="margin:0 0 6px">خلّصت المسار كله 🎉</h2><p class="small muted">كل الوحدات الجاهزة خلصت. من المينيو تقدر تفتح IELTS والراديو والكتابة وتفضل تتدرب.</p></div>');

  $('#sc-home').innerHTML=
    '<div class="hero2">'
      +'<div class="avatar">'+avatar()+'</div>'
      +'<div class="hero2-txt"><div class="hi">'+(S.name?('أهلاً '+S.name):'أهلاً بيك')+'</div>'
      +'<div class="small muted">'+planLabel()+' · 🔥 '+(S.streak||0)+' يوم</div>'
      +'<div style="margin-top:6px"><button class="chip" data-act="gender" title="بدّل المدرّس">'+coach().name+' · بدّل المدرّس ›</button></div></div>'
    +'</div>'
    +'<div class="speech" id="nour-speech"><span class="name">'+coach().name+'</span>'+greet+'</div>'
    +cta
    +'<div class="sec-h"><b>خطتي</b><button class="link-btn" data-go="path">كل الخطوات ›</button></div>'
    +'<div class="roadmap">'+roadmap+'</div>'
    +'<div class="strip">'
      +'<div class="stat"><b>'+Object.keys(S.words).length+'</b><span>كلمة في بنكك</span></div>'
      +'<div class="stat"><b>'+pr.done+'/'+pr.total+'</b><span>وحدات '+lv.code+'</span></div>'
      +'<div class="stat"><b>'+(S.streak||0)+'</b><span>ستريك</span></div>'
    +'</div>'
    +'<div class="sec-h"><b>أدوات</b><span class="small muted">من المينيو كمان</span></div>'
    +'<div class="tools">'
      +'<button class="tool" data-go="speak"><i>🎧</i>اتكلم</button>'
      +'<button class="tool" data-go="lessons"><i>📚</i>كل الوحدات</button>'
      +'<button class="tool" data-go="words"><i>🗂️</i>الكلمات</button>'
      +'<button class="tool" data-go="write"><i>✍️</i>اكتب</button>'
      +'<button class="tool" data-go="exams"><i>📻</i>IELTS</button>'
      +'<button class="tool" data-go="level"><i>🎯</i>حدد مستواك</button>'
      +'<button class="tool" data-go="me"><i>📈</i>تقدمي</button>'
    +'</div>';
  if(!S.name) setTimeout(askName,300);
}

/* ---------- path screen ---------- */
function renderPath(){
  if(!planUnlocked()){
    $('#sc-path').innerHTML='<h1 class="page-h">مساري</h1>'
      +'<p class="small muted" style="margin-bottom:12px">خطتك لسه بتتبني. أول خطوة: فيديو دقيقة لنفسك.</p>'
      +planLockedCard();
    return;
  }
  const st=nextStep();
  const body=planLevels().map(function(lv){
    const open=isLevelOpen(lv.code);
    const dc=doneCount(lv), tc=unitCount(lv);
    const pct=tc?Math.round(dc/tc*100):0;
    const units=(lv.units||[]).map(function(u){
      if(u.pending) return '';
      const done=!!S.done[ukey(lv,u)];
      const isNext=st&&st.lv.code===lv.code&&st.u.n===u.n;
      const locked=!open;
      return '<div class="step '+(done?'done':'')+(isNext?' now':'')+(locked?' lock':'')+'">'
        +'<span class="step-dot">'+(done?'✓':(locked?'🔒':u.n))+'</span>'
        +'<div class="step-body"><b>الوحدة '+u.n+' · '+u.title+'</b>'
        +'<span class="small muted">'+(u.aim||'')+'</span>'
        +(locked?'':'<div class="wrap" style="margin-top:8px">'
          +(done?'<button class="btn sm soft" data-open="'+lv.code+':'+u.n+'">راجع الدرس</button>'
                :'<button class="btn sm primary" data-open="'+lv.code+':'+u.n+'">ابدأ</button>'
                  +'<button class="btn sm soft" data-complete="'+lv.code+':'+u.n+'">خلصته</button>')
          +'</div>')
        +'</div></div>';
    }).join('');
    return '<div class="lvl-card '+(open?'open':'locked')+'">'
      +'<div class="lvl-head"><div><b>'+lv.code+' · '+lv.name+'</b><div class="small muted">'+dc+' من '+tc+' وحدة · '+pct+'%</div></div>'
      +(open?'<span class="chip">'+(pct===100?'مكتمل ✓':'مفتوح')+'</span>':'<span class="chip">🔒 يفتح بعد '+planLevels()[levelIndex(lv.code)-1].code+'</span>')+'</div>'
      +'<div class="bar" style="margin:8px 0 10px"><i style="width:'+pct+'%"></i></div>'
      +(open?units:'')
      +'</div>';
  }).join('');
  $('#sc-path').innerHTML=
    '<h1 class="page-h">مساري</h1>'
    +'<p class="small muted" style="margin-bottom:12px">خطة واحدة واضحة: وحدة ورا وحدة، ومفيش حاجة مفتوحة قبل وقتها. ابدأ من '+planStart()+' لحد '+((planLevels().slice(-1)[0]||{}).code||'C2')+'.</p>'
    +'<div class="wrap" style="margin-bottom:14px"><button class="btn soft sm" data-go="level">🎯 عيد اختبار تحديد المستوى</button>'
    +'<button class="btn soft sm" data-go="lessons">📚 كل الوحدات</button></div>'
    +body;
}

/* ---------- placement test ---------- */
const PLACE=[
  {q:'She ___ to work every day.', a:['go','goes','going','gone'], c:1, lv:'A1'},
  {q:'There ___ two chairs in the room.', a:['is','are','be','was'], c:1, lv:'A1'},
  {q:'I have lived here ___ 2019.', a:['for','since','from','during'], c:1, lv:'A2'},
  {q:'If it rains, we ___ at home.', a:['stay','will stay','stayed','would stay'], c:1, lv:'A2'},
  {q:'He is the man ___ car was stolen.', a:['who','which','whose','whom'], c:2, lv:'B1'},
  {q:'I wish I ___ more time yesterday.', a:['have','had','will have','would have'], c:1, lv:'B1'},
  {q:'By next June, she ___ here for five years.', a:['works','will work','will have worked','worked'], c:2, lv:'B2'},
  {q:'The report needs ___ before Friday.', a:['to finish','finishing','finished','finish'], c:1, lv:'B2'},
  {q:'Choose the closest meaning: "I am swamped."', a:['I am free','I am very busy','I am tired','I am late'], c:1, lv:'B1'},
  {q:'Which is most polite at work?', a:['Send it now.','Could you send it when you get a chance?','I need it.','Why is it late?'], c:1, lv:'A2'}
];
let place={i:0,score:0,picked:null,done:false};
function renderLevel(){
  const host=$('#sc-level');
  if(place.done){
    const lvl=placeResult();
    host.innerHTML='<h1 class="page-h">مستواك</h1>'
      +'<div class="card next-card"><div class="wrap" style="justify-content:space-between"><span class="chip">نتيجتك</span><span class="chip">'+place.score+' / '+PLACE.length+'</span></div>'
      +'<h2 style="margin:8px 0 4px">تبدأ من <bdi>'+lvl+'</bdi></h2>'
      +'<p class="small muted">ده تقدير من الأسئلة بس. مهمة الكلام اللي تحت هي اللي تأكد المستوى.</p>'
      +'<div class="wrap" style="margin-top:12px"><button class="btn primary" data-plan="'+lvl+'">امشي على الخطة دي</button>'
      +'<button class="btn soft" data-retake="1">أعد الاختبار</button></div></div>'
      +'<div class="sec-h"><b>مهمة الكلام (فيديو)</b><span class="small muted">دقيقة واحدة</span></div>'
      +'<div class="card"><p class="small">اختار موضوع، اتكلم دقيقة من غير قراية، وسجّل نفسك.</p>'
      +vtWidgetHtml()
      +'</div>';
    return;
  }
  const q=PLACE[place.i];
  host.innerHTML='<h1 class="page-h">حدد مستواك</h1>'
    +'<p class="small muted" style="margin-bottom:10px">10 أسئلة سريعة. جاوب من غير بحث — الغلط هنا مفيد.</p>'
    +'<div class="bar"><i style="width:'+Math.round(place.i/PLACE.length*100)+'%"></i></div>'
    +'<div class="card" style="margin-top:14px"><div class="small muted">سؤال '+(place.i+1)+' من '+PLACE.length+'</div>'
    +'<h2 style="margin:6px 0 12px" dir="ltr">'+q.q+'</h2>'
    +q.a.map(function(t,i){ return '<button class="opt'+(place.picked===i?' picked':'')+'" dir="ltr" data-pickq="'+i+'">'+t+'</button>'; }).join('')
    +'</div>';
}
function placeResult(){ if(place.score>=9) return 'B2'; if(place.score>=7) return 'B1'; if(place.score>=4) return 'A2'; return 'A1'; }

/* ---------- drawer ---------- */
function buildDrawer(){
  if($('#drawer')) return;
  const d=document.createElement('div');
  d.id='drawer'; d.className='drawer'; d.innerHTML=
    '<div class="drawer-panel">'
    +'<div class="drawer-head"><b>المينيو</b><button class="icon-btn" data-drawer="close" aria-label="اقفل">✕</button></div>'
    +'<div class="drawer-sec">مسارك</div>'
    +'<button class="drawer-item" data-go="home"><i>🏠</i>الرئيسية</button>'
    +'<button class="drawer-item" data-go="path"><i>🧭</i>مساري</button>'
    +'<button class="drawer-item" data-go="me"><i>📈</i>تقدمي</button>'
    +'<div class="drawer-sec">تدريب</div>'
    +'<button class="drawer-item" data-go="speak"><i>🎧</i>اتكلم وشادوينج</button>'
    +'<button class="drawer-item" data-go="talk"><i>💬</i>محادثة</button>'
    +'<button class="drawer-item" data-go="words"><i>🗂️</i>الكلمات</button>'
    +'<button class="drawer-item" data-go="write"><i>✍️</i>اكتب</button>'
    +'<div class="drawer-sec">امتحان</div>'
    +'<button class="drawer-item" data-go="level"><i>🎯</i>اختبار تحديد المستوى</button>'
    +'<button class="drawer-item" data-go="exams"><i>📻</i>IELTS والراديو <span class="chip">من B1</span></button>'
    +'<div class="drawer-sec">إعدادات</div>'
    +'<button class="drawer-item" data-act="gender"><i>🎭</i>غيّر المدرّس</button>'
    +'<button class="drawer-item" data-act="sound"><i>🔈</i>الصوت: '+(S.sound?'شغال':'مقفول')+'</button>'
    +'</div>';
  document.body.appendChild(d);
  d.addEventListener('click',function(e){ if(e.target===d) closeDrawer(); });
}
function openDrawer(){ buildDrawer(); $('#drawer').classList.add('show'); document.body.classList.add('no-scroll'); }
function closeDrawer(){ const d=$('#drawer'); if(d) d.classList.remove('show'); document.body.classList.remove('no-scroll'); }

/* ---------- name step ---------- */
function askName(){
  const host=$('#sc-home');
  const old=$('#name-step'); if(old) old.remove();
  const box=document.createElement('div');
  box.id='name-step'; box.className='card name-step';
  box.innerHTML='<div class="small muted">خطوة 1 من 1</div>'
    +'<h2 style="margin:6px 0 10px">إيه اسمك؟</h2>'
    +'<p class="small muted" style="margin-bottom:10px">هستخدمه في الكلام معاك. تقدر تغيّره بعدين من المينيو.</p>'
    +'<input id="name-in" class="name-in" placeholder="اكتب اسمك" autocomplete="off" maxlength="20">'
    +'<button class="btn primary big" id="name-ok" style="margin-top:12px;width:100%">التالي ↓</button>';
  host.insertBefore(box,host.firstChild);
  const inp=box.querySelector('#name-in'); inp.focus();
  const ok=function(){
    const v=inp.value.trim(); if(!v){ inp.focus(); return; }
    S.name=v.split(/\s+/)[0]; save();
    renderHome(); window.scrollTo({top:0,behavior:'smooth'});
    speak('أهلاً '+S.name+'، خلينا نبدأ.');
    toast('تمام يا '+S.name+' 👋');
  };
  box.querySelector('#name-ok').onclick=ok;
  inp.addEventListener('keydown',function(e){ if(e.key==='Enter') ok(); });
  box.scrollIntoView({block:'center',behavior:'smooth'});
}

/* ---------- router additions ---------- */
const _go=go;
go=function(id){
  _go(id);
  if(id==='path') renderPath();
  if(id==='level') renderLevel();
  if($('#drawer')) closeDrawer();
  window.scrollTo(0,0);
};

/* ---------- delegated clicks ---------- */
document.addEventListener('click',function(e){
  const dr=e.target.closest('[data-drawer]');
  if(dr){ openDrawer(); return; }
  const op=e.target.closest('[data-open]');
  if(op){ const p=op.dataset.open.split(':'); openUnit(p[0],parseInt(p[1],10)); return; }
  const cp=e.target.closest('[data-complete]');
  if(cp){ const p=cp.dataset.complete.split(':'); completeStep(p[0],parseInt(p[1],10)); return; }
  const pk=e.target.closest('[data-pickq]');
  if(pk){
    const i=parseInt(pk.dataset.pickq,10);
    place.picked=i;
    if(i===PLACE[place.i].c) place.score++;
    setTimeout(function(){ place.i++; place.picked=null; if(place.i>=PLACE.length){ place.done=true; } renderLevel(); },260);
    return;
  }
  const pl=e.target.closest('[data-plan]');
  if(pl){
    const code=pl.dataset.plan;
    LS.set('planStart',code); S.level=code; save();
    toast('خطتك بقت تبدأ من <bdi>'+code+'</bdi>');
    renderLevel(); renderHome(); go('path');
    return;
  }
  const rt=e.target.closest('[data-retake]');
  if(rt){ place={i:0,score:0,picked:null,done:false}; renderLevel(); return; }
});

/* ---------- boot hook ---------- */
document.addEventListener('DOMContentLoaded',function(){
  buildDrawer();
  const mb=$('#menu-btn'); if(mb) mb.onclick=openDrawer;
  if(!S.gender){ return; }
  if(!LS.get('planStart','')){ LS.set('planStart', S.level||'A1'); }
  renderHome();
});
