/* rp-materials.js v1.0 · 2026-12-25 SYS (대표 「권장 진행해」 00:02 · 시안 F)
   만들기 4화면(초안 보관소 · 포트폴리오 · 사실관계DB · 미디어 관리)을 「재료 준비표」 하나로 잇는다.
   원천 = rpc_material_board(아직 초안이 없는 편성 글 × 실사례·사실·현장 사진) — 읽기만 · 기존 표는 고치지 않는다
   묶음별 찾는 낱말 = DB 함수 fn_material_rules
   롤백 = marketing.html 의 이 스크립트 한 줄 제거
   v1.1 · 2026-12-28 P5-A (대표 「권장 진행해」 12:16) — 초안 보관소 목록에 승인 시험 결과(승인 가능 · 승인 막힘 N곳)와 새로 넣을 사진 표시 · 사진 기준을 세 블로그 모두 10장으로
   v1.2 · 2026-12-30 SYS (대표 「권장 진행해」 17:02) — 초안 보관소 목록에 「📋 복사 날짜 · 🔍 발행 글 사진 대조」 배지(window._caBadge · rpc_draft_copy_flags · marketing.html v1.96.1 RP-COPYALL 3단계) · v1.3 같은 날 — 목록 적재 뒤 _caFlagsLoad 호출(배지 데이터) · v1.4 배지를 키워드 줄(.m)에 — .mo 는 모바일 전용이라 PC에서 안 보였다 */
