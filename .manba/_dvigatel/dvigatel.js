/* ===== Dasturlash asoslari — interaktiv dars dvigateli ===== */
(function(){
"use strict";
var META = {};
try{ META = JSON.parse(document.getElementById('lesson-meta').textContent); }catch(e){}
var LID = 'da26:' + (META.id || location.pathname);
var store = {
  get:function(k,d){ try{ var v = localStorage.getItem(LID+':'+k); return v===null?d:JSON.parse(v);}catch(e){return d;} },
  set:function(k,v){ try{ localStorage.setItem(LID+':'+k, JSON.stringify(v)); }catch(e){} }
};
window.KG = {store:store, meta:META, toast:toast, shuffle:shuffle, prefix:'da26:', setScore:function(a,b,c,d){setScore(a,b,c,d);}, refresh:function(){renderFinal();}};
function $(s,r){return (r||document).querySelector(s);}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));}
function el(tag,cls,html){var e=document.createElement(tag); if(cls)e.className=cls; if(html!=null)e.innerHTML=html; return e;}
function shuffle(a){a=a.slice(); for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)); var t=a[i];a[i]=a[j];a[j]=t;} return a;}
function readJSON(w){ var s=w.querySelector('script[type="application/json"]'); if(!s) return null; try{return JSON.parse(s.textContent);}catch(e){ console.error('JSON xato', w, e); return null;} }
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
var tt;
function toast(msg){ var t=$('.toast'); if(!t){t=el('div','toast');document.body.appendChild(t);} t.innerHTML=msg; t.classList.add('show'); clearTimeout(tt); tt=setTimeout(function(){t.classList.remove('show');},2200); }

/* ---- theme ---- */
var root=document.documentElement;
function applyTheme(t){ root.setAttribute('data-theme',t); try{localStorage.setItem('da26:theme',t);}catch(e){} }
var savedTheme='dark'; try{savedTheme=localStorage.getItem('da26:theme')||'dark';}catch(e){}
applyTheme(savedTheme);
var tb=$('#themeBtn'); if(tb) tb.addEventListener('click',function(){applyTheme(root.getAttribute('data-theme')==='light'?'dark':'light');});

/* ---- scores registry ---- */
var SCORES = {}; // id -> {got,total,label}
function setScore(id,got,total,label){ SCORES[id]={got:got,total:total,label:label}; store.set('score:'+id,SCORES[id]); renderFinal(); }

/* ---- sections & toc ---- */
var secs=$$('main .sec');
var tocList=$('#tocList');
secs.forEach(function(s,i){
  if(!s.id) s.id='s'+(i+1);
  var h=s.querySelector('h2');
  if(h && !s.querySelector('.sec-head')){
    var head=el('div','sec-head');
    var no=el('div','sec-no', s.getAttribute('data-no') || String(i+1));
    var wrap=el('div');
    if(s.dataset.sub){ wrap.appendChild(el('span','sec-sub',esc(s.dataset.sub))); }
    h.parentNode.insertBefore(head,h); wrap.appendChild(h); head.appendChild(no); head.appendChild(wrap);
  }
  if(tocList){
    var a=el('a',null,'<span class="dot">✓</span><span>'+esc(s.dataset.toc || (h?h.textContent:'Bo\'lim'))+'</span>');
    a.href='#'+s.id; a.dataset.for=s.id; tocList.appendChild(a);
  }
});
var seen=store.get('seen',{}); store.set('secTotal',secs.length);
function markSeen(id){ if(!seen[id]){ seen[id]=1; store.set('seen',seen); } var a=$('.toc a[data-for="'+id+'"]'); if(a) a.classList.add('seen'); updateTocProg(); }
function updateTocProg(){ var n=secs.filter(function(s){return seen[s.id];}).length; var p=secs.length?Math.round(n/secs.length*100):0; var b=$('#tocBar'); if(b) b.style.width=p+'%'; var t=$('#tocPct'); if(t) t.textContent=n+' / '+secs.length+' bo\'lim'; renderFinal(); }
Object.keys(seen).forEach(function(id){var a=$('.toc a[data-for="'+id+'"]'); if(a)a.classList.add('seen');});
if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ $$('.toc a').forEach(function(a){a.classList.toggle('active',a.dataset.for===e.target.id);}); } }); },{rootMargin:'-30% 0px -60% 0px'});
  secs.forEach(function(s){io.observe(s);});
  var io2=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ var s=e.target; s._t=setTimeout(function(){markSeen(s.id);},2500);} else { clearTimeout(e.target._t);} }); },{threshold:.35});
  secs.forEach(function(s){io2.observe(s);});
}
updateTocProg();
var toc=$('.toc'), scrim=$('.scrim');
var tg=$('#tocBtn'); if(tg) tg.addEventListener('click',function(){toc.classList.add('open');scrim.classList.add('show');});
if(scrim) scrim.addEventListener('click',function(){toc.classList.remove('open');scrim.classList.remove('show');});
$$('.toc a').forEach(function(a){a.addEventListener('click',function(){toc.classList.remove('open');scrim&&scrim.classList.remove('show');});});

