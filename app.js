/* ================= Nour — app engine ================= */
const LS={
  get(k,d){ try{ const v=localStorage.getItem('nour:'+k); return v===null?d:JSON.parse(v); }catch(e){ return d; } },
  set(k,v){ try{ localStorage.setItem('nour:'+k, JSON.stringify(v)); }catch(e){} }
};
const $=(s,r)=>(r||document).querySelector(s);
const $$=(s,r)=>Array.from((r||document).querySelectorAll(s));
const todayKey=()=>new Date().toISOString().slice(0,10);
const dayNum=()=>Math.floor(Date.now()/864e5);

/* ---------- state ---------- */
const S={
  name: LS.get('name',''),
  level: LS.get('level','A1'),
  lastUnit: LS.get('lastUnit',null),
  streak: LS.get('streak',0),
  lastVisit: LS.get('lastVisit',0),
  sound: LS.get('sound',true),
  done: LS.get('done',{}),
  words: LS.get('words',{}),
  mistakes: LS.get('mistakes',[]),
  said: LS.get('said',{}),
  gender: LS.get('gender','')
};
function save(){ ['name','level','lastUnit','streak','lastVisit','sound','done','words','mistakes','said','gender'].forEach(k=>LS.set(k,S[k])); }

/* ---------- voice ---------- */
let VOICES=[];
function loadVoices(){ VOICES=window.speechSynthesis?speechSynthesis.getVoices():[]; }
if(window.speechSynthesis){ loadVoices(); speechSynthesis.onvoiceschanged=loadVoices; }
function pickVoice(lang){
  if(!VOICES.length) loadVoices();
  const norm=lang.slice(0,2).toLowerCase();
  return VOICES.find(v=>v.lang&&v.lang.toLowerCase().startsWith(lang.toLowerCase()))
      || VOICES.find(v=>v.lang&&v.lang.toLowerCase().startsWith(norm))
      || VOICES.find(v=>/ar/i.test(v.lang||'')) || VOICES[0] || null;
}
/* ---- audio: real recordings when present, browser TTS as fallback ---- */
const AUDIO_BASE='audio/';
/* صوت العربي: ملفات العربي لسه مش موجودة. أول ما تتسجل وتتنزّل، ضيف الـid بتاعها
   في AR_AUDIO_IDS وساعتها بس هتتطلب الملفات. لحد ما ده يحصل العربي بيتكلم بصوت
   الجهاز (ar-EG) من غير أي طلب ملف. */
const AR_AUDIO_READY=true; /* خليها true بعد ما ملفات العربي تترفع فعلاً */
const AR_AUDIO_IDS=new Set(('ar-001c6ea9 ar-0051a23b ar-007d6ec9 ar-00c45986 ar-0139e95c ar-017ca451 ar-01f55e32 ar-02689ca2 ar-026e95c3 ar-0296b613 ar-0354e8e9 ar-03628e53 ar-03640b61 ar-0399ea4d ar-039b6a9d ar-03a25f99 ar-03d1ece9 ar-04a997ce ar-0578e64c ar-05f5942a ar-06bbdbd3 ar-06bca704 ar-074f2e38 ar-07b1a8c1 ar-07de251d ar-0839ad09 ar-089a4149 ar-08ba03c8 ar-08c54bb7 ar-090b7e38 ar-09397940 ar-09c483cc ar-0aead7bd ar-0b3f1160 ar-0bf1866a ar-0c3d5843 ar-0c4306f5 ar-0d7cb3f8 ar-0dae4d86 ar-0db6e24b ar-0db72ba2 ar-0e48a824 ar-0e4dc394 ar-0edce101 ar-0f49e443 ar-0fe422cb ar-10067872 ar-108569f6 ar-10f0bb75 ar-11248823 ar-1218ab2c ar-12e27439 ar-13686fdd ar-13aad49d ar-1435e1ad ar-14beeabb ar-14d0ab77 ar-1503a1c9 ar-15717cfe ar-15b31da8 ar-179f67e9 ar-17a3c9e7 ar-18253072 ar-18568f2f ar-18c83273 ar-19277eba ar-1932d12d ar-19fa139a ar-1aa0ac43 ar-1ab55965 ar-1b137278 ar-1b8f2b72 ar-1bbb5de9 ar-1c7cf6b1 ar-1df42033 ar-1dfabe12 ar-1f1f2ca9 ar-1f6bfc19 ar-1f91273a ar-1fa40184 ar-2055c6c9 ar-206a45e7 ar-2076c7f8 ar-209214b1 ar-210ed901 ar-230c090a ar-2338970b ar-233fe6b5 ar-235491a8 ar-24871e44 ar-24907ef5 ar-2500dc4f ar-257a433e ar-261ca3ae ar-2832d99f ar-28340eaf ar-285ccbc4 ar-28ed7e0d ar-291fd712 ar-294965ea ar-2965998b ar-2a4c1b9f ar-2c5db475 ar-2c91fd07 ar-2c9a700e ar-2d9981ec ar-2dfff9af ar-2e63afd6 ar-2e94e659 ar-2f83c98b ar-2f9dcbee ar-30a685ca ar-31494f5a ar-324ebea2 ar-32570388 ar-3271c24a ar-328196af ar-3356771c ar-33ab1424 ar-33ad62db ar-33af044c ar-33e07e3c ar-3416fa2a ar-343df8cf ar-344bac7e ar-35958bf8 ar-35cb6ce4 ar-36d69fec ar-379a1072 ar-37dfcfea ar-37eda2cd ar-37f867dc ar-38211d95 ar-3861682a ar-388cdb5a ar-38b22057 ar-38e4319c ar-39dc2e49 ar-3a5623aa ar-3a7e2dca ar-3ae0b187 ar-3b10206f ar-3b6f7ccf ar-3bc9385f ar-3bd78a7d ar-3bec0c81 ar-3c3acf0e ar-3c7c9d88 ar-3cbd08d7 ar-3d4931af ar-3dacfef8 ar-3dbd76d6 ar-3ea9a27c ar-3f2867a4 ar-3f5f1dac ar-3ff2410d ar-405d45ca ar-4070b480 ar-40a9a9e9 ar-40d1f6f9 ar-417bbbb0 ar-426ba0b9 ar-42ad28bb ar-42c9d491 ar-42f70589 ar-433c7cba ar-435d5e7e ar-437fd309 ar-43b393d9 ar-43c79b52 ar-441a6dc1 ar-44531727 ar-44c4e44f ar-453399c4 ar-4556e45c ar-45b97138 ar-45c9d94a ar-45ca5c56 ar-462e6b39 ar-46346225 ar-46456fb6 ar-466fad0f ar-468bc963 ar-46b089dd ar-481bc086 ar-498b861d ar-49e7634f ar-49fdbefd ar-4a53df33 ar-4ae9dc41 ar-4b25c18e ar-4b4e20f3 ar-4b57405d ar-4c5004c1 ar-4c5fbe7c ar-4cf52890 ar-4d141493 ar-4e411c4e ar-4e478244 ar-4ec5bbc3 ar-4fd3b04d ar-5069148d ar-5138eb47 ar-519f46fd ar-51af90d1 ar-5224e78c ar-52489628 ar-52ba5281 ar-52bbad6c ar-531d5ae3 ar-53451353 ar-535b426a ar-536a6fa1 ar-539d9c16 ar-53ed03a0 ar-5434fed6 ar-549f83bc ar-5501b7ec ar-5517792d ar-553899b1 ar-55821353 ar-55d0966a ar-564e09e3 ar-56828233 ar-56a3fed6 ar-574adfc6 ar-57fd02ab ar-587db637 ar-597fa31c ar-59b785fc ar-59b8e240 ar-5a41dc85 ar-5a6b9cf0 ar-5ae66483 ar-5aedef89 ar-5c809080 ar-5cb36389 ar-5d58388b ar-5dc2f052 ar-5e58d759 ar-5f286039 ar-5f5ad8c7 ar-5f6e2e97 ar-5f741de4 ar-5fd523e4 ar-606f55f9 ar-60bf3f6a ar-6233ec5f ar-62d13d13 ar-62ff7022 ar-636c3d46 ar-64337f80 ar-644ee1d6 ar-64cf7ba4 ar-64db96a8 ar-64ea0177 ar-65488b44 ar-65abe7b9 ar-65c71a10 ar-65e5aac7 ar-666442f1 ar-66c104cb ar-66d9f45b ar-67062ec8 ar-675858e2 ar-6790a2ef ar-6850234c ar-686b104d ar-69685459 ar-6b0eb0bd ar-6b619166 ar-6c0332d3 ar-6c09861f ar-6c32e7b7 ar-6c56c705 ar-6c65c3b1 ar-6c9f4bd3 ar-6d24ebe1 ar-6d60f942 ar-6d78c093 ar-6da9c00d ar-6db26547 ar-6e1379f1 ar-6e8c6c97 ar-6f228802 ar-6fa36a1f ar-70381867 ar-70709923 ar-707a49c6 ar-70c32115 ar-7225cd93 ar-72646e86 ar-72a112c1 ar-72e467b5 ar-7304f564 ar-733fbcff ar-7386a857 ar-73a10d73 ar-73fa9697 ar-74053e12 ar-7547ec5a ar-76f8bbf0 ar-78174562 ar-784fa70c ar-78683598 ar-78d4afce ar-78db0f84 ar-796ccea0 ar-798b7cd3 ar-79a4aa23 ar-7a5622a6 ar-7aef3929 ar-7bbd8b2c ar-7bca3f42 ar-7bf7bf08 ar-7cc7c34f ar-7cfcdab3 ar-7d031143 ar-7d1b8a66 ar-7d5c925c ar-7d6abd0e ar-7e3bcdab ar-808e3b00 ar-80907ff8 ar-827ff3ff ar-82c0de36 ar-8374f3eb ar-83da8a18 ar-83e236d1 ar-83eb2c17 ar-83f0b570 ar-8450009b ar-84b2bffb ar-85813d78 ar-8587d7e1 ar-85a91c29 ar-86373a31 ar-86ac9dd9 ar-86ad68b9 ar-86dc4944 ar-86e7b313 ar-870066d3 ar-8709a14a ar-8710bbf4 ar-871e8519 ar-8765676d ar-87fe6ddc ar-88196c15 ar-8887f4a5 ar-88b40593 ar-892b1589 ar-8938229d ar-89cd3dea ar-8ab0c769 ar-8ac70b3a ar-8ba576f7 ar-8bff51c9 ar-8c11b06c ar-8c4b98a7 ar-8c76fcd2 ar-8c994a0c ar-8cb08717 ar-8cc4aa00 ar-8cd22638 ar-8d47fa6b ar-8dace496 ar-8db6ce20 ar-8de1ac7a ar-8e962376 ar-8ef078cb ar-8fa1e7e7 ar-8fa521a6 ar-8feb4927 ar-90a00ee2 ar-913a15e7 ar-914b6afd ar-917507f6 ar-91eef126 ar-9295bf6a ar-92c3cba7 ar-933f24fe ar-93447d2e ar-9368ad2c ar-93aba302 ar-94049b3f ar-9443aa5c ar-947ff373 ar-9670ef79 ar-96bdd908 ar-96daa935 ar-97304e29 ar-97449c27 ar-975379da ar-976c9077 ar-97947f42 ar-98242a7f ar-984efa7a ar-9893d2ac ar-99b54d17 ar-9bab1fd5 ar-9bcb04c7 ar-9c978f19 ar-9cac9cc2 ar-9dba8083 ar-9e27d3e7 ar-9e5eb2a3 ar-9e64ea04 ar-9eccd336 ar-9ee2bed0 ar-9efd050e ar-9f2a3f07 ar-a0068c16 ar-a0188917 ar-a04103c3 ar-a05c99ed ar-a069283b ar-a0945bf1 ar-a0ee55ca ar-a107986e ar-a18fa4ee ar-a1a23c2e ar-a1b4f909 ar-a2329279 ar-a24c3bd3 ar-a3cdb928 ar-a40d7e55 ar-a43101df ar-a48b2e23 ar-a513567a ar-a55fac27 ar-a5864978 ar-a5d7260b ar-a5f03254 ar-a6294d46 ar-a708996c ar-a74dca1b ar-a8ad7091 ar-a8b0c4d2 ar-a8ceee1f ar-a94e0267 ar-a972ec7f ar-aa149eb1 ar-aa66cfda ar-aaa852c8 ar-aae28e5f ar-ab0e42ab ar-abc5c62c ar-ac3bc12f ar-ac543df6 ar-aca9497a ar-ad31ac2d ar-ad3fb68f ar-ada30c1f ar-ae0d5f3e ar-ae3b44f3 ar-ae8ebeee ar-af3f551c ar-af6204bd ar-afc51f90 ar-aff4e5e2 ar-b003adcd ar-b03490d0 ar-b1333472 ar-b1379a8e ar-b14f8473 ar-b207ca5c ar-b21d9d38 ar-b268418f ar-b2743533 ar-b2c67fcd ar-b3217a72 ar-b377131e ar-b3c1c907 ar-b42f7399 ar-b44fdf7f ar-b4b85a4b ar-b4bfd925 ar-b4f02f08 ar-b56e5886 ar-b572a1ab ar-b5ccf750 ar-b5f05e15 ar-b5fa5f11 ar-b66e6647 ar-b725b1a1 ar-b79301a5 ar-b7c0a31c ar-b7d66bb6 ar-b7ecf62f ar-b80e705e ar-b81589ce ar-b98c3d51 ar-b9da6a02 ar-ba2047be ar-ba623838 ar-bbcebc57 ar-bc34569b ar-bcaa108e ar-bcbf0b84 ar-be73f841 ar-bef18380 ar-bf026388 ar-bf24fb53 ar-bf477238 ar-c0c9d25d ar-c0ea06af ar-c12be69e ar-c158617a ar-c1bb1ae4 ar-c2365aa4 ar-c294607c ar-c2949584 ar-c30b334f ar-c32be9c4 ar-c32d784b ar-c3452352 ar-c39fb51a ar-c3a0b103 ar-c3e72bac ar-c4680fea ar-c46dd078 ar-c490439b ar-c4fb625e ar-c5188d36 ar-c521708c ar-c784e82c ar-c8ee11d0 ar-c9dd7924 ar-ca262224 ar-ca981293 ar-caa496cb ar-cc18fa2a ar-cc41602e ar-cd4ebf15 ar-cd527fd8 ar-ce07cd34 ar-cec97e16 ar-cff41459 ar-d02d3539 ar-d0929782 ar-d09cb63a ar-d0a2b2cb ar-d0fee3b2 ar-d2120cc2 ar-d2ed9ed7 ar-d3019e71 ar-d335b07b ar-d3a14857 ar-d3aa29ca ar-d3c70b35 ar-d4ba5a3c ar-d4c1f4f2 ar-d4e7fc8d ar-d5125369 ar-d57ff659 ar-d595dcf0 ar-d6557b81 ar-d69e8573 ar-d6c66913 ar-d7321d86 ar-d7913614 ar-d7d54d24 ar-d8bfd518 ar-d943bd0f ar-d94faf48 ar-d97004d8 ar-d9b75aec ar-dad17ccd ar-daeaa796 ar-db1feb0f ar-db5f7279 ar-dbb2995b ar-dc265186 ar-dc2ca4cc ar-dc5db1f8 ar-dd25cd2e ar-dd819504 ar-ddb56d22 ar-de2075b4 ar-de570fe6 ar-de69109f ar-dee5d62d ar-df1bb2fa ar-df75f74e ar-e0352b74 ar-e065b738 ar-e279a284 ar-e2850bc0 ar-e2e9a626 ar-e33550d9 ar-e39171a9 ar-e3bbed42 ar-e3c7218c ar-e3ddd208 ar-e44b4b4c ar-e45bfe63 ar-e4d09144 ar-e50f2323 ar-e52c79bb ar-e53d4711 ar-e564576e ar-e5e8a2db ar-e6ca684d ar-e8ff766a ar-e94b0417 ar-e9977e89 ar-e9f7c3b1 ar-ea1976d0 ar-ea4c3ca2 ar-eba8a1ad ar-ebb21488 ar-ebb4cb86 ar-ec022335 ar-ec0e5378 ar-ec4b9133 ar-ecc32318 ar-ed472d59 ar-eda94250 ar-eddd6c0c ar-edde52f8 ar-ee0c1f0e ar-ee3d2b4a ar-ee82b64c ar-ef8284bf ar-f010b09c ar-f03c12de ar-f0415cc0 ar-f199008b ar-f1ca17ce ar-f1e1016c ar-f1f4cbbd ar-f23630f2 ar-f2365d56 ar-f245be7d ar-f25a1559 ar-f282b427 ar-f28571b0 ar-f3ec3a98 ar-f4ac39cf ar-f50c16d8 ar-f54ac737 ar-f76613cc ar-f76b8a17 ar-f76f808f ar-f7dfe677 ar-f8278623 ar-f85ea020 ar-f87a33fb ar-f89e6b05 ar-f9866724 ar-f9e526ec ar-fa877795 ar-fadf5db9 ar-fba3aa4f ar-fbfcf756 ar-fc86bfef ar-fd66c8a7 ar-fd688277 ar-fdb0be8d ar-fe2dca04 ar-ff1dff08 ar-fffcbcda ar-00d7e26e ar-0744deb9 ar-0ed984d7 ar-17f62aac ar-1c222a63 ar-1ed1d209 ar-2021ee5f ar-422a79f8 ar-43974a02 ar-4a330031 ar-4fc15caf ar-51332af8 ar-5a9a0370 ar-5b63c808 ar-6c5431b5 ar-78b4e950 ar-7eb08b72 ar-8aae68f1 ar-93377294 ar-94728720 ar-a26d544b ar-a33cb351 ar-a9e139ae ar-a9faa7ab ar-abbf13c4 ar-acd918e4 ar-b472a375 ar-b83a783e ar-b85323d2 ar-b8a0972e ar-bf76d84b ar-c1aa5cea ar-d38c8fef ar-e1f1be21 ar-e70141f4 ar-e7e0c26a ar-f7bc2124').split(' '));
const AUDIO_MISSING={};
let CUR_AUDIO=null;
function vhash(str){ let h=0x811c9dc5; for(let i=0;i<str.length;i++){ h^=str.charCodeAt(i); h=Math.imul(h,0x01000193)>>>0; } return (h>>>0).toString(16).padStart(8,'0'); }
function cleanLine(text){
  return String(text).replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/\s+/g,' ').trim();
}
function voiceId(text){
  const t=cleanLine(text);
  const lang=/[\u0600-\u06FF]/.test(t)?'ar':'en';
  return lang+'-'+vhash(lang+'|'+t);
}
function stopAudio(){ if(CUR_AUDIO){ try{ CUR_AUDIO.pause(); CUR_AUDIO.currentTime=0; }catch(e){} CUR_AUDIO=null; } }
function stopSpeech(){ try{ if(window.speechSynthesis) speechSynthesis.cancel(); }catch(e){} }
function playLine(text, onFail){
  const id=voiceId(text);
  const isAr=id.slice(0,3)==='ar-';
  /* العربي: مفيش ملفات لسه، فمنعملش طلب 404 ونروح على صوت الجهاز */
  if(isAr && (!AR_AUDIO_READY || !AR_AUDIO_IDS.has(id))){ onFail(); return; }
  if(AUDIO_MISSING[id]){ onFail(); return; }
  try{
    stopAudio();
    stopSpeech();
    const a=new Audio(AUDIO_BASE+id+'.ogg');
    CUR_AUDIO=a;
    let failed=false;
    const fail=()=>{ if(failed) return; failed=true; AUDIO_MISSING[id]=1; onFail(); };
    a.onerror=fail;
    const p=a.play();
    if(p&&p.catch) p.catch(function(err){
      /* autoplay block is not a missing file: keep the recording, fall back this time only */
      if(err && err.name==='NotAllowedError'){ onFail(); } else { fail(); }
    });
  }catch(e){ onFail(); }
}
function speak(text, lang){
  if(!S.sound || !text) return;
  playLine(text, function(){ browserSay(text); });
}
function arVoice(){
  if(!VOICES.length) loadVoices();
  return VOICES.find(v=>/^ar/i.test(v.lang||'')) || null;
}
function browserSay(text){
  if(!S.sound || !window.speechSynthesis || !text) return;
  try{
    speechSynthesis.cancel();
    const clean=cleanLine(text);
    if(!clean) return;
    const isAr=/[\u0600-\u06FF]/.test(clean);
    const u=new SpeechSynthesisUtterance(clean);
    if(isAr){
      /* العربي بصوت عربي بس. لو الجهاز مفيهوش صوت عربي، مننطقهوش بصوت إنجليزي. */
      const v=arVoice();
      if(!v) return;
      u.voice=v; u.lang=v.lang||'ar-EG';
    } else {
      u.lang='en-US';
      const v=pickVoice('en-US'); if(v) u.voice=v;
    }
    const c=coach();
    u.rate=isAr?c.rate:c.rate*0.96; u.pitch=c.pitch;
    speechSynthesis.speak(u);
  }catch(e){}
}

