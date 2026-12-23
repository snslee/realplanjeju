/* rp-blog-stats.js v1.3(14:30 문의 칸 → 문의 경로·월별 문의→견적) · v1.2 · 2026-12-23 SYS (대표 승인 12:35 — 매출 키워드 층별 표 · 성과 진단 최근 28일 분리 · 「제목 손보기」→「첫 문장·요약 보강」 · 판정 기준 월 검색 100)
   v1.1 · 2026-12-23 SYS (대표 승인 「권장 진행 승인」 11:59 — 통계 대시보드 정리)
   v1.1 = 옛 안내 띠·평균순위 그래프·순위 현황 표·퍼널 띠를 이 칸으로 대체(숨김) · 지식인 띠는 고객소통 탭으로 · 기간 28일·7일 통일 · 순위 구간 그래프 · 접는 칸
   v1.0 · 2026-12-23 SYS (대표 승인 「권장 진행」)
   마케팅 운영 › 통계 대시보드 맨 위 「블로그 통계」 칸
   수집 상태 · 핵심 숫자 4 · 이번 주 할 일 · 블로그별 한 줄 · 흐름 그래프 2 · (접힘) 글 성적표 · 검색어 구역 · 12주 흐름 · 변경 기록
   원천 = rpc_blog_stats_dashboard (직원만) · 기존 함수는 고치지 않는다
   롤백 = marketing.html 의 이 스크립트 한 줄 제거 */