/* read progress + to top */
var rp=$('.read-progress'), top=$('.to-top');
window.addEventListener('scroll',function(){ var h=document.documentElement; var p=h.scrollTop/(h.scrollHeight-h.clientHeight)*100; if(rp) rp.style.width=p+'%'; if(top) top.classList.toggle('show',h.scrollTop>900); },{passive:true});
if(top) top.addEventListener('click',function(){window.scrollTo({top:0});});

/* ---- tabs ---- */
$$('.tabs').forEach(function(t){
  var tabs=$$(':scope > .tab',t); var list=el('div','tab-list'); list.setAttribute('role','tablist');
  tabs.forEach(function(tab,i){ var b=el('button','tab-btn',esc(tab.dataset.label||('Tab '+(i+1)))); b.type='button'; b.setAttribute('role','tab');
    b.addEventListener('click',function(){ tabs.forEach(function(x,j){x.classList.toggle('on',j===i); list.children[j].setAttribute('aria-selected',j===i);}); });
    list.appendChild(b); });
  t.insertBefore(list,t.firstChild); if(tabs.length){tabs[0].classList.add('on'); list.children[0].setAttribute('aria-selected','true');}
});
/* ---- qa numbering ---- */
$$('.qa-list').forEach(function(l){ $$('details.qa',l).forEach(function(d,i){ var s=d.querySelector('summary'); if(s) s.setAttribute('data-n',i+1); }); });
$$('details.qa, details.acc').forEach(function(d){ var s=d.querySelector('summary'); if(!s) return; if(!d.querySelector('.acc-body')){ var b=el('div','acc-body'); while(s.nextSibling) b.appendChild(s.nextSibling); d.appendChild(b);} });

/* ---- widget shell helper ---- */
var wcount=0;
function shell(w,badge,defTitle){
  wcount++; var id=w.id||('w'+wcount); w.id=id; w.classList.add('widget');
  var head=el('div','w-head','<span class="w-badge">'+esc(badge)+'</span><span class="w-title">'+esc(w.dataset.title||defTitle)+'</span><span class="w-score"></span>');
  w.insertBefore(head,w.firstChild);
  if(w.dataset.desc){ head.insertAdjacentElement('afterend',el('p','w-desc',w.dataset.desc)); }
  return id;
}

/* ---- QUIZ ---- */
$$('.w-quiz').forEach(function(w){
  var data=readJSON(w); if(!data) return; var id=shell(w,'Test','Bilimingizni tekshiring');
  var body=el('div'); w.appendChild(body);
  var L='ABCDEFG'; var answers=[]; var cur=0;
  var items=data.map(function(q,qi){
    var it=el('div','q-item'); it.innerHTML='<div class="q-num">Savol '+(qi+1)+' / '+data.length+'</div><div class="q-text">'+q.q+'</div>';
    var opts=el('div','q-opts'); var order=shuffle(q.o.map(function(o,i){return i;}));
    order.forEach(function(oi,k){ var b=el('button','q-opt','<span class="k">'+L[k]+'</span><span>'+q.o[oi]+'</span>'); b.type='button'; b.dataset.i=oi;
      b.addEventListener('click',function(){ if(answers[qi]!=null) return; answers[qi]=oi;
        $$('.q-opt',opts).forEach(function(x){x.disabled=true; if(+x.dataset.i===q.a) x.classList.add('right');});
        if(oi!==q.a) b.classList.add('wrong');
        var fb=it.querySelector('.fb'); fb.className='fb show '+(oi===q.a?'ok':'no'); fb.innerHTML=(oi===q.a?'<b>To\'g\'ri!</b> ':'<b>Noto\'g\'ri.</b> ')+(q.e||'');
        dots(); nextBtn.disabled=false; upd(); });
      opts.appendChild(b); });
    it.appendChild(opts); it.appendChild(el('div','fb')); body.appendChild(it); return it; });
  var nav=el('div','q-nav'); var dotsEl=el('div','q-dots'); var prevBtn=el('button','btn sm','← Oldingi'); var nextBtn=el('button','btn sm primary','Keyingi →');
  prevBtn.type=nextBtn.type='button';
  nav.appendChild(prevBtn); nav.appendChild(dotsEl); nav.appendChild(nextBtn); w.appendChild(nav);
  var res=el('div','q-result'); w.appendChild(res);
  function dots(){ dotsEl.innerHTML=''; data.forEach(function(q,i){ var d=el('i'); if(answers[i]!=null) d.className=answers[i]===q.a?'ok':'no'; if(i===cur) d.classList.add('cur'); dotsEl.appendChild(d); }); }
  function show(i){ cur=i; items.forEach(function(x,j){x.classList.toggle('on',j===i);}); prevBtn.disabled=i===0; nextBtn.disabled=answers[i]==null; nextBtn.textContent=i===data.length-1?'Natija':'Keyingi →'; dots(); }
  function upd(){ var got=answers.filter(function(a,i){return a===data[i].a;}).length; var done=answers.filter(function(a){return a!=null;}).length; $('.w-score',w).textContent=got+' / '+data.length; if(done===data.length) setScore(id,got,data.length,w.dataset.title||'Test'); }
  function finish(){ var got=answers.filter(function(a,i){return a===data[i].a;}).length; var p=Math.round(got/data.length*100);
    items.forEach(function(x){x.classList.remove('on');}); nav.style.display='none';
    var msg=p>=86?'A\'lo! Mavzuni yaxshi o\'zlashtirgansiz.':p>=71?'Yaxshi natija. Xato qilgan savollaringizni qayta ko\'rib chiqing.':p>=56?'Qoniqarli. Mavzuni yana bir bor o\'qib chiqing.':'Mavzuni qaytadan o\'qib, testni yana ishlang.';
    res.innerHTML='<div class="q-ring" style="--p:'+p+'"><span>'+p+'%</span></div><h3 style="margin:0">'+got+' ta to\'g\'ri javob ('+data.length+' tadan)</h3><p style="color:var(--text-2)">'+msg+'</p><button class="btn" type="button">↻ Qayta ishlash</button>';
    res.classList.add('on'); res.querySelector('button').addEventListener('click',reset); }
  function reset(){ answers=[]; res.classList.remove('on'); nav.style.display=''; items.forEach(function(it){ $$('.q-opt',it).forEach(function(b){b.disabled=false;b.classList.remove('right','wrong');}); var fb=it.querySelector('.fb'); fb.className='fb'; var o=it.querySelector('.q-opts'); shuffle($$('.q-opt',o)).forEach(function(b,k){ b.querySelector('.k').textContent=L[k]; o.appendChild(b);}); }); $('.w-score',w).textContent=''; show(0); }
  prevBtn.addEventListener('click',function(){ if(cur>0) show(cur-1); });
  nextBtn.addEventListener('click',function(){ if(cur<data.length-1) show(cur+1); else finish(); });
  var prev=store.get('score:'+id,null); if(prev){ SCORES[id]=prev; $('.w-score',w).textContent='Oldingi natija: '+prev.got+' / '+prev.total; }
  show(0);
});

