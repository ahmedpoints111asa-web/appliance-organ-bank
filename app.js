/* بنك أعضاء الأجهزة — MVP تفاعلي، بيانات Demo محلية */
'use strict';

/* ============ البيانات التجريبية ============ */
const CATEGORIES = ['غسالات','ثلاجات','تكييفات','بوتاجازات','سخانات','شاشات','مكنسة وأجهزة صغيرة'];
const BRANDS = ['LG','سامسونج','توشيبا','يونيون إير','فريش','زانوسي','بيكو','شارب','كريازي','أريستون'];
const CITIES = ['مدينة نصر','مصر الجديدة','المعادي','حلوان','شبرا','الجيزة','المهندسين','الإسكندرية','المنصورة','طنطا'];
const PARTS_BY_CAT = {
  'غسالات':['موتور','لوحة تحكم','باب','حوض','طلمبة طرد','مساعدين','جوان باب','هيتر'],
  'ثلاجات':['كومبريسور','لوحة تحكم','باب','أرفف','مروحة تبريد','ثرموستات','جوان باب'],
  'تكييفات':['كومبريسور','لوحة تحكم','مروحة وحدة خارجية','كويل','ريموت','موتور سوينج'],
  'بوتاجازات':['شعلات','فرن','باب فرن','مفاتيح','إشعال ذاتي','زجاج'],
  'سخانات':['هيتر','ثرموستات','خزان داخلي','لوحة تحكم'],
  'شاشات':['بانل','بوردة رئيسية','باور','ريموت','سماعات'],
  'مكنسة وأجهزة صغيرة':['موتور','خرطوم','فرشة','بطارية','شاحن']
};
const ALL_PARTS = [...new Set(Object.values(PARTS_BY_CAT).flat())];

const TECHS = [
  {id:'t1',name:'الحاج محمود الشاذلي',trade:'غسالات وثلاجات',city:'مدينة نصر',rating:4.9,reviews:412,jobs:1180,years:17,response:'٤٥ دقيقة',color:'linear-gradient(135deg,#0a9d6c,#38bdf8)'},
  {id:'t2',name:'كريم عبد الناصر',trade:'تكييفات وتبريد',city:'المعادي',rating:4.8,reviews:356,jobs:940,years:11,response:'ساعة',color:'linear-gradient(135deg,#7c3aed,#38bdf8)'},
  {id:'t3',name:'أستاذ سامح رزق',trade:'بوتاجازات وسخانات',city:'شبرا',rating:4.9,reviews:289,jobs:760,years:14,response:'٣٥ دقيقة',color:'linear-gradient(135deg,#d97706,#fb7185)'},
  {id:'t4',name:'مهندسة ندى فاروق',trade:'لوحات إلكترونية وشاشات',city:'مصر الجديدة',rating:5.0,reviews:198,jobs:520,years:8,response:'ساعتين',color:'linear-gradient(135deg,#0284c7,#2ee6a8)'}
];
const techById = id => TECHS.find(t=>t.id===id);

/* parts: [الاسم, الحالة, سعر القطعة, سعر الجديد] */
let DONORS = [
  {id:'d1',cat:'غسالات',brand:'LG',model:'F4J3 ‏7 كجم',city:'مدينة نصر',dist:2.4,fault:'لوحة التحكم احترقت بعد قفلة كهرباء',owner:'أستاذ حسام',verified:true,tech:'t1',inspected:'قبل يومين',age:'٦ سنوات',parts:[['موتور','ممتازة',1450,3900],['حوض','ممتازة',900,2600],['باب','جيدة جدًا',650,1800],['طلمبة طرد','جيدة',320,950],['لوحة تحكم','تالفة',0,4200]]},
  {id:'d2',cat:'غسالات',brand:'سامسونج',model:'WW80 ‏8 كجم',city:'المعادي',dist:5.1,fault:'كسر في الحوض الداخلي',owner:'مدام سحر',verified:true,tech:'t1',inspected:'قبل ٣ أيام',age:'٥ سنوات',parts:[['لوحة تحكم','ممتازة',1600,4400],['موتور','جيدة جدًا',1300,3600],['باب','ممتازة',700,1950],['مساعدين','جيدة',280,800]]},
  {id:'d3',cat:'ثلاجات',brand:'توشيبا',model:'GR-EF ‏14 قدم',city:'شبرا',dist:3.8,fault:'تسريب فريون والكومبريسور ضعف',owner:'أبو يوسف',verified:true,tech:'t1',inspected:'أمس',age:'٩ سنوات',parts:[['باب','جيدة جدًا',850,2400],['أرفف','ممتازة',300,900],['مروحة تبريد','جيدة',240,700],['ثرموستات','جيدة جدًا',210,620],['كومبريسور','تالفة',0,6800]]},
  {id:'d4',cat:'ثلاجات',brand:'شارب',model:'SJ-PC ‏16 قدم',city:'مصر الجديدة',dist:4.2,fault:'البوردة وقفت والتبريد ممتاز قبلها',owner:'دكتور وليد',verified:false,tech:'t4',inspected:'بانتظار الفحص',age:'٧ سنوات',parts:[['كومبريسور','جيدة جدًا',2400,7200],['باب','ممتازة',950,2700],['جوان باب','جيدة',260,780]]},
  {id:'d5',cat:'تكييفات',brand:'يونيون إير',model:'Arty ‏1.5 حصان',city:'حلوان',dist:9.6,fault:'كويل الوحدة الداخلية سرب',owner:'أستاذ عمرو',verified:true,tech:'t2',inspected:'قبل ٤ أيام',age:'٨ سنوات',parts:[['كومبريسور','جيدة جدًا',2800,7900],['مروحة وحدة خارجية','ممتازة',750,2100],['لوحة تحكم','جيدة',620,1750],['ريموت','ممتازة',180,520]]},
  {id:'d6',cat:'تكييفات',brand:'LG',model:'Dual Cool ‏2.25 حصان',city:'المهندسين',dist:6.3,fault:'الوحدة الخارجية اتخبطت في النقل',owner:'شركة نقل أثاث',verified:true,tech:'t2',inspected:'قبل يومين',age:'٣ سنوات',parts:[['لوحة تحكم','ممتازة',1100,3200],['موتور سوينج','ممتازة',340,980],['ريموت','ممتازة',220,640],['كويل','جيدة',900,2600]]},
  {id:'d7',cat:'بوتاجازات',brand:'فريش',model:'Hammer ‏5 شعلة',city:'الجيزة',dist:7.9,fault:'الفرن وقف والشعلات شغالة',owner:'مدام منى',verified:true,tech:'t3',inspected:'قبل ٥ أيام',age:'٦ سنوات',parts:[['شعلات','جيدة جدًا',480,1400],['باب فرن','ممتازة',560,1600],['إشعال ذاتي','جيدة',300,880],['زجاج','ممتازة',420,1250]]},
  {id:'d8',cat:'بوتاجازات',brand:'زانوسي',model:'Cool Max ‏4 شعلة',city:'مدينة نصر',dist:1.8,fault:'تجديد مطبخ والجهاز شغال جزئيًا',owner:'أستاذة رنا',verified:false,tech:'t3',inspected:'بانتظار الفحص',age:'٤ سنوات',parts:[['فرن','جيدة جدًا',720,2100],['مفاتيح','ممتازة',190,560],['باب فرن','جيدة',480,1400]]},
  {id:'d9',cat:'سخانات',brand:'أريستون',model:'Pro ‏50 لتر',city:'الإسكندرية',dist:12.4,fault:'الخزان الداخلي صدّى وسرّب',owner:'أبو كريم',verified:true,tech:'t3',inspected:'قبل أسبوع',age:'٧ سنوات',parts:[['هيتر','ممتازة',380,1100],['ثرموستات','جيدة جدًا',240,700],['لوحة تحكم','جيدة',410,1200]]},
  {id:'d10',cat:'شاشات',brand:'سامسونج',model:'Crystal ‏43 بوصة',city:'المنصورة',dist:8.7,fault:'البانل اتكسر في النقل',owner:'محل صيانة النور',verified:true,tech:'t4',inspected:'أمس',age:'سنتان',parts:[['بوردة رئيسية','ممتازة',1250,3600],['باور','ممتازة',540,1550],['سماعات','جيدة جدًا',260,760],['ريموت','ممتازة',210,600]]},
  {id:'d11',cat:'غسالات',brand:'زانوسي',model:'Perla ‏6 كجم',city:'طنطا',dist:11.2,fault:'الموتور اتحرق وباقي الجهاز سليم',owner:'مدام هبة',verified:true,tech:'t1',inspected:'قبل ٣ أيام',age:'٨ سنوات',parts:[['لوحة تحكم','جيدة جدًا',980,2900],['باب','جيدة',520,1500],['حوض','جيدة جدًا',760,2200],['جوان باب','جيدة',230,690]]},
  {id:'d12',cat:'ثلاجات',brand:'كريازي',model:'KH ‏12 قدم',city:'حلوان',dist:6.8,fault:'نقل لشقة أصغر والجهاز زيادة',owner:'أستاذ طارق',verified:true,tech:'t1',inspected:'قبل يومين',age:'٥ سنوات',parts:[['كومبريسور','ممتازة',2650,7400],['أرفف','ممتازة',280,850],['مروحة تبريد','جيدة جدًا',270,790]]}
];

let REQUESTS = [
  {id:'r1',cat:'غسالات',brand:'LG',model:'F2J5 ‏7 كجم',part:'موتور',city:'مدينة نصر',budget:1600,owner:'أم سارة',urgent:true,waiting:'من يومين'},
  {id:'r2',cat:'ثلاجات',brand:'توشيبا',model:'GR-EF ‏14 قدم',part:'كومبريسور',city:'شبرا',budget:2600,owner:'أبو مريم',urgent:true,waiting:'من ٣ أيام'},
  {id:'r3',cat:'تكييفات',brand:'يونيون إير',model:'Arty ‏1.5 حصان',part:'لوحة تحكم',city:'حلوان',budget:800,owner:'أستاذ بهاء',urgent:false,waiting:'من أسبوع'},
  {id:'r4',cat:'غسالات',brand:'سامسونج',model:'WW70 ‏7 كجم',part:'باب',city:'المعادي',budget:750,owner:'مدام إيمان',urgent:false,waiting:'من ٤ أيام'},
  {id:'r5',cat:'شاشات',brand:'LG',model:'UQ75 ‏50 بوصة',part:'باور',city:'المهندسين',budget:650,owner:'كابتن شريف',urgent:true,waiting:'من أمس'},
  {id:'r6',cat:'بوتاجازات',brand:'فريش',model:'Hammer ‏5 شعلة',part:'باب فرن',city:'الجيزة',budget:600,owner:'أم عمر',urgent:false,waiting:'من ٥ أيام'}
];

