/* curriculum data: A1, A2, B1-C1 skeleton, Business, placement, pron */
const V = {
  intro:  {id:'GHBa1NYsz1w', t:'عرّف نفسك في الشغل | Introduce Yourself at Work', len:'4:50'},
  from:   {id:'qW5hGvY830s', t:'إزاي تقول إنت منين بإنجليزي: Where are you from?', len:'2:30'},
  tion:   {id:'35yEHo_05GA', t:'نطق tion: station, nation, information', len:'2:21'},
  delay:  {id:'zHBs8SLfts4', t:'قول إنك هتتأخر بأدب | Give a Delay Update', len:'2:43'},
  disagree:{id:'6Fcr_qFtNV4', t:'قول I don\'t agree بأدب | Disagree Politely in a Meeting', len:'2:48'},
  email:  {id:'ZC6RY8K71tk', t:'رد على إيميل شغل بأدب | Reply to a Work Email Politely', len:'2:54'},
  repeat: {id:'ukcMxpa4B2Q', t:'اطلب إعادة الكلام في اجتماع | Could You Repeat That?', len:'4:16'},
  speak:  {id:'gnnTWWpSIfk', t:'بطّل تقول I talk English | قول I speak English', len:'شورت'},
  catchv: {id:'ByqwkXKfIhs', t:'قول I didn\'t catch بدل I not understand', len:'شورت'},
  sorry:  {id:'WPyxc2lB1oQ', t:'Sorry for the delay ولا Thank you for your patience؟', len:'شورت'},
  meeting:{id:'xm8jE2LA4c8', t:'قول I have a meeting مش I have a meet', len:'شورت'}
};