/* ---- TRUE / FALSE ---- */
$$('.w-tf').forEach(function(w){
  var data=readJSON(w); if(!data) return; var id=shell(w,'To\'g\'ri / Noto\'g\'ri','Fikr to\'g\'rimi?');
  var got=0, done=0;
  data.forEach(function(d){ var it=el('div','tf-item','<div class="tf-s">'+d.s+'</div><div class="tf-b"><button class="btn sm" type="button" data-v="1">To\'g\'ri</button><button class="btn sm" type="button" data-v="0">Noto\'g\'ri</button></div><div class="tf-e"></div>');
    $$('button',it).forEach(function(b){ b.addEventListener('click',function(){ if(it.dataset.done) return; it.dataset.done=1; done++; var ok=(b.dataset.v==='1')===!!d.a; if(ok)got++; it.classList.add(ok?'ok':'no'); b.classList.add('primary');
      $$('button',it).forEach(function(x){x.disabled=true;}); it.querySelector('.tf-e').innerHTML=(ok?'✓ ':'✕ ')+'<b>'+(d.a?'To\'g\'ri':'Noto\'g\'ri')+'.</b> '+(d.e||'');
      $('.w-score',w).textContent=got+' / '+data.length; if(done===data.length) setScore(id,got,data.length,w.dataset.title||'To\'g\'ri/Noto\'g\'ri'); }); });
    w.appendChild(it); });
  var r=el('button','btn sm','↻ Qayta'); r.type='button'; r.style.marginTop='8px'; r.addEventListener('click',function(){ got=0;done=0; $$('.tf-item',w).forEach(function(it){ delete it.dataset.done; it.classList.remove('ok','no'); $$('button',it).forEach(function(x){x.disabled=false;x.classList.remove('primary');}); }); $('.w-score',w).textContent=''; }); w.appendChild(r);
});

/* ---- MATCH ---- */
$$('.w-match').forEach(function(w){
  var data=readJSON(w); if(!data) return; var id=shell(w,'Moslashtirish','Juftini toping');
  if(!w.dataset.desc) w.querySelector('.w-head').insertAdjacentElement('afterend',el('p','w-desc','Chap ustundagi elementni, so\'ng unga mos keladigan o\'ng ustundagi elementni bosing.'));
  var cols=el('div','match-cols'); var L=el('div','mc'), R=el('div','mc'); cols.appendChild(L); cols.appendChild(R); w.appendChild(cols);
  var fb=el('div','fb'); w.appendChild(fb);
  var sel=null, matched=0, errors=0;
  function build(){ L.innerHTML='';R.innerHTML=''; sel=null; matched=0; errors=0; fb.className='fb'; $('.w-score',w).textContent='';
    shuffle(data.map(function(p,i){return i;})).forEach(function(i){ var b=el('button','m-item',data[i][0]); b.type='button'; b.dataset.i=i; b.addEventListener('click',function(){ if(b.disabled)return; $$('.m-item',L).forEach(function(x){x.classList.remove('sel');}); b.classList.add('sel'); sel=b; }); L.appendChild(b); });
    shuffle(data.map(function(p,i){return i;})).forEach(function(i){ var b=el('button','m-item',data[i][1]); b.type='button'; b.dataset.i=i; b.addEventListener('click',function(){ if(b.disabled)return; if(!sel){ toast('Avval chap ustundan tanlang'); return; }
      if(sel.dataset.i===b.dataset.i){ sel.classList.remove('sel'); sel.classList.add('done'); b.classList.add('done'); sel.disabled=b.disabled=true; sel=null; matched++;
        $('.w-score',w).textContent=matched+' / '+data.length;
        if(matched===data.length){ var g=Math.max(0,data.length-errors); fb.className='fb show ok'; fb.innerHTML='<b>Barakalla!</b> Hammasi moslashtirildi. Xatolar soni: '+errors+'. <button class="btn sm" type="button">↻ Qayta</button>'; fb.querySelector('button').addEventListener('click',build); setScore(id,g,data.length,w.dataset.title||'Moslashtirish'); }
      } else { errors++; b.classList.add('shake'); setTimeout(function(){b.classList.remove('shake');},420); } }); R.appendChild(b); });
  }
  build();
});

