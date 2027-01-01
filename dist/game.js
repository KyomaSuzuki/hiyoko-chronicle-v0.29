'use strict';
const A={
 fire:{n:'火',i:'🔥',c:'#ed7c43',mid:'フレアバード',fin:'炎翼のフェニックス',skill:'フレアバースト',desc:'炎の魔法で相手全体を攻める',care:'キャラメル修行',mat:'炎の結晶',cell:1,atk:5,def:0,hp:0},
 thunder:{n:'雷',i:'⚡',c:'#f7d46b',mid:'サンダーバード',fin:'雷帝のゴールデンバード',skill:'サンダーストライク',desc:'選んだ相手へ高速2連撃',care:'レモン飴作り',mat:'雷の結晶',cell:3,atk:3,def:0,hp:0},
 water:{n:'水',i:'💧',c:'#64c7ee',mid:'アクアバード',fin:'蒼海のセイレーン',skill:'アクアウェーブ',desc:'仲間全員の元気を大回復',care:'ソーダ作り',mat:'水の結晶',cell:5,atk:0,def:2,hp:15},
 ice:{n:'氷',i:'❄️',c:'#bceafa',mid:'クリスタルバード',fin:'氷晶の守護鳥',skill:'ブリザード',desc:'相手全体を冷やし、次の行動を止める',care:'氷菓作り',mat:'氷の結晶',cell:7,atk:0,def:5,hp:10},
 wind:{n:'風',i:'🍃',c:'#8cdea7',mid:'ウィンドバード',fin:'天空のテンペストバード',skill:'テンペスト',desc:'2連撃と次の魔法を回避',care:'わたあめ作り',mat:'風の結晶',cell:9,atk:2,def:1,hp:0},
 light:{n:'光',i:'✨',c:'#ffed9b',mid:'聖光のルミナスバード',fin:'天空神鳥ルミナスフェニックス',skill:'セイクリッドレイ',desc:'仲間全員を回復し、魔力を高める',care:'光の祝福',mat:'光の結晶',cell:11,atk:2,def:3,hp:20},
 dark:{n:'闇',i:'🌑',c:'#bb8aec',mid:'漆黒のシャドウバード',fin:'深淵魔鳥アビスフェニックス',skill:'カオスディザスター',desc:'強力な魔法と相手の魔力を弱める',care:'闇の祝福',mat:'闇の結晶',cell:13,atk:7,def:0,hp:0}
};
const normal=['fire','thunder','water','ice','wind'],keys=Object.keys(A),beats={fire:'ice',water:'fire',thunder:'water',ice:'wind',wind:'thunder',light:'dark',dark:'light'};
const areas=[
 {n:'ストロベリー広場',i:'🍓',c:'#e98da8',el:null,mat:'wind',rec:1,lore:'苺の香りに包まれた王国の入り口。'},
 {n:'キャラメル火山',i:'🍮',c:'#d89057',el:'fire',mat:'fire',rec:2,lore:'とろけるキャラメルを操る炎の守り手。'},
 {n:'レモン雷雲宮',i:'🍋',c:'#e0bd55',el:'thunder',mat:'thunder',rec:3,lore:'レモン色の稲妻がきらめく宮殿。'},
 {n:'ブルーベリーソーダ海',i:'🫐',c:'#81addf',el:'water',mat:'water',rec:4,lore:'弾けるソーダの泡が舞う海。'},
 {n:'シュガークリスタル山',i:'🍧',c:'#a5cce8',el:'ice',mat:'ice',rec:5,lore:'飴細工の結晶が輝く氷のお城。'},
 {n:'わたあめ雲の庭',i:'☁️',c:'#94cdb2',el:'wind',mat:'wind',rec:6,lore:'ふわふわの雲に浮かぶ風の庭。'},
 {n:'光のシュガーパレス',i:'✨',c:'#efd17a',el:'light',mat:'light',rec:6,lore:'黄金の砂糖細工が光の祝福を授ける。'},
 {n:'月影ショコラ宮',i:'🍫',c:'#a78cbf',el:'dark',mat:'dark',rec:7,lore:'深いカカオの香りと月の魔法。'},
 {n:'七彩キャンディ城',i:'🏰',c:'#d86fa9',el:'light',mat:'dark',rec:10,lore:'王国のチャンピオンと七彩の祝祭を。'}
];
const rivals=[
 {n:'ベリーマカロン',icon:'🐰',title:'苺の翼うさぎ',move:'ベリー・スパーク',hp:115,power:13,el:null},
 {n:'キャラメルフォックス',icon:'🦊',title:'琥珀のプリン狐',move:'キャラメル・フレア',hp:165,power:18,el:'fire'},
 {n:'レモンボルト',icon:'🦊',title:'稲妻のレモンフェネック',move:'シトラス・ボルト',hp:195,power:22,el:'thunder'},
 {n:'ソーダペンギン',icon:'🐧',title:'蒼泡のペンギン',move:'ソーダ・バブル',hp:220,power:24,el:'water'},
 {n:'シュガーオウル',icon:'🦉',title:'氷晶の白ふくろう',move:'クリスタル・フロスト',hp:250,power:27,el:'ice'},
 {n:'コットンシープ',icon:'🐑',title:'天空のわたあめ羊',move:'コットン・ブリーズ',hp:285,power:29,el:'wind'},
 {n:'ハニーグリフォン',icon:'✨',title:'黄金の蜂蜜グリフォン',move:'ハニー・オーラ',hp:310,power:29,el:'light'},
 {n:'ショコラルナ',icon:'🐈',title:'月影のショコラ猫',move:'ムーン・トリュフ',hp:355,power:32,el:'dark'},
 {n:'シュガークラウン',icon:'🦢',title:'七彩の王冠白鳥',move:'ロイヤル・レインボー',hp:510,power:40,el:'light'}
];
let rivalAtlas=false;
function rivalArt(i,locked=false){const r=rivals[i];return '<div class="rival-art '+(rivalAtlas?'has-rival ':'')+(locked?'rival-locked':'')+'" role="img" aria-label="'+(locked?'未発見':r.n)+'"><div class="rival-sprite" style="background-position:'+((i%3)*50)+'% '+(Math.floor(i/3)*50)+'%"></div><div class="rival-fallback">'+(locked?'？':r.icon)+'</div></div>'}

