var DIM={"factory": [1024, 1024], "step4": [1499, 1049], "step2": [1495, 1052], "gal-5": [1122, 1402], "gal-4": [1080, 1350], "quiz-bg": [1448, 1086], "gal-2b": [1122, 1402], "step3": [1499, 1049], "k-island": [1080, 1350], "gal-2a": [1448, 1086], "k-showcase": [1122, 1402], "hero": [1448, 1086], "tip3": [1500, 844], "render3d": [1500, 845], "tip2": [1500, 844], "k-marble": [1080, 1350], "award": [1448, 1086], "k-wood-hood": [1121, 1403], "cabinet": [1122, 720], "des-daniil": [600, 900], "des-dmitry": [600, 900], "step1": [1499, 1049], "k-white": [1089, 1445], "k-woodstone": [1122, 1402], "tip1": [1500, 844], "step5": [1499, 1049]};function wh(n){var d=DIM[n];return d?' width="'+d[0]+'" height="'+d[1]+'"':''}
(function(){
"use strict";
var CFG=window.KDM||{};
var $=function(s,r){return (r||document).querySelector(s)};
var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
function ic(n,c){return '<svg class="ic'+(c?' '+c:'')+'"><use href="#i-'+n+'"/></svg>'}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var t0=Date.now();

/* ---------- данные ---------- */
var DES={
  daniil:{name:'Даниил Кузнецов',role:'Тёплый уют',img:'des-daniil',about:'Проектирует кухни для больших семей, где всем находится место и за столом, и у плиты.',pr:[1,3]},
  dmitry:{name:'Дмитрий Чучма',role:'Сложные решения',img:'des-dmitry',about:'Любит сложные ниши, нестандартные планировки и необычные запросы, где нужно решение именно под вас.',pr:[2,4]}
};
var PR=[
 {id:1,tag:'Угловая',title:'Кухня в дереве и камне',area:'9,4',days:38,img:'k-woodstone',des:'daniil',
  who:'Семья с двумя детьми в новостройке — хотели тёплую кухню без визуального шума и лишних ручек.',
  want:'Много закрытого хранения, встроенную технику в пенал и прочную светлую столешницу с подсветкой.',
  hard:'Угловой короб вентиляции и перепад стены 18 мм — замерщик снял точный профиль, фасады подогнали в миллиметр.',
  res:'Угловая кухня в шпоне ореха и матовом беже со скрытыми профилями.',
  render:'render3d',gal:['k-showcase','k-woodstone']},
 {id:2,tag:'Угловая',title:'Кухня с витриной и барной зоной',area:'11,2',days:35,img:'hero',des:'dmitry',
  who:'Молодая пара после капитального ремонта — нужна современная кухня с местом для завтраков и встреч.',
  want:'Стеклянную витрину с тёплой подсветкой, нишу под чёрный холодильник и удобный барный стол.',
  hard:'Вывод воды у левой стены и узкий проход к окну — перенесли мойку к пеналу и закруглили барную столешницу.',
  res:'Графитово-древесная кухня с подвесным светом и витриной. Всё собрали и подключили за один день.',
  gal:['gal-2a','gal-2b','hero']},
 {id:3,tag:'Угловая',title:'Светлая угловая с деревом',area:'8,6',days:32,img:'k-wood-hood',des:'daniil',
  who:'Владельцы квартиры в панельном доме — старая кухня теснила пространство, не хватало рабочей зоны.',
  want:'Светлые матовые фасады до потолка, тёплую текстуру дерева на пеналах и свободную столешницу.',
  hard:'Коммуникации и низкий подоконник — аккуратно спрятали трубы за съёмной панелью и выровняли уровень.',
  res:'Просторная светлая кухня с чёрной акцентной техникой и продуманной эргономикой рабочего треугольника.',
  gal:['k-wood-hood','k-white']},
 {id:4,tag:'С островом',title:'Кухня с островом и мрамором',area:'14,8',days:42,img:'k-island',des:'dmitry',
  who:'Семья в просторной квартире-студии — кухня объединена с гостиной и должна выглядеть как часть интерьера.',
  want:'Большой рабочий остров, пеналы в шпоне под потолок и выразительный фартук под натуральный камень.',
  hard:'Нужно было скрыть вытяжку и розетки без штробления несущей стены — вывели цилиндрическую вытяжку и блок розеток.',
  res:'Лёгкая минималистичная кухня с островом и огромным объёмом хранения.',
  gal:['k-island','gal-4']},
 {id:5,tag:'С островом',title:'Кухня с чёрным островом',area:'16,5',days:45,img:'k-marble',des:'daniil',
  who:'Заказчики с готовым дизайн-проектом гостиной — искали фабрику, которая реализует сложный остров без компромиссов.',
  want:'Контрастный остров из чёрного камня со встроенным винным шкафом, тёплое дерево и матовый верх без ручек.',
  hard:'Точная стыковка запила 45° на каменном острове и вентиляция винного шкафа — сделали усиленный каркас на фабрике.',
  res:'Эффектная кухня-гостиная с чёрным мраморным островом и винным шкафом — центральная точка всей квартиры.',
  gal:['k-marble','gal-5']}
];
var STEPS=[
 {t:'Замер и проект',d:'1–5 дней',a:'Не знаю точных размеров. Боюсь, что ничего не влезет, а трубы и ниши всё испортят.',b:'Всё начинается с замера: мастер приедет к вам и учтёт всё, что влияет на размеры, от труб и ниш до места под холодильник. По этим данным дизайнер сделает 3D-проект в трёх вариантах по цене, и вы увидите, как кухня встанет в вашем помещении.',img:'step1'},
 {t:'Договор',d:'1 день',a:'Подпишу договор, а сроки потом сдвинут.',b:'Когда проект выбран, мы подписываем договор. Срок прописан в нём, и мы его соблюдаем. А если не хочется платить всю сумму сразу, рассрочку 0 % оформим в салоне за 5 минут.',img:'step2'},
 {t:'Производство',d:'Камчатка от 30 дн. · СПб 3–4 мес.',a:'Кухня нужна к переезду, а ждать придётся месяцами.',b:'Кухню мы делаем на производстве на Камчатке за 30 дней, поэтому за срок отвечаем сами. Пока она создаётся, мы поставим вам временную кухню.',img:'step3'},
 {t:'Доставка',d:'1 день · по согласованию',a:'Как привезут кухню и когда можно договориться о сборке?',b:'Когда кухня готова, мы согласуем день доставки и привезём заказ домой. Доставляем в Петропавловск-Камчатский, Елизово, Вилючинск и посёлки края.',img:'step4'},
 {t:'Монтаж',d:'1–3 дня',a:'Соберут криво, а потом не дозвонишься.',b:'Кухни мы монтируем сами и отвечаем за качество. На них действует гарантия 24 месяца, а если что-то окажется не так, исправим за свой счёт.',img:'step5'}
];
var Q=[
 {key:'situation',lab:'Ваша ситуация',q:'Что у вас сейчас с кухней?',note:'Выберите один вариант, чтобы перейти дальше.',icons:true,o:[['build','Делаем ремонт и нужна новая кухня'],['home','Меняем старую кухню в квартире, где живём'],['grid_view','Кухня маленькая или с нестандартной планировкой'],['calendar_month','Переезд или форс-мажор, кухня нужна к конкретной дате'],['key','Квартира под сдачу, нужно просто и недорого']]},
 {key:'term',lab:'Сроки',q:'К какому сроку нужна кухня?',note:'Если кухня нужна срочно, на время изготовления мы поставим временную.',two:true,o:[['','В ближайший месяц'],['','Через 2–3 месяца'],['','Через полгода и позже'],['','Пока присматриваюсь']],back:true},
 {key:'contact',lab:'Контакт для расчёта',q:'Как с вами связаться?',contact:true},
 {key:'place',lab:'Место замера',q:'Где нужен замер?',note:'Выберите один вариант, чтобы перейти дальше.',two:true,o:[['','Петропавловск-Камчатский'],['','Елизово'],['','Вилючинск'],['','Другой город или посёлок']],back:true,skip:true},
 {key:'important',lab:'Важно для вас · можно выбрать до двух',q:'Что для вас важнее всего в новой кухне?',multi:2,o:[['','Чтобы готовить было удобно и всё под рукой'],['','Чтобы уложиться в бюджет и понимать, за что плачу'],['','Чтобы сделали всё без моего участия'],['','Чтобы было красиво, как на картинке'],['','Чтобы фурнитура и материалы служили годами']],back:true,skip:true,next:true},
 {key:'project',lab:'Проект кухни · необязательно',q:'У вас уже есть проект кухни?',o:[['','Да, есть готовый проект и размеры'],['','Есть примерные размеры, но проекта нет'],['','Нужна помощь с самого начала']],files:true,back:true,done:true}
];

/* ---------- утилиты ---------- */
function goal(n){try{if(window.ym&&CFG.YM_ID)window.ym(+CFG.YM_ID,'reachGoal',n)}catch(e){}}
function utm(){
  var o={},s=location.search;
  try{
    var p=new URLSearchParams(s);
    ['utm_source','utm_medium','utm_campaign','utm_content','utm_term','yclid'].forEach(function(k){var v=p.get(k);if(v){sessionStorage.setItem('kdm_'+k,v)}});
    ['utm_source','utm_medium','utm_campaign','utm_content','utm_term','yclid'].forEach(function(k){var v=sessionStorage.getItem('kdm_'+k);if(v)o[k]=v});
    if(!sessionStorage.getItem('kdm_ref')&&document.referrer)sessionStorage.setItem('kdm_ref',document.referrer);
    var r=sessionStorage.getItem('kdm_ref');if(r)o.referrer=r;
  }catch(e){}
  return o;
}
function maskPhone(el){
  el.addEventListener('input',function(){
    var d=el.value.replace(/\D/g,'');
    if(d[0]==='8'||d[0]==='7')d=d.slice(1);
    d=d.slice(0,10);
    var r='';
    if(d.length){r='+7 ('+d.slice(0,3);if(d.length>=3)r+=')';if(d.length>3)r+=' '+d.slice(3,6);if(d.length>6)r+='-'+d.slice(6,8);if(d.length>8)r+='-'+d.slice(8,10)}
    el.value=r;
  });
  el.addEventListener('focus',function(){if(!el.value)el.value='+7 ('});
  el.addEventListener('blur',function(){if(el.value==='+7 (')el.value=''});
}
function phoneOk(v){return v.replace(/\D/g,'').length===11}
function send(payload,files){
  var fd=new FormData();
  fd.append('payload',JSON.stringify(payload));
  (files||[]).forEach(function(f){fd.append('files[]',f)});
  return fetch(CFG.ENDPOINT||'send.php',{method:'POST',body:fd}).then(function(r){return r.json()}).then(function(j){if(!j||!j.ok)throw new Error((j&&j.error)||'fail');return j});
}
function base(extra){
  var o={page:location.href,utm:utm(),elapsed:Date.now()-t0,tz:(Intl.DateTimeFormat().resolvedOptions().timeZone||'')};
  for(var k in extra)o[k]=extra[k];return o;
}

/* ---------- preloader ---------- */
(function(){
  var p=$('#pre');if(!p)return;
  requestAnimationFrame(function(){p.classList.add('go')});
  var done=function(){p.classList.add('off');document.body.classList.remove('lock')};
  var min=new Promise(function(r){setTimeout(r,1200)});
  var load=new Promise(function(r){if(document.readyState==='complete')r();else window.addEventListener('load',r)});
  Promise.all([min,Promise.race([load,new Promise(function(r){setTimeout(r,3500)})])]).then(done);
})();

/* ---------- меню ---------- */
(function(){
  var m=$('#menu');
  function open(){m.classList.add('on');m.setAttribute('aria-hidden','false');document.body.classList.add('lock')}
  function close(){m.classList.remove('on');m.setAttribute('aria-hidden','true');document.body.classList.remove('lock')}
  $('#burger').addEventListener('click',open);
  $$('[data-close]',m).forEach(function(e){e.addEventListener('click',close)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){close();closeModal()}});
})();

/* ---------- hero ---------- */
(function(){
  var sl=$$('#heroSlide .slide'),i=0,tm,bar=$('#heroBar'),n=$('#heroN');
  function show(k){
    i=(k+sl.length)%sl.length;
    sl.forEach(function(s,j){s.classList.toggle('on',j===i)});
    n.textContent=('0'+(i+1)).slice(-2);
    bar.style.transition='none';bar.style.width='0';
    void bar.offsetWidth;bar.style.transition='width 6s linear';bar.style.width='100%';
    clearTimeout(tm);tm=setTimeout(function(){show(i+1)},6000);
  }
  $('#heroPrev').addEventListener('click',function(){show(i-1)});
  $('#heroNext').addEventListener('click',function(){show(i+1)});
  show(0);
})();

/* ---------- проекты ---------- */
var cur=0;
function renderProj(k){
  cur=(k+PR.length)%PR.length;var p=PR[cur];
  $('#pImg').src='img/'+p.img+'.webp';$('#pImg').alt=p.title;
  $('#pTag span').textContent=p.tag;$('#pTitle').textContent=p.title;
  $('#pArea').textContent='S = '+p.area+' м²';
  $('#pCnt').textContent=('0'+(cur+1)).slice(-2)+' / '+('0'+PR.length).slice(-2);
  $$('.thumb').forEach(function(t,j){t.classList.toggle('on',j===cur)});
}
(function(){
  $('#pList').innerHTML=PR.map(function(p,j){return '<button class="thumb" data-i="'+j+'"><img src="img/'+p.img+'.webp"'+wh(p.img)+' alt="" loading="lazy"><span role="heading" aria-level="3">'+esc(p.title)+'</span></button>'}).join('');
  $$('.thumb').forEach(function(t){t.addEventListener('click',function(){renderProj(+t.dataset.i)})});
  $('#pMore').addEventListener('click',function(){renderProj(cur+1)});
  $('#pOpen').addEventListener('click',function(){openModal(PR[cur].id)});
  renderProj(0);
})();

/* ---------- этапы ---------- */
(function(){
  var rows=$('#rows'),h='';
  STEPS.forEach(function(s,j){
    var n=('0'+(j+1)).slice(-2);
    h+='<div class="row" data-i="'+j+'" tabindex="0" role="button"><span class="n label">'+n+'</span><h3 class="t">'+esc(s.t)+'</h3><span class="d spec">'+ic('calendar_month')+esc(s.d)+'</span><span class="pm">'+ic('add')+'</span></div>';
    h+='<div class="acc" data-i="'+j+'"><div class="dd spec">'+ic('calendar_month')+esc(s.d)+'</div><div class="tx"><span class="label">Тревожит</span><p>'+esc(s.a)+'</p><span class="label">Что делаем</span><p>'+esc(s.b)+'</p></div><div class="im"><img src="img/'+s.img+'.webp"'+wh(s.img)+' alt="" loading="lazy"></div></div>';
  });
  h+='<div class="panel" id="panel"><div class="panel-t"><span class="label">Тревожит</span><p id="pa"></p><span class="label">Что делаем</span><p id="pb"></p></div><div class="panel-i"><img id="pi" src="" alt=""></div></div>';
  rows.innerHTML=h;
  var act=0;
  function setDesk(k){
    act=k;var s=STEPS[k];
    $('#pa').textContent=s.a;$('#pb').textContent=s.b;$('#pi').src='img/'+s.img+'.webp';$('#pi').alt=s.t;
    $$('.row',rows).forEach(function(r,j){r.classList.toggle('on',j===k)});
  }
  function toggleAcc(k){
    $$('.acc',rows).forEach(function(a,j){
      var on=j===k&&!a.classList.contains('on');
      a.classList.toggle('on',on);
      $('.pm',$$('.row',rows)[j]).innerHTML=ic(on?'close':'add');
    });
  }
  $$('.row',rows).forEach(function(r){
    function go(){var k=+r.dataset.i;if(window.matchMedia('(max-width:820px)').matches)toggleAcc(k);else setDesk(k)}
    r.addEventListener('click',go);
    r.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}});
  });
  setDesk(0);
})();