(function(){
if(window.RP_MATERIALS)return;window.RP_MATERIALS='1.4';
var B=null,BAT=0,BP=null,W='일월화수목금토';
function E(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function N(v){return Number(v||0).toLocaleString('ko-KR');}
function $(i){return document.getElementById(i);}
function kst(){return new Date(Date.now()+9*36e5).toISOString().slice(0,10);}
function day(x){if(!x)return '';x=String(x);return x.length>10?new Date(new Date(x).getTime()+9*36e5).toISOString().slice(0,10):x;}
function md(x){x=day(x);if(!x)return '—';var d=new Date(x+'T00:00:00Z');return (d.getUTCMonth()+1)+'/'+d.getUTCDate()+'('+W[d.getUTCDay()]+')';}
function P(c,t){return '<i class="p '+c+'">'+t+'</i>';}
function card(c,a,b,d){return '<div class="c '+c+'"><small>'+a+'</small><b>'+b+'</b><small>'+d+'</small></div>';}
function tbl(h,r,foot){return '<div class="tw"><table><thead><tr>'+h.map(function(x){return '<th>'+x+'</th>';}).join('')+'</tr></thead><tbody>'+r+'</tbody></table></div>'+(foot?'<div class="m">'+foot+'</div>':'');}
function RE(s){try{return new RegExp(s,'i');}catch(e){return /$^/;}}
async function all(q){var o=[],i=0;for(;;){var r=await q().range(i,i+999);if(r.error)throw r.error;o=o.concat(r.data||[]);if((r.data||[]).length<1000)return o;i+=1000;}}
function board(force){if(!force&&B&&Date.now()-BAT<300000)return Promise.resolve(B);if(BP)return BP;
  BP=sb.rpc('rpc_material_board').then(function(r){BP=null;if(r.error)throw r.error;B=r.data||{rows:[]};BAT=Date.now();return B;},function(e){BP=null;throw e;});return BP;}
function span(){return B&&B.rows.length?md(B.rows[0].f)+' ~ '+md(B.last):'';}
function css(){if($('rpm-css'))return;var s=document.createElement('style');s.id='rpm-css';s.textContent=
 '.rpm{color:#1e293b;font-size:14px;line-height:1.55;margin-bottom:14px}.rpm .k{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px;margin-bottom:12px}.rpm .c{background:#fff;border:1px solid #e2e8f0;border-left:5px solid #94a3b8;border-radius:12px;padding:12px 15px}.rpm .c b{display:block;font-size:22px;line-height:1.35;margin:2px 0}.rpm .c small{display:block;font-size:13px;color:#475569}.rpm .c.r{border-left-color:#dc2626}.rpm .c.o{border-left-color:#d97706}.rpm .c.g{border-left-color:#16a34a}.rpm .c.b{border-left-color:#2563eb}'
 +'.rpm .tw{overflow-x:auto;background:#fff;border:1px solid #e2e8f0;border-radius:12px}.rpm table{width:100%;border-collapse:collapse;font-size:14px}.rpm th{background:#f8fafc;text-align:left;padding:9px 12px;font-size:13px;color:#475569;white-space:nowrap}.rpm td{padding:9px 12px;border-top:1px solid #f1f5f9;vertical-align:middle}.rpm tr.g td{background:#eef2ff;font-weight:700;color:#3730a3}.rpm tr.go{cursor:pointer}.rpm tr.go:hover td{background:#f8fafc}.rpm tr.on td{background:#eff6ff}.rpm td.t{min-width:220px}'
 +'.rpm .p{display:inline-block;font-style:normal;border-radius:20px;padding:2px 10px;font-size:13px;font-weight:700;white-space:nowrap;background:#e2e8f0;color:#475569}.rpm .p.r{background:#fee2e2;color:#b91c1c}.rpm .p.o{background:#ffedd5;color:#b45309}.rpm .p.g{background:#dcfce7;color:#15803d}.rpm .p.b{background:#dbeafe;color:#1d4ed8}.rpm .m{color:#64748b;font-size:13px;margin-top:6px}.rpm h3{font-size:16px;font-weight:700;margin:16px 0 8px}.rpm h3 span{font-size:13px;font-weight:500;color:#64748b;margin-left:6px}.rpm .err{color:#b91c1c}.rpm .nw{white-space:nowrap}.rpm .am{color:#b45309;font-size:13px;font-weight:700;margin-top:2px;white-space:nowrap}.rpm .mo{display:none}@media(max-width:760px){.rpm .mo{display:block;margin-top:4px}}';document.head.appendChild(s);}
function host(id,before){css();var h=$(id);if(!h&&before){h=document.createElement('div');h.id=id;h.className='rpm';before.parentNode.insertBefore(h,before);}return h;}
function fail(h,e){if(h)h.innerHTML='<div class="err">자료를 불러오지 못했습니다: '+E(e.message||e)+'</div>';}
function sub(tab,t){var p=document.querySelector('#'+tab+' h2+p');if(p&&p.textContent!==t)p.textContent=t;}

/* ───── 1. 초안 보관소 ───── */
var DV='open',DP=1,DM={},HASPF=false,DERR=null;
var SN={draft:['승인 대기','o'],approved:['승인됨','g'],published:['발행','b'],rejected:['반려','r']};
window.loadDrafts=async function(){
  var bx=$('drafts-board');if(bx&&!(window.allDrafts||[]).length)bx.innerHTML='<div class="loading" style="padding:30px;text-align:center">로딩 중...</div>';
  sub('t2','승인할 글부터, 재료가 갖춰졌는지까지 한 줄에 봅니다');
  try{
    var L=await all(function(){return sb.from('mk_blog_drafts').select('id,채널,핵심키워드,제목,자가검증_점수,상태,생성일,발행일,발행_url,거절_사유,글자수_네이버,글자수_티스토리,슬롯유형,슬롯_id,리라이트_원본url').or('슬롯유형.is.null,슬롯유형.neq.리라이트').order('발행일',{ascending:false,nullsFirst:false}).order('id');});
    allDrafts=L;window.allDrafts=L;await meta(L.filter(isOpen));DERR=null;
  }catch(e){DERR=e;}
  dKpi();window.filterDrafts(DV);window._draftFlagsLoad();if(window._caFlagsLoad)window._caFlagsLoad();/* v1.3 복사·대조 배지 */
  try{var m=await all(function(){return sb.from('mk_blog_drafts').select('id,슬롯_id').not('슬롯_id','is',null).order('수정일',{ascending:false}).order('id');}),mp={};m.forEach(function(d){if(!mp[d.슬롯_id])mp[d.슬롯_id]=d.id;});window._draftBySlot=mp;}catch(e){}
};
function isOpen(r){return r.상태==='draft'||r.상태==='approved';}
async function meta(op){
  DM={};if(!op.length)return;var ids=op.map(function(r){return r.id;}),sl=op.map(function(r){return r.슬롯_id;}).filter(Boolean);
  var F='id,자산종류,배정_초안_id,배정_슬롯_id,g:모자이크_판정->>가용등급';
  var r=await Promise.all([sb.from('mk_blog_drafts').select('id,이미지프롬프트,gk:품질지표->gatekeeper').in('id',ids),sb.from('mk_photo_assets').select(F).in('배정_초안_id',ids),sb.from('mk_photo_assets').select(F).in('배정_슬롯_id',sl)]);
  r.forEach(function(x){if(x.error)throw x.error;});
  (r[0].data||[]).forEach(function(x){var g=x.gk||{};DM[x.id]={ai:Array.isArray(x.이미지프롬프트)?x.이미지프롬프트.length:null,f:(g.fails||[]).length,w:(g.warns||[]).length,ck:!!x.gk,ph:{},co:{},pf:[]};});
  var bs={};op.forEach(function(d){if(d.슬롯_id)bs[d.슬롯_id]=d.id;});
  (r[1].data||[]).concat(r[2].data||[]).forEach(function(a){var m=DM[a.배정_초안_id]||DM[bs[a.배정_슬롯_id]];if(!m||a.g==='불가'||a.g==='재처리필요')return;if(a.자산종류==='사진')m.ph[a.id]=1;else if(a.자산종류==='콜라주')m.co[a.id]=1;});
  HASPF=false;try{var u=await sb.from('mk_portfolio_usage').select('draft_id,mk_portfolio(사례명)').in('draft_id',ids);if(!u.error&&(u.data||[]).length){HASPF=true;u.data.forEach(function(x){if(DM[x.draft_id]&&x.mk_portfolio)DM[x.draft_id].pf.push(x.mk_portfolio.사례명);});}}catch(e){}
}
/* 승인 시험 결과·남은 사진 = rpc_draft_board_flags (실제로 승인해 보고 바로 되돌린 결과 · 글 상태는 그대로) */
window._draftFlagsLoad=async function(){try{var r=await sb.rpc('rpc_draft_board_flags');if(r.error)throw r.error;window._draftFlags=r.data||{};dKpi();window.renderDrafts();}catch(e){console.warn('draft flags',e);}};
function fl(r){return (window._draftFlags||{})[r.id]||{};}
/* 세 블로그 모두 사진 10장 — 현장 사진을 먼저 넣고 모자란 만큼만 AI(4~8장). 실사례 글(AI 0장)은 현장 사진만이라 4장부터는 빨강으로 세지 않는다. */
function im(r){var m=DM[r.id]||{ph:{},co:{}},ph=Object.keys(m.ph).length,co=Object.keys(m.co).length,n=ph+co,tt=n+(m.ai||0),st=m.ai==null?'':tt>=10?'ok':m.ai===0&&n>=4?'few':'short';return {m:m,ph:ph,co:co,n:n,tt:tt,st:st};}
function dKpi(){
  var h=host('rpm-t2',$('draft-filters'));if(!h)return;if(DERR)return fail(h,DERR);
  var L=window.allDrafts||[],op=L.filter(isOpen),t=kst(),w=op.filter(function(r){return r.상태==='draft';}),by={};
  op.forEach(function(r){var d=day(r.발행일);if(d>=t)(by[d]=by[d]||[]).push(r);});var ds=Object.keys(by).sort(),nx=ds[0],o='';
  if(nx){var a=by[nx],ok=a.filter(function(r){return r.상태==='approved';}).length,bad=0;a.forEach(function(r){bad+=(DM[r.id]||{}).f||0;});o+=card(ok===a.length&&!bad?'g':'o','다음 발행 '+md(nx),ok===a.length?a.length+'편 준비 끝':a.length+'편 중 '+ok+'편 승인','검사 막힘 '+bad+'건');}
  else o+=card('r','다음 발행','준비된 글 없음','승인됐거나 기다리는 초안이 없습니다');
  var wb={};w.forEach(function(r){var d=day(r.발행일);wb[d]=(wb[d]||0)+1;});
  var bk=w.filter(function(r){return fl(r).가능===false;}).length;
  o+=card(bk?'r':w.length?'b':'g','승인 기다리는 초안',w.length+'편',(bk?'승인 막힘 '+bk+'편 · ':'')+(Object.keys(wb).sort().slice(0,4).map(function(d){return md(d)+' '+wb[d]+'편';}).join(' · ')||'없음'));
  var sh=op.filter(function(r){return im(r).st==='short';}).length,nl=op.filter(function(r){return fl(r).남은사진>0;}).length;
  o+=card(sh?'r':nl?'o':'g','사진 10장이 안 되는 글',sh+'편',nl?'넣을 사진이 남은 글 '+nl+'편':'세 블로그 모두 10장 · 현장 사진 먼저');
  o+='<div class="c o" id="rpm-next"><small>다음 집필</small><b>…</b><small></small></div>';
  h.innerHTML='<div class="k" style="margin:0">'+o+'</div>';
  board().then(function(b){var e=$('rpm-next');if(!e)return;if(!b.rows.length){e.innerHTML='<small>다음 집필</small><b>없음</b><small>편성된 글은 모두 초안이 있습니다</small>';return;}
    var f=b.rows[0].f,x=b.rows.filter(function(r){return r.f===f;});e.innerHTML='<small>다음 집필</small><b>'+md(f)+'</b><small>'+x.map(function(r){return E(r.g);}).join(' · ')+' · 이후 모두 '+N(b.pairs)+'쌍</small>';}).catch(function(){});
  var c=function(s){return L.filter(function(r){return r.상태===s;}).length;},fb=$('draft-filters');
  if(fb)fb.innerHTML=[['open','발행일 순 '+op.length],['draft','승인 대기 '+w.length],['approved','승인됨 '+c('approved')],['published','발행 '+c('published')],['rejected','반려 '+c('rejected')]].map(function(x){return '<button class="filter-btn'+(DV===x[0]?' active':'')+'" data-v="'+x[0]+'" onclick="filterDrafts(\''+x[0]+'\',this)">'+x[1]+'</button>';}).join('');
}
window.filterDrafts=function(v){DV=v==='all'?'open':v;DP=1;window._draftFilter=DV;document.querySelectorAll('#draft-filters .filter-btn').forEach(function(b){b.classList.toggle('active',b.getAttribute('data-v')===DV);});window.renderDrafts();};
window.gotoDraftPage=function(n){DP=n;window.renderDrafts();};
window.renderDrafts=function(){
  var bx=$('drafts-board'),pg=$('drafts-pager');if(!bx)return;css();bx.style.display='';if(pg)pg.style.display='';
  if(DERR){bx.innerHTML='<div class="rpm err" style="padding:20px">'+E(DERR.message||DERR)+'</div>';return;}
  var L=(window.allDrafts||[]).filter(function(r){return DV==='open'?isOpen(r):r.상태===DV;}),o='',full=DV==='open'||DV==='draft'||DV==='approved';
  window._draftView=L;if(!L.length){bx.innerHTML='<div style="text-align:center;padding:40px;color:#94a3b8">해당하는 초안이 없습니다</div>';if(pg)pg.innerHTML='';return;}
  if(full){
    L=L.slice().sort(function(a,b){return day(a.발행일).localeCompare(day(b.발행일))||String(a.채널).localeCompare(String(b.채널));});var last='',cs=HASPF?7:6;
    L.forEach(function(r){var d=day(r.발행일),x=im(r),m=x.m,s=SN[r.상태],g=fl(r),pn=g.남은사진>0?(r.상태==='approved'?'새로 넣을 사진 ':'남은 사진 ')+g.남은사진+'장':'';
      if(r.상태==='draft'&&g.가능!=null)s=g.가능?['승인 가능','g']:['승인 막힘 '+g.막힘수+'곳','r'];
      if(d!==last){last=d;o+='<tr class="g"><td colspan="'+cs+'">'+md(d)+' — '+L.filter(function(q){return day(q.발행일)===d;}).length+'편</td></tr>';}
      var ph=(x.ph?'사진 '+x.ph:'')+(x.ph&&x.co?' + ':'')+(x.co?'콜라주 '+x.co:'')||'0장',ai=m.ai==null?'—':m.ai+'장';
      o+='<tr class="go" onclick="openDraftReader(\''+r.id+'\')"><td>'+P('b',E(r.채널||'-'))+'</td><td class="t"><b>'+E(r.제목||'-')+'</b><div class="m" style="margin:0">'+E(r.핵심키워드||'')+(window._caBadge?' '+window._caBadge(r.id):'')+'</div><div class="mo">'+P(s[1],s[0])+(pn?' <span class="am">'+pn+'</span>':'')+(window._caBadge?' '+window._caBadge(r.id):'')+'</div></td>'
       +(HASPF?'<td>'+(m.pf&&m.pf.length?E(m.pf[0].slice(0,22))+(m.pf.length>1?' 외 '+(m.pf.length-1):''):'<span class="m">—</span>')+'</td>':'')
       +'<td>'+(x.st?P(x.st==='short'?'r':x.st==='few'?'o':'g',ph):'<span class="nw">'+ph+'</span>')+'</td><td class="nw">'+ai+(x.st?' <span class="m">모두 '+x.tt+'장</span>':'')+'</td><td class="nw">'+(m.ck?(m.f?P('r','막힘 '+m.f):'막힘 0')+' · 참고 '+m.w:'검사 전')+'</td><td>'+P(s[1],s[0])+(pn?'<div class="am">'+pn+'</div>':'')+'</td></tr>';});
    bx.innerHTML='<div class="rpm" style="margin:0">'+tbl(['채널','제목'].concat(HASPF?['실사례']:[],['현장 사진','AI','검사','상태']),o)+'</div>';if(pg)pg.innerHTML='<span style="font-size:13px;color:#64748b">줄을 누르면 아래에 글이 열립니다</span>';
  }else{
    var per=20,n=Math.max(1,Math.ceil(L.length/per));if(DP>n)DP=1;
    L.slice((DP-1)*per,DP*per).forEach(function(r){o+='<tr class="go" onclick="openDraftReader(\''+r.id+'\')"><td class="nw">'+E(day(r.발행일||r.생성일).slice(2))+'</td><td>'+P('b',E(r.채널||'-'))+'</td><td class="t"><b>'+E(r.제목||'-')+'</b><div class="m" style="margin:0">'+E(r.핵심키워드||'')+(window._caBadge?' '+window._caBadge(r.id):'')+'</div></td><td>'+(DV==='rejected'?E(String(r.거절_사유||'').slice(0,60)):/^https?:/.test(r.발행_url||'')?'<a href="'+E(r.발행_url)+'" target="_blank" rel="noopener" onclick="event.stopPropagation()" style="color:#1d4ed8;text-decoration:none">글 보기</a>':'<span class="m">주소 없음</span>')+'</td></tr>';});
    bx.innerHTML='<div class="rpm" style="margin:0">'+tbl(['발행일','채널','제목',DV==='rejected'?'반려 사유':'글'],o)+'</div>';if(pg)pg.innerHTML=pagerHTML(DP,n,L.length,'gotoDraftPage');
  }
};

/* ───── 2. 포트폴리오 ───── */
var PV='need',PG=null,PPG=1,SIDE=['마케팅교육','대표이력','심사평가'];
function tx(r){return [r.사례명,r.세부유형,(r.키워드||[]).join(' ')].join(' ');}
function match(r,b){if(b.dept.split(',').indexOf(r.사업부)<0)return false;var q=RE(b.cre);return q.test(tx(r))||(/^(관광·투어|역사·답사·시찰)$/.test(b.g)&&q.test(r.사례내용||''));}
function rest(r){return !r.최근사용일||(new Date(kst())-new Date(r.최근사용일))/864e5>30;}
window.loadPortfolio=async function(){
  try{var L=await all(function(){return sb.from('mk_portfolio').select('*').order('생성일',{ascending:false}).order('id');});allPort=L;}catch(e){showToast('포트폴리오 로드 실패: '+(e.message||e));return;}
  sub('t10','다음 글에 쓸 실사례를 고르는 곳 — 안 쓴 사례와 너무 자주 쓴 사례를 같이 봅니다');
  window.renderPortKpi();window.renderPort();board().then(function(){window.renderPortKpi();window.renderPort();}).catch(function(e){if(PV==='need')fail($('port-board'),e);});
};
window.renderPortKpi=function(){
  var k=$('port-kpi');if(!k)return;css();k.className='rpm';k.style.display='block';
  var A=allPort.filter(function(r){return r.활성!==false;}),M=A.filter(function(r){return SIDE.indexOf(r.사업부)<0;}),c=function(b,L){return (L||M).filter(function(r){return r.사업부===b;}).length;},Z=M.filter(function(r){return !r.사용횟수;}),T=M.slice().sort(function(a,b){return (b.사용횟수||0)-(a.사용횟수||0);}).filter(function(r){return r.사용횟수>=20;}),no=B?B.rows.filter(function(r){return !r.cases;}):null;
  k.innerHTML='<div class="k" style="margin:0">'+card('b','쓸 수 있는 실사례',N(M.length)+'건','국내여행 '+c('국내여행')+' · 행사 '+c('행사이벤트')+' · 마케팅 대행 '+c('온라인마케팅'))
   +card(Z.length?'r':'g','한 번도 안 쓴 사례',N(Z.length)+'건','행사 '+c('행사이벤트',Z)+' · 마케팅 대행 '+c('온라인마케팅',Z)+' · 국내여행 '+c('국내여행',Z))
   +card(T.length?'o':'g','20번 넘게 쓴 사례',T.length+'건',T.slice(0,3).map(function(r){return E(r.사례명.slice(0,14))+' '+r.사용횟수+'번';}).join(' · ')||'없음')
   +card(no&&no.length?'r':'g','맞는 사례가 없는 글감',no?no.length+'묶음':'…',no?no.map(function(r){return E(r.g);}).join(' · ')||'모두 있음':'')+'</div>';
  var f=$('port-filters'),q=$('port-q');if(f){f.querySelectorAll('.filter-btn').forEach(function(b){b.remove();});var h=document.createElement('span');h.style.display='contents';
    var L=[['need','앞으로 쓸 글에 맞는 사례'],['국내여행','국내여행 '+c('국내여행')],['행사이벤트','행사 '+c('행사이벤트')],['온라인마케팅','마케팅 대행 '+c('온라인마케팅')],['zero','안 쓴 사례 '+Z.length],['side','따로 보관 '+(A.length-M.length)+' (교육·이력·심사)']];
    L.forEach(function(x){var b=document.createElement('button');b.className='filter-btn'+(PV===x[0]?' active':'');b.textContent=x[1];b.onclick=function(){PV=x[0];PG=null;PPG=1;window.renderPortKpi();window.renderPort();};f.insertBefore(b,q);});if(q)q.oninput=function(){PPG=1;window.renderPort();};}
};
window.portFilter=function(v){PV=v==='all'?'need':v;PG=null;PPG=1;window.renderPortKpi();window.renderPort();};
window.gotoPortPage=function(n){PPG=n;window.renderPort();};
function pRows(L){return L.map(function(r){var n=r.사용횟수||0;return '<tr class="go" onclick="openPortModal(\''+r.id+'\')"><td>'+P('b',E(r.사업부==='온라인마케팅'?'마케팅 대행':r.사업부==='행사이벤트'?'행사':r.사업부))+'</td><td class="t"><b>'+E(r.사례명)+'</b><div class="m" style="margin:0">'+(E(String(r.사례내용||'').slice(0,80))||'<span style="color:#b45309">내용을 채워 주세요</span>')+'</div></td><td class="nw">'+(r.연도||'—')+'</td><td>'+(n?P(n>=20?'o':'',n+'번'):P('g','안 씀'))+'</td><td class="nw">'+(r.최근사용일?md(r.최근사용일):'—')+'</td></tr>';}).join('');}
var PH=['사업부','실사례','연도','쓴 횟수','마지막 사용'];
window.renderPort=function(){
  var bx=$('port-board'),pg=$('port-pager');if(!bx)return;css();bx.classList.add('rpm');
  var A=allPort.filter(function(r){return r.활성!==false;}),q=(($('port-q')||{}).value||'').trim(),per=20;
  if(PV==='need'&&!q){if(pg)pg.innerHTML='';if(!B){bx.innerHTML='<div class="m" style="padding:20px">불러오는 중…</div>';return;}
    var o='';B.rows.slice().sort(function(a,b){var s=function(x){return !x.cases?0:!x.fresh?1:2;};return s(a)-s(b)||a.f.localeCompare(b.f);}).forEach(function(r){
      o+='<tr class="go'+(PG===r.g?' on':'')+'" data-g="'+E(r.g)+'"><td><b>'+E(r.g)+'</b><div class="m" style="margin:0">'+E(r.kw)+'</div></td><td class="nw">'+md(r.f)+'</td><td>'+P(r.cases?'b':'r',N(r.cases)+'건')+'</td><td>'+P(r.fresh?'g':r.cases?'o':'r',N(r.fresh)+'건')+'</td><td>'+(r.norule?'찾는 낱말을 정해야 합니다':!r.cases?'맞는 진행 건을 새로 등록':!r.fresh?'최근에 쓴 것이나 오래된 것뿐 — 사례 보강':PG===r.g?'접기':'사례 보기')+'</td></tr>';
      if(PG===r.g&&!r.norule){var L=A.filter(function(x){return match(x,r);}).sort(function(a,b){return (rest(b)-rest(a))||((b.연도||0)-(a.연도||0))||((a.사용횟수||0)-(b.사용횟수||0));}).slice(0,12);o+='<tr><td colspan="5" style="background:#f8fafc">'+(L.length?tbl(PH,pRows(L),'30일 안에 안 쓴 최근 사례부터 '+L.length+'건'):'맞는 사례가 없습니다')+'</td></tr>';}});
    bx.innerHTML=tbl(['글감 묶음','첫 발행','맞는 사례','최근 3년 · 30일 안 안 쓴 것','할 일'],o,'아직 초안이 없는 글 '+N(B.pairs)+'쌍 · '+span()+' · 이름과 분류 글자로 찾은 수라, 고를 때 내용을 한 번 더 봅니다');
    bx.querySelectorAll('tr[data-g]').forEach(function(t){t.onclick=function(){var g=t.getAttribute('data-g');PG=PG===g?null:g;window.renderPort();};});return;}
  var L=q?A.filter(function(r){return (tx(r)+' '+(r.사례내용||'')).toLowerCase().indexOf(q.toLowerCase())>=0;}):A.filter(function(r){return PV==='side'?SIDE.indexOf(r.사업부)>=0:PV==='zero'?SIDE.indexOf(r.사업부)<0&&!r.사용횟수:r.사업부===PV;});
  if(PV==='zero')L=L.slice().sort(function(a,b){return (b.연도||0)-(a.연도||0);});
  var n=Math.max(1,Math.ceil(L.length/per));if(PPG>n)PPG=1;bx.innerHTML=L.length?tbl(PH,pRows(L.slice((PPG-1)*per,PPG*per))):'<div class="m" style="padding:30px;text-align:center">해당하는 사례가 없습니다</div>';if(pg)pg.innerHTML=pagerHTML(PPG,n,L.length,'gotoPortPage');
};

/* ───── 3. 사실관계DB ───── */
var FG=null;
window.loadFacts=async function(){
  var tb=$('fact-board');if(tb&&!allFacts.length)tb.innerHTML='<div class="loading" style="padding:30px;text-align:center">로딩 중...</div>';
  try{allFacts=(await all(function(){return sb.from('mk_blog_facts').select('*').order('카테고리',{ascending:true,nullsFirst:false}).order('최종업데이트',{ascending:false,nullsFirst:false}).order('id');})).filter(function(r){return r.활성!==false;});}catch(e){showToast('사실관계DB 로드 실패: '+(e.message||e));return;}
  sub('t11','다음 글에 넣을 숫자·법·요금을 확인하는 곳 — 기한이 지난 사실은 초안에 자동으로 들어가지 않습니다');
  window.renderFactKpi();window.renderFactCats();window.renderFacts();fNeed();
};
function fx(r){var s=String(r.점검상태||''),d=String(r.만료예정일||'').slice(0,10);return s.indexOf('만료')>=0||(d&&d<kst())?'x':s.indexOf('확인')>=0?'w':'o';}
function ft(r){return [r.항목명,r.세부유형,r.카테고리,r.고정값내용].join(' ');}
function src(L){var c={};L.forEach(function(r){var m=String(r.출처||'').concat(' ',r.고정값내용||'').match(/https?:\/\/([^\/\s\])]+)/),k=m?m[1].replace(/^www\./,''):String(r.출처||'').split(/[·,(]/)[0].trim().slice(0,20);if(k)c[k]=(c[k]||0)+1;});return Object.keys(c).sort(function(a,b){return c[b]-c[a];}).slice(0,2);}
async function fNeed(){
  var h=host('rpm-t11',$('fact-cats'));if(!h)return;try{await board();}catch(e){return fail(h,e);}
  var X=allFacts.filter(function(r){return fx(r)==='x';}),D=allFacts.filter(function(r){var t=ft(r);return /안전관리계획|재해대처계획/.test(t)&&/1,?000\s*명|1천\s*명/.test(t);}),o='';
  B.rows.slice().sort(function(a,b){var s=function(x){return x.ok<10?0:1;};return s(a)-s(b)||(s(a)?b.ex-a.ex:a.f.localeCompare(b.f));}).slice(0,FG==='*'?99:10).forEach(function(r){var L=r.norule?[]:X.filter(function(x){return RE(r.fre).test(ft(x));});
    o+='<tr class="go'+(FG===r.g?' on':'')+'" data-g="'+E(r.g)+'"><td><b>'+E(r.g)+'</b></td><td class="nw">'+md(r.f)+'</td><td>'+P(r.ok?r.ok<10?'o':'g':'r',N(r.ok)+'건')+'</td><td>'+P(r.chk?'':'g',N(r.chk)+'건')+'</td><td>'+P(L.length?'o':'g',L.length+'건')+'</td><td>'+(L.length?E(src(L).join(' · '))||'출처 없음':'—')+'</td></tr>';
    if(FG===r.g&&L.length)o+='<tr><td colspan="6" style="background:#f8fafc">'+tbl(['기한 지난 사실','내용','기한'],L.slice(0,20).map(function(x){return '<tr><td><b>'+E(x.항목명)+'</b></td><td>'+E(String(x.고정값내용||'').slice(0,140))+'</td><td class="nw">'+E(String(x.만료예정일||'—').slice(0,10))+'</td></tr>';}).join(''),L.length>20?'앞 20건만 보입니다':'')+'</td></tr>';});
  h.innerHTML='<div class="k" style="margin-top:4px">'+card(D.length>3?'o':'g','같은 내용이 여러 개',D.length+'건','「1천 명 이상 안전관리·재해대처계획」 · 그중 기한 지남 '+D.filter(function(r){return fx(r)==='x';}).length+'건')+'</div><h3>앞으로 쓸 글에 필요한 사실 <span>쓸 수 있는 사실이 적은 묶음부터 · 줄을 누르면 기한 지난 사실이 열립니다</span></h3>'
   +tbl(['글감 묶음','첫 발행','쓸 수 있음','확인 필요','기한 지남','다시 확인할 곳(기존 출처)'],o,'아직 초안이 없는 글 '+N(B.pairs)+'쌍 · '+span()+(B.rows.length>10?' · <a href="#" data-all style="color:#1d4ed8">'+(FG==='*'?'10묶음만':'전체 '+B.rows.length+'묶음')+' 보기</a>':''))+'<h3>전체 사실 <span>'+N(allFacts.length)+'건</span></h3>';
  h.querySelectorAll('tr[data-g]').forEach(function(t){t.onclick=function(){var g=t.getAttribute('data-g');FG=FG===g?null:g;fNeed();};});var a=h.querySelector('[data-all]');if(a)a.onclick=function(e){e.preventDefault();FG=FG==='*'?null:'*';fNeed();};
}

/* ───── 4. 미디어 관리 ───── */
function mediaTabOn(){
  var bar=$('mv-bar');if(!bar||$('mv-need'))return !!bar;css();
  var b=document.createElement('button');b.className='mv-tab';b.setAttribute('data-k','need');b.textContent='앞으로 쓸 글에 필요한 사진';b.onclick=function(){window.mvTab('need');};bar.insertBefore(b,bar.firstChild);
  var d=document.createElement('div');d.id='mv-need';d.className='rpm';d.innerHTML='<div class="m">불러오는 중…</div>';bar.parentNode.insertBefore(d,bar.nextSibling);
  var o=window.mvTab;window.mvTab=function(k){o(k);d.style.display=k==='need'?'':'none';if(k==='need')mNeed();};window.mvTab('need');return true;
}
async function mNeed(force){
  var h=$('mv-need');if(!h)return;
  try{var r=await Promise.all([board(force),sb.rpc('rpc_media_overview')]);if(r[1].error)throw r[1].error;}catch(e){return fail(h,e);}
  var S=B.rows.filter(function(x){return x.ph<x.need;}),sp=S.reduce(function(a,x){return a+x.pairs;},0),un=B.rows.reduce(function(a,x){return Math.max(a,x.ph_un);},0),mk=(r[1].data.summary||[]).filter(function(x){return x.코드==='온라인마케팅';})[0]||{},cons=B.rows.reduce(function(a,x){return Math.max(a,x.cons);},0),o='';
  B.rows.slice().sort(function(a,b){return (a.ph<a.need?0:1)-(b.ph<b.need?0:1)||a.f.localeCompare(b.f);}).forEach(function(x){var ok=x.ph>=x.need;
    o+='<tr><td><b>'+E(x.g)+'</b>'+(x.pairs>1?' <span class="m">('+x.pairs+'쌍)</span>':'')+'</td><td class="nw">'+md(x.f)+'</td><td class="nw">'+x.need+'장</td><td>'+P(ok?'g':x.ph?'o':'r',N(x.ph)+'장')+(x.ph_un?' <span class="m">얼굴 확인 전 '+N(x.ph_un)+'장</span>':'')+'</td><td>'+(x.norule?'찾는 낱말을 정해야 합니다':ok?'충분':x.dept==='온라인마케팅'?'실제 작업 화면·촬영 장비를 찍어 등록':x.cases?'사례 '+x.cases+'건 있음 — NAS에서 사진 찾기':'단체여행 사진 가운데 고르기')+'</td></tr>';});
  h.innerHTML='<div class="k">'+card(S.length?'r':'g','사진이 모자란 글감',S.length+'묶음 · '+sp+'쌍','전체 '+B.rows.length+'묶음 · '+N(B.pairs)+'쌍 가운데')+card(un?'o':'g','얼굴 확인 전 사진',N(un)+'장','확인·흐림을 마쳐야 글에 쓸 수 있습니다')+card((mk.가용사진||0)<10?'r':'g','마케팅 대행 현장 사진',N(mk.가용사진)+'장','옛 컨설팅 현장 사진 '+N(cons)+'장은 따로 있음')+card('o','장소가 비어 있는 사진',N((r[1].data.warn||{}).장소없음)+'장','지역·장소로 찾을 수 없음')+'</div>'
   +tbl(['글감 묶음','첫 발행','필요','안 쓴 사진','채우는 방법'],o,'아직 초안이 없는 글 · '+span()+' · 필요한 장수 = 블A·블B 한 쌍 4장, 블C 한 쌍 2장 · 폴더와 파일 이름으로 찾은 수입니다');
}
var oi=window.mediaInit;if(oi)window.mediaInit=function(f){mediaTabOn();if(f)mNeed(true);return oi.apply(this,arguments);};
var or=window.mediaRefresh;if(or)window.mediaRefresh=function(){BAT=0;mNeed(true);return or.apply(this,arguments);};
(function boot(n){if(!mediaTabOn()&&n<40)return setTimeout(function(){boot(n+1);},250);
  try{if(typeof sb!=='undefined'){if($('t2').classList.contains('active'))window.loadDrafts();if($('t10').classList.contains('active'))window.loadPortfolio();if($('t11').classList.contains('active'))window.loadFacts();}}catch(e){}})(0);
})();