const gear={weapon:[['木の泡立て器',10,5,0,0],['キャラメルスプーン',35,12,0,0],['星の魔法パレット',65,20,0,0]],armor:[['旅人のエプロン',10,0,5,0],['シュガーエプロン',35,0,12,0],['王宮パティシエ服',65,0,20,0]],accessory:[['小さな羽飾り',10,2,2,2],['精霊の指輪',35,5,4,5],['伝説の宝石',65,10,8,10]]};
const blankBird=(id)=>({id,a:null,stage:0,pts:Object.fromEntries(keys.map(k=>[k,0])),growth:0,lv:1,xp:0,skill:1,atkBonus:0,hpBonus:0,equip:{weapon:-1,armor:-1,accessory:-1}});
function fresh(){return {version:20,birds:[blankBird(1)],nextId:2,leader:1,team:[1],coins:100,food:10,potions:3,mat:Object.fromEntries(keys.map(k=>[k,0])),book:{baby:true},unlocked:{light:false,dark:false},found:{light:false,dark:false},clears:[],visits:[],wins:0,bossWins:0,chests:[],items:[],missions:[],deckStyle:'balanced',reward:false,tab:'home',shopTab:'weapon',battle:null,log:'キャンディ王国で甘い冒険が始まる！',sound:true};}
const SAVE='hiyoko-chronicle-v20';let s=fresh(),saveOk=true,atlas=false,toastTimer;
try{const saved=JSON.parse(localStorage.getItem(SAVE));if(saved?.version===20&&saved.birds?.length){s=saved;s.missions=Array.isArray(s.missions)?s.missions:[];if(!['balanced','rush','care'].includes(s.deckStyle))s.deckStyle='balanced';if(s.battle?.mode!=='cards'){s.battle=null;if(s.tab==='battle')s.tab='home'}}}catch(e){saveOk=false}
const $=id=>document.getElementById(id), getBird=id=>s.birds.find(b=>b.id===id), leader=()=>getBird(s.leader)||s.birds[0];
const birdName=b=>b.stage===0?'ふつうのひよこ':b.stage===1?A[b.a].mid:A[b.a].fin;
const bookCount=()=>Object.keys(s.book).length, countStage=(stage)=>normal.filter(k=>s.book[k+'-'+stage]).length;
const allowArea=i=>i===6?countStage(1)===5:i===7?countStage(2)===5:i===8?keys.every(k=>s.book[k+'-2'])&&[0,1,2,3,4,5].every(j=>s.clears.includes(j)):true;
const clip=(n,min,max)=>Math.max(min,Math.min(max,n)), esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const bonus=b=>Object.entries(b.equip).reduce((out,[key,i])=>{if(i>=0&&gear[key]?.[i]){let g=gear[key][i];out.atk+=g[2];out.def+=g[3];out.hp+=g[4]}return out},{atk:0,def:0,hp:0});
function stats(b){let a=A[b.a]||{atk:0,def:0,hp:0},g=bonus(b);return {hp:110+(b.lv-1)*9+b.stage*30+a.hp+b.hpBonus+g.hp,atk:23+b.lv*3+b.stage*12+a.atk+b.atkBonus+g.atk,def:7+b.lv*2+b.stage*3+a.def+g.def}}
function addXP(b,n){b.xp+=n;let levels=0;while(b.xp>=b.lv*25){b.xp-=b.lv*25;b.lv++;levels++}return levels}
const inBattle=()=>s.battle?.status==='active';
function save(){try{localStorage.setItem(SAVE,JSON.stringify(s));saveOk=true}catch(e){saveOk=false}}

/* Portable save file: only known game fields are restored, never arbitrary HTML. */
function portableSave(src){
 const bad=()=>{throw new Error('このゲームの有効なセーブデータではありません。')};
 const int=(v,min=0,max=100000000)=>{if(!Number.isSafeInteger(v)||v<min||v>max)bad();return v};
 const bool=v=>{if(typeof v!=='boolean')bad();return v};
 const uniq=(arr,fn,max=10000)=>{if(!Array.isArray(arr)||arr.length>max)bad();const result=arr.map(fn);if(new Set(result).size!==result.length)bad();return result};
 if(!src||src.version!==20||!Array.isArray(src.birds)||!src.birds.length||src.birds.length>10000)bad();
 const out=fresh();
 out.birds=src.birds.map(b=>{
  if(!b||typeof b!=='object')bad();const p=blankBird(int(b.id,1));p.stage=int(b.stage,0,2);
  if(p.stage===0?b.a!==null:!keys.includes(b.a))bad();p.a=b.a;
  p.growth=int(b.growth,0,12);p.lv=int(b.lv,1,1000000);p.xp=int(b.xp);p.skill=int(b.skill,1,10);
  p.atkBonus=int(b.atkBonus);p.hpBonus=int(b.hpBonus);
  for(const k of keys)p.pts[k]=int(b.pts?.[k],0,12);
  for(const k of Object.keys(gear))p.equip[k]=int(b.equip?.[k],-1,gear[k].length-1);
  return p;
 });
 const ids=out.birds.map(b=>b.id);if(new Set(ids).size!==ids.length)bad();
 out.nextId=int(src.nextId,1);if(out.nextId<=Math.max(...ids))bad();
 const id=v=>{if(!ids.includes(v))bad();return v};out.leader=id(src.leader);out.team=uniq(src.team,id,3);if(!out.team.length)bad();
 for(const k of ['coins','food','potions','wins','bossWins'])out[k]=int(src[k]);
 for(const k of keys)out.mat[k]=int(src.mat?.[k]);
 for(const k of ['light','dark']){out.unlocked[k]=bool(src.unlocked?.[k]);out.found[k]=bool(src.found?.[k]);}
 for(const k of keys)for(const stage of [1,2])if(src.book?.[k+'-'+stage]===true)out.book[k+'-'+stage]=true;
 for(const b of out.birds)if(b.stage){if(!out.book[b.a+'-1']||b.stage===2&&!out.book[b.a+'-2'])bad();}
 for(const k of ['clears','visits','chests'])out[k]=uniq(src[k],v=>int(v,0,areas.length-1),areas.length);
 const validItems=Object.entries(gear).flatMap(([k,g])=>g.map((_,i)=>k+':'+i));
 out.items=uniq(src.items,v=>{if(!validItems.includes(v))bad();return v},validItems.length);
 for(const b of out.birds)for(const k of Object.keys(gear))if(b.equip[k]>=0&&!out.items.includes(k+':'+b.equip[k]))bad();
 out.missions=src.missions===undefined?[]:uniq(src.missions,v=>{if(!['first','mid','three','five','seven','festival'].includes(v))bad();return v},6);if(src.deckStyle!==undefined&&!['balanced','rush','care'].includes(src.deckStyle))bad();out.deckStyle=src.deckStyle||'balanced';out.reward=bool(src.reward);out.sound=bool(src.sound);return out;
}
function exportSave(){
 try{const data=portableSave(s),blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download='hiyoko-chronicle-save.json';document.body.appendChild(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);toast('セーブデータを書き出しました。')}catch(e){toast('書き出せませんでした。')}
}
async function importSave(file){
 try{if(!file||file.size>5000000)throw new Error('ファイルサイズが大きすぎます。');const data=portableSave(JSON.parse(await file.text()));if(!confirm('現在のセーブを上書きします。読み込みますか？'))return;s=data;render();toast(saveOk?'セーブデータを読み込みました。':'読み込みましたが、この端末には保存できません。')}catch(e){toast('読み込み失敗：有効なひよこクロニクルのJSONを選んでください。')}
}

