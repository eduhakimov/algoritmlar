
  (function(){
    var w=document.getElementById('m02-enc'); if(!w) return;
    var C={d:'#FDE68A',t:'#C4B5FD',s:'#A5B4FC',tcp:'#5EEAD4',ip:'#93C5FD',eth:'#FDBA74',fcs:'#FCA5A5',bit:'#86EFAC'};
    var L=['7 Ilova','6 Taqdimot','5 Seans','4 Transport','3 Tarmoq','2 Kanal','1 Fizik'];
    var PDU=[
      [['d','HTTP: GET / Host: uzum.uz',420]],
      [['t','TLS yozuv sarlavhasi',5],['d','shifrlangan HTTP (o‘qib bo‘lmaydi)',444]],
      [['s','TLS seansi #a91f',0],['t','TLS',5],['d','shifrlangan ma’lumot',444]],
      [['tcp','TCP 51544→443',20],['t','TLS',5],['d','shifrlangan ma’lumot',444]],
      [['ip','IP 10.20.5.37→203.0.113.10',20],['tcp','TCP',20],['d','TLS + ma’lumot',449]],
      [['eth','Eth 3C:52..→00:1A:2B..',14],['ip','IP',20],['tcp','TCP',20],['d','TLS + ma’lumot',449],['fcs','FCS',4]],
      [['bit','01010101 … preambula + kadr bitlari … 1011',0]]
    ];
    var TXT=[
      ['<b>7 — Ilova.</b> Brauzer HTTP so‘rovini tuzadi: <code>GET / HTTP/1.1</code>, <code>Host: uzum.uz</code>. Undan oldin DNS ham ishlagan: «uzum.uz» nomi IP manzilga aylantirilgan.','GET / HTTP/1.1\r\nHost: uzum.uz\r\nUser-Agent: Mozilla/5.0 ...\r\nAccept: text/html'],
      ['<b>6 — Taqdimot.</b> HTTPS bo‘lgani uchun TLS ma’lumotni shifrlaydi. Endi yo‘ldagi hech kim (Wi-Fi egasi ham, provayder ham) so‘rov mazmunini o‘qiy olmaydi. Kodlash (UTF-8) va siqish ham shu qatlam vazifasi.','17 03 03 01 bc   ← TLS: 0x17 = ilova ma’lumoti, 0x0303 = TLS 1.2/1.3 yozuv formati\n8f 2a c1 9e 44 07 b3 ... (shifrlangan baytlar)'],
      ['<b>5 — Seans.</b> Brauzer va server o‘rtasidagi seans saqlanadi: TLS seansi kalitlari qayta ishlatiladi, bitta TCP ulanishda ko‘p so‘rov yuboriladi. Amalda TCP/IP da bu vazifani ilova va TLS bajaradi.','Seans: client_random=5f1c..., kalitlar kelishilgan\nKeep-Alive: bitta ulanishda bir nechta so‘rov'],
      ['<b>4 — Transport.</b> TCP sarlavhasi qo‘shiladi: manba porti tasodifiy (51544), manzil porti 443 (HTTPS). Tartib raqami (seq), tasdiq (ack), oyna (window) — ishonchli yetkazish uchun. Endi bu <b>segment</b>.','c9 58  01 bb   ← manba port 51544, manzil port 443\n6b 3f 10 a2   ← seq\n00 00 a8 11   ← ack\n50 18 01 f6   ← sarlavha uzunligi=20, bayroqlar PSH+ACK, oyna=502'],
      ['<b>3 — Tarmoq.</b> IP sarlavhasi: manba 10.20.5.37 (noutbuk), manzil 203.0.113.10 (server; hujjatlar uchun ajratilgan misol manzil). TTL=128, protokol=6 (TCP). Endi bu <b>paket</b> — routerlar faqat shu sarlavhaga qaraydi.','45 00 01 f9   ← versiya 4, sarlavha 20 bayt, umumiy uzunlik 505\n1c 46 40 00   ← identifikator, DF bayrog‘i\n80 06 .. ..   ← TTL=128, protokol=6 (TCP), nazorat yig‘indisi\n0a 14 05 25   ← manba 10.20.5.37\ncb 00 71 0a   ← manzil 203.0.113.10'],
      ['<b>2 — Kanal.</b> Ethernet sarlavhasi: manzil MAC — <b>serverniki emas, shlyuz (router)niki</b>! Server boshqa tarmoqda, kadr faqat keyingi «sakrash»gacha boradi. EtherType 0x0800 = IPv4. Oxiriga FCS (CRC-32) qo‘shiladi. Endi bu <b>kadr</b>.','00 1a 2b 3c 4d 01   ← manzil MAC (shlyuz 10.20.5.1)\n3c 52 82 1a 7f 07   ← manba MAC (noutbuk)\n08 00              ← EtherType: IPv4\n... IP paket ...\nd4 1e 7a 0c        ← FCS (CRC-32)'],
      ['<b>1 — Fizik.</b> Kadr bitlarga aylanadi va kabelda elektr signal, optikada yorug‘lik, Wi-Fi’da radio to‘lqin sifatida uzatiladi. Oldiga 7 bayt preambula va 1 bayt SFD qo‘shiladi — qabul qiluvchi sinxronlanishi uchun.','10101010 10101010 ... 10101011   ← preambula + SFD\n00000000 00011010 00101011 ...   ← kadr bitlari\n1000BASE-T: 4 juft sim, 125 Mbod har juftda']
    ];
    var step=0, recv=false, stack=w.querySelector('.m02e-stack');
    L.forEach(function(n,i){ var r=document.createElement('div'); r.className='m02e-row'; r.innerHTML='<div class="m02e-ln">'+n+'</div><div class="m02e-pdu"></div>'; stack.appendChild(r); });
    function render(){
      var rows=stack.querySelectorAll('.m02e-row'), idx=recv?6-step:step;
      rows.forEach(function(r,i){
        var vis=recv?(i>=idx):(i<=idx);
        r.className='m02e-row'+(vis?' on':'')+(i===idx?' cur':'');
        var p=r.querySelector('.m02e-pdu'); p.innerHTML='';
        if(vis){ var tot=0; PDU[i].forEach(function(x){ tot+=Math.max(x[2],30); }); PDU[i].forEach(function(x){ var s=document.createElement('span'); s.style.background=C[x[0]]; s.style.flex=Math.max(x[2],30)/tot*10; s.textContent=x[1]; s.title=x[1]+(x[2]?' ('+x[2]+' bayt)':''); p.appendChild(s); }); }
      });
      var t=TXT[idx];
      w.querySelector('.m02e-msg').innerHTML=(recv?'<b>Qabul qiluvchi:</b> '+['Server veb-ilovasi so‘rovni oldi va javob tayyorlaydi.','TLS shifrni ochadi — endi HTTP matni ko‘rinadi.','Seans konteksti tiklanadi.','TCP portni (443) ko‘rib, segmentni veb-server jarayoniga beradi, ACK yuboradi.','IP manzil serverga tegishli — paket yuqoriga uzatiladi.','Server tarmoq kartasi FCS ni tekshiradi, MAC o‘ziniki — sarlavha olib tashlanadi.','Signal qabul qilinib bitlarga aylantirildi.'][idx]+'<br><span style="color:var(--muted)">Yuborishda shu qatlamda:</span> ':'')+t[0];
      w.querySelector('.m02e-hex').textContent=t[1];
      w.querySelector('.m02e-side').textContent=recv?'Qabul: dekapsulyatsiya':'Yuborish: inkapsulyatsiya';
      var over=14+4+20+20+5;
      w.querySelector('.m02e-st').textContent=(!recv&&step===6)?'Jami kadr: 420 bayt foydali ma’lumot + '+over+' bayt sarlavhalar (TLS+TCP+IP+Ethernet+FCS) + 24 bayt shifrlash qo‘shimchasi. Samaradorlik ≈ '+Math.round(420/(420+over+24)*100)+'%':'Qadam '+(step+1)+' / 7';
      if(recv&&step===6&&window.KG&&window.KG.setScore) window.KG.setScore('m02-enc',1,1,'Inkapsulyatsiya simulyatori');
    }
    w.querySelector('.m02e-next').addEventListener('click',function(){ if(step<6) step++; else if(!recv){ recv=true; step=0; } render(); });
    w.querySelector('.m02e-back').addEventListener('click',function(){ if(step>0) step--; else if(recv){ recv=false; step=6; } render(); });
    w.querySelector('.m02e-reset').addEventListener('click',function(){ step=0; recv=false; render(); });
    render();
  })();
  