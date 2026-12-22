(function(){
if(window.RP_STATS_V3)return; window.RP_STATS_V3='3.1';
/* RP-STATS v3 (2026-12-22 대표 승인): 목표 대비·견적·계약 카드 · 주별 매체 · 매체별 방문→문의→견적→계약 · 도착 페이지 · 직접 접속 속 내용 · 네이버 검색어 · 키워드 성적 — rpc_web_inflow_plus */
function E(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function N(v){v=Number(v);return isFinite(v)?v.toLocaleString('ko-KR'):'-';}
function SB(){return window.sb;}
var TH='font-size:11px;color:#7a869c;font-weight:500;padding:5px 6px;border-bottom:1px solid #e3e9f4;text-align:right',TD='padding:6px 6px;border-bottom:1px solid #f0f3f9;text-align:right;font-size:12.5px';
var COL={'검색':'#5b8ad6','직접 접속':'#b4b2a9','AI 검색':'#1d9e75','블로그':'#8e6fd1','SNS':'#e0719e','유튜브':'#d9534f','플레이스·기타':'#e0a23c','그 밖':'#e0a23c','전화·소개':'#c9d1e0','미상':'#c9d1e0'};
var PN={'/':'메인','/tour/':'국내여행 상품','/tour/school-trip/':'수학여행','/tour/group-trip/':'단체여행','/tour/workshop/':'워크숍','/event/':'행사 대행','/event/sports-day/':'체육대회','/event/rental/':'장비 대여','/event/casting/':'섭외','/insight/':'자료실 목록','/contact/':'문의하기','/works/':'실적 게시판','/company/':'회사소개','/marketing/':'마케팅 상품','/marketing/sns/':'SNS 마케팅','/marketing/blog/':'블로그 마케팅','/marketing/place/':'플레이스 마케팅','/marketing/aeo/':'AI 검색 노출','/marketing/ad/':'광고대행','/marketing/youtube/':'유튜브·영상','/education/':'교육 상품','/education/ai-training/':'AI 교육','/marketing/seo/':'SEO 대행'};
function pn(pg){pg=String(pg||'');var s=pg.charAt(0),p=pg.slice(1)||'/';var n=PN[p];if(n==null){if(p.indexOf('/insight/')===0)n='자료실 · '+p.slice(9).replace(/\/$/,'');else if(p.indexOf('/story/')===0)n='현장 후기 · '+p.slice(7).replace(/\/$/,'');else n=p;}
  return '<span style="font-size:10.5px;font-weight:700;color:'+(s==='B'?'#6b4bb5':'#2B62C4')+';background:'+(s==='B'?'#efe9fb':'#e8effc')+';border-radius:6px;padding:1px 5px;margin-right:5px">홈'+E(s)+'</span>'+E(n);}
function bar(n,mx,c,w){return '<div style="height:10px;width:'+(w||'100%')+';background:#eef2f8;border-radius:3px;display:inline-block;vertical-align:middle"><div style="height:10px;width:'+Math.max(2,Math.round((n||0)/(mx||1)*100))+'%;background:'+(c||'#5b8ad6')+';border-radius:3px"></div></div>';}
function box(t,sub,body){return '<div style="border:1px solid #e3e9f4;border-radius:10px;padding:12px 16px;background:#fff"><b style="font-size:14px">'+t+'</b>'+(sub?'<div style="font-size:11.5px;color:#7a869c;margin:2px 0 6px">'+sub+'</div>':'')+body+'</div>';}
function tag(t){var c={'주력':['#e6f6ee','#1d8a5a'],'육성':['#fff4e0','#9a5b00'],'미진입':['#fdecea','#c0392b'],'교체 후보':['#eef2f8','#56627a']}[t]||['#eef2f8','#56627a'];return '<span style="font-size:11px;font-weight:700;border-radius:10px;padding:2px 9px;background:'+c[0]+';color:'+c[1]+'">'+E(t)+'</span>';}
var D=null,tok=0,curB='검색',kwF='전체',kwAll=false;
function host(){
  var chart=document.getElementById('ws-chart'),tabs=document.getElementById('ws-tabs'); if(!chart||!tabs)return null;
  var top=document.getElementById('ws3-top'); if(!top){top=document.createElement('div');top.id='ws3-top';chart.parentNode.insertBefore(top,chart.nextSibling);}
  var mid=document.getElementById('ws3-mid'); if(!mid){mid=document.createElement('div');mid.id='ws3-mid';tabs.parentNode.insertBefore(mid,tabs.nextSibling);}
  return {top:top,mid:mid};
}
async function load(days){
  var h=host(); if(!h||!SB())return; var my=++tok;
  var site=((document.getElementById('ws-site')||{}).value)||'ALL';
  days=Number(days||((document.getElementById('ws-days')||{}).value)||30)||30;
  var r=await SB().rpc('rpc_web_inflow_plus',{p_days:days,p_site:site}); if(my!==tok)return;
  if(r.error||!r.data){h.top.innerHTML='<div style="color:#c0392b;font-size:12px;margin:8px 0">목표·견적·계약 자료를 불러오지 못했습니다: '+E(r.error&&r.error.message)+'</div>';return;}
  D=r.data; paintTop(); paintMid();
}
function tile(l,v,u,s,col,extra){return '<div style="background:#f7faff;border:1px solid #e3e9f4;border-radius:10px;padding:12px 16px"><div style="font-size:12px;color:#56627a">'+l+'</div><div style="font-size:26px;font-weight:800;color:'+(col||'#1f2a3d')+';margin:2px 0">'+v+' <small style="font-size:13px;color:#7a869c;font-weight:500">'+u+'</small></div>'+(extra||'')+'<div style="font-size:11.5px;color:#7a869c">'+s+'</div></div>';}
function paintTop(){
  var h=host(); if(!h||!D)return; var K=D.kpi||{},g1=Number(K['목표_1단계'])||100,gf=Number(K['목표_최종'])||1000,avg=Number(K['일평균'])||0,pct=Math.round(avg/g1*100);
  var cards='<div style="display:grid;grid-template-columns:1.3fr 1fr 1fr 1fr;gap:10px;margin:0 0 14px">'
    +tile('하루 방문 · 목표 대비',N(avg),'명 / 1단계 목표 '+N(g1)+'명'+(K['목표_1단계_확정']?'':'(안)'),pct+'% · 최종 목표 '+N(gf)+'명의 '+(Math.round(avg/gf*1000)/10)+'%','', '<div style="height:10px;background:#eef2f8;border-radius:5px;margin:4px 0"><div style="height:10px;width:'+Math.min(100,Math.max(2,pct))+'%;background:#e8590c;border-radius:5px"></div></div>')
    +tile('문의 (최근 90일)',N(K['문의']),'건','방문 기록과 연결 '+N(K['연결'])+'건('+(K['문의']?Math.round(K['연결']/K['문의']*100):0)+'%)','#2B62C4')
    +tile('견적 발송 (최근 90일)',N(K['견적']),'건','취소 '+N(K['취소'])+' · 이탈 '+N(K['이탈']))
    +tile('계약 (최근 90일)',N(K['계약']),'건','계약완료·종료 상태 + 계약서 기록',(K['계약']?'#1d8a5a':'#c0392b'))+'</div>';
  var W={},order=[]; (D.weekly||[]).forEach(function(x){if(!W[x['주']]){W[x['주']]={};order.push(x['주']);}W[x['주']][x['매체']]=x.n;});
  var G=['검색','직접 접속','AI 검색','블로그','그 밖'],mx=1; order.forEach(function(w){var t=0;G.forEach(function(g){t+=W[w][g]||0;});W[w]._t=t;if(t>mx)mx=t;});
  var today=String(D['기간_끝']||''),bars=order.map(function(w,i){var last=(i===order.length-1);
    var seg=G.slice().reverse().map(function(g){var v=W[w][g]||0;return v?'<div title="'+E(g)+' '+v+'" style="height:'+Math.max(1,Math.round(v/mx*130))+'px;background:'+COL[g]+'"></div>':'';}).join('');
    return '<div style="flex:1;text-align:center"><div style="font-size:11.5px;font-weight:700;margin-bottom:3px">'+N(W[w]._t)+'</div><div style="width:60%;margin:0 auto;border-radius:4px 4px 0 0;overflow:hidden;opacity:'+(last?'.55':'1')+'">'+seg+'</div><div style="font-size:11px;color:#7a869c;margin-top:4px">'+Number(w.slice(5,7))+'/'+Number(w.slice(8,10))+(last?' 주(진행 중)':' 주')+'</div></div>';}).join('');
  var leg=G.map(function(g){return '<span style="margin-left:12px;font-size:11.5px;color:#56627a"><i style="display:inline-block;width:10px;height:10px;background:'+COL[g]+';border-radius:2px;margin-right:4px"></i>'+E(g)+'</span>';}).join('');
  h.top.innerHTML=cards+'<div style="border:1px solid #e3e9f4;border-radius:10px;padding:12px 16px;margin:0 0 6px"><div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap"><b style="font-size:13.5px">주별 방문 — 매체별</b><div>'+leg+'</div></div><div style="display:flex;align-items:flex-end;height:185px;margin-top:6px">'+bars+'</div></div>';
}
function paintMid(){
  var h=host(); if(!h)return; var t=window.WS_TAB;
  if(!D||(t!=='channel'&&t!=='nsa'&&t!=='kw')){h.mid.innerHTML='';return;}
  if(t==='channel')h.mid.innerHTML=midChannel(); else if(t==='nsa')h.mid.innerHTML=midNsa(); else h.mid.innerHTML=midKw();
  h.mid.querySelectorAll('[data-ws3-b]').forEach(function(el){el.onclick=function(){curB=el.getAttribute('data-ws3-b');paintMid();};});
  h.mid.querySelectorAll('[data-ws3-f]').forEach(function(el){el.onclick=function(){kwF=el.getAttribute('data-ws3-f');kwAll=false;paintMid();};});
  var more=document.getElementById('ws3-kw-more'); if(more)more.onclick=function(){kwAll=!kwAll;paintMid();};
}
function midChannel(){
  var F=D.funnel||[],days=D['일수']||30,mx=1,tv=0,tq=0,te=0,tc=0; F.forEach(function(x){if(x['방문']>mx)mx=x['방문'];tv+=x['방문'];tq+=x['문의'];te+=x['견적'];tc+=x['계약'];});
  var has={}; (D.landing||[]).forEach(function(x){has[x['매체']]=1;}); if(!has[curB])curB=(F[0]||{})['매체']||'검색';
  var rows=F.map(function(x){var b=x['매체'],on=(b===curB),click=has[b];
    return '<tr'+(click?' data-ws3-b="'+E(b)+'" style="cursor:pointer;background:'+(on?'#eef4ff':'#fff')+'"':'')+'><td style="'+TD+';text-align:left;font-weight:800">'+(on?'▸ ':'')+E(b==='전화·소개'?'전화·카톡·소개 (방문 기록 없음)':b)+'</td><td style="'+TD+';text-align:left;width:26%">'+(x['방문']?bar(x['방문'],mx,COL[b]):'')+'</td><td style="'+TD+';font-weight:800">'+(x['방문']?N(x['방문']):'—')+'</td><td style="'+TD+'">'+(x['방문']?(Math.round(x['방문']/days*10)/10):'—')+'</td><td style="'+TD+';font-weight:800;color:'+(x['문의']?'#2B62C4':'#b0b8c8')+'">'+N(x['문의'])+'</td><td style="'+TD+'">'+N(x['견적'])+'</td><td style="'+TD+';font-weight:800;color:'+(x['계약']?'#1d8a5a':'#b0b8c8')+'">'+N(x['계약'])+'</td></tr>';}).join('');
  var left=box('매체별 방문 → 문의 → 견적 → 계약','방문 = 최근 '+days+'일 · 문의·견적·계약 = 최근 90일 접수분 · 매체를 누르면 오른쪽에 도착 페이지가 나옵니다',
    '<table style="width:100%;border-collapse:collapse"><tr><th style="'+TH+';text-align:left">매체</th><th style="'+TH+';text-align:left">방문 비중</th><th style="'+TH+'">방문</th><th style="'+TH+'">하루 평균</th><th style="'+TH+'">문의</th><th style="'+TH+'">견적</th><th style="'+TH+'">계약</th></tr>'+rows
    +'<tr style="background:#f7faff"><td style="'+TD+';text-align:left;font-weight:800">합계</td><td style="'+TD+'"></td><td style="'+TD+';font-weight:800">'+N(tv)+'</td><td style="'+TD+';font-weight:800">'+(Math.round(tv/days*10)/10)+'</td><td style="'+TD+';font-weight:800;color:#2B62C4">'+N(tq)+'</td><td style="'+TD+';font-weight:800">'+N(te)+'</td><td style="'+TD+';font-weight:800">'+N(tc)+'</td></tr></table>');
  var L=(D.landing||[]).filter(function(x){return x['매체']===curB;}),lm=1; L.forEach(function(x){if(x.n>lm)lm=x.n;});
  var ai=(D.direct||{}).ai_top||[];
  var lrows=L.map(function(x){var sus=(curB==='직접 접속'&&ai.indexOf(x['페이지'])>-1&&String(x['페이지']).length>2);
    return '<tr><td style="'+TD+';text-align:left">'+pn(x['페이지'])+(sus?' <span style="font-size:10.5px;color:#9a5b00;background:#fff4e0;border-radius:8px;padding:1px 6px">AI 의심 · AI 검색 도착 상위와 같은 페이지</span>':'')+'</td><td style="'+TD+';text-align:left;width:110px">'+bar(x.n,lm,COL[curB])+'</td><td style="'+TD+';font-weight:800;width:40px">'+N(x.n)+'</td></tr>';}).join('');
  var note=curB==='검색'?'네이버는 검색어를 넘겨주지 않습니다 → 도착 페이지와 「네이버 검색어」 탭을 함께 봅니다':(curB==='직접 접속'?'PC <b>'+N((D.direct||{}).pc)+'</b> · 휴대폰 <b>'+N((D.direct||{}).mobile)+'</b> · AI 의심 <b>'+N((D.direct||{})['ai의심'])+'</b>건(추정 — 확정이 아닙니다)':'첫 화면으로 들어온 페이지 기준');
  var right=box(E(curB)+' — 어느 페이지로 들어왔나','최근 '+days+'일 · 상위 8개',(lrows?'<table style="width:100%;border-collapse:collapse">'+lrows+'</table>':'<div style="font-size:12px;color:#98a3b8">도착 기록이 없습니다.</div>')+'<div style="font-size:11.5px;color:#7a869c;margin-top:8px">'+note+'</div>');
  return '<div style="display:flex;gap:16px;flex-wrap:wrap;margin-top:14px"><div style="flex:1.3 1 520px;min-width:0">'+left+'</div><div style="flex:1 1 380px;min-width:0">'+right+'</div></div><div style="font-size:12px;font-weight:800;color:#56627a;margin:18px 0 -6px">채널 세부 · 콘텐츠별 유입</div>';
}
function midNsa(){
  var S=D.nsa||{},R=S['행']||[],end=String(S['기간_끝']||''),old=end?Math.round((new Date(String(D['기간_끝'])+'T00:00:00')-new Date(end+'T00:00:00'))/864e5):null;
  var warn=(old==null||old>14)?'<div style="background:#fdecea;border:1px solid #f5c6c0;border-radius:8px;padding:8px 12px;font-size:12.5px;color:#c0392b;margin-bottom:8px">네이버 검색어 수집이 '+(old==null?'없습니다':'<b>'+old+'일</b> 동안 멈춰 있습니다 (마지막 기간 끝 '+E(end)+')')+'. 서치어드바이저에서 내려받아 올려야 최신이 됩니다.</div>':'';
  var rows=R.slice(0,60).map(function(x){return '<tr><td style="'+TD+';text-align:left">'+E(x['검색어'])+'</td><td style="'+TD+'">홈'+E(x['사이트'])+'</td><td style="'+TD+'">'+N(x['노출'])+'</td><td style="'+TD+';font-weight:800">'+N(x['클릭'])+'</td><td style="'+TD+'">'+(x['노출']?(Math.round(x['클릭']/x['노출']*1000)/10)+'%':'—')+'</td><td style="'+TD+'">'+(x['순위']==null?'—':(Math.round(x['순위']*10)/10)+'위')+'</td></tr>';}).join('');
  var X=S['추정']||{},XR=X['행']||[],XU=X['미상']||[],xv=Number(X['네이버방문'])||0,xe=Number(X['설명됨'])||0;
  var xrows=XR.slice(0,40).map(function(x){return '<tr><td style="'+TD+';text-align:left;font-weight:700">'+E(x['키워드'])+' <span style="font-size:10.5px;color:#98a3b8;font-weight:500">'+E(x['등급']||'')+'</span></td><td style="'+TD+';text-align:left">'+pn(x['페이지'])+'</td><td style="'+TD+'">'+N(x['순위'])+'위</td><td style="'+TD+'">'+N(x['검색량'])+'</td><td style="'+TD+';font-weight:800">'+x['추정방문']+'</td></tr>';}).join('');
  var urows=XU.map(function(x){return '<tr><td style="'+TD+';text-align:left">'+pn(x['페이지'])+'</td><td style="'+TD+';font-weight:800;width:50px">'+N(x['방문'])+'</td></tr>';}).join('');
  var estBox='<div style="display:flex;gap:16px;flex-wrap:wrap;margin-top:14px"><div style="flex:1.4 1 520px;min-width:0">'+box('네이버 유입 키워드 — 추정','네이버 검색 방문 '+N(xv)+'건 중 '+N(xe)+'건('+(xv?Math.round(xe/xv*100):0)+'%)을 설명 · 도착 페이지 × 네이버 순위(측정 '+E(X['순위_측정일']||'')+') × 검색량으로 나눈 추정값이며 확정이 아닙니다',(xrows?'<table style="width:100%;border-collapse:collapse"><tr><th style="'+TH+';text-align:left">키워드</th><th style="'+TH+';text-align:left">도착 페이지</th><th style="'+TH+'">네이버 순위</th><th style="'+TH+'">월 검색량</th><th style="'+TH+'">추정 방문</th></tr>'+xrows+'</table>':'<div style="font-size:12px;color:#98a3b8">추정할 자료가 없습니다.</div>'))+'</div><div style="flex:1 1 340px;min-width:0">'+box('키워드를 모르는 도착 페이지 — 발굴 대상','네이버 검색으로 들어오는데, 우리 키워드 대장에는 이 페이지로 걸린 키워드가 없습니다 ('+N(xv-xe)+'건)',(urows?'<table style="width:100%;border-collapse:collapse">'+urows+'</table>':'<div style="font-size:12px;color:#98a3b8">없습니다.</div>'))+'</div></div>';
  return estBox+'<div style="margin-top:14px">'+box('네이버 검색어 (서치어드바이저)','네이버 서치어드바이저 기준 · 네이버에서 어떤 말로 검색해 들어왔는지',warn+(rows?'<table style="width:100%;border-collapse:collapse"><tr><th style="'+TH+';text-align:left">검색어</th><th style="'+TH+'">사이트</th><th style="'+TH+'">노출</th><th style="'+TH+'">클릭</th><th style="'+TH+'">클릭률</th><th style="'+TH+'">평균 순위</th></tr>'+rows+'</table>':'<div style="font-size:12px;color:#98a3b8">수집된 검색어가 없습니다.</div>'))+'</div>';
}
function midKw(){
  var K=D.kw||{},R=K['행']||[],C=K['분포']||{},tot=0; ['주력','육성','미진입','교체 후보'].forEach(function(k){tot+=C[k]||0;});
  var chips=[['전체',tot]].concat(['주력','육성','미진입','교체 후보'].map(function(k){return [k,C[k]||0];})).map(function(x){var on=(kwF===x[0]);
    return '<button type="button" data-ws3-f="'+E(x[0])+'" style="border:1px solid '+(on?'#4A85F6':'#dbe3f0')+';background:'+(on?'#4A85F6':'#fff')+';color:'+(on?'#fff':'#56627a')+';border-radius:16px;padding:5px 12px;font-size:12.5px;font-weight:700;cursor:pointer;margin-right:6px">'+E(x[0])+' '+N(x[1])+'</button>';}).join('');
  var L=R.filter(function(x){return kwF==='전체'||x['판정']===kwF;}),show=kwAll?L:L.slice(0,40);
  var rows=show.map(function(x){return '<tr><td style="'+TD+';text-align:left;font-weight:700">'+E(x['키워드'])+' <span style="font-size:10.5px;color:#98a3b8;font-weight:500">'+E(x['홈등급'])+'</span></td><td style="'+TD+';text-align:left">'+pn(String(x['사이트'])+String(x['홈목표url']||'/'))+'</td><td style="'+TD+'">'+N(x['검색량'])+'</td><td style="'+TD+'">'+(x['네이버순위']==null?'<span style="color:#b0b8c8">밖</span>':x['네이버순위']+'위')+'</td><td style="'+TD+'">'+(x['구글순위']==null?'<span style="color:#b0b8c8">—</span>':x['구글순위']+'위')+'</td><td style="'+TD+'">'+N(x['노출'])+'</td><td style="'+TD+';font-weight:800">'+N(x['클릭'])+'</td><td style="'+TD+';color:'+(x['페이지문의_90일']?'#2B62C4':'#b0b8c8')+'">'+N(x['페이지문의_90일'])+'</td><td style="'+TD+'">'+tag(x['판정'])+'</td></tr>';}).join('');
  var stale=K['검색량_묵은']?'<span style="color:#9a5b00"> · 검색량이 90일 넘은 키워드 '+N(K['검색량_묵은'])+'개</span>':'';
  return '<div style="margin-top:14px">'+box('키워드 성적 — 홈페이지용 매출 키워드(S·A)','키워드마다 검색량 → 담당 페이지 → 순위 → 클릭 → 문의를 한 줄로 봅니다'+stale,
    '<div style="margin:4px 0 10px">'+chips+'</div><table style="width:100%;border-collapse:collapse"><tr><th style="'+TH+';text-align:left">키워드</th><th style="'+TH+';text-align:left">담당 페이지</th><th style="'+TH+'">월 검색량</th><th style="'+TH+'">네이버 순위</th><th style="'+TH+'">구글 순위</th><th style="'+TH+'">노출</th><th style="'+TH+'">클릭</th><th style="'+TH+'">페이지 문의(90일)</th><th style="'+TH+'">판정</th></tr>'+rows+'</table>'
    +(L.length>40?'<div style="margin-top:8px"><a href="javascript:void(0)" id="ws3-kw-more" style="color:#2B62C4;font-weight:700;font-size:12.5px">'+(kwAll?'접기':'전체 '+L.length+'개 보기')+'</a></div>':'')
    +'<div style="font-size:11.5px;color:#7a869c;margin-top:8px">주력 = 10위 안 + 클릭 있음 · 육성 = 30위 안 또는 노출만 있음 · 미진입 = 30위 밖 · 교체 후보 = 미진입이면서 월 검색 50회 미만 · 네이버 순위 = 네이버 웹문서 검색 순위(밖 = 측정 범위 밖) · 클릭·노출 = 구글 + 네이버 검색어 합 · 페이지 문의 = 담당 페이지로 들어온 방문의 문의(여러 키워드가 한 페이지를 같이 쓰면 같은 숫자)</div>')+'</div>';
}
function tabs(){
  var el=document.getElementById('ws-tabs'); if(!el)return; var t=window.WS_TAB;
  var T=[['page','페이지별'],['channel','들어온 경로'],['gsc','구글 검색어'],['nsa','네이버 검색어'],['kw','키워드 성적'],['click','버튼 클릭']];
  el.innerHTML=T.map(function(x){var on=(x[0]===t);return '<button type="button" onclick="wsSetTab(\''+x[0]+'\')" style="border:0;background:'+(on?'#4A85F6':'transparent')+';color:'+(on?'#fff':'#5a6478')+';font-weight:'+(on?'800':'600')+';font-size:13px;padding:9px 16px;border-radius:8px 8px 0 0;cursor:pointer">'+x[1]+'</button>';}).join('');
}
var _st=window.wsSetTab;
if(typeof _st==='function'){
  window.wsSetTab=function(t){
    if(t==='nsa'||t==='kw'){window.WS_TAB=t;document.querySelectorAll('.ws-pane').forEach(function(p){p.hidden=true;});}
    else{_st.apply(this,arguments);}
    try{tabs();paintMid();}catch(e){}
  };
}
var _wr=window.wsRender;
if(typeof _wr==='function'){
  window.wsRender=function(rows,days){var out=_wr.apply(this,arguments);try{tabs();}catch(e){}load(days).catch(function(){});return out;};
}
setTimeout(function(){try{var k=document.getElementById('ws-kpi');if(k&&k.children.length&&!D){tabs();load().catch(function(){});}}catch(e){}},1500);
})();