const FAQS = [
  ['إزاي أعرف إن القطعة هتركب على جهازي فعلًا؟','محرك التوافق بيقارن نوع الجهاز والماركة وعائلة الموديل والقطعة المطلوبة، ويديك نسبة توافق مع أسبابها. وقبل الحجز النهائي الفني بيأكد رقم القطعة وصورها مع موديل جهازك، ولو ما ركبتش لأي سبب الحجز بيتلغي وفلوسك ترجع.'],
  ['إيه الضمان على قطعة مستعملة؟','كل قطعة مفحوصة عليها ضمان ٣٠ يوم على القطعة والتركيب معًا. لو وقفت في المدة دي، الفني يصلح أو يستبدل بقطعة متوافقة أو يرجعلك تمن القطعة والتركيب.'],
  ['مين بيحدد سعر القطعة؟','السعر بيتحسب من حالة القطعة وعمرها وسعرها جديدة، وبيظهر جنبه سعر الجديد ونسبة التوفير بصراحة. صاحب الجهاز المتبرع بياخد نصيبه، والفني أجر الفك والتركيب، والمنصة عمولة صغيرة معلنة قبل الحجز.'],
  ['عندي جهاز تالف، أستفيد إيه؟','بدل ما يتباع خردة بالكيلو، أجزاؤه السليمة بتتباع قطعًا بقيمتها الحقيقية. إنت بتسجله بس، والفني بيفحص ويفك، وبيوصلك نصيبك من كل قطعة تتباع، وباقي الجهاز بيروح تدوير آمن.'],
  ['البيانات اللي شايفها دي حقيقية؟','لا، دي نسخة MVP تجريبية وكل الأجهزة والأسعار والفنيين بيانات Demo للعرض. الحجز والتواصل محاكاة محلية على جهازك، ومفيش أي بيانات بتتبعت لأي جهة.']
];

const NOTIFS = [
  {title:'متبرع جديد متوافق',body:'غسالة LG في مدينة نصر فيها موتور مفحوص يناسب طلبك.',time:'من ٢٠ دقيقة'},
  {title:'انخفض سعر قطعة محفوظة',body:'باب غسالة سامسونج بقى بـ ٦٥٠ جنيه بدل ٧٥٠.',time:'من ساعتين'},
  {title:'فني قريب منك متاح',body:'الحاج محمود الشاذلي متاح للفحص النهارده بعد ٦ مساءً.',time:'أمس'}
];

/* ============ أدوات ============ */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const fmt = n => n.toLocaleString('ar-EG');
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store = {
  get(k,d){ try{ const v = localStorage.getItem('aob:'+k); return v?JSON.parse(v):d; }catch{ return d; } },
  set(k,v){ try{ localStorage.setItem('aob:'+k, JSON.stringify(v)); }catch{} }
};

/* استرجاع ما أضافه المستخدم محليًا */
DONORS = [...store.get('donors',[]), ...DONORS];
REQUESTS = [...store.get('requests',[]), ...REQUESTS];
let favorites = new Set(store.get('favorites',[]));
let reservations = store.get('reservations',[]);

const state = { cat:'الكل', city:'all', condition:'all', verified:'all', sort:'match', query:'', favOnly:false, match:null };

/* ============ رسوم الأجهزة SVG ============ */
const HUES = {'غسالات':'rgba(56,189,248,.16)','ثلاجات':'rgba(46,230,168,.15)','تكييفات':'rgba(167,139,250,.16)','بوتاجازات':'rgba(251,191,36,.15)','سخانات':'rgba(251,113,133,.14)','شاشات':'rgba(56,189,248,.16)','مكنسة وأجهزة صغيرة':'rgba(46,230,168,.15)'};
function applianceSVG(cat){
  const s = 'fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"';
  const a = 'fill="none" stroke="var(--accent)" stroke-width="3" stroke-linecap="round"';
  const body = {
    'غسالات':`<rect x="28" y="14" width="64" height="92" rx="9" ${s}/><path d="M28 34h64" ${s}/><circle cx="78" cy="24" r="4.5" ${a}/><circle cx="60" cy="70" r="21" ${s}/><path d="M45 78c5-6 10-9 15-9s10 3 15 9" ${a}/>`,
    'ثلاجات':`<rect x="34" y="10" width="52" height="100" rx="8" ${s}/><path d="M34 44h52" ${s}/><path d="M76 24v10M76 54v14" ${a}/>`,
    'تكييفات':`<rect x="14" y="30" width="92" height="34" rx="9" ${s}/><path d="M24 52h72" ${s}/><path d="M36 76c0 8-6 10-6 18M60 76c0 8-6 10-6 18M84 76c0 8-6 10-6 18" ${a}/>`,
    'بوتاجازات':`<rect x="24" y="22" width="72" height="86" rx="8" ${s}/><circle cx="42" cy="38" r="7" ${s}/><circle cx="78" cy="38" r="7" ${s}/><rect x="34" y="56" width="52" height="38" rx="5" ${s}/><path d="M34 66h52" ${a}/>`,
    'سخانات':`<rect x="36" y="12" width="48" height="88" rx="20" ${s}/><path d="M60 34c7 9 11 14 11 20a11 11 0 1 1-22 0c0-6 4-11 11-20Z" ${a}/>`,
    'شاشات':`<rect x="12" y="24" width="96" height="58" rx="7" ${s}/><path d="M30 68l22-30 16 18 12-12 12 24" ${a}/><path d="M60 82v12M42 106h36" ${s}/>`,
    'مكنسة وأجهزة صغيرة':`<path d="M38 96c-8-26 2-44 20-52l26-12" ${s}/><circle cx="42" cy="100" r="9" ${s}/><path d="M84 32l14-8 6 10-14 8z" ${a}/>`
  }[cat] || `<rect x="28" y="18" width="64" height="84" rx="10" ${s}/><circle cx="60" cy="60" r="18" ${a}/>`;
  return `<svg viewBox="0 0 120 120" aria-hidden="true" style="color:var(--muted)">${body}</svg>`;
}
const ico = {
  pin:'<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M12 21s-7-5.6-7-11a7 7 0 1 1 14 0c0 5.4-7 11-7 11Z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="10" r="2.6" fill="currentColor"/></svg>',
  shield:'<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M12 3l7 3v5c0 4.6-3 8.4-7 10-4-1.6-7-5.4-7-10V6l7-3Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="m9 12 2 2 4-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  check:'<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  heart:'<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 20.5 4.7 13a4.6 4.6 0 1 1 6.5-6.4l.8.8.8-.8A4.6 4.6 0 1 1 19.3 13L12 20.5Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
  wrench:'<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M14.5 6.5a4 4 0 0 1 5.6-3.7l-3 3 1.4 2.8 3.4-.6a4 4 0 0 1-5.2 4.6L8 21.2a2 2 0 0 1-2.8-2.8l8.6-8.7a4 4 0 0 1 .7-3.2Z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>'
};

/* ============ التوافق ============ */
function modelFamily(model){
  return String(model||'').replace(/[0-9٠-٩]/g,'').replace(/\s+/g,' ').trim().toLowerCase();
}
function capacityOf(model){
  const m = String(model||'').match(/([0-9]+(?:\.[0-9]+)?)\s*(كجم|قدم|حصان|لتر|بوصة)/);
  return m ? m[1]+' '+m[2] : '';
}
function scoreDonor(d, q){
  if(!q) return null;
  let score = 0; const reasons = [];
  if(d.cat === q.cat){ score += 34; reasons.push('نفس نوع الجهاز: '+d.cat); }
  if(d.brand === q.brand){ score += 26; reasons.push('نفس الماركة: '+d.brand); }
  const famA = modelFamily(d.model), famB = modelFamily(q.model);
  if(famB && famA && (famA.includes(famB.split(' ')[0]) || famB.includes(famA.split(' ')[0])) && famB.split(' ')[0].length > 1){
    score += 18; reasons.push('عائلة موديل قريبة: '+d.model);
  }
  const capA = capacityOf(d.model), capB = capacityOf(q.model);
  if(capA && capB && capA === capB){ score += 8; reasons.push('نفس السعة: '+capA); }
  const part = d.parts.find(p => p[0] === q.part && p[1] !== 'تالفة');
  if(part){ score += 14; reasons.push('القطعة المطلوبة موجودة وحالتها '+part[1]); }
  else if(d.cat === q.cat){ reasons.push('القطعة المطلوبة غير متاحة في هذا المتبرع'); }
  if(d.verified) reasons.push('مفحوص وموثق من فني معتمد');
  return {score: Math.min(score,100), reasons, part};
}