/* ---------- personality ---------- */
const COACH={
  f:{name:'نور', pitch:1.18, rate:0.98},
  m:{name:'وليد', pitch:0.82, rate:0.92}
};
function coach(){ return S.gender==='m'?COACH.m:COACH.f; }
const LINES={
  greetNew:[
    'أهلاً بيك. أنا هكون معاك من أول كلمة لحد ما تتكلم بثقة.',
    'أهلاً. خلينا نبدأ من مكانك إنت، مش من كتاب.',
    'نورت. كل حاجة هنا هنتعملها سوا، خطوة خطوة.'
  ],
  greetBack:[
    'أهلاً تاني. كنا وقفنا عند {where}، تحب نكمل؟',
    'رجعت، حلو. آخر حاجة كانت {where}. نكمل منها؟',
    'أهلاً. فاضل من المسار {where} — نبدأ بيها؟'
  ],
  greetAway:[
    'فاتك {days} أيام. متزعلش، مش هنبدأ من الأول — نرجع لـ{where} ونكمّل.',
    'غبت {days} أيام، وده طبيعي. أنا فاكر مكانك: {where}.',
    'بقالك {days} أيام. تعال نرجع بالراحة من {where}.'
  ],
  encourage:[
    'حلو! الجملة دي طلعت طبيعية.',
    'أيوه كده. لاحظت إنك مبطّلتش تفكر بالعربي؟',
    'ده بالظبط اللي محتاجينه.',
    'ماشي صح. عندك صوت واضح، محتاج بس سرعة.'
  ],
  nudge:[
    'قرّب الميكروفون وقولها تاني، مش مهم تغلط.',
    'لو صعب، اكتبها الأول وبعدين قولها.',
    'جرّب جملة أقصر. الأقصر أسهل في النطق.'
  ],
  bye:[
    'قوم ارتاح، وأنا هستناك. سلام.',
    'شغل حلو النهاردة. سلام يا {name}.',
    'خلصنا. متنساش ترجع بكرة، حتى 10 دقايق بتفرق.'
  ]
};
const TOPICS=[
  {t:'Planes', ar:'الطيران والمطار', line:'Today we talk about planes and travel. Do you like flying?'},
  {t:'Your hometown', ar:'بلدك', line:'Let us talk about your hometown. What do you like about it?'},
  {t:'A normal day', ar:'يوم عادي', line:'Tell me about a normal day in your life.'},
  {t:'Food', ar:'الأكل', line:'What is your favourite food, and why?'},
  {t:'Work', ar:'الشغل', line:'What do you do, and what is the hardest part of it?'},
  {t:'At the doctor', ar:'عند الدكتور', line:'Let us talk about health. How do you feel today?'},
  {t:'Shopping', ar:'الشرا', line:'Let us talk about shopping. How often do you buy new things?'},
  {t:'Travel plans', ar:'خطط السفر', line:'Tell me about your travel plans. Where do you want to go?'},
  {t:'A job interview', ar:'مقابلة شغل', line:'Let us practise a job interview. Tell me about yourself.'},
  {t:'Phone calls', ar:'مكالمات', line:'Let us practise a phone call in English.'},
  {t:'Complaining politely', ar:'شكوى بذوق', line:'Something went wrong with an order. How do you say it politely?'}
];
const topicOfDay=()=>TOPICS[dayNum()%TOPICS.length];

/* ---------- lesson helpers ---------- */
const ALL_LEVELS=()=>GENERAL.concat([BUSINESS]);
/* ---- uid helpers (patched): مفتاح التقدم = uid الوحدة لو موجود، وإلا المفتاح القديم ---- */
function ukey(lv,u){ return (u && u.uid) ? u.uid : (lv.code+'-u'+u.n); }
function levelOfKey(k){
  for(const L of ALL_LEVELS()){ for(const u of (L.units||[])){ if(ukey(L,u)===k) return L; } }
  return levelByCode(String(k).split('-')[0]);
}

function levelByCode(c){ return ALL_LEVELS().find(l=>l.code===c)||GENERAL[0]; }
function nextUnit(){
  for(const lv of ALL_LEVELS()){
    for(const u of (lv.units||[])){
      if(u.pending) continue;
      if(!S.done[ukey(lv,u)]) return {level:lv, unit:u};
    }
  }
  return null;
}
function levelProgress(lv){
  const us=(lv.units||[]).filter(u=>!u.pending);
  const done=us.filter(u=>S.done[ukey(lv,u)]).length;
  return {done, total:us.length, pct: us.length?Math.round(done/us.length*100):0};
}
function wherePhrase(){
  const n=nextUnit();
  if(!n) return 'آخر وحدة في المسار';
  return 'الوحدة '+n.unit.n+' في '+n.level.code;
}

/* ---------- toast ---------- */
let toastT;
function toast(msg){
  let t=$('#toast');
  if(!t){ t=document.createElement('div'); t.id='toast'; t.className='toast'; document.body.appendChild(t); }
  t.innerHTML=msg; t.classList.add('show');
  clearTimeout(toastT); toastT=setTimeout(()=>t.classList.remove('show'),3800);
}

/* ---------- router ---------- */
const SCREENS=['home','talk','speak','lessons','words','write','exams','me'];
function go(id,opts){
  releaseMics();
  stopSpeech();
  stopAudio();
  document.querySelectorAll('.screen').forEach(el=>el.classList.remove('active'));
  const t=$('#sc-'+id); if(t) t.classList.add('active');
  $$('.nav button').forEach(b=>b.classList.toggle('active', b.dataset.go===id));
  window.scrollTo({top:0,behavior:'smooth'});
  if(id==='talk') renderTalk();
  if(id==='speak') renderSpeak();
  if(id==='lessons') renderLessons();
  if(id==='lesson') renderLesson();
  if(id==='words') renderWords();
  if(id==='write') renderWrite();
  if(id==='exams') renderExams();
  if(id==='me') renderMe();
  if(id==='drill'&&typeof renderDrill==='function') renderDrill();
  try{ if(!(opts&&opts.silent)){ if(history.state&&history.state.sc===id) history.replaceState({sc:id},'','#'+id); else history.pushState({sc:id},'','#'+id); } }catch(e){}
}
document.addEventListener('mawqif:upload',function(e){
  const st=(e.detail&&e.detail.state)||'';
  const wrap=document.getElementById('vt-dl-wrap');
  if(wrap) wrap.style.display = (st==='failed') ? 'block' : 'none';
});
window.addEventListener('popstate',function(e){
  let id=(e.state&&e.state.sc)||((location.hash||'').replace('#',''))||'home';
  if(!document.getElementById('sc-'+id)) id='home';
  go(id,{silent:true});
});
document.addEventListener('click',e=>{
  const g=e.target.closest('[data-go]'); if(g){ go(g.dataset.go); }
});

