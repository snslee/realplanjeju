/* rp-standards.js v1.1 · 2026-12-25 SYS (대표 「권장 승인」 01:02 · 시안 H)
   기준·알고리즘 화면 = 기준마다 우리 실제 숫자를 붙이고, 안 되는 것부터 보여 준다
   원천 = rpc_standards_board (읽기만) · 「반영 / 해당 없음」만 mk_algo_signals 상태를 바꾼다
   옛 화면은 지우지 않음 — 「작성 가이드·옛 화면」 단추 · 조회가 실패하면 옛 화면이 그대로 보인다
   롤백 = marketing.html 의 이 스크립트 한 줄 제거 */
(function(){
if(window.RP_STD)return;window.RP_STD='1.1';
var B=null,W='일월화수목금토';
function E(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function $(i){return document.getElementById(i);}
function U(u){return /^https?:/.test(u||'')?E(u):'#';}
function md(x){if(!x)return '—';var d=new Date(x+'T00:00:00Z');return (d.getUTCMonth()+1)+'/'+d.getUTCDate();}
function P(c,t){return '<i class="p '+c+'">'+t+'</i>';}
function card(c,a,b,d){return '<div class="c '+c+'"><small>'+a+'</small><b>'+b+'</b><small>'+d+'</small></div>';}
function tbl(h,r){return '<div class="tw"><table><thead><tr>'+h.map(function(x){return '<th>'+x+'</th>';}).join('')+'</tr></thead><tbody>'+r+'</tbody></table></div>';}
function H(t,s){return '<h3>'+t+'<span>'+(s||'')+'</span></h3>';}
function go(t){return '<button class="lk" data-std="go" data-v="'+t+'">'+t+'</button>';}
function css(){if($('rpst-css'))return;var s=document.createElement('style');s.id='rpst-css';s.textContent=
 '.rps{color:#1e293b;font-size:14px;line-height:1.55;margin:0 0 16px}.rps .k{display:grid;grid-template-columns:repeat(auto-fit,minmax(215px,1fr));gap:12px;margin-bottom:12px}.rps .c{background:#fff;border:1px solid #e2e8f0;border-left:5px solid #94a3b8;border-radius:12px;padding:12px 15px}.rps .c b{display:block;font-size:21px;line-height:1.35;margin:2px 0}.rps .c small{display:block;font-size:13px;color:#475569}.rps .c.r{border-left-color:#dc2626}.rps .c.o{border-left-color:#d97706}.rps .c.g{border-left-color:#16a34a}.rps .c.b{border-left-color:#2563eb}'
 +'.rps .tw{overflow-x:auto;background:#fff;border:1px solid #e2e8f0;border-radius:12px}.rps table{width:100%;border-collapse:collapse;font-size:14px}.rps th{background:#f8fafc;text-align:left;padding:9px 12px;font-size:13px;color:#475569;white-space:nowrap}.rps td{padding:9px 12px;border-top:1px solid #f1f5f9;vertical-align:middle}.rps .nw{white-space:nowrap}.rps td.t{min-width:230px}'
 +'.rps .p{display:inline-block;font-style:normal;border-radius:20px;padding:2px 10px;font-size:13px;font-weight:700;white-space:nowrap;background:#e2e8f0;color:#475569}.rps .p.r{background:#fee2e2;color:#b91c1c}.rps .p.o{background:#ffedd5;color:#b45309}.rps .p.g{background:#dcfce7;color:#15803d}.rps .p.b{background:#dbeafe;color:#1d4ed8}'
 +'.rps .m{color:#64748b;font-size:13px;margin-top:6px}.rps h2{font-size:19px;font-weight:700;margin:0 0 2px}.rps h3{font-size:16px;font-weight:700;margin:18px 0 8px}.rps h3 span{font-size:13px;font-weight:500;color:#64748b;margin-left:8px}.rps .err{color:#b91c1c}.rps .bt{border:1px solid #cbd5e1;background:#fff;border-radius:7px;padding:4px 11px;font-size:13px;color:#1d4ed8;font-weight:700;cursor:pointer;white-space:nowrap}.rps .hd{display:flex;justify-content:space-between;gap:10px;align-items:flex-start;flex-wrap:wrap;margin-bottom:12px}'
 +'#t6#t6:not(.showorig) > #rpstd.rps{display:block!important}#t6#t6.rpst-on:not(.showorig) > #algov2,#t6#t6.rpst-on:not(.showorig) > .mv2-strip:not(#rpstd){display:none!important}#t6.showorig > #rpstd{display:none!important}.rps tr.gr td{background:#eef2ff;color:#3730a3;font-weight:700}.rpst-fold{background:#fff;border:1px solid #e2e8f0;border-radius:10px;padding:9px 13px;margin:12px 0 0}.rpst-fold>summary{cursor:pointer;font-size:14px;font-weight:700;color:#334155}.rpst-fold[open]>summary{margin-bottom:10px}.rps .lk{color:#1d4ed8;font-weight:700;cursor:pointer;background:none;border:0;padding:0;font-size:14px;white-space:nowrap}.rps .wr{white-space:pre-wrap}.rps a{color:#1d4ed8}';
 document.head.appendChild(s);}

function by(a,k){var o={};(a||[]).forEach(function(x){o[x[k]]=x;});return o;}
function rows(){
  var bad=[],no=[],ok=[],R=by(B.reply,'플랫폼'),S=by(B.sns,'플랫폼'),C=by(B.ch,'채널'),b=B.blog;
  function add(z,p,s,v,c,t,g){(c==='g'?ok:z==='no'?no:bad).push('<tr><td class="nw"><b>'+p+'</b></td><td>'+s+'</td><td>'+v+'</td><td>'+P(c,t)+'</td><td>'+go(g)+'</td></tr>');}
  if(b&&b.n){var c=b.av<2||b.z/b.n>0.1?'r':b.z?'o':'g';add('',"블로그",'직접 찍은 사진을 앞쪽에 넣는다',b.n+'편 평균 '+b.av+'장 · 한 장도 없는 글 '+b.z+'편',c,c==='g'?'정상':c==='o'?'일부 부족':'미달','미디어 관리');}
  var L=['인스타','쓰레드','유튜브','티스토리'].filter(function(k){return R[k]&&R[k].a;}),a=0,s=0,w=0;L.forEach(function(k){a+=R[k].a;s+=R[k].s;});(B.reply||[]).forEach(function(x){w+=x.w||0;});
  if(a)add('','댓글 답하기','댓글은 그날 답한다','그날 답한 것 '+L.map(function(k){return k+' '+R[k].s+'/'+R[k].a;}).join(' · ')+(w?' · 아직 안 한 답 '+w+'건':''),s/a>=0.8&&!w?'g':'o',s/a>=0.8&&!w?'정상':Math.round(s/a*100)+'%','고객소통');
  if(B.yt&&B.yt.n)add('','유튜브 쇼츠','관련 동영상으로 롱폼을 연결한다',B.yt.n+'편 중 '+B.yt.l+'편 연결 기록 있음',B.yt.l<B.yt.n?'o':'g',B.yt.l<B.yt.n?(B.yt.n-B.yt.l)+'편 확인':'정상','유튜브 운영');
  var X=(B.sns||[]).filter(function(x){return x['플랫폼']!=='틱톡';}),n=0,nb=0,ov=0;X.forEach(function(x){n+=x.n;nb+=x.nb;ov+=(x.h5||0)+(x.t5||0);});
  if(n){var ck=n-nb,few=nb>n*0.1;add(few?'no':'','SNS 문안','해시태그 5개 이하 · 쓰레드 500자 이내','올린 게시물 '+n+'건 중 '+ck+'건 대조 · 넘긴 것 '+ov+'건'+(nb?' · 문안 없는 '+nb+'건은 못 잼':''),ov?'r':few?'o':'g',ov?ov+'건 넘김':few?'일부 못 잼':'정상','SNS 운영');}
  var Y=B.sns||[],lk=Y.filter(function(x){return x.m<x.n*0.9;});if(Y.length)add(lk.length?'no':'','SNS 조회 기록','올린 것은 모두 성과로 판단한다',Y.map(function(x){return x['플랫폼']+' '+x.m+'/'+x.n;}).join(' · '),lk.length?'o':'g',lk.length?lk.map(function(x){return x['플랫폼'];}).join('·')+' 부족':'정상','SNS 운영');
  if(B.fbp)add('no','대표 개인 페북','성과로 판단한다','올린 '+B.fbp+'건 · 메타가 개인 프로필 조회수를 내주지 않음 → 대표 계정은 인스타·쓰레드로 판단','','잴 수 없음','SNS 운영');
  var N={place:'플레이스',kakao:'카카오',gbp:'구글',karrot:'당근'},K=Object.keys(N),lw=K.filter(function(k){return !C[k]||C[k].w<4;});
  add('','채널 소식 4곳','소식을 매주 이어 간다',K.map(function(k){return N[k]+' '+(C[k]?C[k].n:0)+'장';}).join(' · '),lw.length?'o':'g',lw.length?lw.map(function(k){return N[k];}).join('·')+' 빠진 주':'정상','채널 소식');
  var T=(B.algo||[]).filter(function(x){return x.p==='티스토리';})[0],m=T&&String(T.k||'').match(/[^·=]*진행 중[^·.]*/);
  if(T)ok.push('<tr><td class="nw"><b>티스토리(구글)</b></td><td>구글 순위 개편 중에는 원인을 단정하지 않는다</td><td>'+(m?E(m[0].trim()):'진행 중인 개편 기록 없음 · '+md(T.c)+' 확인')+'</td><td>'+P(m?'b':'g',m?'판정 보류':'판정 가능')+'</td><td>'+go('순위·클릭 진단')+'</td></tr>');
  function g(t,x){return x.length?'<tr class="gr"><td colspan="5">'+t+'</td></tr>'+x.join(''):'';}
  return {bad:bad.length,no:no.length,h:g('안 지켜지고 있는 것',bad)+g('잴 수 없는 것 — 기록부터 채워야 함',no)+g('지켜지고 있는 것',ok)};
}
function sigRow(x){var v=x.us||'';return '<tr><td class="nw">'+md(x.d)+'</td><td class="nw">'+E(x.p)+'</td><td class="t"><a href="'+U(x.u)+'" target="_blank" rel="noopener">'+E(x.t)+'</a>'+(x.x&&/[가-힣]/.test(x.x)?'<div class="m">'+E(x.x.replace(/\s+/g,' ').slice(0,90))+(x.x.length>90?'…':'')+'</div>':'')+'</td><td class="t">'+(v?E(v.slice(0,110))+(v.length>110?'<details><summary class="m">더 보기</summary>'+E(v.slice(110))+'</details>':''):'<span class="m">아직 판단 전</span>')+'</td><td class="nw"><button class="bt" data-std="sig" data-id="'+E(x.id)+'" data-v="반영">반영</button> <button class="bt" data-std="sig" data-id="'+E(x.id)+'" data-v="해당 없음">해당 없음</button></td></tr>';}
function fold(t,s,h,id){return '<details class="rpst-fold"'+(id?' id="'+id+'"':'')+'><summary>'+t+' <span class="m">'+s+'</span></summary>'+h+'</details>';}
function draw(){
  var h=$('rpstd');if(!h)return;var A=B.algo||[],today=String(new Date(Date.now()+324e5).toISOString()).slice(0,10),ov=A.filter(function(x){return x.on&&x.due<today;}),dm=A.filter(function(x){return x.on;}).map(function(x){return x.due;}).sort()[0],nx=A.filter(function(x){return x.on&&x.due===dm;}).map(function(x){return x.p;});
  var S=B.sig||[],a1=S.filter(function(x){return x.us&&x.us.indexOf('해당 없음')!==0;}),a2=S.filter(function(x){return a1.indexOf(x)<0;}),R=rows(),K=B.skill||{},bk=K.bad||[];
  var hs=['날짜','어디서','무엇이 바뀌었나','우리에게','결정'];
  h.innerHTML='<div class="hd"><div><h2>📐 기준·알고리즘</h2><div class="m" style="margin:0">플랫폼 기준마다 우리 숫자를 붙이고, 안 되는 것부터 봅니다 · 최근 '+B.days+'일</div></div><button class="bt" data-std="re">🔄 새로고침</button></div>'
   +'<div class="k">'+card(ov.length?'r':'g','기준 재확인 기한',ov.length?ov.length+'곳 지남':A.length+'곳 모두 정상',ov.length?ov.map(function(x){return E(x.p);}).join(' · '):'가장 빠른 기한 '+md(dm)+' ('+nx.map(E).join(' · ')+')')
   +card(a1.length?'o':'g','확인할 변경 소식',a1.length+'건',S.length?'해당 없거나 판단 전 '+a2.length+'건 · 날짜 없는 안내문 '+B.doc+'건은 아래 접어 둠':'새 소식 없음')
   +card(R.bad?'r':'g','기준대로 안 되는 것',R.bad+'가지',R.no?'기록이 없어 잴 수 없는 것 '+R.no+'가지':'모두 잴 수 있음')
   +card(bk.length?'r':'g','스킬 버전',bk.length?bk.length+'종 다름':'모두 맞음',(K.n||0)+'종 · '+(K.chk?md(K.chk)+'에 계정과 대조':'대조 기록 없음'))+'</div>'
   +H('기준과 우리 실제','고칠 화면으로 바로 갑니다')+tbl(['무엇','지켜야 할 기준','우리 실제','판정','고치는 곳'],R.h)
   +H('확인할 변경 소식','우리 일과 관련 있다고 판단된 것 · 플랫폼 공식 안내와 관련 보도')+tbl(hs,a1.map(sigRow).join('')||'<tr><td colspan="5">확인할 소식이 없습니다</td></tr>')
   +(bk.length?H('스킬 버전 맞추기','계정에 설치된 판과 대장이 다른 것')+tbl(['스킬','대장','계정'],bk.map(function(x){return '<tr><td>'+E(x.s)+'</td><td>'+E(x.r)+'</td><td>'+E(x.a)+'</td></tr>';}).join('')):'')
   +fold('해당 없거나 아직 판단 전인 소식',a2.length+'건',tbl(hs,a2.map(sigRow).join('')||'<tr><td colspan="5">없습니다</td></tr>'))
   +fold('플랫폼 '+A.length+'곳 전체 기준','무엇이 바뀌었고 우리는 어떻게 하는지',tbl(['플랫폼','바뀐 것','우리가 할 일','확인일'],A.map(function(x){var r=String(x.r||'').split(/[\s,|]+/)[0];return '<tr><td class="nw"><b>'+E(x.p)+'</b>'+(x.on?'':' '+P('','꺼짐'))+'</td><td class="t wr">'+E(String(x.k||'').replace(/^\[[^\]]*\]\s*/,''))+'</td><td class="t wr">'+E(x.s||'—')+(x.g?'<details><summary class="m">규격</summary>'+E(x.g)+'</details>':'')+'</td><td class="nw">'+md(x.c)+'<div class="m">다음 '+md(x.due)+'</div>'+(r?'<a href="'+U(r)+'" target="_blank" rel="noopener">원문</a>':'')+'</td></tr>';}).join('')))
   +fold('지난 소식·안내문',(B.past||[]).length+'건',tbl(['날짜','어디서','제목','상태'],(B.past||[]).map(function(x){return '<tr><td class="nw">'+md(x.d)+'</td><td class="nw">'+E(x.p)+'</td><td><a href="'+U(x.u)+'" target="_blank" rel="noopener">'+E(x.t)+'</a></td><td>'+P(x.s==='반영'?'g':'',E(x.s))+'</td></tr>';}).join('')))
   +fold('편성 연결 규칙','한 편성이 바뀌면 따라 바뀌는 칸','','rpst-link')
   +'<div style="margin-top:12px"><button class="bt" data-std="old">작성 가이드·옛 화면 열기</button></div>';
  $('t6').classList.add('rpst-on');link(0);
}
function link(n){var b=$('pc-rules'),f=$('rpst-link');if(b&&f){if(b.parentNode!==f)f.appendChild(b);b.classList.remove('mv2-strip');}else if(n<12)setTimeout(function(){link(n+1);},500);}
function keep(){var b=$('pc-rules'),p=$('t6');if(b&&p&&b.closest('#rpst-link')){b.classList.add('mv2-strip');p.appendChild(b);}}
function load(){css();var p=$('t6');if(!p)return Promise.resolve();var h=$('rpstd');if(!h){h=document.createElement('div');h.id='rpstd';h.className='rps mv2-strip';p.insertBefore(h,p.firstChild);h.innerHTML='<div class="m">불러오는 중…</div>';}
  return sb.rpc('rpc_standards_board').then(function(r){if(r.error)throw r.error;keep();B=r.data;draw();}).catch(function(e){keep();p.classList.remove('rpst-on');h.innerHTML='<div class="err">기준 화면을 불러오지 못했습니다 — '+E(e.message||e)+' <button class="bt" data-std="re">다시</button></div>';});}
document.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('[data-std]');if(!b)return;var k=b.getAttribute('data-std'),v=b.getAttribute('data-v');
  if(k==='re')load();
  else if(k==='go'){var n=[].slice.call(document.querySelectorAll('.nav-item')).filter(function(x){return x.offsetParent&&x.textContent.replace(/\s/g,'').indexOf(v.replace(/\s/g,''))>=0;})[0];if(n){n.click();window.scrollTo(0,0);}}
  else if(k==='old'){var p=$('t6');keep();p.classList.add('showorig');var x=$('rpst-back');if(!x){x=document.createElement('button');x.id='rpst-back';x.className='btn mv2-strip';x.textContent='← 기준·알고리즘 새 화면으로';x.onclick=function(){p.classList.remove('showorig');x.remove();load();};p.insertBefore(x,p.firstChild);}window.scrollTo(0,0);if(window.__algoOrig)try{window.__algoOrig();}catch(e){}}
  else if(k==='sig'){b.disabled=true;sb.from('mk_algo_signals').update({상태:v,처리일:new Date(Date.now()+324e5).toISOString().slice(0,10)}).eq('id',b.getAttribute('data-id')).select('id').then(function(r){if(r.error||!r.data||!r.data.length){alert('저장하지 못했습니다'+(r.error?': '+r.error.message:''));b.disabled=false;}else load();});}
});
var st=window.switchTab;if(typeof st==='function')window.switchTab=function(id){var r=st.apply(this,arguments);if(id==='t6')setTimeout(load,40);return r;};
var t6=$('t6');if(t6&&t6.classList.contains('active'))load();
})();