/* ---- ORDER ---- */
$$('.w-order').forEach(function(w){
  var data=readJSON(w); if(!data) return; var id=shell(w,'Ketma-ketlik','To\'g\'ri tartibga keltiring');
  if(!w.dataset.desc) w.querySelector('.w-head').insertAdjacentElement('afterend',el('p','w-desc','Elementlarni sudrab yoki ↑ ↓ tugmalari bilan to\'g\'ri tartibga joylashtiring, so\'ng «Tekshirish»ni bosing.'));
  var ul=el('ul','ord-list'); w.appendChild(ul);
  var row=el('div','row'); row.style.marginTop='14px'; var chk=el('button','btn primary sm','Tekshirish'), rs=el('button','btn sm','↻ Aralashtirish'); chk.type=rs.type='button'; row.appendChild(chk); row.appendChild(rs); w.appendChild(row);
  var fb=el('div','fb'); w.appendChild(fb); var dragEl=null;
  function build(){ ul.innerHTML=''; fb.className='fb'; var idx=shuffle(data.map(function(d,i){return i;})); if(data.length>2 && idx.every(function(v,i){return v===i;})) idx.reverse();
    idx.forEach(function(i){ var li=el('li',null,'<span class="grip">⋮⋮</span><span class="t">'+data[i]+'</span><span class="mv"><button type="button" aria-label="Yuqoriga">↑</button><button type="button" aria-label="Pastga">↓</button></span>'); li.dataset.i=i; li.draggable=true;
      var bs=$$('.mv button',li); bs[0].addEventListener('click',function(){ if(li.previousElementSibling) ul.insertBefore(li,li.previousElementSibling); clr(); }); bs[1].addEventListener('click',function(){ if(li.nextElementSibling) ul.insertBefore(li.nextElementSibling,li); clr(); });
      li.addEventListener('dragstart',function(){dragEl=li;li.classList.add('drag');}); li.addEventListener('dragend',function(){li.classList.remove('drag');dragEl=null;clr();});
      li.addEventListener('dragover',function(e){ e.preventDefault(); if(!dragEl||dragEl===li) return; var r=li.getBoundingClientRect(); ul.insertBefore(dragEl, (e.clientY-r.top)>r.height/2?li.nextSibling:li); });
      ul.appendChild(li); }); }
  function clr(){ $$('li',ul).forEach(function(l){l.classList.remove('ok','no');}); fb.className='fb'; }
  chk.addEventListener('click',function(){ var got=0; $$('li',ul).forEach(function(l,i){ var ok=+l.dataset.i===i; if(ok)got++; l.classList.toggle('ok',ok); l.classList.toggle('no',!ok); });
    fb.className='fb show '+(got===data.length?'ok':'no'); fb.innerHTML=got===data.length?'<b>To\'g\'ri tartib!</b> Ajoyib.':'<b>'+got+' / '+data.length+'</b> ta element o\'z joyida. Qizil belgilanganlarni qayta joylashtiring.';
    $('.w-score',w).textContent=got+' / '+data.length; setScore(id,got,data.length,w.dataset.title||'Ketma-ketlik'); });
  rs.addEventListener('click',build); build();
});

/* ---- FLIP CARDS ---- */
$$('.w-flip').forEach(function(w){
  var data=readJSON(w); if(!data) return; shell(w,'Tayanch iboralar','Kartani bosib, ta\'rifini ko\'ring');
  var g=el('div','flip-grid'); w.appendChild(g); var opened=0;
  data.forEach(function(d){ var f=el('div','flip','<div class="fi"><div class="ff"><b>'+d.t+'</b><small>bosing — ta\'rifi</small></div><div class="fbk">'+d.d+'</div></div>'); f.tabIndex=0; f.setAttribute('role','button');
    function tog(){ f.classList.toggle('on'); if(!f.dataset.o){f.dataset.o=1;opened++; $('.w-score',w).textContent=opened+' / '+data.length+' ochildi';} }
    f.addEventListener('click',tog); f.addEventListener('keydown',function(e){ if(e.key==='Enter'||e.key===' '){e.preventDefault();tog();} }); g.appendChild(f); });
  var row=el('div','row'); row.style.marginTop='14px'; var a=el('button','btn sm','Hammasini ochish'), b=el('button','btn sm','Hammasini yopish'), s=el('button','btn sm','↻ Aralashtirish'); a.type=b.type=s.type='button';
  a.onclick=function(){$$('.flip',g).forEach(function(f){f.classList.add('on');});}; b.onclick=function(){$$('.flip',g).forEach(function(f){f.classList.remove('on');});}; s.onclick=function(){shuffle($$('.flip',g)).forEach(function(f){g.appendChild(f);});};
  row.appendChild(a);row.appendChild(b);row.appendChild(s); w.appendChild(row);
});