/* ============ TRACK 1: GENERAL ENGLISH ============ */
const GENERAL = [
{
  code:'A1', name:'مبتدئ · الأساسيات', status:'ready',
  goal:'كورس كامل يخليك تعرّف نفسك، تتكلم عن يومك، تشتري وتطلب، وتفهم إنجليزي واضح لما حد يتكلم معاك على مهله.',
  weeks:'8 – 10 أسابيع', hours:'4 – 5 ساعات في الأسبوع',
  durationNote:'ده تقدير لخطة مذاكرة، مش وعد بنتيجة. عدد الوحدات 6 + امتحان، وكل وحدة فيها 5 أجزاء.',
  must:[
    'فعل الكينونة <span class="en">am / is / are</span>، والنفي والسؤال.',
    'المضارع البسيط <span class="en">present simple</span> مع <span class="en">-s</span> للـ <span class="en">he/she/it</span>.',
    '<span class="en">a / an / the</span>، الجمع، <span class="en">this / that / these / those</span>.',
    '<span class="en">have got</span> و<span class="en">can</span> و<span class="en">there is / are</span>.',
    'أدوات السؤال: <span class="en">what, where, who, when, how much, how many</span>.',
    'كلمات: نفسك، العيلة، الأرقام، الوقت، الأكل، الأماكن، المواصلات، أفعال اليوم.',
    'مواقف: تعرّف نفسك، تسأل عن السعر، تطلب توضيح، تقول إنك مش فاهم.',
    'نطق: <span class="en">/θ/ /ð/ /v/</span>، ونهايات <span class="en">-s</span>.'
  ],
  units:[
    {
      n:1, title:'التحيات و to be: عرّف نفسك',
      aim:'تعرّف نفسك في 6 جُمل من غير ورق، وتستخدم am/is/are صح.',
      grammar:[
        {r:'<span class="en">to be</span> لازم يبقى موجود: <span class="en">I am</span> / <span class="en">you are</span> / <span class="en">he is</span> / <span class="en">she is</span> / <span class="en">it is</span> / <span class="en">we are</span> / <span class="en">they are</span>.', e:'I am a teacher. She is from Egypt.'},
        {r:'الاختصار هو الطبيعي في الكلام: <span class="en">I\'m, you\'re, he\'s, she\'s, we\'re, they\'re</span>.', e:'I\'m Mohamed. They\'re my colleagues.'},
        {r:'النفي: <span class="en">not</span> بعد الفعل. السؤال: الفعل قبل الضمير.', e:'I\'m not a student. — Are you from Egypt?'},
        {r:'السن بـ <span class="en">be</span> مش <span class="en">have</span>.', e:'I\'m 25 years old. (مش I have 25 years)'}
      ],
      vocab:[['Hello / Hi','أهلاً'],['Good morning','صباح الخير'],['Nice to meet you','تشرّفت بمعرفتك'],['How are you?','إزاي حالك؟'],['I\'m fine, thanks','أنا بخير، شكراً'],['See you later','أشوفك بعدين'],['teacher / engineer / accountant','مدرّس / مهندس / محاسب'],['student','طالب']],
      phrases:['<span class="en">What\'s your name?</span> — إيه اسمك؟','<span class="en">I\'m Mohamed.</span> — أنا محمد.','<span class="en">Where are you from?</span> — إنت منين؟','<span class="en">Nice to meet you too.</span> — تشرّفت أنا كمان.'],
      listen:{video:V.intro, steps:[
        'اسمع الفيديو كامل مرة من غير ترجمة، واكتب 3 كلمات سمعتها.',
        'اسمع تاني بالترجمة الإنجليزية، وعلّم على الكلمات اللي سمعتها صح.',
        'اسمع تالت مرة من غير ترجمة، وحدد: إزاي عرّف نفسه؟ إيه أول جملة قالها؟',
        'اكتب الجُملتين اللي فهمتهم، وسيب أي كلمة ناقصة مكانها فاضي.',
        'قول الرد بصوتك إنت، مش صوت الفيديو.'
      ], focus:'في A1 مش لازم تفهم كل كلمة. المطلوب منك تمسك أول جملة وآخر جملة.'},
      shadow:{video:V.intro, steps:[
        'اختار 20–30 ثانية من أول الفيديو، واسمعها وإنت ساكت.',
        'كرّرها واقرا الترجمة بصوت عالي مع المتكلم، مش بعده.',
        'كرّرها من غير ترجمة. لو ضعت، رجّع المقطع مش الفيديو كله.',
        'سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.',
        'سجّل مرة أخيرة بعد التصحيح، وسيب المقطع وارجع له بعد يومين.'
      ]},
      task:{title:'سجّل تعريفك بنفسك في 90 ثانية', steps:[
        'اكتب 6 جُمل: اسمك، إنت منين، شغلك أو دراستك، حاجة بتحبها، حاجة بتعملها كل يوم، وحاجة عايز تتعلمها.',
        'اقرا الجُمل بصوت عالي 3 مرات، وفي كل مرة صلّح جملة.',
        'سجّل نفسك من غير ما تقرا. لو نسيت، كمّل ومتوقفش.',
        'اسمع التسجيل وعلّم على الأخطاء: to be ناقص، كلمة نطقتها غلط.'
      ], done:['90 ثانية من غير توقف طويل.','كل جملة فيها فعل.','مفيش «I have 25 years».']},
      quiz:[
        {t:'gap', q:'I ___ a teacher.', a:['am',"'m"], why:'مع I بنستخدم am.'},
        {t:'mcq', q:'اختار الصح:', opts:["She's from Egypt.",'She from Egypt.','She are from Egypt.'], a:0, why:'لازم to be، ومع she → is.'},
        {t:'mcq', q:'تسأل حد عن اسمه:', opts:["What's your name?",'What your name?','How your name?'], a:0, why:'الفعل بيجي قبل الضمير في السؤال.'},
        {t:'mcq', q:'اختار الصح:', opts:["I'm 29 years old.",'I have 29 years.','I am 29 years.'], a:0, why:'السن بـ be + years old.'},
        {t:'gap', q:'They ___ (be) my colleagues.', a:['are'], why:'they → are.'},
        {t:'mcq', q:'النفي الصح:', opts:["I'm not a student.","I not a student.","I don't a student."], a:0, why:'النفي مع be بـ not بعده.'}
      ]
    },
    {
      n:2, title:'Where are you from؟ البلد والجنسية والأرقام',
      aim:'تسأل وتجاوب عن الأصل، وتستخدم الأرقام والأسعار والوقت.',
      grammar:[
        {r:'الأصل بـ <span class="en">from</span>، والبلد اسمه زي ما هو.', e:'I\'m from Egypt. She\'s from Turkey.'},
        {r:'الجنسية شكلها بيتغير: <span class="en">Egyptian, Turkish, Italian, Saudi</span>.', e:'He\'s Italian. They\'re Egyptian.'},
        {r:'قبل الوظائف المفرد: <span class="en">a / an</span>.', e:'I\'m an accountant. She\'s a doctor.'},
        {r:'الوقت: <span class="en">o\'clock, half past, quarter to</span>.', e:'It\'s half past seven.'}
      ],
      vocab:[['Egypt / Egyptian','مصر / مصري'],['Turkey / Turkish','تركيا / تركي'],['Italy / Italian','إيطاليا / إيطالي'],['Saudi Arabia / Saudi','السعودية / سعودي'],['thirteen / thirty','13 / 30'],['half past','والنص'],['quarter to','إلا ربع'],['How much is it?','بكام؟']],
      phrases:['<span class="en">Where are you from?</span>','<span class="en">I\'m from Egypt.</span>','<span class="en">What do you do?</span> — بتشتغل إيه؟','<span class="en">How much is this?</span>'],
      listen:{video:V.from, steps:[
        'اسمع مرة من غير ترجمة. مين بيسأل ومين بيرد؟',
        'اسمع تاني بالترجمة، واكتب السؤال والرد الأساسي.',
        'اسمع تالت مرة، وركّز على نطق <span class="en">from</span> في السؤال وفي الرد.',
        'قول الرد بنفسك 3 مرات، وسجّل مرة.'
      ], focus:'<span class="en">from</span> في السؤال واضحة، وفي الرد بتتخفف.'},
      shadow:{video:V.from, steps:[
        'اسمع المقطع كامل مرة.',
        'أعد الترجمة مع المتكلم بصوت عالي.',
        'أعد من غير ترجمة، وركّز على سرعة <span class="en">I\'m from…</span>.',
        'سجّل نفسك وقارن.'
      ]},
      task:{title:'اكتب 5 أسئلة تسألها لحد جديد', steps:[
        'اكتب 5 أسئلة: الاسم، الأصل، الشغل، السن، حاجة بيحبها.',
        'اسأل بيها حد من أصحابك أو زميل، أو سجّل الأسئلة والردود بنفسك.',
        'اكتب 5 أرقام في يومك: وقت الصحيان، وقت الشغل، سعر المواصلات، رقمك، سنك.',
        'قول الأرقام بصوت عالي مرة واحدة صح.'
      ], done:['الأسئلة الخمسة كلها بصيغة سؤال صح.','5 أرقام مكتوبة بالحروف الإنجليزية.']},
      quiz:[
        {t:'gap', q:'Where ___ you from?', a:['are'], why:'you → are.'},
        {t:'gap', q:'She is ___ Turkey.', a:['from'], why:'الأصل بـ from.'},
        {t:'mcq', q:'حد من إيطاليا، جنسيته:', opts:['Italian','Italia','Italic'], a:0, why:'Italian هي الجنسية.'},
        {t:'mcq', q:'اختار الصح:', opts:["I'm an accountant.","I'm accountant.",'I have accountant.'], a:0, why:'a/an قبل الوظيفة.'},
        {t:'gap', q:'It\'s 7:30 → It\'s ___ past seven.', a:['half'], why:'half past = والنص.'},
        {t:'mcq', q:'السعر بـ:', opts:['How much','How many','How long'], a:0, why:'how much للسعر وغير المعدود.'}
      ]
    },
    {
      n:3, title:'يومك: present simple',
      aim:'تحكي عن روتينك اليومي بجُمل صح، وتستخدم كلمات التكرار.',
      grammar:[
        {r:'المضارع البسيط للروتين. الفعل زي ما هو مع <span class="en">I/you/we/they</span>، وبيزيد <span class="en">-s</span> مع <span class="en">he/she/it</span>.', e:'I work in a bank. He works in a bank.'},
        {r:'النفي والسؤال بـ <span class="en">do / does</span>، والفعل يرجع أصله.', e:'She doesn\'t work on Friday. — Do you work here?'},
        {r:'كلمات التكرار قبل الفعل وبعد <span class="en">to be</span>.', e:'I usually wake up at 7. I\'m always late.'}
      ],
      vocab:[['wake up','أصحى'],['start / finish','أبدأ / أخلص'],['have breakfast','أفطر'],['commute','أروح وأرجع'],['always / usually / sometimes / never','دايماً / عادةً / أحياناً / أبداً'],['in the morning / at night','الصبح / بالليل']],
      phrases:['<span class="en">I usually wake up at 7.</span>','<span class="en">I work from 9 to 5.</span>','<span class="en">On Fridays I don\'t work.</span>'],
      listen:{video:V.intro, steps:[
        'مفيش فيديو مخصص للوحدة دي على القناة لسه. استعمل فيديو الدرس الأول كتدريب استماع: اسمعه وإنت بتدور على كل فعل في المضارع.',
        'اسمع مرة، واكتب كل فعل سمعته (بالشكل اللي اتقال).',
        'اسمع تاني بالترجمة، وقارن.',
        'حدد الأفعال اللي جت بـ -s، وليه.'
      ], focus:'نفس الفيديو ممكن يتفرج عليه أكتر من مرة بغرض مختلف. المرة دي غرضك الأفعال.'},
      shadow:{video:V.intro, steps:['اختار 30 ثانية فيها كلام عن الشغل اليومي.','اقرا مع المتكلم بصوت عالي مرتين.','أعد من غير ترجمة، وسجّل نفسك.','قارن: هل بتزيد -s في الأفعال مع he/she؟']},
      task:{title:'اكتب يومك في 8 جُمل', steps:[
        'اكتب 8 جُمل عن يوم عادي: بتصحى إمتى، بتعمل إيه، بترجع إمتى.',
        'علّم على كل فعل لازم ياخد -s.',
        'سجّل اليوم بصوتك في دقيقة.',
        'اسمع التسجيل، ولو لقيت فعل ناقصه -s، سجّل تاني.'
      ], done:['8 جُمل، كل واحدة فيها فعل.','-s موجودة مع he/she/it.','التسجيل دقيقة على الأقل.']},
      quiz:[
        {t:'gap', q:'He ___ (work) in a bank.', a:['works'], why:'he → works.'},
        {t:'gap', q:'She ___ like coffee.', a:["doesn't",'does not'], why:'النفي مع she بـ doesn\'t.'},
        {t:'mcq', q:'اختار الصح:', opts:['Do you work here?','Does you work here?','You work here?'], a:0, why:'مع you بنستخدم do.'},
        {t:'mcq', q:'مكان usually الصح:', opts:['I usually wake up at 7.','I wake usually up at 7.','Usually I wake at 7 o\'clock.'], a:0, why:'قبل الفعل الأساسي.'},
        {t:'gap', q:'They ___ (start) at 9.', a:['start'], why:'they → الفعل أصله.'},
        {t:'mcq', q:'اختار الصح:', opts:["He doesn't work on Friday.","He doesn't works on Friday.","He not work on Friday."], a:0, why:'بعد doesn\'t الفعل أصله.'}
      ]
    },
    {
      n:4, title:'تشتري وتطلب: how much, some / any',
      aim:'تتعامل في محل أو مطعم بجُمل قصيرة مفهومة.',
      grammar:[
        {r:'<span class="en">this / that</span> للمفرد، <span class="en">these / those</span> للجمع.', e:'How much is this? How much are these?'},
        {r:'<span class="en">some</span> في الإثبات، <span class="en">any</span> في النفي والسؤال.', e:'I need some water. Do you have any tea?'},
        {r:'<span class="en">can I…?</span> للطلب المهذب.', e:'Can I have a coffee, please?'}
      ],
      vocab:[['water / tea / coffee','مياه / شاي / قهوة'],['bread / rice / chicken','عيش / رز / فراخ'],['small / medium / large','صغير / وسط / كبير'],['cash / card','كاش / كارت'],['receipt','إيصال'],['expensive / cheap','غالي / رخيص']],
      phrases:['<span class="en">Can I have a coffee, please?</span>','<span class="en">How much is it?</span>','<span class="en">Do you have any tea?</span>','<span class="en">Card, please.</span>'],
      listen:{video:V.from, steps:[
        'مفيش فيديو للوحدة دي لسه. استعمل فيديو «Where are you from» كتدريب: اسمع وإنت بتدور على أي سؤال.',
        'اسمع مرة واكتب كل سؤال سمعته.',
        'اسمع بالترجمة وقارن.',
        'اكتب 3 أسئلة من عندك بنفس الشكل.'
      ], focus:'هدف المرة دي: شكل السؤال، مش الكلمات.'},
      shadow:{video:V.from, steps:['اسمع المقطع مرة.','اقرا مع المتكلم بصوت عالي.','أعد من غير ترجمة.','سجّل وقارن.']},
      task:{title:'مثّل موقف في كافيه', steps:[
        'اكتب حوار 6 سطور: إنت والكاشير. طلب، سعر، دفع، شكر.',
        'اقرا الحوار بصوتين مختلفين (إنت الاتنين).',
        'سجّله، واسمع، وصلّح أي جملة مش طبيعية.',
        'لو عندك فرصة حقيقية، استعمل جملتين منهم فعلاً.'
      ], done:['الحوار 6 سطور على الأقل.','فيه طلب بـ Can I… و سؤال بـ How much.','التسجيل موجود.']},
      quiz:[
        {t:'gap', q:'Can I ___ a coffee, please?', a:['have'], why:'Can I have… هي الصيغة الثابتة للطلب.'},
        {t:'mcq', q:'اختار الصح:', opts:['How much is this?','How many is this?','How much this?'], a:0, why:'السعر بـ how much + is.'},
        {t:'mcq', q:'في النفي بنستخدم:', opts:['any','some','a'], a:0, why:'any في النفي والسؤال.'},
        {t:'gap', q:'I need ___ water. (إثبات)', a:['some'], why:'some في الإثبات.'},
        {t:'mcq', q:'اختار الصح:', opts:['How much are these?','How much is these?','How many are this?'], a:0, why:'these جمع → are.'},
        {t:'mcq', q:'تطلب الحساب:', opts:['Could I have the bill, please?','Give me money.','I want pay.'], a:0, why:'الصيغة المهذبة بـ Could I have.'}
      ]
    },
    {
      n:5, title:'أخطاء سريعة + اطلب توضيح',
      aim:'تصلّح جُمل بتتقال غلط كتير، وتعرف تطلب من حد يعيد كلامه.',
      grammar:[
        {r:'<span class="en">speak</span> مع اللغة، <span class="en">talk</span> مع الشخص.', e:'I speak English. I talk to my manager.'},
        {r:'<span class="en">I don\'t understand</span> / <span class="en">I didn\'t catch that</span> بدل «I not understand».', e:'Sorry, I didn\'t catch that.'},
        {r:'الطلب المهذب: <span class="en">Can you… please?</span>', e:'Can you say that again, please?'}
      ],
      vocab:[['understand','أفهم'],['catch','أمسك/أسمع'],['again','تاني'],['slowly','ببطء'],['spell','يتهجّى'],['Sorry?','نعم؟ (لما متسمعش)']],
      phrases:['<span class="en">Sorry, I didn\'t catch that.</span>','<span class="en">Can you say that again, please?</span>','<span class="en">Can you speak more slowly, please?</span>','<span class="en">How do you spell that?</span>'],
      listen:{video:V.catchv, steps:[
        'اتفرج على الشورت الأول، وبعده فيديو الشغل.',
        'اكتب الجملة الغلط والجملة الصح من كل فيديو.',
        'اسمع فيديو الشغل بالترجمة، وعلّم على كل جملة فيها طلب.',
        'قول الجُمل الصح بصوت عالي 3 مرات.'
      ], focus:'الشورتس قصيرة، فاستغلها في التكرار مش في الفهم.'},
      shadow:{video:V.speak, steps:['اسمع الشورت مرتين.','كرر الجملة الصح ورا بعضها 5 مرات.','سجّل نفسك، وقارن مع الفيديو.']},
      task:{title:'5 مواقف، 5 جُمل', steps:[
        'اكتب 5 مواقف قصيرة: حد بيسألك سؤال بسرعة، رقم تليفون، عنوان، اسم غريب، تعليمات.',
        'اكتب ردك المناسب لكل موقف بجملة واحدة.',
        'سجّل الردود الخمسة بصوتك.',
        'اسمع، وصلّح أي جملة فيها ترجمة حرفية من العربي.'
      ], done:['5 ردود مختلفة مش نفس الجملة.','مفيش «I not understand».','التسجيل موجود.']},
      quiz:[
        {t:'mcq', q:'اختار الصح:', opts:['I speak English.','I talk English.','I English speak.'], a:0, why:'speak + اللغة.'},
        {t:'mcq', q:'مسِمعتش، تقول:', opts:["Sorry, I didn't catch that.",'I not understand.','No understand.'], a:0, why:'didn\'t catch = مسِمعتش.'},
        {t:'mcq', q:'تطلب من حد يتكلم أبطأ:', opts:['Can you speak more slowly, please?','Speak slow.','You slow.'], a:0, why:'الطلب المهذب بـ Can you… please.'},
        {t:'gap', q:'How do you ___ your name? (تهجّي)', a:['spell'], why:'spell = يتهجّى.'},
        {t:'mcq', q:'اختار الصح:', opts:['I talk to my manager every day.','I talk my manager every day.','I speak to my manager English.'], a:0, why:'talk to + شخص.'},
        {t:'mcq', q:'معنى «Sorry?» في مكالمة:', opts:['ممكن تعيد؟','آسف على الغلط','معلش على الإزعاج'], a:0, why:'Sorry? بنبرة سؤال = أعيد لو سمحت.'}
      ]
    },
    {
      n:6, title:'مراجعة الكورس + مشروع التسجيل',
      aim:'تجمع كل حاجة في تسجيل واحد، وتشوف بنفسك إيه اللي اتثبت وإيه اللي لسه ضعيف.',
      grammar:[
        {r:'مراجعة: to be، present simple، a/an، some/any، الأسئلة.', e:'He works in a bank. Do you have any water?'}
      ],
      vocab:[['مراجعة كل كلمات الوحدات الخمس','اقرا الجداول بصوت عالي']],
      phrases:['<span class="en">Let me introduce myself.</span>','<span class="en">I work as a…</span>','<span class="en">In my free time, I…</span>'],
      listen:{video:V.intro, steps:[
        'اسمع فيديو الدرس الأول كامل من غير ترجمة. لو فهمت 70٪، ده مؤشر كويس.',
        'اسمع بالترجمة، وعلّم على كل كلمة ما كنتش عارفها.',
        'اكتب اللي فهمته في 5 جُمل من عندك.'
      ], focus:'المراجعة بالاستماع بتقيس الفهم، مش الحفظ.'},
      shadow:{video:V.intro, steps:['اختار دقيقة كاملة.','شادو مرة بالترجمة ومرة من غيرها.','سجّل نفسك في الآخر.']},
      task:{title:'مشروع الكورس: تسجيل دقيقتين', steps:[
        'سجّل دقيقتين: تعريف بنفسك + يومك + موقف شراء قصير.',
        'اسمع التسجيل، واكتب 3 حاجات عملتها صح و3 محتاجة تحسين.',
        'سجّل نسخة تانية، واحفظها. دي نسختك المرجعية قبل ما تبدأ A2.'
      ], done:['دقيقتين متواصلة.','5 جُمل على الأقل present simple.','مفيش أخطاء الوحدات الخمسة الشهيرة.']},
      quiz:[
        {t:'gap', q:'He ___ (go) to work by bus.', a:['goes'], why:'he → goes.'},
        {t:'mcq', q:'اختار الصح:', opts:['Are you from Egypt?','You are from Egypt?','Do you from Egypt?'], a:0, why:'السؤال بـ be: الفعل قبل الضمير.'},
        {t:'gap', q:'There ___ two banks in my street.', a:['are'], why:'جمع → are.'},
        {t:'mcq', q:'اختار أداة التعريف: ___ apple', opts:['an','a','the'], a:0, why:'قبل صوت متحرك an.'},
        {t:'mcq', q:'فين المفتاح؟ It\'s ___ the table.', opts:['on','in','at'], a:0, why:'فوق السطح on.'},
        {t:'mcq', q:'اختار الصح:', opts:['She can swim.','She can swims.','She cans swim.'], a:0, why:'بعد can الفعل أصله.'}
      ]
    }
  ],
  exam:{
    title:'امتحان آخر الكورس · A1',
    intro:'15 سؤال بيغطوا الوحدات الستة. مش محتاج تحفظ، محتاج تستخدم. النجاح من 12.',
    items:[
      {t:'gap', q:'My brother ___ (be) a doctor.', a:['is'], why:'brother = he → is.'},
      {t:'gap', q:'They ___ (be) from Egypt.', a:['are'], why:'they → are.'},
      {t:'gap', q:'She ___ (work) in a hospital.', a:['works'], why:'she → works.'},
      {t:'gap', q:'I ___ (not / like) coffee.', a:["don't like",'do not like'], why:'النفي مع I بـ don\'t + الفعل.'},
      {t:'mcq', q:'اختار الصح:', opts:['Where does she live?','Where she lives?','Where does she lives?'], a:0, why:'does + الفعل أصله.'},
      {t:'mcq', q:'___ there a pharmacy near here?', opts:['Is','Are','Do'], a:0, why:'مفرد → is.'},
      {t:'mcq', q:'اختار الصح:', opts:["She's an engineer.",'She an engineer.','She are engineer.'], a:0, why:'to be + a/an.'},
      {t:'gap', q:'I usually ___ (wake) up at 7.', a:['wake'], why:'مع I الفعل أصله.'},
      {t:'mcq', q:'الساعة 7:45:', opts:['quarter to eight','quarter past seven','half to eight'], a:0, why:'quarter to = إلا ربع.'},
      {t:'mcq', q:'إزاي تطلب من حد يعيد الكلام؟', opts:['Can you say that again, please?','Say again.','You repeat.'], a:0, why:'الطلب المهذب.'},
      {t:'mcq', q:'اختار الصح:', opts:['I speak English.','I talk English.','I speak English language good.'], a:0, why:'speak + اللغة.'},
      {t:'gap', q:'Do you have ___ tea? (سؤال)', a:['any'], why:'any في السؤال.'},
      {t:'gap', q:'It\'s 10:15 → It\'s quarter ___ ten.', a:['past'], why:'quarter past = وربع.'},
      {t:'mcq', q:'اختار الصح:', opts:['I have got a car.','I have got a cars.','I has got a car.'], a:0, why:'have got مع I.'},
      {t:'mcq', q:'اختار الصح:', opts:['What\'s your job?','What your job?','How is your job name?'], a:0, why:'السؤال بفعل.'}
    ],
    pass:'12 من 15'
  },
  ready:[
    'أقدر أعرف بنفسي في 6 جُمل من غير ورق.',
    'أستخدم am / is / are صح من غير تفكير.',
    'بفتكر -s مع he / she / it.',
    'أقدر أشتري وأطلب وأسأل عن السعر.',
    'أقدر أطلب إعادة الكلام وأقول إني مش فاهم.',
    'بفهم فيديو A1 لما أشغله مرتين بالترجمة.',
    'سجلت مشروع الكورس وسمعته.',
    'جبت 12/15 في امتحان الكورس.'
  ]
},
{
  code:'A2', name:'أساسي · تتعامل وتتكلم', status:'ready',
  goal:'كورس كامل يخليك تحكي حاجة حصلت، تخطط لحاجة جاية، تطلب بلطف، وتعترض من غير ما تزعل حد — في الشغل وفي الحياة.',
  weeks:'10 – 14 أسبوع', hours:'4 – 6 ساعات في الأسبوع',
  durationNote:'6 وحدات + امتحان. المدة تقدير لخطة مذاكرة، واللي بيحدد سرعتك عدد التاسكات اللي بتعملها مش عدد الدروس اللي بتقراها.',
  must:[
    'الماضي البسيط <span class="en">past simple</span>: منتظم بـ <span class="en">-ed</span> وغير منتظم بتحفظه.',
    'المضارع التام <span class="en">present perfect</span> مع <span class="en">for / since / just / already / yet</span>.',
    'المستقبل: <span class="en">will</span> للقرار، و<span class="en">going to</span> للخطة.',
    '<span class="en">should / must / have to / could / might</span>.',
    'المقارنة والتفضيل، والشرط الأول، و<span class="en">some / any / much / many</span>.',
    'روابط الكلام: <span class="en">because, so, but, although, however</span>.',
    'مواقف شغل: طلب توضيح، اعتذار عن تأخير، اختلاف رأي، إيميل قصير.',
    'نطق: <span class="en">-tion</span> و<span class="en">-ed</span>، وإيقاع الجُمل الطويلة.'
  ],
  units:[
    {
      n:1, title:'في الاجتماع: اطلب إعادة الكلام',
      aim:'متسكتش لما متسمعش. تسأل بأدب وتتأكد من المعنى قبل ما تتنفذ غلط.',
      grammar:[
        {r:'الطلب المهذب: <span class="en">Could you…?</span> أهدى من <span class="en">Can you…?</span>', e:'Could you say that again, please?'},
        {r:'<span class="en">repeat</span> بتاخد الشيء مش الشخص.', e:'Could you repeat that? (مش repeat me)'},
        {r:'للتأكد من المعنى: <span class="en">Just to make sure I understand…</span>', e:'Just to make sure I understand, you mean Thursday?'}
      ],
      vocab:[['meeting / call','اجتماع / مكالمة'],['agenda','جدول الأعمال'],['deadline','آخر ميعاد'],['to be honest','بصراحة'],['I didn\'t catch that','مسِمعتش'],['spell','يتهجّى']],
      phrases:['<span class="en">Sorry, could you say that again?</span>','<span class="en">Could you speak a little more slowly?</span>','<span class="en">Just to make sure I understand: you mean…?</span>','<span class="en">Could you spell that for me?</span>','<span class="en">Sorry, I didn\'t catch the last part.</span>'],
      listen:{video:V.repeat, steps:[
        'اسمع الفيديو كامل من غير ترجمة، واكتب في سطر: إيه موضوع المكالمة؟',
        'اسمع تاني وعلّم على كل جملة طلب فيها حد يعيد الكلام أو يتأكد من حاجة.',
        'اسمع بالترجمة وقارن: الجُمل اللي علّمت عليها كانت فعلاً طلبات؟',
        'خد 3 جُمل واكتبهم بالظبط زي ما اتقالوا (إملاء).',
        'اسمع آخر مرة وإنت بتبص على اللي كتبته، وصلّح بلون تاني.'
      ], focus:'الإملاء أصدق مقياس لاستماعك.'},
      shadow:{video:V.repeat, steps:[
        'اختار 30 ثانية فيها جملة طويلة.',
        'اسمعها 3 مرات وإنت ساكت، وحدد فين المتكلم بياخد نفس.',
        'اقرا معاه بالترجمة من غير ما توقف الفيديو.',
        'أعد من غير ترجمة، وسجّل نفسك.',
        'قارن: الفرق الغالب هيبقى في السرعة مش في الكلمات.'
      ]},
      task:{title:'اجتماع وهمي في 4 جُمل', steps:[
        'اكتب 4 جُمل: طلب إعادة، طلب توضيح، تأكيد فهمك، طلب تهجّي اسم.',
        'سجّلهم بصوتك كأنك في اجتماع حقيقي.',
        'اسمع، وصلّح أي جملة فيها ترجمة حرفية.'
      ], done:['4 جُمل مختلفة مش مكررة.','استعملت Could you… please مرة على الأقل.','مفيش repeat me.']},
      quiz:[
        {t:'mcq', q:'مديرك قال رقم بسرعة:', opts:['Could you say that again, please?','Repeat!','I not hear you.'], a:0, why:'الطلب المهذب.'},
        {t:'mcq', q:'اختار الصح:', opts:['Could you repeat that?','Could you repeat me?','Could you repeat to me that?'], a:0, why:'repeat بتاخد الشيء.'},
        {t:'gap', q:'Just to make sure I ___ (understand), you mean Thursday?', a:['understand'], why:'بعد to make sure بنستخدم المضارع.'},
        {t:'mcq', q:'عايز تعرف إزاي يتكتب اسم:', opts:['Could you spell that for me?','How write that?','Say the letters.'], a:0, why:'spell = يتهجّى.'},
        {t:'mcq', q:'أهدى طلب:', opts:['Could you speak a little more slowly?','Speak slowly.','You are too fast.'], a:0, why:'a little بتخفف الطلب.'}
      ]
    },
    {
      n:2, title:'التأخير والاعتذار',
      aim:'تقول إنك هتتأخر في رسالة قصيرة توفر عليك مشكلة أكبر.',
      grammar:[
        {r:'<span class="en">by</span> + الوقت = قبل أو عند، و<span class="en">in</span> + مدة = بعد كام من دلوقتي.', e:'I\'ll be there by 10:15. I\'ll be there in 10 minutes.'},
        {r:'<span class="en">sorry for</span> + اسم، مش صفة.', e:'Sorry for the delay. (مش sorry for late)'},
        {r:'<span class="en">I\'m running 15 minutes behind</span> = متأخر عن الجدول.', e:'I\'m running about 15 minutes behind.'}
      ],
      vocab:[['delay','تأخير'],['on my way','في الطريق'],['traffic','مرور'],['apologise','يعتذر'],['reschedule','يعيد الجدولة'],['keep you posted','أبلغك أول بأول']],
      phrases:['<span class="en">Sorry for the delay — the metro is stuck.</span>','<span class="en">I\'ll be there by 10:15.</span>','<span class="en">Should I start without you, or wait?</span>','<span class="en">Can we move it to 11 instead?</span>'],
      listen:{video:V.delay, steps:[
        'اسمع مرة، واكتب: كام دقيقة التأخير؟ وإيه السبب؟',
        'اسمع تاني بالترجمة، وقارن.',
        'حدد الجملة اللي اقترح فيها حل.',
        'اكتب رسالة تأخير من عندك في 3 سطور.'
      ], focus:'كل رسالة تأخير كويسة فيها حل، مش اعتذار وبس.'},
      shadow:{video:V.delay, steps:['اختار المقطع اللي فيها الاعتذار.','اقرا معاه بالترجمة مرتين.','أعد من غير ترجمة.','سجّل رسالتك أنت بنفس الإيقاع.']},
      task:{title:'رسالة تأخير حقيقية', steps:[
        'اكتب رسالة 3 سطور: اعتذار، سبب، وقت جديد، سؤال.',
        'اقراها بصوت عالي، وشوف لو فيها كلمة زيادة تشيلها.',
        'احفظها في المسودات، وجاهزة للاستخدام في أول موقف حقيقي.'
      ], done:['فيها by + وقت.','فيها سؤال في الآخر.','مفيش sorry for late.']},
      quiz:[
        {t:'mcq', q:'أدق طريقة تقول «هوصل 10:15»:', opts:["I'll be there by 10:15.",'I will there 10:15.','I am arrive at 10:15.'], a:0, why:'will be there by + الوقت.'},
        {t:'gap', q:'Sorry ___ the delay.', a:['for'], why:'sorry for + اسم.'},
        {t:'mcq', q:'«I\'m running 15 minutes behind» معناها:', opts:['متأخر 15 دقيقة','هوصل بعد 15 دقيقة بالظبط','مستعجل'], a:0, why:'running behind = متأخر.'},
        {t:'mcq', q:'اختار الصح:', opts:['Sorry for the delay.','Sorry for late.','Sorry of delay.'], a:0, why:'for + اسم.'},
        {t:'mcq', q:'عايز تأجّل الاجتماع:', opts:['Can we move it to 11 instead?','Move meeting 11.','I want later.'], a:0, why:'move it to + الوقت.'}
      ]
    },
    {
      n:3, title:'الاختلاف بأدب',
      aim:'تقول رأيك المخالف وتفضل زميل محترم.',
      grammar:[
        {r:'<span class="en">agree</span> فعل مش صفة.', e:'I agree with you. (مش I am agree)'},
        {r:'كلمات التخفيف: <span class="en">but, however, I\'m not sure, my concern is</span>.', e:'That\'s a fair point. However, we should check the cost.'},
        {r:'الاختلاف بيسيب باب: <span class="en">Shall we take it offline?</span>', e:'Shall we take it offline and come back with numbers?'}
      ],
      vocab:[['point','نقطة/رأي'],['concern','قلق/اعتراض'],['option','خيار'],['timeline','الجدول الزمني'],['budget','ميزانية'],['fair','منصف']],
      phrases:['<span class="en">I see your point, but I\'m not sure that\'s the best option.</span>','<span class="en">That\'s a fair point. However…</span>','<span class="en">I understand where you\'re coming from — my concern is the timeline.</span>','<span class="en">Shall we take it offline?</span>'],
      listen:{video:V.disagree, steps:[
        'اسمع مرة، واكتب: مين اختلف مع مين وليه؟',
        'اسمع تاني وعدّ كل كلمة تخفيف سمعتها.',
        'اسمع بالترجمة وقارن عدّك.',
        'خد جملة واحدة وابني عليها جملة مخالفة من عندك.'
      ], focus:'الاختلاف من غير تخفيف بيبقى هجوم، حتى لو الكلام صح.'},
      shadow:{video:V.disagree, steps:['اختار جملة الاختلاف.','اقرا معاها 3 مرات.','أعد من غير ترجمة، وركّز على النبرة الهادية.','سجّل جملة مخالفة من عندك بنفس النبرة.']},
      task:{title:'موقف اختلاف مسجّل', steps:[
        'اكتب 4 جُمل: اتفاق جزئي، اختلاف، سبب، اقتراح.',
        'سجّلهم كأنك في اجتماع.',
        'اسمع التسجيل، ولو حسيت إن النبرة عالية أوي، سجّل تاني أهدى.'
      ], done:['4 جُمل واضحة.','فيهم however أو my concern is.','مفيش «you are wrong».']},
      quiz:[
        {t:'mcq', q:'اختار الصح:', opts:['I agree with you.','I am agree with you.','I agree you.'], a:0, why:'agree فعل + with.'},
        {t:'gap', q:'I see your ___, but I\'m not sure.', a:['point'], why:'I see your point تعبير ثابت.'},
        {t:'mcq', q:'أهدأ جملة في اجتماع:', opts:["That's a fair point. However, we should check the cost.",'No, you are wrong.','This is a bad idea.'], a:0, why:'اتفاق جزئي + however.'},
        {t:'mcq', q:'تقترح تكمّلوا بعد الاجتماع:', opts:['Shall we take it offline?','Stop talking.','Finish now.'], a:0, why:'take it offline = برة الاجتماع.'},
        {t:'mcq', q:'«my concern is…» معناها:', opts:['اللي قلقان منه هو…','أنا مش فاهم','أنا موافق'], a:0, why:'concern = نقطة القلق.'}
      ]
    },
    {
      n:4, title:'إيميل الشغل',
      aim:'تكتب رد 5 سطور فيه تأكيد وطلب وميعاد وإغلاق مهني.',
      grammar:[
        {r:'<span class="en">for + verb-ing</span> بعد الشكر.', e:'Thanks for sending this over.'},
        {r:'<span class="en">by</span> + الوقت للميعاد النهائي.', e:'I\'ll get back to you by Thursday.'},
        {r:'الوعد الضعيف مش محبوب في الشغل: <span class="en">I\'ll try to…</span> أضعف من <span class="en">I\'ll…</span>', e:'I\'ll send it today.'}
      ],
      vocab:[['attachment','مرفق'],['follow up','متابعة'],['get back to you','أرد عليك'],['apologies for the late reply','معلش على التأخير في الرد'],['Best regards','مع أطيب التحيات'],['confirm','يأكد']],
      phrases:['<span class="en">Thanks for sending this over.</span>','<span class="en">I\'ll review the file today and send my comments by tomorrow morning.</span>','<span class="en">Just one question: should I share it with the client now?</span>','<span class="en">Let me know if that works for you.</span>'],
      listen:{video:V.email, steps:[
        'اسمع مرة، واكتب: إيه المطلوب في الإيميل؟',
        'اسمع تاني وعلّم على كل جملة مهذبة.',
        'اسمع بالترجمة، وقارن.',
        'اكتب رد 5 سطور على نفس الموقف.'
      ], focus:'الرد القصير الواضح أحسن من الطويل المبهم.'},
      shadow:{video:V.email, steps:['اختار 30 ثانية من نص الإيميل.','اقرا معاه مرتين.','أعد من غير ترجمة، وسجّل ردك أنت بنفس النبرة.']},
      task:{title:'اكتب إيميل شغل كامل', steps:[
        'اكتب إيميل 5 أسطر لزميل: تأكيد استلام، سؤال واحد، ميعاد رد، إغلاق.',
        'اقرا الإيميل بصوت عالي، وشيل أي كلمة مش محتاجة.',
        'قارن نسختك بالجُمل الجاهزة فوق، وخد اللي أحسن.'
      ], done:['5 أسطر أو أقل.','فيه سؤال واحد واضح.','فيه ميعاد بـ by.','الإغلاق Best regards.']},
      quiz:[
        {t:'mcq', q:'إغلاق مناسب لإيميل شغل:', opts:['Best regards,','Bye bye,','See you bro,'], a:0, why:'Best regards مهني ومحايد.'},
        {t:'gap', q:'I\'ll get back to you ___ Thursday.', a:['by'], why:'by + الوقت النهائي.'},
        {t:'mcq', q:'اختار الصح:', opts:['Thanks for sending this over.','Thanks for send this over.','Thanks to send this.'], a:0, why:'for + verb-ing.'},
        {t:'mcq', q:'أدق وعد:', opts:["I'll send it by 5 pm today.",'I will try to send it maybe.','I send it soon.'], a:0, why:'ميعاد محدد أفضل من وعد غامض.'},
        {t:'mcq', q:'معلش على التأخير في الرد:', opts:['Apologies for the late reply.','Sorry for late answer.','Sorry I am late reply.'], a:0, why:'صيغة ثابتة مهنية.'}
      ]
    },
    {
      n:5, title:'النطق: tion ونهايات -ed',
      aim:'تنطق كلمات الشغل بوضوح، وتعرف إمتى تنطق -ed تاء أو دال أو إد.',
      grammar:[
        {r:'<span class="en">-tion</span> بتتنطق <span class="en">/ʃən/</span> دايماً، والنبرة قبلها بمقطع.', e:'information → inforMAtion'},
        {r:'<span class="en">-ed</span>: بعد <span class="en">t/d</span> بتتنطق <span class="en">/ɪd/</span>، وبعد الأصوات الخفيفة <span class="en">/t/</span>، وغيرها <span class="en">/d/</span>.', e:'wanted /ɪd/ — worked /t/ — played /d/'}
      ],
      vocab:[['station / nation / information','محطة / أمة / معلومة'],['presentation / solution','عرض / حل'],['wanted / worked / played','أراد / اشتغل / لعب']],
      phrases:['<span class="en">Let me share the information.</span>','<span class="en">We worked on a solution.</span>','<span class="en">I wanted to ask a question.</span>'],
      listen:{video:V.tion, steps:[
        'اسمع مرة، واكتب كل كلمة فيها tion.',
        'اسمع تاني وحدد فين النبرة في كل كلمة.',
        'اسمع بالترجمة، وقارن.',
        'قول الكلمات الستة بصوت عالي مرة واحدة.'
      ], focus:'لو النبرة غلط، الكلمة بتفهمش حتى لو الحروف صح.'},
      shadow:{video:V.tion, steps:['اختار 20 ثانية.','اقرا معاه مرتين.','أعد من غير ترجمة.','سجّل الكلمات الستة.']},
      task:{title:'تسجيل نطق 10 كلمات', steps:[
        'اكتب 10 كلمات من شغلك فيها tion أو -ed.',
        'سجّل نفسك بتقولهم، وبعدين قولهم في جملة.',
        'اسمع، ولو النبرة غلط، أعد.'
      ], done:['10 كلمات.','كل كلمة في جملة.','النبرة قبل tion صح.']},
      quiz:[
        {t:'mcq', q:'نطق -tion:', opts:['/ʃən/ زي «شن»','/tiɒn/','/tɪn/'], a:0, why:'-tion دايماً /ʃən/.'},
        {t:'mcq', q:'النبرة في information:', opts:['inforMAtion','INformation','informaTION'], a:0, why:'قبل tion بمقطع.'},
        {t:'mcq', q:'نهاية -ed في wanted:', opts:['/ɪd/','/t/','/d/'], a:0, why:'بعد t بنطق /ɪd/.'},
        {t:'mcq', q:'نهاية -ed في worked:', opts:['/t/','/d/','/ɪd/'], a:0, why:'بعد صوت خفيف → /t/.'},
        {t:'mcq', q:'نهاية -ed في played:', opts:['/d/','/t/','/ɪd/'], a:0, why:'بعد صوت مجهور → /d/.'}
      ]
    },
    {
      n:6, title:'احكي حدوتة: الماضي والمضارع التام',
      aim:'تحكي حاجة حصلت بترتيب، وتقول النتيجة اللي لسه موجودة دلوقتي.',
      grammar:[
        {r:'الماضي البسيط للأحداث المكتملة، وترتيبه بالكلمات: <span class="en">first, then, after that, finally</span>.', e:'I arrived at 9, then I called the client.'},
        {r:'المضارع التام للنتيجة اللي لسه موجودة، أو الخبرة.', e:'I\'ve worked here for two years. I\'ve never been to London.'},
        {r:'<span class="en">for</span> + مدة، و<span class="en">since</span> + نقطة بداية.', e:'for two years / since 2020'},
        {r:'<span class="en">since/for</span> بتيجي مع المضارع التام، مش مع المضارع البسيط.', e:'I\'ve worked here since 2020. (مش I work here since)'}
      ],
      vocab:[['first / then / after that / finally','أول / بعدين / بعد كده / أخيراً'],['while','في الوقت اللي'],['experience','خبرة'],['so far','لحد دلوقتي'],['already / yet','بالفعل / لسه']],
      phrases:['<span class="en">Last week I had a problem with a client.</span>','<span class="en">I\'ve worked on this project since March.</span>','<span class="en">I\'ve just sent the file.</span>','<span class="en">I haven\'t finished it yet.</span>'],
      listen:{video:null, steps:[
        'مفيش فيديو مخصص للوحدة دي لسه. استعمل فيديو «الاختلاف بأدب»: اسمع وإنت بتدور على كل فعل في الماضي.',
        'اسمع مرة، واكتب 3 أفعال ماضي سمعتها.',
        'اسمع بالترجمة، وقارن.',
        'احكِ نفس الموقف بكلماتك في 4 جُمل.'
      ], focus:'الغرض من الاستماع هنا الأفعال، مش الفهم الكامل.'},
      shadow:{video:V.disagree, steps:['اختار 30 ثانية.','اقرا معاه مرتين.','أعد من غير ترجمة.','سجّل حدوتتك أنت في 4 جُمل.']},
      task:{title:'حدوتة أسبوعك', steps:[
        'اكتب 6 جُمل: 4 ماضي بسيط بترتيب الأحداث، وجملتين present perfect عن نتيجة لسه موجودة.',
        'سجّلهم في دقيقة ونص.',
        'اسمع، وعلّم على كل فعل غلط، وسجّل تاني.'
      ], done:['4 أفعال ماضي بترتيب.','جملتين present perfect.','استعملت for أو since مرة صح.']},
      quiz:[
        {t:'gap', q:'They ___ (arrive) two hours ago.', a:['arrived'], why:'ago → past simple.'},
        {t:'gap', q:'She ___ (live) here since 2020.', a:['has lived',"'s lived"], why:'since → present perfect.'},
        {t:'mcq', q:'اختار الصح:', opts:["I've never been to London.",'I never been to London.','I never was in London.'], a:0, why:'have + been.'},
        {t:'mcq', q:'اختار الصح:', opts:["I've worked here for two years.",'I am working here since two years.','I work here since two years.'], a:0, why:'for + مدة مع present perfect.'},
        {t:'mcq', q:'اختار الصح:', opts:["He didn't go to the meeting.","He didn't went to the meeting.",'He not went to the meeting.'], a:0, why:'بعد didn\'t الفعل أصله.'},
        {t:'gap', q:'I\'ve ___ sent the file. (بالفعل)', a:['just'], why:'just بين have والفعل.'}
      ]
    }
  ],
  exam:{
    title:'امتحان آخر الكورس · A2',
    intro:'15 سؤال على الوحدات الستة. النجاح من 12.',
    items:[
      {t:'mcq', q:'اختار الصح:', opts:['Could you repeat that?','Could you repeat me?','Could you repeat to me?'], a:0, why:'repeat + الشيء.'},
      {t:'mcq', q:'اختار الصح:', opts:['Sorry for the delay.','Sorry for late.','Sorry to delay.'], a:0, why:'for + اسم.'},
      {t:'gap', q:'I\'ll be there ___ 10:15. (قبل أو عند)', a:['by'], why:'by + الوقت.'},
      {t:'mcq', q:'اختار الصح:', opts:['I agree with you.','I am agree with you.','I agree you.'], a:0, why:'agree فعل.'},
      {t:'mcq', q:'أدق وعد في إيميل:', opts:["I'll send it by 5 pm today.",'I will try maybe.','I send soon.'], a:0, why:'ميعاد محدد.'},
      {t:'gap', q:'He ___ (work) here since 2019.', a:['has worked',"'s worked"], why:'since → present perfect.'},
      {t:'gap', q:'We ___ (see) that film last night.', a:['saw'], why:'last night → past simple.'},
      {t:'mcq', q:'اختار الصح:', opts:["I've just finished it.","I just finished already.",'I have just finish it.'], a:0, why:'just + p.p.'},
      {t:'mcq', q:'اختار الصح:', opts:['You should see a doctor.','You should to see a doctor.','You should seeing a doctor.'], a:0, why:'بعد should الفعل أصله.'},
      {t:'mcq', q:'النبرة في presentation:', opts:['prezenTAtion','PREsentation','presentaTION'], a:0, why:'النبرة قبل tion.'},
      {t:'mcq', q:'نهاية -ed في needed:', opts:['/ɪd/','/t/','/d/'], a:0, why:'بعد d → /ɪd/.'},
      {t:'gap', q:'If it ___ (rain), we\'ll stay home.', a:['rains'], why:'الشرط الأول.'},
      {t:'mcq', q:'اختار الصح:', opts:['I have a meeting at 10.','I have a meet at 10.','I have meeting at 10.'], a:0, why:'الاسم meeting.'},
      {t:'mcq', q:'اختار الصح:', opts:['This report is better than the last one.','This report is more better.','This report is gooder.'], a:0, why:'better هي المقارنة.'},
      {t:'mcq', q:'اختار الصح:', opts:['I have some information for you.','I have some informations for you.','I have a informations.'], a:0, why:'information غير معدودة.'}
    ],
    pass:'12 من 15'
  },
  ready:[
    'أحكي حاجة حصلت في 6 جُمل ماضي من غير تلخبط.',
    'بستخدم present perfect مع since/for صح.',
    'أطلب إعادة الكلام وأتأكد من المعنى في اجتماع.',
    'أكتب إيميل شغل 5 أسطر فيه طلب وميعاد.',
    'أختلف في الرأي من غير ما أزعل حد.',
    'بنطق tion و-ed صح.',
    'جبت 12/15 في امتحان الكورس.',
    'خلّصت تاسكات الوحدات الستة وسمعت تسجيلاتي.'
  ]
},
{
  code:'B1', name:'متوسط · تتصرف في الحياة', status:'pending',
  goal:'تتكلم بطلاقة معقولة في موضوعات مألوفة، وتفهم نص طويل، وتعبّر عن رأيك بسبب.',
  weeks:'لسه بيتحدد', hours:'لسه بيتحدد',
  durationNote:'الكورس ده لسه بيتجهز. الهيكل تحت هو الوحدات المخططة، ومفيش محتوى محشو مكانه.',
  must:['أزمنة أكتر: past perfect، used to، المستقبل المستمر.','الشرط الثاني والثالث، والـ passive.','الـ relative clauses والـ reported speech.','مواضيع: شغل، سفر، صحة، تعليم، بيئة.'],
  units:[
    {n:1, title:'الشغل والمقابلات', pending:true},
    {n:2, title:'السفر والمشاكل', pending:true},
    {n:3, title:'الصحة ونمط الحياة', pending:true},
    {n:4, title:'الرأي والحجة', pending:true},
    {n:5, title:'القراءة الطويلة والكتابة', pending:true},
    {n:6, title:'مراجعة وامتحان', pending:true}
  ],
  exam:{title:'امتحان آخر الكورس · B1', pending:true}
},
{
  code:'B2', name:'متقدم · تشتغل بالإنجليزي', status:'pending',
  goal:'تشتغل وتدرس بالإنجليزي: تفهم نص معقد، وتكتب منظم، وتتناقش بثقة.',
  weeks:'لسه بيتحدد', hours:'لسه بيتحدد',
  durationNote:'لسه بيتجهز. الهيكل تحت هو الوحدات المخططة.',
  must:['الـ conditionals كلها، والـ modals للاحتمال.','الـ linking words المتقدمة والـ cohesion.','كتابة: تقرير، مراجعة، إيميل رسمي.','استماع لمتحدثين بسرعة طبيعية وأكسانت مختلفة.'],
  units:[
    {n:1, title:'العروض والاجتماعات', pending:true},
    {n:2, title:'التفاوض والإقناع', pending:true},
    {n:3, title:'الكتابة المهنية', pending:true},
    {n:4, title:'الأخبار والتحليل', pending:true},
    {n:5, title:'المناقشة والحجة المعقدة', pending:true},
    {n:6, title:'مراجعة وامتحان', pending:true}
  ],
  exam:{title:'امتحان آخر الكورس · B2', pending:true}
},
{
  code:'C1', name:'متقن · طلاقة ودقة', status:'pending',
  goal:'تستخدم الإنجليزي بمرونة في الشغل والدراسة، وتفهم النبرة والفكاهة والمقصود بين السطور.',
  weeks:'لسه بيتحدد', hours:'لسه بيتحدد',
  durationNote:'لسه بيتجهز. الهيكل تحت هو الوحدات المخططة.',
  must:['التعبيرات الاصطلاحية والـ collocations الدقيقة.','الفروق الدقيقة في النبرة والأسلوب.','كتابة تحليلية طويلة وتحرير.','استماع لمحتوى أصلي غير مبسط.'],
  units:[
    {n:1, title:'النبرة والأسلوب', pending:true},
    {n:2, title:'الكتابة التحليلية', pending:true},
    {n:3, title:'النقاش المتقدم والإقناع', pending:true},
    {n:4, title:'الاستماع لمحتوى أصلي', pending:true},
    {n:5, title:'التعبيرات الاصطلاحية في السياق', pending:true},
    {n:6, title:'مراجعة وامتحان', pending:true}
  ],
  exam:{title:'امتحان آخر الكورس · C1', pending:true}
}
];

