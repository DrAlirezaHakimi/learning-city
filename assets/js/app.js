
'use strict';
const ALPH=[...'آابپتثجچحخدذرزژسشصضطظعغفقکگلمنوهی'];
const DEFAULT=['آ','ا','ب','د','م','س'];
// Each entry: ordinary spelling, manually chosen orthographic syllable segments, optional picture cue.
const RAW=`آب|آب|💧
بابا|با/با|👨
باد|باد|🌬️
بام|بام|
دام|دام|
داد|داد|
آدم|آ/دَم|🧍
آمد|آ/مَد|
آباد|آ/باد|
بادام|با/دام|🌰
ما|ما|
با|با|
سام|سام|
سبد|سَ/بَد|🧺
اسب|اَسب|🐴
آسمان|آس/مان|🌌
مادر|ما/دَر|👩
برادر|بَ/را/دَر|👦
پدر|پِ/دَر|👨
باران|با/ران|🌧️
نان|نان|🍞
انار|اَ/نار|
انبار|اَن/بار|
آنان|آ/نان|
دانا|دا/نا|
دندان|دَن/دان|🦷
دست|دَست|✋
پا|پا|🦶
پتو|پَ/تو|🛏️
توت|توت|
تاب|تاب|
تابان|تا/بان|
ببر|بَ/بْر|🐯
برف|بَرف|❄️
دریا|دَر/یا|🌊
دما|دَ/ما|🌡️
در|دَر|🚪
سیب|سیب|🍎
سیر|سیر|🧄
سبز|سَبز|🟢
سر|سَر|
سارا|سا/را|
سرباز|سَر/باز|💂
تیر|تیر|
تار|تار|
توپ|توپ|⚽
پرتاب|پَر/تاب|
آتش|آ/تَش|🔥
شیر|شیر|🦁
شیرین|شی/رین|
شب|شَب|🌙
شمع|شَمع|🕯️
شانه|شا/نِه|
شادی|شا/دی|😊
شادیان||
گربه|گُر/بِه|🐱
سگ|سَگ|🐶
گل|گُل|🌷
گلدان|گُل/دان|🪴
گاو|گاو|🐄
گوسفند|گو/سْفَند|🐑
مرغ|مُرغ|🐔
ماهی|ما/هی|🐟
ماه|ماه|🌕
خورشید|خور/شید|☀️
خرگوش|خَر/گوش|🐰
خروس|خُ/روس|🐓
خانه|خا/نِه|🏠
خواب|خواب|😴
خوب|خوب|
خاک|خاک|
خربزه|خَر/بُ/زِه|🍈
خیار|خی/یار|🥒
چای|چای|🍵
چتر|چَتر|☂️
چشم|چَشم|👁️
چوب|چوب|🪵
چرخ|چَرخ|🛞
جوجه|جو/جِه|🐥
جنگل|جَن/گَل|🌳
جارو|جا/رو|🧹
جیب|جیب|
کتاب|کِ/تاب|📚
کلاس|کِ/لاس|🏫
کفش|کَفش|👟
کلاه|کُ/لاه|🧢
کبوتر|کَ/بو/تَر|🕊️
کدو|کَ/دو|🎃
کیک|کیک|🍰
کوه|کوه|⛰️
کلید|کِ/لید|🔑
لیوان|لی/وان|🥛
لباس|لِ/باس|👕
لب|لَب|👄
لبخند|لَب/خَند|🙂
موز|موز|🍌
مداد|مِ/داد|✏️
مدرسه|مَد/رِ/سِه|🏫
میز|میز|
مورچه|مور/چِه|🐜
میمون|می/مون|🐒
مروارید|مُر/وا/رید|
هوا|هَ/وا|
هلو|هُ/لو|🍑
هندوانه|هِن/دُ/وا/نِه|🍉
هویج|هَ/ویج|🥕
هدهد|هُد/هُد|
یار|یار|
یاس|یاس|
یخ|یَخ|🧊
پنیر|پَ/نیر|🧀
پروانه|پَر/وا/نِه|🦋
پرنده|پَ/رَن/دِه|🐦
پل|پُل|🌉
پنگوئن||🐧
پسته|پِس/تِه|
پرچم|پَر/چَم|🏳️
فیل|فیل|🐘
فنجان|فِن/جان|☕
فندق|فَن/دُق|
فرش|فَرش|
روباه|رو/باه|🦊
رود|رود|
رنگ|رَنگ|🎨
روز|روز|🌞
زنبور|زَن/بور|🐝
زرافه|زَ/را/فِه|🦒
زمین|زَ/مین|🌍
زنگ|زَنگ|🔔
زیتون|زِی/تون|🫒
ژله|ژِ/لِه|
مژه|مُ/ژِه|
ژاکت|ژا/کِت|🧥
لاک|لاک|
لاک‌پشت|لاک/پُشت|🐢
قلم|قَ/لَم|🖊️
قاشق|قا/شُق|🥄
قند|قَند|
قوری|قو/ری|🫖
قارچ|قارچ|🍄
قایق|قا/یِق|⛵
صابون|صا/بون|🧼
صندلی|صَن/دَ/لی|🪑
صبح|صُبح|🌅
صدف|صَ/دَف|🐚
ضرب|ضَرب|
حوض|حَوض|
حوله|حو/لِه|
حلزون|حَل/زون|🐌
حرف|حَرف|
حیاط|حَ/یاط|
طوطی|طو/طی|🦜
طناب|طَ/ناب|
طبقه|طَ/بَ/قِه|
ظرف|ظَرف|🍽️
ظهر|ظُهر|
عسل|عَ/سَل|🍯
عینک|عَی/نَک|👓
عروسک|عَ/رو/سَک|🧸
عقاب|عُ/قاب|🦅
عکس|عَکس|🖼️
غذا|غَ/ذا|🍲
غار|غار|
غنچه|غُن/چِه|
ذرت|ذُرْ/رَت|🌽
ذره||
مثلث|مُ/ثَلْ/لَث|🔺
ثروت|ثَر/وَت|
کاغذ|کا/غَذ|📄
بازی|با/زی|🎮
دوست|دوست|
آبی|آ/بی|🔵
قرمز|قِر/مِز|🔴
زرد|زَرد|🟡
نشست|نِ/شَست|
رفت|رَفت|
دید|دید|
خورد|خورد|
خواند|خواند|
گفت|گُفت|
رفتار|رَف/تار|
باغ|باغ|
باغچه|باغ/چِه|
مرد|مَرد|
زن|زَن|
مردم|مَر/دُم|
بست|بَست|
برد|بُرد|
دارد|دا/رَد|
است|اَست|
بود|بود|
آمدند|آ/مَ/دَند|
دادم|دا/دَم|
ساعت|سا/عَت|⏰
ستاره|سِ/تا/رِه|⭐
ابر|اَبر|☁️
زمستان|زِ/مِس/تان|
بهار|بَ/هار|
تابستان|تا/بِس/تان|
پاییز|پا/ییز|🍂`;
const norm=s=>s.normalize('NFC').replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[\u064B-\u065F\u0670\u200c\u200d\u0640]/g,'');
// Keep only syllables whose displayed spelling reconstructs the original exactly. Exceptions involving unwritten sounds, doubled consonants or ambiguous pronunciation are disabled.
const EXCLUDE_SYL=new Set(['ببر','گوسفند','خیار','خواب','خورشید','خورد','خواند','ذرت','مثلث','ذره','پنگوئن','شیر','شادیان','دام','تیر','تار','سیر','سر','در','لاک','زنگ','گل','شمع','عینک','زیتون','هویج','هندوانه','خربزه','قاشق','حوض','حوله','صبح','ظهر','عقاب','آباد','زمستان','تابستان','گاو','هدهد','مروارید','شانه','جوجه']);
const WORDS=RAW.trim().split('\n').map(l=>{let [w,s,e]=l.split('|');let syl=s?s.split('/'):[];if(EXCLUDE_SYL.has(w)||norm(syl.join(''))!==norm(w))syl=[];return {w,syl,e:e||''}}).filter(x=>x.w!=='شادیان');
const SENTENCES=`بابا آب داد.
بابا آمد.
آدم آمد.
سام آمد.
بابا بادام داد.
مادر آمد.
بابا نان داد.
مادر نان داد.
بابا انار داد.
سارا آب داد.
سارا آمد.
مادر سبد دارد.
بابا در را بست.
سارا سیب دارد.
باران آمد.
بابا سیب داد.
سارا انار دارد.
مادر به سارا آب داد.
امیر به مدرسه رفت.
علی کتاب دارد.
سارا کتاب خواند.
بابا به خانه آمد.
گربه آب خورد.
خرگوش هویج خورد.
پرنده پرواز کرد.
کودک توپ دارد.
مادر نان خرید.
هوا سرد است.
هوا گرم است.
آسمان آبی است.
گل قرمز است.
برف سفید است.
خورشید تابید.
مریم به باغ رفت.
علی مداد دارد.
علی توپ را برد.
مادر غذا پخت.
ما با هم بازی کردیم.
ما به مدرسه رفتیم.
من کتاب دارم.
من آب می‌نوشم.
من سیب خوردم.
دوست من آمد.
ماهی در آب است.
زنبور عسل دارد.
طوطی روی شاخه نشست.
بچه‌ها در حیاط بازی کردند.
مادر یک ظرف شست.
عینک روی میز است.
فیل بزرگ است.
من دست‌هایم را می‌شویم.
من مدرسه را دوست دارم.
سارا به گل آب داد.
مادر برای من کتاب خواند.
پرنده روی درخت نشست.
ما در پارک بازی کردیم.
بابا از بازار برگشت.
هندوانه شیرین است.`.split('\n');
const GAMES=[{id:'letter',name:'شکار حروف',icon:'🔎',color:'#e9e1ff',desc:'شکل‌های مختلف یک حرف را بشناس.'},{id:'picture',name:'تصویر و واژه',icon:'🧩',color:'#fff0c9',desc:'تصویر را ببین و واژه درست را پیدا کن.'},{id:'build',name:'کارخانه کلمه',icon:'🏗️',color:'#d8f5e7',desc:'حروف را کنار هم بچین و کلمه بساز.'},{id:'missing',name:'حرف گمشده',icon:'🔑',color:'#dcecff',desc:'جای خالی کلمه را با حرف درست پر کن.'},{id:'syllable',name:'قطار بخش‌ها',icon:'🚂',color:'#ffe0e4',desc:'بخش‌های یک کلمه را به ترتیب بچین.'},{id:'count',name:'دست بزن و بشمار',icon:'👏',color:'#e2f3ff',desc:'تعداد بخش‌های کلمه را پیدا کن.'},{id:'sentence',name:'داستان‌ساز',icon:'📖',color:'#f5e5ff',desc:'کلمه‌ها را مرتب کن تا جمله بسازی.'},{id:'listen',name:'گوش کن و پیدا کن',icon:'🎧',color:'#d6f4fa',desc:'واژه را بشنو و شکل درست آن را انتخاب کن.'},{id:'review',name:'دفتر تمرین',icon:'📝',color:'#e2f4ca',desc:'از تمرین‌های قابل بازی یک مأموریت ترکیبی بگیر.'},...MATH_GAMES];
const KEY='ittx_wordcity_v1';function day(){let d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')};
let storeOK=true;let data={name:'',letters:[...DEFAULT],goal:10,round:5,words:[],sentences:[],history:{},sound:true,photo:'',mathMax:10,mathLevel:1,mathGames:MATH_GAMES.map(g=>g.id),celebrations:true};try{let saved=JSON.parse(localStorage.getItem(KEY)||'null');if(saved&&Array.isArray(saved.letters)&&saved.history&&typeof saved.history==='object')data={...data,...saved}}catch(e){storeOK=false}
data.mathMax=[5,10,20,50,99].includes(data.mathMax)?data.mathMax:10;data.mathLevel=[1,2,3].includes(data.mathLevel)?data.mathLevel:1;data.mathGames=Array.isArray(data.mathGames)?data.mathGames.filter(x=>MATH_GAMES.some(g=>g.id===x)):MATH_GAMES.map(g=>g.id);data.photo=validPhoto(data.photo);
function save(){try{localStorage.setItem(KEY,JSON.stringify(data));storeOK=true}catch(e){storeOK=false;toast('ذخیره در مرورگر ممکن نیست؛ پیشرفت فقط تا پایان این نشست باقی می‌ماند.')}}
function today(){return data.history[day()]??={points:0,correct:0,attempts:0,wrong:0,completed:{},games:{}}}function total(){return Object.values(data.history).reduce((a,x)=>a+(x.points||0),0)}function allCorrect(){return Object.values(data.history).reduce((a,x)=>a+(x.correct||0),0)}
const fa=n=>Number(n).toLocaleString('fa-IR');const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const chars=s=>Array.from(norm(s).replace(/[^\p{L}]/gu,''));const allowed=s=>chars(s).length>0&&chars(s).every(c=>data.letters.includes(c));const unique=a=>[...new Set(a)];const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};const sample=a=>a[Math.floor(Math.random()*a.length)];
function words(){return [...WORDS,...data.words.filter(w=>!WORDS.some(x=>x.w===w)).map(w=>({w,syl:[],e:''}))].filter(x=>allowed(x.w))};function sentences(){return unique([...SENTENCES,...data.sentences]).filter(s=>allowed(s)&&s.trim().split(/\s+/).length>=2)};
const nonJoin=new Set([...'اآدذرزژو']);function forms(c){return nonJoin.has(c)?[c,'‍'+c]:[c,c+'‍','‍'+c+'‍','‍'+c]}
function pools(){let w=words(),pic=w.filter(x=>x.e);return {letter:data.letters.length?data.letters:[],picture:pic.length>=2?pic.filter(x=>w.some(y=>y.w!==x.w&&y.e!==x.e)):[],build:w.filter(x=>!x.w.includes('‌')&&chars(x.w).length>=2&&unique(chars(x.w)).length>=2),missing:data.letters.length>=2?w.filter(x=>!x.w.includes('‌')&&chars(x.w).length>=2):[],syllable:w.filter(x=>x.syl.length>=2&&unique(x.syl).length>=2),count:w.filter(x=>x.syl.length>=1&&x.syl.length<=4),sentence:sentences(),listen:w.filter(x=>!!AUDIO_INDEX[x.w]&&w.filter(y=>!!AUDIO_INDEX[y.w]).length>=2)}}
let view='home',session=null,draft=null,toastTimer;const main=document.getElementById('main');function toast(s){let el=document.getElementById('toast');el.textContent=s;el.classList.remove('hidden');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.add('hidden'),3500)}
function navigate(v){stopAudio();if(view==='quiz'&&session&&!session.finished&&!confirm('از این بازی خارج می‌شوی؟ امتیازهای ثبت‌شده باقی می‌مانند.'))return;view=v;session=null;if(v==='parents')draft={...data,letters:[...data.letters],words:[...data.words],sentences:[...data.sentences],mathGames:[...data.mathGames]};render()}
function render(){for(let v of ['home','parents','report','library'])document.getElementById('nav-'+v).classList.toggle('active',view===v||v==='home'&&view==='quiz');if(view==='home')home();else if(view==='parents')parents();else if(view==='report')report();else if(view==='library')library();else quiz();updateSound()}
function progress(n,g){return `<div class="progress" role="progressbar" aria-valuenow="${Math.min(n,g)}" aria-valuemin="0" aria-valuemax="${g}"><div style="width:${Math.min(100,n/g*100)}%"></div></div>`}
function home(){let t=today(),p=pools(),name=data.name?esc(data.name)+' جان،':'قهرمان کوچولو،';main.innerHTML=`<section class="hero"><div><div class="eyebrow">✦ مأموریت امروز</div><h1>${name} به شهر یادگیری خوش آمدی!</h1><p>در دنیای فارسی و ریاضی بازی کن و با هر پاسخ درست بدرخش!</p><div class="meter"><div class="metertext"><span>هدف امروز</span><strong>${fa(t.correct)} از ${fa(data.goal)} پاسخ درستِ تازه</strong></div>${progress(t.correct,data.goal)}</div></div><div class="hero-art"><div class="profile-hero">${avatar(data.photo)}<small>قهرمان شهر یادگیری</small></div><div class="floating-letters" aria-hidden="true"><span class="spark">✨</span>${(data.letters.length?[...data.letters,...data.letters,...data.letters].slice(0,3):['★','●','◆']).map(c=>`<span class="float">${c}</span>`).join('')}</div></div></section><div class="stats">${stat('⭐',total(),'امتیاز کل')}${stat('🎯',t.points,'امتیاز امروز')}${stat('✅',t.correct,'تمرین درست امروز')}${stat('🔤',data.letters.length,'حرف خوانده‌شده')}</div><div class="sectionhead"><div><h2>📚 دنیای فارسی</h2><p>فقط با حروفی که والدین انتخاب کرده‌اند.</p></div><button class="secondary" onclick="navigate('parents')">تنظیم حروف</button></div><div class="world-tabs"><a href="#math-world" class="world-link math-link">🔢 برو به دنیای ریاضی</a><a href="#persian-world" class="world-link">📚 بازی‌های فارسی</a></div><div class="grid" id="persian-world">${GAMES.map(g=>{if(g.subject==='math')return '';let n=g.id==='review'?Object.values(p).reduce((a,b)=>a+b.length,0):p[g.id].length;return `<button class="gamecard" style="background:${g.color}" ${n?'':'disabled'} onclick="start('${g.id}')"><span class="art">${g.icon}</span><strong>${g.name}</strong><p>${g.desc}</p><span class="tag">${n?`شروع بازی · ${fa(n)} تمرین بالقوه`:'هنوز آماده نیست؛ حروف بیشتری لازم است'}</span></button>`}).join('')}</div>${mathWorld()}<section class="panel" style="margin-top:20px"><h3>حروف من</h3><div class="chips">${data.letters.map(c=>`<span class="chip" style="font-size:21px">${c}</span>`).join('')||'ابتدا در بخش والدین حرف‌ها را انتخاب کنید.'}</div><p class="muted">واژه‌های قابل استفاده: ${fa(words().length)} · جمله‌ها: ${fa(sentences().length)}. اگر یک بازی قفل است، محتوای کافی با حروف فعلی ندارد.</p>${!storeOK?'<div class="note">مرورگر امکان ذخیره محلی را فراهم نکرده است.</div>':''}</section>`}
function stat(icon,n,label){return `<div class="stat"><span class="symbol">${icon}</span><div><b>${fa(n)}</b><small>${label}</small></div></div>`}
function parents(){main.innerHTML=`<div class="sectionhead"><div><div class="eyebrow">تنظیمات آموزشی</div><h2>ایستگاه والدین</h2><p>پیشرفت آموزش را با کلاس و کتاب فارسی هماهنگ کنید.</p></div><button class="secondary" onclick="navigate('home')">بازگشت</button></div><div class="settingsgrid"><section class="panel">${profileSettings()}<h3>۱. حروف خوانده‌شده</h3><p class="muted">هر حرفی که کودک آموخته انتخاب کنید. «آ» و «ا» جدا هستند. ترتیب آموزش به انتخاب شماست.</p><div class="actions"><button onclick="setLetters('default')">نمونه آغازین</button><button onclick="setLetters('all')">همه حروف</button><button class="secondary" onclick="setLetters('none')">پاک کردن انتخاب</button></div><div class="letters">${ALPH.map(c=>`<button class="letter ${draft.letters.includes(c)?'selected':''}" aria-pressed="${draft.letters.includes(c)}" onclick="toggleLetter('${c}',this)">${c}</button>`).join('')}</div><div id="coverage" class="note oknote"></div><p class="soft">حرکت‌های کوتاه (ـَ، ـِ، ـُ) حرف مستقل محسوب نمی‌شوند. در بخش‌خوانی بعضی واژه‌ها برای راهنمایی آمده‌اند؛ خواندن آن‌ها را با معلم هماهنگ کنید.</p></section><section class="panel"><h3>۲. برنامه روزانه</h3><div class="field"><label for="childname">نام کودک (اختیاری)</label><input id="childname" maxlength="30" value="${esc(draft.name)}" placeholder="مثلاً نازنین" oninput="draft.name=this.value"></div><div class="field"><label for="goal">هدف پاسخ درستِ تازه در روز</label><select id="goal" onchange="draft.goal=Number(this.value)">${[5,10,15,20,30].map(n=>`<option value="${n}" ${draft.goal===n?'selected':''}>${fa(n)} تمرین</option>`).join('')}</select></div><div class="field"><label for="round">تعداد سؤال در هر بازی (حداکثر)</label><select id="round" onchange="draft.round=Number(this.value)">${[3,5,8,10].map(n=>`<option value="${n}" ${draft.round===n?'selected':''}>${fa(n)} سؤال</option>`).join('')}</select></div><div class="note">هر سؤال تازه با پاسخ درست در تلاش اول ۱۰ امتیاز و پس از راهنما یا پاسخ اشتباه ۵ امتیاز دارد. تکرار همان سؤال در همان روز امتیاز جدید ندارد.</div><h3 style="margin-top:20px">۳. محتوای اختصاصی معلم یا والدین</h3><div class="field"><label for="customWords">واژه‌ها (هر سطر یک واژه)</label><textarea id="customWords" oninput="draft.words=this.value.split('\\n');coverage()" placeholder="مثلاً بادام">${esc(draft.words.join('\n'))}</textarea></div><div class="field"><label for="customSentences">جمله‌ها (هر سطر یک جمله)</label><textarea id="customSentences" oninput="draft.sentences=this.value.split('\\n');coverage()" placeholder="مثلاً بابا آب داد.">${esc(draft.sentences.join('\n'))}</textarea></div><p class="soft">واژه‌های افزوده‌شده در ساخت کلمه و حرف گمشده وارد می‌شوند؛ برای جلوگیری از بخش‌بندی نادرست، در بازی بخش‌خوانی وارد نمی‌شوند. موارد دارای حرف نخوانده خودکار کنار گذاشته می‌شوند.</p><button class="green" onclick="saveSettings()">✓ ذخیره و شروع یادگیری</button></section></div>${mathSettings()}<section class="panel" style="margin-top:16px"><h3>مدیریت اطلاعات</h3><p class="muted">امتیازها و تنظیمات فقط در همین مرورگر ذخیره می‌شوند. اطلاعات به سرور ارسال نمی‌شوند. برای حفظ حریم خصوصی از نام کوچک استفاده کنید.</p><div class="actions"><button onclick="exportProgress()">دریافت گزارش CSV</button><button onclick="backup()">پشتیبان کامل</button><button onclick="document.getElementById('restore-file').click()">بازیابی پشتیبان</button><input type="file" id="restore-file" accept=".json,application/json" hidden onchange="restoreBackup(this.files[0])"><button class="danger" onclick="resetProgress()">پاک کردن پیشرفت</button></div></section>`;coverage()}
function cleanCustom(arr,word){return unique(arr.map(x=>x.trim().normalize('NFC').replace(/ي/g,'ی').replace(/ك/g,'ک')).filter(x=>x&&x.length<=(word?30:130)&&/^[\u0600-\u06FF\s.!؟،‌]+$/.test(x)&&(!word||!(/\s|[.!؟،]/.test(x))))).slice(0,200)}
function coverage(){let prev=data;data={...draft,words:cleanCustom(draft.words,true),sentences:cleanCustom(draft.sentences,false)};let p=pools(),message=`${fa(data.letters.length)} حرف انتخاب شده | ${fa(words().length)} واژه | ${fa(sentences().length)} جمله | ${fa(Object.values(p).filter(a=>a.length).length)} بازی آماده`;data=prev;document.getElementById('coverage').textContent=message}
function toggleLetter(c,b){draft.letters=draft.letters.includes(c)?draft.letters.filter(x=>x!==c):ALPH.filter(x=>x===c||draft.letters.includes(x));b.classList.toggle('selected');b.setAttribute('aria-pressed',String(draft.letters.includes(c)));coverage()}
function setLetters(type){draft.letters=type==='all'?[...ALPH]:type==='none'?[]:[...DEFAULT];parents()}
function saveSettings(){if(!draft.letters.length&&!draft.mathGames.length){toast('حداقل یک حرف یا بازی ریاضی را انتخاب کنید.');return}data={...draft,name:draft.name.trim().slice(0,30),words:cleanCustom(draft.words,true),sentences:cleanCustom(draft.sentences,false),history:data.history};save();navigate('home');toast('تنظیمات یادگیری ذخیره شد.')}
function question(type,item){let p=pools(),w=item.w,base={type,key:type+':'+(w||item),hint:'',mistakes:0,help:false,done:false,chosen:[],hidden:false,wrongChoice:null};const optionList=(right,others)=>shuffle([right,...shuffle(unique(others.filter(x=>x!==right))).slice(0,3)]);if(type==='letter'){let c=item;return {...base,title:'این شکل به کدام حرف تعلق دارد؟',prompt:sample(forms(c)),answer:c,options:optionList(c,data.letters),hint:'این حرف «'+c+'» است.',speak:c}}if(type==='listen'){return {...base,title:'گوش کن؛ کدام واژه را شنیدی؟',prompt:'🎧',answer:w,options:optionList(w,words().filter(x=>AUDIO_INDEX[x.w]).map(x=>x.w)),hint:'واژه: '+w,speak:w}}if(type==='picture'){let others=words().filter(x=>x.w!==w&&x.e!==item.e).map(x=>x.w);return {...base,title:'نام این تصویر چیست؟',prompt:item.e,answer:w,options:optionList(w,others),hint:'نام تصویر: '+w}}if(type==='missing'){let a=chars(w),i=Math.floor(Math.random()*a.length),right=a[i];return {...base,key:type+':'+w+':'+i,title:'حرف گمشده را پیدا کن.',prompt:a.map((c,j)=>j===i?'□':c).join(''),answer:right,options:optionList(right,data.letters),reference:w,hint:'کلمه کامل: '+w,speak:w}}if(type==='count'){let n=item.syl.length;return {...base,title:'این کلمه چند بخش دارد؟',prompt:w,answer:String(n),options:['۱','۲','۳','۴'].map((_,i)=>String(i+1)),number:true,hint:item.syl.join(' / '),speak:w}}let seq=type==='sentence'?item.trim().split(/\s+/):type==='syllable'?item.syl:chars(w);let tiles=shuffle(seq.map((t,i)=>({t,i})));if(tiles.every((x,i)=>x.t===seq[i])&&unique(seq).length>1){let j=tiles.findIndex(x=>x.t!==tiles[0].t);[tiles[0],tiles[j]]=[tiles[j],tiles[0]]}return {...base,title:type==='sentence'?'جمله را از روی نمونه بساز.':type==='syllable'?'بخش‌های کلمه را به ترتیب بچین.':'با این حرف‌ها کلمه بساز.',prompt:type==='sentence'?item:w,picture:item.e||'',answer:seq,tiles,hint:type==='syllable'?seq.join(' / '):type==='sentence'?item:w,speak:type==='sentence'?item:w}}
function start(type){if(type.startsWith('m_'))return startMath(type);stopAudio();let p=pools(),types=type==='review'?Object.keys(p).filter(k=>p[k].length):[type];let qs=[];for(let k of types){for(let item of shuffle(p[k]))qs.push(question(k,item))}let completed=today().completed;qs=shuffle(qs);qs.sort((a,b)=>Number(!!completed[a.key])-Number(!!completed[b.key]));qs=qs.slice(0,data.round);if(!qs.length){toast('تمرین کافی وجود ندارد.');return}session={type,qs,index:0,points:0,correct:0,newCorrect:0,finished:false};view='quiz';render()}
function getQ(){return session.qs[session.index]}
let activeAudio=null,audioSerial=0;
function stopAudio(){audioSerial++;if(activeAudio){activeAudio.pause();activeAudio=null}if('speechSynthesis' in window)speechSynthesis.cancel()}
function updateSound(){let b=document.getElementById('sound-toggle');b.textContent=data.sound?'🔊 صدا روشن':'🔇 صدا خاموش';b.setAttribute('aria-pressed',String(data.sound))}
function toggleSound(){data.sound=!data.sound;stopAudio();save();updateSound()}
function speak(s,automatic=false){if(!data.sound){if(!automatic)toast('برای شنیدن، صدا را از بالای صفحه روشن کن.');return}stopAudio();let ticket=audioSerial,key=String(s).trim().replace(/\u200d/g,''),path=AUDIO_INDEX[key];function fallback(){if(ticket!==audioSerial)return;if(!('speechSynthesis' in window)){if(!automatic)toast('صوت این محتوای اختصاصی موجود نیست.');return}let v=speechSynthesis.getVoices().find(x=>/^fa(?:-|_|$)/i.test(x.lang));if(!v){if(!automatic)toast('برای محتوای جدید، صدای فارسی دستگاه لازم است.');return}let u=new SpeechSynthesisUtterance(key);u.lang='fa-IR';u.voice=v;u.rate=.75;speechSynthesis.speak(u)}if(path){let a=new Audio('assets/audio/'+path);activeAudio=a;a.play().catch(fallback)}else fallback()}
function speakOption(i){let q=getQ();speak(q.number?numWord(q.options[i]):(SYMBOL_WORDS[q.options[i]]||q.options[i]))}
function speakTile(i){let q=getQ(),x=q.tiles.find(x=>x.i===i);if(x)speak(x.t)}
function library(){let w=words(),s=sentences();main.innerHTML=`<div class="sectionhead"><div><h2>🔊 کتابخانه صوتی من</h2><p>روی هر حرف، واژه یا جمله بزن و گوش کن.</p></div><button class="secondary" onclick="navigate('home')">بازگشت</button></div><section class="panel"><h3>حرف‌ها</h3><div class="audio-grid">${data.letters.map((c,i)=>`<button onclick="speak(data.letters[${i}])">${esc(c)}<small>🔊 نام حرف</small></button>`).join('')}</div></section><section class="panel" style="margin-top:16px"><h3>🔢 عددها</h3><div class="audio-grid">${Array.from({length:data.mathMax+1},(_,i)=>`<button onclick="speak(numWord(${i}))">${fa(i)}<small>🔊 شنیدن</small></button>`).join('')}</div></section><section class="panel" style="margin-top:16px"><h3>واژه‌ها (${fa(w.length)})</h3><div class="audio-grid">${w.map((x,i)=>`<button onclick="speak(words()[${i}].w)">${x.e||'🔊'} ${esc(x.w)}<small>شنیدن</small></button>`).join('')||'حروف بیشتری انتخاب کنید.'}</div></section><section class="panel" style="margin-top:16px"><h3>جمله‌ها (${fa(s.length)})</h3><div class="library-row">${s.map((x,i)=>`<button class="secondary" onclick="speak(sentences()[${i}])">🔊 ${esc(x)}</button>`).join('')||'هنوز جمله‌ای با این حروف موجود نیست.'}</div><p class="soft">صداها با موتور گفتار مصنوعی فارسی تولید شده‌اند؛ تلفظ‌ها را با معلم تمرین کنید.</p></section>`}