/* ============ عرض البطاقات ============ */
const SINGULAR = {'غسالات':'غسالة','ثلاجات':'ثلاجة','تكييفات':'تكييف','بوتاجازات':'بوتاجاز','سخانات':'سخان','شاشات':'شاشة','مكنسة وأجهزة صغيرة':'مكنسة'};
function donorCard(d){
  const good = d.parts.filter(p=>p[1]!=='تالفة');
  const best = good.slice().sort((a,b)=>(b[3]-b[2])-(a[3]-a[2]))[0] || d.parts[0];
  const saving = best[3] ? Math.round((1-best[2]/best[3])*100) : 0;
  const m = state.match ? scoreDonor(d, state.match) : null;
  const saved = favorites.has(d.id);
  return `<article class="card" data-id="${d.id}">
    <div class="card-media" style="--hue-soft:${HUES[d.cat]||HUES['غسالات']}">
      ${applianceSVG(d.cat)}
      <div class="card-badges">
        ${m ? `<span class="badge badge-match">توافق ${fmt(m.score)}٪</span>` : ''}
        ${d.verified
          ? `<span class="badge badge-verified">${ico.shield} مفحوص وموثق</span>`
          : `<span class="badge badge-pending">بانتظار الفحص</span>`}
      </div>
      <button class="save-btn ${saved?'is-saved':''}" data-save="${d.id}" aria-label="${saved?'إلغاء حفظ':'حفظ'} ${esc(d.brand)} ${esc(d.model)}" aria-pressed="${saved}">${ico.heart}</button>
    </div>
    <div class="card-body">
      <h3 class="card-title">${esc(SINGULAR[d.cat]||d.cat)} ${esc(d.brand)} ${esc(d.model)}</h3>
      <p class="card-meta">${ico.pin} ${esc(d.city)} <span class="dot"></span> على بعد ${fmt(d.dist)} كم <span class="dot"></span> عمر الجهاز ${esc(d.age)}</p>
      <p class="card-meta">العطل: ${esc(d.fault)}</p>
      <div class="part-chips">${good.slice(0,4).map(p=>`<span class="part-chip"><b>${esc(p[0])}</b> · ${esc(p[1])}</span>`).join('')}${good.length>4?`<span class="part-chip">+${fmt(good.length-4)} قطع</span>`:''}</div>
      ${m && m.reasons.length ? `<div class="match-reasons"><ul>${m.reasons.slice(0,3).map(r=>`<li>${esc(r)}</li>`).join('')}</ul></div>` : ''}
      <div class="card-price">
        <span class="now">${fmt(best[2])} ج</span>
        <span class="was">${fmt(best[3])} ج جديد</span>
        <span class="save-pct">وفّر ${fmt(saving)}٪</span>
      </div>
      <p class="card-meta">${ico.shield} ضمان ٣٠ يوم · فحص ${esc(d.inspected)}</p>
      <div class="card-actions">
        <button class="btn btn-primary" data-detail="${d.id}">جواز القطعة والحجز</button>
        <button class="btn btn-ghost" data-compare="${d.id}" aria-pressed="false">قارن</button>
        <button class="btn btn-ghost" data-share="${d.id}">شارك</button>
        <a class="btn btn-ghost" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(d.city+' مصر')}">الاتجاهات</a>
      </div>
    </div>
  </article>`;
}

function filteredDonors(){
  let list = DONORS.filter(d=>{
    if(state.favOnly && !favorites.has(d.id)) return false;
    if(state.cat!=='الكل' && d.cat!==state.cat) return false;
    if(state.city!=='all' && d.city!==state.city) return false;
    if(state.verified==='verified' && !d.verified) return false;
    if(state.condition!=='all' && !d.parts.some(p=>p[1]===state.condition)) return false;
    if(state.query){
      const hay = [d.cat,d.brand,d.model,d.city,d.fault,...d.parts.map(p=>p[0])].join(' ').toLowerCase();
      if(!state.query.toLowerCase().split(/\s+/).every(w=>hay.includes(w))) return false;
    }
    return true;
  });
  const bestPrice = d => Math.min(...d.parts.filter(p=>p[1]!=='تالفة').map(p=>p[2]));
  const bestSaving = d => Math.max(...d.parts.filter(p=>p[1]!=='تالفة'&&p[3]).map(p=>1-p[2]/p[3]));
  if(state.sort==='near') list.sort((a,b)=>a.dist-b.dist);
  else if(state.sort==='cheap') list.sort((a,b)=>bestPrice(a)-bestPrice(b));
  else if(state.sort==='saving') list.sort((a,b)=>bestSaving(b)-bestSaving(a));
  else if(state.match) list.sort((a,b)=>scoreDonor(b,state.match).score-scoreDonor(a,state.match).score);
  else list.sort((a,b)=>((b.id.startsWith('u')?1:0)-(a.id.startsWith('u')?1:0))||(b.verified-a.verified)||a.dist-b.dist);
  return list;
}

function renderDonors(){
  const list = filteredDonors();
  $('#donorGrid').innerHTML = list.map(donorCard).join('');
  $('#donorEmpty').hidden = list.length > 0;
  $('#resultsCount').textContent = list.length ? `ظاهر ${fmt(list.length)} جهاز متبرع` : '';
  $$('#donorGrid [data-save]').forEach(b=>b.addEventListener('click',()=>toggleFav(b.dataset.save)));
  $$('#donorGrid [data-detail]').forEach(b=>b.addEventListener('click',()=>openDetail(b.dataset.detail)));
}

function toggleFav(id){
  if(favorites.has(id)){ favorites.delete(id); toast('اتشال من المحفوظة'); }
  else { favorites.add(id); toast('اتحفظ في قائمتك'); }
  store.set('favorites',[...favorites]);
  renderDonors();
}

/* ============ الطلبات والفنيون والأثر ============ */
function renderRequests(){
  $('#requestGrid').innerHTML = REQUESTS.map(r=>`
    <article class="card request-card">
      <div class="card-media">
        <div class="request-need">
          <span class="req-ico">${applianceSVG(r.cat).replace('width:118px','')}</span>
          <div><strong>محتاج: ${esc(r.part)}</strong><small>${esc(r.cat)} ${esc(r.brand)} ${esc(r.model)}</small></div>
        </div>
        <div class="card-badges">${r.urgent?'<span class="badge badge-urgent">الجهاز واقف — عاجل</span>':''}</div>
      </div>
      <div class="card-body">
        <p class="card-meta">${ico.pin} ${esc(r.city)} <span class="dot"></span> ${esc(r.owner)} <span class="dot"></span> منتظر ${esc(r.waiting)}</p>
        <div class="card-price"><span class="now">حتى ${fmt(r.budget)} ج</span><span class="save-pct">ميزانية صاحب الطلب</span></div>
        <div class="card-actions"><button class="btn btn-primary" data-help="${r.id}">عندي القطعة دي</button></div>
      </div>
    </article>`).join('');
  $$('#requestGrid [data-help]').forEach(b=>b.addEventListener('click',()=>{
    const r = REQUESTS.find(x=>x.id===b.dataset.help);
    openModal('#donorModal');
    $('#donorCategory').value = r.cat; $('#donorBrand').value = r.brand; $('#donorCity').value = r.city;
    toast('عبّينا بيانات الطلب، كمّل تسجيل جهازك المتبرع');
  }));
}

function renderTechs(){
  $('#techGrid').innerHTML = TECHS.map(t=>`
    <article class="card tech-card">
      <div class="tech-head">
        <span class="tech-avatar" style="background:${t.color}">${esc(t.name.replace('الحاج ','').replace('أستاذ ','').replace('مهندسة ','').charAt(0))}</span>
        <div>
          <strong>${esc(t.name)}</strong>
          <small>${esc(t.trade)} · ${esc(t.city)}</small>
          <div class="stars" aria-label="تقييم ${fmt(t.rating)} من ٥">${'★'.repeat(Math.round(t.rating))} <span style="color:var(--muted)">${fmt(t.rating)} (${fmt(t.reviews)} تقييم)</span></div>
        </div>
      </div>
      <div class="tech-stats">
        <div><b>${fmt(t.jobs)}</b><span>عملية ناجحة</span></div>
        <div><b>${fmt(t.years)} سنة</b><span>خبرة</span></div>
        <div><b>${esc(t.response)}</b><span>زمن الاستجابة</span></div>
      </div>
      <button class="btn btn-ghost" data-tech="${t.id}">${ico.wrench} اطلب فحص أو تركيب</button>
    </article>`).join('');
  $$('#techGrid [data-tech]').forEach(b=>b.addEventListener('click',()=>{
    const t = techById(b.dataset.tech);
    toast(`اتسجل طلبك عند ${t.name} — هيتواصل معاك خلال ${t.response} (محاكاة)`);
    pushNotif('طلب فني اتسجل', `${t.name} هيتواصل معاك خلال ${t.response}.`);
  }));
}

function renderImpact(){
  const items = [
    {icon:'<path d="M5 17h5l2.5-6 4 11 2.5-5h5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',num:'١٬٢٤٨',label:'جهاز رجع يشتغل بقطعة متبرع بها',pct:82},
    {icon:'<path d="M12 3v18M7 7.5C7 5.6 9.2 4.5 12 4.5s5 1.1 5 3-2 2.7-5 3.4-5 1.6-5 3.6 2.2 3 5 3 5-1.1 5-3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',num:'٤٫٦ مليون ج',label:'وفّرها أصحاب الأجهزة بدل الشراء الجديد',pct:74},
    {icon:'<path d="M5 19c8 1 14-5 14-14-9 0-15 6-14 14Zm0 0c1-5 4-9 9-11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',num:'٣٨ طن',label:'نفايات إلكترونية ما اترمتش في الشارع',pct:63},
    {icon:'<path d="M4 11 12 4l8 7v9h-6v-6H10v6H4v-9Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',num:'٩٦٠ أسرة',label:'جهازها الأساسي رجع من غير قسط جديد',pct:71}
  ];
  $('#impactGrid').innerHTML = items.map(i=>`
    <div class="impact-card">
      <span class="i-ico"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">${i.icon}</svg></span>
      <b>${i.num}</b><span>${i.label}</span>
      <div class="impact-bar"><i style="width:0" data-w="${i.pct}"></i></div>
    </div>`).join('');
  requestAnimationFrame(()=>setTimeout(()=>$$('.impact-bar i').forEach(el=>el.style.width=el.dataset.w+'%'),150));
}

function renderHeroStats(){
  const parts = DONORS.reduce((n,d)=>n+d.parts.filter(p=>p[1]!=='تالفة').length,0);
  const stats = [
    [fmt(DONORS.length),'جهاز متبرع متاح'],
    [fmt(parts),'قطعة سليمة مفحوصة'],
    [fmt(REQUESTS.length),'طلب قطعة منتظر'],
    ['٣٠ يوم','ضمان قطعة وتركيب']
  ];
  $('#heroStats').innerHTML = stats.map(([n,l])=>`<div><dt>${l}</dt><dd>${n}</dd></div>`).join('');
}

function renderFaq(){
  $('#faqList').innerHTML = FAQS.map(([q,a],i)=>`
    <div class="faq-item">
      <button class="faq-q" aria-expanded="false" aria-controls="faq-a-${i}">${q}
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>
      </button>
      <div class="faq-a" id="faq-a-${i}"><p>${a}</p></div>
    </div>`).join('');
  $$('.faq-q').forEach(btn=>btn.addEventListener('click',()=>{
    const item = btn.parentElement, ans = item.querySelector('.faq-a');
    const open = item.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
    ans.style.maxHeight = open ? ans.scrollHeight+'px' : '0';
  }));
}