/* ============ TRACK 2: BUSINESS ENGLISH ============ */
const BUSINESS = {
  code:'BUS', name:'Business English · كورس منفصل', status:'ready',
  goal:'كورس منهجي للإنجليزي في الشغل: اجتماعات، إيميلات، عروض، مقابلات، تفاوض. وحدات مرتّبة بشرح واستماع وشادوينج وتاسك واختبار.',
  weeks:'حسب المستوى اللي بتبدأ منه', hours:'3 – 4 ساعات في الأسبوع',
  durationNote:'الخمس وحدات جاهزة بالكامل: شرح، مفردات، جُمل بصوت، تاسك، واختبار.',
  must:[
    'تفتح اجتماع وتقفل، وتطلب توضيح، وتختلف بأدب.',
    'تكتب إيميل قصير فيه طلب وميعاد وإغلاق مهني.',
    'تقول إن فيه تأخير أو مشكلة من غير ما تكبر الموضوع.',
    'تعرض شغلك في 3 دقايق بوضوح.',
    'تجاوب في مقابلة شغل بجُمل قصيرة ومحددة.',
    'تتفاوض على ميعاد أو سعر أو نطاق شغل.'
  ],
  units:[
    {
      n:1, title:'الاجتماعات: اطلب، اتأكد، اختلف',
      aim:'تشارك في اجتماع إنجليزي من غير ما تسكت أو تفهم غلط.',
      grammar:[
        {r:'الطلب المهذب: <span class="en">Could you…?</span>', e:'Could you say that again, please?'},
        {r:'الاختلاف بالتخفيف: <span class="en">however / I\'m not sure / my concern is</span>.', e:'That\'s a fair point. However, the timeline is tight.'},
        {r:'اقتراح خطوة: <span class="en">Shall we…?</span> / <span class="en">Why don\'t we…?</span>', e:'Shall we take it offline?'}
      ],
      vocab:[['agenda','جدول الأعمال'],['action item','مهمة تنفيذية'],['follow up','متابعة'],['concern','اعتراض/قلق'],['take it offline','نكمّل بعد الاجتماع'],['wrap up','نقفل الاجتماع']],
      phrases:['<span class="en">Sorry, could you say that again?</span>','<span class="en">Just to make sure I understand…</span>','<span class="en">That\'s a fair point. However…</span>','<span class="en">Shall we take it offline?</span>'],
      listen:{video:V.repeat, steps:['اسمع الفيديو كامل مرة من غير ترجمة.','علّم على كل طلب توضيح سمعته.','اكتب 3 جُمل إملاء من الفيديو.','اسمع بالترجمة وصلّح.']},
      shadow:{video:V.disagree, steps:['اختار جملة الاختلاف.','اقرا معاها 3 مرات.','أعد من غير ترجمة.','سجّل جملة مخالفة من عندك.']},
      task:{title:'اجتماع 4 دقايق مسجّل', steps:['اكتب أجندة 3 نقاط.','سجّل نفسك بتفتح الاجتماع وتطلب توضيح وتختلف بأدب.','اسمع، وصلّح النبرة لو عالية.']},
      quiz:[
        {t:'mcq', q:'أهدى طلب توضيح:', opts:['Could you say that again, please?','Repeat.','What?'], a:0, why:'الصيغة المهنية.'},
        {t:'mcq', q:'اختار الصح:', opts:['I agree with you.','I am agree with you.','I agree you.'], a:0, why:'agree فعل + with.'},
        {t:'mcq', q:'تقترح تكمّلوا بعد الاجتماع:', opts:['Shall we take it offline?','Stop now.','Finish.'], a:0, why:'take it offline.'},
        {t:'gap', q:'Just to make sure I ___, you mean Thursday?', a:['understand'], why:'مضارع بعد to make sure.'},
        {t:'mcq', q:'معنى action item:', opts:['مهمة محددة هتتنفذ','بند في الأجندة','اجتماع تاني'], a:0, why:'action item = مهمة.'}
      ]
    },
    {
      n:2, title:'الإيميلات: رد قصير ومهني',
      aim:'تكتب إيميل 5 أسطر يوصل المطلوب من غير لبس.',
      grammar:[
        {r:'<span class="en">Thanks for + verb-ing</span>.', e:'Thanks for sending this over.'},
        {r:'ميعاد نهائي بـ <span class="en">by</span>.', e:'I\'ll get back to you by Thursday.'},
        {r:'<span class="en">Sorry for</span> + اسم، مش صفة.', e:'Sorry for the delay.'}
      ],
      vocab:[['attachment','مرفق'],['loop in','يضيف حد في المحادثة'],['get back to you','أرد عليك'],['confirm','يأكد'],['reschedule','يعيد الجدولة'],['Best regards','تحياتي']],
      phrases:['<span class="en">Thanks for sending this over.</span>','<span class="en">Just one question: …?</span>','<span class="en">Let me know if that works for you.</span>','<span class="en">Apologies for the late reply.</span>'],
      listen:{video:V.email, steps:['اسمع مرة، واكتب المطلوب.','علّم على كل جملة مهذبة.','اكتب رد 5 سطور.']},
      shadow:{video:V.delay, steps:['اختار جملة الاعتذار.','اقرا معاها مرتين.','سجّل رسالة تأخير من عندك.']},
      task:{title:'إيميل + رسالة تأخير', steps:['اكتب إيميل 5 أسطر.','اكتب رسالة تأخير 3 سطور.','اقرا الاتنين بصوت عالي وشيل أي كلمة زيادة.']},
      quiz:[
        {t:'mcq', q:'إغلاق مهني:', opts:['Best regards,','Bye,','Thanks bro,'], a:0, why:'Best regards.'},
        {t:'gap', q:'I\'ll send it ___ Thursday.', a:['by'], why:'by + الميعاد النهائي.'},
        {t:'mcq', q:'اختار الصح:', opts:['Sorry for the delay.','Sorry for late.','Sorry of delay.'], a:0, why:'for + اسم.'},
        {t:'mcq', q:'اختار الصح:', opts:['Thanks for sending this over.','Thanks for send this.','Thanks to send this.'], a:0, why:'for + verb-ing.'},
        {t:'mcq', q:'معنى loop in:', opts:['تضيف حد في المحادثة','تلغي الإيميل','ترسل مرفق'], a:0, why:'loop in = تضيف حد.'}
      ]
    },
    {
      "n": 3,
      "title": "العروض: اعرض شغلك في 3 دقايق",
      "aim": "تعرض شغلك في 3 دقايق قدام ناس، وتجاوب على أسئلتهم من غير ما تتلخبط.",
      "grammar": [
        {
          "r": "افتتاحية العرض: <span class=\"en\">Today I'll show you…</span> / <span class=\"en\">In the next three minutes…</span>",
          "e": "In the next three minutes I'll show you how we cut the waiting time."
        },
        {
          "r": "الإشارة للشريحة: <span class=\"en\">As you can see…</span> / <span class=\"en\">This chart shows…</span>",
          "e": "As you can see, the numbers went up in June."
        },
        {
          "r": "قفل النقطة: <span class=\"en\">The main point is…</span>",
          "e": "The main point is simple: we saved two hours a day."
        }
      ],
      "vocab": [
        [
          "slide",
          "شريحة"
        ],
        [
          "chart",
          "رسم بياني"
        ],
        [
          "main point",
          "النقطة الأساسية"
        ],
        [
          "takeaway",
          "اللي المفروض يخرجوا بيه"
        ],
        [
          "move on",
          "ننتقل للنقطة اللي بعدها"
        ],
        [
          "wrap up",
          "أقفل العرض"
        ]
      ],
      "phrases": [
        "<span class=\"en\">Today I'll show you three numbers.</span>",
        "<span class=\"en\">As you can see on this slide…</span>",
        "<span class=\"en\">The main point is simple: we saved time.</span>",
        "<span class=\"en\">Any questions before I move on?</span>"
      ],
      "task": {
        "title": "عرض 3 دقايق مسجّل",
        "steps": [
          "اكتب 3 نقاط بس، كل نقطة سطر واحد.",
          "سجّل نفسك بتفتح، وتشير للشريحة، وتقفل النقطة.",
          "اسمع وشيل أي جملة مش لازمة.",
          "أعد التسجيل في 3 دقايق بالظبط."
        ]
      },
      "quiz": [
        {
          "t": "mcq",
          "q": "أهدى افتتاحية عرض:",
          "opts": [
            "Today I'll show you three numbers.",
            "Listen to me now.",
            "I will speak."
          ],
          "a": 0,
          "why": "افتتاحية واضحة فيها وعد بالمحتوى."
        },
        {
          "t": "mcq",
          "q": "تشير للشريحة:",
          "opts": [
            "As you can see on this slide…",
            "Look at this thing.",
            "In the picture…"
          ],
          "a": 0,
          "why": "as you can see هي الصيغة المتعارف عليها."
        },
        {
          "t": "gap",
          "q": "The main ___ is simple: we saved time.",
          "a": [
            "point"
          ],
          "why": "main point = النقطة الأساسية."
        },
        {
          "t": "mcq",
          "q": "تقفل النقطة وتنتقل:",
          "opts": [
            "Any questions before I move on?",
            "Finished. Next.",
            "Stop asking."
          ],
          "a": 0,
          "why": "move on = ننتقل للنقطة اللي بعدها."
        }
      ]
    },
    {
      "n": 4,
      "title": "المقابلات: جاوب بجُمل محددة",
      "aim": "تجاوب في مقابلة شغل بجُمل قصيرة ومحددة، وتاخد وقتك في التفكير من غير صمت محرج.",
      "grammar": [
        {
          "r": "الخبرة: <span class=\"en\">I have … years of experience in …</span>",
          "e": "I have five years of experience in customer support."
        },
        {
          "r": "الماضي مع نتيجة: <span class=\"en\">In my last job, I …</span>",
          "e": "In my last job, I led a team of four."
        },
        {
          "r": "تكسّب وقت بأدب: <span class=\"en\">That's a good question. Let me think for a second.</span>",
          "e": "That's a good question. Let me think for a second."
        }
      ],
      "vocab": [
        [
          "experience",
          "خبرة"
        ],
        [
          "strength",
          "نقطة قوة"
        ],
        [
          "role",
          "الوظيفة/الدور"
        ],
        [
          "team player",
          "بيشتغل في فريق"
        ],
        [
          "under pressure",
          "تحت ضغط"
        ],
        [
          "notice period",
          "مدة الإخطار قبل ما تسيب شغلك"
        ]
      ],
      "phrases": [
        "<span class=\"en\">I have five years of experience in this field.</span>",
        "<span class=\"en\">In my last job, I led a small team.</span>",
        "<span class=\"en\">My biggest strength is staying calm under pressure.</span>",
        "<span class=\"en\">Could you tell me more about the role?</span>"
      ],
      "task": {
        "title": "3 أسئلة مقابلة مسجّلة",
        "steps": [
          "اكتب إجابة 3 أسئلة: عرّفني بنفسك، نقطة قوتك، ليه الشركة دي.",
          "كل إجابة 4 جُمل بالظبط.",
          "اسمع وشيل أي حشو.",
          "أعد التسجيل وأنت واقف."
        ]
      },
      "quiz": [
        {
          "t": "mcq",
          "q": "أدق صيغة خبرة:",
          "opts": [
            "I have five years of experience in this field.",
            "I am experience five years.",
            "I have experience 5 years ago."
          ],
          "a": 0,
          "why": "have + years of experience."
        },
        {
          "t": "gap",
          "q": "In my last job, I ___ a team of four.",
          "a": [
            "led"
          ],
          "why": "lead → led في الماضي."
        },
        {
          "t": "mcq",
          "q": "تكسّب وقت في المقابلة:",
          "opts": [
            "That's a good question. Let me think for a second.",
            "Wait.",
            "I don't know."
          ],
          "a": 0,
          "why": "بتعترف بالسؤال وتاخد وقت بأدب."
        },
        {
          "t": "mcq",
          "q": "معنى notice period:",
          "opts": [
            "مدة الإخطار قبل ما تسيب شغلك",
            "فترة التجربة",
            "وقت الاستراحة"
          ],
          "a": 0,
          "why": "notice period = مدة الإخطار."
        }
      ]
    },
    {
      "n": 5,
      "title": "التفاوض: ميعاد، سعر، نطاق شغل",
      "aim": "تتفق على ميعاد وسعر ونطاق شغل بجُمل واضحة، وتقول لأ من غير ما تخسر العلاقة.",
      "grammar": [
        {
          "r": "الشرط العملي: <span class=\"en\">That works for me if …</span>",
          "e": "That works for me if we start next week."
        },
        {
          "r": "طلب مرن: <span class=\"en\">Could you do a bit better on …?</span>",
          "e": "Could you do a bit better on the price?"
        },
        {
          "r": "تثبيت الاتفاق: <span class=\"en\">Let's put it in writing.</span>",
          "e": "Let's put the scope in writing before we start."
        }
      ],
      "vocab": [
        [
          "scope",
          "نطاق الشغل"
        ],
        [
          "deadline",
          "آخر ميعاد"
        ],
        [
          "budget",
          "الميزانية"
        ],
        [
          "in writing",
          "مكتوب"
        ],
        [
          "meet in the middle",
          "نقسّم الفرق"
        ],
        [
          "walk away",
          "تنسحب من الاتفاق"
        ]
      ],
      "phrases": [
        "<span class=\"en\">That works for me if we start next week.</span>",
        "<span class=\"en\">Could you do a bit better on the price?</span>",
        "<span class=\"en\">Let's put the scope in writing.</span>",
        "<span class=\"en\">I think we're close. Let's meet in the middle.</span>"
      ],
      "task": {
        "title": "مفاوضة 3 دقايق مسجّلة",
        "steps": [
          "حدد الميعاد والسعر والنطاق قبل ما تبدأ.",
          "سجّل نفسك بتسأل وتحط شرط وتقفل الاتفاق.",
          "اسمع وشوف فين كنت غامض.",
          "أعد التسجيل بجُمل أقصر."
        ]
      },
      "quiz": [
        {
          "t": "mcq",
          "q": "توافق بشرط:",
          "opts": [
            "That works for me if we start next week.",
            "Yes.",
            "Ok fine."
          ],
          "a": 0,
          "why": "works for me if = موافقة بشرط."
        },
        {
          "t": "gap",
          "q": "Could you do a bit better ___ the price?",
          "a": [
            "on"
          ],
          "why": "better on the price."
        },
        {
          "t": "mcq",
          "q": "تثبت الاتفاق كتابة:",
          "opts": [
            "Let's put the scope in writing.",
            "I will remember.",
            "Trust me."
          ],
          "a": 0,
          "why": "in writing = مكتوب."
        },
        {
          "t": "mcq",
          "q": "معنى meet in the middle:",
          "opts": [
            "نقسّم الفرق",
            "نتقابل في النص",
            "نوقف الكلام"
          ],
          "a": 0,
          "why": "meet in the middle = نقسّم الفرق."
        }
      ]
    }
  ],
  exam:{title:'امتحان آخر كورس Business English', pending:true},
  ready:['أقدر أشارك في اجتماع إنجليزي من غير ما أسكت.','أكتب إيميل 5 أسطر فيه طلب وميعاد.','أقول إن فيه تأخير في رسالة قصيرة فيها حل.']
};