function toast(t){$('toast').textContent=t;$('toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('show'),2400)}
let ctx;function sfx(kind){if(!s.sound)return;try{ctx??=new (window.AudioContext||window.webkitAudioContext)();ctx.resume();let o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime;o.type=kind==='hit'?'triangle':'sine';o.frequency.setValueAtTime(kind==='hit'?230:620,t);o.frequency.exponentialRampToValueAtTime(kind==='hit'?100:950,t+.09);g.gain.setValueAtTime(.045,t);g.gain.exponentialRampToValueAtTime(.001,t+.13);o.connect(g);g.connect(ctx.destination);o.start(t);o.stop(t+.14)}catch(e){}}
function art(b,locked=false){let c=b.stage&&A[b.a]?A[b.a].cell+b.stage-1:0;let fb=b.stage===0?'🐥':(A[b.a]?.i||'')+(b.stage===1?'🐤':'🦅');return '<div class="art '+(atlas?'has-art ':'')+(locked?'locked':'')+'" role="img" aria-label="'+esc(locked?'未発見':birdName(b))+'"><div class="sprite" style="background-position:'+((c%5)*25)+'% '+(Math.floor(c/5)*50)+'%"></div><div class="fallback">'+fb+'</div></div>'}
function meter(label,value,max,color='#79c997'){return '<div class="meter"><div class="row"><span>'+label+'</span><b>'+Math.round(value)+' / '+max+'</b></div><div class="bar" style="--bar:'+color+'"><i style="width:'+clip(value/max*100,0,100)+'%"></i></div></div>'}
function btn(text,action,opts={}){return '<button '+(opts.current?'aria-current="page" ':'')+(opts.pressed!==undefined?'aria-pressed="'+opts.pressed+'" ':'')+'data-act="'+action+'" '+(opts.disabled?'disabled ':'')+'class="'+(opts.cls||'')+'">'+text+'</button>'}
function panel(title,html,sub=''){return '<section class="panel"><div class="sectionhead"><h2>'+title+'</h2>'+sub+'</div>'+html+'</section>'}
function quest(){let first=normal.find(k=>!s.book[k+'-1']);if(first)return ['属性の目覚め','5属性の中間進化 '+countStage(1)+'/5。'+A[first].n+'の特訓をしよう。'];if(!s.unlocked.light)return ['光のシュガーパレスへ','王宮の光のライバルに勝利しよう。'];let fin=normal.find(k=>!s.book[k+'-2']);if(fin)return ['伝説の翼','5属性の最終進化 '+countStage(2)+'/5。'+A[fin].n+'のひよこを育てよう。'];if(!s.unlocked.dark)return ['月影ショコラ宮へ','月影のライバルに勝利しよう。'];if(bookCount()<15)return ['七つの属性','光・闇のひよこも育てて図鑑を完成させよう。'];if(!s.clears.includes(8))return ['七彩キャンディ城','6つの通常エリアを制覇し、王国の祝祭へ。'];return ['キャンディ・チャンピオン','七彩の祝祭を制覇！ 好きなライバルと再戦しよう。']}
const missions=[
 ['first','はじめての勝利',()=>s.wins,1,20],
 ['mid','進化のはじまり',()=>countStage(1),1,25],
 ['three','王国のチャレンジャー',()=>s.clears.length,3,50],
 ['five','五つの属性',()=>countStage(2),5,70],
 ['seven','七彩図鑑',()=>bookCount(),15,100],
 ['festival','王国の祝祭',()=>s.clears.includes(8)?1:0,1,150]
];
function missionPanel(){return panel('王国ミッション',missions.map(([id,n,get,need,coins])=>{let count=Math.min(need,get()),done=s.missions.includes(id);return '<div class="mission-row"><div><b>'+n+'</b>'+meter('進捗',count,need,'#de679d')+'</div>'+btn(done?'受取済':count>=need?'受け取る':'🪙 '+coins,'mission:'+id,{cls:count>=need&&!done?'primary small':'small',disabled:done||count<need})+'</div>'}).join(''))}

let bookFilter='all';
function goalAction(p){
 if(inBattle())return ['対戦に戻る','tab:battle'];
 const mid=normal.find(k=>!s.book[k+'-1']);
 if(mid)return p.stage===0?['特訓を選ぶ','jump:training']:['新しい仲間を育てる','tab:team'];
 if(!s.unlocked.light)return ['光のシュガーパレスへ','tab:world'];
 const fin=normal.find(k=>!s.book[k+'-2']);
 if(fin)return p.stage===1&&p.a===fin?['最終進化を目指す','jump:training']:['仲間を選ぶ','tab:team'];
 if(!s.unlocked.dark)return ['月影ショコラ宮へ','tab:world'];
 if(bookCount()<15)return ['仲間を育てる','tab:team'];
 return ['王国マップ','tab:world'];
}
function evolutionGuide(p){
 if(p.stage===2)return '<div class="evo-guide complete"><span>✦</span><div><b>最終進化達成</b><small>冒険・装備・スキル強化でさらに成長</small></div></div>';
 const remaining=(p.stage===0?6:12)-p.growth;
 const candidates=(p.stage===1?[p.a]:normal.concat(keys.slice(5).filter(k=>s.unlocked[k]))).slice().sort((a,b)=>p.pts[b]-p.pts[a]);
 const best=candidates[0],pred=p.stage===1?A[best].fin:A[best].mid;
 return '<div class="evo-guide"><span>'+A[best].i+'</span><div><b>次の進化まであと '+Math.ceil(remaining/2)+' 回</b><small>'+(p.growth===0?'特訓を選ぶと進化先が決まります':('現在の進化候補：'+pred))+'</small></div></div>';
}
function goalCard(p){let q=quest(),a=goalAction(p);return '<section class="goal-banner"><div><small>次の目標</small><h2>'+q[0]+'</h2><p>'+q[1]+'</p></div>'+btn(a[0],a[1],{cls:'primary'})+'</section>'}
function fitBattleTarget(b){if(!b||b.mode!=='cards')return;const i=b.target||0;if(b.enemies[i]?.hp>0)return;const next=b.enemies.findIndex(e=>e.hp>0);if(next>=0)b.target=next}
const tabs=[['home','🏡','育成'],['world','🏰','王国'],['battle','🃏','対戦'],['team','🐣','仲間'],['book','📖','図鑑'],['shop','🍭','工房']];
function render(){let p=leader(),st=stats(p);fitBattleTarget(s.battle);$('resources').innerHTML='<span>🪙 '+s.coins+'</span><span>🌾 '+s.food+'</span><span>💚 '+s.potions+'</span>'; $('nav').innerHTML=tabs.map(([k,i,n])=>btn('<span class="ni">'+i+'</span><span>'+n+'</span>','tab:'+k,{cls:s.tab===k?'active':'',current:s.tab===k})).join('');
const pages={home:home,world:world,battle:battle,team:team,book:book,shop:shop};$('app').innerHTML=(pages[s.tab]||home)(p,st);save()}
function home(p,st){let a=A[p.a],q=quest(),allKeys=normal.concat(keys.slice(5).filter(k=>s.unlocked[k]));
return '<section class="kingdom-banner"><div><h2>キャンディ・キングダム</h2><p>七つの力で、甘い魔法を。</p></div><span class="pill">'+s.clears.length+' / 9 エリア制覇</span></section>'+goalCard(p)+'<div class="layout home-layout"><div class="stack"><section class="hero" style="--element:'+(a?a.c:'#f7cb66')+'"><div class="row"><span class="pill">相棒 #'+p.id+'</span><span class="pill">Lv. '+p.lv+'</span></div>'+art(p)+'<h2>'+birdName(p)+'</h2><p class="sub">'+['幼体・属性覚醒前','中間進化','最終進化'][p.stage]+(a?'　'+a.i+' '+a.n+'属性':'')+'</p>'+evolutionGuide(p)+'</section>'+panel('相棒のステータス',meter('成長ポイント',p.growth,12,'#e6bc68')+meter('経験値',p.xp,p.lv*25,'#9dc8d7')+'<div class="stats">'+[['元気',st.hp],['魔力',st.atk],['守り',st.def],['技Lv.',p.skill]].map(([n,v])=>'<div class="stat"><b>'+v+'</b><small>'+n+'</small></div>').join('')+'</div>')+'</div><div class="stack">'+panel('ひよこのお世話','<div class="grid g2">'+btn('🌾 ごはん（1個）','feed',{disabled:!s.food||inBattle()})+btn('🥚 新しいひよこ','new',{disabled:inBattle()})+'</div><p class="mutedtext" style="margin-top:10px">ごはんで経験値＋5。新しいひよこは仲間に追加されます。</p>')+panel('属性の特訓','<div id="training" class="grid g2">'+allKeys.map(k=>btn('<span class="ico">'+A[k].i+'</span><span><b>'+A[k].care+'</b><small>'+A[k].n+'の力　'+p.pts[k]+'</small></span><span class="training-plus">＋2</span>','train:'+k,{cls:'care',disabled:p.stage===2||inBattle()||(p.stage===1&&p.a!==k)})).join('')+'</div><p class="mutedtext" style="margin-top:10px">6ポイントで最も高い属性に進化し、12ポイントで最終進化。同点は表示順。</p>')+missionPanel()+panel('設定','<div class="row"><small>'+ (saveOk?'💾 自動保存（この端末）':'保存領域を利用できません')+'</small>'+btn(s.sound?'🔊 効果音 ON':'🔇 効果音 OFF','sound',{cls:'small'})+'</div><details><summary>セーブデータ</summary><p class="mutedtext">端末の変更・公開先の変更・ブラウザデータ消去に備え、JSONファイルでバックアップできます。対戦中の状態は保存されないため、対戦終了後に行ってください。</p><div class="grid g2">'+btn('📤 書き出す','export',{disabled:inBattle()})+btn('📥 読み込む','import',{disabled:inBattle()})+'</div><p class="mutedtext">読み込みは現在の進行を上書きします。</p>'+btn('最初からやり直す','reset',{cls:'small ghost'})+'</details><details><summary>ホーム画面に追加</summary><p class="mutedtext">スマホのブラウザメニューからホーム画面に追加できます。対応ブラウザではインストール後、オフラインでも遊べます。</p></details>')+'</div></div>'}
function world(){let recommended=areas.findIndex((a,i)=>allowArea(i)&&!s.clears.includes(i)&&a.rec<=leader().lv);return '<div class="stack"><section class="kingdom-banner"><div><h2>キャンディ・キングダム</h2><p>九つの地域のライバルと、魔法カード対決。</p></div><span class="pill">'+s.clears.length+' / 9</span></section>'+ (inBattle()?'<div class="note resume-banner">対戦中の試合があります。 '+btn('対戦に戻る','tab:battle',{cls:'primary'})+'</div>':'')+panel('王国マップ','<div class="row" style="margin-bottom:12px"><span class="pill">デッキ：'+PRESETS[s.deckStyle].name+'</span>'+btn('デッキ編成','tab:team',{cls:'small'})+'</div><div class="grid g3">'+areas.map((a,i)=>{let ok=allowArea(i),cleared=s.clears.includes(i);return '<div class="area rival-area '+(!ok?'lock':'')+'" style="--area:'+a.c+'"><div class="row"><span class="em">'+(ok?a.i:'🔒')+'</span><span class="pill">'+(cleared?'✓ 制覇':i===recommended?'おすすめ · Lv.'+a.rec:'推奨 Lv.'+a.rec)+'</span></div><h3>'+a.n+'</h3><div class="rival-map-art">'+rivalArt(i,!ok)+'</div><div><b>'+ (ok?rivals[i].n:'？？？')+'</b><small style="display:block">'+(ok?rivals[i].title:'未解放のライバル')+'</small></div><small>'+(!ok?(i===6?'5属性の中間進化が必要':i===7?'5属性の最終進化が必要':'七属性最終進化と通常6エリア制覇が必要'):a.lore)+'</small><div class="actions">'+btn('練習戦','start:'+i+':0',{disabled:!ok||inBattle()})+btn('王国戦','start:'+i+':1',{cls:'primary',disabled:!ok||inBattle()})+'</div>'+((s.visits.includes(i)&&!s.chests.includes(i))?btn('🎁 お土産を受け取る','chest:'+i,{disabled:inBattle()}):'')+'</div>'}).join('')+'</div>')+panel('隠された属性','<div class="grid g2"><div class="quest"><h3>✨ 光のシュガーパレス</h3><p>中間進化 '+countStage(1)+'/5<br>王国戦 '+(s.unlocked.light?'勝利':'未クリア')+'</p></div><div class="quest"><h3>🌑 月影ショコラ宮</h3><p>最終進化 '+countStage(2)+'/5<br>王国戦 '+(s.unlocked.dark?'勝利':'未クリア')+'</p></div></div>')+'</div>'}
const CARDS={
 shot:{title:'シュガーショット',cost:1,kind:'strike',icon:'✦',desc:'魔力×1の魔法'},
 twin:{title:'ツインキャンディ',cost:2,kind:'strike',icon:'✧',desc:'魔力×1.6。2連撃'},
 skill:{title:'属性魔法',cost:3,kind:'strike',icon:'✦',desc:'ひよこの属性の魔法'},
 guard:{title:'キャンディシールド',cost:1,kind:'support',icon:'🛡️',desc:'次の相手の魔法を65%軽減'},
 heal:{title:'ベリーソーダ',cost:2,kind:'support',icon:'🍹',desc:'前列の元気を45回復'},
 draw:{title:'マジカルティー',cost:1,kind:'support',icon:'🫖',desc:'山札から2枚引く'},
 charge:{title:'シュガークリスタル',cost:0,kind:'support',icon:'💎',desc:'マナを1回復'},
 swap:{title:'羽根のリボン',cost:0,kind:'support',icon:'🎀',desc:'このターンの交代が無料'},
 combo:{title:'七彩の共鳴',cost:3,kind:'strike',icon:'🌈',desc:'連携2以上で仲間と大魔法'}
};
const PRESETS={
 balanced:{name:'バランス',desc:'攻め・回復・連携をバランスよく',list:{shot:5,twin:3,skill:4,guard:2,heal:2,draw:2,charge:1,swap:1,combo:1}},
 rush:{name:'速攻',desc:'連撃や属性魔法を多めに',list:{shot:5,twin:4,skill:5,guard:1,heal:1,draw:1,charge:2,swap:1,combo:1}},
 care:{name:'サポート',desc:'回復・守り・手札補充を多めに',list:{shot:4,twin:2,skill:3,guard:3,heal:3,draw:2,charge:2,swap:1,combo:1}}
};
const deckList=style=>Object.entries(PRESETS[style||'balanced'].list).flatMap(([id,n])=>Array(n).fill(id));
function shuffle(a){for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function makeDeck(style){let deck=deckList(style),hand=['shot','twin','skill','guard','heal'];hand.forEach(id=>deck.splice(deck.indexOf(id),1));shuffle(deck);return {deck,hand,discard:[]}}
function drawCards(p,n=1){for(let i=0;i<n&&p.hand.length<7;i++){if(!p.deck.length&&p.discard.length){p.deck=shuffle(p.discard.splice(0));}if(p.deck.length)p.hand.push(p.deck.pop())}}
function deckPanel(){let current=PRESETS[s.deckStyle]||PRESETS.balanced;return panel('魔法デッキ', '<div class="deck-presets">'+Object.entries(PRESETS).map(([id,v])=>btn('<b>'+v.name+'</b><small>'+v.desc+'</small>','deck:'+id,{cls:s.deckStyle===id?'selected':'',pressed:s.deckStyle===id,disabled:inBattle()})).join('')+'</div><div class="deck-list">'+Object.entries(current.list).map(([id,n])=>'<span>'+CARDS[id].icon+' '+CARDS[id].title+' <b>×'+n+'</b></span>').join('')+'</div><p class="mutedtext" style="margin-top:10px">全21枚。最初の手札5枚。攻撃カードでターンが終了、サポートカードはマナがあれば続けて使用できます。</p>')}
function createBattle(i,boss){if(!areas[i]||!allowArea(i)||inBattle())return;let a=areas[i];if(!s.visits.includes(i))s.visits.push(i);if(i===6)s.found.light=true;if(i===7)s.found.dark=true;
 const ids=boss?[i]:[i,i===0?0:i-1];const enemies=ids.map((id,j)=>{let r=rivals[id],max=boss?r.hp:Math.round(rivals[i].hp*(j===0?.44:.38));return {n:r.n+(!boss&&i===0?(j===0?' A':' B'):''),art:id,max,hp:max,atk:boss?r.power:Math.round(rivals[i].power*.88),el:r.el,freeze:0,weak:0,move:r.move,guard:false}});
 s.battle={mode:'cards',area:i,boss,status:'active',round:1,selected:0,target:0,combo:0,mana:3,maxMana:3,swapped:false,freeSwap:false,itemUsed:false,player:makeDeck(s.deckStyle),cpu:makeDeck('balanced'),cpuMana:3,cpuLast:'準備完了',units:s.team.map(id=>({id,hp:stats(getBird(id)).hp,guard:false,evade:false,buff:0})),enemies,log:[rivals[i].n+'との魔法カード対決！']};s.tab='battle';render()}
const unitLive=u=>u.hp>0,enemyLive=e=>e.hp>0;
function manaPips(v,max){return '<div class="mana-pips" aria-label="マナ '+v+' / '+max+'">'+Array.from({length:max},(_,j)=>'<span class="'+(j<v?'filled':'')+'">✦</span>').join('')+'</div>'}
function cardInfo(id,bird,b){let c=CARDS[id],sk=A[bird.a],title=c.title,desc=c.desc,icon=c.icon;if(id==='skill'){title=sk?.skill||'ひよこの魔法';desc=sk?.desc||'魔力×1.35の魔法';icon=sk?.i||'🌟'}if(id==='combo')desc='連携 '+b.combo+'/2 · 仲間2羽以上で共鳴';return {...c,title,desc,icon}}
function cardAllowed(id,b){if(!b||!inBattle()||!CARDS[id]||b.mana<CARDS[id].cost)return false;const u=b.units[b.selected];if(!u||!unitLive(u))return false;if(id==='combo')return b.combo>=2&&b.units.filter(unitLive).length>=2;if(id==='swap')return !b.swapped&&!b.freeSwap&&b.units.filter(unitLive).length>1;if(id==='charge')return b.mana<b.maxMana;if(id==='heal')return u.hp<stats(getBird(u.id)).hp;return true}
function cardFace(id,i,b,bird){const c=cardInfo(id,bird,b);const image=c.kind==='strike'&&id!=='combo'?'<div class="card-illustration">'+art(bird)+'</div>':'<div class="card-illustration card-symbol">'+c.icon+'</div>';return '<button class="magic-card '+c.kind+' card-'+id+'" style="--card-color:'+(c.kind==='strike'?(A[bird.a]?.c||'#e5ac51'):'#d989bd')+'" data-act="card:'+i+'" '+(!cardAllowed(id,b)?'disabled':'')+' aria-label="'+esc(c.title+'、マナ'+c.cost+'、'+c.desc)+'"><div class="card-cap"><span>'+ (c.kind==='strike'?'魔法':'サポート') +'</span><span class="card-cost">'+c.cost+'</span></div>'+image+'<b>'+c.title+'</b><small>'+c.desc+'</small><div class="card-foot">'+(c.kind==='strike'?'使用後ターン終了':'行動を続ける')+'</div></button>'}
function battle(){let b=s.battle;if(!b)return '<div class="stack">'+panel('魔法カード対戦','<div class="empty">デッキを選んで、王国マップで対戦相手を探しましょう。</div>'+btn('王国マップ','tab:world',{cls:'primary wide'}))+deckPanel()+'</div>';
let a=areas[b.area],u=b.units[b.selected],bird=getBird(u.id),active=b.status==='active',target=b.enemies[b.target||0],mult=affinity(bird.a,target?.el),match=mult===1.5?'有利 ×1.5':mult===.75?'不利 ×0.75':'等倍 ×1.0';
let us=b.units.map((v,i)=>{let p=getBird(v.id),st=stats(p),front=i===b.selected;return '<button class="combat creature-card '+(front?'active':'reserve')+'" aria-pressed="'+front+'" data-act="select:'+i+'" '+(!active||!unitLive(v)||(!front&&(b.swapped||(!b.freeSwap&&b.mana<1)))?'disabled':'')+'><span class="creature-rank">'+(front?'前列':'控え')+' · '+(p.a?A[p.a].i+A[p.a].n:'無')+'</span>'+art(p)+'<h3>'+birdName(p)+'</h3>'+meter('元気',v.hp,st.hp,'#59bd99')+'<small>'+(v.hp===0?'お休み':front?(v.guard?'ガード中':'行動中'):(b.freeSwap?'無料交代':'交代 マナ1'))+'</small></button>'}).join('');
let es=b.enemies.map((e,i)=>'<div class="combat creature-card rival-combat '+((b.target||0)===i?'active':'reserve')+' '+(!enemyLive(e)?'out':'')+'"><span class="creature-rank">'+((b.target||0)===i?'前列':'控え')+' · '+(e.el?A[e.el].i+A[e.el].n:'無')+'</span>'+rivalArt(e.art)+'<h3>'+e.n+'</h3>'+meter('元気',e.hp,e.max,'#e66ca8')+'<small>'+(enemyLive(e)?(e.freeze?'❄ お休み':e.guard?'ガード中':e.weak?'魔力低下':''):'お休み')+'</small></div>').join('');
let hands=active?'<div class="hand-head"><div><h2>あなたの手札 <span class="count">'+b.player.hand.length+'</span></h2><small>山札 '+b.player.deck.length+' · 使用済み '+b.player.discard.length+'</small></div><div class="mana-box"><b>マナ '+b.mana+'/'+b.maxMana+'</b>'+manaPips(b.mana,b.maxMana)+'</div></div><div class="hand-scroll">'+b.player.hand.map((id,i)=>cardFace(id,i,b,bird)).join('')+(b.player.hand.length?'':'<p class="empty">手札がありません。ターン終了で補充します。</p>')+'</div><div class="hand-actions">'+btn('🍹 持ち物ソーダ '+s.potions+' · マナ1','item',{disabled:!s.potions||b.itemUsed||b.mana<1||u.hp===stats(bird).hp})+btn('ターン終了','endturn',{cls:'primary'})+'</div><details class="card-help"><summary>カード対戦のルール</summary><p>毎ターン、手札を2枚補充し、マナを全回復。マナ上限は徐々に5まで増えます。魔法カードでターン終了。サポートカードは続けて使用可能。控えをタップするとマナ1で交代。連携は魔法使用で増加。元気0はお休みで、全員がお休みになると試合終了です。</p></details>':'<div class="end-match"><h2>'+(b.status==='won'?'🏆 勝利！':'また挑戦しよう')+'</h2><p>'+(b.status==='won'?'ライバルと握手して報酬を獲得しました。':'ひよこたちは次の試合で全回復します。')+'</p><div class="grid g2">'+btn('王国マップ','tab:world')+btn('もう一度','retry',{cls:'primary'})+'</div></div>';
return '<div class="card-match"><section id="field" class="battlefield duel-stage card-arena" style="--element:'+a.c+'"><div class="sectionhead"><span class="pill">'+a.n+'</span><span class="pill">'+(b.boss?'王国戦':'練習戦')+' · CPU · ターン '+b.round+'</span></div><div class="opponent-strip"><div class="card-backs">'+Array.from({length:Math.min(7,b.cpu.hand.length)},()=>'<i>✦</i>').join('')+'</div><div><small>相手の手札 '+b.cpu.hand.length+' · 山札 '+b.cpu.deck.length+'</small><b>前回：'+esc(b.cpuLast)+'</b></div></div><div class="monsters duel-rivals">'+es+'</div><div class="versus"><span>VS</span></div><div class="monsters">'+us+'</div><div class="match-meta"><span>'+match+'</span><span>🌈 連携 '+b.combo+'/2</span></div></section><section class="panel card-hand">'+hands+'</section><section class="panel"><div class="sectionhead"><h2>対戦ログ</h2>'+ (active?btn('試合を中断','retry',{cls:'small ghost'}):'')+'</div><div class="log" aria-live="polite">'+b.log.slice(-5).map(x=>'<div>'+esc(x)+'</div>').join('')+'</div></section></div>'}

function team(){return '<div class="layout"><div class="stack">'+panel('対戦チーム','<div class="party">'+[0,1,2].map(i=>{let id=s.team[i],p=getBird(id);return p?btn(art(p)+'<b>'+birdName(p)+'</b><small>'+(i===0?'リーダー':'サポート')+'</small>','leader:'+id,{cls:s.leader===id?'selected':'',disabled:inBattle()}):'<button disabled>＋<br><small>空き枠</small></button>'}).join('')+'</div><p class="mutedtext" style="margin-top:10px">最大3体。仲間を選んで育成する相棒を切り替えます。対戦中は編成変更不可。</p>')+deckPanel()+panel('仲間を迎える',btn('🥚 新しい黄色いひよこ（無料）','new',{cls:'primary wide',disabled:inBattle()})+'<p class="mutedtext" style="margin-top:8px">育てた仲間は残ります。別の属性を育てて図鑑を完成させよう。</p>')+'</div>'+panel('仲間一覧 '+s.birds.length+'羽',s.birds.map(p=>'<div class="listrow">'+art(p)+'<div class="info"><b>#'+p.id+' '+birdName(p)+'</b><small style="display:block">Lv.'+p.lv+' · '+(A[p.a]?.n||'無')+'属性 · '+(p.stage===2?'最終進化':p.stage===1?'中間進化':'幼体')+'</small></div>'+btn('育成','leader:'+p.id,{disabled:inBattle(),cls:'small'})+btn(s.team.includes(p.id)?'外す':'編成','party:'+p.id,{disabled:inBattle()||(s.team.includes(p.id)?s.team.length<=1:s.team.length>=3),cls:'small'})+'</div>').join(''))+'</div>'}
function book(){let entries=[{a:null,stage:0,key:'baby'}].concat(keys.flatMap(k=>[1,2].map(stage=>({a:k,stage,key:k+'-'+stage}))));const visible=entries.filter(e=>bookFilter==='all'||(bookFilter==='seen'?!!s.book[e.key]:!s.book[e.key]));return '<div class="stack">'+panel('ひよこ図鑑',meter('発見済み',bookCount(),15,'#efc57d')+'<p class="muted">共通の幼体1種と7属性の中間・最終進化14種。</p><div class="tabline book-filters">'+[['all','すべて'],['seen','発見済み'],['unseen','未発見']].map(([k,n])=>btn(n,'filter:'+k,{cls:bookFilter===k?'selected':'',pressed:bookFilter===k})).join('')+'</div><div class="grid g3 book-grid" style="margin-top:15px">'+(visible.length?visible.map(e=>{let seen=!!s.book[e.key],hidden=e.a&&['light','dark'].includes(e.a)&&!s.unlocked[e.a];return '<div class="bookcard '+(!seen?'unseen':'')+'">'+art(e,!seen)+'<h3>'+(seen?birdName(e):'？？？')+'</h3><small>'+(hidden?'隠し属性':e.a?A[e.a].i+' '+A[e.a].n+'属性':'幼体')+' · '+(e.stage===1?'中間':e.stage===2?'最終':'共通')+'</small>'+(seen&&e.a?'<small>'+A[e.a].skill+'</small><small>'+A[e.a].desc+'</small>':'')+'</div>'}).join(''):'<p class="empty">該当するひよこはいません。</p>')+'</div>')+panel('ライバル図鑑','<div class="grid g3 rival-gallery">'+rivals.map((r,i)=>'<div class="bookcard">'+rivalArt(i,!s.visits.includes(i))+'<h3>'+(s.visits.includes(i)?r.n:'？？？')+'</h3><small>'+(s.visits.includes(i)?r.title:'王国で出会おう')+'</small></div>').join('')+'</div>')+panel('王国の実績','<div class="stats">'+[['勝利',s.wins],['王国戦',s.bossWins],['制覇',s.clears.length],['図鑑',bookCount()+'/15']].map(x=>'<div class="stat"><b>'+x[1]+'</b><small>'+x[0]+'</small></div>').join('')+'</div>'+btn(s.reward?'✓ 図鑑コンプリート報酬受取済':'図鑑コンプリート報酬（コイン300）','reward',{cls:'primary wide',disabled:bookCount()!==15||s.reward})+ (s.clears.includes(8)?'<div class="quest" style="margin-top:12px">🏆 七彩の祝祭を制覇！ キャンディ・チャンピオン。</div>':''))+'</div>'}
function shop(p){let k=s.shopTab,a=p.a||'wind',tabnames={weapon:'道具',armor:'エプロン',accessory:'装飾品'};return '<div class="layout"><div class="stack">'+panel('お菓子道具店','<div class="tabline">'+Object.keys(gear).map(t=>btn(tabnames[t],'shopTab:'+t,{cls:t===k?'selected':''})).join('')+'</div><p class="muted">装備先：'+birdName(p)+'</p>'+gear[k].map((v,i)=>{let id=k+':'+i,owned=s.items.includes(id);return '<div class="listrow"><span style="font-size:1.8rem">'+({weapon:'🥄',armor:'🧁',accessory:'💍'}[k])+'</span><div class="info"><b>'+v[0]+'</b><small style="display:block">魔力 +'+v[2]+' · 守り +'+v[3]+' · 元気 +'+v[4]+'</small></div>'+btn(p.equip[k]===i?'外す':owned?'装備':'🪙 '+v[1],'equip:'+k+':'+i,{cls:'small',disabled:inBattle()||(!owned&&s.coins<v[1])})+'</div>'}).join(''))+panel('道具屋','<div class="grid g2">'+btn('🌾 ごはん ×5<br><small>コイン10</small>','buy:food',{disabled:s.coins<10})+btn('💚 エナジーソーダ ×3<br><small>コイン15</small>','buy:potions',{disabled:s.coins<15})+'</div>')+'</div><div class="stack">'+panel('素材・スキル強化','<div class="grid g3">'+keys.map(k=>'<div class="stat"><b>'+A[k].i+' '+s.mat[k]+'</b><small>'+A[k].mat+'</small></div>').join('')+'</div><p class="mutedtext" style="margin:12px 0">使用する素材：'+A[a].mat+'</p><div class="grid g2">'+btn('魔力 +5<br><small>結晶2・コイン10</small>','upgrade:atk',{disabled:inBattle()||s.mat[a]<2||s.coins<10})+btn('最大元気 +20<br><small>結晶2・コイン10</small>','upgrade:hp',{disabled:inBattle()||s.mat[a]<2||s.coins<10})+btn('魔法 Lv.'+p.skill+' → '+(p.skill+1)+'<br><small>結晶3</small>','upgrade:skill',{disabled:inBattle()||!p.stage||s.mat[a]<3||p.skill>=10})+btn('素材合成<br><small>他結晶3 → '+A[a].mat+'1</small>','craft',{disabled:keys.filter(x=>x!==a).reduce((n,x)=>n+s.mat[x],0)<3})+'</div>')+panel('属性相性','<div class="note">火 → 氷 → 風 → 雷 → 水 → 火<br>光 ⇄ 闇（互いに得意）<br>有利1.5倍・不利0.75倍・その他1倍。</div>')+'</div></div>'}
function evolve(p){if(p.stage===0&&p.growth>=6){let ordered=normal.concat(keys.slice(5).filter(k=>s.unlocked[k]));p.a=ordered.reduce((best,k)=>p.pts[k]>p.pts[best]?k:best,ordered[0]);p.stage=1;s.book[p.a+'-1']=true;return true}if(p.stage===1&&p.growth>=12){p.stage=2;s.book[p.a+'-2']=true;return true}return false}
const fxNames={fire:'炎の翼が燃え上がる！',thunder:'金色の稲妻が翼を包む！',water:'青い水の渦から姿を現した！',ice:'結晶の翼が広がる！',wind:'旋風と羽根が舞い上がる！',light:'黄金の光輪が降り注ぐ！',dark:'紫黒の魔力が覚醒する！'};
function evolveModal(p){let a=A[p.a];$('overlay').innerHTML='<div class="modal evolution-'+p.a+'" role="dialog" aria-modal="true" aria-label="進化成功" style="--fx:'+a.c+'"><p class="label">'+(p.stage===2?'FINAL EVOLUTION':'EVOLUTION')+'</p><div style="position:relative"><div class="ring"></div>'+art(p)+'</div><h2>'+birdName(p)+'</h2><p>'+fxNames[p.a]+'</p><p class="muted" style="margin-top:8px">'+a.skill+'　'+a.desc+'</p>'+btn('冒険を続ける','close',{cls:'primary'})+'</div>';$('overlay').hidden=false;sfx('good')}
function affinity(src,target){return !src||!target?1:beats[src]===target?1.5:beats[target]===src?.75:1}
function attack(e,n,src){let d=Math.max(1,Math.round(n*affinity(src,e.el)));let done=Math.min(e.hp,d);e.hp=Math.max(0,e.hp-d);return done}
function playHit(e,n,src){if(e.guard){n*=.35;e.guard=false}return attack(e,n,src)}
function switchActive(i){let b=s.battle;if(!inBattle()||!Number.isInteger(i)||b.selected===i||!b.units[i]||!unitLive(b.units[i])||b.swapped||(!b.freeSwap&&b.mana<1))return;if(!b.freeSwap)b.mana--;b.freeSwap=false;b.swapped=true;b.selected=i;b.log.push(birdName(getBird(b.units[i].id))+'が前列に交代！');render()}
function consume(side,i){let id=side.hand.splice(i,1)[0];side.discard.push(id);return id}
function applySkill(p,u,b,e){let a=A[p.a],atk=stats(p).atk*(u.buff>0?1.3:1),sk=1+(p.skill-1)*.13,log=t=>b.log.push(t);
 const hit=(x,v,src=p.a)=>playHit(x,v,src);
 const twice=n=>{let total=0;for(let j=0;j<2;j++){let t=enemyLive(e)?e:b.enemies.find(enemyLive);if(t)total+=hit(t,n)}return total};
 switch(p.a){
 case 'fire':b.enemies.filter(enemyLive).forEach(x=>hit(x,atk*1.7*sk));break;
 case 'thunder':twice(atk*1.05*sk);break;
 case 'water':case 'light':b.units.filter(unitLive).forEach(v=>{v.hp=Math.min(stats(getBird(v.id)).hp,v.hp+Math.round((p.a==='light'?52:45)*sk));if(p.a==='light')v.buff=3});break;
 case 'ice':b.enemies.filter(enemyLive).forEach(x=>{hit(x,atk*1.15*sk);x.freeze=1});break;
 case 'wind':twice(atk*.85*sk);u.evade=true;break;
 case 'dark':hit(e,atk*2*sk);e.weak=3;break;
 default:hit(e,atk*1.35*sk,null)
 }log((a?.skill||'ひよこの魔法')+' 発動！')
}
function playCard(i){let b=s.battle;if(!inBattle()||!Number.isInteger(i)||i<0||i>=b.player.hand.length)return;const id=b.player.hand[i];if(!cardAllowed(id,b))return;let u=b.units[b.selected],p=getBird(u.id),st=stats(p),c=CARDS[id];fitBattleTarget(b);let e=b.enemies[b.target];b.mana-=c.cost;consume(b.player,i);let power=st.atk*(u.buff>0?1.3:1),fx=false;
 if(id==='heal'){let hp=u.hp;u.hp=Math.min(st.hp,u.hp+45);b.log.push(c.title+'：元気 +'+(u.hp-hp))}
 else if(id==='guard'){u.guard=true;b.log.push(c.title+'：ガード！')}
 else if(id==='draw'){drawCards(b.player,2);b.log.push(c.title+'：手札補充')}
 else if(id==='charge'){b.mana=Math.min(b.maxMana,b.mana+1);b.log.push(c.title+'：マナ +1')}
 else if(id==='swap'){b.freeSwap=true;b.log.push(c.title+'：このターン無料交代')}
 else if(id==='shot'){b.log.push(c.title+'！ 元気 -'+playHit(e,power,p.a));b.combo=Math.min(2,b.combo+1)}
 else if(id==='twin'){let total=0;for(let j=0;j<2;j++){let t=enemyLive(e)?e:b.enemies.find(enemyLive);if(t)total+=playHit(t,power*.8,p.a)}b.log.push(c.title+'！ 元気 -'+total);b.combo=Math.min(2,b.combo+1)}
 else if(id==='skill'){applySkill(p,u,b,e);b.combo=Math.min(2,b.combo+1);fx=true}
 else if(id==='combo'){b.combo=0;const sum=b.units.filter(unitLive).reduce((n,v)=>n+stats(getBird(v.id)).atk,0);b.enemies.filter(enemyLive).forEach(x=>playHit(x,sum*.7,null));b.log.push('七彩の共鳴！ 仲間の魔法が重なった！');fx=true}
 if(c.kind==='strike'){if(!b.enemies.some(enemyLive)){victory();return}endTurn();if(fx){let field=$('field');if(field){field.style.setProperty('--fx',A[p.a]?.c||'#f4cf92');field.classList.add('spark','fx-'+(p.a||'baby'))}}}
 else{render();sfx('good')}
}
function useItem(){let b=s.battle;if(!inBattle()||b.itemUsed||b.mana<1||!s.potions)return;let u=b.units[b.selected],max=stats(getBird(u.id)).hp;if(u.hp>=max)return;s.potions--;b.itemUsed=true;b.mana--;let h=Math.min(40,max-u.hp);u.hp+=h;b.log.push('持ち物ソーダ：元気 +'+h);render()}
function cpuTurn(b){fitBattleTarget(b);let e=b.enemies[b.target],u=b.units[b.selected],p=getBird(u.id);b.cpuMana=b.maxMana;if(b.cpu.hand.length>=7){let i=b.cpu.hand.findIndex(id=>['charge','swap','combo','guard'].includes(id));if(i>=0)consume(b.cpu,i)}drawCards(b.cpu,2);
 if(e.freeze){e.freeze--;b.cpuLast='ひと休み';b.log.push(e.n+'は氷の魔法でお休み。');return}
 const use=id=>{let i=b.cpu.hand.indexOf(id);if(i<0||b.cpuMana<CARDS[id].cost)return false;b.cpuMana-=CARDS[id].cost;consume(b.cpu,i);return true};
 if(e.hp<e.max*.30&&b.cpu.hand.includes('heal')&&b.cpuMana>=3&&use('heal')){e.hp=Math.min(e.max,e.hp+Math.max(14,Math.round(e.max*.10)));b.log.push(e.n+'はベリーソーダで回復！')}
 let kind=b.boss&&b.round%3===0&&use('skill')?'skill':use('twin')?'twin':use('shot')?'shot':use('skill')?'skill':null;
 if(!kind){if(use('guard')){e.guard=true;b.cpuLast='キャンディシールド';b.log.push(e.n+'がガード！')}else if(use('draw')){drawCards(b.cpu,2);b.cpuLast='マジカルティー'}else{b.cpuLast='手札補充';drawCards(b.cpu,1)}return}
 let factor=kind==='skill'?1.5:kind==='twin'?1.25:1,damage=Math.max(3,Math.round((e.atk-stats(p).def*.33)*factor*affinity(e.el,p.a)*(e.weak>0?.65:1)));if(u.guard)damage=Math.max(1,Math.round(damage*.35));if(u.evade)damage=0;u.hp=Math.max(0,u.hp-damage);if(e.weak)e.weak--;
 b.cpuLast=kind==='skill'?e.move:CARDS[kind].title;b.log.push(e.n+'の'+b.cpuLast+'！ '+(damage?'元気 -'+damage:'回避成功！'))
}
function endTurn(){let b=s.battle;if(!inBattle())return;cpuTurn(b);
 b.units.forEach(v=>{v.guard=false;v.evade=false;if(v.buff)v.buff--});b.round++;if(!b.units.some(unitLive)){b.status='lost';b.log.push('今回はここまで。ひよこを育てて再挑戦しよう。')}else{if(!unitLive(b.units[b.selected])){b.selected=b.units.findIndex(unitLive);b.log.push(birdName(getBird(b.units[b.selected].id))+'が前列に登場！')}b.maxMana=Math.min(5,3+Math.floor((b.round-1)/2));b.mana=b.maxMana;b.swapped=false;b.freeSwap=false;b.itemUsed=false;if(b.player.hand.length>=7){consume(b.player,0);b.log.push('手札上限のため左端のカードを入れ替えました。')}drawCards(b.player,2)}render();sfx('hit')}

function victory(){let b=s.battle;if(!inBattle())return;let a=areas[b.area],first=b.boss&&!s.clears.includes(b.area);b.status='won';s.wins++;s.coins+=b.boss?35:12;s.food+=b.boss?4:2;s.mat[a.mat]+=b.boss?3:1;if(b.boss){s.bossWins++;if(first)s.clears.push(b.area);s.potions++}
let exp=b.boss?45+b.area*8:20+b.area*5,lv=0;b.units.forEach(v=>lv+=addXP(getBird(v.id),exp));b.log.push('勝利！ 経験値 '+exp+'、コイン '+(b.boss?35:12)+'、'+A[a.mat].mat+' '+(b.boss?3:1)+'。');if(lv)b.log.push('レベルアップ！');if(b.area===6&&b.boss&&countStage(1)===5&&s.found.light){s.unlocked.light=true;b.log.push('光属性を解放！ 光の祝福で新しいひよこを育てよう。')}if(b.area===7&&b.boss&&countStage(2)===5&&s.found.dark){s.unlocked.dark=true;b.log.push('闇属性を解放！ 闇の祝福を選べるようになった。')}render();sfx('good');toast('勝利！ ライバルと握手！')}

function handle(act){let [k,v,w]=act.split(':'),p=leader();if(k==='tab'){s.tab=v;render();window.scrollTo?.({top:0,behavior:'instant'});return}if(k==='jump'){s.tab='home';render();$(v)?.scrollIntoView?.({behavior:'smooth',block:'center'});return}if(k==='filter'){if(['all','seen','unseen'].includes(v)){bookFilter=v;render()}return}if(k==='close'){$('overlay').hidden=true;return}if(k==='sound'){s.sound=!s.sound;render();return}if(k==='export'){if(!inBattle())exportSave();return}if(k==='import'){if(!inBattle())$('save-file').click();return}
if(k==='train'){if(inBattle()||p.stage===2||!keys.includes(v)||(!normal.includes(v)&&!s.unlocked[v])||(p.stage===1&&p.a!==v))return;p.pts[v]+=2;p.growth+=2;addXP(p,5);let changed=evolve(p);render();if(changed)evolveModal(p);else{sfx('good');toast(A[v].n+'の力 +2')}return}
if(k==='feed'){if(!s.food||inBattle())return;s.food--;addXP(p,5);toast('ごはんを食べた！ 経験値 +5')}
if(k==='new'){if(inBattle())return;let b=blankBird(s.nextId++);s.birds.push(b);s.leader=b.id;s.team=s.team.length<3?[b.id,...s.team]:[b.id,...s.team.slice(1)];s.tab='home';toast('新しいひよこが仲間になった！')}
if(k==='leader'){if(inBattle()||!getBird(+v))return;s.leader=+v;if(s.team.includes(+v))s.team=[+v,...s.team.filter(id=>id!==+v)];else s.team=[+v,...s.team.slice(1)];s.tab='home'}
if(k==='party'){if(inBattle())return;let id=+v;if(!getBird(id))return;if(s.team.includes(id)){if(s.team.length<=1)return;s.team=s.team.filter(x=>x!==id);if(s.leader===id)s.leader=s.team[0]}else if(s.team.length<3)s.team.push(id)}
if(k==='start'){createBattle(+v,w==='1');return}
if(k==='select'){switchActive(+v);return}
if(k==='card'){playCard(+v);return}
if(k==='endturn'){endTurn();return}
if(k==='item'){useItem();return}
if(k==='deck'){if(!inBattle()&&Object.hasOwn(PRESETS,v)){s.deckStyle=v;render()}return}
if(k==='retry'){let b=s.battle;if(!b)return;if(b.status==='active'){b.status='lost';b.log.push('試合を中断しました。');s.tab='world'}else{let i=b.area,boss=b.boss;s.battle=null;createBattle(i,boss);return}}
if(k==='chest'){let i=+v;if(!s.visits.includes(i)||s.chests.includes(i)||inBattle())return;s.chests.push(i);s.mat[areas[i].mat]+=2;s.coins+=15;toast('宝箱！ 結晶2・コイン15獲得')}
if(k==='shopTab')s.shopTab=v;
if(k==='equip'){if(inBattle())return;let i=+w,g=gear[v]?.[i];if(!g)return;let id=v+':'+i;if(p.equip[v]===i)p.equip[v]=-1;else {if(!s.items.includes(id)){if(s.coins<g[1])return;s.coins-=g[1];s.items.push(id)}p.equip[v]=i;toast(g[0]+'を装備')}}
if(k==='buy'){let cost=v==='food'?10:15;if(s.coins<cost)return;s.coins-=cost;s[v]+=v==='food'?5:3;toast('購入しました')}
if(k==='upgrade'){if(inBattle())return;let a=p.a||'wind';if(v==='skill'){if(s.mat[a]<3||!p.stage||p.skill>=10)return;s.mat[a]-=3;p.skill++}else{if(s.mat[a]<2||s.coins<10)return;s.mat[a]-=2;s.coins-=10;if(v==='atk')p.atkBonus+=5;else p.hpBonus+=20}toast('強化成功！')}
if(k==='craft'){let a=p.a||'wind',others=keys.filter(x=>x!==a);if(others.reduce((n,x)=>n+s.mat[x],0)<3)return;let n=3;for(let x of others){let use=Math.min(n,s.mat[x]);s.mat[x]-=use;n-=use} s.mat[a]++;toast(A[a].mat+'を合成！')}
if(k==='mission'){let m=missions.find(x=>x[0]===v);if(!m||s.missions.includes(v)||m[2]()<m[3])return;s.missions.push(v);s.coins+=m[4];toast('ミッション達成！ コイン'+m[4]+'獲得')}
if(k==='reward'){if(bookCount()!==15||s.reward)return;s.reward=true;s.coins+=300;toast('図鑑完成！ コイン300獲得')}
if(k==='reset'){if(!confirm('全ての育成・冒険記録を消しますか？'))return;s=fresh();bookFilter='all'}
render()}
document.addEventListener('click',e=>{let b=e.target.closest('button[data-act]');if(b&&!b.disabled)handle(b.dataset.act)});
document.addEventListener('change',e=>{if(e.target.id==='save-file'){const file=e.target.files?.[0];e.target.value='';if(file&&!inBattle())importSave(file)}});
const img=new Image();img.onload=()=>{atlas=true;render()};img.src='assets/creatures.webp';const rivalImg=new Image();rivalImg.onload=()=>{rivalAtlas=true;render()};rivalImg.src='assets/rivals.webp';render();

if(typeof navigator!=='undefined'&&'serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{});
