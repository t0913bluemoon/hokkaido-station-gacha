// 駅データ: [駅名, 読み, 路線] / 末尾の 1 は2027年3月廃止予定（現在は行ける駅）
var RAW = [
["札幌", "さっぽろ", "函館本線"],["小樽", "おたる", "函館本線"],["手稲", "ていね", "函館本線"],
["江別", "えべつ", "函館本線"],["野幌", "のっぽろ", "函館本線"],["苗穂", "なえぼ", "函館本線"],
["桑園", "そうえん", "函館本線"],["琴似", "ことに", "函館本線"],["星置", "ほしおき", "函館本線"],
["銭函", "ぜにばこ", "函館本線"],["朝里", "あさり", "函館本線"],["南小樽", "みなみおたる", "函館本線"],
["余市", "よいち", "函館本線"],["仁木", "にき", "函館本線"],["倶知安", "くっちゃん", "函館本線"],
["比羅夫", "ひらふ", "函館本線", 1],["蘭越", "らんこし", "函館本線"],["熱郛", "ねっぷ", "函館本線"],
["黒松内", "くろまつない", "函館本線"],["国縫", "くんぬい", "函館本線"],["八雲", "やくも", "函館本線"],
["山崎", "やまざき", "函館本線", 1],["赤井川", "あかいがわ", "函館本線", 1],["鹿部", "しかべ", "函館本線"],
["渡島砂原", "おしまさわら", "函館本線"],["森", "もり", "函館本線"],["大沼公園", "おおぬまこうえん", "函館本線"],
["大沼", "おおぬま", "函館本線"],["七飯", "ななえ", "函館本線"],["五稜郭", "ごりょうかく", "函館本線"],
["函館", "はこだて", "函館本線"],["新函館北斗", "しんはこだてほくと", "函館本線"],["岩見沢", "いわみざわ", "函館本線"],
["美唄", "びばい", "函館本線"],["砂川", "すながわ", "函館本線"],["奈井江", "ないえ", "函館本線"],
["滝川", "たきかわ", "函館本線"],["深川", "ふかがわ", "函館本線"],["旭川", "あさひかわ", "函館本線"],
["恵庭", "えにわ", "千歳線"],["千歳", "ちとせ", "千歳線"],["新千歳空港", "しんちとせくうこう", "千歳線"],
["北広島", "きたひろしま", "千歳線"],["島松", "しままつ", "千歳線"],["長都", "おさつ", "千歳線"],
["南千歳", "みなみちとせ", "千歳線"],["植苗", "うえなえ", "千歳線"],["篠路", "しのろ", "札沼線"],
["拓北", "たくほく", "札沼線"],["太美", "ふとみ", "札沼線"],["当別", "とうべつ", "札沼線"],
["苫小牧", "とまこまい", "室蘭本線"],["伊達紋別", "だてもんべつ", "室蘭本線"],["東室蘭", "ひがしむろらん", "室蘭本線"],
["室蘭", "むろらん", "室蘭本線"],["登別", "のぼりべつ", "室蘭本線"],["洞爺", "とうや", "室蘭本線"],
["長万部", "おしゃまんべ", "室蘭本線"],["栗丘", "くりおか", "室蘭本線", 1],["栗山", "くりやま", "室蘭本線"],
["由仁", "ゆに", "室蘭本線"],["追分", "おいわけ", "室蘭本線"],["早来", "はやきた", "室蘭本線"],
["遠浅", "とあさ", "室蘭本線"],["沼ノ端", "ぬまのはた", "室蘭本線"],["白老", "しらおい", "室蘭本線"],
["社台", "しゃだい", "室蘭本線"],["虎杖浜", "こじょうはま", "室蘭本線"],["竹浦", "たけうら", "室蘭本線"],
["北舟岡", "きたふなおか", "室蘭本線"],["黄金", "こがね", "室蘭本線"],["崎守", "さきもり", "室蘭本線"],
["母恋", "ぼこい", "室蘭本線"],["勇払", "ゆうふつ", "日高本線"],["浜厚真", "はまあつま", "日高本線"],
["鵡川", "むかわ", "日高本線"],["川端", "かわばた", "石勝線"],["新夕張", "しんゆうばり", "石勝線"],
["占冠", "しむかっぷ", "石勝線"],["トマム", "とまむ", "石勝線"],["美瑛", "びえい", "富良野線"],
["富良野", "ふらの", "富良野線"],["上富良野", "かみふらの", "富良野線"],["中富良野", "なかふらの", "富良野線"],
["鹿討", "しかうち", "富良野線"],["上美瑛", "かみびえい", "富良野線"],["北美瑛", "きたびえい", "富良野線"],
["千代ヶ岡", "ちよがおか", "富良野線"],["西聖和", "にしせいわ", "富良野線"],["神楽岡", "かぐらおか", "富良野線"],
["赤平", "あかびら", "根室本線"],["芦別", "あしべつ", "根室本線"],["野花南", "のかなん", "根室本線"],
["新得", "しんとく", "根室本線"],["十勝清水", "とかちしみず", "根室本線"],["御影", "みかげ", "根室本線"],
["芽室", "めむろ", "根室本線"],["帯広", "おびひろ", "根室本線"],["札内", "さつない", "根室本線"],
["幕別", "まくべつ", "根室本線"],["池田", "いけだ", "根室本線"],["豊頃", "とよころ", "根室本線"],
["浦幌", "うらほろ", "根室本線"],["白糠", "しらぬか", "根室本線"],["音別", "おんべつ", "根室本線"],
["庶路", "しょろ", "根室本線"],["大楽毛", "おたのしけ", "根室本線"],["釧路", "くしろ", "根室本線"],
["東釧路", "ひがしくしろ", "根室本線"],["遠矢", "とおや", "根室本線"],["門静", "かどしず", "根室本線"],
["厚岸", "あっけし", "根室本線"],["茶内", "ちゃない", "根室本線"],["浜中", "はまなか", "根室本線"],
["姉別", "あねべつ", "根室本線"],["厚床", "あっとこ", "根室本線"],["別当賀", "べっとが", "根室本線"],
["落石", "おちいし", "根室本線"],["昆布盛", "こんぶもり", "根室本線"],["西和田", "にしわだ", "根室本線"],
["根室", "ねむろ", "根室本線"],["標茶", "しべちゃ", "釧網本線"],["摩周", "ましゅう", "釧網本線"],
["釧路湿原", "くしろしつげん", "釧網本線"],["細岡", "ほそおか", "釧網本線"],["塘路", "とうろ", "釧網本線"],
["茅沼", "かやぬま", "釧網本線"],["磯分内", "いそぶんない", "釧網本線"],["美留和", "びるわ", "釧網本線"],
["川湯温泉", "かわゆおんせん", "釧網本線"],["札弦", "さっつる", "釧網本線"],["清里町", "きよさとちょう", "釧網本線"],
["中斜里", "なかしゃり", "釧網本線"],["知床斜里", "しれとこしゃり", "釧網本線"],["止別", "やむべつ", "釧網本線"],
["浜小清水", "はまこしみず", "釧網本線"],["藻琴", "もこと", "釧網本線"],["鱒浦", "ますうら", "釧網本線"],
["網走", "あばしり", "釧網本線"],["上川", "かみかわ", "石北本線"],["北見", "きたみ", "石北本線"],
["新旭川", "しんあさひかわ", "石北本線"],["当麻", "とうま", "石北本線"],["伊香牛", "いかうし", "石北本線"],
["愛別", "あいべつ", "石北本線"],["安足間", "あんたろま", "石北本線"],["白滝", "しらたき", "石北本線"],
["丸瀬布", "まるせっぷ", "石北本線"],["瀬戸瀬", "せとせ", "石北本線"],["遠軽", "えんがる", "石北本線"],
["安国", "やすこく", "石北本線"],["生田原", "いくたはら", "石北本線"],["留辺蘂", "るべしべ", "石北本線"],
["相内", "あいのない", "石北本線"],["東相内", "ひがしあいのない", "石北本線"],["緋牛内", "ひうしない", "石北本線"],
["端野", "たんの", "石北本線"],["美幌", "びほろ", "石北本線"],["女満別", "めまんべつ", "石北本線"],
["呼人", "よびと", "石北本線"],["士別", "しべつ", "宗谷本線"],["名寄", "なよろ", "宗谷本線"],
["稚内", "わっかない", "宗谷本線"],["永山", "ながやま", "宗谷本線"],["比布", "ぴっぷ", "宗谷本線"],
["蘭留", "らんる", "宗谷本線"],["塩狩", "しおかり", "宗谷本線"],["和寒", "わっさむ", "宗谷本線"],
["剣淵", "けんぶち", "宗谷本線"],["瑞穂", "みずほ", "宗谷本線", 1],["多寄", "たよろ", "宗谷本線"],
["風連", "ふうれん", "宗谷本線"],["美深", "びふか", "宗谷本線"],["天塩川温泉", "てしおがわおんせん", "宗谷本線"],
["咲来", "さっくる", "宗谷本線"],["音威子府", "おといねっぷ", "宗谷本線"],["佐久", "さく", "宗谷本線"],
["天塩中川", "てしおなかがわ", "宗谷本線"],["問寒別", "といかんべつ", "宗谷本線"],["糠南", "ぬかなん", "宗谷本線"],
["幌延", "ほろのべ", "宗谷本線"],["豊富", "とよとみ", "宗谷本線"],["兜沼", "かぶとぬま", "宗谷本線"],
["勇知", "ゆうち", "宗谷本線"],["南稚内", "みなみわっかない", "宗谷本線"],["木古内", "きこない", "道南いさりび鉄道線"],
["七重浜", "ななえはま", "道南いさりび鉄道線"],["久根別", "くねべつ", "道南いさりび鉄道線"],["上磯", "かみいそ", "道南いさりび鉄道線"],
["茂辺地", "もへじ", "道南いさりび鉄道線"],["渡島当別", "おしまとうべつ", "道南いさりび鉄道線"],["釜谷", "かまや", "道南いさりび鉄道線"],
["泉沢", "いずみさわ", "道南いさりび鉄道線"],["札苅", "さつかり", "道南いさりび鉄道線"]
];
var STATIONS = RAW.map(function(r){
  return { n:r[0], r:r[1], l:r[2], soon:r[3]===1 };
});
var MISSIONS = [
  "駅に着いたら、まず駅名標の前で深呼吸をひとつ。",
  "駅前で地元のパンかお菓子を1つ買ってみる。",
  "駅の待合室に腰かけて、5分だけぼんやり列車を待つ気分を味わう。",
  "駅から一番近い郵便ポストを探して写真に残す。",
  "駅前通りの食堂で、いちばん地元っぽいメニューを頼む。",
  "次の列車が来るまで、ホームの端から端まで歩いてみる。",
  "駅近くのお店で、その土地の名前が入ったお土産を1つ見つける。",
  "駅名の由来をスマホで調べて、ひとつだけ覚えて帰る。",
  "駅のベンチに座って、行き交う人を3人観察してみる。",
  "駅から見える一番遠くの山や建物を探す。",
  "帰りの列車では、窓側に座って景色を最後まで眺める。",
  "駅スタンプや記念のものがないか、改札まわりをそっと探してみる。"
];
var lineSel = document.getElementById('lineSel');
var lineCounts = {}, lines = [];
STATIONS.forEach(function(s){
  if(!lineCounts[s.l]){ lineCounts[s.l]=0; lines.push(s.l); }
  lineCounts[s.l]++;
});
lines.forEach(function(l){
  var o=document.createElement('option');
  o.value=l; o.textContent=l+'（'+lineCounts[l]+'駅）';
  lineSel.appendChild(o);
});
document.getElementById('totalNote').textContent = STATIONS.length+'駅';
document.getElementById('footTotal').textContent = STATIONS.length+'駅';
var missionOn=false, drawing=false, current=null, seq=0;
var want=[], hist=[];
var poolNote=document.getElementById('poolNote');
function pool(){
  if(lineSel.value==='all') return STATIONS.slice();
  return STATIONS.filter(function(s){return s.l===lineSel.value;});
}
function updatePool(){
  var p=pool();
  poolNote.innerHTML = 'いまの条件では <b>'+p.length+'駅</b> が候補です（全'+STATIONS.length+'駅）';
}
lineSel.addEventListener('change',updatePool);
var ms=document.getElementById('missionSwitch');
ms.addEventListener('click',function(){
  missionOn=!missionOn; ms.classList.toggle('on',missionOn); ms.setAttribute('aria-pressed',missionOn?'true':'false');
});
function todayStr(){
  var d=new Date();
  function p(x){return (x<10?'0':'')+x;}
  return d.getFullYear()+'.'+p(d.getMonth()+1)+'.'+p(d.getDate());
}
function pick(a){ return a[Math.floor(Math.random()*a.length)]; }
function draw(){
  if(drawing) return;
  var p=pool(); if(!p.length) return;
  drawing=true;
  var btn=document.getElementById('drawBtn');
  btn.disabled=true; btn.textContent='… シャッフル中 …';
  var ticket=document.getElementById('ticket');
  ticket.classList.remove('hidden');
  document.getElementById('emptyNote').classList.add('hidden');
  ticket.classList.add('shuffling');
  document.getElementById('stamp').classList.remove('pop');
  var decide=document.getElementById('decideBtn');
  decide.classList.remove('added'); decide.textContent='✔ これに決めた！行きたいリストへ';
  var nameEl=document.getElementById('stName'), ticks=0;
  var iv=setInterval(function(){
    var s=pick(p); nameEl.textContent=s.n; ticks++;
    if(ticks>=11){
      clearInterval(iv);
      current=pick(p); seq++;
      render(current);
      ticket.classList.remove('shuffling');
      var st=document.getElementById('stamp');
      void st.offsetWidth; st.classList.add('pop');
      btn.disabled=false; btn.textContent='もう一回ガチャを引く';
      drawing=false;
    }
  },75);
}
function render(s){
  var nameEl=document.getElementById('stName');
  nameEl.textContent=s.n;
  nameEl.style.fontSize = s.n.length>=6 ? '34px' : (s.n.length===5 ? '38px' : '42px');
  document.getElementById('stReading').textContent='（'+s.r+'）';
  document.getElementById('stLine').textContent=s.l;
  document.getElementById('soonBadge').classList.toggle('show', !!s.soon);
  document.getElementById('ticketNo').textContent='No.'+('0000'+seq).slice(-4);
  document.getElementById('stMeta').textContent=todayStr()+' 発行 ・ 行き先きっぷ（片道・行き先おまかせ）';
  var sn=document.getElementById('stampName');
  sn.textContent=s.n;
  sn.style.fontSize = s.n.length>=6 ? '12.5px' : (s.n.length===5 ? '14px' : '16px');
  document.getElementById('stampDate').textContent=todayStr();
  var mb=document.getElementById('missionBox');
  if(missionOn){ document.getElementById('missionText').textContent=pick(MISSIONS); mb.classList.add('show'); }
  else mb.classList.remove('show');
  hist.unshift({n:s.n,r:s.r,l:s.l,no:seq});
  if(hist.length>8) hist.length=8;
  renderHist();
}
function renderHist(){
  var ul=document.getElementById('histList'); ul.innerHTML='';
  if(!hist.length){ ul.innerHTML='<li><span style="color:var(--muted);font-weight:400">まだ履歴はありません</span></li>'; return; }
  hist.forEach(function(h){
    var li=document.createElement('li');
    var b=document.createElement('b'); b.textContent=h.n;
    var sm=document.createElement('small'); sm.textContent='（'+h.r+'）'; b.appendChild(sm);
    var sp=document.createElement('span'); sp.textContent=h.l+' ・ No.'+('0000'+h.no).slice(-4);
    li.appendChild(b); li.appendChild(sp); ul.appendChild(li);
  });
}
document.getElementById('drawBtn').addEventListener('click',draw);
document.getElementById('againBtn').addEventListener('click',draw);
document.getElementById('decideBtn').addEventListener('click',function(){
  if(!current) return;
  var btn=this;
  if(want.indexOf(current.n)===-1){ want.push(current.n); renderWant(); }
  btn.classList.add('added'); btn.textContent='✓ 行きたいリストに追加しました';
});
function renderWant(){
  document.getElementById('wantCnt').textContent=want.length+'件';
  var box=document.getElementById('wantList'); box.innerHTML='';
  if(!want.length){ box.innerHTML='<span class="none-note">「これに決めた！」を押した駅がここにたまります。</span>'; return; }
  want.forEach(function(name){
    var s=STATIONS.filter(function(x){return x.n===name;})[0];
    var chip=document.createElement('span'); chip.className='chip';
    var label=document.createElement('span'); label.textContent=name+' ';
    var sm=document.createElement('small'); sm.textContent=s?s.l:''; label.appendChild(sm);
    var rm=document.createElement('button'); rm.type='button'; rm.textContent='×'; rm.setAttribute('aria-label',name+'をリストから外す');
    rm.addEventListener('click',function(){ want=want.filter(function(w){return w!==name;}); renderWant(); });
    chip.appendChild(label); chip.appendChild(rm); box.appendChild(chip);
  });
}
updatePool();