function quiz(){if(session.finished){let s=session;main.innerHTML=`<div class="quiz"><section class="panel quizpanel"><div class="end-avatar">${avatar(data.photo)}</div><div class="celebrate">🏅</div><h1>${data.name?esc(data.name)+' جان، ' :''}آفرین! بازی تمام شد.</h1><p>تو ${fa(s.correct)} تمرین را درست انجام دادی.</p><div class="stats" style="grid-template-columns:repeat(2,1fr)">${stat('⭐',s.points,'امتیاز این بازی')}${stat('✅',s.newCorrect,'پاسخ تازه ثبت‌شده')}</div><p>${today().correct>=data.goal?'🎉 مأموریت روزانه را کامل کردی!':'هر روز کمی تمرین کنی، بهتر و بهتر می‌شوی.'}</p><div class="quizbuttons"><button class="primary" onclick="start('${s.type}')">بازی دوباره</button><button class="green" onclick="navigate('home')">انتخاب بازی دیگر</button><button class="secondary" onclick="navigate('report')">دیدن نشان‌ها</button></div></section></div>`;return}let s=session,q=getQ(),g=GAMES.find(x=>x.id===q.type),isTiles=!!q.tiles,prompt=q.hidden?'🙈':q.prompt;let title=esc(q.title);main.innerHTML=`<div class="quiz"><div class="quiztop"><button class="secondary" onclick="navigate('home')">← بازگشت</button><strong>${g.icon} ${g.name}</strong><span class="chip">⭐ ${fa(s.points)}</span><span class="chip">🔥 ${fa(s.streak||0)} پاسخ پیاپی</span><span class="muted">${fa(s.index+1)} / ${fa(s.qs.length)}</span>${progress(s.index,s.qs.length)}</div><section class="panel quizpanel"><div class="eyebrow">${q.done?'✦ تمرین تکمیل شد':'✦ نوبت توست'}</div><h2 class="questiontitle">${title}</h2><div class="prompt" ${q.type==='letter'?'aria-label="شکل حرف"':''}>${q.visual||`<div class="big ${q.type==='sentence'?'sentencebig':''}">${esc(prompt)}</div>`}${q.reference&&!q.hidden?`<span class="soft">نمونه: <b style="font-size:19px">${esc(q.reference)}</b></span>`:''}${q.picture?`<span style="font-size:35px">${q.picture}</span>`:''}</div><div class="quizbuttons">${q.speak?'<button class="secondary" onclick="speak(getQ().speak)">🔊 شنیدن نمونه</button>':''}<button class="secondary" onclick="speak(getQ().title)">🔊 راهنمای صوتی</button>${(isTiles||q.reference)&&!q.done?`<button class="secondary" onclick="getQ().hidden=!getQ().hidden;quiz()">${q.hidden?'نمایش نمونه':'پنهان کردن نمونه'}</button>`:''}</div>${isTiles?`<div class="soft" style="margin-top:16px">روی کارت‌ها به ترتیب از راست به چپ بزن؛ برای برداشتن کارتِ انتخابی دوباره روی آن بزن.</div><div class="answerzone" aria-label="پاسخ شما">${q.chosen.length?q.chosen.map(i=>`<button class="tile" ${q.done?'disabled':''} onclick="removeTile(${i})">${esc(q.tiles.find(x=>x.i===i).t)}</button>`).join(''):'<span class="muted">کارت‌ها را اینجا بچین</span>'}</div><div class="tiles">${q.tiles.map(x=>`<span class="tilewrap"><button class="tile ${q.chosen.includes(x.i)?'used':''}" ${q.done||q.chosen.includes(x.i)?'disabled':''} onclick="addTile(${x.i})">${esc(x.t)}</button><button class="sound-small" aria-label="شنیدن کارت" onclick="speakTile(${x.i})">🔊</button></span>`).join('')}</div>`:`<div class="options">${q.options.map((x,i)=>`<span class="audio-option"><button class="option ${q.done&&x===q.answer?'correct':q.wrongChoice===x?'wrong':''}" ${q.done?'disabled':''} onclick="choose(${i})">${q.number?fa(x):esc(x)}</button><button class="sound-small" aria-label="شنیدن گزینه ${fa(i+1)}" onclick="speakOption(${i})">🔊 شنیدن</button></span>`).join('')}</div>`}<div class="feedback ${q.done?'good':q.mistakes?'bad':''}" role="status" aria-live="polite">${q.done?`<span>${esc(q.message||'آفرین!')} ${q.earned?'+'+fa(q.earned)+' امتیاز':'تمرین دوباره؛ آفرین!'}</span>`:q.showHint?`💡 ${esc(q.hint)}`:q.mistakes?'اشکالی ندارد! دوباره امتحان کن.':'&nbsp;'}</div>${q.done?celebrationMarkup(q):''}<div class="quizbuttons">${q.done?`<button class="green" onclick="next()">${s.index+1===s.qs.length?'دیدن نتیجه 🏆':'تمرین بعدی ←'}</button>`:`${isTiles?`<button class="primary" onclick="checkTiles()" ${q.chosen.length!==q.answer.length?'disabled':''}>✓ بررسی پاسخ</button><button class="secondary" onclick="getQ().chosen=[];quiz()">از اول بچین</button>`:''}<button class="secondary" onclick="hint()">💡 راهنما</button><button class="secondary" onclick="next()">رد کردن</button>`}</div></section></div>`}
function addTile(i){let q=getQ();if(q.done||q.chosen.includes(i))return;q.chosen.push(i);quiz()}function removeTile(i){let q=getQ();if(q.done)return;q.chosen=q.chosen.filter(x=>x!==i);quiz()}function hint(){let q=getQ();if(q.done)return;q.help=true;q.showHint=true;quiz()}
function checkTiles(){let q=getQ();if(q.done||q.chosen.length!==q.answer.length)return;let actual=q.chosen.map(i=>q.tiles.find(x=>x.i===i).t);evaluate(actual.every((x,i)=>x===q.answer[i]))}
function choose(i){let q=getQ();if(q.done)return;let x=q.options[i];q.wrongChoice=x===q.answer?null:x;evaluate(x===q.answer)}
function evaluate(ok){let q=getQ(),t=today();if(q.done)return;let g=t.games[q.type]??={correct:0,wrong:0,attempts:0,points:0};t.attempts++;g.attempts++;q.showHint=false;if(ok){q.done=true;session.streak=(session.streak||0)+1;q.streak=session.streak;q.message=sample(MATH_MESSAGES);session.correct++;q.earned=0;if(!t.completed[q.key]){q.earned=q.mistakes||q.help?5:10;t.completed[q.key]=true;t.correct++;g.correct++;t.points+=q.earned;g.points+=q.earned;session.points+=q.earned;session.newCorrect++}}else{session.streak=0;q.mistakes++;t.wrong++;g.wrong++}save();quiz();if(ok){speak(q.message,true);celebrateAnswer(q)}else speak('دوباره امتحان کن.',true)}
function next(){stopAudio();if(!getQ().done)session.streak=0;if(session.index+1<session.qs.length)session.index++;else session.finished=true;quiz();if(!session.finished&&getQ().type==='m_digit')speak(getQ().speak,true)}
const medals=[{n:10,i:'🌱',name:'جوانه یادگیری'},{n:50,i:'⭐',name:'ستاره کوچک'},{n:100,i:'🚀',name:'کاشف کوچک'},{n:250,i:'🏅',name:'قهرمان یادگیری'},{n:500,i:'👑',name:'ستاره شهر'},{n:1000,i:'🏆',name:'استاد شهر یادگیری'}];
function report(){let t=today(),tt=total(),hist=Object.entries(data.history).filter(([d,x])=>x.attempts||x.points).sort((a,b)=>b[0].localeCompare(a[0]));let rates=GAMES.filter(g=>g.id!=='review').map(g=>{let vals=Object.values(data.history).map(x=>x.games?.[g.id]||{});let c=vals.reduce((a,x)=>a+(x.correct||0),0),w=vals.reduce((a,x)=>a+(x.wrong||0),0),a=vals.reduce((a,x)=>a+(x.attempts||0),0);return {g,c,w,a}});main.innerHTML=`<div class="sectionhead"><div><div class="eyebrow">دفتر افتخارات</div><h2>پیشرفت من</h2><p>هر تمرین، یک قدم به سمت یادگیری بهتر است.</p></div><button class="secondary" onclick="exportProgress()">دریافت گزارش</button></div><div class="stats">${stat('⭐',tt,'امتیاز کل')}${stat('✅',allCorrect(),'تمرین تازه درست')}${stat('📅',hist.length,'روز تمرین')}${stat('🏅',medals.filter(m=>tt>=m.n).length,'نشان کسب‌شده')}</div>${subjectReport()}<section class="panel"><h3>مأموریت امروز</h3><div class="metertext"><span>${fa(t.correct)} پاسخ درست تازه</span><b>هدف: ${fa(data.goal)}</b></div>${progress(t.correct,data.goal)}<p>${t.correct>=data.goal?'🎉 مأموریت کامل شد!':'با چند بازی دیگر به هدف روزانه نزدیک می‌شوی.'}</p></section><div class="sectionhead"><h2>نشان‌های افتخار</h2></div><div class="badgegrid">${medals.map(m=>`<div class="medal ${tt<m.n?'locked':''}"><div>${m.i}</div><b>${m.name}</b><small>${fa(m.n)} امتیاز ${tt>=m.n?'✓':'🔒'}</small></div>`).join('')}</div><div class="settingsgrid" style="margin-top:20px"><section class="panel"><h3>عملکرد در بازی‌ها</h3><div class="history"><table class="reporttable"><thead><tr><th>بازی</th><th>درست تازه</th><th>خطا</th><th>تلاش</th></tr></thead><tbody>${rates.map(({g,c,w,a})=>`<tr><td>${g.icon} ${g.name}</td><td>${fa(c)}</td><td>${fa(w)}</td><td>${fa(a)}</td></tr>`).join('')}</tbody></table></div><p class="soft">پاسخ‌های درست تکراری در تعداد تلاش‌ها حساب می‌شوند، اما در تعداد درست تازه نه.</p></section><section class="panel"><h3>تاریخچه روزانه</h3>${hist.length?`<div class="history"><table class="reporttable"><thead><tr><th>روز</th><th>امتیاز</th><th>درست تازه</th><th>خطا</th></tr></thead><tbody>${hist.slice(0,30).map(([d,x])=>`<tr><td>${new Date(d+'T12:00:00').toLocaleDateString('fa-IR')}</td><td>${fa(x.points)}</td><td>${fa(x.correct)}</td><td>${fa(x.wrong)}</td></tr>`).join('')}</tbody></table></div>`:'<div class="empty">هنوز تمرینی ثبت نشده است. اولین بازی را شروع کن!</div>'}</section></div>`}
function exportProgress(){let rows=[['تاریخ میلادی','امتیاز','تمرین درست تازه','پاسخ اشتباه','تعداد تلاش','امتیاز فارسی','امتیاز ریاضی'],...Object.entries(data.history).filter(([d,x])=>x.attempts).sort().map(([d,x])=>[d,x.points,x.correct,x.wrong,x.attempts,...[false,true].map(m=>Object.entries(x.games||{}).filter(([k])=>k.startsWith('m_')===m).reduce((a,[k,v])=>a+(v.points||0),0))])];let blob=new Blob(['\ufeff'+rows.map(x=>x.join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='word-city-progress.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}function resetProgress(){if(!confirm('تمام امتیازها و سوابق تمرین پاک شوند؟ تنظیمات حروف باقی می‌مانند.'))return;data.history={};if(draft)draft.history=data.history;save();toast('سوابق تمرین پاک شدند.');render()}


function backup(){let a=document.createElement('a'),url=URL.createObjectURL(new Blob([JSON.stringify({format:'wordcity-v3',data},null,2)],{type:'application/json'}));a.href=url;a.download='wordcity-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
async function restoreBackup(file){if(!file)return;try{if(file.size>5000000)throw Error('size');let b=JSON.parse(await file.text()),d=b.data;if(!['wordcity-v2','wordcity-v3'].includes(b.format)||!d||!Array.isArray(d.letters)||!d.letters.every(c=>ALPH.includes(c))||!Array.isArray(d.words)||!Array.isArray(d.sentences)||!d.history||typeof d.history!=='object')throw Error('format');if(!confirm('تنظیمات و پیشرفت فعلی با فایل پشتیبان جایگزین شود؟'))return;let history={};for(let [k,v] of Object.entries(d.history)){if(!/^\d{4}-\d{2}-\d{2}$/.test(k)||!v||typeof v!=='object')continue;let num=x=>Number.isFinite(x)&&x>=0?Math.min(1e8,Math.floor(x)):0;let completed={};for(let [q,val] of Object.entries(v.completed||{}))if(val===true&&q.length<250&&!['__proto__','constructor','prototype'].includes(q))completed[q]=true;let games={};for(let g of GAMES){let a=v.games?.[g.id];if(a)games[g.id]={points:num(a.points),correct:num(a.correct),wrong:num(a.wrong),attempts:num(a.attempts)}}history[k]={points:num(v.points),correct:num(v.correct),attempts:num(v.attempts),wrong:num(v.wrong),completed,games}}data={name:String(d.name||'').slice(0,30),letters:ALPH.filter(c=>d.letters.includes(c)),goal:[5,10,15,20,30].includes(d.goal)?d.goal:10,round:[3,5,8,10].includes(d.round)?d.round:5,words:cleanCustom(d.words.filter(x=>typeof x==='string'),true),sentences:cleanCustom(d.sentences.filter(x=>typeof x==='string'),false),history,sound:d.sound!==false,photo:validPhoto(d.photo),mathMax:[5,10,20,50,99].includes(d.mathMax)?d.mathMax:10,mathLevel:[1,2,3].includes(d.mathLevel)?d.mathLevel:1,mathGames:Array.isArray(d.mathGames)?d.mathGames.filter(x=>MATH_GAMES.some(g=>g.id===x)):MATH_GAMES.map(g=>g.id),celebrations:d.celebrations!==false};save();navigate('home');toast('پشتیبان بازیابی شد.')}catch(e){toast('فایل پشتیبان معتبر نیست.')}}

render();