/* ---------- дизайнеры ---------- */
(function(){
  var h='';
  Object.keys(DES).forEach(function(k){
    var d=DES[k];
    h+='<article class="des"><div class="des-top"><div class="p"><img src="img/'+d.img+'.webp"'+wh(d.img)+' alt="'+esc(d.name)+'" loading="lazy"><div><h3>'+esc(d.name).replace(' ','<br>')+'</h3><small>'+esc(d.role)+'</small></div></div><p class="about">'+esc(d.about)+'</p></div><div class="des-p">';
    d.pr.forEach(function(id){var p=PR[id-1];h+='<button class="dp" data-open="'+id+'"><img src="img/'+p.img+'.webp"'+wh(p.img)+' alt="" loading="lazy"><div><b>'+esc(p.title)+'</b><span class="spec">S = '+p.area+' м²</span></div></button>'});
    h+='</div><a class="btn btn-o" href="#contacts" data-ym="designer_visit">Запланировать визит '+ic('arrow_outward')+'</a></article>';
  });
  $('#desSl').innerHTML=h;
  $$('[data-sl]').forEach(function(b){b.addEventListener('click',function(){var s=$(b.dataset.sl);s.scrollBy({left:(+b.dataset.d)*(s.firstElementChild.offsetWidth+20),behavior:'smooth'})})});
})();

