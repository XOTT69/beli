const KEY='bailey-v1';
let S={name:'Бейлі',birth:'2026-02',breed:'метис',checks:{},lv:{},ok:{},walks:[],focus:['alone','chew','pick','pull','dogs','recall'],done:[],med:[]};
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY))||{})}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){alert('Не вдалося зберегти дані')}};
const $=q=>document.querySelector(q),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const day=(d=new Date())=>d.toLocaleDateString('sv');
const months=()=>{const [y,m]=S.birth.split('-').map(Number),n=new Date();return Math.max(0,(n.getFullYear()-y)*12+n.getMonth()+1-m)};
// [до місяців, назва, фокус, хвилин, поради]
const AGES=[
[4,'Цуценя 2–4 міс','соціалізація і туалет',5,['Знайомте з людьми, звуками, поверхнями без примусу','Виводьте після сну, їжі та гри','Щеплення та безпечні прогулянки узгодьте з ветеринаром']],
[6,'Щеня 4–6 міс','зуби й базові навички',10,['Давайте безпечні іграшки для зубів','Команди по 3–5 хвилин','Вчіть спокійно лишатися саму потроху']],
[12,'Підліток 6–12 міс','витримка й увага',15,['«Забуті» команди нормальні: повертайтесь на легший крок','Нюхання й пошук ласощів займають голову','Уникайте виснажливих стрибків і бігу, поки росте']],
[36,'Молода 1–3 роки','стабільність',20,['Тренуйте в нових місцях','Додавайте трюки й пошукові ігри','Стежте за вагою']],
[84,'Доросла 3–7 років','підтримка навичок',15,['Повторюйте команди щотижня','Різноманітні маршрути','Планові огляди']],
[999,'Старша 7+','комфорт і голова',10,['М’які навантаження, неслизька підлога','Нюхальні ігри замість стрибків','Зміни поведінки перевіряйте у ветеринара']]];
const age=()=>AGES.find(a=>months()<a[0]);
// назва, порада, три рівні
const P={
alone:['Сама вдома','Спершу прогулянка з нюханням і трохи спокою. Не сваріть після повернення.',['Вихід на 1–5 хв із конгом','Виходи 10–30 хв у різному порядку','Виходи 45 хв – 2 год, перевірка камерою']],
chew:['Гризе меблі, шпалери','Обмежте простір і чергуйте 2–3 заняття. Побачили: спокійно запропонуйте іграшку й похваліть.',['Хваліть за гризіння своєї іграшки','Конг і килимок лише на час виходу','Поступово відкривайте більше простору']],
pick:['Підбирає на вулиці','Не відбирайте силою і не ганяйтесь. За ризику отрути потрібен сітчастий намордник.',['«Дай»: обмін іграшки на ласощі вдома','«Фу» на ласощі в кулаку, нагорода з іншої руки','«Фу» на прогулянці біля підкладеного предмета']],
pull:['Тягне повідець','Шлея з кільцем на грудях. Натяг означає зупинку.',['5 кроків поруч удома','Тиха вулиця: нагорода біля ноги','Людніший маршрут зі зміною напрямку']],
dogs:['Не чує біля собак','Працюйте на відстані, де ще бере ласощі. Без знайомств на натягнутому повідку.',['Собака далеко: глянула на вас, нагорода','Відстань трохи менша, розворот за вами','Спокійно пройти повз по дузі']],
recall:['Підзив','Не кличте для неприємного. Поки не надійно, тільки довгий повідець.',['Кличка вдома, смачна нагорода','Двір на довгому повідку','З відволіканнями на довгому повідку']],
bark:['Гавкає','Знайдіть причину: шум, вікно, нудьга. Не кричіть.',['Нагорода за тишу 3 секунди','Закрийте огляд, тихі звуки за нагороду','Звук дверей, потім «на місце»']],
jump:['Стрибає на людей','Увага лише коли чотири лапи на підлозі.',['Вдома з господарем','«Сидіти» біля дверей','З гостями на повідку']],
toilet:['Туалет удома','Приберіть без покарання. Раптовий початок: до ветеринара.',['Вихід після сну, їжі, гри','Нагорода одразу на вулиці','Поступово довші проміжки']],
bite:['Кусає руки','Гра зупиняється, щойно зуби торкнулись шкіри.',['Пауза 10 секунд','Заміна руки іграшкою','Спокійна гра з командою «дай»']],
fear:['Боїться звуків','Не тягніть до лякаючого. Дайте укриття. Сильна паніка: до фахівця.',['Дуже тихий звук і ласощі','Трохи гучніше, якщо спокійна','Короткі реальні ситуації здалеку']],
aggr:['Гарчить, огризається','Не карайте за гарчання. Потрібен очний кінолог-поведінковець і огляд ветеринара.',['Записати, що провокує','Уникати провокацій','Консультація фахівця']]};
const DAILY=['alone','pick','pull','dogs','recall','chew'];
let tab='today',timer=null,sec=0;
const card=(t,b)=>`<section><h3>${t}</h3>${b}</section>`,ul=a=>'<ul>'+a.map(x=>`<li>${x}</li>`).join('')+'</ul>';
const check=(id,text)=>{const k=day()+id;return `<label class="c"><input type="checkbox" data-check="${id}" ${S.checks[k]?'checked':''}>${text}</label>`};
const V={
today(){const a=age(),n=Math.floor(Date.now()/864e5),f=S.focus.filter(k=>P[k]),ids=[...new Set(f.length?[f[n%f.length],f[(n+1)%f.length],f[(n+2)%f.length]]:[])];
const all=Object.values(LIB).flat(),pick=[all[n%10],all[10+n%10],all[20+n%12]];
const toys=['заморожений конг','килимок для нюхання','коробка з папером і ласощами (під наглядом, якщо не їсть картон)','міцна іграшка для гризіння'];
return card(a[1]+': '+a[2],ul(a[4]))+card(`Заняття на сьогодні, ${a[3]} хв`,ids.map(i=>check(i,`<span><b>${P[i][0]}:</b> ${P[i][2][S.lv[i]||0]}</span>`)).join('')+check('sniff','Прогулянка з нюханням'))
+card('Бонус дня',pick.map(x=>`<p><b>${x[0]}.</b> ${x[1]}</p>`).join(''))
+card('Перед виходом з дому',['Прогулянка й туалет','5 хв команд і спокій','Вода є','Дроти, взуття, їжа прибрані','Камера увімкнена','Залишити: '+toys[n%4]].map((t,i)=>check('go'+i,t)).join(''))},
problems(){return `<h2>Проблеми: ${Object.keys(P).length}</h2><input data-q placeholder="Пошук: гавкає, лапи, кіт…">`+['Дім','Прогулянка','Догляд','Характер'].map(c=>`<h3>${c}</h3>`+Object.entries(P).filter(e=>e[1][3]==c).map(([k,p])=>{const l=S.lv[k]||0;return `<details class="s" data-k="${k}"><summary>${p[0]} (крок ${l+1} з 3)</summary><p>${p[1]}</p><ol>${p[2].map((x,i)=>`<li>${i==l?'<b>'+x+'</b>':x}</li>`).join('')}</ol><p>Успішних днів: ${(S.ok[k]||[]).length} з 3</p><div class="row"><button data-ok="${k}">Вийшло</button><button data-back="${k}">Крок назад</button><button data-f="${k}">${S.focus.includes(k)?'Прибрати з плану':'Додати в план'}</button></div></details>`}).join('')).join('')},
games(){return '<h2>Команди та ігри</h2><input data-q placeholder="Пошук">'+Object.entries(LIB).map(([c,a])=>`<h3>${c}</h3>`+a.map(([t,h])=>`<details class="s"><summary>${S.done.includes(t)?'✅ ':''}${t}</summary><p>${h}</p><button data-done="${t}">${S.done.includes(t)?'Зняти позначку':'Вже вміє / спробували'}</button></details>`).join('')).join('')},
walks(){return '<h2>Щоденник виходів</h2>'+card('Новий запис',`<form id="f"><input name="min" type="number" min="1" required placeholder="Скільки хвилин була сама"><select name="res"><option>Все ціле</option><option>Щось погризла</option><option>Гавкала або вила</option></select><input name="note" placeholder="Що робили до виходу, що зіпсувала"><button>Зберегти запис</button></form>`)+advice()+S.walks.slice().reverse().map(w=>card(`${esc(w.d)}, ${+w.min} хв: ${esc(w.res)}`,esc(w.note))).join('')},
tools(){return '<h2>Клікер і таймер</h2><section><div class="big" id="t">'+fmt()+'</div><div class="row"><button data-a="start">Старт / пауза</button><button data-a="reset">Скинути</button></div></section><section><p>Клацніть у мить правильної дії, потім дайте ласощі.</p><button data-a="click" style="width:100%;height:120px;font-size:24px">Клік</button></section>'},
more(){const ok=S.walks.filter(w=>w.res=='Все ціле').length;
return `<section class="sos"><h3>SOS: з’їла щось небезпечне</h3>${ul(['Негайно телефонуйте ветеринару','Не викликайте блювання без його вказівки','Збережіть упаковку або фото, запам’ятайте час','Отрута, ліки, шоколад, ксиліт, батарейка, гострі кістки, нитка: не чекайте симптомів'])}</section>`
+Object.entries(HEALTH).map(([c,a])=>`<h2>${c}</h2>`+a.map(([t,x])=>`<details><summary>${t}</summary><p>${x}</p></details>`).join('')).join('')
+card('Мої щеплення та обробки',`<form id="m"><input name="what" required placeholder="Що зробили"><input name="d" type="date" required><input name="next" type="date" aria-label="Наступна дата"><small>Друге поле дати: коли повторити</small><button>Додати</button></form>`+S.med.map((m,i)=>`<p><b>${esc(m.what)}</b>: ${esc(m.d)}${m.next?', повторити '+esc(m.next)+(m.next<=day()?' ⚠️ час':''):''} <button data-del="${i}">Видалити</button></p>`).join(''))
+card('Прогрес',`Виходів без шкоди: ${ok} з ${S.walks.length}<br>Пройдено кроків: ${Object.values(S.lv).reduce((a,b)=>a+b,0)}`)
+card('Профіль',`<form id="p"><input name="name" value="${esc(S.name)}" required><input name="birth" type="month" value="${esc(S.birth)}" required><input name="breed" value="${esc(S.breed)}"><button>Зберегти профіль</button></form>`)
+card('Копія даних','<div class="row"><button data-a="export">Завантажити</button></div><p>Відновити з файлу:</p><input type="file" id="imp" accept=".json">')}};
function advice(){const w=S.walks.slice(-10);if(w.length<3)return card('Підказка','Зробіть 3 записи, і тут з’явиться орієнтир.');
const bad=w.filter(x=>x.res!='Все ціле'),m=bad.length?Math.min(...bad.map(x=>+x.min)):0;
return card('Підказка',bad.length?`Проблеми траплялись уже з ${m} хв. Тренуйте коротші виходи, близько ${Math.max(1,Math.round(m*.6))} хв.`:'Останні виходи спокійні. Можна потроху подовжувати.')}
const fmt=()=>String(sec/60|0).padStart(2,'0')+':'+String(sec%60).padStart(2,'0');
function render(){const m=months();$('#app').innerHTML=`<header><div class="tag">${esc(S.name[0]||'')}</div><div><h1>${esc(S.name)}</h1>${m<24?m+' міс':(m/12|0)+' р'}, ${esc(S.breed)}</div></header>`+V[tab]();
$('#nav').innerHTML=Object.entries({today:'Сьогодні',problems:'Проблеми',games:'Ігри',walks:'Виходи',tools:'Тренажер',more:'Здоров’я'}).map(([k,v])=>`<button data-tab="${k}" class="${k==tab?'on':''}">${v}</button>`).join('')}
document.addEventListener('click',e=>{const d=e.target.closest('button')?.dataset;if(!d)return;
if(d.tab){tab=d.tab;render();scrollTo(0,0)}
const flip=(a,x)=>a.includes(x)?a.filter(y=>y!=x):[...a,x];
if(d.f){S.focus=flip(S.focus,d.f);save();render();$(`details[data-k="${d.f}"]`).open=true}
if(d.done){S.done=flip(S.done,d.done);save();render()}
if(d.del){S.med.splice(+d.del,1);save();render()}
const k=d.ok||d.back;if(k){let l=S.lv[k]||0,o=S.ok[k]||[];
if(d.ok){if(!o.includes(day()))o.push(day());if(o.length>=3&&l<2){l++;o=[]}}else{l=Math.max(0,l-1);o=[]}
S.lv[k]=l;S.ok[k]=o;save();render();$(`details[data-k="${k}"]`).open=true}
if(d.a=='start'){if(timer){clearInterval(timer);timer=null}else{let from=Date.now()-sec*1000;timer=setInterval(()=>{sec=(Date.now()-from)/1000|0;if($('#t'))$('#t').textContent=fmt()},500)}}
if(d.a=='reset'){clearInterval(timer);timer=null;sec=0;render()}
if(d.a=='click'){const c=new AudioContext(),o=c.createOscillator();o.type='square';o.frequency.value=2000;o.connect(c.destination);o.start();o.stop(c.currentTime+.04);o.onended=()=>c.close()}
if(d.a=='export'){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'}));a.download='bailey-backup.json';a.click()}});
document.addEventListener('input',e=>{if(!e.target.matches('[data-q]'))return;const q=e.target.value.toLowerCase();document.querySelectorAll('.s').forEach(x=>x.hidden=!x.textContent.toLowerCase().includes(q))});
document.addEventListener('change',async e=>{const t=e.target;if(t.dataset.check){S.checks[day()+t.dataset.check]=t.checked;save()}
if(t.id=='imp'){try{const x=JSON.parse(await t.files[0].text());if(!Array.isArray(x.walks)||!/^\d{4}-\d\d$/.test(x.birth))throw 0;Object.assign(S,x);save();render()}catch(err){alert('Це не файл копії застосунку')}}});
document.addEventListener('submit',e=>{e.preventDefault();const x=Object.fromEntries(new FormData(e.target));
if(e.target.id=='f')S.walks.push({...x,d:day()});else if(e.target.id=='m')S.med.push(x);else Object.assign(S,x);save();render()});
addEventListener('DOMContentLoaded',render);
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js');