/* ---------- avatar ---------- */
const AVATAR_F=`<svg viewBox="0 0 120 120" role="img" aria-label="نور">
  <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8be0d0"/><stop offset="1" stop-color="#5ec4b4"/></linearGradient></defs>
  <rect width="120" height="120" rx="60" fill="url(#bg)"/>
  <path d="M60 26c-14 0-23 9-23 22 0 8 3 14 8 18-9 4-15 12-16 26h62c-1-14-7-22-16-26 5-4 8-10 8-18 0-13-9-22-23-22z" fill="#26343f"/>
  <circle cx="60" cy="52" r="19" fill="#f3d3b8"/>
  <path d="M41 47c2-12 9-17 19-17s17 5 19 17c-6-4-12-6-19-6s-13 2-19 6z" fill="#26343f"/>
  <circle cx="53" cy="52" r="2.2" fill="#26343f"/><circle cx="67" cy="52" r="2.2" fill="#26343f"/>
  <path d="M54 60c2 2.4 10 2.4 12 0" stroke="#c98a6b" stroke-width="2" fill="none" stroke-linecap="round"/>
  <path d="M34 92c4-11 13-16 26-16s22 5 26 16" fill="#0f766e"/>
  <circle cx="30" cy="60" r="4" fill="#f3d3b8"/><circle cx="90" cy="60" r="4" fill="#f3d3b8"/>
</svg>`;
const AVATAR_M=`<svg viewBox="0 0 120 120" role="img" aria-label="وليد">
  <defs><linearGradient id="bgm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8fc7e8"/><stop offset="1" stop-color="#5f9fd6"/></linearGradient></defs>
  <rect width="120" height="120" rx="60" fill="url(#bgm)"/>
  <circle cx="60" cy="54" r="21" fill="#e8c3a0"/>
  <path d="M39 50c0-14 9-21 21-21s21 7 21 21c-4-7-11-10-21-10s-17 3-21 10z" fill="#2a2420"/>
  <circle cx="52" cy="54" r="2.4" fill="#2a2420"/><circle cx="68" cy="54" r="2.4" fill="#2a2420"/>
  <path d="M53 63c3 2.6 11 2.6 14 0" stroke="#b07a5c" stroke-width="2.2" fill="none" stroke-linecap="round"/>
  <path d="M33 96c4-13 14-18 27-18s23 5 27 18" fill="#134e6b"/>
  <path d="M48 80c4 3 20 3 24 0" stroke="#e8c3a0" stroke-width="4" fill="none" stroke-linecap="round"/>
</svg>`;
function avatar(){ return S.gender==='m'?AVATAR_M:AVATAR_F; }

/* ---------- onboarding ---------- */
function renderOnboard(){
  document.querySelectorAll('.screen').forEach(el=>el.classList.remove('active'));
  const ob=document.getElementById('sc-onboard'); ob.classList.add('active');
  ob.innerHTML=`
  <div style="padding:10px 4px 0">
    <div class="hi muted small">خطوة واحدة قبل ما نبدأ</div>
    <h1 style="margin-top:4px">تحب مدرّسك يكون مين؟</h1>
    <p class="muted small">الاسم والشكل والصوت بيتغيروا مع اختيارك، وتقدر تغيّره في أي وقت من الإعدادات. تقدمك مش بيضيع.</p>
    <div class="grid2" style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:16px">
      <button class="card pick" data-pick="f" style="text-align:center;border:2px solid transparent;cursor:pointer;padding:18px 10px">
        <div class="avatar" style="width:86px;height:86px;margin:0 auto 10px;border:0">${AVATAR_F}</div>
        <b style="display:block;font-size:1.05rem">نور</b>
        <span class="small muted">مدرّسة · بنت</span>
      </button>
      <button class="card pick" data-pick="m" style="text-align:center;border:2px solid transparent;cursor:pointer;padding:18px 10px">
        <div class="avatar" style="width:86px;height:86px;margin:0 auto 10px;border:0">${AVATAR_M}</div>
        <b style="display:block;font-size:1.05rem">وليد</b>
        <span class="small muted">مدرّس · ولد</span>
      </button>
    </div>
    <p class="small muted" style="margin-top:14px">بعد الاختيار هسألك اسمك، وبعدها نبدأ على طول.</p>
  </div>`;
  ob.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>{
    S.gender=b.dataset.pick; save();
    renderHome();
    speak('أهلاً بيك. أنا '+coach().name+'.');
    go('home');
    setTimeout(askName,300);
  });
}

/* ---------- home ---------- */
function renderHome(){
  const t=topicOfDay();
  const away=S.lastVisit?Math.floor((Date.now()-S.lastVisit)/864e5):0;
  let greet;
  if(!S.name){ greet='أهلاً! أنا '+coach().name+'. إيه اسمك؟'; }
  else if(away>=2){ greet=pick(LINES.greetAway,'away').replace('{days}',away).replace('{where}',wherePhrase()); }
  else if(S.lastUnit){ greet=pick(LINES.greetBack,'back').replace('{where}',wherePhrase()); }
  else { greet=pick(LINES.greetNew,'new'); }
  const lv=levelByCode(S.level), pr=levelProgress(lv);

  $('#sc-home').innerHTML=`
  <div class="hero">
    <div class="avatar-wrap"><div class="avatar">${avatar()}</div></div>
    <div class="hi">${S.name?('صباح الخير، '+S.name):'أهلاً بيك'}</div>
    <div class="hi" style="margin-top:6px">Today's topic</div>
    <h1>${t.t} <span class="small" style="opacity:.8">· ${t.ar}</span></h1>
    <div class="wrap">
      <span class="topic" dir="ltr">${S.level} · ${pr.done}/${pr.total}</span>
      <span class="topic">${S.streak?('🔥 '+S.streak+' يوم'):'أول يوم'}</span>
    </div>
    <div class="speech" id="nour-speech"><span class="name">${coach().name}</span>${greet}</div>
    <div class="actions">
      <button class="btn primary" data-act="talk">Speak now</button>
      <button class="btn" data-act="topic">Talk about it</button>
      <button class="btn" data-act="daily">Daily practice · 10 دقايق</button>
    </div>
  </div>

  <div class="strip">
    <div class="stat"><b>${pr.done}</b><span>وحدة خلصتها</span></div>
    <div class="stat"><b>${Object.keys(S.words).length}</b><span>كلمة في بنكك</span></div>
    <div class="stat"><b>${S.streak}</b><span>ستريك</span></div>
  </div>
  <div class="bar"><i style="width:${pr.pct}%"></i></div>
  <p class="small muted" style="margin-top:6px">${S.level} مكتمل ${pr.pct}%. ${nextUnit()?('الدرس الجاي: الوحدة '+nextUnit().unit.n+' في <bdi>'+nextUnit().level.code+'</bdi>'):'خلّصت كل الوحدات الجاهزة.'}</p>

  <div class="tiles">
    <div class="tile" data-go="talk"><div class="ico">💬</div><b>Conversation</b><span>اتكلم مع '+coach().name+'، ميكروفون وإجابة</span></div>
    <div class="tile t2" data-go="lessons"><div class="ico">📚</div><b>Lessons</b><span>وحدات A1 وA2 وBusiness</span></div>
    <div class="tile t3" data-go="words"><div class="ico">🗂️</div><b>Words & quizzes</b><span>فلاش كاردز ومراجعة متباعدة</span></div>
    <div class="tile" data-act="daily"><div class="ico">⏱️</div><b>Daily practice</b><span>10 دقايق: كلمة، جملة، تسجيل</span></div>
    <div class="tile t2" data-act="shadow"><div class="ico">🎧</div><b>Listening & Shadowing</b><span>فيديو + خطوات الشادوينج</span></div>
    <div class="tile t3" data-go="write"><div class="ico">✍️</div><b>Learn to write</b><span>مهام كتابة بنموذج</span></div>
    <div class="tile t2" data-go="exams"><div class="ico">📻</div><b>IELTS & Radio</b><span>تدريب امتحان واستماع</span></div>
    <div class="tile" data-go="me"><div class="ico">📈</div><b>My progress</b><span>شاراتك ومستواك</span></div>
  </div>
  <p class="small muted" style="margin-top:14px">اللي جاي: IELTS، Radio، Reading aloud، Learn to write. مش هينزل قبل ما يبقى جاهز.</p>
  `;
  $('#sc-home .avatar-wrap').insertAdjacentHTML('beforebegin','');
}

/* ---------- name capture ---------- */
function askName(){
  const h=document.querySelector('.hero'); if(!h) return;
  const box=document.createElement('div');
  box.className='speech'; box.style.marginTop='10px';
  box.innerHTML='<span class="name">'+coach().name+'</span>قبل ما نبدأ، إيه اسمك؟<div class="typebar" style="margin-top:8px"><input id="name-in" placeholder="اكتب اسمك" autocomplete="off" maxlength="20"><button class="btn sm primary" id="name-ok">يلا</button></div>';
  h.appendChild(box);
  const inp=box.querySelector('#name-in'); inp.focus();
  const ok=function(){ const v=inp.value.trim(); if(!v) return; S.name=v.split(/\s+/)[0]; save(); renderHome(); speak('أهلاً '+S.name+'، خلينا نبدأ.'); };
  box.querySelector('#name-ok').onclick=ok;
  inp.addEventListener('keydown',function(e){ if(e.key==='Enter') ok(); });
}