/* ---------- попап проекта ---------- */
var modal=$('#modal'),lastFocus=null;
function openModal(id){
  var p=PR[id-1],d=DES[p.des],g=0;
  lastFocus=document.activeElement;
  var h='<div class="mbox"><div class="m-top"><span class="tag">'+ic('subdirectory_arrow_right')+'<span>'+esc(p.tag)+'</span></span><button class="m-x" data-mclose aria-label="Закрыть">'+ic('close')+'</button></div><div class="m-b"><h2>'+esc(p.title)+'</h2><div class="m-spec spec"><span>S = '+p.area+' м²</span></div><div class="spec" style="font-size:12px">75 000 руб. / пог. м</div>';
  h+='<div class="m-des"><img src="img/'+d.img+'.webp"'+wh(d.img)+' alt="'+esc(d.name)+'"><div><small>Дизайнер проекта</small><b>'+esc(d.name).replace(' ','<br>')+'</b></div><p>'+esc(d.about)+'</p></div>';
  if(p.render){
    h+='<div class="cmp-l"><span>3D-проект</span><span>Готовая кухня</span></div><div class="cmp" id="cmp"><img src="img/'+p.img+'.webp"'+wh(p.img)+' alt="Готовая кухня"><img class="a" src="img/'+p.render+'.webp"'+wh(p.render)+' alt="3D-проект"><div class="hd" id="cmpH"><span>'+ic('code')+'</span></div></div>';
  }
  h+='<div class="m-txt"><div><h4>Кто пришёл</h4><p>'+esc(p.who)+'</p></div><div><h4>Что хотели</h4><p>'+esc(p.want)+'</p></div><div><h4>Какие были сложности</h4><p>'+esc(p.hard)+'</p></div><div><h4>Что получилось</h4><p>'+esc(p.res)+'</p></div></div>';
  h+='<div class="m-gal"><div class="m-gal-v"><img id="gImg" src="img/'+p.gal[0]+'.webp"'+wh(p.gal[0])+' alt="'+esc(p.title)+'"></div><div class="m-gal-c"><span class="label" id="gCnt"></span><div class="arrows"><button data-g="-1" aria-label="Назад">'+ic('arrow_back')+'</button><button data-g="1" aria-label="Вперёд">'+ic('arrow_forward')+'</button></div></div></div></div>';
  h+='<div class="m-foot"><a class="btn btn-o" href="#contacts" data-mclose>Записаться к дизайнеру '+ic('arrow_outward')+'</a><a class="btn btn-c" href="#quiz" data-mclose data-ym="project_want">Хочу такую же '+ic('arrow_outward')+'</a></div></div>';
  modal.innerHTML=h;modal.classList.add('on');modal.scrollTop=0;document.body.classList.add('lock');
  function gal(){$('#gImg').src='img/'+p.gal[g]+'.webp';$('#gCnt').textContent=('0'+(g+1)).slice(-2)+' / '+('0'+p.gal.length).slice(-2)}
  gal();
  $$('[data-g]',modal).forEach(function(b){b.addEventListener('click',function(){g=(g+(+b.dataset.g)+p.gal.length)%p.gal.length;gal()})});
  $$('[data-mclose]',modal).forEach(function(b){b.addEventListener('click',closeModal)});
  modal.addEventListener('mousedown',function(e){if(e.target===modal)closeModal()},{once:true});
  var c=$('#cmp');
  if(c){
    var a=$('.a',c),hd=$('#cmpH'),drag=false;
    function mv(x){var r=c.getBoundingClientRect(),v=Math.max(0,Math.min(1,(x-r.left)/r.width))*100;a.style.clipPath='inset(0 '+(100-v)+'% 0 0)';hd.style.left=v+'%'}
    hd.addEventListener('pointerdown',function(e){drag=true;hd.setPointerCapture(e.pointerId)});
    hd.addEventListener('pointermove',function(e){if(drag)mv(e.clientX)});
    hd.addEventListener('pointerup',function(){drag=false});
    c.addEventListener('click',function(e){mv(e.clientX)});
  }
  goal('project_view');
  var x=$('.m-x',modal);if(x)x.focus();
}
function closeModal(){
  if(!modal.classList.contains('on'))return;
  modal.classList.remove('on');modal.innerHTML='';
  if(!$('#menu').classList.contains('on'))document.body.classList.remove('lock');
  if(lastFocus&&lastFocus.focus)try{lastFocus.focus()}catch(e){}
}
document.addEventListener('click',function(e){
  var b=e.target.closest('[data-open]');if(b){openModal(+b.dataset.open)}
});