/* ---- KEYBOARD TRAINER ---- */
$$('.w-kbd').forEach(function(w){
  var data=readJSON(w); if(!data||data.length<2) return; var id=shell(w,'Trenajyor','Tezkor tugmalarni yodlang');
  var box=el('div'); w.appendChild(box); var right=0, total=0, streak=0, best=0, pool=[];
  var stats=el('div','kt-stats'); w.appendChild(stats);
  var tbl=el('details','acc','<summary>Barcha tezkor tugmalar ro\'yxati</summary><div class="acc-body"><div class="table-wrap" style="margin:6px 0"><table><thead><tr><th>Amal</th><th>Tugma</th></tr></thead><tbody>'+data.map(function(d){return '<tr><td>'+d.d+'</td><td>'+d.k.split(' / ').map(function(k){return k.split('+').map(function(x){return '<kbd>'+esc(x)+'</kbd>';}).join('+');}).join(' yoki ')+'</td></tr>';}).join('')+'</tbody></table></div></div>');
  w.appendChild(tbl);
  function next(){ if(!pool.length) pool=shuffle(data.map(function(d,i){return i;})); var i=pool.pop(); var d=data[i];
    var others=shuffle(data.filter(function(x,j){return j!==i && x.k!==d.k;})).slice(0,3).map(function(x){return x.k;}); var opts=shuffle([d.k].concat(others));
    box.innerHTML='<div class="q-num">Qaysi tugma?</div><div class="kt-q">'+d.d+'</div>'; var o=el('div','kt-opts'); box.appendChild(o);
    opts.forEach(function(k){ var b=el('button',null,esc(k)); b.type='button'; b.addEventListener('click',function(){ total++; var ok=k===d.k; if(ok){right++;streak++;best=Math.max(best,streak);} else streak=0;
      $$('button',o).forEach(function(x){x.disabled=true; if(x.textContent===d.k) x.classList.add('right');}); if(!ok) b.classList.add('wrong');
      upd(); setTimeout(next, ok?650:1500); }); o.appendChild(b); }); }
  function upd(){ stats.innerHTML='<span>To\'g\'ri: <b>'+right+'</b> / '+total+'</span><span>Ketma-ket: <b>'+streak+'</b></span><span>Rekord: <b>'+best+'</b></span>'; $('.w-score',w).textContent=total?Math.round(right/total*100)+'%':''; if(total>=data.length) setScore(id,Math.min(right,data.length),data.length,w.dataset.title||'Tezkor tugmalar'); }
  upd(); next();
});

/* ---- HOTSPOT MAP ---- */
$$('.w-hotspot').forEach(function(w){
  var data=readJSON(w); if(!data) return; shell(w,'Interfeys xaritasi','Nuqtalarni bosib o\'rganing');
  var svg=w.querySelector('svg'); var wrap=el('div','hs-wrap'); if(svg){ svg.parentNode.insertBefore(wrap,svg); wrap.appendChild(svg); } else w.appendChild(wrap);
  var info=el('div','hs-info','<b>Nuqtani tanlang</b><p>Rasm ustidagi raqamli nuqtalarni bosing — har bir element vazifasi shu yerda chiqadi.</p>'); w.appendChild(info);
  var cnt=0;
  data.forEach(function(d,i){ var b=el('button','hs-dot',String(i+1)); b.type='button'; b.style.left=d.x+'%'; b.style.top=d.y+'%'; b.title=d.t.replace(/<[^>]+>/g,'');
    b.addEventListener('click',function(){ $$('.hs-dot',wrap).forEach(function(x){x.classList.remove('on');}); b.classList.add('on'); if(!b.dataset.s){b.dataset.s=1;cnt++;} b.classList.add('seen'); info.innerHTML='<b>'+(i+1)+'. '+d.t+'</b><p>'+d.d+'</p>'; $('.w-score',w).textContent=cnt+' / '+data.length+' o\'rganildi'; });
    wrap.appendChild(b); });
});