/* pronunciation focus per unit (problem sounds for Arabic speakers) */
const PRON = {
  A1:[
    '<span class="en">/θ/</span> في <span class="en">think, three, thanks</span> — اللسان بين السنان مش «ت» أو «س».',
    '<span class="en">/ð/</span> في <span class="en">this, that, they</span> — صوت مجهور، مش «د».',
    '<span class="en">/v/</span> ضد <span class="en">/f/</span>: <span class="en">very / ferry</span> — الشفة على السنان.',
    '<span class="en">/p/</span> ضد <span class="en">/b/</span>: <span class="en">pen / Ben, cap / cab</span> — p بنفخة هوا.',
    'الحرف الساكن في آخر الكلمة: <span class="en">worked, asked, stopped</span> — متضيفش حركة بعدها.',
    'النبرة في الكلمة: <span class="en">THIRteen / THIRty</span> — مش كل المقاطع بنفس القوة.'
  ],
  A2:[
    '<span class="en">/θ/</span> في وسط الكلام: <span class="en">something, nothing, method</span>.',
    '<span class="en">/v/</span> في نهاية الكلمة: <span class="en">five, leave, arrive</span> — مش «ف».',
    '<span class="en">-ed</span>: <span class="en">worked /t/ — played /d/ — wanted /ɪd/</span>.',
    '<span class="en">-s</span>: <span class="en">books /s/ — bags /z/ — watches /ɪz/</span>.',
    'الـ stress في الكلمات الطويلة: <span class="en">inforMAtion, prezenTAtion</span>.',
    'الحروف الساكنة المتجمعة: <span class="en">asked, texts, months</span> — متكسرش بينهم.'
  ]
};