/* ---------- советы ---------- */
$$('#tabs .tab').forEach(function(t){t.addEventListener('click',function(){
  $$('#tabs .tab').forEach(function(x){x.classList.toggle('on',x===t)});
  $$('#tipsG .tip').forEach(function(c){c.hidden=!(t.dataset.f==='all'||c.dataset.c===t.dataset.f)});
})});

/* ---------- карта ---------- */
(function(){
  var svg=$('#kmap');if(!svg)return;
  var poly=[[360,10],[470,30],[530,90],[540,150],[500,200],[470,250],[440,310],[400,370],[360,420],[330,470],[300,515],[250,510],[225,470],[245,420],[280,370],[310,320],[330,260],[345,200],[340,140],[330,80]];
  function inside(x,y){var c=false;for(var i=0,j=poly.length-1;i<poly.length;j=i++){var xi=poly[i][0],yi=poly[i][1],xj=poly[j][0],yj=poly[j][1];if(((yi>y)!==(yj>y))&&(x<(xj-xi)*(y-yi)/(yj-yi)+xi))c=!c}return c}
  var s=22,h='';
  for(var y=10;y<520;y+=s/2){var off=(Math.round((y-10)/(s/2))%2)*(s/2);for(var x=10+off;x<560;x+=s){if(inside(x,y))h+='<rect x="'+(x-7)+'" y="'+(y-7)+'" width="14" height="14" transform="rotate(45 '+x+' '+y+')" fill="#ececea"/>'}}
  var cities=[['Елизово',262,432,'l'],['Петропавловск-Камчатский',292,470,'r'],['Вилючинск',262,492,'r']];
  cities.forEach(function(c){
    h+='<path d="M'+(c[1]-8)+' '+(c[2]+8)+'v-9l8-7 8 7v9z" fill="#f25948"/>';
    h+='<text x="'+(c[3]==='r'?c[1]+14:c[1]-14)+'" y="'+(c[2]+6)+'" font-family="IBM Plex Mono,monospace" font-size="11" fill="#1f1b20" text-anchor="'+(c[3]==='r'?'start':'end')+'">'+c[0]+'</text>';
  });
  svg.innerHTML=h;
})();