/* ---------- talk ---------- */
const SCRIPTS={
  'Planes':[
    {her:'Do you like flying, or does it make you nervous?', ar:'بتحب الطيران ولا بيتعبك؟', opts:[
      {t:'I like it. I feel excited when the plane takes off.', kw:['like','excited','plane'], react:'حلو. "Takes off" كلمة هتحتاجها في المطار كتير.'},
      {t:'I get a bit nervous, but I am fine once we are up.', kw:['nervous','fine'], react:'طبيعي جداً. "Once we are up" جملة إنجليزي حقيقية.'}
    ]},
    {her:'Window seat or aisle seat — which one do you prefer?', ar:'شباك ولا ممر؟', opts:[
      {t:'Window seat, please. I like looking at the clouds.', kw:['window','clouds'], react:'"Window seat" و"aisle seat" الاتنين مهمين في المطار.'},
      {t:'I prefer the aisle, so I can move easily.', kw:['aisle','move'], react:'"So I can" أسهل طريقة تقول بيها السبب.'}
    ]},
    {her:'Tell me about the last flight you took. Where did you go?', ar:'آخر سفرة بالطيارة كانت فين؟', opts:[
      {t:'Last year I flew to Jeddah for work. The flight was two hours.', kw:['flew','work','hours'], react:'لاحظت الماضي: flew, was. ده اللي محتاجينه.'},
      {t:'I have not flown for a long time, but I want to visit Turkey.', kw:['flown','want','visit'], react:'"I have not flown" — present perfect صح.'}
    ]}
  ],
  'Your hometown':[
    {her:'Where are you from, and how big is your town?', ar:'إنت منين، وبلدك كبيرة؟', opts:[
      {t:'I am from Egypt. It is a big country in the north of Africa.', kw:['from','country','egypt'], react:'"In the north of" أدق من "north".'},
      {t:'I am from a small town near the sea. It is quiet.', kw:['town','sea','quiet'], react:'"Quiet" كلمة بسيطة وبتوصف كتير.'}
    ]},
    {her:'What do you like most about it?', ar:'أكتر حاجة بتحبها فيها؟', opts:[
      {t:'I like the people. Everyone is friendly and helpful.', kw:['people','friendly'], react:'"Friendly" و"helpful" وصف سريع ومفيد.'},
      {t:'The food, honestly. The street food is amazing.', kw:['food','street'], react:'"Honestly" بتخلي الكلام طبيعي أكتر.'}
    ]},
    {her:'If I visit, what should I see first?', ar:'لو زرتك، أشوف إيه الأول؟', opts:[
      {t:'You should visit the old market in the morning.', kw:['market','morning'], react:'"You should" للنصيحة — صح.'},
      {t:'The river at sunset. It is the best time.', kw:['river','sunset'], react:'"At sunset" تعبير ثابت.'}
    ]}
  ],
  'A normal day':[
    {her:'What time do you usually wake up?', ar:'بتصحى عادةً الساعة كام؟', opts:[
      {t:'I usually wake up at seven and have breakfast.', kw:['wake','seven','breakfast'], react:'"Usually" مكانها صح قبل الفعل.'},
      {t:'Around six, because I start work early.', kw:['six','start','early'], react:'"Because" وصلت السبب بجملة كاملة.'}
    ]},
    {her:'How do you get to work or school?', ar:'بتروح الشغل إزاي؟', opts:[
      {t:'I take the bus, and it takes about forty minutes.', kw:['bus','minutes'], react:'خد بالك: "take the bus" و"it takes time" فعلين مختلفين.'},
      {t:'I drive, but traffic is bad in the morning.', kw:['drive','traffic'], react:'"Traffic is bad" تعبير جاهز.'}
    ]},
    {her:'What do you do in the evening?', ar:'بتعمل إيه بالليل؟', opts:[
      {t:'I study English for half an hour, then I relax.', kw:['study','relax'], react:'"Then" بترتب الحدوتة. ممتاز.'},
      {t:'I watch something with my family and go to bed early.', kw:['watch','family','bed'], react:'"Go to bed" مش "go to sleep" — الفرق مهم.'}
    ]}
  ],
  'Food':[
    {her:'What is your favourite food, and why?', ar:'أكلتك المفضلة وليه؟', opts:[
      {t:'Koshari. It is cheap, filling, and I grew up with it.', kw:['koshari','cheap'], react:'"I grew up with it" جملة بتضيف إحساس.'},
      {t:'Grilled chicken. It is simple and I can cook it.', kw:['chicken','cook'], react:'"I can cook it" — can + الفعل الأصلي، صح.'}
    ]},
    {her:'Do you cook, or do you eat out more?', ar:'بتطبخ ولا بتاكل برة؟', opts:[
      {t:'I cook most days, but I eat out on weekends.', kw:['cook','weekend'], react:'"Most days" و"on weekends" تعبيرين طبيعيين.'},
      {t:'I eat out a lot because I am busy.', kw:['eat out','busy'], react:'"Eat out" = ياكل برة، مش "eat outside".'}
    ]},
    {her:'Tell me about a dish from your country.', ar:'احكيلي عن أكلة من بلدك.', opts:[
      {t:'Molokhia with rice. We eat it with chicken and bread.', kw:['molokhia','rice'], react:'"We eat it with" وصف بسيط وواضح.'},
      {t:'Ful and falafel in the morning. It is a street breakfast.', kw:['ful','breakfast'], react:'"Street breakfast" صورة حلوة ومفهومة.'}
    ]}
  ],
  'Work':[
    {her:'What do you do, and what is the hardest part of it?', ar:'بتشتغل إيه، وإيه أصعب حاجة فيه؟', opts:[
      {t:'I work as an accountant. The hardest part is the deadlines.', kw:['work','deadline'], react:'"Work as + وظيفة" صح. و"the hardest part is" بداية ممتازة.'},
      {t:'I am a student, but I do freelance design. Time is the problem.', kw:['student','design','time'], react:'"Do freelance" تعبير شائع. تمام.'}
    ]},
    {her:'Do you work with a team or alone?', ar:'بتشتغل مع فريق ولا لوحدك؟', opts:[
      {t:'With a team of five. We have a short meeting every morning.', kw:['team','meeting'], react:'"A team of five" أدق من "five team".'},
      {t:'Mostly alone, but I talk to clients every day.', kw:['alone','clients'], react:'"Mostly" كلمة بتظبط المعنى.'}
    ]},
    {her:'What would you like to change about your job?', ar:'عايز تغيّر إيه في شغلك؟', opts:[
      {t:'I would like a clearer schedule and fewer meetings.', kw:['schedule','meetings'], react:'"I would like" أهدى من "I want".'},
      {t:'I want to work from home two days a week.', kw:['home','week'], react:'"Work from home" تعبير ثابت.'}
    ]}
  ],
  'At the doctor':[
    {her:'What seems to be the problem today?', ar:'إيه اللي تعبان فيه؟', opts:[
      {t:'I have a sore throat and a headache since yesterday.', kw:['sore','throat','headache'], react:'"Sore throat" و"headache" وصف دقيق. لاحظ "since yesterday".'},
      {t:'My stomach hurts when I eat, and I feel tired.', kw:['stomach','hurts','tired'], react:'"My stomach hurts" تعبير سليم ومباشر.'}
    ]},
    {her:'Do you have a temperature?', ar:'عندك حرارة؟', opts:[
      {t:'Yes, thirty eight. I took a pill this morning.', kw:['yes','temperature','pill'], react:'الأرقام بالدرجة المئوية عادي في الإنجليزي: thirty eight.'},
      {t:'I do not think so, but I feel cold all the time.', kw:['no','cold','feel'], react:'"I feel cold" جملة بسيطة وسليمة.'}
    ]},
    {her:'I will give you a prescription. Take it twice a day after food.', ar:'هكتبلك روشتة، مرتين في اليوم بعد الأكل.', opts:[
      {t:'Thank you, doctor. Should I come back next week?', kw:['thank','come','back'], react:'"Should I" سؤال مهذب للمتابعة.'},
      {t:'Thanks. Is it OK to go to work tomorrow?', kw:['thanks','work','tomorrow'], react:'"Is it OK to" سؤال طبيعي جداً.'}
    ]}
  ],
  'Shopping':[
    {her:'Can I help you find anything?', ar:'أقدر أساعدك في حاجة؟', opts:[
      {t:'Yes, please. I am looking for a jacket in medium.', kw:['looking','jacket','medium'], react:'"I am looking for" هو التعبير الأساسي في المحلات.'},
      {t:'Just looking, thanks. I will call you if I need help.', kw:['looking','thanks','help'], react:'"Just looking" رد طبيعي ومهذب.'}
    ]},
    {her:'This one is on sale. It is thirty percent off.', ar:'ده عليه تخفيض، خصم تلاتين في المية.', opts:[
      {t:'That is a good price. Do you have it in blue?', kw:['price','blue','have'], react:'"Do you have it in" + لون: الصيغة الصح.'},
      {t:'Is the discount only for today?', kw:['discount','today'], react:'سؤال عملي قبل ما تشتري.'}
    ]},
    {her:'Would you like to pay by card or cash?', ar:'هتدفع كاش ولا كارت؟', opts:[
      {t:'By card, please. Can I have a receipt?', kw:['card','receipt'], react:'"Can I have a receipt" مهمة لو احتجت ترجّع الحاجة.'},
      {t:'Cash is fine. Keep the change.', kw:['cash','change'], react:'"Keep the change" تعبير ثابت.'}
    ]}
  ],
  'Travel plans':[
    {her:'Where would you like to go this year?', ar:'عايز تسافر فين السنة دي؟', opts:[
      {t:'I would like to visit Turkey. I have never been there.', kw:['would','turkey','never'], react:'"I would like to" ألطف من "I want".'},
      {t:'Somewhere quiet by the sea, maybe in May.', kw:['quiet','sea','may'], react:'"Somewhere quiet" وصف مرن.'}
    ]},
    {her:'How long are you planning to stay?', ar:'هتقعد قد إيه؟', opts:[
      {t:'About a week. I want to see two cities.', kw:['week','see','cities'], react:'"About a week" تقريب مهذب.'},
      {t:'Just four days, because of work.', kw:['days','work'], react:'"Because of" + اسم: صح.'}
    ]},
    {her:'Do you prefer to book early or last minute?', ar:'بتحب تحجز بدري ولا آخر لحظة؟', opts:[
      {t:'I always book early. It is cheaper and safer.', kw:['book','early','cheaper'], react:'"Book" هنا فعل بمعنى يحجز.'},
      {t:'Last minute, if I find a good deal.', kw:['last','minute','deal'], react:'"A good deal" يعني عرض كويس.'}
    ]}
  ],
  'A job interview':[
    {her:'Tell me a little about yourself.', ar:'احكيلي عن نفسك.', opts:[
      {t:'I have worked in customer service for three years, and I enjoy solving problems.', kw:['worked','years','problems'], react:'قاعدة قوية: شغلك + المدة + حاجة بتحبها.'},
      {t:'I am a graduate of commerce, and I am learning data analysis now.', kw:['graduate','learning','analysis'], react:'"I am learning" بتوضح إنك بتتطور.'}
    ]},
    {her:'Why do you want to work with us?', ar:'ليه عايز تشتغل معانا؟', opts:[
      {t:'Your team is known for good training, and I want to grow here.', kw:['team','training','grow'], react:'"I want to grow" إجابة كويسة.'},
      {t:'I like what you build, and the role fits my experience.', kw:['like','role','experience'], react:'"Fits my experience" بيربط بينك وبين الوظيفة.'}
    ]},
    {her:'What is your biggest weakness?', ar:'إيه أكبر نقطة ضعف عندك؟', opts:[
      {t:'I used to speak too fast in meetings, so I now prepare my points first.', kw:['speak','fast','prepare'], react:'أحسن شكل للإجابة: ضعف + اللي عملته عشان تحله.'},
      {t:'I take on too much work, but I am learning to say no politely.', kw:['work','learning','no'], react:'"Learning to say no politely" صادقة ومهنية.'}
    ]}
  ],
  'Phone calls':[
    {her:'Good morning, Mawqif Company. How can I help you?', ar:'صباح الخير، شركة موقف. أقدر أساعدك إزاي؟', opts:[
      {t:'Hello, this is Ahmed. May I speak to Sara, please?', kw:['this is','speak','please'], react:'"This is" هو الصح في التليفون، مش "I am".'},
      {t:'Hi, I am calling about my order number four two one.', kw:['calling','about','order'], react:'"I am calling about" افتتاحية مثالية.'}
    ]},
    {her:'She is not available right now. Can I take a message?', ar:'مش متاحة دلوقتي. آخد رسالة؟', opts:[
      {t:'Yes, please ask her to call me back after two.', kw:['ask','call','back'], react:'"Call me back" صح.'},
      {t:'No, thanks. I will try again later.', kw:['thanks','later','again'], react:'"I will try again later" رد مهذب.'}
    ]},
    {her:'Sorry, could you repeat that? The line is not clear.', ar:'معلش، تعيد؟ الخط مش واضح.', opts:[
      {t:'Of course. My number is zero one zero, two three four.', kw:['of course','number'], react:'"Of course" بتخلي الرد ودود.'},
      {t:'Sure, I will spell it for you.', kw:['spell','sure'], react:'"Spell" يعني يتهجى، ومهمة في التليفون.'}
    ]}
  ],
  'Complaining politely':[
    {her:'Thank you for calling. What is the issue?', ar:'شكرًا لاتصالك. إيه المشكلة؟', opts:[
      {t:'I ordered a bag last week, and it has not arrived yet.', kw:['ordered','week','arrived'], react:'الترتيب: إيه اللي طلبته + إمتى + إيه اللي حصل.'},
      {t:'There is a problem with my order. The colour is different.', kw:['problem','order','different'], react:'"There is a problem with" بداية محترمة.'}
    ]},
    {her:'I am sorry about that. What would you like us to do?', ar:'معلش. تحب نعمل إيه؟', opts:[
      {t:'Could you send the right one, or refund the money?', kw:['could','send','refund'], react:'"Could you" ألطف من "can you".'},
      {t:'I would prefer a refund, please.', kw:['prefer','refund'], react:'"I would prefer" تعبير مهذب وواضح.'}
    ]},
    {her:'I can process the refund today. Anything else?', ar:'أقدر أعمل الاسترجاع النهاردة. حاجة تانية؟', opts:[
      {t:'That is all, thank you for your help.', kw:['all','thank'], react:'إغلاق مهذب وقصير.'},
      {t:'Could you email me a confirmation? Thanks a lot.', kw:['email','confirmation','thanks'], react:'"A confirmation" طلب عملي.'}
    ]}
  ]
};

let talk={topic:null, step:0, msgs:[], rec:null, listening:false};

