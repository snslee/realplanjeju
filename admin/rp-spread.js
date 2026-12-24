/* rp-spread.js v1.0 · 2026-12-25 SYS (대표 「권장 승인」 00:34 · 시안 G)
   퍼뜨리기 3화면(채널 소식 · SNS 운영 · 유튜브 운영)을 「주제 이어 만들기」 표 하나로 잇는다.
   원천 = rpc_spread_board(블로그 편성 × SNS × 채널 소식 × 유튜브) + rpc_web_media_perf(방문) + rpc_material_board(쓸 사진) — 읽기만
   기존 표·칸은 지우지 않고 아래 「자세한 …」 안에 접어 둔다
   롤백 = marketing.html 의 이 스크립트 한 줄 제거 */
(function(){
if(window.RP_SPREAD)return;window.RP_SPREAD='1.0';
var B=null,M=null,PH={},AT=0,PR=null,ALL=false,W='일월화수목금토';
var CH={place:'플레이스',kakao:'카카오',gbp:'구글',karrot:'당근'};
var BU={'블A':'여행','블B':'행사','블C':'마케팅'};
function E(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function N(v){return v==null?'—':Number(v).toLocaleString('ko-KR');}
function $(i){return document.getElementById(i);}
function md(x){if(!x)return '—';var d=new Date(x+'T00:00:00Z');return (d.getUTCMonth()+1)+'/'+d.getUTCDate()+'('+W[d.getUTCDay()]+')';}
function gap(a,b){return Math.round((new Date(a)-new Date(b))/864e5);}
function P(c,t){return '<i class="p '+c+'">'+t+'</i>';}
function card(c,a,b,d){return '<div class="c '+c+'"><small>'+a+'</small><b>'+b+'</b><small>'+d+'</small></div>';}
function tbl(h,r,foot){return '<div class="tw"><table><thead><tr>'+h.map(function(x){return '<th>'+x+'</th>';}).join('')+'</tr></thead><tbody>'+r+'</tbody></table></div>'+(foot?'<div class="m">'+foot+'</div>':'');}
function H(t,s){return '<h3>'+t+'<span>'+(s||'')+'</span></h3>';}
function css(){if($('rps-css'))return;var s=document.createElement('style');s.id='rps-css';s.textContent=
 '.rps{color:#1e293b;font-size:14px;line-height:1.55;margin:0 0 16px}.rps .k{display:grid;grid-template-columns:repeat(auto-fit,minmax(215px,1fr));gap:12px;margin-bottom:12px}.rps .c{background:#fff;border:1px solid #e2e8f0;border-left:5px solid #94a3b8;border-radius:12px;padding:12px 15px}.rps .c b{display:block;font-size:21px;line-height:1.35;margin:2px 0}.rps .c small{display:block;font-size:13px;color:#475569}.rps .c.r{border-left-color:#dc2626}.rps .c.o{border-left-color:#d97706}.rps .c.g{border-left-color:#16a34a}.rps .c.b{border-left-color:#2563eb}'
 +'.rps .tw{overflow-x:auto;background:#fff;border:1px solid #e2e8f0;border-radius:12px}.rps table{width:100%;border-collapse:collapse;font-size:14px}.rps th{background:#f8fafc;text-align:left;padding:9px 12px;font-size:13px;color:#475569;white-space:nowrap}.rps td{padding:9px 12px;border-top:1px solid #f1f5f9;vertical-align:middle}.rps .nw{white-space:nowrap}.rps td.t{min-width:230px}'
 +'.rps .p{display:inline-block;font-style:normal;border-radius:20px;padding:2px 10px;font-size:13px;font-weight:700;white-space:nowrap;background:#e2e8f0;color:#475569}.rps .p.r{background:#fee2e2;color:#b91c1c}.rps .p.o{background:#ffedd5;color:#b45309}.rps .p.g{background:#dcfce7;color:#15803d}.rps .p.b{background:#dbeafe;color:#1d4ed8}'
 +'.rps .m{color:#64748b;font-size:13px;margin-top:6px}.rps h2{font-size:19px;font-weight:700;margin:0 0 2px}.rps h3{font-size:16px;font-weight:700;margin:18px 0 8px}.rps h3 span{font-size:13px;font-weight:500;color:#64748b;margin-left:8px}.rps .err{color:#b91c1c}.rps .bt{border:1px solid #cbd5e1;background:#fff;border-radius:7px;padding:4px 11px;font-size:13px;color:#1d4ed8;font-weight:700;cursor:pointer;white-space:nowrap}.rps .hd{display:flex;justify-content:space-between;gap:10px;align-items:flex-start;flex-wrap:wrap;margin-bottom:12px}'
 +'#tchan > #rps-ch.rps.rps{display:block!important}#chv2.rps-on>h2,#chv2.rps-on>.c-sub,#chv2.rps-on>.rps-hide{display:none!important}.rps-fold{background:#fff;border:1px solid #e2e8f0;border-radius:10px;padding:9px 13px;margin:0 0 13px}.rps-fold>summary{cursor:pointer;font-size:14px;font-weight:700;color:#334155}.rps-fold[open]>summary{margin-bottom:10px}';
 document.head.appendChild(s);}
function get(force){
  if(!force&&B&&Date.now()-AT<180000)return Promise.resolve();if(PR)return PR;
  PR=Promise.all([sb.rpc('rpc_spread_board'),sb.rpc('rpc_web_media_perf',{p_days:28}),sb.rpc('rpc_material_board')]).then(function(r){PR=null;if(r[0].error)throw r[0].error;B=r[0].data;AT=Date.now();
    M=null;if(!r[1].error&&r[1].data){M={};(r[1].data['매체']||[]).forEach(function(x){M[x['묶음']]=x;});}
    PH={};if(!r[2].error&&r[2].data)(r[2].data.rows||[]).forEach(function(x){PH[x.g]=x.ph;});},function(e){PR=null;throw e;});return PR;}
function bu(x){return BU[x.blog[0].c]||'';}
function alone(){return B.rows.filter(function(x){return !x.sns&&!x.ch&&!x.yt;});}
function per(a,b){if(!a||b==null)return '';var v=b/a*10000;return '1만 번 보면 '+(v<1?'1명도 안 됨':Math.round(v)+'명')+'이 홈에 옴';}
function flow(k){var x=M&&M[k];return x?N(x['노출'])+'회 → '+N(x['방문'])+'명':'—';}

/* 공용 표 */
function bridge(yt1){
  var A=alone(),T1=B.rows.filter(function(x){return bu(x)==='여행'&&!x.yt;}),L=ALL?B.rows:yt1?T1:A,r=L.map(function(x){var u=bu(x),yt=u==='여행',todo=[];
    if(!x.sns)todo.push(u==='마케팅'?'SNS(대표 계정)':u==='행사'?'SNS 실사례·순서':'SNS 코스');if(!x.ch)todo.push('채널 소식('+(u==='마케팅'?'구글·당근':'플레이스·카카오')+')');if(yt&&!x.yt)todo.push('유튜브');
    function c(n){return n?P('g',n+'건'):P('r','없음');}
    return '<tr><td class="nw"><b>'+E(x.g)+'</b></td><td class="t"><span class="nw">'+md(x.f)+'</span>'+(x.n>1?' 외 '+(x.n-1)+'편':'')+' · '+E(x.blog[0].kw)+'</td><td>'+c(x.sns)+'</td><td>'+c(x.ch)+'</td><td>'+(yt?c(x.yt):'<span class="m">여행만</span>')+'</td><td>'+(todo.length?E(todo.join(' · ')):'이어짐')+'</td><td class="nw">'+(PH[x.g]==null?'—':N(PH[x.g])+'장')+'</td></tr>';}).join('');
  return H('주제 이어 만들기','블로그 '+B.rows.length+'묶음 가운데 다른 채널로 이어진 것 '+(B.rows.length-A.length)+' · 블로그에만 있는 것 '+A.length+' <button class="bt" data-rps="all">'+(ALL?(yt1?'유튜브에 없는 여행 주제만':'블로그에만 있는 것만'):'전체 보기')+'</button>')
   +tbl(['주제 묶음','블로그','SNS','채널 소식','유튜브','이어서 만들 것','안 쓴 사진'],r||'<tr><td colspan="7">모든 주제가 다른 채널로 이어졌습니다</td></tr>',md(B.from)+' ~ '+md(B.to)+' 편성 기준 · 묶음이 비어 있는 SNS 칸은 세지 않습니다');
}
/* ── 채널 소식 ── */
function pCh(){
  var h=$('rps-ch');if(!h)return;var S=B.ch,rd=S.filter(function(x){return x.card&&x.img&&x.s!=='발송'&&x.s!=='게시';}),no=S.filter(function(x){return !x.card;}),nt=no.filter(function(x){return !x.t;});
  function by(a){var o={};a.forEach(function(x){o[x.d]=(o[x.d]||0)+1;});return Object.keys(o).sort().slice(0,4).map(function(d){return md(d)+' '+o[d]+'장';}).join(' · ')||'없음';}
  var pl=M&&M['플레이스·기타'],k=card(rd.length?'g':'r','보낼 준비가 된 소식',rd.length+'장',by(rd))
   +card(no.length?(nt.length?'r':'o'):'g','아직 카드가 없는 칸',no.length+'칸',nt.length?'주제도 없는 칸 '+nt.length:no.length?'주제는 정해짐 · 글과 그림을 만들어야 합니다':'14일 안 빈 칸 없음')
   +card(B.ch_old?'o':'g','정리할 묵은 소식',B.ch_old+'장',B.ch_old?'그림 없이 30일 넘게 기다리는 카드':'없음')
   +card('b','4주 동안 넘어온 방문',pl?N(pl['방문'])+'명':'—',pl?(pl['세부']||[]).map(function(x){return E(x['채널'].replace('네이버',''))+' '+x['방문'];}).join(' · ')+' · 프로필에서 온 방문 포함':'');
  var r=S.map(function(x){var b=null;B.rows.forEach(function(g){g.blog.forEach(function(y){if(BU[y.c]!==x.bu)return;var dd=Math.abs(gap(y.d,x.d)),sc=dd-(g.g===x.g?100:0);if(dd<=7&&(!b||sc<b.s))b={s:sc,k:y.kw,d:y.d,same:g.g===x.g};});});
    var st=x.s==='발송'||x.s==='게시'?P('b',E(x.s)):x.card?(x.img?(x.ok?P('g','준비됨'):P('o','승인 전')):P('r','그림 없음')):x.t?P('o','만들기'):P('r','비어 있음');
    return '<tr><td class="nw">'+md(x.d)+'</td><td>'+P('b',CH[x.c]||E(x.c))+'</td><td class="t">'+(x.t?(x.card?'':'<span class="m">주제</span> ')+E(x.t):'<b>비어 있음</b>')+'</td><td>'+(b?E(b.k)+' <span class="m nw">'+md(b.d)+(b.same?' · 같은 주제':'')+'</span>':'—')+'</td><td>'+st+'</td></tr>';}).join('');
  h.innerHTML='<div class="hd"><div><h2>📡 채널 소식</h2><div class="m" style="margin:0">보낼 것 · 만들 것 · 블로그와 이어지는 주제 순서로 봅니다. 카드는 텔레그램으로 오고, 올리는 것은 대표님이 하십니다.</div></div><button class="bt" data-rps="re">새로고침</button></div><div class="k">'+k+'</div>'
   +H('앞으로 14일','같은 주에 나가는 블로그 글과 나란히')+tbl(['날짜','채널','소식','같은 주 블로그','상태'],r||'<tr><td colspan="5">편성된 칸이 없습니다</td></tr>')+bridge();
}
function chFold(){
  var b=$('chv2');if(!b)return;b.classList.add('rps-on');
  [].slice.call(b.children).forEach(function(x){if(x.tagName!=='DIV'||x.classList.contains('err'))return;var t=x.querySelector('h3');
    if(!t){if(x.querySelector('.c-band'))x.classList.add('rps-hide');return;}
    if(/^①/.test(t.textContent))x.classList.add('rps-hide');
    else if(/^②/.test(t.textContent)){var d=document.createElement('details');d.className='rps-fold';d.innerHTML='<summary>자세한 발송표 (지난 7일 · 홈 링크 · 유입)</summary>';b.insertBefore(d,x);d.appendChild(x);}});
}
function mCh(){var p=$('tchan');if(!p)return false;css();var h=$('rps-ch');if(!h){h=document.createElement('div');h.id='rps-ch';h.className='rps';p.insertBefore(h,p.firstChild);}
  var b=$('chv2');if(b&&!b.__rps){b.__rps=1;new MutationObserver(chFold).observe(b,{childList:true});}if(b)chFold();return true;}

/* ── SNS 운영 ── */
function sug(){
  var used={};return B.sns_blank.map(function(s){var best=null;B.rows.forEach(function(g){if(g.sns||used[g.g]||bu(g)!==s.bu||PH[g.g]===0)return;g.blog.forEach(function(y){var d=Math.abs(gap(y.d,s.d));if(d<=21&&(!best||d<best.x))best={x:d,g:g.g,y:y};});});if(best)used[best.g]=1;return {s:s,b:best};});}
var KD={info:'사진 여러 장',case:'실사례',reel:'릴스',poster:'포스터'};
function pSns(){
  var h=$('rps-sns');if(!h)return;var bl=B.sns_blank,w=B.sns_wait,wd={},x=M&&M['SNS'];w.forEach(function(d){wd[d]=1;});var S=sug(),mk=B.rows.filter(function(g){return bu(g)==='마케팅'&&!g.sns;});
  h.innerHTML='<div class="k">'+card(bl.length?'r':'g','주제가 없는 칸',bl.length+'칸','회사 계정 '+B.sns_all+'칸 가운데 · '+md(B.to)+'까지')
   +card(w.length?'o':'g','승인 기다리는 게시물',w.length+'건',Object.keys(wd).map(md).join(' · ')||'없음')
   +card('r','조회에서 방문까지 (4주)',flow('SNS'),x?per(x['노출'],x['방문']):'')
   +card(mk.length?'o':'g','SNS에 없는 마케팅 대행 주제',mk.length+'묶음',mk.slice(0,4).map(function(g){return E(g.g);}).join(' · ')||'없음')+'</div>'
   +(bl.length?H('비어 있는 칸에 넣을 주제','블로그에는 있는데 SNS에는 없고, 쓸 사진이 있는 주제를 날짜가 가까운 순으로 맞춤')+tbl(['날짜','형식','추천 주제','이어지는 블로그 글','안 쓴 사진',''],S.map(function(z){var s=z.s,b=z.b;
     return '<tr><td class="nw">'+md(s.d)+'</td><td class="nw">'+E(s.bu)+' · '+(KD[s.k]||E(s.k))+'</td>'+(b?'<td><b>'+E(b.g)+'</b> · '+E(b.y.kw)+'</td><td class="t">'+E(b.y.t)+' <span class="m nw">'+md(b.y.d)+'</span></td><td class="nw">'+(PH[b.g]==null?'—':N(PH[b.g])+'장')+'</td><td><button class="bt" data-cp="'+E('SNS '+md(s.d)+' '+s.bu+' '+(KD[s.k]||s.k)+' 칸 주제를 「'+b.y.kw+'」('+b.g+')로 채택')+'">채택 문장 복사</button></td>':'<td colspan="4" class="m">날짜가 가깝고 쓸 사진이 있는 블로그 주제가 없습니다 — 시즌 주제로 정합니다</td>')+'</tr>';}).join(''),'「채택 문장 복사」를 누르고 Claude에게 붙여 넣으면 그 칸에 주제를 넣습니다. 제작 전 점검과 문안 승인은 그대로 거칩니다'):'')+bridge();
}
function mSns(){var p=$('tsns'),v=$('sv3');if(!p||!v)return false;css();var h=$('rps-sns')||window.__rpsSns;if(!h){h=document.createElement('div');h.id='rps-sns';h.className='rps';window.__rpsSns=h;}
  function put(){var t=v.querySelector('.sv3-tabs'),on=t&&t.querySelector('.sv3-tab.on');if(!t)return;if(on&&on.getAttribute('data-sv3-tab')==='1'){if(h.previousSibling!==t)v.insertBefore(h,t.nextSibling);}else if(h.parentNode)h.parentNode.removeChild(h);}
  if(!v.__rps){v.__rps=1;new MutationObserver(put).observe(v,{childList:true});}put();return true;}

/* ── 유튜브 운영 ── */
function pYt(){
  var h=$('rps-yt');if(!h)return;var Y=B.yt,nm=B.from.slice(0,7),d=new Date(nm+'-01T00:00:00Z');d.setUTCMonth(d.getUTCMonth()+1);var nx=d.toISOString().slice(0,7),mo=d.getUTCMonth()+1;
  var c=0,e=new Date(d);while(e.getUTCMonth()===d.getUTCMonth()){if(e.getUTCDay()===2||e.getUTCDay()===5)c++;e.setUTCDate(e.getUTCDate()+1);}
  var lf=Y.filter(function(x){return x.f==='롱폼'&&x.d.slice(0,7)===nx;}).length,G={};Y.forEach(function(x){var g=x.g||'묶음 없음';G[g]=(G[g]||0)+1;});var gs=Object.keys(G).sort(function(a,b){return G[b]-G[a];}),top=gs[0],full=nx+'-28'<=B.to,x=M&&M['유튜브'],yw=B.yt_week;
  var tr=B.rows.filter(function(g){return bu(g)==='여행'&&!g.yt;});
  var sh=B.yt_link.filter(function(z){return z.f==='쇼츠';}),lo=B.yt_link.filter(function(z){return z.f==='롱폼';}),so=sh.filter(function(z){return z.rel;}).length,lk=lo.filter(function(z){return /넣음/.test(z.q||'')&&!/넣지/.test(z.q||'');}).length;
  function t(z){return '<a href="'+(/^https:/.test(z.u||'')?E(z.u):'#')+'" target="_blank" rel="noopener">'+E(z.no)+'</a> '+E(String(z.t||'').split('｜')[0]);}
  h.innerHTML='<div class="k">'+card(yw.ok<yw.all?'o':'g','이번 주 발행',yw.ok+' / '+yw.all+' 채움','발행했거나 예약된 편')
   +card(full&&lf<c?'r':'g',mo+'월에 날짜가 잡힌 롱폼',lf+'편','화·금 기준 '+c+'칸')
   +card('r','조회에서 방문까지 (4주)',flow('유튜브'),x?per(x['노출'],x['방문']):'')
   +card(gs.length<2?'o':'b','앞으로 나갈 편의 주제',top?E(top)+' '+G[top]+' / '+Y.length+'편':'편성 없음',tr.length?'유튜브에 없는 여행 주제: '+tr.slice(0,4).map(function(g){return E(g.g);}).join(' · '):'')+'</div>'
   +H('조회를 방문으로 잇는 점검','최근 4주 · 업로드 기록 기준 · 유튜브 공식 안내: 쇼츠 설명란과 댓글의 링크는 눌리지 않습니다')
   +tbl(['무엇을','기록된 것','아직 기록이 없는 편'],'<tr><td>쇼츠 「관련 동영상」으로 롱폼 연결</td><td class="nw">'+P(so<sh.length?'o':'g',so+' / '+sh.length+'편')+'</td><td>'+(sh.filter(function(z){return !z.rel;}).map(t).join('<br>')||'없음')+'</td></tr><tr><td>롱폼 설명란에 문의 링크</td><td class="nw">'+P(lk<lo.length?'o':'g',lk+' / '+lo.length+'편')+'</td><td>'+(lo.filter(function(z){return !(/넣음/.test(z.q||'')&&!/넣지/.test(z.q||''));}).map(t).join('<br>')||'없음')+'</td></tr>','기록이 없다는 뜻이지 연결이 안 됐다는 뜻은 아닙니다. 유튜브 스튜디오에서 확인한 뒤 알려 주시면 기록합니다')
   +bridge(1);
}
function mYt(){var p=$('t13'),s=$('sns-youtube');if(!p||!s)return false;css();var h=$('rps-yt');if(!h){h=document.createElement('div');h.id='rps-yt';h.className='rps';p.insertBefore(h,p.children[1]||null);}
  var f=$('rps-yt-fold');if(!f){f=document.createElement('details');f.id='rps-yt-fold';f.className='rps-fold';f.innerHTML='<summary>자세한 상태 (데이터 수집 · 피크 주제 · 정본 · 다음 측정)</summary>';s.insertBefore(f,s.firstChild);}
  function pull(){['lb-t13','mv2-st-t13','rpband-t13','trv-band','trv2-ver','trv2-next'].forEach(function(i){var x=$(i);if(x&&x.parentNode!==f)f.appendChild(x);});}
  pull();var tv=$('ytc-travel');if(tv&&!tv.__rps){tv.__rps=1;new MutationObserver(pull).observe(tv,{childList:true});}return true;}

var T={tchan:[mCh,pCh,'rps-ch'],tsns:[mSns,pSns,'rps-sns'],t13:[mYt,pYt,'rps-yt']};
function show(id,force){var t=T[id];if(!t)return;var n=0;(function go(){var ok=false;try{ok=t[0]();}catch(e){console.warn('rp-spread',e);}if(!ok){if(n++<25)setTimeout(go,300);return;}
  var h=$(t[2]);if(h&&!B)h.innerHTML='<div class="m">불러오는 중…</div>';
  get(force).then(function(){t[1]();},function(e){var z=$(t[2]);if(z)z.innerHTML='<div class="err">주제 연결표를 불러오지 못했습니다: '+E(e.message||e)+'</div>';});
  [600,1800,4000].forEach(function(ms){setTimeout(function(){try{t[0]();if(B&&id==='tsns'&&$('rps-sns')&&!$('rps-sns').querySelector('.k'))pSns();}catch(e){}},ms);});})();}
document.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('.rps [data-rps],.rps [data-cp]');if(!b)return;
  if(b.hasAttribute('data-cp')){var s=b.getAttribute('data-cp');function ok(){var o=b.textContent;b.textContent='복사됨';setTimeout(function(){b.textContent=o;},1500);}
    function old(){var a=document.createElement('textarea');a.value=s;document.body.appendChild(a);a.select();try{document.execCommand('copy');ok();}catch(e){window.prompt('복사해 주세요',s);}a.remove();}
    if(navigator.clipboard)navigator.clipboard.writeText(s).then(ok,old);else old();return;}
  var pn=b.closest('.tab-panel'),id=pn&&pn.id;if(b.getAttribute('data-rps')==='all'){ALL=!ALL;if(T[id])T[id][1]();}else{show(id,true);if(id==='tchan'&&window.loadChannelAll)window.loadChannelAll();}});
var st=window.switchTab;if(typeof st==='function')window.switchTab=function(id){var r=st.apply(this,arguments);if(T[id])setTimeout(function(){show(id);},30);return r;};
Object.keys(T).forEach(function(id){var p=$(id);if(p&&p.classList.contains('active'))show(id);});
})();
