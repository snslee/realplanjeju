/* rp-blog-stats.js v1.0 · 2026-12-23 SYS (대표 승인 「권장 진행」)
   마케팅 운영 › 통계 대시보드 맨 위 「블로그 통계」 칸
   수집 상태 · 핵심 숫자 4 · 이번 주 할 일 · 블로그별 한 줄 · 글 성적표 · 검색어 구역 · 12주 흐름 · 변경 기록
   원천 = rpc_blog_stats_dashboard (직원만) · 기존 함수는 고치지 않는다
   롤백 = marketing.html 의 이 스크립트 한 줄 제거 */
(function(){
  if(window.RP_BLOG_STATS)return;window.RP_BLOG_STATS='1.0';
  var D=null,ERR=null,busy=false,vf='주력',tries=0;
  function E(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
  function N(v){return v==null?'—':Number(v).toLocaleString('ko-KR');}
  function SB(){try{return (typeof sb!=='undefined'&&sb)?sb:(window.sb||null);}catch(e){return window.sb||null;}}
  function css(){if(document.getElementById('rpbs-css'))return;var s=document.createElement('style');s.id='rpbs-css';
    s.textContent='#t1 #mv2-fresh,#t1 .kpi-grid[data-sec="📌 KPI"]{display:none!important}'
    +'#rpbs{margin:0 0 18px;padding:16px 18px;background:#fff;border:1px solid #e2e8f0;border-radius:12px;color:#1f2a3d}'
    +'#rpbs h3{font-size:1.02rem;font-weight:700;margin:0}#rpbs .lb{font-size:.78rem;color:#64748b;font-weight:700;margin:16px 0 7px}'
    +'#rpbs .chips{display:flex;flex-wrap:wrap;gap:6px}#rpbs .cp{font-size:.78rem;border:1px solid;border-radius:999px;padding:3px 11px;white-space:nowrap}'
    +'#rpbs .ok{background:#f0fdf4;color:#166534;border-color:#bbf7d0}#rpbs .wn{background:#fffbeb;color:#92400e;border-color:#fde68a}#rpbs .bd{background:#fef2f2;color:#b91c1c;border-color:#fecaca}#rpbs .nt{background:#f1f5f9;color:#475569;border-color:#e2e8f0}#rpbs .bl{background:#eff6ff;color:#1d4ed8;border-color:#bfdbfe}'
    +'#rpbs .k4{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:10px}#rpbs .kc{background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:12px 14px}'
    +'#rpbs .kc small{display:block;font-size:.8rem;color:#475569}#rpbs .kc b{display:block;font-size:1.7rem;font-weight:700;line-height:1.25;margin:2px 0}#rpbs .kc b i{font-style:normal;font-size:.85rem;color:#64748b;font-weight:500}#rpbs .kc span{font-size:.76rem}'
    +'#rpbs .up{color:#166534}#rpbs .dn{color:#b91c1c}#rpbs .mu{color:#64748b}'
    +'#rpbs .td{border:1px solid #e2e8f0;border-radius:10px;overflow:hidden}#rpbs .tr{display:flex;gap:10px;align-items:flex-start;padding:9px 12px;border-top:1px solid #eef2f7;font-size:.86rem;line-height:1.5}#rpbs .tr:first-child{border-top:0}#rpbs .tr .cp{flex:none}'
    +'#rpbs .tw{overflow-x:auto;border:1px solid #e2e8f0;border-radius:10px}#rpbs table{width:100%;border-collapse:collapse;font-size:.82rem}'
    +'#rpbs th{background:#f8fafc;padding:8px 9px;font-weight:700;color:#334155;text-align:right;white-space:nowrap}#rpbs td{padding:8px 9px;border-top:1px solid #eef2f7;text-align:right;white-space:nowrap}'
    +'#rpbs th.l,#rpbs td.l{text-align:left}#rpbs td.w{white-space:normal;min-width:230px}#rpbs td a{color:#1d4ed8;text-decoration:none}#rpbs td a:hover{text-decoration:underline}'
    +'#rpbs .ft{display:flex;gap:5px;flex-wrap:wrap;margin:0 0 7px}#rpbs .ft button{border:1px solid #e2e8f0;background:#fff;border-radius:7px;padding:5px 12px;font-size:.8rem;font-weight:700;color:#64748b;cursor:pointer}#rpbs .ft button.on{background:#2563eb;color:#fff;border-color:#2563eb}'
    +'#rpbs .g2{display:grid;grid-template-columns:repeat(auto-fit,minmax(330px,1fr));gap:12px}#rpbs .nt2{font-size:.76rem;color:#64748b;line-height:1.6;margin:6px 0 0}'
    +'#rpbs .sp{display:flex;align-items:flex-end;gap:3px;height:44px}#rpbs .sp i{flex:1;background:#93c5fd;border-radius:2px 2px 0 0;min-height:2px}#rpbs .sp i.ls{background:#cbd5e1}'
    +'#rpbs .spc{border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px}#rpbs .spc small{font-size:.78rem;color:#475569;display:block;margin-bottom:6px}#rpbs .spc em{font-style:normal;font-size:.76rem;color:#64748b;display:block;margin-top:4px}'
    +'#rpbs .an{font-size:.8rem;line-height:1.6;padding:6px 0;border-top:1px solid #eef2f7}#rpbs .an:first-child{border-top:0}#rpbs .an b{color:#334155;margin-right:6px}';
    document.head.appendChild(s);}
  function host(){var p=document.getElementById('t1');if(!p)return null;var h=document.getElementById('rpbs');
    if(!h){h=document.createElement('div');h.id='rpbs';var hdr=p.firstElementChild;p.insertBefore(h,hdr?hdr.nextSibling:p.firstChild);
      var sub=hdr&&hdr.querySelector('p');if(sub&&sub.textContent.indexOf('mk_metrics')>=0)sub.textContent='블로그 → 홈 → 문의 · 매일 자동 수집';}
    return h;}
  function st(c){return c==='정상'?'ok':(c==='주의'?'wn':'bd');}
  function diff(a,b,unit){if(b==null||a==null)return '';var d=a-b;if(!b&&!a)return '<span class="mu">변화 없음</span>';
    var c=d>0?'up':(d<0?'dn':'mu');return '<span class="'+c+'">'+(unit||'전달')+' '+N(b)+' → '+(d>0?'+':'')+N(d)+'</span>';}
  function tagV(t){var m={'주력':'ok','육성':'bl','점검':'wn','교체':'nt'};return '<span class="cp '+(m[t]||'nt')+'">'+E(t)+'</span>';}
  function tagT(t){var m={'점검':'bd','제목 교체':'wn','순위 올리기':'bl','홈 링크':'bl'};return '<span class="cp '+(m[t]||'nt')+'">'+E(t)+'</span>';}
  function rk(v){return v==null?'<span class="mu">밖</span>':N(v);}
  function r2(v){return v==null?'<span class="mu">—</span>':(Number(v)>100?'<span class="mu">밖</span>':N(v));}
  function spark(arr,key,lastPartial){var mx=1;arr.forEach(function(x){var v=Number(x[key])||0;if(v>mx)mx=v;});
    return '<div class="sp">'+arr.map(function(x,i){var v=Number(x[key])||0;return '<i'+(lastPartial&&i===arr.length-1?' class="ls"':'')+' style="height:'+Math.max(4,Math.round(v/mx*100))+'%" title="'+E(String(x.wk).slice(5))+' 주 · '+N(v)+'"></i>';}).join('')+'</div>';}
  function paint(){
    var h=host();if(!h)return;css();
    if(ERR){h.innerHTML='<h3>블로그 통계</h3><div class="nt2" style="color:#b91c1c">자료를 불러오지 못했습니다: '+E(ERR)+'</div>';return;}
    if(!D){h.innerHTML='<h3>블로그 통계</h3><div class="nt2">불러오는 중…</div>';return;}
    var K=D.kpi||{},Q=D['품질']||[],o='';
    o+='<div style="display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:6px"><h3>블로그 통계</h3><span class="nt2" style="margin:0">기준 '+E(D['기준일'])+' · 품질 검사 '+E(K['검사일']||'—')+'</span></div>';
    /* 1 수집 상태 */
    o+='<div class="lb">1 · 수집 상태</div><div class="chips">'+Q.map(function(q){return '<span class="cp '+st(q['상태'])+'" title="기준: '+E(q['기준'])+'">'+E(q['항목'])+' · '+E(String(q['값']).split(' — ')[0])+'</span>';}).join('')
      +'<span class="cp nt" title="2026-09-28 대표 결정으로 수동 업로드 제외 · 글별 성과는 홈 방문으로 잰다">네이버 글별 조회 · 수집 안 함</span></div>';
    /* 2 핵심 숫자 */
    var p1=Number(K['고정_1페이지'])||0,pm=Number(K['고정_측정수'])||0;
    o+='<div class="lb">2 · 핵심 숫자</div><div class="k4">'
      +'<div class="kc"><small>블로그 → 홈 방문 (30일)</small><b>'+N(K['홈방문_30'])+' <i>건</i></b>'+diff(K['홈방문_30'],K['홈방문_이전30'],'앞 30일')+'</div>'
      +'<div class="kc"><small>블로그 경유 문의 (30일)</small><b>'+N(K['문의_30'])+' <i>건</i></b>'+diff(K['문의_30'],K['문의_이전30'],'앞 30일')+'</div>'
      +'<div class="kc"><small>네이버 방문자 (7일)</small><b>'+N(K['네이버방문_7'])+' <i>명</i></b>'+diff(K['네이버방문_7'],K['네이버방문_이전7'],'앞 7일')+'</div>'
      +'<div class="kc"><small>티스토리 구글 클릭 (28일)</small><b>'+N(K['구글클릭_28'])+' <i>회 · 노출 '+N(K['구글노출_28'])+'</i></b>'+diff(K['구글클릭_28'],K['구글클릭_이전28'],'앞 28일')+'</div>'
      +'</div><div class="nt2">네이버 블로그탭 1페이지(고정 묶음) <b>'+N(p1)+'</b> / '+N(pm)+'개 · 30일 전 '+N(K['고정_1페이지_30일전'])+'개 — 블로그탭 순위는 방문자와 따로 움직여 참고 지표로만 봅니다(순위 측정일 '+E(K['순위_측정일'])+').</div>';
    /* 3 할 일 */
    var T=(D['할일']||[]).slice(0,3),TR=D['추적할일']||[];
    o+='<div class="lb">3 · 이번 주 할 일</div><div class="td">'+(T.length?T.map(function(t){return '<div class="tr">'+tagT(t['종류'])+'<span>'+E(t['내용'])+'</span></div>';}).join(''):'<div class="tr"><span class="mu">자동으로 고른 할 일이 없습니다.</span></div>')+'</div>';
    if(TR.length)o+='<div class="nt2">추적 중인 할 일 '+TR.length+'건 — '+TR.slice(0,3).map(function(x){return E(x['할일'])+' ('+E(x['상태']||'')+(x['기한']?' · 기한 '+E(x['기한']):'')+(x['판정']?' · '+E(x['판정']):'')+')';}).join(' / ')+'</div>';
    /* 4 블로그별 */
    var C=D['채널']||[];
    o+='<div class="lb">4 · 블로그별 한 줄 (이번 달)</div><div class="tw"><table><tr><th class="l">블로그</th><th>방문·조회</th><th>블로그탭 1페이지</th><th>검색 유입</th><th>구글 클릭</th><th>홈으로</th><th>주력 글</th></tr>'
      +C.map(function(c){var nv=String(c['채널']).indexOf('네이버')>=0;return '<tr><td class="l"><b>'+E(c['채널'])+'</b></td><td>'+N(c['방문_이번달'])+'</td><td>'+(nv?N(c['1페이지'])+' <span class="mu">/ '+N(c['고정_측정수'])+'</span>':'<span class="mu">—</span>')+'</td><td>'+(nv?'<span class="mu">—</span>':N(c['검색유입_이번달']))+'</td><td>'+(nv?'<span class="mu">—</span>':N(c['구글클릭_이번달']))+'</td><td>'+N(c['홈으로_이번달'])+'</td><td>'+N(c['주력글'])+'</td></tr>';}).join('')
      +'</table></div><div class="nt2">방문·조회 = 네이버는 방문자 수, 티스토리는 관리자 통계 조회 수(주 1회 수집 · 기준 '+E((C[3]||{})['티스토리_기준일']||'—')+'). 홈으로 = 글에 붙인 꼬리표로 센 홈A·B 방문'+(Number(K['홈으로_미분류_이번달'])?' · 꼬리표 없는 블로그 유입 '+N(K['홈으로_미분류_이번달'])+'건은 블로그를 가리지 못해 뺐습니다':'')+'.</div>';
    /* 5 글 성적표 */
    var V=D['판정수']||{},L=(D['글대장']||[]).filter(function(x){return x['판정']===vf;});
    o+='<div class="lb">5 · 글 성적표 (글 1편 = 1줄)</div><div class="ft">'+['주력','육성','점검','교체'].map(function(v){return '<button data-vf="'+v+'" class="'+(v===vf?'on':'')+'">'+v+' '+N(V[v]||0)+'</button>';}).join('')
      +'<span class="nt2" style="margin:0 0 0 6px;align-self:center">대기(발행 30일 미만) '+N(V['대기']||0)+' · 순위 추적 끝난 네이버 글 '+N(V['미측정']||0)+'</span></div>'
      +'<div class="tw"><table><tr><th class="l">블로그</th><th class="l">글 · 키워드</th><th>발행</th><th>7일</th><th>30일</th><th>지금</th><th>구글 노출</th><th>클릭</th><th>홈으로</th><th>문의</th><th class="l">사유</th></tr>'
      +(L.length?L.map(function(x){var nv=x['채널'].indexOf('네이버')>=0;return '<tr><td class="l">'+E(x['채널'])+'</td><td class="l w"><a href="'+E(x['외부_url'])+'" target="_blank" rel="noopener">'+E(x['제목']||x['핵심키워드'])+'</a><br><span class="mu">'+E(x['핵심키워드']||'')+(x['월검색량']!=null?' · 월 검색 '+N(x['월검색량']):'')+'</span></td><td>'+E(String(x['발행일']).slice(2))+'</td><td>'+r2(x['순위_7일'])+'</td><td>'+r2(x['순위_30일'])+'</td><td>'+(nv?rk(x['네이버_순위']):(x['구글순위_28일']==null?'<span class="mu">—</span>':N(x['구글순위_28일'])))+'</td><td>'+(nv?'<span class="mu">—</span>':N(x['노출_28일']))+'</td><td>'+(nv?'<span class="mu">—</span>':N(x['클릭_28일']))+'</td><td>'+N(x['홈방문_90일'])+'</td><td>'+N(x['문의_90일'])+'</td><td class="l">'+tagV(x['판정'])+' <span class="mu">'+E(x['사유'])+'</span></td></tr>';}).join(''):'<tr><td class="l mu" colspan="11">해당 글이 없습니다.</td></tr>')
      +'</table></div><div class="nt2">판정마다 위에서 20편까지 보입니다. 주력 = 문의·홈 방문 2건 이상·1페이지·클릭이 기준선 2배 / 육성 = 노출·순위는 있음 / 점검 = 1페이지였다가 밀림·검색량 미확인 / 교체 = 90일 노출·순위 없음 + 월 검색 50 미만. 「지금」 = 네이버는 블로그탭 순위, 티스토리는 구글 평균 순위(28일). 홈으로·문의 = 최근 90일.</div>';
    /* 6 검색어 구역 */
    var G=D['구역']||[];function qt(name,hint){var r=G.filter(function(x){return x['구역']===name;});
      return '<div><div class="lb" style="margin-top:0">'+name+' <span class="mu" style="font-weight:500">— '+hint+'</span></div><div class="tw"><table><tr><th class="l">블로그</th><th class="l">검색어</th><th>노출</th><th>클릭</th><th>순위</th></tr>'+(r.length?r.map(function(x){return '<tr><td class="l">'+E(x['채널'])+'</td><td class="l">'+E(x['검색어'])+'</td><td>'+N(x['노출'])+'</td><td>'+N(x['클릭'])+'</td><td>'+N(x['순위'])+'</td></tr>';}).join(''):'<tr><td class="l mu" colspan="5">없음</td></tr>')+'</table></div></div>';}
    o+='<div class="lb">6 · 티스토리 구글 검색어 — 손볼 곳</div><div class="g2">'+qt('제목 손보기','순위는 좋은데 안 눌림')+qt('순위 올리기','눌리는데 순위가 낮음')+'</div><div class="nt2">구글 서치콘솔 최근 90일 · 노출 20 이상 검색어를 블로그 평균 순위·클릭률로 나눈 것(구글 공식 분석법). 구글이 가린 검색어는 빠져 합계가 글 합계보다 작습니다.</div>';
    /* 7 흐름 + 변경 기록 */
    var W=D['주별']||[],A=D['변경기록']||[];
    function sc(t,key,foot){var last=W.length?W[W.length-1][key]:null;return '<div class="spc"><small>'+t+'</small>'+spark(W,key,true)+'<em>'+foot+' · 이번 주(진행 중) '+N(last)+'</em></div>';}
    o+='<div class="lb">7 · 12주 흐름과 변경 기록</div><div class="k4">'+sc('네이버 방문자 (주 합)','네이버방문','3블로그 합')+sc('블로그 → 홈 방문 (주 합)','홈방문','홈A·B')+sc('티스토리 구글 클릭 (주 합)','구글클릭','3블로그 합')+sc('블로그탭 1페이지 (주 평균)','고정1페이지','고정 묶음')+'</div>'
      +'<div style="margin-top:10px;border:1px solid #e2e8f0;border-radius:10px;padding:6px 12px">'+A.map(function(a){return '<div class="an"><b>'+E(String(a['일자']).slice(2))+'</b><span class="cp nt" style="margin-right:6px">'+E(a['대상'])+'</span>'+E(a['내용'])+'</div>';}).join('')+'</div>';
    h.innerHTML=o;
    Array.prototype.forEach.call(h.querySelectorAll('button[data-vf]'),function(b){b.onclick=function(){vf=b.getAttribute('data-vf');paint();};});
  }
  async function load(){
    var c=SB();if(!c||busy)return;if(!host())return;busy=true;
    try{var s=await c.auth.getSession();if(!s||!s.data||!s.data.session){busy=false;return;}
      if(!D){paint();}
      var r=await c.rpc('rpc_blog_stats_dashboard');
      if(r.error){ERR=r.error.message||'오류';}else{D=r.data;ERR=null;}
    }catch(e){ERR=String(e&&e.message||e);}
    busy=false;paint();
  }
  function boot(){tries++;
    if(document.getElementById('t1')&&SB()){load();
      if(!window.__rpbsHook&&typeof window.loadStats==='function'){window.__rpbsHook=1;var f=window.loadStats;window.loadStats=function(){var r=f.apply(this,arguments);try{load();}catch(e){}return r;};}
      try{SB().auth.onAuthStateChange(function(ev){if(ev==='SIGNED_IN'&&!D)setTimeout(load,300);});}catch(e){}
      if(!D&&tries<40)setTimeout(function(){if(!D&&!ERR)boot();},1500);
      return;}
    if(tries<40)setTimeout(boot,500);
  }
  window.RP_BLOG_STATS_RELOAD=load;
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