/* ---------- формы ---------- */
function formGuard(extra){
  if(Date.now()-t0<2000)return false;
  return true;
}
(function(){
  var f=$('#leadForm');if(!f)return;
  var method='Позвонить';
  $$('#fMethods .method').forEach(function(b){b.addEventListener('click',function(){method=b.dataset.v;$$('#fMethods .method').forEach(function(x){x.classList.toggle('on',x===b)})})});
  maskPhone(f.phone);
  f.addEventListener('submit',function(e){
    e.preventDefault();var err=$('#fErr');err.textContent='';
    if(!f.name.value.trim()){err.textContent='Укажите имя';f.name.focus();return}
    if(!phoneOk(f.phone.value)){err.textContent='Проверьте номер телефона';f.phone.focus();return}
    if(!f.consent.checked){err.textContent='Нужно согласие на обработку персональных данных';return}
    var btn=$('button[type=submit]',f);btn.disabled=true;
    send(base({type:'lead_form',name:f.name.value.trim(),phone:f.phone.value,method:method,consent:true,hp:f.website.value}))
    .then(function(){goal('lead_form');f.style.display='none';$('#fOk').style.display='block'})
    .catch(function(){err.textContent='Не получилось отправить. Позвоните нам: +7 (924) 585-82-63';btn.disabled=false});
  });
})();