/* ============ تفاصيل / جواز سفر القطعة ============ */
let lastFocus = null;
function openDetail(id){
  const d = DONORS.find(x=>x.id===id); if(!d) return;
  lastFocus = document.activeElement;
  const t = techById(d.tech) || TECHS[0];
  const good = d.parts.filter(p=>p[1]!=='تالفة');
  const m = state.match ? scoreDonor(d, state.match) : null;
  const condClass = c => c==='تالفة' ? 'cond-bad' : (c==='جيدة' ? 'cond-mid' : 'cond-good');
  $('#drawerBody').innerHTML = `
    <div class="drawer-media" style="--hue-soft:${HUES[d.cat]||''}">${applianceSVG(d.cat)}</div>
    <h2 id="drawerTitle">${esc(SINGULAR[d.cat]||d.cat)} ${esc(d.brand)} ${esc(d.model)}</h2>
    <p class="drawer-sub">${ico.pin} ${esc(d.city)} · على بعد ${fmt(d.dist)} كم · صاحب الجهاز: ${esc(d.owner)}</p>
    <div class="part-chips">
      ${d.verified?`<span class="badge badge-verified">${ico.shield} مفحوص وموثق</span>`:'<span class="badge badge-pending">بانتظار الفحص</span>'}
      ${m?`<span class="badge badge-match">توافق مع جهازك ${fmt(m.score)}٪</span>`:''}
      <span class="badge" style="background:var(--sky-soft);color:var(--sky)">ضمان ٣٠ يوم</span>
    </div>
    ${m&&m.reasons.length?`<div class="match-reasons" style="margin-top:14px"><strong>ليه القطعة دي مناسبة؟</strong><ul>${m.reasons.map(r=>`<li>${esc(r)}</li>`).join('')}</ul></div>`:''}
    <div class="passport">
      <div class="passport-head"><strong>${ico.shield} جواز سفر الجهاز الرقمي</strong><span class="passport-id">AOB-${esc(d.id.toUpperCase())}-2026</span></div>
      <div class="passport-grid">
        <div><span>سبب التبرع</span><b>${esc(d.fault)}</b></div>
        <div><span>عمر الجهاز</span><b>${esc(d.age)}</b></div>
        <div><span>تاريخ الفحص</span><b>${esc(d.inspected)}</b></div>
        <div><span>الفني الفاحص</span><b>${esc(t.name)}</b></div>
        <div><span>تقييم الفني</span><b>${fmt(t.rating)} ★ (${fmt(t.reviews)} تقييم)</b></div>
        <div><span>الضمان</span><b>٣٠ يوم قطعة وتركيب</b></div>
      </div>
    </div>
    <h3 class="sec">الأجزاء وحالتها بصراحة</h3>
    <table class="parts-table">
      <thead><tr><th>القطعة</th><th>الحالة</th><th>سعرها هنا</th><th>جديدة</th><th></th></tr></thead>
      <tbody>${d.parts.map(p=>`<tr>
        <td>${esc(p[0])}</td>
        <td><span class="cond ${condClass(p[1])}">${esc(p[1])}</span></td>
        <td>${p[1]==='تالفة'?'—':fmt(p[2])+' ج'}</td>
        <td style="color:var(--faint)">${fmt(p[3])} ج</td>
        <td>${p[1]==='تالفة'?'':`<button class="btn btn-ghost" style="padding:6px 12px;font-size:.82rem" data-reserve="${esc(p[0])}" data-price="${p[2]}">احجز</button>`}</td>
      </tr>`).join('')}</tbody>
    </table>
    <h3 class="sec">خطوات الحجز والتركيب</h3>
    <ol class="book-steps">
      <li><span class="step-num">١</span>احجز القطعة هنا، وتتحجز باسمك ٢٤ ساعة من غير دفع مقدم.</li>
      <li><span class="step-num">٢</span>${esc(t.name)} يأكد رقم القطعة مع موديل جهازك بصور وفيديو قصير.</li>
      <li><span class="step-num">٣</span>الفني يفك القطعة من المتبرع ويركّبها عندك ويختبر الجهاز قدامك.</li>
      <li><span class="step-num">٤</span>تدفع بعد ما الجهاز يشتغل، ويبدأ ضمان ٣٠ يوم من يوم التركيب.</li>
    </ol>
    <div class="reserve-box" id="reserveBox">
      <div class="row"><span>أرخص قطعة سليمة متاحة</span><b>${fmt(Math.min(...good.map(p=>p[2])))} ج</b></div>
      <div class="row"><span>فك وتركيب واختبار</span><b>٢٥٠ ج</b></div>
      <div class="row"><span>ضمان ٣٠ يوم</span><b>مشمول</b></div>
      <div class="row total"><span>الإجمالي التقريبي من</span><b>${fmt(Math.min(...good.map(p=>p[2]))+250)} ج</b></div>
      <button class="btn btn-primary btn-lg" id="reserveMain">احجز قطعة من الجهاز ده</button>
      <p class="form-note" style="margin-top:10px">حجز تجريبي محلي — مفيش دفع ولا بيانات بتتبعت.</p>
    </div>`;
  $('#overlay').hidden = false;
  $('#drawer').hidden = false;
  document.body.style.overflow = 'hidden';
  $('#drawerClose').focus();
  const doReserve = (part, price) => {
    reservations.push({donor:d.id, part, price, at:new Date().toISOString()});
    store.set('reservations', reservations);
    toast(`اتحجزت «${part}» من ${d.brand} ${d.model} لمدة ٢٤ ساعة`);
    pushNotif('حجز قطعة اتأكد', `${part} من ${d.brand} ${d.model} محجوزة باسمك ٢٤ ساعة.`);
    closeDrawer();
  };
  $$('#drawerBody [data-reserve]').forEach(b=>b.addEventListener('click',()=>doReserve(b.dataset.reserve, +b.dataset.price)));
  $('#reserveMain').addEventListener('click',()=>{
    const best = good.slice().sort((a,b)=>a[2]-b[2])[0];
    doReserve(best[0], best[2]);
  });
}
function closeDrawer(){
  $('#overlay').hidden = true;
  $('#drawer').hidden = true;
  document.body.style.overflow = '';
  if(lastFocus) lastFocus.focus();
}

/* ============ إشعارات وتوست ============ */
function renderNotifs(){
  $('#notifPanel').innerHTML = `<h3>الإشعارات</h3>` + NOTIFS.map(n=>`
    <div class="notif-item"><span class="n-ico">${ico.check}</span>
      <div><p><strong>${esc(n.title)}</strong><br>${esc(n.body)}</p><small>${esc(n.time)}</small></div>
    </div>`).join('');
  const dot = $('#notifDot');
  dot.textContent = fmt(NOTIFS.length);
  dot.style.display = NOTIFS.length ? 'grid' : 'none';
}
function pushNotif(title, body){
  NOTIFS.unshift({title, body, time:'الآن'});
  renderNotifs();
}
function toast(msg){
  const el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML = `<span class="t-ico">${ico.check}</span><span>${esc(msg)}</span>`;
  $('#toasts').appendChild(el);
  setTimeout(()=>{ el.style.opacity='0'; el.style.transition='opacity .3s'; setTimeout(()=>el.remove(),320); }, 3600);
}