/* placement test */
const PLACEMENT = [
  {lvl:'A1', t:'mcq', q:'I ___ from Egypt.', opts:['am','is','are'], a:0, why:'مع I بنستخدم am.'},
  {lvl:'A1', t:'mcq', q:'She ___ in a bank.', opts:['works','work','working'], a:0, why:'she → works.'},
  {lvl:'A1', t:'mcq', q:'___ you have any water?', opts:['Do','Does','Are'], a:0, why:'مع you بنستخدم do.'},
  {lvl:'A1', t:'mcq', q:'It\'s 7:30.', opts:['half past seven','half to seven','quarter past seven'], a:0, why:'half past = والنص.'},
  {lvl:'A2', t:'mcq', q:'I ___ him yesterday.', opts:['saw','have seen','see'], a:0, why:'yesterday → past simple.'},
  {lvl:'A2', t:'mcq', q:'She ___ here since 2020.', opts:['has worked','works','is working'], a:0, why:'since → present perfect.'},
  {lvl:'A2', t:'mcq', q:'اختار الصح:', opts:['Sorry for the delay.','Sorry for late.','Sorry of delay.'], a:0, why:'for + اسم.'},
  {lvl:'A2', t:'mcq', q:'If it rains, we ___ at home.', opts:['will stay','stayed','would stay'], a:0, why:'الشرط الأول: will في الجواب.'},
  {lvl:'B1', t:'mcq', q:'When I arrived, the meeting ___.', opts:['had already started','already started','has already started'], a:0, why:'past perfect لحدث قبل حدث ماضي.'},
  {lvl:'B1', t:'mcq', q:'The report ___ by the manager yesterday.', opts:['was written','wrote','is written'], a:0, why:'passive ماضي: was + p.p.'},
  {lvl:'B1', t:'mcq', q:'I used to ___ football every week.', opts:['play','playing','played'], a:0, why:'used to + الفعل الأصلي.'},
  {lvl:'B1', t:'mcq', q:'He asked me where I ___.', opts:['lived','do live','am living'], a:0, why:'reported speech: الماضي بيرجع خطوة.'},
  {lvl:'B2', t:'mcq', q:'Had I known, I ___ differently.', opts:['would have acted','would act','had acted'], a:0, why:'الشرط الثالث: would have + p.p.'},
  {lvl:'B2', t:'mcq', q:'The proposal ___ before the deadline, otherwise we lose the client.', opts:['must be submitted','must submit','must submitted'], a:0, why:'passive بعد must.'},
  {lvl:'B2', t:'mcq', q:'اختار الأدق:', opts:['The figures suggest a slight decline.','The figures say a small down.','The figures are going down small.'], a:0, why:'صياغة تقرير مهني.'},
  {lvl:'B2', t:'mcq', q:'Not only ___ late, but he also forgot the file.', opts:['was he','he was','he is'], a:0, why:'بعد Not only بيحصل inversion.'},
  {lvl:'C1', t:'mcq', q:'The decision was ___ controversial.', opts:['somewhat','some','a bit of'], a:0, why:'somewhat = إلى حد ما.'},
  {lvl:'C1', t:'mcq', q:'He ___ the point that costs were rising.', opts:['made','did','took'], a:0, why:'make a point collocation.'},
  {lvl:'C1', t:'mcq', q:'اختار الأسلوب الأنسب في تقرير رسمي:', opts:['The data indicate a modest improvement.','The data shows things got better.','Data says better now.'], a:0, why:'أسلوب رسمي دقيق.'},
  {lvl:'C1', t:'mcq', q:'Were it not for the delay, we ___ by now.', opts:['would have finished','will finish','finished'], a:0, why:'inverted conditional + would have.'}
];