(function(){
  if(window.RP_BLOG_STATS)return;window.RP_BLOG_STATS='1.2';
  var D=null,ERR=null,busy=false,vf='주력',tries=0,OD={led:false,qz:false,wk:false,rk:false},more=false,CH=[];
  function E(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
  function N(v){return v==null?'—':Number(v).toLocaleString('ko-KR');}
  function SB(){try{return (typeof sb!=='undefined'&&sb)?sb:(window.sb||null);}catch(e){return window.sb||null;}}
  function css(){if(document.getElementById('rpbs-css'))return;var s=document.createElement('style');s.id='rpbs-css';
    s.textContent='#t1 #mv2-fresh,#t1 .kpi-grid[data-sec="📌 KPI"],#t1 #funnel-strip,#t1 > .sec-nav,#t1 [data-sec="📈 추세 그래프"],#t1 [data-sec="🏆 네이버 순위"],#t1 .rpbs-old{display:none!important}'
    +'#rpbs .bar{display:flex;height:12px;border-radius:3px;overflow:hidden;min-width:150px;background:#f1f5f9}#rpbs .bar i{display:block;height:100%}#rpbs .b1{background:#16a34a}#rpbs .b2{background:#86efac}#rpbs .b3{background:#f59e0b}#rpbs .b4{background:#cbd5e1}'
    +'#rpbs .lg{display:flex;gap:12px;flex-wrap:wrap;font-size:.76rem;color:#475569;margin:6px 0 0}#rpbs .lg i{display:inline-block;width:10px;height:10px;border-radius:2px;margin-right:4px;vertical-align:-1px}'
    +'#rpbs .cv{position:relative;height:230px}#rpbs .cc{border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px}#rpbs .cc small{font-size:.8rem;color:#475569;font-weight:700;display:block;margin-bottom:6px}'
    +'#rpbs details{border:1px solid #e2e8f0;border-radius:10px;margin-top:10px;background:#fff}#rpbs details>summary{padding:11px 14px;font-size:.86rem;font-weight:700;color:#334155;cursor:pointer}#rpbs details>summary span{font-weight:500;color:#64748b;font-size:.78rem;margin-left:6px}#rpbs details>div.in{padding:0 14px 14px}'
    +'#rpbs .mb{border:1px solid #e2e8f0;background:#fff;border-radius:7px;padding:5px 12px;font-size:.8rem;color:#334155;cursor:pointer;margin-top:8px}'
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
    tidy(p);return h;}
  function tidy(p){try{
    var tg=p.querySelector('[data-sec="📈 추세 그래프"]'),bn=tg&&tg.previousElementSibling;
    if(bn&&bn.id!=='rpbs'&&!bn.getAttribute('data-sec')&&bn.textContent.indexOf('측정 기준이 다릅니다')>=0)bn.classList.add('rpbs-old');
    var kin=document.getElementById('kin-strip'),cs=document.getElementById('tcs');
    if(kin&&cs&&kin.parentNode!==cs){kin.removeAttribute('data-sec');var f=cs.firstElementChild;cs.insertBefore(kin,f?f.nextSibling:null);
      if(!window.__rpbsCS&&typeof window.loadCS==='function'){window.__rpbsCS=1;var g=window.loadCS;window.loadCS=function(){var r=g.apply(this,arguments);try{if(typeof loadKinStatus==='function')loadKinStatus();}catch(e){}return r;};}
      try{if(typeof loadKinStatus==='function')loadKinStatus();}catch(e){}}
  }catch(e){}}
  function band(b){if(!b||!Number(b.n))return '<span class="mu">측정 대기</span>';var n=Number(b.n);function w(v){return (Number(v)||0)/n*100;}
    return '<div class="bar" title="1페이지 '+N(b.p1)+' · 11~30위 '+N(b.p2)+' · 31~90위 '+N(b.p3)+' · 90위 밖 '+N(b.out)+'"><i class="b1" style="width:'+w(b.p1)+'%"></i><i class="b2" style="width:'+w(b.p2)+'%"></i><i class="b3" style="width:'+w(b.p3)+'%"></i><i class="b4" style="width:'+w(b.out)+'%"></i></div><span class="mu">'+N(b.p1)+' · '+N(b.p2)+' · '+N(b.p3)+' · '+N(b.out)+'</span>';}
  function charts(){
    CH.forEach(function(c){try{c.destroy();}catch(e){}});CH=[];if(typeof Chart==='undefined'||!D)return;
    var R=D['순위구간_일']||[],G=D['구글_일']||[],A=(D['변경기록']||[]).filter(function(a){return a['대상']==='네이버 순위';});
    var tk={color:'#64748b',font:{size:12}},c1=document.getElementById('rpbs-c1'),c2=document.getElementById('rpbs-c2');
    if(c1&&R.length){var lb=R.map(function(x){return String(x['일자']).slice(5);});
      var marks={id:'rpbsMarks',afterDatasetsDraw:function(ch){var x=ch.scales.x,y=ch.scales.y,c=ch.ctx;A.forEach(function(a){var i=lb.indexOf(String(a['일자']).slice(5));if(i<0)return;var px=x.getPixelForValue(i),mv=a['종류']==='측정변경';
        c.save();if(mv){px=px-(x.getPixelForValue(1)-x.getPixelForValue(0))/2;c.strokeStyle='#475569';c.setLineDash([4,3]);c.lineWidth=1.2;c.beginPath();c.moveTo(px,y.top);c.lineTo(px,y.bottom);c.stroke();c.setLineDash([]);c.fillStyle='#334155';c.font='12px sans-serif';c.textAlign='left';c.fillText(String(a['내용']).split('(')[0].split(' — ')[0].slice(0,18),px+4,y.top+24);}
        else{c.fillStyle='#dc2626';c.beginPath();c.moveTo(px-5,y.top-1);c.lineTo(px+5,y.top-1);c.lineTo(px,y.top+7);c.closePath();c.fill();}c.restore();});}};
      function ds(l,k,col){return {label:l,data:R.map(function(x){return Number(x[k])||0;}),backgroundColor:col,stack:'s'};}
      CH.push(new Chart(c1.getContext('2d'),{type:'bar',data:{labels:lb,datasets:[ds('1페이지','p1','#16a34a'),ds('11~30위','p2','#86efac'),ds('31~90위','p3','#f59e0b'),ds('순위 밖','out','#cbd5e1')]},
        options:{responsive:true,maintainAspectRatio:false,animation:false,layout:{padding:{top:10}},plugins:{legend:{display:false},tooltip:{mode:'index',intersect:false}},scales:{x:{stacked:true,ticks:tk,grid:{display:false}},y:{stacked:true,ticks:tk,title:{display:true,text:'키워드 수',color:'#64748b',font:{size:12}}}}},plugins:[marks]}));}
    if(c2&&G.length){var days=[],seen={};G.forEach(function(x){var d=String(x['일자']);if(!seen[d]){seen[d]=x['잠정']?2:1;days.push(d);}});days.sort();days=days.slice(-14);
      var chs=['블A티스토리','블B티스토리','블C티스토리'],cl=['#2563eb','#059669','#d97706'],firstP=-1;days.forEach(function(d,i){if(firstP<0&&seen[d]===2)firstP=i;});
      CH.push(new Chart(c2.getContext('2d'),{type:'line',data:{labels:days.map(function(d){return d.slice(5);}),datasets:chs.map(function(ch,i){return {label:ch.replace('티스토리',''),data:days.map(function(d){var r=G.filter(function(x){return x['채널']===ch&&String(x['일자'])===d;})[0];return r?Number(r['노출'])||0:null;}),borderColor:cl[i],backgroundColor:cl[i],pointRadius:2,borderWidth:2,tension:.25,segment:{borderDash:function(c){return firstP>=0&&c.p1DataIndex>=firstP?[5,4]:undefined;}}};})},
        options:{responsive:true,maintainAspectRatio:false,animation:false,plugins:{legend:{position:'top',align:'end',labels:{color:'#475569',font:{size:12},boxWidth:12}},tooltip:{mode:'index',intersect:false}},scales:{x:{ticks:tk,grid:{display:false}},y:{beginAtZero:true,ticks:tk,title:{display:true,text:'하루 노출',color:'#64748b',font:{size:12}}}}}}));}
  }
  function st(c){return c==='정상'?'ok':(c==='주의'?'wn':'bd');}
  function diff(a,b,unit){if(b==null||a==null)return '';var d=a-b;if(!b&&!a)return '<span class="mu">변화 없음</span>';
    var c=d>0?'up':(d<0?'dn':'mu');return '<span class="'+c+'">'+(unit||'전달')+' '+N(b)+' → '+(d>0?'+':'')+N(d)+'</span>';}
  function tagV(t){var m={'주력':'ok','육성':'bl','점검':'wn','교체':'nt'};return '<span class="cp '+(m[t]||'nt')+'">'+E(t)+'</span>';}
  function tagT(t){var m={'점검':'bd','제목 교체':'wn','순위 올리기':'bl','홈 링크':'bl'};return '<span class="cp '+(m[t]||'nt')+'">'+E(t==='제목 교체'?'첫 문장 보강':t)+'</span>';}
  function rk(v){return v==null?'<span class="mu">밖</span>':N(v);}
  function r2(v){return v==null?'<span class="mu">—</span>':(Number(v)>100?'<span class="mu">밖</span>':N(v));}
  function spark(arr,key,lastPartial){var mx=1;arr.forEach(function(x){var v=Number(x[key])||0;if(v>mx)mx=v;});
    return '<div class="sp">'+arr.map(function(x,i){var v=Number(x[key])||0;return '<i'+(lastPartial&&i===arr.length-1?' class="ls"':'')+' style="height:'+Math.max(4,Math.round(v/mx*100))+'%" title="'+E(String(x.wk).slice(5))+' 주 · '+N(v)+'"></i>';}).join('')+'</div>';}
  function paint(){
    var h=host();if(!h)return;css();
    if(ERR){h.innerHTML='<h3>블로그 통계</h3><div class="nt2" style="color:#b91c1c">자료를 불러오지 못했습니다: '+E(ERR)+'</div>';return;}
    if(!D){h.innerHTML='<h3>블로그 통계</h3><div class="nt2">불러오는 중…</div>';return;}
    var K=D.kpi||{},K2=D['kpi28']||{},Q=D['품질']||[],o='';
    o+='<div style="display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:6px"><h3>블로그 통계</h3><span class="nt2" style="margin:0">계산 '+E(D['계산시각']||'—')+' · 하루 4회 갱신(09:21·13:21·17:21·22:21) · 품질 검사 '+E(K['검사일']||'—')+'</span></div>';
    /* 1 수집 상태 — 문제 있는 것만 색, 나머지는 한 칸 */
    var bad=Q.filter(function(q){return q['상태']!=='정상';}),good=Q.filter(function(q){return q['상태']==='정상';});
    o+='<div class="lb">1 · 수집 상태</div><div class="chips">'+bad.map(function(q){return '<span class="cp '+st(q['상태'])+'" title="기준: '+E(q['기준'])+'">'+E(q['항목'])+' · '+E(String(q['값']).split(' — ')[0])+'</span>';}).join('')
      +'<span class="cp ok" title="'+E(good.map(function(q){return q['항목']+' '+String(q['값']).split(' — ')[0];}).join(' / '))+'">'+(bad.length?'그 밖 ':'')+good.length+'항목 정상</span>'
      +'<span class="cp nt" title="2026-09-28 대표 결정으로 수동 업로드 제외 · 글별 성과는 홈 방문으로 잰다">네이버 글별 조회 · 수집 안 함</span></div>';
    /* 2 핵심 숫자 — 성과 28일 · 흐름 7일 */
    var hv=K2['홈방문_28']!=null?K2['홈방문_28']:K['홈방문_30'],hp=K2['홈방문_28']!=null?K2['홈방문_이전28']:K['홈방문_이전30'],iv=K2['문의_28']!=null?K2['문의_28']:K['문의_30'],ip=K2['문의_28']!=null?K2['문의_이전28']:K['문의_이전30'];
    o+='<div class="lb">2 · 핵심 숫자 <span class="mu" style="font-weight:500">— 성과는 28일, 흐름은 7일</span></div><div class="k4">'
      +'<div class="kc"><small>블로그 → 홈 방문 (28일)</small><b>'+N(hv)+' <i>건</i></b>'+diff(hv,hp,'앞 28일')+'</div>'
      +'<div class="kc"><small>블로그 경유 문의 (28일)</small><b>'+N(iv)+' <i>건</i></b>'+diff(iv,ip,'앞 28일')+'</div>'
      +'<div class="kc"><small>네이버 방문자 (7일)</small><b>'+N(K['네이버방문_7'])+' <i>명</i></b>'+diff(K['네이버방문_7'],K['네이버방문_이전7'],'앞 7일')+'</div>'
      +'<div class="kc"><small>티스토리 구글 클릭 (28일 · 확정분)</small><b>'+N(K['구글클릭_28'])+' <i>회 · 노출 '+N(K['구글노출_28'])+'</i></b>'+diff(K['구글클릭_28'],K['구글클릭_이전28'],'앞 28일')+'</div>'
      +'</div>';
    /* 3 할 일 */
    var T=(D['할일']||[]).slice(0,3),TR=D['추적할일']||[];
    o+='<div class="lb">3 · 이번 주 할 일</div><div class="td">'+(T.length?T.map(function(t){return '<div class="tr">'+tagT(t['종류'])+'<span>'+E(t['내용'])+'</span></div>';}).join(''):'<div class="tr"><span class="mu">자동으로 고른 할 일이 없습니다.</span></div>')+'</div>';
    if(TR.length)o+='<div class="nt2">추적 중인 할 일 '+TR.length+'건 — '+TR.slice(0,3).map(function(x){return E(x['할일'])+' ('+E(x['상태']||'')+(x['기한']?' · 기한 '+E(x['기한']):'')+(x['판정']?' · '+E(x['판정']):'')+')';}).join(' / ')+'</div>';
    /* 4 블로그별 — 28일 · 순위 구간 */
    var C=D['채널']||[],C28=D['채널28']||{},RC=D['순위구간_채널']||{},has28=!!D['채널28'];
    o+='<div class="lb">4 · 블로그별 한 줄 <span class="mu" style="font-weight:500">— '+(has28?'최근 28일':'이번 달')+'</span></div><div class="tw"><table><tr><th class="l">블로그</th><th>방문·조회</th><th class="l">블로그탭 순위 구간 (고정 묶음)</th><th>검색 유입</th><th>구글 클릭</th><th>홈으로</th><th>주력 글</th></tr>'
      +C.map(function(c){var ch=c['채널'],nv=String(ch).indexOf('네이버')>=0,x=C28[ch]||{};
        var vis=has28?x['방문']:c['방문_이번달'],sr=has28?x['검색유입']:c['검색유입_이번달'],gc=has28?x['구글클릭']:c['구글클릭_이번달'],hm=has28?x['홈으로']:c['홈으로_이번달'];
        return '<tr><td class="l"><b>'+E(ch)+'</b></td><td>'+N(vis)+'</td><td class="l">'+(nv?band(RC[ch]):'<span class="mu">—</span>')+'</td><td>'+(nv?'<span class="mu">—</span>':N(sr))+'</td><td>'+(nv?'<span class="mu">—</span>':N(gc))+'</td><td>'+N(hm)+'</td><td>'+N(c['주력글'])+'</td></tr>';}).join('')
      +'</table></div><div class="lg"><span><i class="b1"></i>1페이지(1~10위)</span><span><i class="b2"></i>11~30위</span><span><i class="b3"></i>31~90위</span><span><i class="b4"></i>90위 밖</span></div>'
      +'<div class="nt2">방문·조회 = 네이버는 방문자 수, 티스토리는 관리자 통계 조회 수(주 1회 수집 · 기준 '+E(D['티스토리_기준일']||(C[3]||{})['티스토리_기준일']||'—')+'). 순위 구간 = 매일 같은 키워드(고정 묶음)를 잰 개수(측정일 '+E(K['순위_측정일'])+' · '+N(K['고정_측정수'])+' / '+N(K['고정_전체'])+'개 측정). 홈으로 = 글에 붙인 꼬리표로 센 홈A·B 방문'
      +(Number(has28?D['홈으로_미분류_28']:K['홈으로_미분류_이번달'])?' · 꼬리표 없는 블로그 유입 '+N(has28?D['홈으로_미분류_28']:K['홈으로_미분류_이번달'])+'건은 블로그를 가리지 못해 표에서 뺐습니다(핵심 숫자에는 포함)':'')+'.</div>';
    /* 5 매출 키워드 성적 — 매출 키워드 대장 × 검색량 층 */
    var RK=D['매출키워드'];
    if(RK&&RK['층']){var LY=RK['층'].filter(function(x){return x['층']==='앵커'||x['층']==='일반'||x['층']==='구매 롱테일';}),LS=RK['목록']||[],hint={'앵커':'월 180~5,000 · 방문을 만드는 말','일반':'월 100~179','구매 롱테일':'월 100 미만 · 문의 직전에 치는 말'};
      o+='<div class="lb">5 · 매출 키워드 성적 <span class="mu" style="font-weight:500">— 매출 키워드 대장 '+N(RK['전체'])+'개 중 네이버 블로그 배분 대상</span></div><div class="tw"><table><tr><th class="l">검색량 층</th><th>키워드</th><th>순위 측정</th><th>1페이지</th><th>11~30위</th><th>31~90위</th><th>글 있음</th><th>홈으로</th></tr>'
        +LY.map(function(x){return '<tr><td class="l"><b>'+E(x['층'])+'</b> <span class="mu">'+E(hint[x['층']]||'')+'</span></td><td>'+N(x['키워드'])+'</td><td>'+N(x['측정'])+' <span class="mu">(고정 '+N(x['고정'])+')</span></td><td>'+N(x['p1'])+'</td><td>'+N(x['p2'])+'</td><td>'+N(x['p3'])+'</td><td>'+N(x['글있음'])+'</td><td>'+N(x['홈방문'])+'</td></tr>';}).join('')+'</table></div>'+(function(){var IP=D['문의_경로']||[],IM=D['문의_월별']||[];if(!IP.length)return '';var pc=function(a,b){return Number(b)?Math.round(Number(a)/Number(b)*100)+'%':'-';};return '<div class="nt2" style="margin-top:10px;color:#334155"><b>문의 경로 (최근 '+N(D['문의_기간'])+'일 · '+N(D['문의_전체'])+'건)</b> — '+IP.map(function(x){return E(x['경로'])+' <b>'+N(x['문의'])+'</b>';}).join(' · ')+'</div>'+'<div class="tw" style="margin-top:6px"><table><tr><th class="l">접수 월</th><th>문의</th><th>견적 발송</th><th>견적 비율</th><th>검색·AI·블로그 경유</th><th>그중 견적</th></tr>'+IM.map(function(x){return '<tr><td class="l">'+E(x['월'])+'</td><td>'+N(x['문의'])+'</td><td>'+N(x['견적'])+'</td><td>'+pc(x['견적'],x['문의'])+'</td><td>'+N(x['검색AI'])+'</td><td>'+N(x['검색AI_견적'])+'</td></tr>';}).join('')+'</table></div>'+'<div class="nt2">문의는 키워드가 아니라 경로로 봅니다(어느 검색어로 왔는지는 대부분 알 수 없음). 견적 발송 = 시스템 견적 + 메일로 보낸 견적서.</div>';})()
        +'<details data-od="rk"'+(OD.rk?' open':'')+'><summary>키워드별 보기 <span>층마다 등급 높은 순 15개 · 연결 상품 · 지금 순위</span></summary><div class="in"><div class="tw"><table><tr><th class="l">층</th><th class="l">키워드</th><th class="l">블로그</th><th>등급</th><th>월 검색</th><th class="l">매출 단계</th><th class="l">연결 상품</th><th>순위</th><th>글</th><th>홈으로</th></tr>'
        +LS.map(function(x){return '<tr><td class="l">'+E(x['층'])+'</td><td class="l"><b>'+E(x['키워드'])+'</b></td><td class="l">'+E(String(x['채널']).replace('네이버',''))+'</td><td>'+E(x['등급'])+'</td><td>'+N(x['검색량'])+'</td><td class="l">'+E(x['매출단계']||'')+'</td><td class="l">'+E(x['연결상품']||'')+'</td><td>'+(x['순위']==null?'<span class="mu">'+(x['고정']?'측정 대기':'미측정')+'</span>':(Number(x['순위'])>100?'<span class="mu">밖</span>':N(x['순위'])))+'</td><td>'+N(x['글수'])+'</td><td>'+N(x['홈방문'])+'</td></tr>';}).join('')+'</table></div></div></details>'
        +'<div class="nt2">검색량 층은 회사 기준(일반 100 · 앵커 180~5,000)입니다. 순위는 네이버 블로그탭, 홈으로는 그 키워드를 다룬 글의 최근 90일 값입니다. 고정 = 매일 재는 키워드(S·A등급 앵커 등 '+N(LY.reduce(function(a,x){return a+(Number(x['고정'])||0);},0))+'개) — 하루 측정 한도 360개 안에서 우선순위로 골랐습니다. 블로그 배분이 없는 매출 키워드 '+N(RK['블로그배분없음'])+'개는 홈·자료실 몫이라 여기서 뺐습니다.</div>';}
    /* 6 흐름 그래프 2 */
    if(D['순위구간_일']||D['구글_일'])o+='<div class="lb">6 · 흐름 (14일)</div><div class="g2"><div class="cc"><small>네이버 블로그탭 순위 구간 — 고정 묶음</small>'+((D['순위구간_일']||[]).length?'<div class="cv"><canvas id="rpbs-c1"></canvas></div>':'<div class="cv" style="display:flex;align-items:center;justify-content:center;text-align:center;color:#64748b;font-size:.82rem;line-height:1.8">고정 묶음을 매출 키워드 기준으로 바꾼 직후입니다.<br>묶음의 절반 이상을 잰 날부터 막대가 쌓입니다.<br>바꾸기 전(옛 묶음) 1페이지: 12/9 22개 → 12/22 3개</div>')+'<div class="lg"><span><i class="b1"></i>1페이지</span><span><i class="b2"></i>11~30위</span><span><i class="b3"></i>31~90위</span><span><i class="b4"></i>순위 밖</span><span style="color:#dc2626">▼ 순위가 실제로 바뀐 날</span></div></div>'
      +'<div class="cc"><small>티스토리 구글 하루 노출</small><div class="cv"><canvas id="rpbs-c2"></canvas></div><div class="lg"><span>점선 = 최근 3일(구글이 나중에 더 채우는 잠정값)</span></div></div></div>'
      +'<div class="nt2">순위는 평균이 아니라 구간별 개수로 봅니다 — 평균순위는 재는 범위가 바뀌거나 키워드가 순위에서 빠지면 값이 흔들립니다. 12/14까지는 30위까지만 쟀기 때문에 그 전의 「순위 밖」에는 31~90위가 섞여 있습니다.</div>';
    /* 6 접는 칸 — 글 성적표 */
    var V=D['판정수']||{},LA=(D['글대장']||[]).filter(function(x){return x['판정']===vf;}),L=more?LA:LA.slice(0,5);
    o+='<details data-od="led"'+(OD.led?' open':'')+'><summary>글 성적표 <span>주력 '+N(V['주력']||0)+' · 육성 '+N(V['육성']||0)+' · 점검 '+N(V['점검']||0)+' · 교체 '+N(V['교체']||0)+' — 글 1편 = 1줄</span></summary><div class="in"><div class="ft">'+['주력','육성','점검','교체'].map(function(v){return '<button data-vf="'+v+'" class="'+(v===vf?'on':'')+'">'+v+' '+N(V[v]||0)+'</button>';}).join('')
      +'<span class="nt2" style="margin:0 0 0 6px;align-self:center">대기(발행 30일 미만) '+N(V['대기']||0)+' · 순위 추적 끝난 네이버 글 '+N(V['미측정']||0)+'</span></div>'
      +'<div class="tw"><table><tr><th class="l">블로그</th><th class="l">글 · 키워드</th><th>발행</th><th>7일</th><th>30일</th><th>지금</th><th>구글 노출</th><th>클릭</th><th>홈으로</th><th>문의</th><th class="l">사유</th></tr>'
      +(L.length?L.map(function(x){var nv=x['채널'].indexOf('네이버')>=0;return '<tr><td class="l">'+E(x['채널'])+'</td><td class="l w"><a href="'+E(x['외부_url'])+'" target="_blank" rel="noopener">'+E(x['제목']||x['핵심키워드'])+'</a><br><span class="mu">'+E(x['핵심키워드']||'')+(x['월검색량']!=null?' · 월 검색 '+N(x['월검색량']):'')+'</span></td><td>'+E(String(x['발행일']).slice(2))+'</td><td>'+r2(x['순위_7일'])+'</td><td>'+r2(x['순위_30일'])+'</td><td>'+(nv?rk(x['네이버_순위']):(x['구글순위_28일']==null?'<span class="mu">—</span>':N(x['구글순위_28일'])))+'</td><td>'+(nv?'<span class="mu">—</span>':N(x['노출_28일']))+'</td><td>'+(nv?'<span class="mu">—</span>':N(x['클릭_28일']))+'</td><td>'+N(x['홈방문_90일'])+'</td><td>'+N(x['문의_90일'])+'</td><td class="l">'+tagV(x['판정'])+' <span class="mu">'+E(x['사유'])+'</span></td></tr>';}).join(''):'<tr><td class="l mu" colspan="11">해당 글이 없습니다.</td></tr>')
      +'</table></div>'+(LA.length>5?'<button class="mb" data-more="1">'+(more?'위 5편만 보기':'더 보기 ('+LA.length+'편까지)')+'</button>':'')
      +'<div class="nt2">주력 = 문의·홈 방문 2건 이상·1페이지·클릭이 기준선 2배 / 육성 = 노출·순위는 있음 / 점검 = 1페이지였다가 밀림·검색량 미확인 / 교체 = 90일 노출·순위 없음 + 월 검색 100 미만. 「지금」 = 네이버는 블로그탭 순위, 티스토리는 구글 평균 순위(28일). 홈으로·문의는 글 단위라 최근 90일로 봅니다.</div></div></details>';
    /* 검색어 구역 */
    var G=D['구역']||[];function qt(name,hint){var r=G.filter(function(x){return x['구역']===name;});
      return '<div><div class="lb" style="margin-top:0">'+(name==='제목 손보기'?'첫 문장·요약 보강':name)+' <span class="mu" style="font-weight:500">— '+hint+'</span></div><div class="tw"><table><tr><th class="l">블로그</th><th class="l">검색어</th><th>노출</th><th>클릭</th><th>순위</th></tr>'+(r.length?r.map(function(x){return '<tr><td class="l">'+E(x['채널'])+'</td><td class="l">'+E(x['검색어'])+'</td><td>'+N(x['노출'])+'</td><td>'+N(x['클릭'])+'</td><td>'+N(x['순위'])+'</td></tr>';}).join(''):'<tr><td class="l mu" colspan="5">없음</td></tr>')+'</table></div></div>';}
    o+='<details data-od="qz"'+(OD.qz?' open':'')+'><summary>티스토리 구글 검색어 — 손볼 곳 <span>첫 문장·요약 보강 · 순위 올리기</span></summary><div class="in"><div class="g2">'+qt('제목 손보기','순위는 좋은데 안 눌림 · 제목은 그대로 두고 첫 문장만')+qt('순위 올리기','눌리는데 순위가 낮음')+'</div><div class="nt2">구글 서치콘솔 최근 90일 · 노출 20 이상 검색어를 블로그 평균 순위·클릭률로 나눈 것(구글 공식 분석법). 구글이 가린 검색어는 빠져 합계가 글 합계보다 작습니다.</div></div></details>';
    /* 12주 흐름 + 변경 기록 */
    var W=D['주별']||[],A=D['변경기록']||[];
    function sc(t,key,foot){var last=W.length?W[W.length-1][key]:null;return '<div class="spc"><small>'+t+'</small>'+spark(W,key,true)+'<em>'+foot+' · 이번 주(진행 중) '+N(last)+'</em></div>';}
    o+='<details data-od="wk"'+(OD.wk?' open':'')+'><summary>12주 흐름과 변경 기록 <span>측정 방식·외부 변화 '+A.length+'건</span></summary><div class="in"><div class="k4">'+sc('네이버 방문자 (주 합)','네이버방문','3블로그 합')+sc('블로그 → 홈 방문 (주 합)','홈방문','홈A·B')+sc('티스토리 구글 클릭 (주 합)','구글클릭','3블로그 합')+'</div>'
      +'<div style="margin-top:10px;border:1px solid #e2e8f0;border-radius:10px;padding:6px 12px">'+A.map(function(a){return '<div class="an"><b>'+E(String(a['일자']).slice(2))+'</b><span class="cp nt" style="margin-right:6px">'+E(a['대상'])+'</span>'+E(a['내용'])+'</div>';}).join('')+'</div></div></details>';
    h.innerHTML=o;
    Array.prototype.forEach.call(h.querySelectorAll('button[data-vf]'),function(b){b.onclick=function(){vf=b.getAttribute('data-vf');more=false;paint();};});
    Array.prototype.forEach.call(h.querySelectorAll('button[data-more]'),function(b){b.onclick=function(){more=!more;paint();};});
    Array.prototype.forEach.call(h.querySelectorAll('details[data-od]'),function(d){d.addEventListener('toggle',function(){OD[d.getAttribute('data-od')]=d.open;});});
    try{charts();}catch(e){}
    try{d7();}catch(e){}
  }
  function d7(){var S=D&&D['d7분리'],nv=document.getElementById('cd-naver');if(!S||!nv)return;var el=document.getElementById('rpbs-d7');
    if(!el){el=document.createElement('div');el.id='rpbs-d7';el.style.cssText='background:#fff;border:1px solid #bbf7d0;border-radius:8px;padding:10px 12px;margin:0 0 12px;font-size:.8rem;line-height:1.7;color:#334155';nv.parentNode.insertBefore(el,nv.nextSibling);}
    el.innerHTML='<b>발행 7일째 1페이지 진입 — 최근 28일 발행분과 전체 누적</b> <span style="color:#b45309">(발행 7일째 기준 · 지금 순위 아님)</span><br>'+S.map(function(x){return E(x['채널'])+' · 최근 '+N(x['최근_편'])+'편 중 <b>'+N(x['최근_p1'])+'편</b> / 전체 '+N(x['전체_편'])+'편 중 '+N(x['전체_p1'])+'편';}).join('<br>');}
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
      try{SB().auth.onAuthStateChange(function(ev){if(ev==='SIGNED_IN'&&!D)setTimeout(load,300);});}catch(e){}
      if(!D&&tries<40)setTimeout(function(){if(!D&&!ERR)boot();},1500);
      return;}
    if(tries<40)setTimeout(boot,500);
  }
  window.RP_BLOG_STATS_RELOAD=load;
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
