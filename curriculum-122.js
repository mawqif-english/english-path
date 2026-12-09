/* curriculum-122.js — مولّد من manifest.json بتاريخ 2026-12-09.
   متعدّلش الملف ده بإيدك. عدّل المانيفست وشغّل build-curriculum.mjs تاني.
   بيضيف الوحدات الجديدة في آخر كل مستوى (n = أكبر n + 1) وبيسيب الـ36 وحدة القديمة زي ما هي.
   الوحدة اللي publishAt بتاعها لسه ما عدّاش بتتحط pending:true، فمش بتأثر على نسبة التقدم. */
;(function(){
  var MAP = [
 {
  "v": 1,
  "uid": "v1",
  "slug": "unit-v1",
  "topic": {
   "ar": "الطبخ",
   "en": ""
  },
  "level": "A1",
  "levelEstimated": true,
  "publishAt": null,
  "live": false,
  "title": "الطبخ",
  "aim": "تتعلم 10 كلمات الطبخ وتستخدمهم في جُمل.",
  "words": [
   [
    "boil",
    ""
   ],
   [
    "fry",
    ""
   ],
   [
    "chop",
    ""
   ],
   [
    "pour",
    ""
   ],
   [
    "taste",
    ""
   ],
   [
    "recipe",
    ""
   ],
   [
    "ingredients",
    ""
   ],
   [
    "leftovers",
    ""
   ],
   [
    "spicy",
    ""
   ],
   [
    "salty",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">boil</span> — ",
   "<span class=\"en\">fry</span> — ",
   "<span class=\"en\">chop</span> — ",
   "<span class=\"en\">pour</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 2,
  "uid": "v2",
  "slug": "unit-v2",
  "topic": {
   "ar": "كلمات المكتب",
   "en": ""
  },
  "level": "A2",
  "levelEstimated": true,
  "publishAt": null,
  "live": false,
  "title": "كلمات المكتب",
  "aim": "تتعلم 10 كلمات كلمات المكتب وتستخدمهم في جُمل.",
  "words": [
   [
    "desk",
    ""
   ],
   [
    "drawer",
    ""
   ],
   [
    "stationery",
    ""
   ],
   [
    "deadline",
    ""
   ],
   [
    "schedule",
    ""
   ],
   [
    "colleague",
    ""
   ],
   [
    "meeting room",
    ""
   ],
   [
    "printer",
    ""
   ],
   [
    "folder",
    ""
   ],
   [
    "shift",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">desk</span> — ",
   "<span class=\"en\">drawer</span> — ",
   "<span class=\"en\">stationery</span> — ",
   "<span class=\"en\">deadline</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 3,
  "uid": "v3",
  "slug": "unit-v3",
  "topic": {
   "ar": "السفر",
   "en": ""
  },
  "level": "A1",
  "levelEstimated": true,
  "publishAt": null,
  "live": false,
  "title": "السفر",
  "aim": "تتعلم 10 كلمات السفر وتستخدمهم في جُمل.",
  "words": [
   [
    "boarding pass",
    ""
   ],
   [
    "luggage",
    ""
   ],
   [
    "gate",
    ""
   ],
   [
    "delay",
    ""
   ],
   [
    "book",
    ""
   ],
   [
    "check out",
    ""
   ],
   [
    "luggage rack",
    ""
   ],
   [
    "passport",
    ""
   ],
   [
    "return ticket",
    ""
   ],
   [
    "aisle",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">boarding pass</span> — ",
   "<span class=\"en\">luggage</span> — ",
   "<span class=\"en\">gate</span> — ",
   "<span class=\"en\">delay</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 4,
  "uid": "v4",
  "slug": "unit-v4",
  "topic": {
   "ar": "الصحة",
   "en": ""
  },
  "level": "A2",
  "levelEstimated": true,
  "publishAt": null,
  "live": false,
  "title": "الصحة",
  "aim": "تتعلم 10 كلمات الصحة وتستخدمهم في جُمل.",
  "words": [
   [
    "symptom",
    ""
   ],
   [
    "prescription",
    ""
   ],
   [
    "appointment",
    ""
   ],
   [
    "painkiller",
    ""
   ],
   [
    "sore throat",
    ""
   ],
   [
    "fever",
    ""
   ],
   [
    "cough",
    ""
   ],
   [
    "pharmacy",
    ""
   ],
   [
    "injury",
    ""
   ],
   [
    "recover",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">symptom</span> — ",
   "<span class=\"en\">prescription</span> — ",
   "<span class=\"en\">appointment</span> — ",
   "<span class=\"en\">painkiller</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 5,
  "uid": "v5",
  "slug": "unit-v5",
  "topic": {
   "ar": "البيت",
   "en": ""
  },
  "level": "A1",
  "levelEstimated": true,
  "publishAt": null,
  "live": false,
  "title": "البيت",
  "aim": "تتعلم 10 كلمات البيت وتستخدمهم في جُمل.",
  "words": [
   [
    "landlord",
    ""
   ],
   [
    "rent",
    ""
   ],
   [
    "deposit",
    ""
   ],
   [
    "furniture",
    ""
   ],
   [
    "cupboard",
    ""
   ],
   [
    "tap",
    ""
   ],
   [
    "switch",
    ""
   ],
   [
    "balcony",
    ""
   ],
   [
    "neighbour",
    ""
   ],
   [
    "repair",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">landlord</span> — ",
   "<span class=\"en\">rent</span> — ",
   "<span class=\"en\">deposit</span> — ",
   "<span class=\"en\">furniture</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 6,
  "uid": "v6",
  "slug": "unit-v6",
  "topic": {
   "ar": "الدراسة",
   "en": ""
  },
  "level": "A1",
  "levelEstimated": true,
  "publishAt": null,
  "live": false,
  "title": "الدراسة",
  "aim": "تتعلم 10 كلمات الدراسة وتستخدمهم في جُمل.",
  "words": [
   [
    "exam",
    ""
   ],
   [
    "revision",
    ""
   ],
   [
    "notes",
    ""
   ],
   [
    "lecture",
    ""
   ],
   [
    "assignment",
    ""
   ],
   [
    "grade",
    ""
   ],
   [
    "term",
    ""
   ],
   [
    "library",
    ""
   ],
   [
    "borrow",
    ""
   ],
   [
    "mark",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">exam</span> — ",
   "<span class=\"en\">revision</span> — ",
   "<span class=\"en\">notes</span> — ",
   "<span class=\"en\">lecture</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 7,
  "uid": "v7",
  "slug": "unit-v7",
  "topic": {
   "ar": "الفلوس والبنك",
   "en": ""
  },
  "level": "A2",
  "levelEstimated": true,
  "publishAt": null,
  "live": false,
  "title": "الفلوس والبنك",
  "aim": "تتعلم 10 كلمات الفلوس والبنك وتستخدمهم في جُمل.",
  "words": [
   [
    "salary",
    ""
   ],
   [
    "account",
    ""
   ],
   [
    "cash",
    ""
   ],
   [
    "bill",
    ""
   ],
   [
    "budget",
    ""
   ],
   [
    "loan",
    ""
   ],
   [
    "interest",
    ""
   ],
   [
    "save",
    ""
   ],
   [
    "spend",
    ""
   ],
   [
    "debt",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">salary</span> — ",
   "<span class=\"en\">account</span> — ",
   "<span class=\"en\">cash</span> — ",
   "<span class=\"en\">bill</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 8,
  "uid": "v8",
  "slug": "unit-v8",
  "topic": {
   "ar": "التسوق",
   "en": ""
  },
  "level": "A1",
  "levelEstimated": true,
  "publishAt": null,
  "live": false,
  "title": "التسوق",
  "aim": "تتعلم 10 كلمات التسوق وتستخدمهم في جُمل.",
  "words": [
   [
    "price",
    ""
   ],
   [
    "discount",
    ""
   ],
   [
    "receipt",
    ""
   ],
   [
    "refund",
    ""
   ],
   [
    "size",
    ""
   ],
   [
    "sale",
    ""
   ],
   [
    "cashier",
    ""
   ],
   [
    "try on",
    ""
   ],
   [
    "exchange",
    ""
   ],
   [
    "expensive",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">price</span> — ",
   "<span class=\"en\">discount</span> — ",
   "<span class=\"en\">receipt</span> — ",
   "<span class=\"en\">refund</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 9,
  "uid": "v9",
  "slug": "unit-v9",
  "topic": {
   "ar": "المواصلات",
   "en": ""
  },
  "level": "A1",
  "levelEstimated": true,
  "publishAt": null,
  "live": false,
  "title": "المواصلات",
  "aim": "تتعلم 10 كلمات المواصلات وتستخدمهم في جُمل.",
  "words": [
   [
    "bus",
    ""
   ],
   [
    "train",
    ""
   ],
   [
    "ticket",
    ""
   ],
   [
    "fare",
    ""
   ],
   [
    "platform",
    ""
   ],
   [
    "station",
    ""
   ],
   [
    "delayed",
    ""
   ],
   [
    "arrive",
    ""
   ],
   [
    "leave",
    ""
   ],
   [
    "traffic",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">bus</span> — ",
   "<span class=\"en\">train</span> — ",
   "<span class=\"en\">ticket</span> — ",
   "<span class=\"en\">fare</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 10,
  "uid": "v10",
  "slug": "unit-v10",
  "topic": {
   "ar": "المطعم",
   "en": ""
  },
  "level": "A1",
  "levelEstimated": true,
  "publishAt": null,
  "live": false,
  "title": "المطعم",
  "aim": "تتعلم 10 كلمات المطعم وتستخدمهم في جُمل.",
  "words": [
   [
    "menu",
    ""
   ],
   [
    "order",
    ""
   ],
   [
    "waiter",
    ""
   ],
   [
    "table",
    ""
   ],
   [
    "reservation",
    ""
   ],
   [
    "starter",
    ""
   ],
   [
    "main course",
    ""
   ],
   [
    "dessert",
    ""
   ],
   [
    "spicy",
    ""
   ],
   [
    "tip",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">menu</span> — ",
   "<span class=\"en\">order</span> — ",
   "<span class=\"en\">waiter</span> — ",
   "<span class=\"en\">table</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 11,
  "uid": "v11",
  "slug": "unit-v11",
  "topic": {
   "ar": "الشغل",
   "en": ""
  },
  "level": "A2",
  "levelEstimated": true,
  "publishAt": null,
  "live": false,
  "title": "الشغل",
  "aim": "تتعلم 10 كلمات الشغل وتستخدمهم في جُمل.",
  "words": [
   [
    "interview",
    ""
   ],
   [
    "cv",
    ""
   ],
   [
    "apply",
    ""
   ],
   [
    "hire",
    ""
   ],
   [
    "manager",
    ""
   ],
   [
    "colleague",
    ""
   ],
   [
    "shift",
    ""
   ],
   [
    "deadline",
    ""
   ],
   [
    "meeting",
    ""
   ],
   [
    "overtime",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">interview</span> — ",
   "<span class=\"en\">cv</span> — ",
   "<span class=\"en\">apply</span> — ",
   "<span class=\"en\">hire</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 12,
  "uid": "v12",
  "slug": "unit-v12",
  "topic": {
   "ar": "الطقس",
   "en": ""
  },
  "level": "A1",
  "levelEstimated": true,
  "publishAt": null,
  "live": false,
  "title": "الطقس",
  "aim": "تتعلم 10 كلمات الطقس وتستخدمهم في جُمل.",
  "words": [
   [
    "weather",
    ""
   ],
   [
    "sunny",
    ""
   ],
   [
    "cloudy",
    ""
   ],
   [
    "rain",
    ""
   ],
   [
    "windy",
    ""
   ],
   [
    "hot",
    ""
   ],
   [
    "cold",
    ""
   ],
   [
    "forecast",
    ""
   ],
   [
    "umbrella",
    ""
   ],
   [
    "degree",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">weather</span> — ",
   "<span class=\"en\">sunny</span> — ",
   "<span class=\"en\">cloudy</span> — ",
   "<span class=\"en\">rain</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 13,
  "uid": "v13",
  "slug": "unit-v13",
  "topic": {
   "ar": "المستشفى",
   "en": ""
  },
  "level": "A2",
  "levelEstimated": true,
  "publishAt": null,
  "live": false,
  "title": "المستشفى",
  "aim": "تتعلم 10 كلمات المستشفى وتستخدمهم في جُمل.",
  "words": [
   [
    "injection",
    ""
   ],
   [
    "surgery",
    ""
   ],
   [
    "ward",
    ""
   ],
   [
    "ambulance",
    ""
   ],
   [
    "insurance",
    ""
   ],
   [
    "allergy",
    ""
   ],
   [
    "checkup",
    ""
   ],
   [
    "emergency",
    ""
   ],
   [
    "bandage",
    ""
   ],
   [
    "x-ray",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">injection</span> — ",
   "<span class=\"en\">surgery</span> — ",
   "<span class=\"en\">ward</span> — ",
   "<span class=\"en\">ambulance</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 14,
  "uid": "v14",
  "slug": "unit-v14",
  "topic": {
   "ar": "الجامعة",
   "en": ""
  },
  "level": "B1",
  "levelEstimated": true,
  "publishAt": null,
  "live": false,
  "title": "الجامعة",
  "aim": "تتعلم 10 كلمات الجامعة وتستخدمهم في جُمل.",
  "words": [
   [
    "campus",
    ""
   ],
   [
    "faculty",
    ""
   ],
   [
    "professor",
    ""
   ],
   [
    "major",
    ""
   ],
   [
    "tuition",
    ""
   ],
   [
    "scholarship",
    ""
   ],
   [
    "dorm",
    ""
   ],
   [
    "register",
    ""
   ],
   [
    "graduate",
    ""
   ],
   [
    "essay",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">campus</span> — ",
   "<span class=\"en\">faculty</span> — ",
   "<span class=\"en\">professor</span> — ",
   "<span class=\"en\">major</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 15,
  "uid": "v15",
  "slug": "unit-v15",
  "topic": {
   "ar": "السينما",
   "en": ""
  },
  "level": "A2",
  "levelEstimated": true,
  "publishAt": null,
  "live": false,
  "title": "السينما",
  "aim": "تتعلم 10 كلمات السينما وتستخدمهم في جُمل.",
  "words": [
   [
    "movie",
    ""
   ],
   [
    "cinema",
    ""
   ],
   [
    "seat",
    ""
   ],
   [
    "screen",
    ""
   ],
   [
    "popcorn",
    ""
   ],
   [
    "trailer",
    ""
   ],
   [
    "director",
    ""
   ],
   [
    "actor",
    ""
   ],
   [
    "subtitle",
    ""
   ],
   [
    "scary",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">movie</span> — ",
   "<span class=\"en\">cinema</span> — ",
   "<span class=\"en\">seat</span> — ",
   "<span class=\"en\">screen</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 16,
  "uid": "v16",
  "slug": "unit-v16",
  "topic": {
   "ar": "الكمبيوتر",
   "en": ""
  },
  "level": "A2",
  "levelEstimated": true,
  "publishAt": null,
  "live": false,
  "title": "الكمبيوتر",
  "aim": "تتعلم 10 كلمات الكمبيوتر وتستخدمهم في جُمل.",
  "words": [
   [
    "laptop",
    ""
   ],
   [
    "keyboard",
    ""
   ],
   [
    "mouse",
    ""
   ],
   [
    "monitor",
    ""
   ],
   [
    "password",
    ""
   ],
   [
    "download",
    ""
   ],
   [
    "charger",
    ""
   ],
   [
    "cable",
    ""
   ],
   [
    "battery",
    ""
   ],
   [
    "browser",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">laptop</span> — ",
   "<span class=\"en\">keyboard</span> — ",
   "<span class=\"en\">mouse</span> — ",
   "<span class=\"en\">monitor</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 17,
  "uid": "v17",
  "slug": "unit-v17",
  "topic": {
   "ar": "الجيم",
   "en": ""
  },
  "level": "A2",
  "levelEstimated": true,
  "publishAt": null,
  "live": false,
  "title": "الجيم",
  "aim": "تتعلم 10 كلمات الجيم وتستخدمهم في جُمل.",
  "words": [
   [
    "gym",
    ""
   ],
   [
    "trainer",
    ""
   ],
   [
    "membership",
    ""
   ],
   [
    "locker",
    ""
   ],
   [
    "towel",
    ""
   ],
   [
    "treadmill",
    ""
   ],
   [
    "weights",
    ""
   ],
   [
    "stretch",
    ""
   ],
   [
    "muscle",
    ""
   ],
   [
    "sweat",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">gym</span> — ",
   "<span class=\"en\">trainer</span> — ",
   "<span class=\"en\">membership</span> — ",
   "<span class=\"en\">locker</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 18,
  "uid": "v18",
  "slug": "unit-v18",
  "topic": {
   "ar": "المطبخ",
   "en": ""
  },
  "level": "A1",
  "levelEstimated": true,
  "publishAt": null,
  "live": false,
  "title": "المطبخ",
  "aim": "تتعلم 10 كلمات المطبخ وتستخدمهم في جُمل.",
  "words": [
   [
    "pot",
    ""
   ],
   [
    "pan",
    ""
   ],
   [
    "oven",
    ""
   ],
   [
    "fridge",
    ""
   ],
   [
    "stove",
    ""
   ],
   [
    "spoon",
    ""
   ],
   [
    "knife",
    ""
   ],
   [
    "plate",
    ""
   ],
   [
    "sink",
    ""
   ],
   [
    "microwave",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">pot</span> — ",
   "<span class=\"en\">pan</span> — ",
   "<span class=\"en\">oven</span> — ",
   "<span class=\"en\">fridge</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 19,
  "uid": "v19",
  "slug": "unit-v19",
  "topic": {
   "ar": "الحلاق",
   "en": ""
  },
  "level": "A1",
  "levelEstimated": true,
  "publishAt": null,
  "live": false,
  "title": "الحلاق",
  "aim": "تتعلم 10 كلمات الحلاق وتستخدمهم في جُمل.",
  "words": [
   [
    "haircut",
    ""
   ],
   [
    "barber",
    ""
   ],
   [
    "scissors",
    ""
   ],
   [
    "razor",
    ""
   ],
   [
    "shampoo",
    ""
   ],
   [
    "mirror",
    ""
   ],
   [
    "beard",
    ""
   ],
   [
    "shave",
    ""
   ],
   [
    "trim",
    ""
   ],
   [
    "comb",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">haircut</span> — ",
   "<span class=\"en\">barber</span> — ",
   "<span class=\"en\">scissors</span> — ",
   "<span class=\"en\">razor</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 20,
  "uid": "v20",
  "slug": "unit-v20",
  "topic": {
   "ar": "البنزينة",
   "en": ""
  },
  "level": "A2",
  "levelEstimated": true,
  "publishAt": null,
  "live": false,
  "title": "البنزينة",
  "aim": "تتعلم 10 كلمات البنزينة وتستخدمهم في جُمل.",
  "words": [
   [
    "gas",
    ""
   ],
   [
    "pump",
    ""
   ],
   [
    "tire",
    ""
   ],
   [
    "engine",
    ""
   ],
   [
    "oil",
    ""
   ],
   [
    "wash",
    ""
   ],
   [
    "attendant",
    ""
   ],
   [
    "change",
    ""
   ],
   [
    "wiper",
    ""
   ],
   [
    "brake",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">gas</span> — ",
   "<span class=\"en\">pump</span> — ",
   "<span class=\"en\">tire</span> — ",
   "<span class=\"en\">engine</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 21,
  "uid": "v21",
  "slug": "unit-v21",
  "topic": {
   "ar": "الحديقة",
   "en": ""
  },
  "level": "A1",
  "levelEstimated": true,
  "publishAt": null,
  "live": false,
  "title": "الحديقة",
  "aim": "تتعلم 10 كلمات الحديقة وتستخدمهم في جُمل.",
  "words": [
   [
    "garden",
    ""
   ],
   [
    "grass",
    ""
   ],
   [
    "flower",
    ""
   ],
   [
    "tree",
    ""
   ],
   [
    "seed",
    ""
   ],
   [
    "water",
    ""
   ],
   [
    "soil",
    ""
   ],
   [
    "fence",
    ""
   ],
   [
    "bench",
    ""
   ],
   [
    "hose",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">garden</span> — ",
   "<span class=\"en\">grass</span> — ",
   "<span class=\"en\">flower</span> — ",
   "<span class=\"en\">tree</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 22,
  "uid": "v22",
  "slug": "unit-v22",
  "topic": {
   "ar": "المسبح",
   "en": ""
  },
  "level": "A1",
  "levelEstimated": true,
  "publishAt": null,
  "live": false,
  "title": "المسبح",
  "aim": "تتعلم 10 كلمات المسبح وتستخدمهم في جُمل.",
  "words": [
   [
    "pool",
    ""
   ],
   [
    "swim",
    ""
   ],
   [
    "lifeguard",
    ""
   ],
   [
    "goggles",
    ""
   ],
   [
    "cap",
    ""
   ],
   [
    "lane",
    ""
   ],
   [
    "dive",
    ""
   ],
   [
    "shallow",
    ""
   ],
   [
    "deep",
    ""
   ],
   [
    "float",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">pool</span> — ",
   "<span class=\"en\">swim</span> — ",
   "<span class=\"en\">lifeguard</span> — ",
   "<span class=\"en\">goggles</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 23,
  "uid": "v23",
  "slug": "unit-v23",
  "topic": {
   "ar": "المخبز",
   "en": ""
  },
  "level": "A1",
  "levelEstimated": true,
  "publishAt": null,
  "live": false,
  "title": "المخبز",
  "aim": "تتعلم 10 كلمات المخبز وتستخدمهم في جُمل.",
  "words": [
   [
    "bread",
    ""
   ],
   [
    "baker",
    ""
   ],
   [
    "knead",
    ""
   ],
   [
    "flour",
    ""
   ],
   [
    "dough",
    ""
   ],
   [
    "loaf",
    ""
   ],
   [
    "crust",
    ""
   ],
   [
    "slice",
    ""
   ],
   [
    "tray",
    ""
   ],
   [
    "yeast",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">bread</span> — ",
   "<span class=\"en\">baker</span> — ",
   "<span class=\"en\">knead</span> — ",
   "<span class=\"en\">flour</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 24,
  "uid": "v24",
  "slug": "unit-v24",
  "topic": {
   "ar": "المغسلة",
   "en": ""
  },
  "level": "A1",
  "levelEstimated": true,
  "publishAt": null,
  "live": false,
  "title": "المغسلة",
  "aim": "تتعلم 10 كلمات المغسلة وتستخدمهم في جُمل.",
  "words": [
   [
    "laundry",
    ""
   ],
   [
    "machine",
    ""
   ],
   [
    "detergent",
    ""
   ],
   [
    "basket",
    ""
   ],
   [
    "sock",
    ""
   ],
   [
    "iron",
    ""
   ],
   [
    "fold",
    ""
   ],
   [
    "stain",
    ""
   ],
   [
    "hanger",
    ""
   ],
   [
    "dry",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">laundry</span> — ",
   "<span class=\"en\">machine</span> — ",
   "<span class=\"en\">detergent</span> — ",
   "<span class=\"en\">basket</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 25,
  "uid": "v25",
  "slug": "unit-v25",
  "topic": {
   "ar": "الخياط",
   "en": ""
  },
  "level": "B1",
  "levelEstimated": true,
  "publishAt": null,
  "live": false,
  "title": "الخياط",
  "aim": "تتعلم 10 كلمات الخياط وتستخدمهم في جُمل.",
  "words": [
   [
    "tailor",
    ""
   ],
   [
    "needle",
    ""
   ],
   [
    "thread",
    ""
   ],
   [
    "stitch",
    ""
   ],
   [
    "button",
    ""
   ],
   [
    "zipper",
    ""
   ],
   [
    "sleeve",
    ""
   ],
   [
    "collar",
    ""
   ],
   [
    "fabric",
    ""
   ],
   [
    "sew",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">tailor</span> — ",
   "<span class=\"en\">needle</span> — ",
   "<span class=\"en\">thread</span> — ",
   "<span class=\"en\">stitch</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 26,
  "uid": "v26",
  "slug": "unit-v26",
  "topic": {
   "ar": "الصيدلية",
   "en": ""
  },
  "level": "B1",
  "levelEstimated": true,
  "publishAt": null,
  "live": false,
  "title": "الصيدلية",
  "aim": "تتعلم 10 كلمات الصيدلية وتستخدمهم في جُمل.",
  "words": [
   [
    "antibiotic",
    ""
   ],
   [
    "pill",
    ""
   ],
   [
    "dose",
    ""
   ],
   [
    "pharmacist",
    ""
   ],
   [
    "cream",
    ""
   ],
   [
    "thermometer",
    ""
   ],
   [
    "vitamin",
    ""
   ],
   [
    "syrup",
    ""
   ],
   [
    "mask",
    ""
   ],
   [
    "queue",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">antibiotic</span> — ",
   "<span class=\"en\">pill</span> — ",
   "<span class=\"en\">dose</span> — ",
   "<span class=\"en\">pharmacist</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 27,
  "uid": "v27",
  "slug": "unit-v27",
  "topic": {
   "ar": "المزرعة",
   "en": ""
  },
  "level": "A1",
  "levelEstimated": true,
  "publishAt": null,
  "live": false,
  "title": "المزرعة",
  "aim": "تتعلم 10 كلمات المزرعة وتستخدمهم في جُمل.",
  "words": [
   [
    "farmer",
    ""
   ],
   [
    "field",
    ""
   ],
   [
    "crop",
    ""
   ],
   [
    "harvest",
    ""
   ],
   [
    "tractor",
    ""
   ],
   [
    "barn",
    ""
   ],
   [
    "cow",
    ""
   ],
   [
    "chicken",
    ""
   ],
   [
    "goat",
    ""
   ],
   [
    "hay",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">farmer</span> — ",
   "<span class=\"en\">field</span> — ",
   "<span class=\"en\">crop</span> — ",
   "<span class=\"en\">harvest</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 28,
  "uid": "v28",
  "slug": "unit-v28",
  "topic": {
   "ar": "الفرح",
   "en": ""
  },
  "level": "A2",
  "levelEstimated": true,
  "publishAt": null,
  "live": false,
  "title": "الفرح",
  "aim": "تتعلم 10 كلمات الفرح وتستخدمهم في جُمل.",
  "words": [
   [
    "bride",
    ""
   ],
   [
    "groom",
    ""
   ],
   [
    "ring",
    ""
   ],
   [
    "guest",
    ""
   ],
   [
    "invitation",
    ""
   ],
   [
    "dance",
    ""
   ],
   [
    "music",
    ""
   ],
   [
    "gift",
    ""
   ],
   [
    "honeymoon",
    ""
   ],
   [
    "veil",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">bride</span> — ",
   "<span class=\"en\">groom</span> — ",
   "<span class=\"en\">ring</span> — ",
   "<span class=\"en\">guest</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 29,
  "uid": "v29",
  "slug": "unit-v29",
  "topic": {
   "ar": "الشاطئ",
   "en": ""
  },
  "level": "A1",
  "levelEstimated": true,
  "publishAt": null,
  "live": false,
  "title": "الشاطئ",
  "aim": "تتعلم 10 كلمات الشاطئ وتستخدمهم في جُمل.",
  "words": [
   [
    "sand",
    ""
   ],
   [
    "wave",
    ""
   ],
   [
    "sea",
    ""
   ],
   [
    "shell",
    ""
   ],
   [
    "seagull",
    ""
   ],
   [
    "sun",
    ""
   ],
   [
    "sunglasses",
    ""
   ],
   [
    "crab",
    ""
   ],
   [
    "bucket",
    ""
   ],
   [
    "spade",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">sand</span> — ",
   "<span class=\"en\">wave</span> — ",
   "<span class=\"en\">sea</span> — ",
   "<span class=\"en\">shell</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 30,
  "uid": "v30",
  "slug": "unit-v30",
  "topic": {
   "ar": "حديقة الحيوان",
   "en": ""
  },
  "level": "A1",
  "levelEstimated": true,
  "publishAt": null,
  "live": false,
  "title": "حديقة الحيوان",
  "aim": "تتعلم 10 كلمات حديقة الحيوان وتستخدمهم في جُمل.",
  "words": [
   [
    "zoo",
    ""
   ],
   [
    "lion",
    ""
   ],
   [
    "elephant",
    ""
   ],
   [
    "giraffe",
    ""
   ],
   [
    "monkey",
    ""
   ],
   [
    "snake",
    ""
   ],
   [
    "bear",
    ""
   ],
   [
    "cage",
    ""
   ],
   [
    "keeper",
    ""
   ],
   [
    "photo",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">zoo</span> — ",
   "<span class=\"en\">lion</span> — ",
   "<span class=\"en\">elephant</span> — ",
   "<span class=\"en\">giraffe</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 31,
  "uid": "v31",
  "slug": "unit-v31",
  "topic": {
   "ar": "الملعب",
   "en": ""
  },
  "level": "A1",
  "levelEstimated": true,
  "publishAt": null,
  "live": false,
  "title": "الملعب",
  "aim": "تتعلم 10 كلمات الملعب وتستخدمهم في جُمل.",
  "words": [
   [
    "ball",
    ""
   ],
   [
    "goal",
    ""
   ],
   [
    "referee",
    ""
   ],
   [
    "player",
    ""
   ],
   [
    "whistle",
    ""
   ],
   [
    "net",
    ""
   ],
   [
    "match",
    ""
   ],
   [
    "coach",
    ""
   ],
   [
    "crowd",
    ""
   ],
   [
    "stadium",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">ball</span> — ",
   "<span class=\"en\">goal</span> — ",
   "<span class=\"en\">referee</span> — ",
   "<span class=\"en\">player</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 32,
  "uid": "v32",
  "slug": "unit-v32",
  "topic": {
   "ar": "الفندق",
   "en": ""
  },
  "level": "A1",
  "levelEstimated": true,
  "publishAt": null,
  "live": false,
  "title": "الفندق",
  "aim": "تتعلم 10 كلمات الفندق وتستخدمهم في جُمل.",
  "words": [
   [
    "key",
    ""
   ],
   [
    "lobby",
    ""
   ],
   [
    "elevator",
    ""
   ],
   [
    "breakfast",
    ""
   ],
   [
    "reception",
    ""
   ],
   [
    "floor",
    ""
   ],
   [
    "view",
    ""
   ],
   [
    "pillow",
    ""
   ],
   [
    "bed",
    ""
   ],
   [
    "blanket",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">key</span> — ",
   "<span class=\"en\">lobby</span> — ",
   "<span class=\"en\">elevator</span> — ",
   "<span class=\"en\">breakfast</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 33,
  "uid": "v33",
  "slug": "unit-v33",
  "topic": {
   "ar": "محل الخضار",
   "en": ""
  },
  "level": "A1",
  "levelEstimated": true,
  "publishAt": null,
  "live": false,
  "title": "محل الخضار",
  "aim": "تتعلم 10 كلمات محل الخضار وتستخدمهم في جُمل.",
  "words": [
   [
    "kilo",
    ""
   ],
   [
    "tomato",
    ""
   ],
   [
    "potato",
    ""
   ],
   [
    "onion",
    ""
   ],
   [
    "cucumber",
    ""
   ],
   [
    "fruit",
    ""
   ],
   [
    "vegetable",
    ""
   ],
   [
    "scale",
    ""
   ],
   [
    "seeds",
    ""
   ],
   [
    "peel",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">kilo</span> — ",
   "<span class=\"en\">tomato</span> — ",
   "<span class=\"en\">potato</span> — ",
   "<span class=\"en\">onion</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 34,
  "uid": "v34",
  "slug": "unit-v34",
  "topic": {
   "ar": "المطافي",
   "en": ""
  },
  "level": "A1",
  "levelEstimated": true,
  "publishAt": null,
  "live": false,
  "title": "المطافي",
  "aim": "تتعلم 10 كلمات المطافي وتستخدمهم في جُمل.",
  "words": [
   [
    "fire",
    ""
   ],
   [
    "smoke",
    ""
   ],
   [
    "ladder",
    ""
   ],
   [
    "alarm",
    ""
   ],
   [
    "helmet",
    ""
   ],
   [
    "truck",
    ""
   ],
   [
    "extinguisher",
    ""
   ],
   [
    "siren",
    ""
   ],
   [
    "gloves",
    ""
   ],
   [
    "burn",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">fire</span> — ",
   "<span class=\"en\">smoke</span> — ",
   "<span class=\"en\">ladder</span> — ",
   "<span class=\"en\">alarm</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 35,
  "uid": "v35",
  "slug": "unit-v35",
  "topic": {
   "ar": "الشرطة",
   "en": ""
  },
  "level": "A2",
  "levelEstimated": true,
  "publishAt": null,
  "live": false,
  "title": "الشرطة",
  "aim": "تتعلم 10 كلمات الشرطة وتستخدمهم في جُمل.",
  "words": [
   [
    "police",
    ""
   ],
   [
    "officer",
    ""
   ],
   [
    "badge",
    ""
   ],
   [
    "thief",
    ""
   ],
   [
    "handcuffs",
    ""
   ],
   [
    "jail",
    ""
   ],
   [
    "arrest",
    ""
   ],
   [
    "fine",
    ""
   ],
   [
    "witness",
    ""
   ],
   [
    "law",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">police</span> — ",
   "<span class=\"en\">officer</span> — ",
   "<span class=\"en\">badge</span> — ",
   "<span class=\"en\">thief</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 36,
  "uid": "v36",
  "slug": "unit-v36",
  "topic": {
   "ar": "الميناء",
   "en": ""
  },
  "level": "A2",
  "levelEstimated": true,
  "publishAt": null,
  "live": false,
  "title": "الميناء",
  "aim": "تتعلم 10 كلمات الميناء وتستخدمهم في جُمل.",
  "words": [
   [
    "ship",
    ""
   ],
   [
    "boat",
    ""
   ],
   [
    "port",
    ""
   ],
   [
    "dock",
    ""
   ],
   [
    "crane",
    ""
   ],
   [
    "captain",
    ""
   ],
   [
    "cargo",
    ""
   ],
   [
    "flag",
    ""
   ],
   [
    "fisherman",
    ""
   ],
   [
    "rope",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">ship</span> — ",
   "<span class=\"en\">boat</span> — ",
   "<span class=\"en\">port</span> — ",
   "<span class=\"en\">dock</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 37,
  "uid": "v37",
  "slug": "unit-v37",
  "topic": {
   "ar": "الجبل",
   "en": ""
  },
  "level": "B1",
  "levelEstimated": true,
  "publishAt": null,
  "live": false,
  "title": "الجبل",
  "aim": "تتعلم 10 كلمات الجبل وتستخدمهم في جُمل.",
  "words": [
   [
    "mountain",
    ""
   ],
   [
    "hill",
    ""
   ],
   [
    "rock",
    ""
   ],
   [
    "tent",
    ""
   ],
   [
    "camp",
    ""
   ],
   [
    "map",
    ""
   ],
   [
    "forest",
    ""
   ],
   [
    "river",
    ""
   ],
   [
    "backpack",
    ""
   ],
   [
    "flashlight",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">mountain</span> — ",
   "<span class=\"en\">hill</span> — ",
   "<span class=\"en\">rock</span> — ",
   "<span class=\"en\">tent</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 38,
  "uid": "v38",
  "slug": "desert",
  "topic": {
   "ar": "الصحراء",
   "en": "Desert"
  },
  "level": "A2",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "الصحراء · Desert",
  "aim": "تتعلم 10 كلمات الصحراء وتستخدمهم في جُمل.",
  "words": [
   [
    "desert",
    ""
   ],
   [
    "camel",
    ""
   ],
   [
    "dune",
    ""
   ],
   [
    "oasis",
    ""
   ],
   [
    "cactus",
    ""
   ],
   [
    "star",
    ""
   ],
   [
    "guide",
    ""
   ],
   [
    "thirsty",
    ""
   ],
   [
    "wind",
    ""
   ],
   [
    "caravan",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">desert</span> — ",
   "<span class=\"en\">camel</span> — ",
   "<span class=\"en\">dune</span> — ",
   "<span class=\"en\">oasis</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 39,
  "uid": "v39",
  "slug": "airport",
  "topic": {
   "ar": "المطار",
   "en": "Airport"
  },
  "level": "B1",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "المطار · Airport",
  "aim": "تتعلم 10 كلمات المطار وتستخدمهم في جُمل.",
  "words": [
   [
    "terminal",
    ""
   ],
   [
    "runway",
    ""
   ],
   [
    "customs",
    ""
   ],
   [
    "takeoff",
    ""
   ],
   [
    "landing",
    ""
   ],
   [
    "crew",
    ""
   ],
   [
    "hangar",
    ""
   ],
   [
    "turbulence",
    ""
   ],
   [
    "stewardess",
    ""
   ],
   [
    "announcement",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">terminal</span> — ",
   "<span class=\"en\">runway</span> — ",
   "<span class=\"en\">customs</span> — ",
   "<span class=\"en\">takeoff</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 40,
  "uid": "v40",
  "slug": "library",
  "topic": {
   "ar": "المكتبة",
   "en": "Library"
  },
  "level": "B1",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "المكتبة · Library",
  "aim": "تتعلم 10 كلمات المكتبة وتستخدمهم في جُمل.",
  "words": [
   [
    "novel",
    ""
   ],
   [
    "librarian",
    ""
   ],
   [
    "magazine",
    ""
   ],
   [
    "dictionary",
    ""
   ],
   [
    "encyclopedia",
    ""
   ],
   [
    "bookmark",
    ""
   ],
   [
    "catalogue",
    ""
   ],
   [
    "silence",
    ""
   ],
   [
    "poem",
    ""
   ],
   [
    "author",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">novel</span> — ",
   "<span class=\"en\">librarian</span> — ",
   "<span class=\"en\">magazine</span> — ",
   "<span class=\"en\">dictionary</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 41,
  "uid": "v41",
  "slug": "supermarket",
  "topic": {
   "ar": "السوبر ماركت",
   "en": "Supermarket"
  },
  "level": "B1",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "السوبر ماركت · Supermarket",
  "aim": "تتعلم 10 كلمات السوبر ماركت وتستخدمهم في جُمل.",
  "words": [
   [
    "trolley",
    ""
   ],
   [
    "freezer",
    ""
   ],
   [
    "checkout",
    ""
   ],
   [
    "barcode",
    ""
   ],
   [
    "packet",
    ""
   ],
   [
    "bottle",
    ""
   ],
   [
    "carton",
    ""
   ],
   [
    "brand",
    ""
   ],
   [
    "till",
    ""
   ],
   [
    "shopfront",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">trolley</span> — ",
   "<span class=\"en\">freezer</span> — ",
   "<span class=\"en\">checkout</span> — ",
   "<span class=\"en\">barcode</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 42,
  "uid": "v42",
  "slug": "mall",
  "topic": {
   "ar": "المول",
   "en": "Mall"
  },
  "level": "B1",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "المول · Mall",
  "aim": "تتعلم 10 كلمات المول وتستخدمهم في جُمل.",
  "words": [
   [
    "escalator",
    ""
   ],
   [
    "boutique",
    ""
   ],
   [
    "mannequin",
    ""
   ],
   [
    "clearance",
    ""
   ],
   [
    "voucher",
    ""
   ],
   [
    "outlet",
    ""
   ],
   [
    "kiosk",
    ""
   ],
   [
    "perfume",
    ""
   ],
   [
    "sandals",
    ""
   ],
   [
    "handbag",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">escalator</span> — ",
   "<span class=\"en\">boutique</span> — ",
   "<span class=\"en\">mannequin</span> — ",
   "<span class=\"en\">clearance</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 43,
  "uid": "v43",
  "slug": "cafe",
  "topic": {
   "ar": "الكافيه",
   "en": "Cafe"
  },
  "level": "B1",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "الكافيه · Cafe",
  "aim": "تتعلم 10 كلمات الكافيه وتستخدمهم في جُمل.",
  "words": [
   [
    "espresso",
    ""
   ],
   [
    "latte",
    ""
   ],
   [
    "cappuccino",
    ""
   ],
   [
    "mug",
    ""
   ],
   [
    "saucer",
    ""
   ],
   [
    "straw",
    ""
   ],
   [
    "biscuit",
    ""
   ],
   [
    "teapot",
    ""
   ],
   [
    "barista",
    ""
   ],
   [
    "napkin",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">espresso</span> — ",
   "<span class=\"en\">latte</span> — ",
   "<span class=\"en\">cappuccino</span> — ",
   "<span class=\"en\">mug</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 44,
  "uid": "v44",
  "slug": "garage",
  "topic": {
   "ar": "الورشة",
   "en": "Garage"
  },
  "level": "B1",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "الورشة · Garage",
  "aim": "تتعلم 10 كلمات الورشة وتستخدمهم في جُمل.",
  "words": [
   [
    "mechanic",
    ""
   ],
   [
    "wrench",
    ""
   ],
   [
    "jack",
    ""
   ],
   [
    "bumper",
    ""
   ],
   [
    "exhaust",
    ""
   ],
   [
    "gearbox",
    ""
   ],
   [
    "clutch",
    ""
   ],
   [
    "spark",
    ""
   ],
   [
    "dashboard",
    ""
   ],
   [
    "seatbelt",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">mechanic</span> — ",
   "<span class=\"en\">wrench</span> — ",
   "<span class=\"en\">jack</span> — ",
   "<span class=\"en\">bumper</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 45,
  "uid": "v45",
  "slug": "shopping-online",
  "topic": {
   "ar": "الشراء أونلاين",
   "en": "Shopping online"
  },
  "level": "B1",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "الشراء أونلاين · Shopping online",
  "aim": "تتعلم 10 كلمات الشراء أونلاين وتستخدمهم في جُمل.",
  "words": [
   [
    "cart",
    ""
   ],
   [
    "parcel",
    ""
   ],
   [
    "tracking",
    ""
   ],
   [
    "courier",
    ""
   ],
   [
    "review",
    ""
   ],
   [
    "warranty",
    ""
   ],
   [
    "coupon",
    ""
   ],
   [
    "subscription",
    ""
   ],
   [
    "username",
    ""
   ],
   [
    "invoice",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">cart</span> — ",
   "<span class=\"en\">parcel</span> — ",
   "<span class=\"en\">tracking</span> — ",
   "<span class=\"en\">courier</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 46,
  "uid": "v46",
  "slug": "internet",
  "topic": {
   "ar": "الإنترنت",
   "en": "Internet"
  },
  "level": "B1",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "الإنترنت · Internet",
  "aim": "تتعلم 10 كلمات الإنترنت وتستخدمهم في جُمل.",
  "words": [
   [
    "website",
    ""
   ],
   [
    "link",
    ""
   ],
   [
    "attachment",
    ""
   ],
   [
    "inbox",
    ""
   ],
   [
    "spam",
    ""
   ],
   [
    "wifi",
    ""
   ],
   [
    "router",
    ""
   ],
   [
    "hotspot",
    ""
   ],
   [
    "bandwidth",
    ""
   ],
   [
    "cookie",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">website</span> — ",
   "<span class=\"en\">link</span> — ",
   "<span class=\"en\">attachment</span> — ",
   "<span class=\"en\">inbox</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 47,
  "uid": "v47",
  "slug": "social-media",
  "topic": {
   "ar": "السوشيال ميديا",
   "en": "Social media"
  },
  "level": "B1",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "السوشيال ميديا · Social media",
  "aim": "تتعلم 10 كلمات السوشيال ميديا وتستخدمهم في جُمل.",
  "words": [
   [
    "follower",
    ""
   ],
   [
    "hashtag",
    ""
   ],
   [
    "post",
    ""
   ],
   [
    "comment",
    ""
   ],
   [
    "story",
    ""
   ],
   [
    "livestream",
    ""
   ],
   [
    "influencer",
    ""
   ],
   [
    "viral",
    ""
   ],
   [
    "trend",
    ""
   ],
   [
    "caption",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">follower</span> — ",
   "<span class=\"en\">hashtag</span> — ",
   "<span class=\"en\">post</span> — ",
   "<span class=\"en\">comment</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 48,
  "uid": "v48",
  "slug": "banking",
  "topic": {
   "ar": "البنك",
   "en": "Banking"
  },
  "level": "B1",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "البنك · Banking",
  "aim": "تتعلم 10 كلمات البنك وتستخدمهم في جُمل.",
  "words": [
   [
    "withdraw",
    ""
   ],
   [
    "transfer",
    ""
   ],
   [
    "statement",
    ""
   ],
   [
    "overdraft",
    ""
   ],
   [
    "cheque",
    ""
   ],
   [
    "mortgage",
    ""
   ],
   [
    "currency",
    ""
   ],
   [
    "pin",
    ""
   ],
   [
    "teller",
    ""
   ],
   [
    "balance",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">withdraw</span> — ",
   "<span class=\"en\">transfer</span> — ",
   "<span class=\"en\">statement</span> — ",
   "<span class=\"en\">overdraft</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 49,
  "uid": "v49",
  "slug": "post-office",
  "topic": {
   "ar": "البريد",
   "en": "Post office"
  },
  "level": "B1",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "البريد · Post office",
  "aim": "تتعلم 10 كلمات البريد وتستخدمهم في جُمل.",
  "words": [
   [
    "stamp",
    ""
   ],
   [
    "envelope",
    ""
   ],
   [
    "postcard",
    ""
   ],
   [
    "registered",
    ""
   ],
   [
    "mailbox",
    ""
   ],
   [
    "postman",
    ""
   ],
   [
    "address",
    ""
   ],
   [
    "recipient",
    ""
   ],
   [
    "sender",
    ""
   ],
   [
    "postcode",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">stamp</span> — ",
   "<span class=\"en\">envelope</span> — ",
   "<span class=\"en\">postcard</span> — ",
   "<span class=\"en\">registered</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 50,
  "uid": "v50",
  "slug": "beach-holiday",
  "topic": {
   "ar": "المصيف",
   "en": "Beach holiday"
  },
  "level": "B1",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "المصيف · Beach holiday",
  "aim": "تتعلم 10 كلمات المصيف وتستخدمهم في جُمل.",
  "words": [
   [
    "sunscreen",
    ""
   ],
   [
    "lagoon",
    ""
   ],
   [
    "snorkel",
    ""
   ],
   [
    "kayak",
    ""
   ],
   [
    "surfboard",
    ""
   ],
   [
    "seaweed",
    ""
   ],
   [
    "pebble",
    ""
   ],
   [
    "tide",
    ""
   ],
   [
    "cliff",
    ""
   ],
   [
    "harbour",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">sunscreen</span> — ",
   "<span class=\"en\">lagoon</span> — ",
   "<span class=\"en\">snorkel</span> — ",
   "<span class=\"en\">kayak</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 51,
  "uid": "v51",
  "slug": "city-tourism",
  "topic": {
   "ar": "السياحة",
   "en": "City tourism"
  },
  "level": "B1",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "السياحة · City tourism",
  "aim": "تتعلم 10 كلمات السياحة وتستخدمهم في جُمل.",
  "words": [
   [
    "landmark",
    ""
   ],
   [
    "sightseeing",
    ""
   ],
   [
    "souvenir",
    ""
   ],
   [
    "museum",
    ""
   ],
   [
    "statue",
    ""
   ],
   [
    "viewpoint",
    ""
   ],
   [
    "exhibit",
    ""
   ],
   [
    "gallery",
    ""
   ],
   [
    "castle",
    ""
   ],
   [
    "palace",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">landmark</span> — ",
   "<span class=\"en\">sightseeing</span> — ",
   "<span class=\"en\">souvenir</span> — ",
   "<span class=\"en\">museum</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 52,
  "uid": "v52",
  "slug": "winter",
  "topic": {
   "ar": "الشتا",
   "en": "Winter"
  },
  "level": "B1",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "الشتا · Winter",
  "aim": "تتعلم 10 كلمات الشتا وتستخدمهم في جُمل.",
  "words": [
   [
    "snowflake",
    ""
   ],
   [
    "blizzard",
    ""
   ],
   [
    "frost",
    ""
   ],
   [
    "icicle",
    ""
   ],
   [
    "sled",
    ""
   ],
   [
    "snowman",
    ""
   ],
   [
    "thermos",
    ""
   ],
   [
    "heater",
    ""
   ],
   [
    "chimney",
    ""
   ],
   [
    "slippery",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">snowflake</span> — ",
   "<span class=\"en\">blizzard</span> — ",
   "<span class=\"en\">frost</span> — ",
   "<span class=\"en\">icicle</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 53,
  "uid": "v53",
  "slug": "garden-tools",
  "topic": {
   "ar": "أدوات الجنينة",
   "en": "Garden tools"
  },
  "level": "B1",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "أدوات الجنينة · Garden tools",
  "aim": "تتعلم 10 كلمات أدوات الجنينة وتستخدمهم في جُمل.",
  "words": [
   [
    "shovel",
    ""
   ],
   [
    "rake",
    ""
   ],
   [
    "wheelbarrow",
    ""
   ],
   [
    "trowel",
    ""
   ],
   [
    "greenhouse",
    ""
   ],
   [
    "compost",
    ""
   ],
   [
    "weed",
    ""
   ],
   [
    "seedling",
    ""
   ],
   [
    "sprinkler",
    ""
   ],
   [
    "lawnmower",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">shovel</span> — ",
   "<span class=\"en\">rake</span> — ",
   "<span class=\"en\">wheelbarrow</span> — ",
   "<span class=\"en\">trowel</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 54,
  "uid": "v54",
  "slug": "farm",
  "topic": {
   "ar": "الزراعة",
   "en": "Farm"
  },
  "level": "B1",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "الزراعة · Farm",
  "aim": "تتعلم 10 كلمات الزراعة وتستخدمهم في جُمل.",
  "words": [
   [
    "plough",
    ""
   ],
   [
    "irrigation",
    ""
   ],
   [
    "orchard",
    ""
   ],
   [
    "vineyard",
    ""
   ],
   [
    "stable",
    ""
   ],
   [
    "fodder",
    ""
   ],
   [
    "shepherd",
    ""
   ],
   [
    "flock",
    ""
   ],
   [
    "canal",
    ""
   ],
   [
    "sickle",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">plough</span> — ",
   "<span class=\"en\">irrigation</span> — ",
   "<span class=\"en\">orchard</span> — ",
   "<span class=\"en\">vineyard</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 55,
  "uid": "v55",
  "slug": "rural-life",
  "topic": {
   "ar": "الريف",
   "en": "Rural life"
  },
  "level": "B1",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "الريف · Rural life",
  "aim": "تتعلم 10 كلمات الريف وتستخدمهم في جُمل.",
  "words": [
   [
    "village",
    ""
   ],
   [
    "villager",
    ""
   ],
   [
    "cottage",
    ""
   ],
   [
    "windmill",
    ""
   ],
   [
    "haystack",
    ""
   ],
   [
    "farmhouse",
    ""
   ],
   [
    "riverbank",
    ""
   ],
   [
    "countryside",
    ""
   ],
   [
    "footpath",
    ""
   ],
   [
    "meadow",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">village</span> — ",
   "<span class=\"en\">villager</span> — ",
   "<span class=\"en\">cottage</span> — ",
   "<span class=\"en\">windmill</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 56,
  "uid": "v56",
  "slug": "professions",
  "topic": {
   "ar": "المهن",
   "en": "Professions"
  },
  "level": "B1",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "المهن · Professions",
  "aim": "تتعلم 10 كلمات المهن وتستخدمهم في جُمل.",
  "words": [
   [
    "lawyer",
    ""
   ],
   [
    "judge",
    ""
   ],
   [
    "accountant",
    ""
   ],
   [
    "surgeon",
    ""
   ],
   [
    "scientist",
    ""
   ],
   [
    "photographer",
    ""
   ],
   [
    "designer",
    ""
   ],
   [
    "programmer",
    ""
   ],
   [
    "architect",
    ""
   ],
   [
    "journalist",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">lawyer</span> — ",
   "<span class=\"en\">judge</span> — ",
   "<span class=\"en\">accountant</span> — ",
   "<span class=\"en\">surgeon</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 57,
  "uid": "v57",
  "slug": "office-tech",
  "topic": {
   "ar": "مكتب العمل",
   "en": "Office tech"
  },
  "level": "B1",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "مكتب العمل · Office tech",
  "aim": "تتعلم 10 كلمات مكتب العمل وتستخدمهم في جُمل.",
  "words": [
   [
    "spreadsheet",
    ""
   ],
   [
    "projector",
    ""
   ],
   [
    "stapler",
    ""
   ],
   [
    "paperclip",
    ""
   ],
   [
    "whiteboard",
    ""
   ],
   [
    "cubicle",
    ""
   ],
   [
    "memo",
    ""
   ],
   [
    "headset",
    ""
   ],
   [
    "shredder",
    ""
   ],
   [
    "photocopier",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">spreadsheet</span> — ",
   "<span class=\"en\">projector</span> — ",
   "<span class=\"en\">stapler</span> — ",
   "<span class=\"en\">paperclip</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 58,
  "uid": "v58",
  "slug": "sports",
  "topic": {
   "ar": "الرياضات",
   "en": "Sports"
  },
  "level": "B1",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "الرياضات · Sports",
  "aim": "تتعلم 10 كلمات الرياضات وتستخدمهم في جُمل.",
  "words": [
   [
    "tennis",
    ""
   ],
   [
    "racket",
    ""
   ],
   [
    "basketball",
    ""
   ],
   [
    "volleyball",
    ""
   ],
   [
    "athletics",
    ""
   ],
   [
    "relay",
    ""
   ],
   [
    "hurdle",
    ""
   ],
   [
    "javelin",
    ""
   ],
   [
    "gymnastics",
    ""
   ],
   [
    "rowing",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">tennis</span> — ",
   "<span class=\"en\">racket</span> — ",
   "<span class=\"en\">basketball</span> — ",
   "<span class=\"en\">volleyball</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 59,
  "uid": "v59",
  "slug": "music",
  "topic": {
   "ar": "الموسيقى",
   "en": "Music"
  },
  "level": "B1",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "الموسيقى · Music",
  "aim": "تتعلم 10 كلمات الموسيقى وتستخدمهم في جُمل.",
  "words": [
   [
    "guitar",
    ""
   ],
   [
    "piano",
    ""
   ],
   [
    "violin",
    ""
   ],
   [
    "drum",
    ""
   ],
   [
    "flute",
    ""
   ],
   [
    "melody",
    ""
   ],
   [
    "lyrics",
    ""
   ],
   [
    "chorus",
    ""
   ],
   [
    "concert",
    ""
   ],
   [
    "orchestra",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">guitar</span> — ",
   "<span class=\"en\">piano</span> — ",
   "<span class=\"en\">violin</span> — ",
   "<span class=\"en\">drum</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 60,
  "uid": "v60",
  "slug": "art",
  "topic": {
   "ar": "الفن",
   "en": "Art"
  },
  "level": "B1",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "الفن · Art",
  "aim": "تتعلم 10 كلمات الفن وتستخدمهم في جُمل.",
  "words": [
   [
    "sketch",
    ""
   ],
   [
    "canvas",
    ""
   ],
   [
    "brush",
    ""
   ],
   [
    "palette",
    ""
   ],
   [
    "sculpture",
    ""
   ],
   [
    "portrait",
    ""
   ],
   [
    "watercolour",
    ""
   ],
   [
    "easel",
    ""
   ],
   [
    "masterpiece",
    ""
   ],
   [
    "mural",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">sketch</span> — ",
   "<span class=\"en\">canvas</span> — ",
   "<span class=\"en\">brush</span> — ",
   "<span class=\"en\">palette</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 61,
  "uid": "v61",
  "slug": "theatre",
  "topic": {
   "ar": "المسرح",
   "en": "Theatre"
  },
  "level": "B1",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "المسرح · Theatre",
  "aim": "تتعلم 10 كلمات المسرح وتستخدمهم في جُمل.",
  "words": [
   [
    "stage",
    ""
   ],
   [
    "rehearsal",
    ""
   ],
   [
    "spotlight",
    ""
   ],
   [
    "applause",
    ""
   ],
   [
    "playwright",
    ""
   ],
   [
    "backstage",
    ""
   ],
   [
    "cast",
    ""
   ],
   [
    "intermission",
    ""
   ],
   [
    "monologue",
    ""
   ],
   [
    "prop",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">stage</span> — ",
   "<span class=\"en\">rehearsal</span> — ",
   "<span class=\"en\">spotlight</span> — ",
   "<span class=\"en\">applause</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 62,
  "uid": "v62",
  "slug": "home-repair",
  "topic": {
   "ar": "التصليحات",
   "en": "Home repair"
  },
  "level": "B1",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "التصليحات · Home repair",
  "aim": "تتعلم 10 كلمات التصليحات وتستخدمهم في جُمل.",
  "words": [
   [
    "screwdriver",
    ""
   ],
   [
    "hammer",
    ""
   ],
   [
    "pliers",
    ""
   ],
   [
    "nail",
    ""
   ],
   [
    "screw",
    ""
   ],
   [
    "drill",
    ""
   ],
   [
    "sandpaper",
    ""
   ],
   [
    "putty",
    ""
   ],
   [
    "glue",
    ""
   ],
   [
    "hinge",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">screwdriver</span> — ",
   "<span class=\"en\">hammer</span> — ",
   "<span class=\"en\">pliers</span> — ",
   "<span class=\"en\">nail</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 63,
  "uid": "v63",
  "slug": "spices",
  "topic": {
   "ar": "التوابل",
   "en": "Spices"
  },
  "level": "B1",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "التوابل · Spices",
  "aim": "تتعلم 10 كلمات التوابل وتستخدمهم في جُمل.",
  "words": [
   [
    "cinnamon",
    ""
   ],
   [
    "cumin",
    ""
   ],
   [
    "pepper",
    ""
   ],
   [
    "garlic",
    ""
   ],
   [
    "ginger",
    ""
   ],
   [
    "cardamom",
    ""
   ],
   [
    "cloves",
    ""
   ],
   [
    "mint",
    ""
   ],
   [
    "parsley",
    ""
   ],
   [
    "thyme",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">cinnamon</span> — ",
   "<span class=\"en\">cumin</span> — ",
   "<span class=\"en\">pepper</span> — ",
   "<span class=\"en\">garlic</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 64,
  "uid": "v64",
  "slug": "desserts",
  "topic": {
   "ar": "الحلويات",
   "en": "Desserts"
  },
  "level": "B1",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "الحلويات · Desserts",
  "aim": "تتعلم 10 كلمات الحلويات وتستخدمهم في جُمل.",
  "words": [
   [
    "pudding",
    ""
   ],
   [
    "chocolate",
    ""
   ],
   [
    "caramel",
    ""
   ],
   [
    "pastry",
    ""
   ],
   [
    "pancake",
    ""
   ],
   [
    "waffle",
    ""
   ],
   [
    "cheesecake",
    ""
   ],
   [
    "custard",
    ""
   ],
   [
    "jelly",
    ""
   ],
   [
    "brownie",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">pudding</span> — ",
   "<span class=\"en\">chocolate</span> — ",
   "<span class=\"en\">caramel</span> — ",
   "<span class=\"en\">pastry</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 65,
  "uid": "v65",
  "slug": "personality",
  "topic": {
   "ar": "الشخصية",
   "en": "Personality"
  },
  "level": "B1",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "الشخصية · Personality",
  "aim": "تتعلم 10 كلمات الشخصية وتستخدمهم في جُمل.",
  "words": [
   [
    "generous",
    ""
   ],
   [
    "stubborn",
    ""
   ],
   [
    "shy",
    ""
   ],
   [
    "cheerful",
    ""
   ],
   [
    "honest",
    ""
   ],
   [
    "polite",
    ""
   ],
   [
    "lazy",
    ""
   ],
   [
    "ambitious",
    ""
   ],
   [
    "patient",
    ""
   ],
   [
    "moody",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">generous</span> — ",
   "<span class=\"en\">stubborn</span> — ",
   "<span class=\"en\">shy</span> — ",
   "<span class=\"en\">cheerful</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 66,
  "uid": "v66",
  "slug": "friends",
  "topic": {
   "ar": "الصحاب",
   "en": "Friends"
  },
  "level": "B1",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "الصحاب · Friends",
  "aim": "تتعلم 10 كلمات الصحاب وتستخدمهم في جُمل.",
  "words": [
   [
    "friendship",
    ""
   ],
   [
    "trust",
    ""
   ],
   [
    "argument",
    ""
   ],
   [
    "apology",
    ""
   ],
   [
    "secret",
    ""
   ],
   [
    "favour",
    ""
   ],
   [
    "gossip",
    ""
   ],
   [
    "loyal",
    ""
   ],
   [
    "reunion",
    ""
   ],
   [
    "roommate",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">friendship</span> — ",
   "<span class=\"en\">trust</span> — ",
   "<span class=\"en\">argument</span> — ",
   "<span class=\"en\">apology</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 67,
  "uid": "v67",
  "slug": "pregnancy-and-babies",
  "topic": {
   "ar": "الأطفال",
   "en": "Pregnancy and babies"
  },
  "level": "B1",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "الأطفال · Pregnancy and babies",
  "aim": "تتعلم 10 كلمات الأطفال وتستخدمهم في جُمل.",
  "words": [
   [
    "pregnant",
    ""
   ],
   [
    "newborn",
    ""
   ],
   [
    "crib",
    ""
   ],
   [
    "nappy",
    ""
   ],
   [
    "pram",
    ""
   ],
   [
    "pacifier",
    ""
   ],
   [
    "teething",
    ""
   ],
   [
    "stroller",
    ""
   ],
   [
    "cradle",
    ""
   ],
   [
    "midwife",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">pregnant</span> — ",
   "<span class=\"en\">newborn</span> — ",
   "<span class=\"en\">crib</span> — ",
   "<span class=\"en\">nappy</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 68,
  "uid": "v68",
  "slug": "beauty",
  "topic": {
   "ar": "الجمال",
   "en": "Beauty"
  },
  "level": "B1",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "الجمال · Beauty",
  "aim": "تتعلم 10 كلمات الجمال وتستخدمهم في جُمل.",
  "words": [
   [
    "lipstick",
    ""
   ],
   [
    "mascara",
    ""
   ],
   [
    "moisturiser",
    ""
   ],
   [
    "hairdryer",
    ""
   ],
   [
    "tweezers",
    ""
   ],
   [
    "conditioner",
    ""
   ],
   [
    "hairspray",
    ""
   ],
   [
    "manicure",
    ""
   ],
   [
    "facial",
    ""
   ],
   [
    "blush",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">lipstick</span> — ",
   "<span class=\"en\">mascara</span> — ",
   "<span class=\"en\">moisturiser</span> — ",
   "<span class=\"en\">hairdryer</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 69,
  "uid": "v69",
  "slug": "dentist",
  "topic": {
   "ar": "دكتور الأسنان",
   "en": "Dentist"
  },
  "level": "B1",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "دكتور الأسنان · Dentist",
  "aim": "تتعلم 10 كلمات دكتور الأسنان وتستخدمهم في جُمل.",
  "words": [
   [
    "tooth",
    ""
   ],
   [
    "cavity",
    ""
   ],
   [
    "filling",
    ""
   ],
   [
    "braces",
    ""
   ],
   [
    "gum",
    ""
   ],
   [
    "toothache",
    ""
   ],
   [
    "extraction",
    ""
   ],
   [
    "floss",
    ""
   ],
   [
    "mouthwash",
    ""
   ],
   [
    "crown",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">tooth</span> — ",
   "<span class=\"en\">cavity</span> — ",
   "<span class=\"en\">filling</span> — ",
   "<span class=\"en\">braces</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 70,
  "uid": "v70",
  "slug": "eye-care",
  "topic": {
   "ar": "العيون",
   "en": "Eye care"
  },
  "level": "B1",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "العيون · Eye care",
  "aim": "تتعلم 10 كلمات العيون وتستخدمهم في جُمل.",
  "words": [
   [
    "glasses",
    ""
   ],
   [
    "lens",
    ""
   ],
   [
    "eyesight",
    ""
   ],
   [
    "blind",
    ""
   ],
   [
    "squint",
    ""
   ],
   [
    "eyedrops",
    ""
   ],
   [
    "optician",
    ""
   ],
   [
    "vision",
    ""
   ],
   [
    "cataract",
    ""
   ],
   [
    "tear",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">glasses</span> — ",
   "<span class=\"en\">lens</span> — ",
   "<span class=\"en\">eyesight</span> — ",
   "<span class=\"en\">blind</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 71,
  "uid": "v71",
  "slug": "religion-and-worship",
  "topic": {
   "ar": "العبادة",
   "en": "Religion and worship"
  },
  "level": "B1",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "العبادة · Religion and worship",
  "aim": "تتعلم 10 كلمات العبادة وتستخدمهم في جُمل.",
  "words": [
   [
    "mosque",
    ""
   ],
   [
    "prayer",
    ""
   ],
   [
    "fasting",
    ""
   ],
   [
    "pilgrimage",
    ""
   ],
   [
    "charity",
    ""
   ],
   [
    "minaret",
    ""
   ],
   [
    "sermon",
    ""
   ],
   [
    "church",
    ""
   ],
   [
    "monastery",
    ""
   ],
   [
    "sacred",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">mosque</span> — ",
   "<span class=\"en\">prayer</span> — ",
   "<span class=\"en\">fasting</span> — ",
   "<span class=\"en\">pilgrimage</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 72,
  "uid": "v72",
  "slug": "hobbies",
  "topic": {
   "ar": "الهوايات",
   "en": "Hobbies"
  },
  "level": "B1",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "الهوايات · Hobbies",
  "aim": "تتعلم 10 كلمات الهوايات وتستخدمهم في جُمل.",
  "words": [
   [
    "collecting",
    ""
   ],
   [
    "photography",
    ""
   ],
   [
    "crafts",
    ""
   ],
   [
    "embroidery",
    ""
   ],
   [
    "pottery",
    ""
   ],
   [
    "origami",
    ""
   ],
   [
    "calligraphy",
    ""
   ],
   [
    "birdwatching",
    ""
   ],
   [
    "diary",
    ""
   ],
   [
    "scrapbook",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">collecting</span> — ",
   "<span class=\"en\">photography</span> — ",
   "<span class=\"en\">crafts</span> — ",
   "<span class=\"en\">embroidery</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 73,
  "uid": "v73",
  "slug": "plumber",
  "topic": {
   "ar": "السباكة",
   "en": "Plumber"
  },
  "level": "B1",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "السباكة · Plumber",
  "aim": "تتعلم 10 كلمات السباكة وتستخدمهم في جُمل.",
  "words": [
   [
    "pipe",
    ""
   ],
   [
    "leak",
    ""
   ],
   [
    "faucet",
    ""
   ],
   [
    "drain",
    ""
   ],
   [
    "valve",
    ""
   ],
   [
    "plunger",
    ""
   ],
   [
    "blockage",
    ""
   ],
   [
    "overflow",
    ""
   ],
   [
    "pressure",
    ""
   ],
   [
    "joint",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">pipe</span> — ",
   "<span class=\"en\">leak</span> — ",
   "<span class=\"en\">faucet</span> — ",
   "<span class=\"en\">drain</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 74,
  "uid": "v74",
  "slug": "electricity",
  "topic": {
   "ar": "الكهربا",
   "en": "Electricity"
  },
  "level": "B1",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "الكهربا · Electricity",
  "aim": "تتعلم 10 كلمات الكهربا وتستخدمهم في جُمل.",
  "words": [
   [
    "socket",
    ""
   ],
   [
    "bulb",
    ""
   ],
   [
    "fuse",
    ""
   ],
   [
    "voltage",
    ""
   ],
   [
    "extension",
    ""
   ],
   [
    "breaker",
    ""
   ],
   [
    "meter",
    ""
   ],
   [
    "outage",
    ""
   ],
   [
    "electrician",
    ""
   ],
   [
    "switchboard",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">socket</span> — ",
   "<span class=\"en\">bulb</span> — ",
   "<span class=\"en\">fuse</span> — ",
   "<span class=\"en\">voltage</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 75,
  "uid": "v75",
  "slug": "camping",
  "topic": {
   "ar": "التخييم",
   "en": "Camping"
  },
  "level": "B2",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "التخييم · Camping",
  "aim": "تتعلم 10 كلمات التخييم وتستخدمهم في جُمل.",
  "words": [
   [
    "campfire",
    ""
   ],
   [
    "marshmallow",
    ""
   ],
   [
    "hammock",
    ""
   ],
   [
    "pegs",
    ""
   ],
   [
    "canteen",
    ""
   ],
   [
    "binoculars",
    ""
   ],
   [
    "waterproof",
    ""
   ],
   [
    "stream",
    ""
   ],
   [
    "torch",
    ""
   ],
   [
    "tarp",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">campfire</span> — ",
   "<span class=\"en\">marshmallow</span> — ",
   "<span class=\"en\">hammock</span> — ",
   "<span class=\"en\">pegs</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 76,
  "uid": "v76",
  "slug": "hotel-booking",
  "topic": {
   "ar": "حجز الفندق",
   "en": "Hotel booking"
  },
  "level": "B2",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "حجز الفندق · Hotel booking",
  "aim": "تتعلم 10 كلمات حجز الفندق وتستخدمهم في جُمل.",
  "words": [
   [
    "double",
    ""
   ],
   [
    "suite",
    ""
   ],
   [
    "complaint",
    ""
   ],
   [
    "minibar",
    ""
   ],
   [
    "concierge",
    ""
   ],
   [
    "vacancy",
    ""
   ],
   [
    "brochure",
    ""
   ],
   [
    "amenities",
    ""
   ],
   [
    "keycard",
    ""
   ],
   [
    "shuttle",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">double</span> — ",
   "<span class=\"en\">suite</span> — ",
   "<span class=\"en\">complaint</span> — ",
   "<span class=\"en\">minibar</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 77,
  "uid": "v77",
  "slug": "car-trip",
  "topic": {
   "ar": "السفر بالعربية",
   "en": "Car trip"
  },
  "level": "B2",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "السفر بالعربية · Car trip",
  "aim": "تتعلم 10 كلمات السفر بالعربية وتستخدمهم في جُمل.",
  "words": [
   [
    "highway",
    ""
   ],
   [
    "toll",
    ""
   ],
   [
    "roadworks",
    ""
   ],
   [
    "detour",
    ""
   ],
   [
    "breakdown",
    ""
   ],
   [
    "passenger",
    ""
   ],
   [
    "mileage",
    ""
   ],
   [
    "overtake",
    ""
   ],
   [
    "satnav",
    ""
   ],
   [
    "tailgate",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">highway</span> — ",
   "<span class=\"en\">toll</span> — ",
   "<span class=\"en\">roadworks</span> — ",
   "<span class=\"en\">detour</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 78,
  "uid": "v78",
  "slug": "transport-hub",
  "topic": {
   "ar": "المحطة",
   "en": "Transport hub"
  },
  "level": "B2",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "المحطة · Transport hub",
  "aim": "تتعلم 10 كلمات المحطة وتستخدمهم في جُمل.",
  "words": [
   [
    "commuter",
    ""
   ],
   [
    "subway",
    ""
   ],
   [
    "tram",
    ""
   ],
   [
    "ferry",
    ""
   ],
   [
    "conductor",
    ""
   ],
   [
    "carriage",
    ""
   ],
   [
    "route",
    ""
   ],
   [
    "timetable",
    ""
   ],
   [
    "interchange",
    ""
   ],
   [
    "turnstile",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">commuter</span> — ",
   "<span class=\"en\">subway</span> — ",
   "<span class=\"en\">tram</span> — ",
   "<span class=\"en\">ferry</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 79,
  "uid": "v79",
  "slug": "government-office",
  "topic": {
   "ar": "المصلحة",
   "en": "Government office"
  },
  "level": "B2",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "المصلحة · Government office",
  "aim": "تتعلم 10 كلمات المصلحة وتستخدمهم في جُمل.",
  "words": [
   [
    "permit",
    ""
   ],
   [
    "license",
    ""
   ],
   [
    "clerk",
    ""
   ],
   [
    "fee",
    ""
   ],
   [
    "certificate",
    ""
   ],
   [
    "document",
    ""
   ],
   [
    "official",
    ""
   ],
   [
    "renewal",
    ""
   ],
   [
    "notary",
    ""
   ],
   [
    "registry",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">permit</span> — ",
   "<span class=\"en\">license</span> — ",
   "<span class=\"en\">clerk</span> — ",
   "<span class=\"en\">fee</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 80,
  "uid": "v80",
  "slug": "directions",
  "topic": {
   "ar": "الاتجاهات",
   "en": "Directions"
  },
  "level": "B2",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "الاتجاهات · Directions",
  "aim": "تتعلم 10 كلمات الاتجاهات وتستخدمهم في جُمل.",
  "words": [
   [
    "straight",
    ""
   ],
   [
    "beside",
    ""
   ],
   [
    "junction",
    ""
   ],
   [
    "distance",
    ""
   ],
   [
    "north",
    ""
   ],
   [
    "south",
    ""
   ],
   [
    "east",
    ""
   ],
   [
    "west",
    ""
   ],
   [
    "roundabout",
    ""
   ],
   [
    "signpost",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">straight</span> — ",
   "<span class=\"en\">beside</span> — ",
   "<span class=\"en\">junction</span> — ",
   "<span class=\"en\">distance</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 81,
  "uid": "v81",
  "slug": "market",
  "topic": {
   "ar": "السوق",
   "en": "Market"
  },
  "level": "B2",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "السوق · Market",
  "aim": "تتعلم 10 كلمات السوق وتستخدمهم في جُمل.",
  "words": [
   [
    "butcher",
    ""
   ],
   [
    "fishmonger",
    ""
   ],
   [
    "greengrocer",
    ""
   ],
   [
    "grocer",
    ""
   ],
   [
    "dairy",
    ""
   ],
   [
    "crate",
    ""
   ],
   [
    "sack",
    ""
   ],
   [
    "bargaining",
    ""
   ],
   [
    "hawker",
    ""
   ],
   [
    "awning",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">butcher</span> — ",
   "<span class=\"en\">fishmonger</span> — ",
   "<span class=\"en\">greengrocer</span> — ",
   "<span class=\"en\">grocer</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 82,
  "uid": "v82",
  "slug": "accessories",
  "topic": {
   "ar": "الإكسسوارات",
   "en": "Accessories"
  },
  "level": "B2",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "الإكسسوارات · Accessories",
  "aim": "تتعلم 10 كلمات الإكسسوارات وتستخدمهم في جُمل.",
  "words": [
   [
    "necklace",
    ""
   ],
   [
    "bracelet",
    ""
   ],
   [
    "earrings",
    ""
   ],
   [
    "brooch",
    ""
   ],
   [
    "hairpin",
    ""
   ],
   [
    "cufflinks",
    ""
   ],
   [
    "purse",
    ""
   ],
   [
    "wallet",
    ""
   ],
   [
    "belt",
    ""
   ],
   [
    "bangle",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">necklace</span> — ",
   "<span class=\"en\">bracelet</span> — ",
   "<span class=\"en\">earrings</span> — ",
   "<span class=\"en\">brooch</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 83,
  "uid": "v83",
  "slug": "street-food",
  "topic": {
   "ar": "أكل الشارع",
   "en": "Street food"
  },
  "level": "B2",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "أكل الشارع · Street food",
  "aim": "تتعلم 10 كلمات أكل الشارع وتستخدمهم في جُمل.",
  "words": [
   [
    "falafel",
    ""
   ],
   [
    "kebab",
    ""
   ],
   [
    "shawarma",
    ""
   ],
   [
    "kushari",
    ""
   ],
   [
    "skewer",
    ""
   ],
   [
    "pickles",
    ""
   ],
   [
    "tahini",
    ""
   ],
   [
    "flatbread",
    ""
   ],
   [
    "griddle",
    ""
   ],
   [
    "foodcart",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">falafel</span> — ",
   "<span class=\"en\">kebab</span> — ",
   "<span class=\"en\">shawarma</span> — ",
   "<span class=\"en\">kushari</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 84,
  "uid": "v84",
  "slug": "fitness",
  "topic": {
   "ar": "اللياقة",
   "en": "Fitness"
  },
  "level": "B2",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "اللياقة · Fitness",
  "aim": "تتعلم 10 كلمات اللياقة وتستخدمهم في جُمل.",
  "words": [
   [
    "squat",
    ""
   ],
   [
    "plank",
    ""
   ],
   [
    "cardio",
    ""
   ],
   [
    "dumbbell",
    ""
   ],
   [
    "stamina",
    ""
   ],
   [
    "sprint",
    ""
   ],
   [
    "marathon",
    ""
   ],
   [
    "calories",
    ""
   ],
   [
    "agility",
    ""
   ],
   [
    "pushup",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">squat</span> — ",
   "<span class=\"en\">plank</span> — ",
   "<span class=\"en\">cardio</span> — ",
   "<span class=\"en\">dumbbell</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 85,
  "uid": "v85",
  "slug": "job-hunting",
  "topic": {
   "ar": "دور على شغل",
   "en": "Job hunting"
  },
  "level": "B2",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "دور على شغل · Job hunting",
  "aim": "تتعلم 10 كلمات دور على شغل وتستخدمهم في جُمل.",
  "words": [
   [
    "resume",
    ""
   ],
   [
    "candidate",
    ""
   ],
   [
    "probation",
    ""
   ],
   [
    "promotion",
    ""
   ],
   [
    "resignation",
    ""
   ],
   [
    "reference",
    ""
   ],
   [
    "internship",
    ""
   ],
   [
    "freelance",
    ""
   ],
   [
    "benefits",
    ""
   ],
   [
    "recruiter",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">resume</span> — ",
   "<span class=\"en\">candidate</span> — ",
   "<span class=\"en\">probation</span> — ",
   "<span class=\"en\">promotion</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 86,
  "uid": "v86",
  "slug": "investing",
  "topic": {
   "ar": "الاستثمار",
   "en": "Investing"
  },
  "level": "B2",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "الاستثمار · Investing",
  "aim": "تتعلم 10 كلمات الاستثمار وتستخدمهم في جُمل.",
  "words": [
   [
    "inflation",
    ""
   ],
   [
    "pension",
    ""
   ],
   [
    "investment",
    ""
   ],
   [
    "dividend",
    ""
   ],
   [
    "bankrupt",
    ""
   ],
   [
    "asset",
    ""
   ],
   [
    "liability",
    ""
   ],
   [
    "deduction",
    ""
   ],
   [
    "equity",
    ""
   ],
   [
    "portfolio",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">inflation</span> — ",
   "<span class=\"en\">pension</span> — ",
   "<span class=\"en\">investment</span> — ",
   "<span class=\"en\">dividend</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 87,
  "uid": "v87",
  "slug": "elderly-care",
  "topic": {
   "ar": "كبار السن",
   "en": "Elderly care"
  },
  "level": "B2",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "كبار السن · Elderly care",
  "aim": "تتعلم 10 كلمات كبار السن وتستخدمهم في جُمل.",
  "words": [
   [
    "retirement",
    ""
   ],
   [
    "dentures",
    ""
   ],
   [
    "carer",
    ""
   ],
   [
    "arthritis",
    ""
   ],
   [
    "wrinkles",
    ""
   ],
   [
    "senior",
    ""
   ],
   [
    "grandparent",
    ""
   ],
   [
    "wisdom",
    ""
   ],
   [
    "nursing",
    ""
   ],
   [
    "walker",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">retirement</span> — ",
   "<span class=\"en\">dentures</span> — ",
   "<span class=\"en\">carer</span> — ",
   "<span class=\"en\">arthritis</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 88,
  "uid": "v88",
  "slug": "haggling",
  "topic": {
   "ar": "الفصال",
   "en": "Haggling"
  },
  "level": "B2",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "الفصال · Haggling",
  "aim": "تتعلم 10 كلمات الفصال وتستخدمهم في جُمل.",
  "words": [
   [
    "bargain",
    ""
   ],
   [
    "haggle",
    ""
   ],
   [
    "antique",
    ""
   ],
   [
    "bazaar",
    ""
   ],
   [
    "craft",
    ""
   ],
   [
    "flea",
    ""
   ],
   [
    "pawnshop",
    ""
   ],
   [
    "refurbished",
    ""
   ],
   [
    "counterfeit",
    ""
   ],
   [
    "stall",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">bargain</span> — ",
   "<span class=\"en\">haggle</span> — ",
   "<span class=\"en\">antique</span> — ",
   "<span class=\"en\">bazaar</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 89,
  "uid": "v89",
  "slug": "travel-documents",
  "topic": {
   "ar": "ورق السفر",
   "en": "Travel documents"
  },
  "level": "B2",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "ورق السفر · Travel documents",
  "aim": "تتعلم 10 كلمات ورق السفر وتستخدمهم في جُمل.",
  "words": [
   [
    "visa",
    ""
   ],
   [
    "itinerary",
    ""
   ],
   [
    "immigration",
    ""
   ],
   [
    "declaration",
    ""
   ],
   [
    "embassy",
    ""
   ],
   [
    "consulate",
    ""
   ],
   [
    "residence",
    ""
   ],
   [
    "transit",
    ""
   ],
   [
    "overstay",
    ""
   ],
   [
    "seal",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">visa</span> — ",
   "<span class=\"en\">itinerary</span> — ",
   "<span class=\"en\">immigration</span> — ",
   "<span class=\"en\">declaration</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 90,
  "uid": "v90",
  "slug": "nature-walk",
  "topic": {
   "ar": "الطبيعة",
   "en": "Nature walk"
  },
  "level": "B2",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "الطبيعة · Nature walk",
  "aim": "تتعلم 10 كلمات الطبيعة وتستخدمهم في جُمل.",
  "words": [
   [
    "pond",
    ""
   ],
   [
    "waterfall",
    ""
   ],
   [
    "cave",
    ""
   ],
   [
    "moss",
    ""
   ],
   [
    "acorn",
    ""
   ],
   [
    "mushroom",
    ""
   ],
   [
    "thorn",
    ""
   ],
   [
    "wildflower",
    ""
   ],
   [
    "fern",
    ""
   ],
   [
    "bush",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">pond</span> — ",
   "<span class=\"en\">waterfall</span> — ",
   "<span class=\"en\">cave</span> — ",
   "<span class=\"en\">moss</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 91,
  "uid": "v91",
  "slug": "games",
  "topic": {
   "ar": "الألعاب",
   "en": "Games"
  },
  "level": "B2",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "الألعاب · Games",
  "aim": "تتعلم 10 كلمات الألعاب وتستخدمهم في جُمل.",
  "words": [
   [
    "dice",
    ""
   ],
   [
    "trophy",
    ""
   ],
   [
    "scoreboard",
    ""
   ],
   [
    "riddle",
    ""
   ],
   [
    "quiz",
    ""
   ],
   [
    "joystick",
    ""
   ],
   [
    "multiplayer",
    ""
   ],
   [
    "tournament",
    ""
   ],
   [
    "pawn",
    ""
   ],
   [
    "console",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">dice</span> — ",
   "<span class=\"en\">trophy</span> — ",
   "<span class=\"en\">scoreboard</span> — ",
   "<span class=\"en\">riddle</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 92,
  "uid": "v92",
  "slug": "behind-the-film",
  "topic": {
   "ar": "كواليس الفيلم",
   "en": "Behind the film"
  },
  "level": "B2",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "كواليس الفيلم · Behind the film",
  "aim": "تتعلم 10 كلمات كواليس الفيلم وتستخدمهم في جُمل.",
  "words": [
   [
    "screenplay",
    ""
   ],
   [
    "soundtrack",
    ""
   ],
   [
    "premiere",
    ""
   ],
   [
    "thriller",
    ""
   ],
   [
    "documentary",
    ""
   ],
   [
    "animation",
    ""
   ],
   [
    "cameo",
    ""
   ],
   [
    "producer",
    ""
   ],
   [
    "editing",
    ""
   ],
   [
    "casting",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">screenplay</span> — ",
   "<span class=\"en\">soundtrack</span> — ",
   "<span class=\"en\">premiere</span> — ",
   "<span class=\"en\">thriller</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 93,
  "uid": "v93",
  "slug": "cleaning-products",
  "topic": {
   "ar": "مواد التنظيف",
   "en": "Cleaning products"
  },
  "level": "B2",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "مواد التنظيف · Cleaning products",
  "aim": "تتعلم 10 كلمات مواد التنظيف وتستخدمهم في جُمل.",
  "words": [
   [
    "bleach",
    ""
   ],
   [
    "disinfectant",
    ""
   ],
   [
    "wipes",
    ""
   ],
   [
    "mop",
    ""
   ],
   [
    "sponge",
    ""
   ],
   [
    "scouring",
    ""
   ],
   [
    "broom",
    ""
   ],
   [
    "spray",
    ""
   ],
   [
    "polish",
    ""
   ],
   [
    "grime",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">bleach</span> — ",
   "<span class=\"en\">disinfectant</span> — ",
   "<span class=\"en\">wipes</span> — ",
   "<span class=\"en\">mop</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 94,
  "uid": "v94",
  "slug": "pets",
  "topic": {
   "ar": "الحيوانات الأليفة",
   "en": "Pets"
  },
  "level": "B2",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "الحيوانات الأليفة · Pets",
  "aim": "تتعلم 10 كلمات الحيوانات الأليفة وتستخدمهم في جُمل.",
  "words": [
   [
    "leash",
    ""
   ],
   [
    "kennel",
    ""
   ],
   [
    "aquarium",
    ""
   ],
   [
    "hamster",
    ""
   ],
   [
    "goldfish",
    ""
   ],
   [
    "paw",
    ""
   ],
   [
    "whisker",
    ""
   ],
   [
    "litter",
    ""
   ],
   [
    "fur",
    ""
   ],
   [
    "bowl",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">leash</span> — ",
   "<span class=\"en\">kennel</span> — ",
   "<span class=\"en\">aquarium</span> — ",
   "<span class=\"en\">hamster</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 95,
  "uid": "v95",
  "slug": "calling-for-help",
  "topic": {
   "ar": "طلب النجدة",
   "en": "Calling for help"
  },
  "level": "B2",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "طلب النجدة · Calling for help",
  "aim": "تتعلم 10 كلمات طلب النجدة وتستخدمهم في جُمل.",
  "words": [
   [
    "dispatcher",
    ""
   ],
   [
    "caller",
    ""
   ],
   [
    "triage",
    ""
   ],
   [
    "hazard",
    ""
   ],
   [
    "operator",
    ""
   ],
   [
    "incident",
    ""
   ],
   [
    "response",
    ""
   ],
   [
    "priority",
    ""
   ],
   [
    "alert",
    ""
   ],
   [
    "backup",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">dispatcher</span> — ",
   "<span class=\"en\">caller</span> — ",
   "<span class=\"en\">triage</span> — ",
   "<span class=\"en\">hazard</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 96,
  "uid": "v96",
  "slug": "insurance",
  "topic": {
   "ar": "التأمين",
   "en": "Insurance"
  },
  "level": "B2",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "التأمين · Insurance",
  "aim": "تتعلم 10 كلمات التأمين وتستخدمهم في جُمل.",
  "words": [
   [
    "policy",
    ""
   ],
   [
    "premium",
    ""
   ],
   [
    "claim",
    ""
   ],
   [
    "coverage",
    ""
   ],
   [
    "deductible",
    ""
   ],
   [
    "broker",
    ""
   ],
   [
    "quote",
    ""
   ],
   [
    "excess",
    ""
   ],
   [
    "underwrite",
    ""
   ],
   [
    "instalment",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">policy</span> — ",
   "<span class=\"en\">premium</span> — ",
   "<span class=\"en\">claim</span> — ",
   "<span class=\"en\">coverage</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 97,
  "uid": "v97",
  "slug": "advertising",
  "topic": {
   "ar": "الإعلان",
   "en": "Advertising"
  },
  "level": "B2",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "الإعلان · Advertising",
  "aim": "تتعلم 10 كلمات الإعلان وتستخدمهم في جُمل.",
  "words": [
   [
    "billboard",
    ""
   ],
   [
    "slogan",
    ""
   ],
   [
    "logo",
    ""
   ],
   [
    "jingle",
    ""
   ],
   [
    "sponsor",
    ""
   ],
   [
    "audience",
    ""
   ],
   [
    "commercial",
    ""
   ],
   [
    "flyer",
    ""
   ],
   [
    "poster",
    ""
   ],
   [
    "banner",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">billboard</span> — ",
   "<span class=\"en\">slogan</span> — ",
   "<span class=\"en\">logo</span> — ",
   "<span class=\"en\">jingle</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 98,
  "uid": "v98",
  "slug": "meetings",
  "topic": {
   "ar": "الاجتماعات",
   "en": "Meetings"
  },
  "level": "B2",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "الاجتماعات · Meetings",
  "aim": "تتعلم 10 كلمات الاجتماعات وتستخدمهم في جُمل.",
  "words": [
   [
    "agenda",
    ""
   ],
   [
    "proposal",
    ""
   ],
   [
    "presentation",
    ""
   ],
   [
    "chairperson",
    ""
   ],
   [
    "attendee",
    ""
   ],
   [
    "adjourn",
    ""
   ],
   [
    "postpone",
    ""
   ],
   [
    "brainstorm",
    ""
   ],
   [
    "deliverable",
    ""
   ],
   [
    "milestone",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">agenda</span> — ",
   "<span class=\"en\">proposal</span> — ",
   "<span class=\"en\">presentation</span> — ",
   "<span class=\"en\">chairperson</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 99,
  "uid": "v99",
  "slug": "business",
  "topic": {
   "ar": "التجارة",
   "en": "Business"
  },
  "level": "B2",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "التجارة · Business",
  "aim": "تتعلم 10 كلمات التجارة وتستخدمهم في جُمل.",
  "words": [
   [
    "customer",
    ""
   ],
   [
    "supplier",
    ""
   ],
   [
    "profit",
    ""
   ],
   [
    "loss",
    ""
   ],
   [
    "revenue",
    ""
   ],
   [
    "shareholder",
    ""
   ],
   [
    "merger",
    ""
   ],
   [
    "startup",
    ""
   ],
   [
    "franchise",
    ""
   ],
   [
    "inventory",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">customer</span> — ",
   "<span class=\"en\">supplier</span> — ",
   "<span class=\"en\">profit</span> — ",
   "<span class=\"en\">loss</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 100,
  "uid": "v100",
  "slug": "law-and-rights",
  "topic": {
   "ar": "القانون والحقوق",
   "en": "Law and rights"
  },
  "level": "B2",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "القانون والحقوق · Law and rights",
  "aim": "تتعلم 10 كلمات القانون والحقوق وتستخدمهم في جُمل.",
  "words": [
   [
    "court",
    ""
   ],
   [
    "lawsuit",
    ""
   ],
   [
    "verdict",
    ""
   ],
   [
    "defendant",
    ""
   ],
   [
    "plaintiff",
    ""
   ],
   [
    "jury",
    ""
   ],
   [
    "evidence",
    ""
   ],
   [
    "appeal",
    ""
   ],
   [
    "parole",
    ""
   ],
   [
    "copyright",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">court</span> — ",
   "<span class=\"en\">lawsuit</span> — ",
   "<span class=\"en\">verdict</span> — ",
   "<span class=\"en\">defendant</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 101,
  "uid": "v101",
  "slug": "politics-basics",
  "topic": {
   "ar": "السياسة",
   "en": "Politics basics"
  },
  "level": "B2",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "السياسة · Politics basics",
  "aim": "تتعلم 10 كلمات السياسة وتستخدمهم في جُمل.",
  "words": [
   [
    "election",
    ""
   ],
   [
    "parliament",
    ""
   ],
   [
    "minister",
    ""
   ],
   [
    "campaign",
    ""
   ],
   [
    "ballot",
    ""
   ],
   [
    "referendum",
    ""
   ],
   [
    "debate",
    ""
   ],
   [
    "coalition",
    ""
   ],
   [
    "constitution",
    ""
   ],
   [
    "democracy",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">election</span> — ",
   "<span class=\"en\">parliament</span> — ",
   "<span class=\"en\">minister</span> — ",
   "<span class=\"en\">campaign</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 102,
  "uid": "v102",
  "slug": "news",
  "topic": {
   "ar": "الأخبار",
   "en": "News"
  },
  "level": "B2",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "الأخبار · News",
  "aim": "تتعلم 10 كلمات الأخبار وتستخدمهم في جُمل.",
  "words": [
   [
    "headline",
    ""
   ],
   [
    "reporter",
    ""
   ],
   [
    "editorial",
    ""
   ],
   [
    "broadcast",
    ""
   ],
   [
    "correspondent",
    ""
   ],
   [
    "rumour",
    ""
   ],
   [
    "scandal",
    ""
   ],
   [
    "survey",
    ""
   ],
   [
    "statistics",
    ""
   ],
   [
    "poll",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">headline</span> — ",
   "<span class=\"en\">reporter</span> — ",
   "<span class=\"en\">editorial</span> — ",
   "<span class=\"en\">broadcast</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 103,
  "uid": "v103",
  "slug": "environment",
  "topic": {
   "ar": "البيئة",
   "en": "Environment"
  },
  "level": "B2",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "البيئة · Environment",
  "aim": "تتعلم 10 كلمات البيئة وتستخدمهم في جُمل.",
  "words": [
   [
    "pollution",
    ""
   ],
   [
    "recycling",
    ""
   ],
   [
    "landfill",
    ""
   ],
   [
    "emissions",
    ""
   ],
   [
    "renewable",
    ""
   ],
   [
    "solar",
    ""
   ],
   [
    "deforestation",
    ""
   ],
   [
    "wildlife",
    ""
   ],
   [
    "habitat",
    ""
   ],
   [
    "endangered",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">pollution</span> — ",
   "<span class=\"en\">recycling</span> — ",
   "<span class=\"en\">landfill</span> — ",
   "<span class=\"en\">emissions</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 104,
  "uid": "v104",
  "slug": "science",
  "topic": {
   "ar": "العلوم",
   "en": "Science"
  },
  "level": "B2",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "العلوم · Science",
  "aim": "تتعلم 10 كلمات العلوم وتستخدمهم في جُمل.",
  "words": [
   [
    "experiment",
    ""
   ],
   [
    "laboratory",
    ""
   ],
   [
    "microscope",
    ""
   ],
   [
    "hypothesis",
    ""
   ],
   [
    "chemical",
    ""
   ],
   [
    "molecule",
    ""
   ],
   [
    "atom",
    ""
   ],
   [
    "gravity",
    ""
   ],
   [
    "telescope",
    ""
   ],
   [
    "planet",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">experiment</span> — ",
   "<span class=\"en\">laboratory</span> — ",
   "<span class=\"en\">microscope</span> — ",
   "<span class=\"en\">hypothesis</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 105,
  "uid": "v105",
  "slug": "space",
  "topic": {
   "ar": "الفضاء",
   "en": "Space"
  },
  "level": "B2",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "الفضاء · Space",
  "aim": "تتعلم 10 كلمات الفضاء وتستخدمهم في جُمل.",
  "words": [
   [
    "astronaut",
    ""
   ],
   [
    "rocket",
    ""
   ],
   [
    "satellite",
    ""
   ],
   [
    "spacecraft",
    ""
   ],
   [
    "meteor",
    ""
   ],
   [
    "comet",
    ""
   ],
   [
    "asteroid",
    ""
   ],
   [
    "mission",
    ""
   ],
   [
    "cosmos",
    ""
   ],
   [
    "eclipse",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">astronaut</span> — ",
   "<span class=\"en\">rocket</span> — ",
   "<span class=\"en\">satellite</span> — ",
   "<span class=\"en\">spacecraft</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 106,
  "uid": "v106",
  "slug": "mental-health",
  "topic": {
   "ar": "الصحة النفسية",
   "en": "Mental health"
  },
  "level": "B2",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "الصحة النفسية · Mental health",
  "aim": "تتعلم 10 كلمات الصحة النفسية وتستخدمهم في جُمل.",
  "words": [
   [
    "anxiety",
    ""
   ],
   [
    "stress",
    ""
   ],
   [
    "depression",
    ""
   ],
   [
    "counsellor",
    ""
   ],
   [
    "mindfulness",
    ""
   ],
   [
    "insomnia",
    ""
   ],
   [
    "burnout",
    ""
   ],
   [
    "relaxation",
    ""
   ],
   [
    "panic",
    ""
   ],
   [
    "mood",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">anxiety</span> — ",
   "<span class=\"en\">stress</span> — ",
   "<span class=\"en\">depression</span> — ",
   "<span class=\"en\">counsellor</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 107,
  "uid": "v107",
  "slug": "books",
  "topic": {
   "ar": "الكتب",
   "en": "Books"
  },
  "level": "B2",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "الكتب · Books",
  "aim": "تتعلم 10 كلمات الكتب وتستخدمهم في جُمل.",
  "words": [
   [
    "chapter",
    ""
   ],
   [
    "plot",
    ""
   ],
   [
    "character",
    ""
   ],
   [
    "sequel",
    ""
   ],
   [
    "bestseller",
    ""
   ],
   [
    "paperback",
    ""
   ],
   [
    "hardcover",
    ""
   ],
   [
    "blurb",
    ""
   ],
   [
    "publisher",
    ""
   ],
   [
    "editor",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">chapter</span> — ",
   "<span class=\"en\">plot</span> — ",
   "<span class=\"en\">character</span> — ",
   "<span class=\"en\">sequel</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 108,
  "uid": "v108",
  "slug": "writing",
  "topic": {
   "ar": "الكتابة",
   "en": "Writing"
  },
  "level": "B2",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "الكتابة · Writing",
  "aim": "تتعلم 10 كلمات الكتابة وتستخدمهم في جُمل.",
  "words": [
   [
    "paragraph",
    ""
   ],
   [
    "punctuation",
    ""
   ],
   [
    "draft",
    ""
   ],
   [
    "proofread",
    ""
   ],
   [
    "summary",
    ""
   ],
   [
    "conclusion",
    ""
   ],
   [
    "thesis",
    ""
   ],
   [
    "quotation",
    ""
   ],
   [
    "footnote",
    ""
   ],
   [
    "outline",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">paragraph</span> — ",
   "<span class=\"en\">punctuation</span> — ",
   "<span class=\"en\">draft</span> — ",
   "<span class=\"en\">proofread</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 109,
  "uid": "v109",
  "slug": "languages",
  "topic": {
   "ar": "اللغات",
   "en": "Languages"
  },
  "level": "B2",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "اللغات · Languages",
  "aim": "تتعلم 10 كلمات اللغات وتستخدمهم في جُمل.",
  "words": [
   [
    "accent",
    ""
   ],
   [
    "fluent",
    ""
   ],
   [
    "translation",
    ""
   ],
   [
    "interpreter",
    ""
   ],
   [
    "dialect",
    ""
   ],
   [
    "pronunciation",
    ""
   ],
   [
    "slang",
    ""
   ],
   [
    "idiom",
    ""
   ],
   [
    "bilingual",
    ""
   ],
   [
    "alphabet",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">accent</span> — ",
   "<span class=\"en\">fluent</span> — ",
   "<span class=\"en\">translation</span> — ",
   "<span class=\"en\">interpreter</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 110,
  "uid": "v110",
  "slug": "academic-study",
  "topic": {
   "ar": "الدراسة الأكاديمية",
   "en": "Academic study"
  },
  "level": "B2",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "الدراسة الأكاديمية · Academic study",
  "aim": "تتعلم 10 كلمات الدراسة الأكاديمية وتستخدمهم في جُمل.",
  "words": [
   [
    "curriculum",
    ""
   ],
   [
    "syllabus",
    ""
   ],
   [
    "seminar",
    ""
   ],
   [
    "dissertation",
    ""
   ],
   [
    "plagiarism",
    ""
   ],
   [
    "citation",
    ""
   ],
   [
    "tutor",
    ""
   ],
   [
    "mentor",
    ""
   ],
   [
    "diploma",
    ""
   ],
   [
    "academic",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">curriculum</span> — ",
   "<span class=\"en\">syllabus</span> — ",
   "<span class=\"en\">seminar</span> — ",
   "<span class=\"en\">dissertation</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 111,
  "uid": "v111",
  "slug": "technology",
  "topic": {
   "ar": "التكنولوجيا",
   "en": "Technology"
  },
  "level": "B2",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "التكنولوجيا · Technology",
  "aim": "تتعلم 10 كلمات التكنولوجيا وتستخدمهم في جُمل.",
  "words": [
   [
    "software",
    ""
   ],
   [
    "hardware",
    ""
   ],
   [
    "algorithm",
    ""
   ],
   [
    "database",
    ""
   ],
   [
    "server",
    ""
   ],
   [
    "firewall",
    ""
   ],
   [
    "encryption",
    ""
   ],
   [
    "bug",
    ""
   ],
   [
    "interface",
    ""
   ],
   [
    "robot",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">software</span> — ",
   "<span class=\"en\">hardware</span> — ",
   "<span class=\"en\">algorithm</span> — ",
   "<span class=\"en\">database</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 112,
  "uid": "v112",
  "slug": "engineering",
  "topic": {
   "ar": "الهندسة",
   "en": "Engineering"
  },
  "level": "B2",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "الهندسة · Engineering",
  "aim": "تتعلم 10 كلمات الهندسة وتستخدمهم في جُمل.",
  "words": [
   [
    "blueprint",
    ""
   ],
   [
    "scaffold",
    ""
   ],
   [
    "concrete",
    ""
   ],
   [
    "steel",
    ""
   ],
   [
    "beam",
    ""
   ],
   [
    "foundation",
    ""
   ],
   [
    "bulldozer",
    ""
   ],
   [
    "cement",
    ""
   ],
   [
    "bricklayer",
    ""
   ],
   [
    "welding",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">blueprint</span> — ",
   "<span class=\"en\">scaffold</span> — ",
   "<span class=\"en\">concrete</span> — ",
   "<span class=\"en\">steel</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 113,
  "uid": "v113",
  "slug": "construction",
  "topic": {
   "ar": "البناء",
   "en": "Construction"
  },
  "level": "B2",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "البناء · Construction",
  "aim": "تتعلم 10 كلمات البناء وتستخدمهم في جُمل.",
  "words": [
   [
    "plaster",
    ""
   ],
   [
    "tiles",
    ""
   ],
   [
    "ceiling",
    ""
   ],
   [
    "insulation",
    ""
   ],
   [
    "wiring",
    ""
   ],
   [
    "staircase",
    ""
   ],
   [
    "skylight",
    ""
   ],
   [
    "renovation",
    ""
   ],
   [
    "contractor",
    ""
   ],
   [
    "foreman",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">plaster</span> — ",
   "<span class=\"en\">tiles</span> — ",
   "<span class=\"en\">ceiling</span> — ",
   "<span class=\"en\">insulation</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 114,
  "uid": "v114",
  "slug": "relationships",
  "topic": {
   "ar": "العلاقات",
   "en": "Relationships"
  },
  "level": "B2",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "العلاقات · Relationships",
  "aim": "تتعلم 10 كلمات العلاقات وتستخدمهم في جُمل.",
  "words": [
   [
    "engagement",
    ""
   ],
   [
    "marriage",
    ""
   ],
   [
    "divorce",
    ""
   ],
   [
    "couple",
    ""
   ],
   [
    "spouse",
    ""
   ],
   [
    "anniversary",
    ""
   ],
   [
    "romantic",
    ""
   ],
   [
    "flirt",
    ""
   ],
   [
    "breakup",
    ""
   ],
   [
    "widow",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">engagement</span> — ",
   "<span class=\"en\">marriage</span> — ",
   "<span class=\"en\">divorce</span> — ",
   "<span class=\"en\">couple</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 115,
  "uid": "v115",
  "slug": "fabrics",
  "topic": {
   "ar": "الأقمشة",
   "en": "Fabrics"
  },
  "level": "B2",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "الأقمشة · Fabrics",
  "aim": "تتعلم 10 كلمات الأقمشة وتستخدمهم في جُمل.",
  "words": [
   [
    "tailored",
    ""
   ],
   [
    "linen",
    ""
   ],
   [
    "cotton",
    ""
   ],
   [
    "wool",
    ""
   ],
   [
    "silk",
    ""
   ],
   [
    "leather",
    ""
   ],
   [
    "denim",
    ""
   ],
   [
    "hem",
    ""
   ],
   [
    "lining",
    ""
   ],
   [
    "waistcoat",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">tailored</span> — ",
   "<span class=\"en\">linen</span> — ",
   "<span class=\"en\">cotton</span> — ",
   "<span class=\"en\">wool</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 116,
  "uid": "v116",
  "slug": "culture",
  "topic": {
   "ar": "الثقافة",
   "en": "Culture"
  },
  "level": "B2",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "الثقافة · Culture",
  "aim": "تتعلم 10 كلمات الثقافة وتستخدمهم في جُمل.",
  "words": [
   [
    "heritage",
    ""
   ],
   [
    "custom",
    ""
   ],
   [
    "folklore",
    ""
   ],
   [
    "ritual",
    ""
   ],
   [
    "ancestor",
    ""
   ],
   [
    "legend",
    ""
   ],
   [
    "myth",
    ""
   ],
   [
    "archaeology",
    ""
   ],
   [
    "ruins",
    ""
   ],
   [
    "pharaoh",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">heritage</span> — ",
   "<span class=\"en\">custom</span> — ",
   "<span class=\"en\">folklore</span> — ",
   "<span class=\"en\">ritual</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 117,
  "uid": "v117",
  "slug": "history",
  "topic": {
   "ar": "التاريخ",
   "en": "History"
  },
  "level": "B2",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "التاريخ · History",
  "aim": "تتعلم 10 كلمات التاريخ وتستخدمهم في جُمل.",
  "words": [
   [
    "empire",
    ""
   ],
   [
    "revolution",
    ""
   ],
   [
    "independence",
    ""
   ],
   [
    "civilization",
    ""
   ],
   [
    "conquest",
    ""
   ],
   [
    "kingdom",
    ""
   ],
   [
    "monarchy",
    ""
   ],
   [
    "invasion",
    ""
   ],
   [
    "colony",
    ""
   ],
   [
    "reform",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">empire</span> — ",
   "<span class=\"en\">revolution</span> — ",
   "<span class=\"en\">independence</span> — ",
   "<span class=\"en\">civilization</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 118,
  "uid": "v118",
  "slug": "geography",
  "topic": {
   "ar": "الجغرافيا",
   "en": "Geography"
  },
  "level": "B2",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "الجغرافيا · Geography",
  "aim": "تتعلم 10 كلمات الجغرافيا وتستخدمهم في جُمل.",
  "words": [
   [
    "continent",
    ""
   ],
   [
    "peninsula",
    ""
   ],
   [
    "plateau",
    ""
   ],
   [
    "valley",
    ""
   ],
   [
    "canyon",
    ""
   ],
   [
    "glacier",
    ""
   ],
   [
    "archipelago",
    ""
   ],
   [
    "delta",
    ""
   ],
   [
    "strait",
    ""
   ],
   [
    "gulf",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">continent</span> — ",
   "<span class=\"en\">peninsula</span> — ",
   "<span class=\"en\">plateau</span> — ",
   "<span class=\"en\">valley</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 119,
  "uid": "v119",
  "slug": "fishing",
  "topic": {
   "ar": "الصيد",
   "en": "Fishing"
  },
  "level": "B2",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "الصيد · Fishing",
  "aim": "تتعلم 10 كلمات الصيد وتستخدمهم في جُمل.",
  "words": [
   [
    "rod",
    ""
   ],
   [
    "reel",
    ""
   ],
   [
    "bait",
    ""
   ],
   [
    "hook",
    ""
   ],
   [
    "tackle",
    ""
   ],
   [
    "pier",
    ""
   ],
   [
    "catch",
    ""
   ],
   [
    "lure",
    ""
   ],
   [
    "trawler",
    ""
   ],
   [
    "angler",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">rod</span> — ",
   "<span class=\"en\">reel</span> — ",
   "<span class=\"en\">bait</span> — ",
   "<span class=\"en\">hook</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 120,
  "uid": "v120",
  "slug": "economy",
  "topic": {
   "ar": "الاقتصاد",
   "en": "Economy"
  },
  "level": "C1",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "الاقتصاد · Economy",
  "aim": "تتعلم 10 كلمات الاقتصاد وتستخدمهم في جُمل.",
  "words": [
   [
    "unemployment",
    ""
   ],
   [
    "recession",
    ""
   ],
   [
    "growth",
    ""
   ],
   [
    "export",
    ""
   ],
   [
    "tariff",
    ""
   ],
   [
    "subsidy",
    ""
   ],
   [
    "deficit",
    ""
   ],
   [
    "surplus",
    ""
   ],
   [
    "supply",
    ""
   ],
   [
    "demand",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">unemployment</span> — ",
   "<span class=\"en\">recession</span> — ",
   "<span class=\"en\">growth</span> — ",
   "<span class=\"en\">export</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 121,
  "uid": "v121",
  "slug": "cybersecurity",
  "topic": {
   "ar": "الأمان الرقمي",
   "en": "Cybersecurity"
  },
  "level": "C1",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "الأمان الرقمي · Cybersecurity",
  "aim": "تتعلم 10 كلمات الأمان الرقمي وتستخدمهم في جُمل.",
  "words": [
   [
    "phishing",
    ""
   ],
   [
    "malware",
    ""
   ],
   [
    "ransomware",
    ""
   ],
   [
    "hacker",
    ""
   ],
   [
    "spyware",
    ""
   ],
   [
    "breach",
    ""
   ],
   [
    "antivirus",
    ""
   ],
   [
    "authentication",
    ""
   ],
   [
    "vulnerability",
    ""
   ],
   [
    "tracker",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">phishing</span> — ",
   "<span class=\"en\">malware</span> — ",
   "<span class=\"en\">ransomware</span> — ",
   "<span class=\"en\">hacker</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 },
 {
  "v": 122,
  "uid": "v122",
  "slug": "disability-and-access",
  "topic": {
   "ar": "ذوي الهمم",
   "en": "Disability and access"
  },
  "level": "C1",
  "levelEstimated": false,
  "publishAt": null,
  "live": false,
  "title": "ذوي الهمم · Disability and access",
  "aim": "تتعلم 10 كلمات ذوي الهمم وتستخدمهم في جُمل.",
  "words": [
   [
    "accessible",
    ""
   ],
   [
    "braille",
    ""
   ],
   [
    "assistive",
    ""
   ],
   [
    "inclusion",
    ""
   ],
   [
    "disability",
    ""
   ],
   [
    "caregiver",
    ""
   ],
   [
    "adaptation",
    ""
   ],
   [
    "tactile",
    ""
   ],
   [
    "rights",
    ""
   ],
   [
    "ramp",
    ""
   ]
  ],
  "phrases": [
   "<span class=\"en\">accessible</span> — ",
   "<span class=\"en\">braille</span> — ",
   "<span class=\"en\">assistive</span> — ",
   "<span class=\"en\">inclusion</span> — "
  ],
  "quiz": [],
  "steps": [
   "اختار 20-30 ثانية من أول الفيديو، واسمعها وإنت ساكت.",
   "كرّر المقطع بصوت عالي مع المتكلم، مش بعده.",
   "كرّرها من غير ترجمة، لو ضعت رجّع المقطع مش الفيديو كله.",
   "سجّل نفسك على نفس المقطع، واسمع التسجيل وقارن النبرة والسرعة.",
   "سجّل مرة أخيرة بعد التصحيح، وسيب المقطع، وارجع له بعد يومين."
  ],
  "task": "اكتب 4 جُمل باستخدام 4 كلمات من العشرة.",
  "video": null
 }
];
  window.CURRICULUM_122 = { version: "channel-v2", count: MAP.length, units: MAP };
  if (typeof GENERAL === 'undefined' || !Array.isArray(GENERAL)) return;
  function lvByCode(code){ for (var i=0;i<GENERAL.length;i++){ if (GENERAL[i].code === code) return GENERAL[i]; } return null; }
  MAP.forEach(function(m){
    if (!m.level) return;
    var L = lvByCode(m.level); if (!L) return;
    L.units = L.units || [];
    if (L.units.some(function(u){ return u.uid === m.uid; })) return; /* idempotent */
    var n = 0; L.units.forEach(function(u){ if (typeof u.n === 'number' && u.n > n) n = u.n; });
    L.units.push({
      n: n + 1,
      uid: m.uid,
      pending: !m.live,
      title: m.title,
      aim: m.aim,
      grammar: [],
      vocab: m.words,
      phrases: m.phrases,
      listen: { video: m.video, steps: m.steps },
      shadow: { video: m.video, steps: m.steps },
      task: m.task,
      quiz: m.quiz
    });
  });
})();
