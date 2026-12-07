/* ================= Nour v5 — placement invite after the name step ================= */
const _renderHome5=renderHome;
renderHome=function(){
  _renderHome5();
  if(!S.gender || !S.name) return;
  if(LS.get('startDecided',false)) return;
  const host=$('#sc-home'); if(!host || $('#invite-card')) return;
  const card=document.createElement('div');
  card.id='invite-card'; card.className='card invite-card';
  card.innerHTML='<span class="chip">خطوة أولى · 5 دقايق</span>'
    +'<h2 style="margin:8px 0 6px">اعرف مستواك قبل ما تبدأ</h2>'
    +'<p class="small muted">10 أسئلة سريعة + مهمة كلام بالكاميرا. الأسئلة هي اللي بتحدد مستواك، والفيديو لتقييم النطق. بعدها تتبني لك خطة على مقاسك.</p>'
    +'<div class="wrap" style="margin-top:12px"><button class="btn primary big" data-invite="test">حدد مستواك</button>'
    +'<button class="btn soft" data-invite="skip">تخطى وابدأ من A1</button></div>';
  const step=$('#name-step');
  if(step && step.nextSibling) host.insertBefore(card, step.nextSibling);
  else if(step) host.appendChild(card);
  else host.insertBefore(card, host.firstChild);
};

document.addEventListener('click',function(e){
  const b=e.target.closest('[data-invite]');
  if(!b) return;
  if(b.dataset.invite==='test'){ go('level'); return; }
  if(b.dataset.invite==='skip'){
    LS.set('startDecided',true); LS.set('planStart','A1'); S.level='A1'; save();
    toast('تمام، هنمشي من A1 خطوة خطوة.');
    renderHome(); go('path');
    return;
  }
},true);

/* choosing a plan after the test also closes the invitation */
document.addEventListener('click',function(e){
  if(e.target.closest('[data-plan]')) LS.set('startDecided',true);
},true);

/* missing helper used by the greeting lines (was never defined) */
function pick(arr){
  if(!Array.isArray(arr)||!arr.length) return '';
  return arr[Math.floor(Math.random()*arr.length)];
}


/* ---- microphone cleanup: never keep the mic open ---- */
function stopStream(s){ if(!s) return null; try{ s.getTracks().forEach(function(t){ t.stop(); }); }catch(e){} return null; }
function releaseMics(){
  try{ if(typeof spk!=='undefined'&&spk){ if(spk.rec&&spk.rec.state!=='inactive'){ try{ spk.rec.stop(); }catch(e){} } spk.stream=stopStream(spk.stream); } }catch(e){}
  try{ if(typeof vt!=='undefined'&&vt){ if(vt.rec&&vt.rec.state!=='inactive'){ try{ vt.rec.stop(); }catch(e){} } vt.stream=stopStream(vt.stream); } }catch(e){}
  try{ if(typeof LZ!=='undefined'&&LZ){ if(LZ.rec&&LZ.rec.state!=='inactive'){ try{ LZ.rec.stop(); }catch(e){} } LZ.stream=stopStream(LZ.stream); } }catch(e){}
}
document.addEventListener('visibilitychange',function(){ if(document.hidden){ releaseMics(); stopSpeech(); } });
window.addEventListener('pagehide',function(){ releaseMics(); stopSpeech(); });
