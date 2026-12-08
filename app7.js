/* ================= Nour v7 — نقطة البداية (تحديد مستوى إجباري أول مرة) ================= */
/* بيقرا ويكتب في: nour:planStart (المستوى)، nour:startDecided، nour:startSource، nour:startResult
   وبيستخدم S.level + save() عشان باقي الموقع يفتح على نفس المستوى. */
(function(){
  var ORDER=['A1','A2','B1','B2','C1'];
  var PER=3, PASS=2;
  var BANK={
    A1:[
      {q:'She ___ to work every day.', a:['go','goes','going','gone'], c:1},
      {q:'There ___ two chairs in the room.', a:['is','are','be','was'], c:1},
      {q:'My brother ___ in Cairo.', a:['live','lives','living','is live'], c:1}
    ],
    A2:[
      {q:'I have lived here ___ 2019.', a:['for','since','from','during'], c:1},
      {q:'If it rains, we ___ at home.', a:['stay','will stay','stayed','would stay'], c:1},
      {q:'Which is most polite at work?', a:['Send it now.','Could you send it when you get a chance?','I need it.','Why is it late?'], c:1}
    ],
    B1:[
      {q:'He is the man ___ car was stolen.', a:['who','which','whose','whom'], c:2},
      {q:'I wish I ___ more time yesterday.', a:['have','had','will have','would have'], c:1},
      {q:'Choose the closest meaning: "I am swamped."', a:['I am free','I am very busy','I am tired','I am late'], c:1}
    ],
    B2:[
      {q:'By next June, she ___ here for five years.', a:['works','will work','will have worked','worked'], c:2},
      {q:'The report needs ___ before Friday.', a:['to finish','finishing','finished','finish'], c:1},
      {q:'Had I known earlier, I ___ differently.', a:['would act','would have acted','acted','will act'], c:1}
    ],
    C1:[
      {q:'No sooner ___ the door than the phone rang.', a:['he had closed','had he closed','he closed','did he close'], c:1},
      {q:'The proposal was turned ___ by the board.', a:['down','off','out','over'], c:0},
      {q:'Choose the closest meaning: "The findings are far from conclusive."', a:['They settle the question.','They do not settle the question.','They are false.','They are complete.'], c:1}
    ]
  };
  var V={stage:'ask',li:0,qi:0,right:0,liRight:0,liAsked:0,asked:0,total:0,result:null};

  function needStart(){ return !LS.get('startDecided',false) || !LS.get('planStart',''); }
  function startLevel(){ return LS.get('planStart','')||'A1'; }
  function allLevels(){
    try{ if(typeof planLevels==='function') return planLevels().map(function(l){ return l.code; }); }catch(e){}
    return ['A1','A2','B1','B2','C1','C2'];
  }

  /* ---------- الكتابة في التقدم ---------- */
  function setStart(level,source,res){
    LS.set('planStart',level);
    LS.set('startDecided',true);
    LS.set('startSource',source);
    LS.set('startResult',res||{level:level,at:new Date().toISOString()});
    try{ S.level=level; save(); }catch(e){}
    V={stage:'ask',li:0,qi:0,right:0,liRight:0,liAsked:0,asked:0,total:0,result:null};
    try{ toast('تمام، هتبدأ من '+level); }catch(e){}
    try{ renderHome(); }catch(e){}
    go('home');
  }

  /* ---------- الاختبار ---------- */
  function maxQ(){ var n=0; for(var i=0;i<ORDER.length;i++) n+=PER; return n; }
  function answer(oi){
    var lv=ORDER[V.li], q=BANK[lv][V.qi];
    V.asked++; V.liAsked++;
    if(oi===q.c){ V.right++; V.liRight++; V.total++; }
    V.qi++;
    var wrong=V.liAsked-V.liRight;
    /* المستوى بيتحسم بدري: 2 صح = عدّى، 2 غلط = وقف */
    if(V.liRight>=PASS){
      V.li++; V.qi=0; V.liRight=0; V.liAsked=0; V.right=0;
      if(V.li>=ORDER.length){ finish(); return; }
      paint(); return;
    }
    if(wrong>=PER-PASS+1){ finish(); return; }
    paint();
  }
  function finish(){
    var level=V.li>0?ORDER[Math.min(V.li,ORDER.length)-1]:'A1';
    V.stage='result'; V.result={level:level,right:V.total,asked:V.asked,at:new Date().toISOString()};
    paint();
  }

  /* ---------- الرسم ---------- */
  function paint(){
    var host=document.getElementById('sc-start'); if(!host) return;
    if(V.stage==='ask'){
      host.innerHTML='<h1 class="page-h">نبدأ منين؟</h1>'
        +'<p class="small muted" style="margin-bottom:12px">محتاجين نعرف نقطة البداية قبل ما الخطة تترتب. اختار طريق واحد، وخد دقيقتين بالكتير.</p>'
        +'<div class="card next-card">'
          +'<span class="chip">الطريق الأسرع</span>'
          +'<h2 style="margin:8px 0 4px">اختبار سريع</h2>'
          +'<p class="small muted">6 لـ12 سؤال، بيقف أول ما الإجابات تضعف. النتيجة بتحدد مستواك.</p>'
          +'<div class="wrap" style="margin-top:12px"><button class="btn primary big" data-start-ask="test">ابدأ الاختبار</button></div>'
        +'</div>'
        +'<div class="card" style="margin-top:12px">'
          +'<h2 style="margin:2px 0 4px">أنا عارف مستواي</h2>'
          +'<p class="small muted">اختار المستوى اللي انت فيه دلوقتي.</p>'
          +'<div class="wrap" style="margin-top:12px"><button class="btn soft" data-start-ask="pick">اختار مستواي</button></div>'
        +'</div>'
        +'<p class="small muted" style="margin-top:14px">مش متأكد؟ اعمل الاختبار. تقدر تغيّر نقطة البداية بعدين من "مساري" أو "تقدمي" من غير ما تمسح أي تقدم.</p>';
      return;
    }
    if(V.stage==='pick'){
      var lvs=allLevels();
      host.innerHTML='<h1 class="page-h">اختار مستواك</h1>'
        +'<p class="small muted" style="margin-bottom:12px">المستوى ده وكل اللي تحته هيتفتحوا على طول، واللي فوقه بس هو المقفول.</p>'
        +'<div class="card"><div class="wrap">'
        +lvs.map(function(c){ return '<button class="btn" data-start-pick="'+c+'" style="min-width:92px">'+c+'</button>'; }).join(' ')
        +'</div></div>'
        +'<div class="wrap" style="margin-top:14px"><button class="btn sm soft" data-start-ask="ask">‹ رجوع</button></div>';
      return;
    }
    if(V.stage==='test'){
      var lv=ORDER[V.li], q=BANK[lv][V.qi], doneQ=V.asked, total=maxQ();
      host.innerHTML='<h1 class="page-h">تحديد المستوى</h1>'
        +'<div class="wrap" style="margin-bottom:8px"><span class="chip">'+lv+'</span><span class="chip">سؤال '+V.asked+'</span></div>'
        +'<div class="bar"><i style="width:'+Math.round(doneQ/total*100)+'%"></i></div>'
        +'<div class="card" style="margin-top:14px">'
          +'<div class="small muted">سؤال '+(V.qi+1)+' من '+PER+' في مستوى '+lv+'</div>'
          +'<h2 style="margin:6px 0 12px" dir="ltr">'+q.q+'</h2>'
          +q.a.map(function(t,i){ return '<button class="opt" dir="ltr" data-start-opt="'+i+'">'+t+'</button>'; }).join('')
        +'</div>'
        +'<p class="small muted" style="margin-top:10px">جاوب من غير بحث. الغلط هنا مفيد.</p>';
      return;
    }
    /* result */
    var r=V.result||{level:'A1',right:0,asked:0};
    host.innerHTML='<h1 class="page-h">خلصت</h1>'
      +'<div class="card next-card">'
        +'<div class="wrap" style="justify-content:space-between"><span class="chip">نتيجتك</span><span class="chip">'+r.right+' / '+r.asked+'</span></div>'
        +'<h2 style="margin:8px 0 4px">تبدأ من <bdi>'+r.level+'</bdi></h2>'
        +'<p class="small muted">ده تقدير من الأسئلة. '+r.level+' وكل اللي تحته مفتوحين، واللي فوقه مقفول لحد ما تخلص اللي انت فيه.</p>'
        +'<div class="wrap" style="margin-top:12px">'
          +'<button class="btn primary big" data-start-go="'+r.level+'">ابدأ من '+r.level+'</button>'
          +'<button class="btn soft" data-start-ask="test">أعد الاختبار</button>'
          +'</div>'
      +'</div>';
  }

  /* ---------- شاشة البداية إجبارية أول مرة ---------- */
  var _go=window.go;
  window.go=function(id,opts){
    try{
      if(id!=='start' && id!=='onboard' && S.gender && S.name && needStart()) id='start';
    }catch(e){}
    var r=_go.apply(this,[id,opts]);
    if(id==='start') paint();
    return r;
  };

  var _rh=window.renderHome;
  window.renderHome=function(){
    try{
      if(S.gender && S.name && needStart()){
        document.querySelectorAll('.screen').forEach(function(el){ el.classList.remove('active'); });
        var t=document.getElementById('sc-start'); if(t) t.classList.add('active');
        V.stage='ask'; paint();
        return;
      }
    }catch(e){}
    var r=_rh.apply(this,arguments);
    try{
      var host=document.getElementById('sc-home');
      if(host && !document.getElementById('start-line')){
        var lv=startLevel();
        var box=document.createElement('div');
        box.className='card'; box.id='start-line';
        box.style.cssText='display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px 12px;margin-bottom:10px';
        box.innerHTML='<span class="small">بتتعلم من مستوى <b>'+lv+'</b></span>'
          +'<button class="btn sm soft" data-act="change-start">غيّر</button>';
        host.insertBefore(box, host.firstChild);
      }
    }catch(e){}
    return r;
  };

  /* شيب تغيير نقطة البداية في مساري وتقدمي */
  function chip(){
    var lv=startLevel();
    return '<div class="card" id="start-line2" style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px 12px;margin-bottom:12px">'
      +'<span class="small">نقطة البداية: <b>'+lv+'</b></span>'
      +'<button class="btn sm soft" data-act="change-start">غيّر</button></div>';
  }
  function wrapScreen(name,sel){
    var f=window[name];
    if(typeof f!=='function') return;
    window[name]=function(){
      var r=f.apply(this,arguments);
      try{
        var host=document.querySelector(sel);
        if(host && !document.getElementById('start-line2')){
          var d=document.createElement('div'); d.innerHTML=chip();
          host.insertBefore(d.firstChild, host.firstChild);
        }
      }catch(e){}
      return r;
    };
  }
  wrapScreen('renderPath','#sc-path');
  wrapScreen('renderMe','#sc-me');

  /* ---------- الخطة مش مقفولة على اللي حدد نقطة بدايته ---------- */
  var _pu=window.planUnlocked;
  window.planUnlocked=function(){
    try{ if(LS.get('startDecided',false)||LS.get('planStart','')) return true; }catch(e){}
    return _pu?_pu.apply(this,arguments):false;
  };

  /* ---------- الأحداث ---------- */
  document.addEventListener('click',function(e){
    var b=e.target.closest?e.target.closest('[data-act="change-start"],[data-start-ask],[data-start-pick],[data-start-opt],[data-start-go]'):null;
    if(!b) return;
    if(b.getAttribute('data-act')==='change-start'){ V.stage='ask'; go('start'); return; }
    var ask=b.getAttribute('data-start-ask');
    if(ask){ V.stage=(ask==='test')?'test':(ask==='pick')?'pick':'ask'; if(ask==='test'){ V.li=0;V.qi=0;V.right=0;V.liRight=0;V.liAsked=0;V.asked=0;V.total=0;V.result=null; } paint(); return; }
    var pk=b.getAttribute('data-start-pick');
    if(pk){ setStart(pk,'pick',null); return; }
    var op=b.getAttribute('data-start-opt');
    if(op!==null&&op!==undefined&&op!==''){ answer(parseInt(op,10)); return; }
    var gl=b.getAttribute('data-start-go');
    if(gl){ setStart(gl,'test',V.result); return; }
  },true);
})();