/* ---- VARIANT PICKER ---- */
$$('.w-variant').forEach(function(w){
  var data=readJSON(w); if(!data) return; shell(w,'Individual topshiriq','Variantingizni toping');
  var inp=el('div','vp-in','<label for="'+w.id+'n">Jurnaldagi tartib raqamingiz:</label><input id="'+w.id+'n" type="number" min="1" max="99" placeholder="masalan, 7"><button class="btn primary sm" type="button">Ko\'rsatish</button>');
  var out=el('div','vp-out'); var grid=el('div','vp-grid'); w.appendChild(inp); w.appendChild(out); w.appendChild(grid);
  data.forEach(function(v,i){ grid.appendChild(el('div',null,'<b>'+(i+1)+'</b>'+v)); });
  function go(){ var n=parseInt(inp.querySelector('input').value,10); if(!n||n<1){toast('Raqam kiriting');return;} var k=(n-1)%data.length; out.innerHTML='<div class="vn">Sizning variantingiz — '+(k+1)+'</div><div class="vt">'+data[k]+'</div>'+(n>data.length?'<p style="margin:.4em 0 0;color:var(--text-2);font-size:.88rem">'+n+'-raqam ro\'yxatning qaytadan takrorlanishi bo\'yicha '+(k+1)+'-variantga to\'g\'ri keladi.</p>':''); out.classList.add('on'); $$('div',grid).forEach(function(d,i){d.classList.toggle('hl',i===k);}); store.set('variant',n); }
  inp.querySelector('button').addEventListener('click',go); inp.querySelector('input').addEventListener('keydown',function(e){if(e.key==='Enter')go();});
  var sv=store.get('variant',null); if(sv){ inp.querySelector('input').value=sv; go(); }
});

/* ---- STEPS ---- */
$$('ol.steps').forEach(function(ol,oi){
  var key='steps'+oi; var st=store.get(key,{});
  $$(':scope > li',ol).forEach(function(li,i){ var title=li.querySelector('.st-title'); if(!title) return; var b=el('button','st-check','Bajardim'); b.type='button'; title.appendChild(b);
    function set(v){ li.classList.toggle('done',v); b.textContent=v?'✓ Bajarildi':'Bajardim'; }
    set(!!st[i]); b.addEventListener('click',function(){ st[i]=!st[i]; store.set(key,st); set(st[i]); renderFinal(); }); });
});

/* ---- CHECKLIST ---- */
$$('ul.checklist').forEach(function(ul,ci){
  var key='cl'+ci; var st=store.get(key,{}); var items=$$(':scope > li',ul); var hasPts=items.some(function(li){return li.dataset.pts;});
  var sum=el('div','cl-sum','<span class="v"></span><div class="bar"><i></i></div>'); ul.insertAdjacentElement('afterend',sum);
  function upd(){ var tot=0,got=0,n=0; items.forEach(function(li,i){ var p=+(li.dataset.pts||1); tot+=p; if(st[i]){got+=p;n++;} }); sum.querySelector('.v').textContent=hasPts?(got+' / '+tot+' ball'):(n+' / '+items.length+' bajarildi'); sum.querySelector('i').style.width=(tot?got/tot*100:0)+'%'; renderFinal(); }
  items.forEach(function(li,i){ /* li matnini bitta flex bandga o‘raymiz: ichidagi <code>/<b> alohida flex bo‘lib qolmasin (telefonda toshib ketadi) */
    var ct=document.createElement('span'); ct.className='ct'; while(li.firstChild) ct.appendChild(li.firstChild); li.appendChild(ct);
    li.insertAdjacentHTML('afterbegin','<span class="box">✓</span>'); if(li.dataset.pts) li.insertAdjacentHTML('beforeend','<span class="pts">'+li.dataset.pts+' b</span>'); li.classList.toggle('on',!!st[i]);
    li.addEventListener('click',function(){ st[i]=!st[i]; store.set(key,st); li.classList.toggle('on',st[i]); upd(); }); });
  upd();
});

/* ---- JADVALLAR: .table-wrap siz jadvalni o‘rash (telefonda gorizontal aylantiriladi, sahifa toshmaydi) ---- */
$$('table').forEach(function(t){ if(t.closest('.table-wrap,.widget,.pyw,pre')) return; var w=el('div','table-wrap',''); t.parentNode.insertBefore(w,t); w.appendChild(t); });

/* ---- TIMER ---- */
$$('.timer').forEach(function(t){
  var mins=+(t.dataset.min||10); var left=mins*60, iv=null;
  t.innerHTML='<span>⏱</span><span class="tv"></span><button class="btn sm" type="button">Boshlash</button><button class="btn sm" type="button">↻</button>'+(t.dataset.label?'<span style="color:var(--text-2);font-size:.88rem">'+esc(t.dataset.label)+'</span>':'');
  var tv=t.querySelector('.tv'), bs=$$('button',t);
  function r(){ var m=Math.floor(left/60), s=left%60; tv.textContent=(m<10?'0':'')+m+':'+(s<10?'0':'')+s; tv.style.color=left<60?'var(--bad)':''; }
  bs[0].addEventListener('click',function(){ if(iv){clearInterval(iv);iv=null;bs[0].textContent='Davom etish';return;} bs[0].textContent='Pauza'; iv=setInterval(function(){ left--; r(); if(left<=0){clearInterval(iv);iv=null;bs[0].textContent='Boshlash';toast('⏰ Vaqt tugadi!');left=0;} },1000); });
  bs[1].addEventListener('click',function(){ clearInterval(iv); iv=null; left=mins*60; bs[0].textContent='Boshlash'; r(); }); r();
});