function renderTalk(){
  const t=talk.topic||(talk.topic=topicOfDay());
  const script=SCRIPTS[t.t]||SCRIPTS['Planes'];
  if(!talk.msgs.length){
    talk.msgs=[{who:'her', text:t.line, ar:''}];
    talk.step=0;
    speak(t.line);
  }
  $('#sc-talk').innerHTML=`
  <div class="row" style="margin-bottom:10px">
    <div class="avatar" style="width:54px;height:54px;border:0;background:var(--brand-soft)">${avatar()}</div>
    <div>
      <b>${coach().name}</b>
      <div class="small muted">موضوع النهاردة: ${t.t} · ${t.ar}</div>
    </div>
    <div class="spacer"></div>
    <button class="icon-btn" data-act="switch-topic" title="غيّر الموضوع">🔄</button>
  </div>
  <div class="chat" id="chat"></div>
  <div class="choices" id="choices"></div>
  <div class="mic-bar">
    <button class="mic" id="mic" data-act="mic" aria-label="اتكلم">🎤</button>
    <div class="typebar">
      <input id="typed" placeholder="أو اكتب ردك بالإنجليزي…" autocomplete="off">
      <button class="btn sm primary" data-act="send">ابعت</button>
    </div>
  </div>
  <p class="small muted" style="margin-top:8px">الميكروفون بيشتغل في Chrome. لو مش متاح، اكتب ردك وهيتقيّم بنفس الطريقة. التقييم تقريبي — مش بديل مدرّس.</p>
  <div class="row" style="margin-top:10px">
    <button class="btn sm" data-act="finish">خلصنا الجلسة</button>
    <button class="btn sm" data-act="replay">اسمع آخر رد</button>
  </div>`;
  paintChat();
  paintChoices(script);
}
function paintChat(){
  const c=$('#chat'); if(!c) return;
  c.innerHTML=talk.msgs.map(m=>`<div class="msg ${m.who==='her'?'her':'me'}"><span dir="auto">${m.text}</span>${m.ar?`<div class="small muted" style="margin-top:4px">${m.ar}</div>`:''}${m.score!=null?`<span class="score">تقييم تقريبي: ${m.score}%</span>`:''}</div>`).join('');
  c.scrollIntoView({block:'end'});
}
function paintChoices(script){
  const box=$('#choices'); if(!box) return;
  const step=script[talk.step];
  if(!step){ box.innerHTML=''; return; }
  box.innerHTML=step.opts.map((o,i)=>`<button class="choice" data-opt="${i}"><span class="en" dir="ltr" style="display:block;text-align:left">${o.t}</span></button>`).join('');
}
function scoreReply(text, kw){
  const t=' '+text.toLowerCase().replace(/[^a-z\s']/g,' ')+' ';
  if(!kw || !kw.length) return 55;
  const hit=kw.filter(k=>t.includes(k.toLowerCase())).length;
  const words=text.trim().split(/\s+/).length;
  let s=Math.round(hit/kw.length*80)+ (words>=4?12:4);
  return Math.max(20,Math.min(98,s));
}
function answer(text, optIdx){
  const t=talk.topic||topicOfDay();
  const script=SCRIPTS[t.t]||SCRIPTS['Planes'];
  const step=script[talk.step];
  if(!step) return;
  let chosen=step.opts[optIdx];
  if(!chosen){
    chosen=step.opts.find(o=>o.kw.some(k=>text.toLowerCase().includes(k)))||step.opts[0];
  }
  const sc=scoreReply(text, chosen.kw);
  talk.msgs.push({who:'me', text:text, score:sc});
  talk.step++;
  const react = sc>=60? chosen.react : pick(LINES.nudge,'nudge');
  talk.msgs.push({who:'her', text:react});
  speak(chosen.react);
  paintChat(); paintChoices(script);
  if(talk.step>=script.length){
    const close=pick(LINES.encourage,'enc');
    talk.msgs.push({who:'her', text:close+' لو عايز، نغيّر الموضوع أو نسمع الجلسة تاني.'});
    $('#choices').innerHTML='';
  }
  if(sc<60){ S.mistakes=(S.mistakes||[]).concat([text.slice(0,40)]).slice(-20); save(); }
}
document.addEventListener('click',e=>{
  const o=e.target.closest('[data-opt]');
  if(o){ const t=talk.topic||topicOfDay(); const sc=SCRIPTS[t.t]||SCRIPTS['Planes']; const step=sc[talk.step]; if(step){ const opt=step.opts[+o.dataset.opt]; answer(opt.t, +o.dataset.opt); } return; }
});
document.addEventListener('click',e=>{
  const a=e.target.closest('[data-act]'); if(!a) return;
  const act=a.dataset.act;
  if(act==='talk'){ go('talk'); }
  if(act==='topic'){ go('talk'); }
  if(act==='daily'){ dailyPractice(); }
  if(act==='shadow'){ go('lessons'); }
  if(act==='switch-topic'){
    const opts=TOPICS.filter(x=>x.t!==(talk.topic||{}).t);
    talk.topic=opts[Math.floor(Math.random()*opts.length)];
    talk.msgs=[]; talk.step=0; renderTalk();
    speak('New topic: '+talk.topic.t);
  }
  if(act==='send'){ const v=$('#typed').value.trim(); if(v){ answer(v); $('#typed').value=''; } }
  if(act==='replay'){ const last=[...talk.msgs].reverse().find(m=>m.who==='her'); if(last) speak(last.text); }
  if(act==='finish'){ finishTalk(); }
});

/* ---------- mic ---------- */
function initMic(){
  const btn=$('#mic'); if(!btn) return;
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR){ btn.disabled=true; btn.title='الميكروفون مش مدعوم في المتصفح ده'; return; }
  if(talk.rec) return;
  const r=new SR(); r.lang='en-US'; r.interimResults=false; r.maxAlternatives=1;
  r.onresult=ev=>{ const txt=ev.results[0][0].transcript; answer(txt); };
  r.onend=()=>{ btn.classList.remove('listening'); talk.listening=false; };
  r.onerror=()=>{ btn.classList.remove('listening'); talk.listening=false; toast('الميكروفون مقفول. استعمل الكتابة.'); };
  talk.rec=r;
}
document.addEventListener('click',e=>{
  if(!e.target.closest('#mic')) return;
  if(!talk.rec) initMic();
  const btn=$('#mic'); if(!talk.rec) return;
  if(talk.listening){ talk.rec.stop(); return; }
  try{ talk.rec.start(); talk.listening=true; btn.classList.add('listening'); }catch(err){}
});

function finishTalk(){
  const t=talk.topic||topicOfDay();
  const bye=pick(LINES.bye,'bye').replace('{name}',S.name||'');
  talk.msgs.push({who:'her', text:bye});
  speak(bye);
  paintChat();
  toast('جلسة حلوة. <b>+1</b> في الستريك');
  bumpStreak();
  try{
    const h=(location.hash||'').replace('#','');
    if(h&&document.getElementById('sc-'+h)&&h!=='onboard'){ go(h,{silent:true}); history.replaceState({sc:h},'','#'+h); }
    else { history.replaceState({sc:'home'},'',location.pathname+location.search); }
  }catch(e){}
}
function bumpStreak(){
  const today=todayKey();
  if(LS.get('streakDay','')!==today){
    S.streak=(S.streak||0)+1; LS.set('streakDay',today); save();
  }
}
function dailyPractice(){
  const n=nextUnit();
  toast('Daily practice: '+(n?('وحدة '+n.unit.n+' · '+n.level.code):'مراجعة كلمات')+' — 10 دقايق');
  go(n?'lessons':'words');
}

/* ---------- lessons ---------- */
function renderLessons(){
  const tabs=ALL_LEVELS().map(lv=>{
    const pr=levelProgress(lv);
    return `<button class="btn sm ${lv.code===S.level?'primary':''}" data-lv="${lv.code}">${lv.code} · ${pr.pct}%</button>`;
  }).join('');
  const lv=levelByCode(S.level);
  $('#sc-lessons').innerHTML=`
    <h1 style="margin-top:4px">Lessons</h1>
    <p class="small muted">${lv.name} · ${lv.weeks} · ${lv.hours}</p>
    <div class="wrap" style="margin-bottom:12px">${tabs}</div>
    <div id="unit-list">${(lv.units||[]).map(u=>unitCard(lv,u)).join('')}</div>
    <div id="level-test-${lv.code}">${renderLevelTest(lv.code)}</div>`;
  $$('#sc-lessons [data-lv]').forEach(b=>b.onclick=()=>{ S.level=b.dataset.lv; save(); renderLessons(); });
}
function unitCard(lv,u){
  if(u.pending) return '';
  const done=!!S.done[ukey(lv,u)];
  return `<details data-unit="${lv.code}-${u.n}"><summary>${done?'✅':'▫️'} الوحدة ${u.n} — ${u.title}</summary>
    <div class="d-body">
      <p class="small muted">${u.aim||''}</p>
      ${u.listen&&u.listen.video?`<div class="vfac" data-v="${u.listen.video.id}" style="background-image:url(https://i.ytimg.com/vi/${u.listen.video.id}/hqdefault.jpg)"><div class="play"></div><div class="cap">${u.listen.video.t} · ${u.listen.video.len}</div></div>`:''}
      <div class="wrap" style="margin:8px 0">
        <button class="btn sm" data-open="${lv.code}:${u.n}">افتح الدرس كامل</button>
        ${(typeof drillButton==='function')?drillButton(lv.code,u.n):''}
        <button class="btn sm ${done?'soft':''}" data-done="${ukey(lv,u)}">${done?'✓ خلصت':'علّم كخلصت'}</button>
      </div>
    </div></details>`;
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-done]'); if(!b) return;
  const k=b.dataset.done; S.done[k]=!S.done[k]; save();
  const lv=levelOfKey(k); const pr=levelProgress(lv);
  b.textContent=S.done[k]?'✓ خلصت':'علّم كخلصت';
  if(S.done[k]){
    speak(pick(LINES.encourage,'enc'));
    toast(pr.pct===100?'🎉 خلّصت <b>'+lv.code+'</b> كامل!':'👏 تمام، الوحدة خلصت.');
  }
  renderLessons();
});
document.addEventListener('click',e=>{
  const f=e.target.closest('.vfac');
  if(f && !f.dataset.loaded){ f.dataset.loaded='1'; f.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${f.dataset.v}?autoplay=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`; }
});

/* ---------- words ---------- */
const BANK=[
  ['wake up','أصحى','I wake up at seven.'],
  ['commute','أروح وأرجع من الشغل','My commute takes an hour.'],
  ['deadline','آخر ميعاد','The deadline is on Thursday.'],
  ['colleague','زميل شغل','She is my colleague.'],
  ['meeting','اجتماع','I have a meeting at ten.'],
  ['delay','تأخير','Sorry for the delay.'],
  ['schedule','جدول','The schedule changed.'],
  ['update','تحديث','Send me an update.'],
  ['client','عميل','The client agreed.'],
  ['invoice','فاتورة','I sent the invoice.'],
  ['budget','ميزانية','We are over budget.'],
  ['report','تقرير','I read the report.'],
  ['attach','يرفق','I attached the file.'],
  ['confirm','يأكد','Please confirm the time.'],
  ['reschedule','يعيد الجدولة','Can we reschedule?'],
  ['apologise','يعتذر','I apologise for the mistake.'],
  ['expensive','غالي','That is too expensive.'],
  ['cheap','رخيص','This one is cheap.'],
  ['receipt','إيصال','Keep the receipt.'],
  ['refund','استرداد','I asked for a refund.'],
  ['luggage','شنط السفر','My luggage is heavy.'],
  ['boarding pass','بطاقة الصعود','Show your boarding pass.'],
  ['gate','بوابة','Gate twelve.'],
  ['book','يحجز','I booked a flight.'],
  ['trip','رحلة','The trip was long.'],
  ['hire','يوظّف','They hired two people.'],
  ['interview','مقابلة','The interview went well.'],
  ['salary','مرتب','The salary is fair.'],
  ['experience','خبرة','I have three years of experience.'],
  ['apply','يقدّم على وظيفة','I applied for the job.'],
  ['improve','يحسّن','I want to improve my English.'],
  ['practise','يتدرب','Practise every day.'],
  ['pronounce','ينطق','How do you pronounce this?'],
  ['meaning','معنى','What is the meaning?'],
  ['repeat','يعيد','Could you repeat that?'],
  ['understand','يفهم','I understand now.'],
  ['explain','يشرح','Can you explain it?'],
  ['agree','يوافق','I agree with you.'],
  ['disagree','يختلف','I disagree, honestly.'],
  ['suggest','يقترح','I suggest we wait.'],
  ['appointment','ميعاد محدد','I have a dentist appointment at five.'],
  ['available','متاح','Are you available tomorrow?'],
  ['borrow','يستلف','Can I borrow your pen?'],
  ['busy','مشغول','I am busy this morning.'],
  ['choose','يختار','You can choose any seat.'],
  ['comfortable','مريح','The chair is very comfortable.'],
  ['compare','يقارن','Compare the two prices first.'],
  ['complain','يشتكي','I want to complain about the noise.'],
  ['cost','يكلف','How much does it cost?'],
  ['crowded','مزدحم','The train is crowded at eight.'],
  ['deliver','يوصل','They deliver in two days.'],
  ['depend on','يعتمد على','It depends on the weather.'],
  ['describe','يوصف','Can you describe the problem?'],
  ['discount','خصم','Is there a discount for students?'],
  ['early','مبكر','I start early on Sunday.'],
  ['empty','فاضي','The street was empty.'],
  ['enough','كفاية','We have enough time.'],
  ['fill in','يملأ','Fill in this form, please.'],
  ['find out','يعرف أو يكتشف','I found out the price today.'],
  ['forget','ينسى','I forgot my keys.'],
  ['free time','وقت فاضي','What do you do in your free time?'],
  ['get better','يتحسن','My English is getting better.'],
  ['give back','يرجّع','Give the book back tomorrow.'],
  ['happen','يحصل','What happened at work?'],
  ['health','صحة','Health is more important than money.'],
  ['however','لكن مع ذلك','It is small. However, it is cheap.'],
  ['instead','بدل من كده','Let us meet at four instead.'],
  ['invite','يعزم','She invited me to lunch.'],
  ['keep','يحتفظ','Keep the receipt, please.'],
  ['late','متأخر','Sorry, I am late.'],
  ['learn','يتعلم','I learn ten words a day.'],
  ['lend','يسلّف','Can you lend me your charger?'],
  ['look for','يدوّر على','I am looking for a new job.'],
  ['lose','يضيع','I lost my card yesterday.'],
  ['manage','يدير','She manages a small team.'],
  ['mean','يعني','What does this word mean?'],
  ['meet','يقابل','Nice to meet you.'],
  ['nearby','قريب','Is there a pharmacy nearby?'],
  ['need','يحتاج','I need a break.'],
  ['offer','يعرض','They offered me a better price.'],
  ['order','يطلب','I ordered coffee for two.'],
  ['pay back','يسدد','I will pay you back on Sunday.'],
  ['plan','يخطط','We plan to travel in May.'],
  ['prefer','يفضّل','I prefer tea to coffee.'],
  ['prepare','يجهّز','I prepared the slides last night.'],
  ['problem','مشكلة','There is a problem with the printer.'],
  ['promise','يوعد','I promise to call you.'],
  ['quiet','هادي','The library is quiet.'],
  ['ready','جاهز','Are you ready to start?'],
  ['recommend','يرشّح','Can you recommend a good cafe?'],
  ['remind','يفكّر','Remind me at six, please.'],
  ['repair','يصلّح','They repaired my phone.'],
  ['reply','يرد','I replied to her email.'],
  ['save','يوفّر','I save a little every month.'],
  ['share','يشارك','Can you share the file with me?'],
  ['sometimes','أحيانًا','Sometimes I work from home.'],
  ['spend','يصرف','I spend too much on coffee.'],
  ['stay','يفضل أو يقيم','We stayed two nights.'],
  ['take care of','يهتم بـ','I take care of the reports.'],
  ['tired','تعبان','I am tired after the meeting.'],
  ['travel','يسافر','I travel for work twice a month.'],
  ['try','يحاول','Try again tomorrow.'],
  ['usually','عادةً','I usually study at night.'],
  ['wait for','يستنى','I am waiting for the bus.'],
  ['worry','يقلق','Do not worry about the test.'],
  ['achieve','يحقق','She achieved her goal this year.'],
  ['advice','نصيحة','Can I give you some advice?'],
  ['afford','يقدر يتحمل التكلفة','I cannot afford a new laptop now.'],
  ['although','رغم إن','Although it was late, we finished.'],
  ['argue','يتجادل','They argued about the plan.'],
  ['arrange','يرتّب','Can you arrange a meeting?'],
  ['attend','يحضر','I attended the training.'],
  ['avoid','يتجنب','Try to avoid late meetings.'],
  ['behaviour','سلوك','His behaviour was very professional.'],
  ['benefit','فايدة','The new system has many benefits.'],
  ['cancel','يلغي','We had to cancel the trip.'],
  ['challenge','تحدي','Learning English is a good challenge.'],
  ['charge','يحسب رسوم','They charge extra for delivery.'],
  ['communicate','يتواصل','We communicate by email.'],
  ['concentrate','يركّز','I cannot concentrate with noise.'],
  ['condition','حالة أو شرط','The car is in good condition.'],
  ['consider','يفكر في','I am considering a new course.'],
  ['contact','يتواصل مع','Please contact me tomorrow.'],
  ['contract','عقد','I signed the contract today.'],
  ['convenient','مناسب','Is nine in the morning convenient?'],
  ['customer','عميل','The customer asked for a refund.'],
  ['damage','ضرر','There was damage to the box.'],
  ['deal','اتفاق أو عرض','We got a good deal.'],
  ['decide','يقرر','We decided to start early.'],
  ['decrease','يقلل','Costs decreased last month.'],
  ['demand','طلب قوي','There is high demand for this.'],
  ['detail','تفصيل','Send me the details, please.'],
  ['develop','يطوّر','We are developing a new app.'],
  ['discuss','يناقش','Let us discuss it in the meeting.'],
  ['earn','يكسب','I earn a fixed salary.'],
  ['effort','مجهود','Good effort this week.'],
  ['encourage','يشجّع','My teacher encourages me to speak.'],
  ['environment','بيئة','The work environment is calm.'],
  ['event','حدث','The event starts at six.'],
  ['evidence','دليل','We need evidence before we decide.'],
  ['expect','يتوقع','I expect a reply today.'],
  ['fail','يفشل','I failed the first test, then passed.'],
  ['fault','غلط أو عيب','It was my fault, sorry.'],
  ['feature','خاصية','This feature saves time.'],
  ['focus','يركّز','Focus on one task at a time.'],
  ['goal','هدف','My goal is B1 this year.'],
  ['increase','يزيد','Prices increased this month.'],
  ['issue','مشكلة','We have an issue with the printer.'],
  ['knowledge','معرفة','He has good knowledge of Excel.'],
  ['mention','يذكر','You mentioned a deadline.'],
  ['opportunity','فرصة','This is a good opportunity.'],
  ['option','خيار','What options do we have?'],
  ['policy','سياسة','Please read the return policy.'],
  ['prevent','يمنع','This step prevents mistakes.'],
  ['priority','أولوية','Safety is our first priority.'],
  ['profit','ربح','The shop made a small profit.'],
  ['project','مشروع','The project ends in June.'],
  ['provide','يوفّر','We provide training for new staff.'],
  ['quality','جودة','The quality is very good.'],
  ['reduce','يقلل','We need to reduce costs.'],
  ['require','يتطلب','The job requires English.'],
  ['responsible','مسؤول','I am responsible for the report.'],
  ['result','نتيجة','The results are ready.'],
  ['review','يراجع','Please review the file.'],
  ['skill','مهارة','Speaking is a skill you can build.'],
  ['solution','حل','We found a simple solution.'],
  ['staff','الموظفين','The staff are very helpful.'],
  ['stress','ضغط نفسي','I feel stressed before meetings.'],
  ['support','يدعم','Thank you for your support.'],
  ['team','فريق','I work with a small team.'],
  ['train','يتدرب','I train every morning.'],
  ['urgent','عاجل','This task is urgent.'],
  ['value','قيمة','This course has real value.'],
];
function wordState(w){ return S.words[w[0]]||{box:0,due:0}; }
function dueWords(){
  const now=Date.now();
  return BANK.filter(w=>{ const st=wordState(w); return !st.due || st.due<=now; });
}
let card=null;
function renderWords(){
  const due=dueWords();
  const learned=Object.keys(S.words).length;
  $('#sc-words').innerHTML=`
    <h1 style="margin-top:4px">Words & quizzes</h1>
    <p class="small muted">بنك الكلمات بيبدأ بالكلمات المرتبطة بوحدات A1 وA2 وBusiness، وكل كلمة بمعناها ومثال. المراجعة بتتباعد لوحدها (1 ← 3 ← 7 ← 14 ← 30 يوم).</p>
    <div class="strip">
      <div class="stat"><b>${learned}</b><span>كلمة بدأت فيها</span></div>
      <div class="stat"><b>${due.length}</b><span>مستحقة النهاردة</span></div>
      <div class="stat"><b>${BANK.length}</b><span>في البنك دلوقتي</span></div>
    </div>
    <div id="card-zone" style="margin-top:14px"></div>`;
  nextCard();
}
function nextCard(){
  const due=dueWords();
  const w=due[Math.floor(Math.random()*due.length)]||BANK[Math.floor(Math.random()*BANK.length)];
  card=w;
  $('#card-zone').innerHTML=`
    <div class="fc" id="fc"><div class="fc-inner">
      <div class="fc-face"><div><div class="word en">${w[0]}</div><div class="small muted" style="margin-top:8px">دوس تشوف المعنى</div></div></div>
      <div class="fc-face back"><div><div class="word" style="font-size:1.2rem">${w[1]}</div><div class="ex en">${w[2]}</div></div></div>
    </div></div>
    <div class="wrap" style="margin-top:10px">
      <button class="btn sm" data-w="again">صعبة، رجّعها</button>
      <button class="btn sm soft" data-w="good">عرفتها</button>
      <button class="btn sm primary" data-w="easy">سهلة</button>
    </div>`;
  $('#fc').onclick=()=>$('#fc').classList.toggle('flip');
  speak(w[0],'en-US');
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-w]'); if(!b||!card) return;
  const boxes=[1,3,7,14,30];
  const st=wordState(card);
  let bi=boxes.indexOf(st.box||0);
  if(b.dataset.w==='again') bi=0;
  if(b.dataset.w==='good') bi=Math.min(boxes.length-1, bi+1);
  if(b.dataset.w==='easy') bi=Math.min(boxes.length-1, bi+2);
  S.words[card[0]]={box:bi, due:Date.now()+boxes[bi]*864e5};
  save(); nextCard();
});

/* ---------- me ---------- */
function renderMe(){
  const rows=ALL_LEVELS().map(lv=>{ const p=levelProgress(lv); return `<div class="row" style="justify-content:space-between"><span>${lv.code} · ${lv.name}</span><b>${p.pct}%</b></div><div class="bar"><i style="width:${p.pct}%"></i></div>`; }).join('');
  $('#sc-me').innerHTML=`
    <h1 style="margin-top:4px">My progress</h1>
    <div class="card">
      <div class="row"><div class="avatar" style="width:56px;height:56px;border:0">${avatar()}</div>
      <div><b>${S.name||'صاحب الحساب'}</b><div class="small muted">${coach().name} بتتابع تقدمك</div></div></div>
      <div class="strip" style="margin-top:12px">
        <div class="stat"><b>${S.streak}</b><span>ستريك</span></div>
        <div class="stat"><b>${Object.keys(S.done).filter(k=>S.done[k]).length}</b><span>وحدة</span></div>
        <div class="stat"><b>${Object.keys(S.words).length}</b><span>كلمة</span></div>
      </div>
    </div>
    <div class="card" style="margin-top:12px">${rows}</div>
    <div class="card" style="margin-top:12px">
      <h3>مهام المستويات</h3>
      <p class="small muted" style="margin-top:4px">مهمة الفيديو شرط لإنهاء أي مستوى. اللي بيتبعت بيتسجل هنا وبيفتح شارة المستوى.</p>
      ${ALL_LEVELS().map(lv=>{const sent=LS.get('sentTask_'+lv.code,false);return `<div class="row" style="justify-content:space-between;margin-top:8px"><span><bdi>${lv.code}</bdi> · ${lv.name}</span><span class="chip">${sent?'🏅 مهمة اتبعتت':'▫️ لسه'}</span></div>`;}).join('')}
      <p class="small muted" style="margin-top:10px">الشارة بتتفتح لما تعلّم إنك بعت المهمة من كارت اختبار المستوى.</p>
    </div>
    <div class="card" style="margin-top:12px">
      <h3>إعدادات</h3>
      <div class="row" style="justify-content:space-between"><span>صوت ${coach().name}</span><button class="btn sm" data-act="sound">${S.sound?'شغال':'مقفول'}</button></div>
      <div class="row" style="justify-content:space-between;margin-top:8px"><span>المدرّس</span><button class="btn sm" data-act="gender">${coach().name} · ${S.gender==='m'?'ولد':'بنت'}</button></div>
      <div class="row" style="justify-content:space-between;margin-top:8px"><span>اسمي</span><button class="btn sm" data-act="rename">${S.name||'حدده'}</button></div>
      <div class="row" style="justify-content:space-between;margin-top:8px"><span>تصفير التقدم</span><button class="btn sm warm" data-act="reset">مسح</button></div>
      <p class="small muted" style="margin-top:10px">كل حاجة محفوظة على المتصفح/الجهاز ده بس. مفيش حساب ومفيش سيرفر.</p>
    </div>`;
}
document.addEventListener('click',e=>{
  const a=e.target.closest('[data-act]'); if(!a) return;
  const act=a.dataset.act;
  if(act==='sound'){ S.sound=!S.sound; save(); renderMe(); }
  if(act==='gender'){ S.gender=S.gender==='m'?'f':'m'; save(); renderMe(); renderHome(); speak('تمام، أنا '+coach().name+'.'); }
  if(act==='rename'){ go('home'); setTimeout(askName,0); }
  if(act==='reset'){ if(confirm('هتمسح التقدم كله على الجهاز ده. متأكد؟')){ Object.keys(localStorage).filter(k=>k.startsWith('nour:')).forEach(k=>localStorage.removeItem(k)); location.reload(); } }
});

/* ---------- boot ---------- */
function boot(){
  document.documentElement.dataset.theme=LS.get('theme','light');
  if(!S.gender){ renderOnboard(); S.lastVisit=Date.now(); save(); return; }
  renderHome();
  S.lastVisit=Date.now(); save(); renderTalkPlaceholder();
  if(!S.name) setTimeout(askName,700);
  else setTimeout(()=>{ const el=$('#nour-speech'); if(el) speak(el.textContent); },500);
  bumpStreak();
}
function renderTalkPlaceholder(){ /* talk renders on demand */ }
document.addEventListener('DOMContentLoaded',boot);

/* ================= speak screen: shadowing · coach · reading aloud ================= */
const PASSAGES=[
  {lvl:'A1', t:'My morning', ar:'مضارع بسيط وجُمل قصيرة. خُد بالك من نهاية الأفعال.',
   en:'I wake up at seven. I drink water and open the window. Then I make tea and read the news for ten minutes. At eight, I start work.'},
  {lvl:'A1', t:'At the shop', ar:'أسئلة قصيرة ومحادثة شراء بسيطة.',
   en:'Excuse me, how much is this bag? Twenty pounds? OK, I will take it. Can I pay by card? Thank you very much.'},
  {lvl:'A2', t:'A short update at work', ar:'لغة شغل بسيطة: تحديث سريع عن حالة مهمة.',
   en:'I finished the first part yesterday. The rest needs one more day. I will send the file tomorrow morning, and I will call you if anything changes.'},
  {lvl:'B1', t:'Saying no politely', ar:'تعبيرات مهذبة للرفض من غير ما تزعل حد.',
   en:'I would love to help, but I am finishing something urgent today. Could we do it tomorrow morning instead? That way I can give it my full attention.'}
];
const COACH_PROMPTS=[
  {q:'Tell me about your day in three sentences.', ar:'ابدأ من الصبح وانتهي بالليل.', kw:['i','wake','work','then','and','home']},
  {q:'Introduce yourself to a new colleague.', ar:'اسمك، شغلك، وحاجة بتحبها.', kw:['my','name','i','work','like','and']},
  {q:'Ask me for help with a task at work.', ar:'اطلب مساعدة بلطف وحدد الوقت.', kw:['could','you','help','me','please','with']},
  {q:'Explain what you did last weekend.', ar:'استعمل الماضي البسيط.', kw:['i','went','saw','was','and','with']},
  {q:'Apologise for being late to a meeting.', ar:'اعتذار قصير وسبب واضح.', kw:['sorry','late','i','because','traffic','minutes']}
];
const spk={tab:'shadow', i:0, pi:0, rec:null, chunks:[], url:null, listening:false, rate:1, said:'', score:null};
function shadowList(){
  const out=[];
  ALL_LEVELS().forEach(lv=>(lv.units||[]).forEach(u=>{
    if(u.shadow&&u.shadow.video&&!out.some(o=>o.video.id===u.shadow.video.id))
      out.push({lv:lv.code, n:u.n, video:u.shadow.video, steps:u.shadow.steps||[]});
  }));
  return out;
}
function renderSpeak(){
  const tabs=[['shadow','🎧 شادوينج'],['coach','🎤 مدرّب الكلام'],['read','📖 اقرا بصوت عالي']]
    .map(([k,t])=>`<button class="btn sm ${spk.tab===k?'primary':''}" data-spk-tab="${k}">${t}</button>`).join('');
  const body = spk.tab==='shadow'?shadowBody() : spk.tab==='coach'?coachBody() : readBody();
  $('#sc-speak').innerHTML=`
    <h1 style="margin-top:4px">اتكلم</h1>
    <p class="small muted">تسمع، تكرر، وتسجّل صوتك وتقارن. كل حاجة بتتحفظ على الجهاز.</p>
    <div class="wrap" style="margin:10px 0 14px">${tabs}</div>
    ${body}`;
  $$('#sc-speak [data-spk-tab]').forEach(b=>b.onclick=()=>{ spk.tab=b.dataset.spkTab; stopRec(); renderSpeak(); });
  wireSpeak();
}
function shadowBody(){
  const list=shadowList(); if(!list.length) return '<div class="card small muted">الشادوينج بيتجهز.</div>';
  const it=list[Math.min(spk.i,list.length-1)];
  const opts=list.map((o,i)=>`<option value="${i}" ${i===spk.i?'selected':''}>${o.video.t}</option>`).join('');
  return `<div class="card">
    <label class="small muted" style="display:block;margin-bottom:6px">اختار مقطع من القناة</label>
    <select id="spk-pick" style="width:100%;padding:11px;border-radius:12px;border:1px solid var(--line);background:var(--bg);color:var(--ink);font:inherit">${opts}</select>
    <div class="vfac" id="spk-vfac" data-v="${it.video.id}" style="background-image:url(https://i.ytimg.com/vi/${it.video.id}/hqdefault.jpg);margin-top:12px"><div class="play"></div><div class="cap">${it.video.t} · ${it.video.len}</div></div>
    <div class="small muted" style="margin-top:8px">من إعدادات الفيديو تقدّر تخلي السرعة 0.75× في أول مرة، وبعدين ترجّعها عادي.</div>
    <div style="margin-top:12px">
      <b class="small">خطوات الشادوينج</b>
      <ol class="small" style="margin:6px 18px 0;line-height:1.9">${it.steps.map(s=>`<li>${s}</li>`).join('')}</ol>
    </div>
    <div class="wrap" style="margin-top:14px">
      <button class="btn soft sm" data-spk-act="replay-steps">🔊 اسمع الخطوات</button>
      <button class="btn ${spk.listening?'warm':'soft'} sm" data-spk-act="rec">${spk.listening?'⏹ وقّف التسجيل':'🎙️ سجّل صوتك'}</button>
    </div>
    ${recBlock()}
  </div>`;
}
function coachBody(){
  const p=COACH_PROMPTS[spk.pi];
  return `<div class="card">
    <div class="small muted">سؤال ${spk.pi+1} من ${COACH_PROMPTS.length}</div>
    <p class="en" dir="ltr" style="font-size:1.1rem;font-weight:700;margin:6px 0 2px;text-align:left">${p.q}</p>
    <p class="small muted">${p.ar}</p>
    <div class="wrap" style="margin-top:12px">
      <button class="btn soft sm" data-spk-act="say-prompt">🔊 اسمع السؤال</button>
      <button class="btn ${spk.listening?'warm':'soft'} sm" data-spk-act="rec">${spk.listening?'⏹ وقّف التسجيل':'🎙️ سجّل إجابتك'}</button>
      <button class="btn soft sm" data-spk-act="next-prompt">سؤال تاني ›</button>
    </div>
    ${recBlock()}
    ${spk.score!==null?`<div class="card" style="margin-top:12px;background:var(--brand-soft);border-color:transparent">
      <b>النتيجة: ${spk.score}/100</b>
      <p class="small" style="margin-top:6px">${spk.said?'اللي اتسمع: <bdi dir="ltr">'+spk.said+'</bdi><br>':''}${spk.score>75?'كمّل كده: إجابة كاملة وجُمل مترابطة. جرّب المرة الجاية تضيف سبب أو مثال.':'حاول تطول الجملة شوية وتستخدم كلمات السؤال نفسها. مش مهم تكون سريع، المهم توصل المعنى.'}</p>
    </div>`:''}
  </div>`;
}
function readBody(){
  const p=PASSAGES[Math.min(spk.i,PASSAGES.length-1)];
  return `<div class="card">
    <div class="wrap" style="margin-bottom:8px"><span class="chip">${p.lvl}</span><span class="chip">${p.t}</span></div>
    <p class="en" dir="ltr" style="font-size:1.05rem;line-height:2;text-align:left">${p.en}</p>
    <p class="small muted">${p.ar}</p>
    <div class="wrap" style="margin-top:12px">
      <button class="btn soft sm" data-spk-act="say-passage">🔊 اسمعها</button>
      <button class="btn sm" data-spk-act="slow">🐢 أبطأ</button>
      <button class="btn sm" data-spk-act="fast">🐇 أسرع</button>
      <span class="chip">السرعة: ${spk.rate.toFixed(2)}×</span>
    </div>
    <div class="wrap" style="margin-top:10px">
      <button class="btn ${spk.listening?'warm':'soft'} sm" data-spk-act="rec">${spk.listening?'⏹ وقّف التسجيل':'🎙️ اقرا وسجّل'}</button>
      <button class="btn soft sm" data-spk-act="next-passage">نص تاني ›</button>
    </div>
    ${recBlock()}
    ${spk.score!==null?`<div class="card" style="margin-top:12px;background:var(--brand-soft);border-color:transparent">
      <b>${spk.score}% من كلمات النص اتقروا صح</b>
      <p class="small" style="margin-top:6px">${spk.said?'اللي اتسمع: <bdi dir="ltr">'+spk.said+'</bdi>':'مفيش كلام اتسمع. جرّب تاني في مكان أهدى.'}</p>
    </div>`:''}
  </div>`;
}
function recBlock(){
  if(!spk.url) return '';
  return `<div class="card" style="margin-top:12px">
    <b class="small">تسجيلك — اسمعه وقارن</b>
    <audio controls src="${spk.url}" style="width:100%;margin-top:8px"></audio>
    <div class="wrap" style="margin-top:8px"><a class="btn soft sm" download="my-recording.webm" href="${spk.url}">⬇️ نزّل التسجيل</a></div>
  </div>`;
}
function wireSpeak(){
  const fac=$('#spk-vfac');
  if(fac) fac.onclick=()=>{ if(fac.querySelector('iframe')) return; fac.innerHTML=`<iframe src="https://www.youtube.com/embed/${fac.dataset.v}?autoplay=1&rel=0" title="video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture" allowfullscreen></iframe>`; };
  const pick=$('#spk-pick'); if(pick) pick.onchange=()=>{ spk.i=+pick.value; stopRec(); renderSpeak(); };
  $$('#sc-speak [data-spk-act]').forEach(b=>b.onclick=()=>spkAct(b.dataset.spkAct));
}
function spkAct(a){
  if(a==='rec'){ if(spk.listening) stopRec(); else startRec(); return; }
  if(a==='replay-steps'){ const it=shadowList()[spk.i]; if(it) speak(it.steps.join(' ')); return; }
  if(a==='say-prompt'){ speak(COACH_PROMPTS[spk.pi].q,'en-US'); return; }
  if(a==='next-prompt'){ spk.pi=(spk.pi+1)%COACH_PROMPTS.length; spk.score=null; spk.said=''; stopRec(); renderSpeak(); return; }
  if(a==='say-passage'){ ttsPassage(); return; }
  if(a==='slow'){ spk.rate=Math.max(0.6,+(spk.rate-0.15).toFixed(2)); renderSpeak(); ttsPassage(); return; }
  if(a==='fast'){ spk.rate=Math.min(1.3,+(spk.rate+0.15).toFixed(2)); renderSpeak(); ttsPassage(); return; }
  if(a==='next-passage'){ spk.i=(spk.i+1)%PASSAGES.length; spk.score=null; spk.said=''; stopRec(); renderSpeak(); return; }
}
function ttsPassage(){
  const p=PASSAGES[Math.min(spk.i,PASSAGES.length-1)];
  playLine(p.en, function(){ ttsPassageFallback(p); });
}
function ttsPassageFallback(p){
  if(!window.speechSynthesis){ toast('الصوت مش مدعوم في المتصفح ده'); return; }
  try{
    speechSynthesis.cancel();
    const u=new SpeechSynthesisUtterance(p.en); u.lang='en-US';
    const v=pickVoice('en-US'); if(v) u.voice=v;
    u.rate=spk.rate; u.pitch=coach().pitch;
    speechSynthesis.speak(u);
  }catch(e){}
}
async function startRec(){
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  stopSpeech(); stopAudio();
  spk.said=''; spk.score=null;
  if(navigator.mediaDevices&&window.MediaRecorder){
    try{
      spk.stream=await navigator.mediaDevices.getUserMedia({audio:true});
      spk.chunks=[]; const mr=new MediaRecorder(spk.stream);
      mr.ondataavailable=e=>{ if(e.data&&e.data.size) spk.chunks.push(e.data); };
      mr.onstop=()=>{ if(spk.stream){ spk.stream.getTracks().forEach(t=>t.stop()); spk.stream=null; }
        if(spk.url) URL.revokeObjectURL(spk.url);
        spk.url=URL.createObjectURL(new Blob(spk.chunks,{type:'audio/webm'})); spk.listening=false; spk.rec=null; gradeIt(); };
      spk.rec=mr; mr.start(250); spk.listening=true;
    }catch(e){ toast('مش قادر أوصل للميكروفون. اسمح بالوصول من إعدادات المتصفح.'); return; }
  } else { spk.listening=true; }
  if(SR){
    try{
      const r=new SR(); r.lang='en-US'; r.interimResults=false; r.maxAlternatives=1;
      r.onresult=ev=>{ spk.said=ev.results[0][0].transcript||''; };
      r.onerror=()=>{};
      spk.sr=r; r.start();
    }catch(e){}
  }
  renderSpeak();
}
function stopRec(){
  if(spk.sr){ try{ spk.sr.stop(); }catch(e){} spk.sr=null; }
  if(spk.rec&&spk.rec.state!=='inactive'){ try{ spk.rec.stop(); }catch(e){} }
  else { spk.listening=false; gradeIt(); }
  if(spk.stream){ try{ spk.stream.getTracks().forEach(t=>t.stop()); }catch(e){} spk.stream=null; }
}
function gradeIt(){
  if(spk.tab==='read'){
    const p=PASSAGES[Math.min(spk.i,PASSAGES.length-1)];
    const target=p.en.toLowerCase().replace(/[^a-z\s]/g,' ').split(/\s+/).filter(Boolean);
    const said=' '+spk.said.toLowerCase().replace(/[^a-z\s]/g,' ')+' ';
    const hit=target.filter(w=>said.includes(' '+w+' ')).length;
    spk.score=target.length?Math.round(hit/target.length*100):0;
  } else if(spk.tab==='coach'){
    const p=COACH_PROMPTS[spk.pi];
    spk.score=scoreReply(spk.said,p.kw);
  }
  renderSpeak();
}

/* ================= level final test + video task ================= */
/* upload endpoint: the recording is the submission. Leave empty until an endpoint exists. */
const UPLOAD_URL='';
let vt={stream:null, rec:null, chunks:[], url:null, recording:false, lv:null};
function renderLevelTest(lvCode){
  const lv=levelByCode(lvCode);
  const sent=LS.get('sentTask_'+lvCode,false);
  const units=(lv.units||[]).filter(u=>!u.pending);
  return `<div class="card" style="margin-top:14px;border:2px solid var(--brand-soft)">
    <div class="wrap" style="justify-content:space-between;align-items:center">
      <b>اختبار ${lv.code} النهائي</b>
      <span class="chip">${sent?'✅ المهمة اتبعتت':'مهمة الفيديو شرط للإنهاء'}</span>
    </div>
    <p class="small muted" style="margin-top:6px">قبل الاختبار: ${units.length} وحدة في المستوى. لازم تخلص وحدات المستوى كلها، وبعدين تسجّل مهمة فيديو واحدة (شرح أو شادوينج) وتبعتها.</p>
    <div class="small" style="margin-top:8px"><b>خطوات المهمة</b>
      <ol style="margin:6px 18px 0;line-height:1.9">
        <li>اختار موضوع من آخر وحدتين درستهم.</li>
        <li>اتكلم دقيقة واحدة بالإنجليزي من غير قراءة.</li>
        <li>سجّل نفسك من هنا، واسمعه قبل ما تبعته.</li>
      </ol>
    </div>
    ${vtWidgetHtml()}
  </div>`;
}
function vtFmt(ms){ const s=Math.max(0,Math.floor(ms/1000)); return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0'); }
function vtPlayerHtml(){
  if(!vt.url) return '';
  return '<div class="card" style="margin:0;padding:12px"><b class="small">تسجيلك</b>'
    + '<video controls src="'+vt.url+'" style="width:100%;border-radius:12px;margin-top:8px"></video>'
    + '<p id="vt-note" class="small" style="display:none;margin-top:8px;color:var(--rose)"></p>'
    + '<div class="wrap" style="margin-top:8px;display:none" id="vt-dl-wrap"><a id="vt-dl" class="btn primary sm" download="mawqif-task.webm" href="'+vt.url+'">⬇️ نزّل التسجيل</a></div></div>';
}
function vtWidgetHtml(){
  const rec=!!vt.recording;
  return '<div class="vt-widget" style="margin-top:12px">'
    + '<div class="wrap" style="align-items:center;gap:10px">'
    +   '<button class="btn '+(rec?'warm':'primary')+' sm" data-vt="rec">'+(rec?'⏹ وقّف التسجيل':'🎙️ سجّل نفسك')+'</button>'
    +   '<span id="vt-timer" class="chip" style="display:'+(rec?'inline-block':'none')+'">'+(rec?vtFmt(Date.now()-(vt.t0||Date.now())):'00:00')+'</span>'
    + '</div>'
    + '<div id="vt-live" style="margin-top:10px">'+(vt.url?vtPlayerHtml():'')+'</div>'
    + '</div>';
}
function vtStartTimer(){ clearInterval(vt.timer); vt.t0=Date.now(); vt.timer=setInterval(function(){ const el=$('#vt-timer'); if(el) el.textContent=vtFmt(Date.now()-vt.t0); },250); }
function vtStopTimer(){ if(vt.timer){ clearInterval(vt.timer); vt.timer=null; } }
function vtPaint(rec){
  const b=document.querySelector('[data-vt="rec"]');
  if(b){ b.textContent=rec?'⏹ وقّف التسجيل':'🎙️ سجّل نفسك'; b.className='btn '+(rec?'warm':'primary')+' sm'; }
  const t=$('#vt-timer'); if(t) t.style.display=rec?'inline-block':'none';
}
async function vtStart(btn){
  if(!navigator.mediaDevices||!window.MediaRecorder){ toast('التسجيل مش مدعوم في المتصفح ده'); return; }
  stopSpeech(); stopAudio();
  try{ vt.stream=await navigator.mediaDevices.getUserMedia({video:{width:640,height:360,facingMode:'user'},audio:true}); }
  catch(e){ toast('مش قادر أوصل للكاميرا أو الميكروفون. اسمح بالوصول من إعدادات المتصفح.'); return; }
  vt.chunks=[]; const mr=new MediaRecorder(vt.stream);
  mr.ondataavailable=e=>{ if(e.data&&e.data.size) vt.chunks.push(e.data); };
  mr.onstop=()=>{
    if(vt.stream){ vt.stream.getTracks().forEach(t=>t.stop()); vt.stream=null; }
    if(vt.url) URL.revokeObjectURL(vt.url);
    vt.url=URL.createObjectURL(new Blob(vt.chunks,{type:'video/webm'}));
    vt.recording=false; vt.rec=null; vtStopTimer(); vtPaint(false);
    const live=$('#vt-live'); if(live) live.innerHTML=vtPlayerHtml();
  };
  vt.rec=mr; mr.start(250); vt.recording=true; vtPaint(true); vtStartTimer();
  const live=$('#vt-live');
  if(live){
    live.innerHTML='<div class="small" style="display:flex;align-items:center;gap:8px;margin-bottom:8px"><span style="width:10px;height:10px;border-radius:50%;background:#e05a5a;display:inline-block"></span> جاري التسجيل… دوس «وقّف التسجيل» لما تخلص.</div>'
      +'<video id="vt-prev" autoplay muted playsinline style="width:100%;border-radius:12px;background:#000"></video>';
    const prev=$('#vt-prev'); if(prev) prev.srcObject=vt.stream;
  }
}
async function vtSend(btn){
  if(!vt.url){ toast('سجّل الأول.'); return; }
  if(!UPLOAD_URL){
    const note=document.getElementById('vt-note');
    if(note){ note.style.display='none'; note.textContent=''; }
    const wrap=document.getElementById('vt-dl-wrap'); if(wrap){ wrap.style.display='block'; }
    toast('مقرناش نجهز خطتك، جرّب تاني.');
    return;
  }
  const old=btn?btn.textContent:'';
  if(btn){ btn.disabled=true; btn.textContent='بيترفع…'; }
  try{
    const blob=await (await fetch(vt.url)).blob();
    const lv=vt.lv||S.level;
    const fd=new FormData(); fd.append('file',blob,'mawqif-'+lv+'-'+Date.now()+'.webm'); fd.append('level',lv);
    const r=await fetch(UPLOAD_URL,{method:'POST',body:fd});
    if(!r.ok) throw new Error('HTTP '+r.status);
    LS.set('sentTask_'+lv,true);
    const st=nextStep();
    toast('اترفع ✓');
    if(st) openUnit(st.lv.code,st.u.n); else go('path');
  }catch(e){
    if(btn){ btn.disabled=false; btn.textContent=old||'تم'; }
    toast('الرفع مافيش. جرّب تاني أو نزّل التسجيل.');
  }
}
function vtStop(){
  if(vt.rec&&vt.rec.state!=='inactive'){ try{ vt.rec.stop(); }catch(e){} }
  if(vt.stream){ try{ vt.stream.getTracks().forEach(t=>t.stop()); }catch(e){} }
}
function rerenderLevelTest(){ const lv=vt.lv||S.level; renderLessons(); const el=$('#level-test-'+lv); if(el) el.scrollIntoView({block:'center'}); }
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-vt]'); if(!b) return;
  const a=b.dataset.vt;
  if(a==='rec'){ if(vt.recording) vtStop(); else { vt.lv=S.level; vtStart(b); } return; }
  if(a==='plan'){ vtSend(b); return; }
});

/* ================= learn to write ================= */
const WRITE_TASKS=[
  {lv:'A1', t:'Six sentences about you', ar:'اكتب 6 جُمل عن نفسك: اسمك، شغلك أو دراستك، مكانك، وحاجة بتحبها.', min:25,
   tips:['ابدأ كل جملة بحرف كبير.','استعمل is/are و have.','اقفل كل جملة بنقطة.'],
   model:'My name is Ahmed. I am from Egypt. I work in a shop. I have two brothers. I like coffee. I study English every day.'},
  {lv:'A1', t:'A message to a friend', ar:'اكتب رسالة قصيرة لصاحبك تقوله فيها إنك هتتأخر 20 دقيقة.', min:20,
   tips:['ابدأ بـ Hi أو Hello.','قول السبب: I am late because...','اقفل بـ See you soon.'],
   model:'Hi Omar, I am sorry but I will be late today. The bus is slow. I will be there in twenty minutes. See you soon.'},
  {lv:'A2', t:'Describe your day', ar:'اكتب فقرة عن يومك من الصبح للليل، واستعمل then و after that.', min:50,
   tips:['استعمل المضارع البسيط للأيام العادية.','اربط الجُمل: then, after that, in the evening.','راجع -s مع he/she/it.'],
   model:'I wake up at seven every day. I have breakfast and go to work at eight. After that I answer emails and call clients. In the evening I study English for thirty minutes. I go to bed before twelve.'},
  {lv:'A2', t:'A short email about a delay', ar:'اكتب إيميل قصير لعميل تقوله إن الشغل هيتأخر يوم.', min:45,
   tips:['Subject قصير وواضح.','اعتذر مرة واحدة وبس.','قول الحل والوقت الجديد.'],
   model:'Subject: Small delay\n\nDear Sara,\nI am sorry, but the report will be one day late. I need one more day to check the numbers. I will send it on Thursday morning.\n\nBest regards,\nAhmed'},
  {lv:'B1', t:'Give an opinion', ar:'اكتب فقرة تقول رأيك: هل الشغل من البيت أحسن من المكتب؟ ادّي سببين.', min:80,
   tips:['استعمل In my opinion / I think.','ادّي سببين على الأقل بـ because.','اقفل بجملة تلخّص رأيك.'],
   model:'In my opinion, working from home is better for some jobs. First, it saves time because there is no travel. Second, people can focus better without noise. However, some people need the office to learn from others. I think two days at home and three in the office is the best mix.'},
  {lv:'B1', t:'Tell a short story', ar:'اكتب قصة قصيرة عن موقف حصل لك في السفر، 80 كلمة.', min:80,
   tips:['استعمل الماضي البسيط.','اربط بـ when, then, suddenly.','اقفل بإحساسك في الآخر.'],
   model:'Last year I travelled to another city for work. When I arrived, I found that I had the wrong hotel address. A taxi driver helped me and drove me to the right place. He did not take extra money. I felt that people are kind, even on a bad day.'}
];
function allDrafts(){ return LS.get('drafts',{}); }
function renderWrite(){
  const lv=S.level||'A1';
  const tasks=WRITE_TASKS.filter(t=>t.lv===lv);
  const list=(tasks.length?tasks:WRITE_TASKS);
  const drafts=allDrafts();
  $('#sc-write').innerHTML=`
    <h1 style="margin-top:4px">Learn to write</h1>
    <p class="small muted">مهام كتابة قصيرة بموضوع واضح ونموذج تقرا منه. اللي بتكتبه بيتحفظ على الجهاز، وتقدر ترجع له في أي وقت.</p>
    <div class="wrap" style="margin:10px 0 14px">${['A1','A2','B1'].map(c=>`<button class="btn sm ${c===lv?'primary':''}" data-wlv="${c}">${c}</button>`).join('')}</div>
    ${list.map((t,i)=>`<div class="card" style="margin-bottom:12px">
      <div class="wrap" style="justify-content:space-between"><b>${t.t}</b><span class="chip">${t.lv} · ${t.min}+ كلمة</span></div>
      <p class="small" style="margin-top:6px">${t.ar}</p>
      <ul class="small muted" style="margin:6px 18px 0;line-height:1.8">${t.tips.map(x=>`<li>${x}</li>`).join('')}</ul>
      <textarea data-write="${t.lv}-${i}" rows="5" style="width:100%;margin-top:10px;padding:12px;border-radius:12px;border:1px solid var(--line);background:var(--bg);color:var(--ink);font:inherit;text-align:left" dir="ltr" placeholder="Write here in English...">${(drafts[t.lv+'-'+i]||{}).text||''}</textarea>
      <div class="wrap" style="margin-top:8px;align-items:center">
        <button class="btn soft sm" data-wsave="${t.lv}-${i}">💾 احفظ</button>
        <button class="btn sm" data-wmodel="${t.lv}-${i}">👀 شوف نموذج</button>
        <span class="chip" id="wc-${t.lv}-${i}">0 كلمة</span>
      </div>
      <div id="wm-${t.lv}-${i}" style="margin-top:8px"></div>
    </div>`).join('')}`;
  $$('#sc-write [data-wlv]').forEach(b=>b.onclick=()=>{ S.level=b.dataset.wlv; save(); renderWrite(); });
  $$('#sc-write textarea').forEach(ta=>{
    const upd=()=>{ const el=document.getElementById('wc-'+ta.dataset.write); if(el) el.textContent=ta.value.trim().split(/\s+/).filter(Boolean).length+' كلمة'; };
    ta.addEventListener('input',upd); upd();
  });
  $$('#sc-write [data-wsave]').forEach(b=>b.onclick=()=>{
    const k=b.dataset.wsave; const ta=$('#sc-write textarea[data-write="'+k+'"]');
    const d=allDrafts(); d[k]={text:ta.value, at:Date.now()}; LS.set('drafts',d);
    toast('اتحفظ على الجهاز.');
  });
  $$('#sc-write [data-wmodel]').forEach(b=>b.onclick=()=>{
    const k=b.dataset.wmodel; const box=document.getElementById('wm-'+k);
    const t=WRITE_TASKS.find((x,i)=>x.lv+'-'+i===k)||{};
    box.innerHTML=box.innerHTML?'':`<div class="card" style="background:var(--brand-soft);border-color:transparent"><b class="small">نموذج</b><p class="en" dir="ltr" style="text-align:left;white-space:pre-wrap;margin-top:6px">${t.model||''}</p></div>`;
  });
}

/* ================= IELTS + Radio ================= */
const IELTS_PARTS=[
  {k:'Listening', ar:'نص متكلمين، أسئلة اختيار وملء فراغات. التدريب هنا: تاب الشادوينج في "اتكلم".'},
  {k:'Reading', ar:'3 نصوص وأسئلة. ابدأ بقراءة السؤال قبل النص، وحدد الكلمة المفتاحية.'},
  {k:'Writing', ar:'مهمتين: وصف رسم بياني أو رسالة (Task 1)، ومقال رأي (Task 2). التدريب هنا: Learn to write.'},
  {k:'Speaking', ar:'3 أجزاء: تعريف بنفسك، كارت موضوع دقيقتين، وأسئلة عامة. التدريب هنا: مدرّب الكلام.'}
];
const ESSAY_STEPS=['مقدمة: أعِد صياغة السؤال وقول رأيك في جملة.','فقرة 1: سبب أول + مثال.','فقرة 2: سبب تاني أو رأي مخالف + رد عليه.','خاتمة: جملة واحدة تلخّص رأيك.'];
function renderExams(){
  const tab=exams.tab;
  const body = tab==='ielts'?ieltsBody():radioBody();
  $('#sc-exams').innerHTML=`
    <h1 style="margin-top:4px">${tab==='ielts'?'IELTS':'Radio'}</h1>
    <div class="wrap" style="margin:10px 0 14px">
      <button class="btn sm ${tab==='ielts'?'primary':''}" data-ex="ielts">📝 IELTS</button>
      <button class="btn sm ${tab==='radio'?'primary':''}" data-ex="radio">📻 Radio</button>
    </div>${body}`;
  $$('#sc-exams [data-ex]').forEach(b=>b.onclick=()=>{ exams.tab=b.dataset.ex; renderExams(); });
  const fac=$('#radio-fac');
  if(fac) fac.onclick=()=>{ if(fac.querySelector('iframe')) return; fac.innerHTML=`<iframe src="https://www.youtube.com/embed/${fac.dataset.v}?autoplay=1&rel=0" title="video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture" allowfullscreen></iframe>`; };
}
const exams={tab:'ielts', i:0};
function ieltsBody(){
  return `<div class="card">
    <p class="small muted">الامتحان بيقيس أربع مهارات. مفيش هنا وعود بدرجات — دي مهام تدريب وطريقة شغل.</p>
    ${IELTS_PARTS.map(p=>`<div style="margin-top:12px"><b>${p.k}</b><p class="small muted" style="margin-top:4px">${p.ar}</p></div>`).join('')}
    <div style="margin-top:16px"><b class="small">هيكل مقال Task 2</b>
      <ol class="small" style="margin:6px 18px 0;line-height:1.9">${ESSAY_STEPS.map(s=>`<li>${s}</li>`).join('')}</ol>
    </div>
    <div class="wrap" style="margin-top:14px">
      <button class="btn soft sm" data-go="write">✍️ تدرب على الكتابة</button>
      <button class="btn soft sm" data-go="speak">🎤 تدرب على الكلام</button>
    </div>
    <p class="small muted" style="margin-top:12px">المواعيد الرسمية والرسوم ودرجات القبول بتختلف حسب البلد والجامعة — راجعها من المصدر الرسمي قبل أي حجز.</p>
  </div>`;
}
function radioBody(){
  const list=shadowList();
  const it=list[Math.min(exams.i,Math.max(list.length-1,0))];
  if(!it) return '<div class="card small muted">المكتبة بتتجهز.</div>';
  return `<div class="card">
    <p class="small muted">اسمع وانت ماشي: فيديو قصير من القناة، مرة بتركيز ومرة من غير ما تبص على الشاشة.</p>
    <div class="vfac" id="radio-fac" data-v="${it.video.id}" style="background-image:url(https://i.ytimg.com/vi/${it.video.id}/hqdefault.jpg);margin-top:10px"><div class="play"></div><div class="cap">${it.video.t} · ${it.video.len}</div></div>
    <div class="wrap" style="margin-top:10px">
      ${list.map((o,i)=>`<button class="btn sm ${i===exams.i?'primary':'soft'}" data-r="${i}">${i+1}</button>`).join('')}
    </div>
    <p class="small muted" style="margin-top:10px">طريقة الاستماع: (1) اسمع مرة كاملة. (2) اسمع تاني واكتب 3 كلمات جديدة سمعتها. (3) اسمع تالتة من غير شاشة، وقول اللي فهمته بصوتك.</p>
  </div>`;
}
document.addEventListener('click',e=>{
  const r=e.target.closest('[data-r]'); if(!r) return;
  exams.i=+r.dataset.r; renderExams();
});