/* ---------- квиз ---------- */
(function(){
  var form=$('#quizForm'),body=$('#qBody'),bar=$$('#qBar i');
  var st=0,ans={},leadId=null,files=[],method='Позвонить';
  function go(k){st=k;render()}
  function render(){
    var q=Q[st];
    bar.forEach(function(b,j){b.classList.toggle('on',j<=st)});
    var n=('0'+(st+1)).slice(-2);
    var h='<div class="qmeta label"><span>'+esc(q.lab)+'</span><span>'+n+' / 06</span></div><div class="qq"><h3>'+esc(q.q)+'</h3>'+(q.note&&!q.contact?'<small>'+(q.multi?'':esc(q.note))+'</small>':'')+'</div>';
    if(q.contact){
      h+='<span class="label" style="display:block;color:var(--g400);margin-bottom:10px">Способ связи</span><div class="methods">'+['Позвонить','WhatsApp','Telegram','MAX'].map(function(m){return '<button type="button" class="method'+(m===method?' on':'')+'" data-m="'+m+'">'+m+'</button>'}).join('')+'</div>';
      h+='<label class="fld"><span class="label">Ваш телефон, обязательно</span><input class="in" id="qPhone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+7 (___) ___-__-__"></label><p class="qnote" style="margin:-4px 0 10px">Мы свяжемся только по этой заявке.</p>';
      h+='<input class="hp" id="qHp" tabindex="-1" autocomplete="off" aria-hidden="true"><label class="consent"><input type="checkbox" id="qCons"><span class="bx"></span><span>Соглашаюсь на обработку персональных данных по <a href="privacy/" target="_blank">политике</a> и <a href="personal_data/" target="_blank">тексту согласия</a></span></label><p class="err" id="qErr" role="alert"></p>';
      h+='<div class="qnav"><button type="submit" class="btn btn-c">Получить расчёт и проект '+ic('arrow_outward')+'</button><button type="button" class="btn btn-o" data-back>Назад</button></div>';
    }else{
      h+='<div class="opts'+(q.icons?'':' noic')+(q.two?' two':'')+'">'+q.o.map(function(o,j){var on=q.multi?(ans[q.key]||[]).indexOf(o[1])>-1:ans[q.key]===o[1];return '<button type="button" class="opt'+(on?' on':'')+'" data-j="'+j+'">'+(o[0]?ic(o[0]):'')+'<span>'+esc(o[1])+'</span></button>'}).join('')+'</div>';
      if(q.multi)h+='<p class="qnote">Можно выбрать до двух вариантов.</p>';
      else if(q.note)h+='<p class="qnote">'+esc(q.note)+'</p>';
      if(q.files){
        h+='<p class="qnote" style="margin-top:22px">Пришлите фото кухни, план или проект, если есть</p><label class="drop">'+ic('upload')+'<span><b>Выбрать файлы</b><span class="names" id="qNames">Фото, план с размерами или картинка из интернета. До 20 МБ.</span></span><input type="file" id="qFiles" multiple accept="image/*,.pdf"></label>';
      }
      h+='<div class="qnav">'+(q.next||q.done?'<button type="button" class="btn btn-c" data-next>'+(q.done?'Готово':'Дальше')+' '+ic('arrow_outward')+'</button>':'')+(q.back?'<button type="button" class="btn btn-o" data-back>Назад</button>':'')+(q.skip?'<button type="button" class="btn btn-o" data-skip>Пропустить</button>':'')+(q.done?'<button type="button" class="btn btn-o" data-skip>Пришлю позже</button>':'')+'</div>';
    }
    body.innerHTML=h;
    bind();
  }
  function bind(){
    var q=Q[st];
    $$('.opt',body).forEach(function(b){b.addEventListener('click',function(){
      var v=q.o[+b.dataset.j][1];
      if(q.multi){
        var a=ans[q.key]||[],i=a.indexOf(v);
        if(i>-1)a.splice(i,1);else{if(a.length>=q.multi)a.shift();a.push(v)}
        ans[q.key]=a;render();
      }else{
        ans[q.key]=v;
        if(q.done||q.files){render();return}
        goal('quiz_step_'+(st+1));
        if(st===3||st===1||st===0)go(st+1);else render();
      }
    })});
    var bk=$('[data-back]',body);if(bk)bk.addEventListener('click',function(){go(st-1)});
    var sk=$('[data-skip]',body);if(sk)sk.addEventListener('click',function(){q.done?finish():go(st+1)});
    var nx=$('[data-next]',body);if(nx)nx.addEventListener('click',function(){q.done?finish():go(st+1)});
    $$('.method',body).forEach(function(b){b.addEventListener('click',function(){method=b.dataset.m;$$('.method',body).forEach(function(x){x.classList.toggle('on',x===b)})})});
    var ph=$('#qPhone',body);if(ph){maskPhone(ph);if(ans.phone)ph.value=ans.phone}
    var fi=$('#qFiles',body);
    if(fi)fi.addEventListener('change',function(){
      files=Array.prototype.slice.call(fi.files).filter(function(f){return f.size<=20*1024*1024});
      $('#qNames',body).textContent=files.length?files.map(function(f){return f.name}).join(', '):'Фото, план с размерами или картинка из интернета. До 20 МБ.';
    });
  }
  form.addEventListener('submit',function(e){
    e.preventDefault();
    if(!Q[st].contact)return;
    var ph=$('#qPhone'),err=$('#qErr');err.textContent='';
    if(!phoneOk(ph.value)){err.textContent='Проверьте номер телефона';ph.focus();return}
    if(!$('#qCons').checked){err.textContent='Нужно согласие на обработку персональных данных';return}
    ans.phone=ph.value;
    var btn=$('button[type=submit]',body);btn.disabled=true;
    send(base({type:'quiz_lead',phone:ph.value,method:method,consent:true,answers:ans,hp:$('#qHp').value}))
    .then(function(j){leadId=j.id||null;goal('quiz_lead');go(3)})
    .catch(function(){err.textContent='Не получилось отправить. Позвоните нам: +7 (924) 585-82-63';btn.disabled=false});
  });
  function finish(){
    var btns=$$('button',body);btns.forEach(function(b){b.disabled=true});
    var p=send(base({type:'quiz_details',lead_id:leadId,phone:ans.phone,answers:ans}),files).catch(function(){});
    p.then(function(){
      goal('quiz_done');
      form.innerHTML='<div class="quiz-top"><div class="done"><h3>Заявка у нас</h3><p>Позвоним вам по указанному номеру. Бесплатный замер и 3D-проект обсудим по телефону.</p></div></div><div class="got"><span class="label">Что вы получите</span><div class="got-g"><div>'+ic('sell')+'<b>Ориентир цены</b><span>в трёх ценовых вариантах</span></div><div>'+ic('deployed_code')+'<b>3D-проект</b><span>по вашим размерам и пожеланиям</span></div><div>'+ic('straighten')+'<b>Бесплатный замер</b><span>уточним размеры и всё учтём</span></div></div></div>';
    });
  }
  render();
})();