/* ============ بحث واقتراحات ============ */
function suggestionPool(){
  const pool = [];
  CATEGORIES.forEach(c=>pool.push({label:c,tag:'نوع جهاز',q:c}));
  ALL_PARTS.forEach(p=>pool.push({label:p,tag:'قطعة',q:p}));
  DONORS.forEach(d=>pool.push({label:`${d.brand} ${d.model}`,tag:d.cat,q:`${d.brand} ${d.model}`}));
  CITIES.forEach(c=>pool.push({label:c,tag:'مدينة',q:c}));
  return pool;
}
function setupSearch(){
  const input = $('#searchInput'), box = $('#suggestions');
  let timer;
  const hide = ()=>{ box.hidden = true; input.setAttribute('aria-expanded','false'); };
  input.addEventListener('input', ()=>{
    clearTimeout(timer);
    timer = setTimeout(()=>{
      state.query = input.value.trim();
      renderDonors();
      const q = state.query.toLowerCase();
      if(q.length < 2){ hide(); return; }
      const hits = suggestionPool().filter(s=>s.label.toLowerCase().includes(q)).slice(0,7);
      if(!hits.length){ hide(); return; }
      box.innerHTML = hits.map(h=>`<button type="button" role="option" data-q="${esc(h.q)}">${ico.pin.replace('14','15')}<span>${esc(h.label)}</span><span class="sug-tag">${esc(h.tag)}</span></button>`).join('');
      box.hidden = false;
      input.setAttribute('aria-expanded','true');
      $$('#suggestions button').forEach(b=>b.addEventListener('click',()=>{
        input.value = b.dataset.q;
        state.query = b.dataset.q;
        hide(); renderDonors();
        document.getElementById('donors').scrollIntoView({behavior:'smooth'});
      }));
    }, 160);
  });
  input.addEventListener('keydown', e=>{ if(e.key==='Escape') hide(); });
  document.addEventListener('click', e=>{ if(!e.target.closest('.search-wrap')) hide(); });
  document.addEventListener('keydown', e=>{
    if(((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k') || (e.key==='/' && !/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName))){
      e.preventDefault(); input.focus();
    }
  });
}

/* ============ نماذج ومودالات ============ */
function openModal(sel){
  lastFocus = document.activeElement;
  $(sel).hidden = false;
  document.body.style.overflow = 'hidden';
  const first = $(sel).querySelector('select,input');
  if(first) first.focus();
}
function closeModals(){
  $$('.modal').forEach(m=>m.hidden = true);
  document.body.style.overflow = '';
  if(lastFocus) lastFocus.focus();
}
function fillSelect(el, items, allLabel){
  el.innerHTML = (allLabel?`<option value="all">${allLabel}</option>`:'') + items.map(i=>`<option value="${esc(i)}">${esc(i)}</option>`).join('');
}
function syncPartOptions(catSel, partSel){
  const update = ()=>fillSelect(partSel, PARTS_BY_CAT[catSel.value] || ALL_PARTS);
  catSel.addEventListener('change', update); update();
}

function setupForms(){
  fillSelect($('#matchCategory'), CATEGORIES);
  fillSelect($('#matchBrand'), BRANDS);
  syncPartOptions($('#matchCategory'), $('#matchPart'));
  fillSelect($('#donorCategory'), CATEGORIES);
  fillSelect($('#donorBrand'), BRANDS);
  fillSelect($('#donorCity'), CITIES);
  fillSelect($('#reqCategory'), CATEGORIES);
  fillSelect($('#reqBrand'), BRANDS);
  fillSelect($('#reqCity'), CITIES);
  syncPartOptions($('#reqCategory'), $('#reqPart'));
  fillSelect($('#filterCity'), CITIES, 'كل المدن');

  $('#matchForm').addEventListener('submit', e=>{
    e.preventDefault();
    state.match = {
      cat: $('#matchCategory').value,
      brand: $('#matchBrand').value,
      model: $('#matchModel').value.trim(),
      part: $('#matchPart').value
    };
    state.sort = 'match'; $('#sortBy').value = 'match';
    const scored = DONORS.map(d=>({d, m:scoreDonor(d,state.match)})).sort((a,b)=>b.m.score-a.m.score);
    const top = scored[0];
    const box = $('#matchResult');
    box.hidden = false;
    box.innerHTML = top && top.m.score >= 50
      ? `أعلى توافق: <strong>${esc(top.d.cat)} ${esc(top.d.brand)} ${esc(top.d.model)}</strong> في ${esc(top.d.city)} بنسبة <strong>${fmt(top.m.score)}٪</strong> — ${esc(top.m.reasons[0]||'')}. رتّبنا كل المتبرعين تحت حسب التوافق.`
      : `لسه مفيش متبرع قوي التوافق مع <strong>${esc(state.match.brand)} ${esc(state.match.model||state.match.cat)}</strong> وقطعة «${esc(state.match.part)}». سيب طلب قطعة وهنبّهك أول ما يظهر متبرع مناسب.`;
    renderDonors();
    document.getElementById('donors').scrollIntoView({behavior:'smooth'});
  });

  $('#donorForm').addEventListener('submit', e=>{
    e.preventDefault();
    const f = new FormData(e.target);
    const price = +f.get('price') || 800;
    const parts = String(f.get('parts')).split(/[،,]/).map(s=>s.trim()).filter(Boolean)
      .map((name,i)=>[name, i===0?'جيدة جدًا':'جيدة', Math.round(price/(i+1)), Math.round(price/(i+1)*2.8)]);
    const donor = {
      id:'u'+Date.now(), cat:f.get('category'), brand:f.get('brand'), model:f.get('model'),
      city:f.get('city'), dist:1.2, fault:f.get('fault'), owner:f.get('owner'),
      verified:false, tech:'t1', inspected:'بانتظار الفحص', age:'غير محدد', parts
    };
    DONORS.unshift(donor);
    const mine = store.get('donors',[]); mine.unshift(donor); store.set('donors', mine);
    state.cat = 'الكل'; state.query=''; state.match = null; state.favOnly = false;
    $('#searchInput').value=''; $('#matchResult').hidden = true;
    renderPills(); renderDonors(); renderHeroStats();
    closeModals(); e.target.reset();
    toast('جهازك المتبرع اتنشر وهيتفحص قبل أول حجز');
    pushNotif('جهاز متبرع اتنشر', `${donor.brand} ${donor.model} ظهر في القائمة وبانتظار الفحص.`);
    document.getElementById('donors').scrollIntoView({behavior:'smooth'});
  });

  $('#requestForm').addEventListener('submit', e=>{
    e.preventDefault();
    const f = new FormData(e.target);
    const req = {
      id:'u'+Date.now(), cat:f.get('category'), brand:f.get('brand'), model:f.get('model'),
      part:f.get('part'), city:f.get('city'), budget:+f.get('budget')||1000,
      owner:f.get('owner'), urgent:false, waiting:'من دلوقتي'
    };
    REQUESTS.unshift(req);
    const mine = store.get('requests',[]); mine.unshift(req); store.set('requests', mine);
    renderRequests(); renderHeroStats();
    closeModals(); e.target.reset();
    toast('طلب القطعة اتنشر، وهنبّهك عند ظهور متبرع متوافق');
    pushNotif('طلب قطعة اتنشر', `طلب «${req.part}» لـ${req.brand} ${req.model} بقى ظاهر للمتبرعين.`);
    document.getElementById('requests').scrollIntoView({behavior:'smooth'});
  });

  $$('.modal').forEach(m=>{
    m.addEventListener('click', e=>{ if(e.target===m || e.target.closest('[data-close]')) closeModals(); });
  });
  document.addEventListener('keydown', e=>{
    if(e.key==='Escape'){ closeModals(); closeDrawer(); $('#notifPanel').hidden = true; }
  });
}

/* ============ فلاتر وتصنيفات ============ */
function renderPills(){
  const cats = ['الكل', ...CATEGORIES];
  $('#categoryPills').innerHTML = cats.map(c=>{
    const n = c==='الكل' ? DONORS.length : DONORS.filter(d=>d.cat===c).length;
    return `<button class="pill ${state.cat===c?'is-active':''}" role="tab" aria-selected="${state.cat===c}" data-cat="${esc(c)}">${esc(c)}<span class="pill-count">${fmt(n)}</span></button>`;
  }).join('');
  $$('#categoryPills .pill').forEach(p=>p.addEventListener('click',()=>{
    state.cat = p.dataset.cat;
    renderPills(); renderDonors();
  }));
}
function setupFilters(){
  $('#filterCity').addEventListener('change', e=>{ state.city = e.target.value; renderDonors(); });
  $('#filterCondition').addEventListener('change', e=>{ state.condition = e.target.value; renderDonors(); });
  $('#filterVerified').addEventListener('change', e=>{ state.verified = e.target.value; renderDonors(); });
  $('#sortBy').addEventListener('change', e=>{ state.sort = e.target.value; renderDonors(); });
  $('#favToggle').addEventListener('click', e=>{
    state.favOnly = !state.favOnly;
    e.currentTarget.setAttribute('aria-pressed', state.favOnly);
    e.currentTarget.classList.toggle('btn-primary', state.favOnly);
    renderDonors();
  });
}

/* ============ ثيم وإشعارات وتنقل ============ */
function setupChrome(){
  const savedTheme = store.get('theme','light');
  document.documentElement.dataset.theme = savedTheme;
  $('#themeToggle').addEventListener('click', ()=>{
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    store.set('theme', next);
    toast(next==='light' ? 'الوضع الفاتح اشتغل' : 'الوضع الداكن اشتغل');
  });
  const panel = $('#notifPanel'), btn = $('#notifBtn');
  btn.addEventListener('click', e=>{
    e.stopPropagation();
    panel.hidden = !panel.hidden;
    btn.setAttribute('aria-expanded', !panel.hidden);
    if(!panel.hidden){ $('#notifDot').style.display='none'; }
  });
  document.addEventListener('click', e=>{ if(!e.target.closest('.notif-wrap')) panel.hidden = true; });

  const openDonor = ()=>openModal('#donorModal');
  $('#openAddDonor').addEventListener('click', openDonor);
  $('#heroAddDonor').addEventListener('click', openDonor);
  $('#bnAdd').addEventListener('click', openDonor);
  $('#openRequest').addEventListener('click', ()=>openModal('#requestModal'));
  $('#emptyRequestBtn').addEventListener('click', ()=>openModal('#requestModal'));
  $('#drawerClose').addEventListener('click', closeDrawer);
  $('#overlay').addEventListener('click', closeDrawer);

  const sections = ['top','match','requests','techs'];
  const links = $$('.bottom-nav .bn-item[href]');
  window.addEventListener('scroll', ()=>{
    let current = 'top';
    sections.forEach(id=>{
      const el = document.getElementById(id);
      if(el && el.getBoundingClientRect().top < innerHeight*0.45) current = id;
    });
    links.forEach(a=>a.classList.toggle('is-active', a.getAttribute('href')==='#'+current));
  }, {passive:true});
}

/* ============ تشغيل ============ */
setupForms();
setupFilters();
setupSearch();
setupChrome();
renderPills();
renderDonors();
renderRequests();
renderTechs();
renderImpact();
renderHeroStats();
renderFaq();
renderNotifs();

/* ============ تجربة غامرة: حركة، مختبر إنقاذ، عدّادات ============ */
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(pointer: fine)').matches;

function setupScrollProgress(){
  const bar = $('#scrollProgress');
  const heroVisual = $('#heroVisual');
  const topbar = $('#topbar');
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + '%';
    if(topbar) topbar.classList.toggle('is-scrolled', scrollY > 40);
    if(!reducedMotion && heroVisual && scrollY < innerHeight){
      heroVisual.style.transform = `translateY(${scrollY * .08}px)`;
    }
  };
  addEventListener('scroll', onScroll, {passive:true});
  onScroll();
}

function setupReveals(){
  const targets = $$('.section-head,.match-card,.lab-shell,.story-strip article,.steps li,.impact-card,.faq-item');
  targets.forEach((el,i)=>{ el.classList.add('reveal'); el.style.transitionDelay = (i % 4) * 70 + 'ms'; });
  if(reducedMotion || !('IntersectionObserver' in window)){
    targets.forEach(el=>el.classList.add('is-visible'));
    return;
  }
  const io = new IntersectionObserver(entries=>{
    entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('is-visible'); io.unobserve(e.target); } });
  },{threshold:.12,rootMargin:'0px 0px -6% 0px'});
  targets.forEach(el=>io.observe(el));
}