/* ---- NOTES ---- */
$$('.notes-box').forEach(function(n,i){
  var key='notes'+i; n.innerHTML='<textarea placeholder="Shu darsdan o\'zingiz uchun eslatmalar, savollar va g\'oyalarni yozing — ular shu brauzerda saqlanib qoladi."></textarea><div class="saved"></div>';
  var ta=n.querySelector('textarea'), sv=n.querySelector('.saved'); ta.value=store.get(key,''); var to;
  ta.addEventListener('input',function(){ clearTimeout(to); sv.textContent='Saqlanmoqda…'; to=setTimeout(function(){ store.set(key,ta.value); sv.textContent='✓ Saqlandi'; },500); });
});

/* ---- FINAL PANEL ---- */
function renderFinal(){
  var f=$('#finalStats'); if(!f) return;
  var ids=Object.keys(SCORES); var got=0,tot=0; ids.forEach(function(k){got+=SCORES[k].got; tot+=SCORES[k].total;});
  var n=secs.filter(function(s){return seen[s.id];}).length;
  var stepsDone=0, stepsTot=0; $$('ol.steps > li').forEach(function(li){ if(li.querySelector('.st-check')){stepsTot++; if(li.classList.contains('done'))stepsDone++;} });
  var widgets=$$('.w-quiz,.w-tf,.w-match,.w-order,.w-kbd').length+$$('.w-py').filter(function(w){return w.querySelector('script.testlar');}).length+$$('.w-sql').filter(function(w){return w.querySelector('script.yechim');}).length+$$('.w-web').filter(function(w){return w.querySelector('script.talablar');}).length;
  var html='<div class="stat"><b>'+n+' / '+secs.length+'</b><span>o\'qilgan bo\'limlar</span></div>'+
    '<div class="stat"><b>'+ids.length+' / '+widgets+'</b><span>bajarilgan mashqlar</span></div>'+
    '<div class="stat"><b>'+(tot?Math.round(got/tot*100):0)+'%</b><span>mashqlardagi umumiy natija</span></div>';
  if(stepsTot) html+='<div class="stat"><b>'+stepsDone+' / '+stepsTot+'</b><span>bajarilgan amaliy qadamlar</span></div>';
  f.innerHTML=html;
  var list=$('#finalList'); if(list){ list.innerHTML=ids.map(function(k){var s=SCORES[k]; return '<span class="chip">'+esc(s.label)+': <b>'+s.got+'/'+s.total+'</b></span>';}).join(' '); }
}
$$('.w-quiz,.w-tf,.w-match,.w-order,.w-kbd,.w-py,.w-sql,.w-web').forEach(function(w){ if(!w.id) return; var p=store.get('score:'+w.id,null); if(p) SCORES[w.id]=p; });
renderFinal();
var rb=$('#resetBtn'); if(rb) rb.addEventListener('click',function(){ if(!confirm('Shu darsdagi barcha natija va belgilarni o\'chirasizmi?')) return; try{ Object.keys(localStorage).forEach(function(k){ if(k.indexOf(LID+':')===0) localStorage.removeItem(k); }); }catch(e){} location.reload(); });
var pb=$('#printBtn'); if(pb) pb.addEventListener('click',function(){window.print();});
})();