/* ---------- cookie и аналитика ---------- */
(function(){
  var ck=$('#ck'),KEY='kdm_ck';
  function get(){try{return localStorage.getItem(KEY)}catch(e){return null}}
  function set(v){try{localStorage.setItem(KEY,v)}catch(e){}}
  function load(){
    if(window.__kdmAn)return;window.__kdmAn=1;
    if(CFG.YM_ID){
      (function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};m[i].l=1*new Date();k=e.createElement(t);a=e.getElementsByTagName(t)[0];k.async=1;k.src=r;a.parentNode.insertBefore(k,a)})(window,document,'script','https://mc.yandex.ru/metrika/tag.js','ym');
      window.ym(+CFG.YM_ID,'init',{clickmap:true,trackLinks:true,accurateTrackBounce:true,webvisor:true});
    }
    if(CFG.CALLTRACK_SRC){var s=document.createElement('script');s.async=1;s.src=CFG.CALLTRACK_SRC;document.head.appendChild(s)}
  }
  function show(){ck.classList.add('on')}
  function hide(){ck.classList.remove('on')}
  var v=get();
  if(v==='all')load();else if(!v)setTimeout(show,1500);
  $('#ckYes').addEventListener('click',function(){set('all');hide();load()});
  $('#ckNo').addEventListener('click',function(){set('necessary');hide()});
  $('#ckSettings').addEventListener('click',function(e){e.preventDefault();show()});
  document.addEventListener('click',function(e){
    var a=e.target.closest('a[href^="tel:"]');if(a)goal('phone_click');
    var m=e.target.closest('a[href*="wa.me"],a[href*="t.me"],a[href*="vk.com"],a[href*="max.ru"]');if(m){goal('messenger_click');var u=m.href;goal(u.indexOf('wa.me')>-1?'whatsapp_click':u.indexOf('t.me')>-1?'telegram_click':u.indexOf('max.ru')>-1?'max_click':'vk_click')}
    var d=e.target.closest('[data-ym]');if(d)goal(d.dataset.ym);
  });
})();
})();