function arabicNumber(value, decimals=0){
  return value.toLocaleString('ar-EG',{minimumFractionDigits:decimals,maximumFractionDigits:decimals});
}
function animateCounter(el){
  const original = el.textContent.trim();
  const normalized = original.replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/٬/g,'').replace(/٫/g,'.');
  const match = normalized.match(/([0-9]+(?:\.[0-9]+)?)/);
  if(!match || reducedMotion) return;
  const target = parseFloat(match[1]);
  const decimals = (match[1].split('.')[1] || '').length;
  const prefix = original.slice(0, original.search(/[0-9٠-٩]/));
  const suffix = original.slice(original.search(/[0-9٠-٩]/) + match[1].length + (original.includes('٬') ? 1 : 0));
  const start = performance.now(), duration = 1300;
  const tick = now => {
    const t = Math.min(1,(now-start)/duration);
    const eased = 1 - Math.pow(1-t,3);
    el.textContent = prefix + arabicNumber(target*eased,decimals) + suffix;
    if(t < 1) requestAnimationFrame(tick); else el.textContent = original;
  };
  requestAnimationFrame(tick);
}
function setupCounters(){
  const els = $$('#heroStats dd,.impact-card b');
  if(reducedMotion || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(entries=>{
    entries.forEach(e=>{ if(e.isIntersecting){ animateCounter(e.target); io.unobserve(e.target); } });
  },{threshold:.45});
  els.forEach(el=>io.observe(el));
}

function setupPointerDepth(){
  if(!finePointer || reducedMotion) return;
  $$('.magnetic').forEach(btn=>{
    btn.addEventListener('pointermove',e=>{
      const r = btn.getBoundingClientRect();
      const x = e.clientX - r.left - r.width/2;
      const y = e.clientY - r.top - r.height/2;
      btn.style.transform = `translate(${x*.14}px,${y*.22}px)`;
    });
    btn.addEventListener('pointerleave',()=>btn.style.transform='');
  });
  const heroCard = $('#heroCard');
  const hero = $('#hero');
  if(heroCard && hero){
    hero.addEventListener('pointermove',e=>{
      const r = heroCard.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      heroCard.style.setProperty('--mx',(x*100)+'%');
      heroCard.style.setProperty('--my',(y*100)+'%');
      heroCard.style.transform = `rotateY(${(x-.5)*-7}deg) rotateX(${(y-.5)*7}deg) translateY(-4px)`;
    });
    hero.addEventListener('pointerleave',()=>heroCard.style.transform='');
  }
  document.addEventListener('pointermove',e=>{
    const card = e.target.closest('.card,.impact-card');
    if(!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx',((e.clientX-r.left)/r.width*100)+'%');
    card.style.setProperty('--my',((e.clientY-r.top)/r.height*100)+'%');
  },{passive:true});
}

function setupHeroCanvas(){
  const canvas = $('#heroCanvas');
  if(!canvas) return;
  const ctx = canvas.getContext('2d');
  let w=0,h=0,dpr=1,raf=0,visible=true;
  const mouse = {x:.72,y:.42};
  const organs = Array.from({length:34},(_,i)=>({
    angle:(i/34)*Math.PI*2,
    radius:.18 + (i%7)*.055,
    speed:.00035 + (i%5)*.00012,
    size:1.4 + (i%4),
    hue:i%3
  }));
  function resize(){
    const r = canvas.getBoundingClientRect();
    dpr = Math.min(devicePixelRatio || 1, 1.6);
    w = r.width; h = r.height;
    canvas.width = Math.max(1,w*dpr); canvas.height = Math.max(1,h*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    if(reducedMotion) draw(0);
  }
  function draw(time){
    ctx.clearRect(0,0,w,h);
    const cx = w*.72, cy = h*.46;
    const colors = ['46,230,168','56,189,248','167,139,250'];
    organs.forEach((o,i)=>{
      const a = o.angle + time*o.speed;
      const rx = Math.min(w,h)*o.radius*1.55;
      const ry = Math.min(w,h)*o.radius*.92;
      const x = cx + Math.cos(a)*rx;
      const y = cy + Math.sin(a)*ry;
      const mx = mouse.x*w, my = mouse.y*h;
      const dist = Math.hypot(x-mx,y-my);
      if(dist < 190){
        ctx.strokeStyle = `rgba(${colors[o.hue]},${.22*(1-dist/190)})`;
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(mx,my); ctx.stroke();
      }
      ctx.fillStyle = `rgba(${colors[o.hue]},.78)`;
      ctx.shadowColor = `rgba(${colors[o.hue]},.8)`;
      ctx.shadowBlur = 12;
      ctx.beginPath(); ctx.arc(x,y,o.size,0,Math.PI*2); ctx.fill();
      ctx.shadowBlur = 0;
      if(i % 6 === 0){
        ctx.strokeStyle = `rgba(${colors[o.hue]},.16)`;
        ctx.beginPath(); ctx.ellipse(cx,cy,rx,ry,0,0,Math.PI*2); ctx.stroke();
      }
    });
    if(!reducedMotion && visible) raf = requestAnimationFrame(draw);
  }
  canvas.parentElement.addEventListener('pointermove',e=>{
    const r = canvas.getBoundingClientRect();
    mouse.x = (e.clientX-r.left)/r.width;
    mouse.y = (e.clientY-r.top)/r.height;
  },{passive:true});
  new IntersectionObserver(entries=>{ visible = entries[0].isIntersecting; if(visible && !reducedMotion){ cancelAnimationFrame(raf); raf=requestAnimationFrame(draw); } }).observe(canvas);
  addEventListener('resize',resize,{passive:true});
  resize();
  if(!reducedMotion) raf = requestAnimationFrame(draw);
}

function labBestDonor(cat, part){
  return DONORS
    .map(d=>({d,p:d.parts.find(p=>p[0]===part && p[1]!=='تالفة')}))
    .filter(x=>x.d.cat===cat && x.p)
    .sort((a,b)=>(b.d.verified-a.d.verified) || ((b.p[3]-b.p[2])-(a.p[3]-a.p[2])) || (a.d.dist-b.d.dist))[0] || null;
}
function setupRescueLab(){
  const catSel = $('#labCategory'), partSel = $('#labPart'), range = $('#labRange');
  const stage = $('#labStage'), runBtn = $('#labRun');
  if(!catSel || !partSel || !range || !stage) return;
  fillSelect(catSel,CATEGORIES);
  catSel.value = 'غسالات';
  const syncParts = () => {
    fillSelect(partSel,PARTS_BY_CAT[catSel.value]);
    partSel.value = PARTS_BY_CAT[catSel.value][0];
  };
  const setRangeVisual = () => {
    const v = +range.value;
    stage.classList.toggle('is-alive',v>=72);
    $('#labTravellingPart').style.insetInlineStart = v + '%';
    $('#labStatus').textContent = v>=92 ? 'رجع للحياة' : v>=72 ? 'التركيب نجح تقريبًا' : v>=38 ? 'القطعة في الطريق' : 'جاهز للفحص';
    $('#labRecipientMeta').textContent = v>=72 ? 'النبض رجع والجهاز جاهز للاختبار' : 'حرّك المنزلق وشغّل الإنقاذ';
  };
  const update = () => {
    const found = labBestDonor(catSel.value,partSel.value);
    $('#labDonorVisual').innerHTML = applianceSVG(catSel.value);
    $('#labRecipientVisual').innerHTML = applianceSVG(catSel.value);
    $('#labTravellingPart').textContent = partSel.value;
    if(!found){
      $('#labDonorName').textContent = 'لا يوجد متبرع Demo مطابق';
      $('#labDonorMeta').textContent = 'جرّب قطعة أو جهازًا آخر';
      $('#labScore').textContent = '—';
      $('#labSaving').textContent = '—';
      return;
    }
    const {d,p} = found;
    const conditionScore = p[1]==='ممتازة' ? 96 : p[1]==='جيدة جدًا' ? 91 : 85;
    const score = Math.min(99,conditionScore + (d.verified?3:-4) - Math.min(5,Math.round(d.dist/3)));
    $('#labDonorName').textContent = `${SINGULAR[d.cat]} ${d.brand} ${d.model}`;
    $('#labDonorMeta').textContent = `${d.city} • ${d.verified?'مفحوص وموثق':'بانتظار الفحص'} • ${p[1]}`;
    $('#labRecipientName').textContent = `${SINGULAR[catSel.value]} واقفة على ${partSel.value}`;
    $('#labScore').textContent = fmt(score)+'٪';
    $('#labSaving').textContent = fmt(p[3]-p[2])+' جنيه';
    setRangeVisual();
  };
  catSel.addEventListener('change',()=>{ syncParts(); range.value=18; stage.classList.remove('is-running'); update(); });
  partSel.addEventListener('change',()=>{ range.value=18; stage.classList.remove('is-running'); update(); });
  range.addEventListener('input',()=>{ stage.classList.remove('is-running'); setRangeVisual(); });
  runBtn.addEventListener('click',()=>{
    update();
    stage.classList.remove('is-running');
    void stage.offsetWidth;
    if(reducedMotion){
      range.value=100; setRangeVisual();
      toast('عملية الإنقاذ التجريبية اكتملت: القطعة وصلت والجهاز رجع للحياة');
      return;
    }
    stage.classList.add('is-running');
    const from = +range.value, start = performance.now(), duration = 1800;
    runBtn.disabled = true;
    runBtn.textContent = 'القطعة بتتنقل دلوقتي…';
    const tick = now => {
      const t = Math.min(1,(now-start)/duration);
      const eased = 1-Math.pow(1-t,3);
      range.value = Math.round(from + (100-from)*eased);
      setRangeVisual();
      if(t<1) requestAnimationFrame(tick);
      else{
        runBtn.disabled = false;
        runBtn.textContent = 'شغّل عملية الإنقاذ';
        toast('عملية الإنقاذ التجريبية اكتملت: القطعة وصلت والجهاز رجع للحياة');
      }
    };
    requestAnimationFrame(tick);
  });
  syncParts();
  update();
}

setupScrollProgress();
setupReveals();
setupCounters();
setupPointerDepth();
setupHeroCanvas();
setupRescueLab();

/* ============ Lusion-spirit interactions (original) ============ */
function setupPreloader(){
  const pre=$('#preloader'),count=$('#preloaderCount'),bar=$('#preloaderBar');
  if(!pre) return;
  if(reducedMotion){ pre.classList.add('done'); setTimeout(()=>pre.remove(),60); return; }
  const start=performance.now(),dur=850;
  const tick=now=>{
    const t=Math.min(1,(now-start)/dur),v=Math.round(t*100);
    count.textContent=fmt(v)+'٪'; bar.style.width=v+'%';
    if(t<1) requestAnimationFrame(tick);
    else{ pre.classList.add('done'); setTimeout(()=>pre.remove(),520); }
  };
  requestAnimationFrame(tick);
}
function setupMenu(){
  const btn=$('#menuBtn'),panel=$('#menuPanel');
  if(!btn||!panel) return;
  const close=()=>{panel.hidden=true;btn.setAttribute('aria-expanded','false');};
  btn.addEventListener('click',e=>{e.stopPropagation();panel.hidden=!panel.hidden;btn.setAttribute('aria-expanded',String(!panel.hidden));});
  panel.addEventListener('click',e=>{if(e.target.closest('a'))close();});
  document.addEventListener('click',e=>{if(!e.target.closest('#menuPanel,#menuBtn'))close();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')close();});
  const add=()=>{close();openModal('#donorModal');};
  $('#menuAddDonor')?.addEventListener('click',add);
  $('#finaleAddDonor')?.addEventListener('click',()=>openModal('#donorModal'));
}
function setupCursorAndTilt(){
  const glow=$('#cursorGlow');
  if(finePointer&&!reducedMotion&&glow){
    addEventListener('pointermove',e=>{glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px';},{passive:true});
  } else if(glow) glow.remove();
  if(!finePointer||reducedMotion) return;
  document.addEventListener('pointermove',e=>{
    const card=e.target.closest('.card,.story-strip article,.impact-card,.steps li,.showreel');
    $$('.tilting').forEach(c=>{if(c!==card){c.classList.remove('tilting');c.style.transform='';}});
    if(!card) return;
    const r=card.getBoundingClientRect();
    const x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
    card.classList.add('tilting');
    card.style.transform=`perspective(900px) rotateY(${x*7}deg) rotateX(${-y*7}deg) translateY(-5px)`;
  },{passive:true});
  document.addEventListener('pointerleave',()=>$$('.tilting').forEach(c=>{c.classList.remove('tilting');c.style.transform='';}));
}
function drawCore(ctx,w,h,time,px,py,explode){
  ctx.clearRect(0,0,w,h);
  const cx=w/2,cy=h/2,R=Math.min(w,h)*.34;
  const rot=time*.00045+px*1.5, tilt=py*.55;
  const parts=[];
  // interlocking cylinders: motor body, fan, compressor, board, drum ring
  const cyl=(x,y,len,rad,ang,cols)=>{
    const dx=Math.cos(ang),dy=Math.sin(ang),nx=-dy,ny=dx;
    const g=ctx.createLinearGradient(x-nx*rad,y-ny*rad,x+nx*rad,y+ny*rad);
    cols.forEach((c,i)=>g.addColorStop(i/(cols.length-1),c));
    ctx.fillStyle=g;ctx.beginPath();
    ctx.moveTo(x-nx*rad,y-ny*rad);ctx.lineTo(x+dx*len-nx*rad,y+dy*len-ny*rad);
    ctx.lineTo(x+dx*len+nx*rad,y+dy*len+ny*rad);ctx.lineTo(x+nx*rad,y+ny*rad);ctx.closePath();ctx.fill();
    ctx.beginPath();ctx.ellipse(x+dx*len,y+dy*len,rad,rad*.42,ang,0,Math.PI*2);ctx.fillStyle=cols[1];ctx.fill();
    ctx.beginPath();ctx.ellipse(x,y,rad,rad*.42,ang,0,Math.PI*2);ctx.fillStyle=cols[cols.length-1];ctx.fill();
  };
  for(let i=0;i<7;i++){
    const a=rot+i*(Math.PI*2/7);
    const dist=R*(.52+explode*.5+Math.sin(time*.001+i)*.035);
    parts.push({x:cx+Math.cos(a)*dist,y:cy+Math.sin(a)*dist*.72+Math.sin(tilt+i)*8,a});
  }
  // connecting blue arc
  ctx.strokeStyle='rgba(36,87,255,.9)';ctx.lineWidth=Math.max(5,R*.045);ctx.lineCap='round';
  ctx.beginPath();ctx.ellipse(cx,cy,R*1.18,R*.82,rot*.25,rot,rot+Math.PI*1.35);ctx.stroke();
  parts.forEach((pt,i)=>{
    const cols=i%3===0?['#050607','#4b5568','#f4f6fb']:i%3===1?['#123a8f','#2457ff','#bcd2ff']:['#20242e','#8b95a9','#ffffff'];
    cyl(pt.x,pt.y,R*.52,R*.17,pt.a+Math.PI/2,cols);
  });
  // central motor + fan
  const mg=ctx.createRadialGradient(cx-R*.18,cy-R*.22,R*.05,cx,cy,R*.62);
  mg.addColorStop(0,'#ffffff');mg.addColorStop(.45,'#aeb9cc');mg.addColorStop(1,'#171b24');
  ctx.fillStyle=mg;ctx.beginPath();ctx.arc(cx,cy,R*.46,0,Math.PI*2);ctx.fill();
  ctx.save();ctx.translate(cx,cy);ctx.rotate(-time*.0016-px*2);
  for(let i=0;i<6;i++){ctx.rotate(Math.PI/3);ctx.fillStyle=i%2?'#2457ff':'#eef2fb';ctx.beginPath();ctx.ellipse(R*.25,0,R*.24,R*.095,.5,0,Math.PI*2);ctx.fill();}
  ctx.restore();
  ctx.fillStyle='#07080a';ctx.beginPath();ctx.arc(cx,cy,R*.13,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#38bdf8';ctx.beginPath();ctx.arc(cx,cy,R*.055,0,Math.PI*2);ctx.fill();
}
function setupCoreCanvas(canvas,finale=false){
  if(!canvas) return;
  const ctx=canvas.getContext('2d');
  let w=0,h=0,px=0,py=0,tpx=0,tpy=0,visible=true,raf=0,dragging=false,lastX=0;
  const resize=()=>{
    const r=canvas.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,1.7);
    w=r.width;h=r.height;canvas.width=Math.max(1,w*dpr);canvas.height=Math.max(1,h*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    if(reducedMotion) drawCore(ctx,w,h,1200,0,0,.25);
  };
  const frame=t=>{
    px+=(tpx-px)*.06;py+=(tpy-py)*.06;
    const rect=canvas.getBoundingClientRect();
    const prog=Math.min(1,Math.max(0,(innerHeight-rect.top)/(innerHeight+rect.height)));
    drawCore(ctx,w,h,t,px,py,finale?.35:prog*.75);
    if(visible&&!reducedMotion) raf=requestAnimationFrame(frame);
  };
  const host=finale?canvas.parentElement:$('#hero');
  host?.addEventListener('pointermove',e=>{
    const r=canvas.getBoundingClientRect();
    tpx=Math.max(-1,Math.min(1,((e.clientX-r.left)/r.width-.5)*2));
    tpy=Math.max(-1,Math.min(1,((e.clientY-r.top)/r.height-.5)*2));
    if(dragging){tpx+=(e.clientX-lastX)*.01;lastX=e.clientX;}
  },{passive:true});
  canvas.addEventListener('pointerdown',e=>{dragging=true;lastX=e.clientX;canvas.setPointerCapture?.(e.pointerId);});
  canvas.addEventListener('pointerup',()=>dragging=false);
  canvas.addEventListener('pointercancel',()=>dragging=false);
  new IntersectionObserver(en=>{visible=en[0].isIntersecting;if(visible&&!reducedMotion){cancelAnimationFrame(raf);raf=requestAnimationFrame(frame);}}).observe(canvas);
  addEventListener('resize',resize,{passive:true});
  resize(); if(!reducedMotion) raf=requestAnimationFrame(frame);
}
function setupArcAndShowreel(){
  const path=$('#blueArcPath');
  if(path){
    const onScroll=()=>{
      const r=path.closest('.intro').getBoundingClientRect();
      const p=Math.min(1,Math.max(0,(innerHeight-r.top)/(innerHeight+r.height*.6)));
      path.style.strokeDashoffset=String(2400*(1-p));
    };
    addEventListener('scroll',onScroll,{passive:true});onScroll();
  }
  const reel=$('#showreel');
  reel?.addEventListener('click',()=>{
    const playing=reel.classList.toggle('playing');
    reel.querySelector('.showreel-play').textContent=playing?'❚❚':'▶';
    reel.querySelector('small').textContent=playing?'القطعة بتتنقل من المتبرع للجهاز المحتاج… اضغط للإيقاف':'من متبرع مفحوص… لجهاز رجع للحياة — اضغط للتشغيل';
    if(playing) toast('عرض رحلة القطعة شغال — جرّب مختبر الإنقاذ تحت');
  });
  // lab drag: pointer on stage moves slider
  const stage=$('#labStage'),range=$('#labRange');
  if(stage&&range){
    let down=false;
    const set=e=>{const r=stage.getBoundingClientRect();const v=Math.round(Math.min(1,Math.max(0,(e.clientX-r.left)/r.width))*100);range.value=100-v;range.dispatchEvent(new Event('input',{bubbles:true}));};
    stage.addEventListener('pointerdown',e=>{if(e.target.closest('button,select,input'))return;down=true;set(e);});
    stage.addEventListener('pointermove',e=>{if(down)set(e);});
    addEventListener('pointerup',()=>down=false);
  }
}
setupPreloader();
setupMenu();
setupCursorAndTilt();
setupCoreCanvas($('#coreCanvas'));
setupCoreCanvas($('#finaleCanvas'),true);
setupArcAndShowreel();

/* ============ أدوات ذكية: أقرب/مقارنة/تنبيه/تكلفة/حالة/مشاركة/بحث ============ */
const compareIds = new Set(store.get('compare',[]));
function bestPart(d){ return d.parts.filter(p=>p[1]!=='تالفة').sort((a,b)=>a[2]-b[2])[0]; }
function renderCompare(){
  const box=$('#compareResult'); if(!box) return;
  const items=[...compareIds].map(id=>DONORS.find(d=>d.id===id)).filter(Boolean);
  $$('#donorGrid [data-compare]').forEach(b=>{const on=compareIds.has(b.dataset.compare);b.setAttribute('aria-pressed',String(on));b.textContent=on?'في المقارنة ✓':'قارن';});
  if(items.length<2){ box.innerHTML=`<p class="tool-empty">اخترت ${fmt(items.length)} من ٣ — اختار جهازين على الأقل من القائمة للمقارنة.</p>`; return; }
  box.innerHTML=`<div style="overflow-x:auto"><table class="compare-table"><thead><tr><th>وجه المقارنة</th>${items.map(d=>`<th>${esc(SINGULAR[d.cat])} ${esc(d.brand)} ${esc(d.model)}</th>`).join('')}</tr></thead><tbody>
    <tr><td>أرخص قطعة سليمة</td>${items.map(d=>{const p=bestPart(d);return `<td>${esc(p[0])} — ${fmt(p[2])} ج</td>`;}).join('')}</tr>
    <tr><td>حالتها</td>${items.map(d=>`<td>${esc(bestPart(d)[1])}</td>`).join('')}</tr>
    <tr><td>سعرها جديدة / التوفير</td>${items.map(d=>{const p=bestPart(d);return `<td>${fmt(p[3])} ج / وفّر ${fmt(Math.round((1-p[2]/p[3])*100))}٪</td>`;}).join('')}</tr>
    <tr><td>المسافة والمدينة</td>${items.map(d=>`<td>${fmt(d.dist)} كم — ${esc(d.city)}</td>`).join('')}</tr>
    <tr><td>التحقق والضمان</td>${items.map(d=>`<td>${d.verified?'مفحوص وموثق':'بانتظار الفحص'} · ضمان ٣٠ يوم</td>`).join('')}</tr>
  </tbody></table></div>`;
}
function renderBookingStatus(){
  const box=$('#bookingStatus'); if(!box) return;
  const reqs=store.get('requests',[]);
  if(!reservations.length&&!reqs.length){ box.innerHTML='<p class="tool-empty">مفيش حجوزات أو طلبات لسه — احجز قطعة أو سيب طلب وهتظهر حالته هنا.</p>'; return; }
  box.innerHTML=
    reservations.map(r=>{const d=DONORS.find(x=>x.id===r.donor);return `<div class="tool-row"><div><strong>حجز: ${esc(r.part)}${d?` من ${esc(d.brand)} ${esc(d.model)}`:''}</strong><small>${fmt(r.price)} جنيه · محجوزة ٢٤ ساعة · Demo</small><div class="status-steps"><span class="done">اتحجزت</span><span>تأكيد رقم القطعة</span><span>فك وتركيب</span><span>ضمان ٣٠ يوم</span></div></div><span class="badge badge-match">قيد التأكيد</span></div>`;}).join('')+
    reqs.map(r=>`<div class="tool-row"><div><strong>طلب: ${esc(r.part)} لـ${esc(r.brand)} ${esc(r.model)}</strong><small>ميزانية حتى ${fmt(r.budget)} جنيه · ${esc(r.city)} · Demo</small><div class="status-steps"><span class="done">اتنشر</span><span>بنطابق متبرع</span><span>تنبيه عند التوفر</span></div></div><span class="badge badge-verified">بيتطابق</span></div>`).join('');
}
function checkAlerts(newDonor){
  const alerts=store.get('alerts',[]);
  alerts.forEach(al=>{
    const hit=DONORS.find(d=>d.brand===al.brand&&d.parts.some(p=>p[0]===al.part&&p[1]!=='تالفة'));
    if(hit) pushNotif('القطعة اللي مستنيها ظهرت',`«${al.part}» لـ${al.brand} متاحة عند ${hit.brand} ${hit.model} في ${hit.city} (Demo).`);
  });
  if(newDonor&&alerts.length) renderBookingStatus();
}
function setupSmartTools(){
  const nearCity=$('#nearCity'); if(!nearCity) return;
  fillSelect(nearCity,CITIES);
  fillSelect($('#alertPart'),ALL_PARTS); fillSelect($('#alertBrand'),BRANDS);
  const nearBox=$('#nearResult');
  const showNearest=(label,sorted)=>{
    nearBox.innerHTML=`<p><strong>${esc(label)}</strong> — أقرب متبرعين Demo:</p>`+sorted.slice(0,3).map(d=>`<div class="tool-row"><div><strong>${esc(SINGULAR[d.cat])} ${esc(d.brand)} ${esc(d.model)}</strong><small>${esc(d.city)} · على بعد ${fmt(d.dist)} كم · ${d.verified?'مفحوص':'بانتظار الفحص'}</small></div><span style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn btn-primary" data-near-detail="${d.id}">التفاصيل</button><a class="btn btn-ghost" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(d.city+' مصر')}">الاتجاهات</a></span></div>`).join('');
    $$('#nearResult [data-near-detail]').forEach(b=>b.addEventListener('click',()=>openDetail(b.dataset.nearDetail)));
  };
  $('#nearByCity').addEventListener('click',()=>{
    const city=nearCity.value;
    const sorted=[...DONORS].sort((a,b)=>((b.city===city)-(a.city===city))||(a.dist-b.dist));
    state.city=city; const fc=$('#filterCity'); if(fc) fc.value=city; renderDonors();
    showNearest(`الأقرب لمدينة ${city}`,sorted);
    toast(`رتبنا المتبرعين حسب القرب من ${city}`);
  });
  $('#nearByGeo').addEventListener('click',()=>{
    if(!navigator.geolocation){ toast('المتصفح مش داعم تحديد الموقع — اختار مدينتك يدويًا'); return; }
    nearBox.innerHTML='<p>بنطلب إذن الموقع من المتصفح…</p>';
    navigator.geolocation.getCurrentPosition(
      pos=>{ showNearest('حسب موقعك الحالي (بإذنك)',[...DONORS].sort((a,b)=>a.dist-b.dist)); toast('لقينا أقرب متبرعين Demo لموقعك'); },
      ()=>{ nearBox.innerHTML='<p class="tool-empty">ما اتسمحش بالموقع — عادي، اختار مدينتك من القائمة واضغط «رتّب بالأقرب».</p>'; },
      {timeout:8000}
    );
  });
  $('#alertForm').addEventListener('submit',e=>{
    e.preventDefault();
    const al={part:$('#alertPart').value,brand:$('#alertBrand').value,at:new Date().toISOString()};
    const alerts=store.get('alerts',[]); alerts.unshift(al); store.set('alerts',alerts);
    const hit=DONORS.find(d=>d.brand===al.brand&&d.parts.some(p=>p[0]===al.part&&p[1]!=='تالفة'));
    $('#alertResult').innerHTML=hit
      ? `<div class="tool-row"><div><strong>موجودة دلوقتي!</strong><small>«${esc(al.part)}» لـ${esc(al.brand)} عند ${esc(hit.brand)} ${esc(hit.model)} في ${esc(hit.city)} (Demo)</small></div><button class="btn btn-primary" id="alertOpen">افتح التفاصيل</button></div>`
      : `<p>التنبيه اتفعّل لـ«${esc(al.part)}» ${esc(al.brand)} — هنبّهك هنا أول ما تظهر في البيانات أو تضيف متبرع مطابق.</p>`;
    $('#alertOpen')?.addEventListener('click',()=>openDetail(hit.id));
    pushNotif('تنبيه توفر اتفعّل',`هنبّهك عند توفر «${al.part}» لـ${al.brand}.`);
  });
  $('#costForm').addEventListener('submit',e=>{
    e.preventDefault();
    const part=+$('#costPart').value,newP=+$('#costNew').value,labor=+$('#costLabor').value;
    const total=part+labor,save=newP-total,pct=newP?Math.round(save/newP*100):0;
    $('#costResult').innerHTML=`<div class="tool-row"><div><strong>الإصلاح الكلي: ${fmt(total)} جنيه</strong><small>قطعة ${fmt(part)} + فك وتركيب ${fmt(labor)} + ضمان ٣٠ يوم</small></div><span class="badge ${save>0?'badge-match':'badge-urgent'}">${save>0?`توفير ${fmt(save)} ج (${fmt(pct)}٪)`:'الجديد أرخص'}</span></div><p>${save>0?'الإصلاح أوفر بكتير من شراء الجديد — وبيقلل نفايات إلكترونية.':'بالأرقام دي الشراء الجديد أنسب؛ جرّب قطعة متبرع أرخص.'}</p>`;
  });
  $('#partSearchForm').addEventListener('submit',e=>{
    e.preventDefault();
    const q=($('#partNumber').value||'').trim().toLowerCase();
    const file=$('#partImage').files?.[0];
    const fileQ=file?file.name.replace(/\.[^.]+$/,'').replace(/[-_]+/g,' ').toLowerCase():'';
    const terms=(q+' '+fileQ).split(/\s+/).filter(t=>t.length>1);
    const box=$('#partSearchResult');
    if(!terms.length){ box.innerHTML='<p class="tool-empty">اكتب رقم جواز/موديل أو ارفع صورة ملصق الأول.</p>'; return; }
    const scored=DONORS.map(d=>{
      const hay=`aob-${d.id}-2026 ${d.brand} ${d.model} ${d.cat} ${d.parts.map(p=>p[0]).join(' ')}`.toLowerCase();
      return {d,score:terms.filter(t=>hay.includes(t)).length};
    }).filter(x=>x.score>0).sort((a,b)=>b.score-a.score);
    const preview=file?`<img alt="صورة الملصق المرفوعة" src="${URL.createObjectURL(file)}" style="width:120px;height:90px;object-fit:cover;border-radius:14px">`:'';
    box.innerHTML=(preview?`<div class="tool-row">${preview}<small>الصورة اتقرت محليًا على جهازك بس، ومفيش حاجة اتبعتت.</small></div>`:'')+
      (scored.length?scored.slice(0,3).map(({d})=>`<div class="tool-row"><div><strong>${esc(SINGULAR[d.cat])} ${esc(d.brand)} ${esc(d.model)}</strong><small>جواز AOB-${esc(d.id.toUpperCase())}-2026 · ${esc(d.city)}</small></div><button class="btn btn-primary" data-ps-detail="${d.id}">التفاصيل</button></div>`).join('')
      :'<p class="tool-empty">مفيش تطابق في بيانات Demo — جرّب رقم جواز مثل AOB-D1-2026 أو اسم موديل.</p>');
    $$('#partSearchResult [data-ps-detail]').forEach(b=>b.addEventListener('click',()=>openDetail(b.dataset.psDetail)));
  });
  $('#compareClear').addEventListener('click',()=>{compareIds.clear();store.set('compare',[]);renderCompare();});
  document.addEventListener('click',async e=>{
    const cmp=e.target.closest('[data-compare]');
    if(cmp){
      const id=cmp.dataset.compare;
      if(compareIds.has(id)) compareIds.delete(id);
      else{ if(compareIds.size>=3){toast('المقارنة لحد ٣ أجهزة — امسح واحد الأول');return;} compareIds.add(id); }
      store.set('compare',[...compareIds]); renderCompare();
      if(compareIds.size>=2) document.getElementById('tools').scrollIntoView({behavior:'smooth'});
      return;
    }
    const sh=e.target.closest('[data-share]');
    if(sh){
      const d=DONORS.find(x=>x.id===sh.dataset.share); if(!d) return;
      const text=`${SINGULAR[d.cat]} ${d.brand} ${d.model} متبرعة بقطع مفحوصة في ${d.city} — بنك أعضاء الأجهزة (Demo)`;
      const url=location.href.split('#')[0]+'#donors';
      try{
        if(navigator.share){ await navigator.share({title:'بنك أعضاء الأجهزة',text,url}); }
        else{ await navigator.clipboard.writeText(text+' '+url); toast('رابط الإعلان اتنسخ — الصقه وشاركه'); }
      }catch{ /* user cancelled share */ }
    }
  });
  renderCompare();
  renderBookingStatus();
  // refresh booking status after reserve/request toasts
  document.addEventListener('click',e=>{ if(e.target.closest('[data-reserve],#reserveMain')) setTimeout(renderBookingStatus,350); });
  $('#requestForm')?.addEventListener('submit',()=>setTimeout(renderBookingStatus,350));
  $('#donorForm')?.addEventListener('submit',()=>setTimeout(()=>{checkAlerts(true);renderCompare();},350));
}
setupSmartTools();
