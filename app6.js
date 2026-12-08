/* app6.js — شاشة «اسمع»: نصوص قصيرة بثلاث سرعات + أسئلة فهم + جلسة يومية.
   بتحمّل بعد app.js/app2.js، وبتلفّ go() و renderHome() عشان تضيف الشاشة والكارت
   من غير ما نلمس ملفات التطبيق نفسها. التقدم كله في localStorage. */
(function(){
  var LSKEY='nour:listen';
  function loadST(){
    var st={};
    try{ st=JSON.parse(localStorage.getItem(LSKEY)||'{}')||{}; }catch(e){ st={}; }
    st.items=st.items||{}; st.cur=st.cur||'A1'; st.days=st.days||[]; st.last=st.last||'';
    return st;
  }
  var ST=loadST();
  function saveST(){ try{ localStorage.setItem(LSKEY,JSON.stringify(ST)); }catch(e){} }
  function today(){ var d=new Date(); return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2); }
  function addDays(n){ var d=new Date(); d.setDate(d.getDate()+n); return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2); }
  function itemsOf(lv){ return LISTEN.items.filter(function(i){ return i.lvl===lv; }); }
  function speeds(lv){ return LISTEN.ladder[lv]||[100]; }
  function stOf(id){ if(!ST.items[id]) ST.items[id]={ok:[0,0,0],step:0,due:''}; return ST.items[id]; }
  function passedCount(lv){ return itemsOf(lv).filter(function(i){ var s=ST.items[i.id]; return s&&s.step>=3; }).length; }
  var FULL=['A1','A2','B1','B2','C1','C2'];
  function startLv(){
    try{ if(typeof planStart==='function') return planStart(); }catch(e){}
    return 'A1';
  }
  function levelUnlocked(lv){
    var i=FULL.indexOf(lv); if(i<0) return false;
    var si=FULL.indexOf(startLv()); if(si<0) si=0;
    if(i<=si) return true;                 /* نقطة البداية وكل اللي تحتها مفتوح */
    if(i===0) return true;
    var prev=LISTEN.levels[LISTEN.levels.indexOf(lv)-1];
    return prev?passedCount(prev)>=4:false;
  }
  function itemLabel(it){ return it.t; }

  /* ---------- الصوت ---------- */
  var CUR=null;
  function stopAll(){
    try{ if(typeof stopAudio==='function') stopAudio(); }catch(e){}
    try{ if(typeof stopSpeech==='function') stopSpeech(); }catch(e){}
    if(CUR){ try{ CUR.pause(); CUR.currentTime=0; }catch(e){} CUR=null; }
  }
  function fileUrl(text,speed){
    var id=(typeof voiceId==='function')?voiceId(text):null;
    if(!id) return null;
    var tag='s'+('00'+speed).slice(-3);
    return 'audio/'+id+'-'+tag+'.ogg';
  }
  function playText(text,speed,btn){
    stopAll();
    var url=fileUrl(text,speed);
    var fallback=function(){
      if(!window.speechSynthesis) return;
      try{
        speechSynthesis.cancel();
        var u=new SpeechSynthesisUtterance(text);
        u.lang='en-US'; u.rate=Math.max(0.5,Math.min(1.5,speed/100));
        var v=(typeof pickVoice==='function')?pickVoice('en-US'):null; if(v) u.voice=v;
        if(btn){ btn.classList.add('playing'); u.onend=function(){ btn.classList.remove('playing'); }; }
        speechSynthesis.speak(u);
      }catch(e){}
    };
    if(!url){ fallback(); return; }
    try{
      var a=new Audio(url); CUR=a;
      a.onerror=function(){ fallback(); };
      var p=a.play();
      if(p&&p.catch) p.catch(function(err){
        if(err&&err.name==='NotAllowedError'){ fallback(); } else { fallback(); }
      });
    }catch(e){ fallback(); }
  }

  /* ---------- حالة الجلسة ---------- */
  var V={it:null,step:0,ans:[null,null,null],gap:'',shown:false,graded:false,session:[],idx:0};

  function queue(){
    var t=today(), out=[], i, it;
    /* المستحق للمراجعة أولاً */
    var due=[];
    for(i=0;i<LISTEN.items.length;i++){
      it=LISTEN.items[i];
      var s=ST.items[it.id];
      if(s&&s.due&&s.due<=t&&s.step<3) due.push(it);
    }
    due.sort(function(a,b){ return (ST.items[a.id].due<ST.items[b.id].due)?-1:1; });
    for(i=0;i<due.length&&out.length<2;i++) out.push(due[i]);
    /* بند جديد من المستوى الحالي */
    var fresh=itemsOf(ST.cur).filter(function(x){ return !ST.items[x.id]; });
    if(fresh.length) out.push(fresh[0]);
    /* لو مفيش مستحق ولا جديد: مراجعة أخف على أول بند */
    if(!out.length){
      var any=itemsOf(ST.cur).filter(function(x){ return ST.items[x.id]; });
      if(any.length) out.push(any[0]);
      else if(itemsOf(ST.cur).length) out.push(itemsOf(ST.cur)[0]);
    }
    return out;
  }
  function streakDays(){
    var d=ST.days.slice().sort(); if(!d.length) return 0;
    var n=1, cur=new Date(d[d.length-1]+'T00:00:00');
    for(var i=d.length-2;i>=0;i--){
      var p=new Date(d[i]+'T00:00:00');
      var diff=Math.round((cur-p)/86400000);
      if(diff===1){ n++; cur=p; } else if(diff===0){ continue; } else break;
    }
    return n;
  }

  /* ---------- الشاشة ---------- */
  function renderListen(){
    var host=document.getElementById('sc-listen'); if(!host) return;
    var lv=ST.cur, sp=speeds(lv);
    var chips=LISTEN.levels.map(function(l){
      var n=passedCount(l), un=levelUnlocked(l);
      return '<button class="btn sm '+(l===lv?'primary':'soft')+'" data-lv="'+l+'" '+(un?'':'disabled')+'>'+(un?l:l+' 🔒')+' · '+n+'/5</button>';
    }).join(' ');
    var q=queue();
    var qLines=q.map(function(it){
      var s=ST.items[it.id]||{step:0};
      return '<li>'+it.t+' <span class="chip">'+it.lvl+' · '+(s.step>0?('سرعة '+speeds(it.lvl)[Math.min(s.step,2)]/100+'×'):'جديد')+'</span></li>';
    }).join('');
    var todayDone=ST.last===today();
    host.innerHTML=
      '<h1 class="page-h">اسمع</h1>'+
      '<p class="small muted" style="margin-bottom:12px">نص قصير تسمعه بسرعة تبدأ بطيئة وتزيد خطوة خطوة، وبعد كل سرعة أسئلة فهم. الملفات مسجّلة بصوت حقيقي، مش صوت الجهاز.</p>'+
      '<div class="wrap" style="margin-bottom:14px">'+
        '<button class="btn sm primary" data-lspeed="1">🐢 السرعة</button>'+
        '<button class="btn sm soft" disabled>🎵 أغاني (قريب)</button>'+
      '</div>'+
      '<div class="card">'+
        '<div class="wrap" style="justify-content:space-between"><b>جلسة النهاردة</b>'+
        '<span class="chip">'+(todayDone?'خلصتها ✓':'7 دقايق')+'</span></div>'+
        '<p class="small muted" style="margin:6px 0 8px">'+(q.length?('مستني منك '+q.length+' بند: مراجعة من اللي عدّى + واحد جديد على سرعتك.'):'مفيش حاجة مستحقة. اختار نص من تحت.')+'</p>'+
        '<ul class="small" style="margin:0 18px 10px;line-height:1.9">'+qLines+'</ul>'+
        '<div class="wrap">'+
          (q.length?'<button class="btn primary" data-act="start">▶️ ابدأ الجلسة</button>':'')+
          '<span class="chip">أيام متتابعة: '+streakDays()+'</span>'+
        '</div>'+
      '</div>'+
      '<div class="sec-h" style="margin-top:16px"><b>المستويات</b><span class="small muted">5 نصوص لكل مستوى</span></div>'+
      '<div class="wrap" style="margin-bottom:12px">'+chips+'</div>'+
      '<div class="card">'+
        '<b class="small">نصوص '+lv+'</b>'+
        '<div id="ls-list" style="margin-top:8px"></div>'+
      '</div>'+
      '<p class="small muted" style="margin-top:14px">كل نص بيتفتح على 3 سرعات: '+
        sp.map(function(s){ return (s/100)+'×'; }).join(' ← ')+
        '. تعدّي السرعة لما تجيب 2 من 3 صح + سطر الإملاء.</p>';
    renderList();
    var lvb=host.querySelectorAll('[data-lv]');
    for(var i=0;i<lvb.length;i++) lvb[i].onclick=function(){ ST.cur=this.getAttribute('data-lv'); saveST(); renderListen(); };
    var spb=host.querySelector('[data-lspeed]');
    if(spb) spb.onclick=function(){ var l=document.getElementById('ls-list'); if(l) l.scrollIntoView({behavior:'smooth',block:'start'}); if(typeof toast==='function') toast('اختار نص من القايمة وابدأ بأبطأ سرعة 🐢'); };
    var sb=host.querySelector('[data-act="start"]');
    if(sb) sb.onclick=function(){ V.session=queue(); V.idx=0; openItem(V.session[0]); };
  }
  function renderList(){
    var box=document.getElementById('ls-list'); if(!box) return;
    var lv=ST.cur, sp=speeds(lv);
    box.innerHTML=itemsOf(lv).map(function(it){
      var s=ST.items[it.id]||{step:0,ok:[0,0,0],due:''};
      var dots=sp.map(function(x,i){ return '<span class="chip">'+(i+1)+' '+(s.ok&&s.ok[i]?'✓':'·')+'</span>'; }).join(' ');
      var stateTxt=s.step>=3?'خلصته':(s.due&&s.due<=today()?'مستحق النهاردة':(s.step>0?'جاي على سرعة '+(sp[Math.min(s.step,2)]/100)+'×':'جديد'));
      return '<div class="row" style="display:flex;gap:8px;align-items:center;justify-content:space-between;padding:8px 0;border-top:1px solid var(--line)">'+
        '<div><b class="small">'+itemLabel(it)+'</b><div class="small muted">'+stateTxt+'</div></div>'+
        '<div class="wrap">'+dots+' <button class="btn sm soft" data-lopen="'+it.id+'">افتح</button></div></div>';
    }).join('');
    var bs=box.querySelectorAll('[data-lopen]');
    for(var i=0;i<bs.length;i++) bs[i].onclick=function(){
      var id=this.getAttribute('data-lopen');
      var it=LISTEN.items.filter(function(x){ return x.id===id; })[0];
      V.session=[it]; V.idx=0; openItem(it);
    };
  }

  /* ---------- تدريب بند ---------- */
  function openItem(it){
    var s=stOf(it.id);
    V.it=it; V.step=Math.min(s.step,2); V.ans=[null,null,null]; V.gap=''; V.shown=false; V.graded=false;
    paint();
  }
  function paint(){
    var host=document.getElementById('sc-listen'); if(!host||!V.it) return;
    var it=V.it, sp=speeds(it.lvl), speed=sp[V.step];
    var qs=it.q.map(function(q,qi){
      var opts=q.o.map(function(o,oi){
        var cls='btn sm soft';
        if(V.graded){ if(oi===q.a) cls='btn sm primary'; else if(V.ans[qi]===oi) cls='btn sm warm'; }
        else if(V.ans[qi]===oi) cls='btn sm primary';
        return '<button class="'+cls+'" data-q="'+qi+'" data-o="'+oi+'" '+(V.graded?'disabled':'')+'>'+o+'</button>';
      }).join(' ');
      return '<div style="margin-top:12px"><b class="small">'+(qi+1)+'. '+q.q+'</b><div class="wrap" style="margin-top:6px">'+opts+'</div></div>';
    }).join('');
    var right=V.graded?V.it.q.reduce(function(a,q,i){ return a+((V.ans[i]===q.a)?1:0); },0):0;
    var gapOk=V.graded?(String(V.gap).trim().toLowerCase()===it.gap.w.toLowerCase()):false;
    var passed=V.graded&&(right>=2&&gapOk);
    host.innerHTML=
      '<div class="wrap" style="margin-bottom:8px"><button class="btn sm soft" data-act="back">‹ رجوع</button>'+
        '<span class="chip">'+it.lvl+'</span><span class="chip">سرعة '+(speed/100)+'×</span>'+
        '<span class="chip">خطوة '+(V.step+1)+' من 3</span></div>'+
      '<h1 class="page-h" style="margin-top:0">'+it.t+'</h1>'+
      '<div class="card">'+
        '<div class="wrap">'+
          '<button class="btn primary" data-act="play">▶️ اسمع</button>'+
          (V.step>0?'<button class="btn soft" data-act="play-fast">🐇 أسرع ('+(sp[Math.min(V.step+1,2)]/100)+'×)</button>':'')+
          '<button class="btn soft" data-act="show">👁️ الترجمة</button>'+
        '</div>'+
        '<p class="small muted" style="margin-top:10px">اسمع مرتين قبل ما تفتح الترجمة. مش مهم تفهم كل كلمة، المهم الإجابة.</p>'+
        (V.shown?'<p class="small" dir="rtl" style="margin-top:8px;line-height:1.9">'+it.ar+'</p>':'')+
      '</div>'+
      '<div class="card">'+qs+
        '<div style="margin-top:14px"><b class="small">4. سطر الإملاء — اكتب الكلمة الناقصة</b>'+
          '<p class="en" dir="ltr" style="margin:6px 0;text-align:left">'+it.gap.s+'</p>'+
          '<input id="ls-gap" value="'+(V.gap||'').replace(/"/g,'&quot;')+'" '+(V.graded?'disabled':'')+
          ' placeholder="الكلمة" style="width:100%;padding:11px;border-radius:12px;border:1px solid var(--line);background:var(--bg);color:var(--ink);font:inherit">'+
          (V.graded?'<p class="small" style="margin-top:6px">'+(gapOk?'✓ صح':'✗ الصح: <bdi dir="ltr">'+it.gap.w+'</bdi>')+'</p>':'')+
        '</div>'+
      '</div>'+
      (V.graded?
        '<div class="card" style="background:var(--brand-soft);border-color:transparent">'+
          '<b>'+(passed?'عدّيت السرعة دي ✓':'لسه محتاج مرة تانية')+'</b>'+
          '<p class="small" style="margin-top:6px">صح ' +right+' من 3 + الإملاء '+(gapOk?'صح':'غلط')+'. '+
          (passed?(V.step<2?'السرعة اللي بعدها اتفتحت.':'خلصت النص ده بكل سرعاته.'):'هيترجع لك تاني بكرة على نفس السرعة.')+'</p>'+
          '<div class="wrap" style="margin-top:10px">'+
            (passed&&V.step<2?'<button class="btn primary" data-act="next-step">جرّب السرعة اللي بعدها ›</button>':'')+
            '<button class="btn soft" data-act="back">رجوع للقائمة</button>'+
          '</div>'+
        '</div>'
      :
        '<div class="wrap" style="margin-top:12px"><button class="btn primary" data-act="grade">صحّح إجاباتي</button></div>');
    var g=document.getElementById('ls-gap');
    if(g) g.oninput=function(){ V.gap=this.value; };
    var qb=host.querySelectorAll('[data-q]');
    for(var i=0;i<qb.length;i++) qb[i].onclick=function(){
      if(V.graded) return;
      V.ans[+this.getAttribute('data-q')]=+this.getAttribute('data-o');
      paint();
    };
    var ab=host.querySelectorAll('[data-act]');
    for(var j=0;j<ab.length;j++) ab[j].onclick=function(){
      var a=this.getAttribute('data-act');
      if(a==='back'){ renderListen(); return; }
      if(a==='play'){ playText(V.it.en,speed,this); return; }
      if(a==='play-fast'){ playText(V.it.en,sp[Math.min(V.step+1,2)],this); return; }
      if(a==='show'){ V.shown=true; paint(); return; }
      if(a==='grade'){ grade(); return; }
      if(a==='next-step'){ var s=stOf(V.it.id); V.step=Math.min(s.step,2); V.ans=[null,null,null]; V.gap=''; V.graded=false; V.shown=false; paint(); return; }
    };
  }
  function grade(){
    if(!V.it) return;
    var it=V.it, s=stOf(it.id);
    var right=it.q.reduce(function(a,q,i){ return a+((V.ans[i]===q.a)?1:0); },0);
    var gapOk=String(V.gap).trim().toLowerCase()===it.gap.w.toLowerCase();
    V.graded=true;
    if(right>=2&&gapOk){
      s.ok[V.step]=1;
      if(V.step+1>s.step) s.step=Math.min(V.step+1,3);
      s.due=addDays([1,3,7][Math.min(V.step,2)]);
      if(s.step>=3) s.due=addDays(30);
    } else {
      s.due=addDays(1);
    }
    if(!ST.days.length||ST.days[ST.days.length-1]!==today()) ST.days.push(today());
    ST.last=today();
    saveST();
    paint();
  }

  /* ---------- الشاشة والمداخل ---------- */
  var _go=window.go;
  window.go=function(id,opts){
    if(id==='listen'){
      try{ if(typeof releaseMics==='function') releaseMics(); }catch(e){}
      try{ if(typeof stopSpeech==='function') stopSpeech(); }catch(e){}
      stopAll();
      var els=document.querySelectorAll('.screen');
      for(var i=0;i<els.length;i++) els[i].classList.remove('active');
      var t=document.getElementById('sc-listen'); if(t) t.classList.add('active');
      var nb=document.querySelectorAll('.nav button');
      for(var k=0;k<nb.length;k++) nb[k].classList.toggle('active', nb[k].getAttribute('data-go')===id);
      try{ window.scrollTo({top:0,behavior:'smooth'}); }catch(e){}
      renderListen();
      try{ history.pushState({sc:id},'','#listen'); }catch(e){}
      return;
    }
    return _go.apply(this,arguments);
  };
  var _rh=window.renderHome;
  window.renderHome=function(){
    var r=_rh&&_rh.apply(this,arguments);
    try{
      var tools=document.querySelector('#sc-home .tools');
      if(tools&&!tools.querySelector('[data-go="listen"]')){
        var b=document.createElement('button');
        b.className='tool'; b.setAttribute('data-go','listen');
        b.innerHTML='<i>🎧</i>اسمع';
        tools.appendChild(b);
      }
    }catch(e){}
    return r;
  };
})();
