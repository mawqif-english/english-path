/* ================= Nour v4 — placement test: real score + review ================= */
/* explanations for each wrong option (index-aligned with PLACE[i].a) */
const WHY_WRONG=[
  ['go للمضارع مع I/you/we/they، مش مع she.','going بتيجي بعد be (she is going) مش لوحدها.','gone تصريف تالت بعد have، ومش مكانها هنا.'],
  ['is للمفرد، وهنا عندنا اتنين (two chairs).','be مش بيتصرف لوحده في الجملة.','was ماضي، والكلام عن الحاضر.'],
  ['for بتيجي مع مدة (for five years) مش مع سنة بداية.','from مش بنستخدمها كده مع المضارع التام.','during مع فترة، مش نقطة بداية زي 2019.'],
  ['stay من غير will مش طبيعية في نتيجة الشرط الأول.','stayed ماضي، والشرط هنا عن حاضر/مستقبل.','would stay للحالة التخيلية (second conditional) مش للشرط الأول.'],
  ['who للشخص اللي بيعمل الفعل، مش للملكية.','which للأشياء، مش للأشخاص.','whom مفعول به، مش ملكية.'],
  ['have مضارع، وwish عن حاجة فاتت بيتطلب ماضي.','will مش بتيجي بعد wish.','would have لازم بعدها had + التصريف التالت.'],
  ['works مضارع بسيط ومش بيدي معنى "هتبقى خلّصت المدة".','will work مش بتبيّن إن الخمس سنين هتكتمل.','worked ماضي، والجملة عن المستقبل.'],
  ['to finish معناه إن التقرير هو اللي هينفّذ، وده مش المقصود.','finished مش الشكل الصح بعد need.','finish من غير ing مش صح في التركيب ده.'],
  ['العكس: free يعني فاضي.','tired يعني تعبان، مش نفس المعنى.','late يعني متأخر.'],
  ['أمر مباشر وجاف في بيئة العمل.','مباشر جدًا من غير طلب مؤدب.','فيه اتهام للمخاطب، مش أسلوب مؤدب.']
];
const WHY_OK=[
  'مع she في المضارع البسيط بنزود -s: goes.',
  'two chairs جمع، فبنستخدم are.',
  'since مع نقطة بداية محددة في الزمن زي 2019.',
  'الشرط الأول: If + مضارع، والنتيجة will + المصدر.',
  'whose للملكية (عربيته اتسرقت).',
  'I wish عن حاجة فاتت بيتطلب الماضي: had.',
  'By + وقت مستقبلي بيدي future perfect: will have worked.',
  'need + ing معناها إن الحاجة محتاجة تتعمل.',
  'swamped معناها غرقان في شغل = مشغول جدًا.',
  'Could you … when you get a chance? أسلوب مؤدب ومهني.'
];
function placeResult(){
  const s=place.score||0;
  if(s>=9) return 'B2';
  if(s>=7) return 'B1';
  if(s>=4) return 'A2';
  return 'A1';
}
function reviewRow(q,idx,ans){
  const right=q.a[q.c];
  const mine=(ans&&ans.pick!=null&&q.a[ans.pick]!=null)?q.a[ans.pick]:'—';
  const ok=!!(ans&&ans.ok);
  const why=ok?((WHY_OK[idx]||q.why||'')):((WHY_WRONG[idx]&&WHY_WRONG[idx][ans?ans.pick:0])||q.why||'');
  return '<div class="rv '+(ok?'ok':'no')+'">'
    +'<div class="rv-q"><span class="rv-b">'+(ok?'✓':'✗')+'</span><span dir="ltr">'+q.q+'</span></div>'
    +'<div class="rv-line"><span class="muted">إجابتك:</span> <bdi dir="ltr">'+mine+'</bdi></div>'
    +(ok?'':'<div class="rv-line"><span class="muted">الصح:</span> <b dir="ltr">'+right+'</b></div>')
    +'<div class="rv-why">'+why+'</div></div>';
}
function renderLevel(){
  const host=$('#sc-level');
  if(place.done){
    const lvl=placeResult();
    const answers=place.answers||[];
    const review=PLACE.map(function(q,i){ return reviewRow(q,i,answers[i]); }).join('');
    host.innerHTML='<h1 class="page-h">مستواك</h1>'
      +'<div class="card next-card"><div class="wrap" style="justify-content:space-between"><span class="chip">نتيجتك</span><span class="chip">'+place.score+' / '+PLACE.length+'</span></div>'
      +'<h2 style="margin:8px 0 4px">تبدأ من <bdi>'+lvl+'</bdi></h2>'
      +'<p class="small muted">التقدير ده من '+PLACE.length+' أسئلة: 0–3 = A1، 4–6 = A2، 7–8 = B1، 9–10 = B2. مهمة الكلام اللي تحت هي اللي تأكد المستوى.</p>'
      +'<div class="wrap" style="margin-top:12px"><button class="btn primary" data-plan="'+lvl+'">امشي على الخطة دي</button>'
      +'<button class="btn soft" data-retake="1">أعد الاختبار</button></div></div>'
      +'<div class="sec-h"><b>تصحيح الأسئلة</b><span class="small muted">'+place.score+' صح من '+PLACE.length+'</span></div>'
      +'<div class="card rv-wrap">'+review+'</div>'
      +'<div class="sec-h"><b>مهمة الكلام (فيديو)</b><span class="small muted">دقيقة واحدة</span></div>'
      +'<div class="card"><p class="small">الفيديو مش بيدخل في حساب مستواك — هو لتقييم النطق بس. اختار موضوع من التلاتة، اتكلم دقيقة من غير قراية، وسجّل نفسك.</p>'
      +'<div class="lz-h2" style="margin-top:8px">المواضيع</div>'
      +'<div class="vt-topic"><b dir="ltr">1. Talk about your normal day.</b><span class="small muted">يومك من الصبح للليل: بتصحى امتى، بتعمل إيه، وبتنام امتى.</span></div>'
      +'<div class="vt-topic"><b dir="ltr">2. Describe your hometown.</b><span class="small muted">بلدك: كبيرة ولا صغيرة، وإيه أكتر حاجة بتحبها فيها.</span></div>'
      +'<div class="vt-topic"><b dir="ltr">3. What do you do for work?</b><span class="small muted">شغلك أو دراستك، وإيه أصعب حاجة فيها.</span></div>'
      +vtWidgetHtml()
      +'</div>';
    return;
  }
  const q=PLACE[place.i];
  host.innerHTML='<h1 class="page-h">حدد مستواك</h1>'
    +'<p class="small muted" style="margin-bottom:10px">10 أسئلة سريعة. جاوب من غير بحث — التصحيح بيظهر في الآخر.</p>'
    +'<div class="bar"><i style="width:'+Math.round(place.i/PLACE.length*100)+'%"></i></div>'
    +'<div class="card" style="margin-top:14px"><div class="small muted">سؤال '+(place.i+1)+' من '+PLACE.length+'</div>'
    +'<h2 style="margin:6px 0 12px" dir="ltr">'+q.q+'</h2>'
    +q.a.map(function(t,i){ return '<button class="opt'+(place.picked===i?' picked':'')+'" dir="ltr" data-pickq="'+i+'">'+t+'</button>'; }).join('')
    +'</div>';
}

/* record every answer (runs after the base handler, before it advances) */
document.addEventListener('click',function(e){
  const b=e.target.closest('[data-pickq]');
  if(!b) return;
  const pick=parseInt(b.dataset.pickq,10);
  const qi=place.i;
  if(qi>=PLACE.length) return;
  place.answers=place.answers||[];
  if(!place.answers[qi]) place.answers[qi]={q:qi,pick:pick,ok:pick===PLACE[qi].c};
});

/* keep answers across the base retake reset */
document.addEventListener('click',function(e){
  const r=e.target.closest('[data-retake]');
  if(r){ place.answers=[]; }
},true);
