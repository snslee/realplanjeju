/* rp-yt-ops.js v1.3 · v1.3 교체 대장 결과 칸 = 유튜브 판정 + 시청 시간 점유율 + 배운 것 · 저장 때 메모가 지워지던 것 수리 · 2026-12-23 SYS · v1.2 판정 규칙 v2(자연 조회 × 만족 · 직전 10편 중앙값) + ③ 편 카드 「다음 편에 반영할 것」 · 2026-12-22 SYS · v1.1 판정 자동 확정(fn_yt_auto_judge · 매일 10:23) 표시 · 대표는 「바꾸기」만 · 마케팅 운영 › 유튜브 운영 › 리얼플랜여행 › ④ 성과·판정 아래 「데이터 판정」 칸
   판정 대기 · 교체 판단표 · 편별 진단 카드 · 교체 이력·A/B 대장
   원천 = rpc_yt_ops_plus · rpc_yt_ep_diag · rpc_yt_judge_confirm · rpc_yt_change_log_save
   롤백 = marketing.html 의 이 스크립트 한 줄 제거 */
(function(){
  if(window.RP_YT_OPS)return;window.RP_YT_OPS='1.2';
  var RULE={ctrLow:2.5,impMin:10000,impSmall:5000,ctrGood:5,h30Min:50,searchShare:30};
  var SRC={SUBSCRIBER:'탐색(홈·구독 피드)',YT_SEARCH:'유튜브 검색',RELATED_VIDEO:'추천 영상',ADVERTISING:'광고',SHORTS:'쇼츠 피드',EXT_URL:'외부 링크',NO_LINK_OTHER:'기타',PLAYLIST:'재생목록',YT_CHANNEL:'채널 페이지',YT_OTHER_PAGE:'유튜브 기타',NOTIFICATION:'알림',END_SCREEN:'종료 화면',HASHTAGS:'해시태그',SHORTS_CONTENT_LINKS:'쇼츠 연결 링크'};
  var QD={A:'키울 것',B:'유지 보완',C:'제목·썸네일 보완',D:'주제 교체'};
  var D=null,ERR=null,busy=false,fmt='롱폼',openNo=null,DG={},editing=null,msg='';
  function E(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
  function N(v){return v==null?'—':Number(v).toLocaleString('ko-KR');}
  function P(v,d){return v==null?'—':Number(v).toFixed(d==null?1:d)+'%';}
  function pct(a,b){return b?Math.round(a/b*1000)/10:null;}
  function chip(t,c){var m={r:'background:#fef2f2;color:#b91c1c;border-color:#fecaca',y:'background:#fffbeb;color:#92400e;border-color:#fde68a',g:'background:#f0fdf4;color:#166534;border-color:#bbf7d0',b:'background:#eff6ff;color:#1d4ed8;border-color:#bfdbfe',n:'background:#f1f5f9;color:#475569;border-color:#e2e8f0'};
    return '<span class="trv-chip" style="'+m[c||'n']+'">'+E(t)+'</span>';}
  function bar(p,mx,col){var w=Math.max(2,Math.min(100,Math.round((p||0)/(mx||1)*100)));return '<span class="ytp-bar"><i style="width:'+w+'%;background:'+(col||'#3b82f6')+'"></i></span>';}
  function css(){if(document.getElementById('ytp-css'))return;var s=document.createElement('style');s.id='ytp-css';
    s.textContent='#ytp{margin-top:14px}#ytp .ytp-k{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:8px;margin:8px 0 12px}'
    +'#ytp .ytp-c{border:1px solid #e2e8f0;border-radius:9px;background:#fff;padding:10px 12px}#ytp .ytp-c small{display:block;font-size:.72rem;color:#64748b}#ytp .ytp-c b{font-size:1.25rem;line-height:1.3}#ytp .ytp-c span{font-size:.7rem;color:#64748b}'
    +'#ytp .ytp-w{overflow-x:auto;border:1px solid #e2e8f0;border-radius:9px;background:#fff;margin-bottom:6px}#ytp table{width:100%;border-collapse:collapse;font-size:.76rem}'
    +'#ytp th{background:#f8fafc;padding:7px 6px;white-space:nowrap;font-weight:700;color:#334155;text-align:right}#ytp td{padding:6px;border-top:1px solid #e2e8f0;text-align:right;white-space:nowrap}'
    +'#ytp th.l,#ytp td.l{text-align:left}#ytp td.wr{white-space:normal;min-width:220px}#ytp .ep{cursor:pointer;color:#1d4ed8;font-weight:700}#ytp .ep:hover{text-decoration:underline}#ytp .tt{color:#64748b;font-weight:400}'
    +'#ytp .r{color:#b91c1c;font-weight:700}#ytp .g{color:#166534;font-weight:700}#ytp .y{color:#92400e;font-weight:700}#ytp .m{color:#94a3b8}'
    +'#ytp .ytp-n{font-size:.72rem;color:#64748b;margin:0 0 12px;line-height:1.55}#ytp .ytp-t{display:flex;gap:4px;margin:0 0 6px}#ytp .ytp-t button{border:1px solid #e2e8f0;background:#fff;border-radius:7px;padding:4px 10px;font-size:.74rem;font-weight:700;color:#64748b;cursor:pointer}#ytp .ytp-t button.on{background:#2563eb;color:#fff;border-color:#2563eb}'
    +'#ytp .bt{border:0;border-radius:6px;background:#2563eb;color:#fff;font-size:.72rem;font-weight:700;padding:4px 9px;cursor:pointer}#ytp .bt2{border:1px solid #cbd5e1;border-radius:6px;background:#fff;color:#475569;font-size:.72rem;padding:3px 8px;cursor:pointer}'
    +'#ytp select,#ytp input{border:1px solid #cbd5e1;border-radius:6px;font-size:.74rem;padding:3px 5px;background:#fff}#ytp input.w{width:100%;min-width:200px}'
    +'#ytp .ytp-bar{display:inline-block;width:90px;height:8px;background:#e2e8f0;border-radius:3px;vertical-align:middle;overflow:hidden;margin-right:5px}#ytp .ytp-bar i{display:block;height:100%}'
    +'#ytp .ytp-g{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px}#ytp .ytp-m{font-size:.74rem;border-radius:8px;padding:7px 10px;margin:0 0 8px}'
    +'#ytp .ytp-d{border:2px solid #bfdbfe;border-radius:10px;background:#f8fbff;padding:12px;margin:0 0 12px}';
    document.head.appendChild(s);}
  function box(){var p=document.getElementById('trv2-p4');if(!p)return null;var b=document.getElementById('ytp');
    if(!b){css();b=document.createElement('div');b.id='ytp';b.className='trv-box';b.style.padding='12px';p.appendChild(b);
      b.addEventListener('click',onClick);}return b;}
  function eps(f){return (D.eps||[]).filter(function(e){return e.fmt===f;});}
  function med(f){return D.med&&D.med[f]?D.med[f].m:null;}
  function waiting(e){return !e.judge&&/^[ABCD]$/.test(e.k2||'');}
  function replaceJudge(e){
    var se=pct(e.se,e.tot)||0;
    if(e.ctr==null||e.imp==null)return ['n','측정 부족','클릭률 또는 노출 값이 아직 없습니다',null];
    if(e.ctr<RULE.ctrLow&&e.imp>=RULE.impMin)return se>=RULE.searchShare?['r','제목 교체 후보','검색 비중이 큰데 안 눌림 → 유입 검색어를 제목 맨 앞에','제목']:['r','썸네일 교체 후보','홈·추천에 노출은 됐는데 안 눌림 → 썸네일 A/B 테스트','썸네일'];
    if(e.ctr<RULE.ctrLow)return ['y','노출 부족 · 관찰','노출이 더 쌓인 뒤 판단 · 주제 수요도 함께 확인',null];
    if(e.ctr>=RULE.ctrGood&&e.h30!=null&&e.h30<RULE.h30Min)return ['y','도입부 점검','눌렀는데 30초 안에 절반 넘게 이탈 → 제목 약속과 첫 장면 맞추기',null];
    if(e.imp<RULE.impSmall)return ['n','주제 수요 작음','클릭률은 정상 · 노출 자체가 적음 → 교체보다 주제',null];
    return ['g','유지','교체 불필요',null];}
  function render(){
    var b=box();if(!b)return;
    if(ERR){b.innerHTML='<h4 class="trv2-h">데이터 판정</h4><p class="ytp-n" style="color:#b91c1c">⛔ 읽기 실패: '+E(ERR)+'</p>';return;}
    if(!D){b.innerHTML='<h4 class="trv2-h">데이터 판정</h4><p class="ytp-n">불러오는 중…</p>';return;}
    var L=eps('롱폼'),S=eps('쇼츠'),wl=L.filter(waiting).length,ws=S.filter(waiting).length;
    var lo=L.filter(function(e){return !e.ad_ep;}),h30ok=lo.filter(function(e){return e.h30!=null&&e.h30>=RULE.h30Min;}).length,h30n=lo.filter(function(e){return e.h30!=null;}).length;
    var sv=0,sa=0;S.forEach(function(e){sv+=e.tot||0;sa+=e.ad||0;});
    var cand=lo.filter(function(e){return replaceJudge(e)[0]==='r';});
    var h='<h4 class="trv2-h">데이터 판정 <span class="tt" style="font-size:.72rem;font-weight:500;color:#94a3b8">· 28일 값 기준 · '+E(D.asof)+' 조회</span></h4>';
    if(msg)h+='<div class="ytp-m" style="background:#f0fdf4;color:#166534;border:1px solid #bbf7d0">'+E(msg)+'</div>';
    h+='<div class="ytp-k">'
      +'<div class="ytp-c"><small>자동 판정 대기</small><b class="'+(wl+ws?'r':'g')+'">'+(wl+ws)+'편</b><br><span>'+(wl+ws?'롱폼 '+wl+' · 쇼츠 '+ws+' · 내일 10:23 자동 확정':'28일이 찬 편은 모두 확정됨')+'</span></div>'
      +'<div class="ytp-c"><small>롱폼 기준선 (최근 10편 중앙값)</small><b>'+N(med('롱폼'))+'회</b><br><span>판정은 편마다 직전 10편 중앙값 대비</span></div>'
      +'<div class="ytp-c"><small>쇼츠 광고 조회 비율</small><b class="y">'+P(pct(sa,sv))+'</b><br><span>판정은 광고를 뺀 자연 조회로</span></div>'
      +'<div class="ytp-c"><small>30초 유지 50% 이상 (롱폼)</small><b>'+h30ok+' / '+h30n+'편</b><br><span>유튜브 기준 「좋은 도입」</span></div>'
      +'<div class="ytp-c"><small>제목·썸네일 교체 후보</small><b class="'+(cand.length?'r':'g')+'">'+cand.length+'편</b><br><span>'+(cand.map(function(e){return E(e.no);}).join(' · ')||'없음')+'</span></div></div>';
    /* 1 판정 대기 */
    var list=eps(fmt),m=med(fmt);
    h+='<h4 class="trv2-h">① 판정 — 28일 값이 차면 데이터로 자동 확정</h4><div class="ytp-t"><button data-f="롱폼" class="'+(fmt==='롱폼'?'on':'')+'">롱폼 '+L.length+'</button><button data-f="쇼츠" class="'+(fmt==='쇼츠'?'on':'')+'">쇼츠 '+S.length+'</button></div>';
    h+='<div class="ytp-w"><table><thead><tr><th class="l">편 · 발행</th><th>28일 조회</th>'+(fmt==='쇼츠'?'<th>자연 조회(추정)</th>':'')+'<th>조회 (직전 10편 대비)</th><th>만족 (기준)</th><th>클릭률</th><th>30초 유지</th><th>평균 시청률</th><th class="l">제안</th><th class="l">판정</th></tr></thead><tbody>';
    list.forEach(function(e){
      var x=e.x2,xc=x==null?'':x>=1?'g':'r',sc=(e.sat==null||e.ms==null)?'':e.sat>=e.ms?'g':'r',sf=function(v){return v==null?'—':(e.fmt==='롱폼'?Number(v).toFixed(2):Number(v).toFixed(1)+'%');};
      var sug=e.k2||'',sl=/^[ABCD]$/.test(sug)?sug:'';
      var act;
      if(!sl&&!e.judge)act='<span class="m">—</span>';
      else if(editing===e.sid)act='<select id="ytp-j">'+['A','B','C','D'].map(function(k){return '<option value="'+k+'"'+(k===(e.judge||sl)?' selected':'')+'>'+k+' '+QD[k]+'</option>';}).join('')+'</select> <button class="bt" data-save="'+E(e.sid)+'">저장</button> <button class="bt2" data-cancel="1">닫기</button>';
      else if(e.judge)act='<b>'+E(e.judge)+' '+E(QD[e.judge]||'')+'</b> <span class="m">'+E(String(e.jdate||'').slice(5))+' · '+(e.auto?'자동':'대표 변경')+'</span> <button class="bt2" data-edit="'+E(e.sid)+'">바꾸기</button>';
      else act='<span class="m">내일 자동 확정</span> <button class="bt2" data-edit="'+E(e.sid)+'">지금 정하기</button>';
      h+='<tr><td class="l"><span class="ep" data-no="'+E(e.no)+'">'+E(e.no)+'</span> <span class="tt">'+E(String(e.pub||'').slice(5))+' · '+E(String(e.title||'').slice(0,24))+'</span></td><td>'+N(e.v)+'</td>'
        +(fmt==='쇼츠'?'<td>'+N(e.organic)+(e.ad?' <span class="m">(광고 '+N(e.ad)+')</span>':'')+'</td>':'')
        +'<td class="'+xc+'">'+(e.ad_ep?'<span class="m">광고편</span>':x==null?'—':Number(x).toFixed(1)+'배')+'</td><td class="'+sc+'">'+sf(e.sat)+' <span class="m">('+sf(e.ms)+')</span></td>'
        +'<td class="'+(e.ctr!=null&&e.ctr<RULE.ctrLow?'r':'')+'">'+P(e.ctr)+'</td><td class="'+(e.h30!=null&&e.h30<RULE.h30Min?'r':'')+'">'+P(e.h30)+'</td><td>'+P(e.avd)+'</td>'
        +'<td class="l">'+(sl?chip(sl+' '+QD[sl],sl==='A'?'g':sl==='D'?'r':sl==='C'?'b':'y'):'<span class="m">'+E(sug||'—')+'</span>')+'</td><td class="l">'+act+'</td></tr>';
      if(editing===e.sid)h+='<tr><td class="l" colspan="'+(fmt==='쇼츠'?10:9)+'"><input id="ytp-nx" class="w" placeholder="다음 편에 바꿀 것 (비워 두면 기존 값 유지)" value=""></td></tr>';
      else if(e.nx)h+='<tr><td class="l wr" colspan="'+(fmt==='쇼츠'?10:9)+'" style="color:#475569;border-top:0;padding-top:0">다음 편: '+E(e.nx)+'</td></tr>';
    });
    h+='</tbody></table></div><p class="ytp-n">판정 규칙 v2: 가로 = 광고 뺀 자연 조회 ÷ 직전 10편 중앙값(1.0배 이상이면 ↑) · 세로 = 만족(롱폼 = 상대 유지: 비슷한 길이 유튜브 영상 대비, 쇼츠 = 평균 시청률)이 직전 10편 중앙값 이상이면 ↑ · A 조회↑만족↑ · B 조회↑만족↓ · C 조회↓만족↑ · D 조회↓만족↓ · 직전 편이 4편 미만이면 기준 부족 · 매일 10:23에 자동 확정되고 「다음 편」 줄도 데이터에서 자동으로 적습니다 · 대표가 바꾸면 「대표 변경」으로 남습니다 · 자연 조회 = 28일 조회 × (1 − 유입 경로의 광고 비율) · 편 번호를 누르면 진단 카드가 열립니다</p>';
    /* 진단 카드 */
    if(openNo)h+=diagHtml();
    /* 2 교체 판단표 */
    h+='<h4 class="trv2-h">② 교체 판단 — 썸네일 · 제목 · 주제 · 도입부 중 어디가 문제인가 (롱폼)</h4><div class="ytp-w"><table><thead><tr><th class="l">편</th><th>누적 노출</th><th>클릭률</th><th>30초 유지</th><th>평균 시청률</th><th>탐색</th><th>검색</th><th>추천</th><th class="l">판단</th><th class="l">이유 · 조치</th></tr></thead><tbody>';
    lo.forEach(function(e){var j=replaceJudge(e),inlog=(D.log||[]).some(function(l){return l['슬롯번호']===e.no&&l['상태']!=='취소'&&l['상태']!=='완료';});
      h+='<tr><td class="l"><span class="ep" data-no="'+E(e.no)+'">'+E(e.no)+'</span> <span class="tt">'+E(String(e.title||'').slice(0,22))+'</span></td><td>'+N(e.imp)+'</td><td class="'+(e.ctr!=null&&e.ctr<RULE.ctrLow?'r':'')+'">'+P(e.ctr)+'</td><td class="'+(e.h30!=null&&e.h30<RULE.h30Min?'r':'')+'">'+P(e.h30)+'</td><td class="'+(e.avd!=null&&e.avd<20?'r':'')+'">'+P(e.avd)+'</td><td>'+P(pct(e.br,e.tot))+'</td><td>'+P(pct(e.se,e.tot))+'</td><td>'+P(pct(e.re,e.tot))+'</td><td class="l">'+chip(j[1],j[0])+'</td><td class="l wr">'+E(j[2])+(j[3]?(inlog?' <span class="m">· 대장에 있음</span>':' <button class="bt" data-add="'+E(e.no)+'" data-kind="'+E(j[3])+'">대장에 올리기</button>'):'')+'</td></tr>';});
    h+='</tbody></table></div><p class="ytp-n">판단 규칙(이 방 제안값 · 유튜브 공식 값 아님): 클릭률 '+RULE.ctrLow+'% 미만 + 누적 노출 '+N(RULE.impMin)+' 이상 → 교체 후보(검색 비중 '+RULE.searchShare+'% 이상이면 제목, 아니면 썸네일) · 클릭률 '+RULE.ctrGood+'% 이상 + 30초 유지 '+RULE.h30Min+'% 미만 → 도입부 · 클릭률 정상 + 노출 '+N(RULE.impSmall)+' 미만 → 주제 수요 · 최종 확정은 유튜브 A/B 테스트(롱폼만 가능)</p>';
    /* 3 대장 */
    h+='<h4 class="trv2-h">③ 교체 이력 · A/B 테스트 대장</h4><div class="ytp-w"><table><thead><tr><th class="l">편</th><th class="l">무엇을</th><th class="l">방식</th><th class="l">상태</th><th>시작일</th><th>끝난 날</th><th>전 14일 클릭률</th><th>후 14일 클릭률</th><th class="l">결과 (유튜브 판정 · 시청 시간 점유율 · 배운 것)</th><th></th></tr></thead><tbody>';
    (D.log||[]).forEach(function(l){var id=E(l.id),pr=/^\[([^\]]+)\]\s*(?:점유율\s*([^|]*?))?\s*(?:\|\s*(.*))?$/.exec(l['결과']||'')||[null,'','',l['결과']||''];
      h+='<tr data-log="'+id+'" data-memo="'+E(l['메모']||'')+'"><td class="l"><span class="ep" data-no="'+E(l['슬롯번호'])+'">'+E(l['슬롯번호'])+'</span></td><td class="l">'+E(l['종류'])+'</td>'
        +'<td class="l"><select data-k="how">'+['A/B 테스트','직접 교체'].map(function(v){return '<option'+(v===l['방식']?' selected':'')+'>'+v+'</option>';}).join('')+'</select></td>'
        +'<td class="l"><select data-k="state">'+['후보','진행','완료','취소'].map(function(v){return '<option'+(v===l['상태']?' selected':'')+'>'+v+'</option>';}).join('')+'</select></td>'
        +'<td><input type="date" data-k="start" value="'+E(l['시작일']||'')+'"></td><td><input type="date" data-k="end" value="'+E(l['종료일']||'')+'"></td>'
        +'<td>'+(l.pre!=null?P(l.pre):l['시작일']?'—':'<span class="m">최근 14일 '+P(l.last14)+'</span>')+'</td><td>'+(l.post!=null?P(l.post):'<span class="m">—</span>')+'</td>'
        +'<td class="l" style="white-space:nowrap"><select data-k="rv">'+['','승자 확정','우세','차이 없음'].map(function(v){return '<option value="'+v+'"'+(v===(pr[1]||'')?' selected':'')+'>'+(v||'결과 전')+'</option>';}).join('')+'</select> <input data-k="share" style="width:150px" value="'+E(pr[2]||'')+'" placeholder="A 31% · B 43% · C 26%"> <input data-k="learn" style="width:150px" value="'+E(pr[3]||'')+'" placeholder="이긴 안 · 배운 것"></td><td><button class="bt" data-logsave="'+id+'">저장</button></td></tr>';});
    if(!(D.log||[]).length)h+='<tr><td class="l m" colspan="10">기록 없음 — 교체 후보가 나오면 자동으로 올라옵니다.</td></tr>';
    h+='</tbody></table></div><p class="ytp-n">A/B 테스트 시작은 유튜브 스튜디오에서 합니다(제목·썸네일 최대 3안 · 2주 안에 결과 · 쇼츠는 지원 안 됨). 여기에는 시작일·끝난 날·결과만 적습니다 · 결과는 스튜디오 「테스트 및 비교」의 판정(승자 확정 / 우세 / 차이 없음)과 안별 시청 시간 점유율을 그대로 옮깁니다(유튜브는 클릭률이 아니라 시청 시간 점유율로 승자를 정함) · 클릭률은 시작일 앞 14일과 끝난 날(없으면 시작일) 뒤 14일의 일별 노출 가중 평균입니다 · 처방 대장: 진단 '+N((D.pres||{})['진단'])+' · 적용 '+N((D.pres||{})['적용'])+' · 폐기 '+N((D.pres||{})['폐기'])+'</p>';
    b.innerHTML=h;
  }
  function diagHtml(){
    var d=DG[openNo],e=(D.eps||[]).filter(function(x){return x.no===openNo;})[0]||{};
    var h='<div class="ytp-d" id="ytp-diag"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><b style="font-size:.9rem">편별 진단 — '+E(openNo)+' <span class="tt" style="font-weight:500">'+E(String(e.title||'').slice(0,46))+'</span></b><button class="bt2" data-close="1">닫기</button></div>';
    if(!d)return h+'<p class="ytp-n">불러오는 중…</p></div>';
    if(d.error)return h+'<p class="ytp-n" style="color:#b91c1c">⛔ '+E(d.error)+'</p></div>';
    var tmax=Math.max.apply(null,d.traffic.map(function(x){return x.p||0;}).concat([1])),kmax=Math.max.apply(null,d.terms.map(function(x){return x.v||0;}).concat([1])),amax=Math.max.apply(null,d.age.map(function(x){return x.p||0;}).concat([1]));
    h+='<div class="ytp-g"><div><h4 class="trv2-h">어디서 들어왔나</h4>'+(d.traffic.length?'<div class="ytp-w"><table><tbody>'+d.traffic.slice(0,7).map(function(x){return '<tr><td class="l">'+E(SRC[x.src]||x.src)+'</td><td class="l">'+bar(x.p,tmax,x.src==='ADVERTISING'?'#f59e0b':'#3b82f6')+'</td><td>'+N(x.v)+'</td><td>'+P(x.p)+'</td></tr>';}).join('')+'</tbody></table></div>':'<p class="ytp-n">유입 경로 측정 없음</p>')
      +'<h4 class="trv2-h">누가 봤나</h4>'+(d.age.length?'<div class="ytp-w"><table><tbody>'+d.age.map(function(x){return '<tr><td class="l">'+E(/-$/.test(x.k)?x.k.replace('-','')+'세 이상':x.k+'세')+'</td><td class="l">'+bar(x.p,amax,'#f59e0b')+'</td><td>'+P(x.p)+'</td></tr>';}).join('')+'</tbody></table></div>':'<p class="ytp-n">연령 측정 없음</p>')
      +(d.subs.length?'<p class="ytp-n">'+d.subs.map(function(x){return E(x.k)+' '+N(x.v)+'회';}).join(' · ')+'</p>':'')+'</div>';
    h+='<div><h4 class="trv2-h">무슨 말로 찾았나</h4>'+(d.terms.length?'<div class="ytp-w"><table><tbody>'+d.terms.map(function(x){return '<tr><td class="l">'+E(x.k)+'</td><td class="l">'+bar(x.v,kmax,'#8b5cf6')+'</td><td>'+N(x.v)+'</td></tr>';}).join('')+'</tbody></table></div>':'<p class="ytp-n">검색어 측정 없음</p>')
      +'<h4 class="trv2-h">쌓인 처방 (최근 3개)</h4>'+(d.pres.length?'<div class="ytp-w"><table><tbody>'+d.pres.map(function(x){return '<tr><td class="l wr"><b>'+E(x.sig)+'</b><br><span class="tt">'+E(x.rx)+' · '+E(x.step)+'</span></td></tr>';}).join('')+'</tbody></table></div>':'<p class="ytp-n">진단 상태 처방 없음</p>')+'</div>';
    h+='<div style="grid-column:1/-1"><h4 class="trv2-h">어느 장면에서 남고 떠났나</h4>';
    if(d.seg.length){var worst=null,best=null;d.seg.forEach(function(x){var dv=(x.e!=null&&x.s!=null)?x.e-x.s:null;x.dv=dv;if(x.kind!=='종료화면'&&x.kind!=='여는말'){if(dv!=null&&(!worst||dv<worst.dv))worst=x;if(x.rel!=null&&(!best||x.rel>best.rel))best=x;}});
      h+='<div class="ytp-w"><table><thead><tr><th class="l">구간</th><th>길이</th><th class="l">상대 유지</th><th>남은 비율</th><th>변화</th></tr></thead><tbody>'+d.seg.map(function(x){var c=x.rel>=0.6?'#16a34a':x.rel<0.38?'#dc2626':'#3b82f6';
        return '<tr><td class="l">'+E(x.place||x.kind)+' <span class="m">'+E(x.kind)+'</span></td><td>'+N(Math.round((+x.b||0)-(+x.a||0)))+'초</td><td class="l">'+bar(x.rel,0.7,c)+(x.rel==null?'—':Number(x.rel).toFixed(2))+'</td><td>'+(x.s==null?'—':x.s+'% → '+x.e+'%')+'</td><td class="'+(x.dv==null?'':x.dv<=-5?'r':x.dv>0?'g':'m')+'">'+(x.dv==null?'—':(x.dv>0?'+':'')+x.dv.toFixed(1))+'</td></tr>';}).join('')+'</tbody></table></div>';
      h+='<p class="ytp-n">'+(worst&&worst.dv<=-5?'가장 많이 빠진 구간 = <b>'+E(worst.place||worst.kind)+'</b> ('+N(Math.round(worst.b-worst.a))+'초 동안 '+worst.dv.toFixed(1)+'점) · ':'')+(best?'가장 잘 본 구간 = <b>'+E(best.place||best.kind)+'</b> (상대 유지 '+Number(best.rel).toFixed(2)+')':'')+'</p>';
    }else h+='<p class="ytp-n">구간 유지 측정 없음</p>';
    return h+'</div></div></div>';
  }
  function nextBox(){
    var p=document.getElementById('trv2-p3');if(!p||!D||!D.next)return;css();var b=document.getElementById('ytp-next');
    if(!b){b=document.createElement('div');b.id='ytp-next';b.className='trv-box';b.style.cssText='padding:12px;margin-top:12px';p.appendChild(b);}
    var nx=D.next,mo=(new Date().getMonth()+1)%12+1,hasMonth=(nx.terms||[]).some(function(t){return /\d+월/.test(t.k);});
    function li(a){return (a||[]).map(function(x){return '<b>'+E(x.nm)+'</b> <span style="color:#94a3b8">'+E(x.no)+' · '+Number(x.rel).toFixed(2)+'</span>';}).join(' · ')||'—';}
    var h='<h4 style="font-size:.9rem;font-weight:700;margin:0 0 4px;color:#1e293b">다음 편에 반영할 것 <span style="font-size:.72rem;font-weight:500;color:#94a3b8">· 최근 롱폼 8편 데이터에서 자동 · '+E(D.asof)+'</span></h4>'
      +'<div style="font-size:.78rem;line-height:1.7;color:#334155">'
      +'<div>① <b style="color:#166534">앞쪽에 둘 장면</b> (가장 잘 본 구간) — '+li(nx.best)+'</div>'
      +'<div>② <b style="color:#b91c1c">줄이거나 뺄 장면</b> (가장 약한 구간) — '+li(nx.weak)+'</div>'
      +'<div>③ <b style="color:#1d4ed8">제목 맨 앞 후보</b> (우리 유입 검색어) — '+((nx.terms||[]).slice(0,3).map(function(t){return '「'+E(t.k)+'」 '+N(t.v)+'회';}).join(' · ')||'—')+(hasMonth?' → 다음 달 편은 <b>「'+mo+'월 제주도 여행」</b> 꼴':'')+'</div></div>';
    if((nx.recent||[]).length){h+='<div style="margin-top:8px;border-top:1px solid #e2e8f0;padding-top:8px;font-size:.74rem;color:#475569;line-height:1.6"><b>최근 판정 편의 「바꿀 것」</b>'
      +nx.recent.map(function(r){return '<div><b>'+E(r.no)+'</b> '+E(r.j)+' '+E(QD[r.j]||'')+' — '+E(r.nx||'(없음)')+'</div>';}).join('')+'</div>';}
    b.innerHTML=h+'<p style="font-size:.7rem;color:#94a3b8;margin:8px 0 0">상대 유지 = 비슷한 길이의 유튜브 영상과 견준 값 · 자세한 판정은 ④ 성과·판정 › 데이터 판정</p>';
  }
  async function load(keep){
    var b=box();if(!b||typeof sb==='undefined'||busy)return;busy=true;if(!keep){D=null;ERR=null;render();}
    try{var r=await sb.rpc('rpc_yt_ops_plus');if(r.error)ERR=r.error.message;else{D=r.data;ERR=null;}}catch(x){ERR=String(x&&x.message||x);}
    busy=false;render();nextBox();
  }
  async function loadDiag(no){openNo=no;render();var el=document.getElementById('ytp-diag');if(el)el.scrollIntoView({block:'nearest'});
    if(DG[no]&&!DG[no].error)return;
    try{var r=await sb.rpc('rpc_yt_ep_diag',{p_slot:no});DG[no]=r.error?{error:r.error.message}:r.data;}catch(x){DG[no]={error:String(x&&x.message||x)};}
    if(openNo===no)render();}
  async function onClick(ev){
    var t=ev.target;if(!t||!t.getAttribute)return;var v;
    if((v=t.getAttribute('data-f'))){fmt=v;editing=null;render();return;}
    if((v=t.getAttribute('data-no'))){loadDiag(v);return;}
    if(t.getAttribute('data-close')){openNo=null;render();return;}
    if((v=t.getAttribute('data-edit'))){editing=v;msg='';render();return;}
    if(t.getAttribute('data-cancel')){editing=null;render();return;}
    if((v=t.getAttribute('data-save'))){var j=document.getElementById('ytp-j'),nx=document.getElementById('ytp-nx');t.disabled=true;
      var r=await sb.rpc('rpc_yt_judge_confirm',{p_slot_id:v,p_judge:j?j.value:null,p_next:nx?nx.value:null});
      if(r.error){msg='';ERR=null;t.disabled=false;t.textContent='실패: '+r.error.message;return;}
      editing=null;msg=r.data['슬롯번호']+' 판정 '+r.data['판정']+'(으)로 바꿨습니다 — 위 「4칸 판정」 표는 새로 고치면 반영됩니다.';load(true);return;}
    if((v=t.getAttribute('data-undo'))){t.disabled=true;var r2=await sb.rpc('rpc_yt_judge_confirm',{p_slot_id:v,p_judge:'',p_next:null});
      if(r2.error){t.disabled=false;t.textContent='실패: '+r2.error.message;return;}msg=r2.data['슬롯번호']+' 판정을 취소했습니다.';load(true);return;}
    if((v=t.getAttribute('data-add'))){t.disabled=true;var e=(D.eps||[]).filter(function(x){return x.no===v;})[0]||{};
      var r3=await sb.rpc('rpc_yt_change_log_save',{p_id:null,p_slot:v,p_kind:t.getAttribute('data-kind'),p_how:'A/B 테스트',p_state:'후보',p_start:null,p_end:null,p_result:null,p_memo:null,p_basis:{ctr:e.ctr,imp:e.imp,h30:e.h30,avd:e.avd,rule:RULE}});
      if(r3.error){t.disabled=false;t.textContent='실패: '+r3.error.message;return;}msg=v+' 을(를) 교체 대장에 후보로 올렸습니다.';load(true);return;}
    if((v=t.getAttribute('data-logsave'))){var tr=t.closest('tr'),g=function(k){var x=tr.querySelector('[data-k="'+k+'"]');return x?x.value:null;};t.disabled=true;
      var r4=await sb.rpc('rpc_yt_change_log_save',{p_id:v,p_slot:null,p_kind:null,p_how:g('how'),p_state:g('state'),p_start:g('start')||null,p_end:g('end')||null,p_result:(g('rv')?'['+g('rv')+']'+(g('share')?' 점유율 '+g('share').trim():'')+(g('learn')?' | '+g('learn').trim():''):(g('learn')||'')),p_memo:tr.getAttribute('data-memo')||null});
      if(r4.error){t.disabled=false;t.textContent='실패: '+r4.error.message;return;}msg='교체 대장을 저장했습니다.';load(true);return;}
  }
  var tries=0;(function boot(){var tabs=document.getElementById('trv2-tabs');
    if(tabs&&box()){var btn=tabs.querySelector('button[data-p="p4"]');if(btn&&!btn.__ytp){btn.__ytp=1;btn.addEventListener('click',function(){if(!D&&!busy)load();});}
      if(typeof sb!=='undefined')load();else if(++tries<60)setTimeout(boot,500);}else if(++tries<60)setTimeout(boot,500);})();
})();