/* ---- SINOV ISHLARI (w-trials) — Bashorat → Kuzatish → Izoh ---- */
(function(){
var LIDp = (function(){ try{ return document.getElementById('lesson-meta') ? JSON.parse(document.getElementById('lesson-meta').textContent).id : location.pathname; }catch(e){ return location.pathname; } })();
var PFX = (window.KG && window.KG.prefix) || '';
function sget(k,d){ try{ var v=localStorage.getItem(PFX+LIDp+':'+k); return v===null?d:JSON.parse(v);}catch(e){return d;} }
function sset(k,v){ try{ localStorage.setItem(PFX+LIDp+':'+k,JSON.stringify(v)); }catch(e){} }
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
var blocks=document.querySelectorAll('.w-trials');
Array.prototype.forEach.call(blocks,function(w,wi){
  var sc=w.querySelector('script[type="application/json"]'); if(!sc) return; var data;
  try{ data=JSON.parse(sc.textContent); }catch(e){ console.error('w-trials JSON xato',e); return; }
  var key='trials'+wi, st=sget(key,{});
  w.classList.add('widget');
  var head=document.createElement('div'); head.className='w-head';
  head.innerHTML='<span class="w-badge">Sinov ishlari</span><span class="w-title">'+esc(w.dataset.title||'Sinab koʻring va izohlang')+'</span><span class="w-score"></span>';
  w.insertBefore(head,w.firstChild);
  var desc=document.createElement('p'); desc.className='w-desc';
  desc.innerHTML=w.dataset.desc||'Har bir sinovni dasturda bajaring: avval natijani <b>bashorat qiling</b>, soʻng <b>kuzating</b>, keyin <b>izohni</b> oching va oʻz xulosangizni yozing. Barcha belgilar shu brauzerda saqlanadi.';
  head.insertAdjacentElement('afterend',desc);
  var sum=document.createElement('div'); sum.className='tr-sum'; sum.innerHTML='<span class="v"></span><div class="bar"><i></i></div><button class="btn sm" type="button">Hammasini ochish</button>'; w.appendChild(sum);
  var list=document.createElement('div'); list.className='trials'; w.appendChild(list);
  function upd(){ var d=0,p=0,pr=0; data.forEach(function(x,i){ var s=st[i]||{}; if(s.done)d++; if(x.predict){p++; if(s.pick!=null && s.pick===x.predict.a) pr++;} });
    sum.querySelector('.v').innerHTML='Bajarildi: <b>'+d+' / '+data.length+'</b>'+(p?' · Toʻgʻri bashorat: <b>'+pr+' / '+p+'</b>':'');
    sum.querySelector('i').style.width=(d/data.length*100)+'%'; head.querySelector('.w-score').textContent=d+' / '+data.length;
    if(window.KG && window.KG.setScore && p){ var answered=data.filter(function(x,i){return x.predict && (st[i]||{}).pick!=null;}).length; if(answered===p) window.KG.setScore(w.id||('trials'+wi),pr,p,'Sinov bashoratlari'); }
    if(window.KG && window.KG.refresh) window.KG.refresh(); }
  sum.querySelector('button').onclick=function(){ var all=list.querySelectorAll('.tr-card'); var anyClosed=Array.prototype.some.call(all,function(c){return !c.classList.contains('open');}); Array.prototype.forEach.call(all,function(c){c.classList.toggle('open',anyClosed);}); this.textContent=anyClosed?'Hammasini yopish':'Hammasini ochish'; };
  data.forEach(function(x,i){
    var s=st[i]||(st[i]={});
    var c=document.createElement('div'); c.className='tr-card'+(s.done?' done':'')+(s.shown?' shown':'');
    var h='<div class="tr-head"><span class="tr-no">'+(i+1)+'</span><div class="tr-ttl"><small>Sinov '+(i+1)+' / '+data.length+(x.time?' · ⏱ '+esc(x.time):'')+'</small>'+x.t+'</div><span class="tr-tog">+</span></div><div class="tr-body">';
    h+='<div class="tr-part"><div class="tr-lab t1">▶ Topshiriq — bajaring</div>'+x.task+'</div>';
    if(x.observe) h+='<div class="tr-part"><div class="tr-lab t2">◉ Kuzating</div><p>'+x.observe+'</p></div>';
    if(x.predict){ h+='<div class="tr-part"><div class="tr-lab t3">? Avval bashorat qiling</div><p>'+x.predict.q+'</p><div class="tr-pred">'+x.predict.o.map(function(o,k){return '<button type="button" data-k="'+k+'">'+o+'</button>';}).join('')+'</div></div>'; }
    h+='<div class="tr-reveal"><div class="tr-part"><div class="tr-lab t4">✓ Natija</div><p>'+(x.result||'')+'</p></div><div class="tr-part"><div class="tr-lab t4">💡 Nima uchun shunday? — izoh</div>'+(/^\s*</.test(x.why||'')?x.why:'<p>'+(x.why||'')+'</p>')+'</div>'+(x.more?'<div class="tr-part"><div class="tr-lab t5">↻ Yana sinab koʻring</div><p>'+x.more+'</p></div>':'')+'</div>';
    h+='<div class="tr-part tr-note"><div class="tr-lab t5">:ik-qalam: Mening kuzatishim va xulosam</div><textarea placeholder="Nimani koʻrdingiz? Bashoratingiz toʻgʻri chiqdimi? Nima uchun?"></textarea></div>';
    h+='<div class="tr-actions"><button class="btn sm tr-show" type="button">💡 Natija va izohni koʻrsatish</button><button class="btn sm primary tr-done" type="button">'+(s.done?'✓ Bajarildi':'Bajardim')+'</button></div></div>';
    c.innerHTML=h; list.appendChild(c);
    c.querySelector('.tr-head').onclick=function(){ c.classList.toggle('open'); };
    var ta=c.querySelector('textarea'); ta.value=s.note||''; var to; ta.oninput=function(){ clearTimeout(to); to=setTimeout(function(){ s.note=ta.value; sset(key,st); },400); };
    function reveal(){ c.classList.add('shown'); s.shown=1; sset(key,st); }
    c.querySelector('.tr-show').onclick=function(){ if(x.predict && s.pick==null && !confirm('Avval bashorat qilsangiz, oʻrganish samaraliroq boʻladi. Baribir izohni ochasizmi?')) return; reveal(); };
    c.querySelector('.tr-done').onclick=function(){ s.done=!s.done; c.classList.toggle('done',!!s.done); this.textContent=s.done?'✓ Bajarildi':'Bajardim'; sset(key,st); upd(); };
    if(x.predict){ var bs=c.querySelectorAll('.tr-pred button');
      function mark(){ Array.prototype.forEach.call(bs,function(b){ b.disabled=true; var k=+b.dataset.k; if(k===x.predict.a) b.classList.add('right'); else if(k===s.pick) b.classList.add('wrong'); }); }
      Array.prototype.forEach.call(bs,function(b){ b.onclick=function(){ if(s.pick!=null) return; s.pick=+b.dataset.k; sset(key,st); mark(); reveal(); upd(); }; });
      if(s.pick!=null) mark(); }
  });
  if(list.firstChild) list.firstChild.classList.add('open');
  upd();
});
})();
