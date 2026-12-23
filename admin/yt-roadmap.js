/* v1.7.0 · 2026-12-23 SYS · 대표 「권장 진행해」(5단계) — 탭 5개 재편(RP-YT5: ① 성과 ② 다음 편 ③ 검증된 것 ④ 제작 ⑤ 기준·자료 · 옛 탭 8개는 묶어서 그대로 보여 줌) · 옛 요소는 화면에서만 감춤(다음에 고칠 것 고정 문구·스튜디오 수기 입력·옛 4칸 칸·옛 기준 깔때기) · 요약 6칸은 ④ 제작으로 · 롤백 = _백업\\20261223_유튜브운영5단계 */
/* v1.6.2 · 2026-12-23 SYS · 주제 후보 「실적」 열 = DB 값(점수_실적 · 근거.실적) */
/* v1.6.1 · 2026-12-23 SYS · 대표 「권장 진행해」(시안 B-2 2판) — 「다음 편」: 예정 편 반영할 것(쓸 것·피할 것·제목 맨 앞 후보·기획 빈칸) · 주제 후보 + 우리 실적(참고 표시) · 시청자가 찾는 것 · 롤백 = _백업\\20261223_유튜브운영4단계 */
/* v1.5.0 · 2026-12-23 SYS · 대표 「권장 진행」(시안 B-3 2판) — ③ 검증된 것: 장점 대장(자동 판정 결과) · 교체 시험(유튜브 판정·시청 시간 점유율) · 요소별 성과 비교 · 처방 대장 · 롤백 = _백업\\20261223_유튜브운영3단계 */
/* v1.4.1 · 2026-12-23 SYS · 대표 「권장 진행해」(시안 A 2판) — 첫 화면: 성장 단계 한 줄 · ① 지금 데이터가 말하는 것(4칸) · ② 편 성적표(조회순 · 포장·도입·본편 신호등 · 홈 방문·문의 · 판정 · 다음 할 일) · 편별 진단 카드 · 롤백 = 04_시스템\\화면\\_백업\\20261223_유튜브운영2단계 */
/* v1.3.0 · 2026-12-23 SYS · 대표 「전체 승인」 — 로드맵 표: 측정값 1,000줄 제한 수리(끝까지 읽기) · 배수·판정을 데이터 판정(직전 10편 중앙값)과 한 기준으로 · 28일 조회·제목 열 · 판정 뜻 표시 · 쇼츠 판정 표시 · 롤백 = 04_시스템\화면\_백업\20261223_유튜브운영수리 */
/* v1.2.0 · 2026-12-01 동영상 방 · 대표 승인(23:43 「필수하고 권장 진행」) — ⑧ 성과 진단·개선 탭에 ⑦ 새 편 벤치 해부 칸(mk_youtube_anatomy · 공통 구조 · 해부 연결표) · 롤백 = 커밋 41d7928 판 */
/* v1.1.0 · 2026-11-26 동영상 방 · 대표 승인(11:33 「승인」 · 11:31 「직접 진행 허용」) — 4칸 칸에 편태그.판정초안 표시(초안 A~D · 기준선 편 · 유형 기준선 대기) · 확정 「판정」 칸은 그대로 · 롤백 = 커밋 4d1c82a 판 */
/* 리얼플랜여행 성장 로드맵 데이터 칸 v1.0.1 · 2026-10-28 동영상 방 · 대표 「니가 직접 권장 진행해」
   marketing.html RP-GROWTH 의 ytCard 가 #gr-yt-l1 칸을 만들고 ytFill() 이 이 파일의 window.__rpYtFill 을 부른다.
   원천 = mk_youtube_slots(발행) · mk_youtube_metrics · mk_youtube_strengths · 규칙 6-5(기준선 = 4번째 편 28일) · 지침 제12조 */
(function(){
'use strict';
function $(i){return document.getElementById(i);}
function N(v){return v==null||v===''?'-':Number(v).toLocaleString('ko-KR');}
function E(s){return (s==null?'':String(s)).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function pct(a,b){return b?Math.round(a/b*1000)/10:0;}
function bar(p,c){return '<div style="height:9px;background:#e2e8f0;border-radius:6px;overflow:hidden"><i style="display:block;height:100%;width:'+Math.max(0.8,Math.min(100,p))+'%;background:'+(c||'#2563eb')+'"></i></div>';}
async function ytFill(){
  var el=$('gr-yt-l1');if(!el||typeof sb==='undefined')return;
  try{
    var CH='리얼플랜여행',T=new Date(Date.now()+9*3600e3).toISOString().slice(0,10);
    var r1=await sb.from('mk_youtube_slots').select('id,슬롯번호,영상형식,발행일,상태,판정,편태그,최종제목,다음편_바꿀것,핵심키워드').eq('채널',CH).eq('상태','발행').in('영상형식',['롱폼','쇼츠']).order('발행일',{ascending:true});
    if(r1.error)throw r1.error;
    var S=(r1.data||[]).filter(function(s){return /^R\d/.test(s['슬롯번호']||'');});
    var ids=S.map(function(s){return s.id;});
    /* 한 번에 1,000줄까지만 오므로 끝까지 이어 읽는다 */
    var r2={data:[]};
    for(var pg=0;ids.length&&pg<30;pg++){
      var rp=await sb.from('mk_youtube_metrics').select('슬롯id,측정시점,조회수,노출수,노출클릭률_pct,평균시청지속률_pct,첫30초유지_pct,수집_시각').in('슬롯id',ids).order('수집_시각',{ascending:true}).order('id',{ascending:true}).range(pg*1000,pg*1000+999);
      if(rp.error)throw rp.error;
      r2.data=r2.data.concat(rp.data||[]);
      if((rp.data||[]).length<1000)break;
    }
    var r3=await sb.from('mk_youtube_strengths').select('id,요소,장점,쓴슬롯,상태,검증').limit(400);
    var ver=r3.error?null:(r3.data||[]).filter(function(x){return x['상태']==='검증됨';}).length;
    var V2={},MED={},AUD={},LOG=[],ELEM=[],PRESK=[];
    try{var rv=await sb.rpc('rpc_yt_ops_plus');if(!rv.error&&rv.data){(rv.data.eps||[]).forEach(function(e){V2[e.no]=e;});MED=rv.data.med||{};AUD=rv.data.aud||{};LOG=rv.data.log||[];ELEM=rv.data.elem||[];PRESK=rv.data.presk||[];}}catch(_e){}
    var FN={};try{var rf=await sb.from('v_yt_ep_funnel').select('슬롯번호,홈a방문,문의');if(!rf.error)(rf.data||[]).forEach(function(x){FN[x['슬롯번호']]=x;});}catch(_e){}
    var SG=[];try{var rs=await sb.from('v_yt_segment_board').select('슬롯번호,장소,구간종류,상대유지').not('상대유지','is',null).order('상대유지',{ascending:false}).limit(60);if(!rs.error)SG=rs.data||[];}catch(_e){}
    var NXS=[],PRS=[],TPS=[];
    try{var rn=await sb.from('mk_youtube_slots').select('슬롯번호,발행일,상태,최종제목,핵심키워드,편태그,조사,적합성,고객판단,시험요소').eq('채널',CH).eq('영상형식','롱폼').neq('상태','발행').gte('발행일',T).order('발행일',{ascending:true}).limit(6);if(!rn.error)NXS=(rn.data||[]).filter(function(x){return !/취소|폐기|보류/.test(x['상태']||'');});}catch(_e){}
    try{var rq=await sb.from('mk_youtube_prescriptions').select('키,대상편,상태,근거').eq('상태','진단').limit(500);if(!rq.error)PRS=rq.data||[];}catch(_e){}
    try{var rt=await sb.from('v_youtube_topic_score').select('주제,검색어,지역,분류,점수,점수_검색,점수_시즌,점수_벤치,점수_단체,점수_재료,점수_실적,근거,상태').eq('상태','결정대기').order('점수',{ascending:false}).limit(12);if(!rt.error)TPS=rt.data||[];}catch(_e){}
    var M={};(r2.data||[]).forEach(function(m){(M[m['슬롯id']]=M[m['슬롯id']]||[]).push(m);});
    function at(s,p){var a=(M[s.id]||[]).filter(function(m){return m['측정시점']===p&&m['조회수']!=null;});return a.length?a[a.length-1]:null;}
    function lastv(s,k){var a=(M[s.id]||[]).filter(function(m){return m[k]!=null;});return a.length?a[a.length-1]:null;}
    function add(d,n){var x=new Date(String(d).slice(0,10)+'T00:00:00Z');x.setUTCDate(x.getUTCDate()+n);return x.toISOString().slice(0,10);}
    function md2(d){return String(d).slice(5,10).replace('-','/');}
    function med(a){a=a.filter(function(v){return v!=null&&!isNaN(v);}).sort(function(x,y){return x-y;});if(!a.length)return null;var h=Math.floor(a.length/2);return a.length%2?a[h]:(a[h-1]+a[h])/2;}
    function short(t,n){t=String(t||'').split('｜')[0].split('|')[0];return t.length>n?t.slice(0,n)+'…':t;}
    var L=S.filter(function(s){return s['영상형식']==='롱폼';}),SH=S.filter(function(s){return s['영상형식']==='쇼츠';});
    var judged=L.filter(function(s){return s['판정'];}).length;
    var lv=(L.length>=12&&judged>=8&&ver!=null&&ver>=5)?2:1;
    var ST=window.__rpYtSt=window.__rpYtSt||{fmt:'롱폼',open:null,diag:{}};
    var QD={A:'키울 것',B:'유지 보완',C:'제목·썸네일 보완',D:'주제 교체'},QB={A:'background:#dcfce7;color:#166534',B:'background:#f1f5f9;color:#334155',C:'background:#fef3c7;color:#92400e',D:'background:#fee2e2;color:#991b1b'};
    var SRC={SUBSCRIBER:'홈·구독 피드',YT_SEARCH:'검색',RELATED_VIDEO:'추천',ADVERTISING:'광고',SHORTS:'쇼츠 피드',EXT_URL:'외부',NO_LINK_OTHER:'기타',YT_CHANNEL:'채널 페이지',PLAYLIST:'재생목록',NOTIFICATION:'알림',END_SCREEN:'종료 화면',YT_OTHER_PAGE:'유튜브 기타',SHORTS_CONTENT_LINKS:'쇼츠 링크',HASHTAGS:'해시태그'};
    function dot(c){var m={g:'#16a34a',y:'#f59e0b',r:'#dc2626',n:'#cbd5e1'};return '<i style="display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:5px;background:'+m[c]+'"></i>';}
    /* 편별 값 한 벌 */
    var Lv=L.map(function(s){return V2[s['슬롯번호']];}).filter(function(v){return v&&v.ctr!=null;});
    var CTRM=med(Lv.map(function(v){return +v.ctr;}));
    function rowData(s){
      var v=V2[s['슬롯번호']]||null,m7=at(s,'7일'),m28=at(s,'28일'),basis=!!(v&&v.k2==='기준 부족');
      var cl=(m28&&m28['노출클릭률_pct']!=null?m28:null)||(m7&&m7['노출클릭률_pct']!=null?m7:null)||lastv(s,'노출클릭률_pct');
      var h3=(m28&&m28['첫30초유지_pct']!=null?m28:null)||(m7&&m7['첫30초유지_pct']!=null?m7:null)||lastv(s,'첫30초유지_pct');
      var im=lastv(s,'노출수'),f=FN[s['슬롯번호']]||{};
      return {s:s,no:s['슬롯번호'],v:v,basis:basis,v28:m28?+m28['조회수']:null,v7:m7?+m7['조회수']:null,
        x:(v&&v.x2!=null&&!basis)?+v.x2:null,ctr:cl?+cl['노출클릭률_pct']:null,h30:h3?+h3['첫30초유지_pct']:null,
        sat:v&&v.sat!=null?+v.sat:null,ms:v&&v.ms!=null?+v.ms:null,imp:(v&&v.imp!=null)?+v.imp:(im?+im['노출수']:null),
        home:+(f['홈a방문']||0),inq:+(f['문의']||0),due:add(s['발행일'],28)};
    }
    var RL=L.map(rowData),RS=SH.map(rowData);
    function sortv(a){return a.slice().sort(function(p,q){var a1=p.v28!=null?p.v28:-1,b1=q.v28!=null?q.v28:-1;if(a1!==b1)return b1-a1;return (q.v7||0)-(p.v7||0);});}
    /* ── 성장 단계 한 줄 ── */
    var stg=['L1 시험','L2 방향 확정','L3 확장'];
    function okc(t,a,b){var ok=a!=null&&a>=b;return '<span style="white-space:nowrap">'+t+' <b style="color:'+(ok?'#15803d':'#b45309')+'">'+(a==null?'—':a)+'/'+b+(ok?' ✓':'')+'</b></span>';}
    var hm=AUD.home||{};
    var h='<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-size:.78rem;color:#334155;margin:2px 0 10px">'
      +stg.map(function(s,i){var on=i+1===lv;return '<span style="padding:4px 12px;border-radius:6px;'+(on?'background:#2563eb;color:#fff;font-weight:700':'background:#f1f5f9;color:#64748b')+'">'+s+'</span>';}).join('')
      +'<span style="margin-left:6px">L2까지: '+okc('발행 롱폼',L.length,12)+' · '+okc('판정 끝난 롱폼',judged,8)+' · '+okc('검증된 장점',ver,5)+'</span>'
      +'<span style="margin-left:auto;color:#64748b">비교 기준 = 직전 10편 중앙값 '+N((MED['롱폼']||{}).m)+'회 · <b style="color:'+((+hm.v||0)>=100?'#15803d':'#b91c1c')+'">유튜브 → 홈 방문 '+N(hm.v||0)+'명 · 문의 '+N(hm.inq||0)+'건 (1단계 목표 100명)</b></span></div>';
    /* ── ① 지금 데이터가 말하는 것 ── */
    function kbox(t,big,lines){return '<div style="border:1px solid #e2e8f0;border-radius:10px;padding:9px 12px;background:#f8fafc"><div style="font-size:.76rem;color:#475569;font-weight:700;margin-bottom:4px">'+t+'</div><div style="font-size:.98rem;font-weight:700;margin-bottom:3px">'+big+'</div>'+lines.map(function(x){return '<div style="font-size:.76rem;color:#334155;line-height:1.55">'+x+'</div>';}).join('')+'</div>';}
    function rng(a){a=a.filter(function(v){return v!=null;});if(!a.length)return '—';var lo=Math.min.apply(null,a),hi=Math.max.apply(null,a);return lo===hi?lo.toFixed(1)+'%':lo.toFixed(1)+'~'+hi.toFixed(1)+'%';}
    var cj=[],co=[];RL.forEach(function(r){if(r.ctr==null)return;(/제주|서귀포/.test(r.s['최종제목']||'')?cj:co).push(r);});
    var topc=RL.filter(function(r){return r.ctr!=null;}).sort(function(a,b){return b.ctr-a.ctr;}).slice(0,2);
    var b1=kbox('제목·썸네일 (누르나)','제주 편 '+rng(cj.map(function(r){return r.ctr;}))+(co.length?' <span style="color:#94a3b8;font-weight:400">vs</span> <span style="color:#b91c1c">제주 밖 '+rng(co.map(function(r){return r.ctr;}))+'</span>':''),
      ['가장 잘 누른 편: '+topc.map(function(r){return '<b>'+E(r.no)+'</b> '+r.ctr.toFixed(1)+'%';}).join(' · '),
       co.length?'제주 밖 '+co.length+'편('+co.map(function(r){return E(r.no);}).join('·')+') — 우리 평소 '+(CTRM==null?'—':CTRM.toFixed(1)+'%')+'보다 낮음':'우리 평소 클릭률(중앙값) '+(CTRM==null?'—':CTRM.toFixed(1)+'%')]);
    var rt=AUD.ret||{},en=AUD.end||{};
    var b2=kbox('이탈 (어디서 떠나나)',rt.p10!=null?'영상 10% 지점에 <span style="color:#b91c1c">'+Math.round(rt.p10)+'%</span>만 남음':'유지 곡선 수집 대기',
      [rt.p25!=null?'25% 지점 '+Math.round(rt.p25)+'% · 절반 지점 '+Math.round(rt.p50)+'% → 떠나는 사람 대부분 <b>앞 1/4</b> <span style="color:#94a3b8">('+N(rt.n)+'편 중앙값)</span>':'',
       en.n?'종료 화면에서 평균 '+N(en.a)+'% → '+N(en.b)+'% <span style="color:#94a3b8">('+N(en.n)+'구간)</span>':'']);
    var seen={},best=[];SG.forEach(function(x){if(best.length>=4||seen[x['슬롯번호']]||x['구간종류']==='여는말'||x['구간종류']==='종료화면'||!/^R\d+$/.test(x['슬롯번호']||''))return;seen[x['슬롯번호']]=1;best.push(x);});
    var b3=kbox('끝까지 본 장면 (다음 편 앞쪽 후보)',best.length?E(best[0]['슬롯번호'])+' '+E(best[0]['장소']||best[0]['구간종류'])+' <span style="color:#15803d">'+(+best[0]['상대유지']).toFixed(2)+'</span>':'구간 측정 대기',
      [best.slice(1).map(function(x){return E(x['슬롯번호'])+' '+E(x['장소']||x['구간종류'])+' '+(+x['상대유지']).toFixed(2);}).join(' · '),'<span style="color:#94a3b8">숫자 = 비슷한 길이 유튜브 영상 대비 유지(편당 1곳)</span>']);
    var sb2=AUD.sub||{},dv=AUD.dev||{},a45=AUD.age45||{};
    var st=(+sb2['구독자']||0)+(+sb2['비구독자']||0),dt=0;Object.keys(dv).forEach(function(k){dt+=+dv[k]||0;});
    var tr={br:0,se:0,re:0,tot:0};RL.forEach(function(r){if(!r.v)return;tr.br+=+r.v.br||0;tr.se+=+r.v.se||0;tr.re+=+r.v.re||0;tr.tot+=+r.v.tot||0;});
    function p0(a,b){return b?Math.round(a/b*100)+'%':'—';}
    var b4=kbox('누가 보나',st?'비구독자 <span style="color:#b91c1c">'+p0(+sb2['비구독자']||0,st)+'</span>':'구독 여부 수집 대기',
      [dt?'기기: 휴대폰 '+p0(+dv.MOBILE||0,dt)+' · <b>TV '+p0(+dv.TV||0,dt)+'</b> · PC '+p0(+dv.DESKTOP||0,dt):'',
       tr.tot?'유입: 홈·구독 피드 '+p0(tr.br,tr.tot)+' · 검색 '+p0(tr.se,tr.tot)+' · 추천 '+p0(tr.re,tr.tot):'',
       a45.n?'45세 이상 '+N(a45.p)+'% <span style="color:#94a3b8">('+N(a45.n)+'편 · 작은 연령대는 유튜브가 표시 안 함)</span>':'']);
    h+='<div style="font-size:.86rem;font-weight:700;margin:0 0 6px">① 지금 데이터가 말하는 것</div><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:8px;margin-bottom:12px">'+b1+b2+b3+b4+'</div>';
    /* ── ② 편 성적표 ── */
    function ctrCell(r,isS){
      if(isS)return '<span style="color:#94a3b8">—</span>';
      if(r.ctr==null)return '<span style="color:#94a3b8">수집 대기</span>';
      var ra=CTRM?r.ctr/CTRM:null,low=r.imp!=null&&r.imp<10000;
      var c=low?'n':ra==null?'n':ra>=1.2?'g':ra<=0.5?'r':'y';
      return dot(c)+r.ctr.toFixed(1)+'%'+(ra!=null?' <span style="color:#94a3b8;font-size:.7rem">'+ra.toFixed(1)+'배</span>':'')+(low?' <span style="font-size:.68rem;color:#64748b;border:1px dashed #cbd5e1;border-radius:4px;padding:0 4px">노출 부족 '+N(r.imp)+'</span>':'');
    }
    function todo(r){
      var lg=LOG.filter(function(l){return l['슬롯번호']===r.no&&l['상태']!=='완료';})[0];
      if(lg)return E(lg['종류'])+' 교체 시험 — '+E(lg['상태'])+'(대장)';
      var nx=String(r.s['다음편_바꿀것']||'').replace(/^\[자동[^\]]*\]\s*/,'').split(' · ')[0].split(' → ')[0];
      if(!nx)return r.s['판정']?'—':'<span style="color:#94a3b8">판정 뒤 자동 작성</span>';
      nx=nx.replace(/\s*\([^)]*$/,'');
      return E(nx.length>44?nx.slice(0,44)+'…':nx);
    }
    function judgeCell(r){
      var j=r.s['판정'];
      if(j&&QD[j])return '<span style="display:inline-block;border-radius:6px;padding:1px 8px;font-weight:700;font-size:.72rem;'+QB[j]+'">'+E(j)+' '+QD[j]+'</span>';
      if(r.basis)return '<span style="color:#94a3b8">기준선 편(첫 4편)</span>';
      if(T<r.due)return '<span style="color:#94a3b8;border:1px dashed #cbd5e1;border-radius:6px;padding:1px 8px;font-size:.72rem">'+md2(r.due)+' 자동 판정</span>';
      return '<span style="color:#94a3b8">'+(r.v28!=null?'자동 판정 대기(매일 10:23)':'28일 값 수집 대기')+'</span>';
    }
    function tr1(r,isS){
      var open=ST.open===r.no,xc=r.x==null?'#94a3b8':r.x>=1.5?'#16a34a':r.x<0.8?'#dc2626':'#475569';
      var satc=r.sat==null||r.ms==null?'n':r.sat>=r.ms?'g':'y';
      var c='<tr data-ytep="'+E(r.no)+'" style="border-top:1px solid #eef2f7;cursor:pointer;'+(open?'background:#eff6ff':'')+'">'
        +'<td style="padding:6px"><b style="color:#1d4ed8">'+E(r.no)+(open?' ▾':'')+'</b> <span style="color:#475569">'+E(short(r.s['최종제목'],26))+'</span></td>'
        +'<td style="padding:6px;text-align:right">'+(r.v28!=null?N(r.v28):(r.v7!=null?'<span style="color:#94a3b8">7일 '+N(r.v7)+'</span>':'—'))+'</td>'
        +'<td style="padding:6px;text-align:right;font-weight:700;color:'+xc+'">'+(r.x==null?'—':r.x.toFixed(1)+'배')+'</td>'
        +'<td style="padding:6px;white-space:nowrap">'+ctrCell(r,isS)+'</td>'
        +'<td style="padding:6px;white-space:nowrap">'+(isS?'<span style="color:#94a3b8">—</span>':r.h30==null?'<span style="color:#94a3b8">—</span>':dot(r.h30>=50?'g':'y')+Math.round(r.h30)+'%')+'</td>'
        +'<td style="padding:6px;white-space:nowrap">'+(r.sat==null?dot('n')+'—':dot(satc)+(isS?Math.round(r.sat)+'%':r.sat.toFixed(2)))+'</td>'
        +'<td style="padding:6px;white-space:nowrap;color:'+((r.home||r.inq)?'#0f172a':'#94a3b8')+'">'+N(r.home)+' · '+N(r.inq)+'</td>'
        +'<td style="padding:6px;white-space:nowrap">'+judgeCell(r)+'</td>'
        +'<td style="padding:6px;color:#334155">'+todo(r)+'</td></tr>';
      if(open)c+='<tr><td colspan="9" style="padding:2px 6px 10px"><div id="yt-ep-card" style="background:#f8fbff;border:1px solid #bfdbfe;border-radius:10px;padding:10px 12px;font-size:.76rem">'+card(r)+'</div></td></tr>';
      return c;
    }
    function card(r){
      var d=ST.diag[r.no];
      if(!d)return '진단 불러오는 중…';
      if(d.err)return '<span style="color:#dc2626">진단을 읽지 못했습니다: '+E(d.err)+'</span>';
      var tt=0;(d.traffic||[]).forEach(function(x){tt+=+x.v||0;});
      var se=(d.traffic||[]).filter(function(x){return x.src==='YT_SEARCH';})[0],sp=se&&tt?Math.round(se.v/tt*100):0;
      var lg=LOG.filter(function(l){return l['슬롯번호']===r.no;})[0];
      var c1='<div><b style="color:#1e3a8a">제목·썸네일</b><div style="line-height:1.6">노출 '+N(r.imp)+'회 · 클릭률 '+(r.ctr==null?'—':'<b>'+r.ctr.toFixed(1)+'%</b>')+' (우리 평소 '+(CTRM==null?'—':CTRM.toFixed(1)+'%')+')<br>검색 유입 '+sp+'% → '+(sp>=30?'<b>제목</b>부터':'<b>썸네일</b>부터')+' 볼 것<br>'+(lg?'교체 시험: '+E(lg['종류'])+' · '+E(lg['상태'])+(lg['결과']?' · '+E(lg['결과']):''):'교체 시험 없음')+'<br><span style="color:#94a3b8">시험 결과는 시청 시간 점유율로 판정(클릭률은 참고)</span></div></div>';
      var sg=d.seg||[],tot=0;sg.forEach(function(x){tot=Math.max(tot,+x.b||0);});
      function col(v){return v==null?'#f1f5f9':v>=.6?'#059669':v>=.5?'#34d399':v>=.4?'#cbd5e1':v>=.33?'#fca5a5':'#dc2626';}
      var bar=sg.length?'<div style="display:flex;height:34px;border-radius:6px;overflow:hidden;margin:4px 0">'+sg.map(function(x){var w=tot?((+x.b)-(+x.a))/tot*100:0,v=x.rel==null?null:+x.rel;return '<i title="'+E((x.place||x.kind)+' · '+(v==null?'측정 전':v.toFixed(2))+' · '+N(x.s)+'%→'+N(x.e)+'%')+'" style="font-style:normal;width:'+w.toFixed(2)+'%;background:'+col(v)+';border-right:1px solid #fff;font-size:.62rem;display:flex;align-items:center;justify-content:center;text-align:center;line-height:1.15;overflow:hidden;color:'+(v!=null&&(v>=.6||v<.33)?'#fff':'#111')+'">'+(w>7?E(String(x.place||x.kind).slice(0,7))+'<br>':'')+(v==null?'':v.toFixed(2))+'</i>';}).join('')+'</div>':'<div style="color:#94a3b8">구간 기록 없음</div>';
      var weak=sg.filter(function(x){return x.rel!=null&&x.kind!=='종료화면';}).sort(function(a,b){return a.rel-b.rel;})[0];
      var first=sg[0];
      var c2='<div><b style="color:#1e3a8a">어디서 떠났나</b> <span style="color:#64748b">(색 = 비슷한 길이 영상 대비 · 초록 잘 봄 · 빨강 이탈)</span>'+bar
        +'<div style="line-height:1.6">'+(first&&first.s!=null?E(first.place||first.kind)+' '+Math.round((+first.b)-(+first.a))+'초 동안 '+N(Math.round(first.s))+'% → <b>'+N(Math.round(first.e))+'%</b>':'')+(weak?' · 가장 약한 구간 「'+E(weak.place||weak.kind)+'」 '+(+weak.rel).toFixed(2):'')+'</div></div>';
      var nx=String(r.s['다음편_바꿀것']||'').replace(/^\[자동[^\]]*\]\s*/,'').split(' · ').filter(Boolean).slice(0,3);
      var c3='<div><b style="color:#1e3a8a">다음 편에 반영</b><div style="line-height:1.6">'+(nx.length?nx.map(function(x,i){return '①②③'.charAt(i)+' '+E(x);}).join('<br>'):'<span style="color:#94a3b8">판정 뒤 자동 작성</span>')+'</div></div>';
      var su={};(d.subs||[]).forEach(function(x){su[x.k]=x;});
      var c4='<div><b style="color:#1e3a8a">누가·어디서 봤나</b><div style="line-height:1.6">유입: '+((d.traffic||[]).slice(0,4).map(function(x){return E(SRC[x.src]||x.src)+' '+(tt?Math.round(x.v/tt*100):0)+'%';}).join(' · ')||'—')
        +'<br>'+(su['구독자']||su['비구독자']?'구독자 '+N((su['구독자']||{}).v)+'회 / 비구독자 '+N((su['비구독자']||{}).v)+'회':'구독 여부 수집 대기')
        +'<br>'+((d.age||[]).length?'연령: '+d.age.map(function(x){return E(String(x.k).replace('65-','65+'))+' '+Math.round(x.p)+'%';}).join(' · '):'연령 수집 대기')
        +((d.terms||[]).length?'<br>검색어: '+d.terms.slice(0,3).map(function(x){return E(x.k)+' '+N(x.v);}).join(' · '):'')+'</div></div>';
      return '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px">'+c1+c2+c3+c4+'</div>';
    }
    var isS=ST.fmt==='쇼츠',list=sortv(isS?RS:RL);
    function tab(f,n){var on=ST.fmt===f;return '<span data-ytfmt="'+f+'" style="display:inline-block;padding:3px 12px;border-radius:6px;font-size:.76rem;margin-left:4px;cursor:pointer;'+(on?'background:#0f172a;color:#fff;font-weight:700':'background:#f1f5f9;color:#64748b')+'">'+f+' '+n+'</span>';}
    h+='<div style="display:flex;align-items:baseline;flex-wrap:wrap;gap:6px;margin:0 0 6px"><span style="font-size:.86rem;font-weight:700">② 편 성적표</span><span style="font-size:.72rem;color:#64748b">조회 많은 순 · 편을 누르면 진단 카드가 열림</span><span style="margin-left:auto">'+tab('롱폼',RL.length)+tab('쇼츠',RS.length)+'</span></div>';
    h+='<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:.76rem"><tr style="background:#f8fafc;text-align:left"><th style="padding:6px">편 · 제목</th><th style="padding:6px;text-align:right">28일 조회</th><th style="padding:6px;text-align:right">직전 10편 대비</th><th style="padding:6px">포장 (클릭률 · 평소 대비)</th><th style="padding:6px">도입 (30초)</th><th style="padding:6px">본편 ('+(isS?'평균 시청률':'만족')+')</th><th style="padding:6px">홈 방문 · 문의</th><th style="padding:6px">판정</th><th style="padding:6px">다음 할 일</th></tr>'+list.map(function(r){return tr1(r,isS);}).join('')+'</table></div>';
    h+='<div style="font-size:.7rem;color:#94a3b8;margin-top:6px;line-height:1.6">직전 10편 대비 = 광고 뺀 28일 조회 ÷ 그 편 직전 10편 중앙값(초록 1.5배 이상 · 빨강 0.8배 미만) · 포장 = 우리 롱폼 클릭률 중앙값('+(CTRM==null?'—':CTRM.toFixed(1)+'%')+') 대비 1.2배 이상 초록 · 0.5배 이하 빨강 · 노출 1만 미만은 판단 보류 · 도입 = 30초 유지 50% 이상 초록(유튜브 기준) · 본편 = 구간 상대 유지가 직전 10편 기준 이상이면 초록 · 배수 기준은 이 방 제안값 · 판정은 28일 값이 차면 매일 10:23 자동</div>';

    /* ── ③ 검증된 것 (v1.5) ── */
    function th(a){return '<tr style="background:#f8fafc;text-align:left">'+a.map(function(x){return '<th style="padding:6px">'+x+'</th>';}).join('')+'</tr>';}
    function sub(t,n){return '<div style="font-size:.8rem;font-weight:700;margin:12px 0 5px">'+t+(n?' <span style="font-weight:400;font-size:.72rem;color:#64748b">'+n+'</span>':'')+'</div>';}
    var STR=r3.error?[]:(r3.data||[]);
    var sm=STR.map(function(x){var g=x['검증']||{};return {x:x,up:+g['위']||0,dn:+g['아래']||0,mix:+g['섞임']||0,pre:+g['측정전']||0,p:g['우연확률'],n:(x['쓴슬롯']||[]).length};});
    var shown=sm.filter(function(a){return a.up+a.dn+a.mix>=3;}).sort(function(a,b){var pa=a.p==null?9:+a.p,pb=b.p==null?9:+b.p;return pa-pb||b.n-a.n;}).slice(0,8);
    function verdict(a){
      if(a.x['상태']==='검증됨')return '<b style="color:#15803d">검증됨</b> — '+a.up+' 대 '+a.dn+(a.p!=null?' · 우연일 확률 '+Math.round(a.p*100)+'%':'');
      if(a.up+a.dn<3)return '<span style="color:#64748b">표본 부족 — 잘된 '+a.up+' 대 안된 '+a.dn+' (갈린 편 3편부터 판정)</span>';
      return '<span style="color:#b45309">시험 계속 — '+a.up+' 대 '+a.dn+(a.p!=null?' · 우연일 확률 '+Math.round(a.p*100)+'%':'')+'</span>';
    }
    var p3='<div style="border-top:2px solid #e2e8f0;margin-top:16px;padding-top:10px"><div style="display:flex;align-items:baseline;gap:8px;flex-wrap:wrap"><span style="font-size:.86rem;font-weight:700">■ 검증된 것</span><span style="font-size:.72rem;color:#64748b">무엇이 통했는지 — 장점 대장 · 교체 시험 · 요소별 비교 · 처방</span></div>';
    p3+=sub('장점 대장','총 '+N(STR.length)+'건 · 검증됨 '+N(ver||0)+'/5(L2 조건) · 매일 13:53 자동 판정 · 통과 기준 = 잘된 편 대 안된 편 부호 검정에서 우연일 확률 10% 미만');
    p3+='<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:.76rem">'+th(['장점','요소','쓴 편','잘됨 · 섞임 · 안됨 · 측정 전','판정'])
      +(shown.length?shown.map(function(a){return '<tr style="border-top:1px solid #eef2f7"><td style="padding:6px">'+E(String(a.x['장점']||'').split(' — ')[0].slice(0,46))+'</td><td style="padding:6px;color:#475569">'+E(a.x['요소'])+'</td><td style="padding:6px">'+a.n+'편</td><td style="padding:6px;white-space:nowrap"><b style="color:#15803d">'+a.up+'</b> · <span style="color:#64748b">'+a.mix+'</span> · <b style="color:#b91c1c">'+a.dn+'</b> · <span style="color:#94a3b8">'+a.pre+'</span></td><td style="padding:6px">'+verdict(a)+'</td></tr>';}).join(''):'<tr><td colspan="5" style="padding:8px;color:#94a3b8">측정된 편이 3편 이상인 장점이 아직 없습니다.</td></tr>')+'</table></div>';
    p3+='<div style="font-size:.7rem;color:#94a3b8;margin-top:4px">잘됨 = 판정 A · 안됨 = 판정 D · 섞임 = B·C(세지 않음) · 나머지 '+N(Math.max(0,STR.length-shown.length))+'건은 측정된 편이 3편 미만이라 접어 둠</div>';
    /* 교체 시험 */
    function parseRes(t){var m=/^\[([^\]]+)\]\s*(?:점유율\s*([^|]*?))?\s*(?:\|\s*(.*))?$/.exec(t||'');return m?{v:m[1],share:m[2]||'',learn:m[3]||''}:{v:'',share:'',learn:t||''};}
    p3+=sub('제목·썸네일 교체 시험','결과 = 유튜브 「테스트 및 비교」 판정과 시청 시간 점유율 · 클릭률 전·후 14일은 참고값');
    p3+='<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:.76rem">'+th(['편','무엇을','근거(등록 때)','상태','기간','클릭률 전 → 후 (참고)','결과 · 시청 시간 점유율'])
      +(LOG.length?LOG.map(function(l){var b=l['근거']||{},r=parseRes(l['결과']),low=b.imp!=null&&+b.imp<10000;
        var res=r.v?'<b style="color:'+(r.v==='차이 없음'?'#64748b':'#15803d')+'">'+E(r.v)+'</b>'+(r.share?' · '+E(r.share):'')+(r.learn?' <span style="color:#475569">— '+E(r.learn)+'</span>':''):(r.learn?E(r.learn):(l['상태']==='후보'?(low?'<span style="color:#64748b">보류 — 노출 부족(1만 미만)</span>':'<span style="color:#94a3b8">시작 전</span>'):'<span style="color:#b45309">결과 기록 대기</span>'));
        return '<tr style="border-top:1px solid #eef2f7"><td style="padding:6px"><b style="color:#1d4ed8">'+E(l['슬롯번호'])+'</b></td><td style="padding:6px">'+E(l['종류'])+'</td><td style="padding:6px;color:#475569">'+(b.imp!=null?'노출 '+N(b.imp)+' · ':'')+(b.ctr!=null?'클릭률 '+b.ctr+'%':'')+(b['기준']?' ('+E(b['기준'])+')':'')+'</td><td style="padding:6px">'+E(l['상태'])+'</td><td style="padding:6px;white-space:nowrap">'+(l['시작일']?md2(l['시작일'])+' ~ '+(l['종료일']?md2(l['종료일']):''):'—')+'</td><td style="padding:6px;white-space:nowrap">'+(l.pre!=null?l.pre+'%':(l.last14!=null?'<span style="color:#94a3b8">최근 14일 '+l.last14+'%</span>':'—'))+(l.post!=null?' → '+l.post+'%':'')+'</td><td style="padding:6px">'+res+'</td></tr>';}).join(''):'<tr><td colspan="7" style="padding:8px;color:#94a3b8">기록 없음</td></tr>')+'</table></div>';
    p3+='<div style="font-size:.7rem;color:#94a3b8;margin-top:4px">시험 시작은 유튜브 스튜디오 · 시작일·끝난 날·결과 입력은 ④ 성과·판정 › 데이터 판정 › 교체 대장 · 유튜브는 클릭률이 아니라 안별 시청 시간 점유율로 승자를 정함</div>';
    /* 요소별 성과 */
    var EL=ELEM.filter(function(k){return (k.groups||[]).length>=2;}),EL1=ELEM.filter(function(k){return (k.groups||[]).length<2;});
    function bestOf(gs,k,hi){var v=gs.map(function(g){return g[k];}).filter(function(x){return x!=null;});if(v.length<2)return null;return hi?Math.max.apply(null,v):null;}
    p3+=sub('요소별 성과 비교','롱폼 · 광고편 제외 · 묶음별 중앙값 · 굵은 초록 = 그 요소 안에서 가장 높은 값');
    p3+='<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:.76rem">'+th(['요소','묶음','편수','클릭률','30초 유지','본편 만족','직전 10편 대비','편'])
      +EL.map(function(k){var gs=k.groups,bc=bestOf(gs,'ctr',1),bh=bestOf(gs,'h30',1),bs=bestOf(gs,'sat',1),bx=bestOf(gs,'x',1);
        function c(v,b,suf){return v==null?'<span style="color:#94a3b8">—</span>':(b!=null&&v===b?'<b style="color:#15803d">'+v+suf+'</b>':v+suf);}
        return gs.map(function(g,i){return '<tr style="border-top:1px solid '+(i?'#f1f5f9':'#e2e8f0')+'">'+(i?'':'<td rowspan="'+gs.length+'" style="padding:6px;font-weight:700;vertical-align:top">'+E(k.key)+'</td>')+'<td style="padding:6px">'+E(g.g)+'</td><td style="padding:6px;color:'+(g.n<3?'#b45309':'#334155')+'">'+g.n+'편'+(g.n<3?' ⚠':'')+'</td><td style="padding:6px">'+c(g.ctr,bc,'%')+'</td><td style="padding:6px">'+c(g.h30,bh,'%')+'</td><td style="padding:6px">'+c(g.sat,bs,'')+'</td><td style="padding:6px">'+c(g.x,bx,'배')+(g.x!=null&&g.nx<g.n?' <span style="color:#94a3b8;font-size:.68rem">('+g.nx+'편)</span>':'')+'</td><td style="padding:6px;color:#94a3b8;font-size:.7rem">'+E(g.eps)+'</td></tr>';}).join('');}).join('')+'</table></div>';
    p3+='<div style="font-size:.7rem;color:#94a3b8;margin-top:4px">참고용 — 편수가 적어(⚠ = 3편 미만) 방향만 봅니다. 요소가 겹쳐 있어(예: 제주 밖 편은 제목도 김) 한 요소의 효과로 단정하지 않습니다 · 컷·전환·길이는 측정된 7편만'+(EL1.length?' · 나눌 수 없는 요소: '+EL1.map(function(k){return E(k.key)+'(전부 '+E(((k.groups||[])[0]||{}).g||'')+')';}).join(', '):'')+'</div>';
    /* 처방 */
    var PK={},PKO=['클릭률낮음','종료화면급락','문의0','댓글','구간빠짐','구간좋음','검색어'],PKN={'클릭률낮음':['클릭률 낮음','위 교체 시험으로'],'종료화면급락':['종료 화면 급락','다음 편 끝 장면 시험'],'문의0':['조회 많은데 문의 없음','설명란·고정 댓글·끝 장면 점검'],'댓글':['댓글 질문','다음 편 댓글 질문 오프닝 후보'],'구간빠짐':['구간 이탈','② 다음 편 「피할 것」(4단계에서 연결)'],'구간좋음':['잘 본 구간','② 다음 편 「쓸 것」(4단계에서 연결)'],'검색어':['유입 검색어','② 다음 편 「제목 맨 앞 후보」(4단계에서 연결)']};
    PRESK.forEach(function(x){(PK[x.k]=PK[x.k]||{})[x.st]=x.n;});
    Object.keys(PK).forEach(function(k){if(PKO.indexOf(k)<0)PKO.push(k);});
    var pt=0;PRESK.forEach(function(x){pt+=+x.n||0;});
    p3+=sub('처방 대장','총 '+N(pt)+'건 · 종류별로 묶어 어디에 쓰는지');
    p3+='<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:.76rem">'+th(['종류','진단','적용','폐기','어디에 쓰나'])+PKO.filter(function(k){return PK[k];}).map(function(k){var o=PK[k],nm=PKN[k]||[k,'—'];return '<tr style="border-top:1px solid #eef2f7"><td style="padding:6px">'+E(nm[0])+'</td><td style="padding:6px">'+N(o['진단']||0)+'</td><td style="padding:6px;color:#15803d">'+N(o['적용']||0)+'</td><td style="padding:6px;color:#94a3b8">'+N(o['폐기']||0)+'</td><td style="padding:6px;color:#475569">'+E(nm[1])+'</td></tr>';}).join('')+'</table></div></div>';

    /* ── 다음 편 (v1.6) ── */
    function pk(p){return String(p['키']||'').split(':')[0];}
    function nrm(t){return String(t||'').replace(/\s+/g,'');}
    function typ(t){t=String(t||'');return /토크/.test(t)?'토크형':/장소/.test(t)?'장소형':'';}
    function onePer(a,n){var seen={},o=[];a.forEach(function(p){var e=String(p['대상편']||'').split(',')[0];if(o.length>=n||seen[e])return;seen[e]=1;o.push(p);});return o;}
    function segOk(p){var g=p['근거']||{};return g['상대유지']!=null&&!/^이동$/.test(String(g['구간']||'').trim())&&(g['끝초']==null||g['시작초']==null||g['끝초']-g['시작초']>=15);}
    var GOOD=PRS.filter(function(p){return pk(p)==='구간좋음'&&segOk(p);}).sort(function(a,b){return b['근거']['상대유지']-a['근거']['상대유지'];});
    var BAD=PRS.filter(function(p){return pk(p)==='구간빠짐'&&segOk(p);}).sort(function(a,b){return a['근거']['상대유지']-b['근거']['상대유지'];});
    var TERMS=PRS.filter(function(p){return pk(p)==='검색어'&&p['근거']&&p['근거']['검색어'];}).map(function(p){return {k:p['근거']['검색어'],v:+p['근거']['조회']||0,ep:p['대상편']};}).sort(function(a,b){return b.v-a.v;});
    var ENDP=PRS.filter(function(p){return pk(p)==='종료화면급락';})[0],QS=PRS.filter(function(p){return pk(p)==='댓글'&&p['근거']&&p['근거']['원문'];});
    var GEN=/^(제주|제주도|제주시|여행|추천|코스)$/;
    function termsFor(kw){var tk=String(kw||'').split(/\s+/).filter(function(x){return x&&!GEN.test(x);});if(!tk.length)return [];
      return TERMS.filter(function(t){var n=nrm(t.k);return tk.every(function(x){return /^\d/.test(x)?new RegExp('(^|[^0-9])'+x).test(n):n.indexOf(x)>=0;});}).slice(0,3);}
    function segLine(p,bad){var g=p['근거'],ep=String(p['대상편']||'').split(',')[0],len=(g['끝초']!=null&&g['시작초']!=null)?Math.round(g['끝초']-g['시작초']):null;return '<div>· <b>'+E(ep)+'</b> '+E(g['구간'])+' <span style="color:'+(bad?'#b91c1c':'#15803d')+';font-weight:700">'+(+g['상대유지']).toFixed(2)+'</span>'+(len!=null?' <span style="color:#94a3b8">('+len+'초)</span>':'')+'</div>';}
    var topT=RL.filter(function(r){return r.ctr!=null&&r.s['판정']==='A';}).sort(function(a,b){return b.ctr-a.ctr;})[0];
    var pN='<div style="border-top:2px solid #e2e8f0;margin-top:16px;padding-top:10px"><div style="display:flex;align-items:baseline;gap:8px;flex-wrap:wrap"><span style="font-size:.86rem;font-weight:700">■ 다음 편</span><span style="font-size:.72rem;color:#64748b">판정·진단이 다음 편 기획으로 — 예정 편에 반영할 것 · 주제 후보 · 시청자가 찾는 것</span></div>';
    pN+=sub('예정 편 — 반영할 것','진단 대장에서 자동으로 채움 · 같은 편집 유형(장소형·토크형)끼리만 비교 · 편집·기획은 유튜브 방이 이 표를 보고 진행');
    pN+='<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:.76rem">'+th(['예정 편','쓸 것 (잘 본 구간 · 숫자 = 비슷한 길이 영상 대비 유지)','피할 것 (구간 이탈 · 끝 장면)','제목 맨 앞 후보 (우리 영상 유입 검색어)','기획 칸'])
      +(NXS.length?NXS.map(function(n){var tg=n['편태그']||{},ty=typ(tg['편집유형']),g=onePer(GOOD.filter(function(p){return !ty||p['근거']['유형']===ty;}),3),b=onePer(BAD.filter(function(p){return !ty||p['근거']['유형']===ty;}),3),tm=termsFor(n['핵심키워드']);
        var blank=[['조사',n['조사']],['적합성',n['적합성']],['고객 판단',n['고객판단']],['시험 요소',n['시험요소']]].filter(function(x){return x[1]==null||x[1]===''||(typeof x[1]==='object'&&!Object.keys(x[1]).length);}).map(function(x){return x[0];});
        return '<tr style="border-top:1px solid #e2e8f0;vertical-align:top"><td style="padding:6px;min-width:170px"><b style="color:#1d4ed8">'+E(n['슬롯번호'])+'</b> '+E(short(n['최종제목']||tg['주제가안']||n['핵심키워드'],24))+'<div style="color:#64748b;font-size:.7rem">'+md2(n['발행일'])+' 공개 · '+E(n['상태'])+(tg['편집유형']?' · '+E(tg['편집유형']):'')+'</div></td>'
          +'<td style="padding:6px;line-height:1.6">'+(g.length?g.map(function(p){return segLine(p,0);}).join(''):'<span style="color:#94a3b8">같은 유형 진단 없음</span>')+(topT?'<div style="color:#475569">· 제목 꼴 참고: <b>'+E(topT.no)+'</b> 클릭률 '+topT.ctr.toFixed(1)+'%</div>':'')+'</td>'
          +'<td style="padding:6px;line-height:1.6">'+(b.length?b.map(function(p){return segLine(p,1);}).join(''):'<span style="color:#94a3b8">같은 유형 진단 없음</span>')+(ENDP?'<div style="color:#475569">· 종료 「정리」 화면 따로 두지 않기(시험 · R34 '+E((ENDP['근거']||{})['R34']||'')+')</div>':'')+'</td>'
          +'<td style="padding:6px;line-height:1.6">'+(tm.length?tm.map(function(t){return '<div>'+E(t.k)+' <span style="color:#94a3b8">'+N(t.v)+'회 · '+E(String(t.ep||'').split(',')[0])+'</span></div>';}).join(''):'<span style="color:#94a3b8">「'+E(n['핵심키워드']||'')+'」와 겹치는 유입 검색어 없음</span>')+'</td>'
          +'<td style="padding:6px;white-space:nowrap">'+(blank.length?'<span style="color:#b45309">빈칸: '+blank.join(' · ')+'</span>':'<span style="color:#15803d">4칸 채움</span>')+'</td></tr>';}).join(''):'<tr><td colspan="5" style="padding:8px;color:#94a3b8">예정된 롱폼이 없습니다.</td></tr>')+'</table></div>';
    pN+='<div style="font-size:.7rem;color:#94a3b8;margin-top:4px">쓸 것 = 상대 유지 0.6 이상 구간 상위(편당 1곳) · 피할 것 = 0.33 미만 구간 하위(편당 1곳) · 15초 미만·이동 구간은 뺌 · 유형이 「미정」이면 전체에서 고름 · 제목 후보 = 핵심 키워드의 고유 단어(월·음식 등)가 들어간 유입 검색어만</div>';
    /* 주제 후보 + 우리 실적 */
    var PUB=RL.filter(function(r){return r.s['핵심키워드'];});
    function ours(tp){var ts=(tp['검색어']||[]).concat([tp['주제']]).map(nrm).filter(Boolean);
      var m=PUB.filter(function(r){var k=nrm(r.s['핵심키워드']);return ts.some(function(t){return k===t||k.indexOf(t)>=0||t.indexOf(k)>=0;});}).sort(function(a,b){return (b.x||0)-(a.x||0);});
      var iv=0;TERMS.forEach(function(t){if(ts.indexOf(nrm(t.k))>=0)iv+=t.v;});
      var rg=String(tp['지역']||'');
      if(!m.length&&rg&&!/제주/.test(rg)){m=PUB.filter(function(r){return nrm(r.s['핵심키워드']).indexOf(nrm(rg))>=0||String((r.s['편태그']||{})['도시']||'')===rg;});}
      if(!m.length){
        if(rg&&!/제주/.test(rg)&&co.length)return {mk:'▼',c:'#b91c1c',t:'같은 꼴 편 없음 · 제주 밖 '+co.length+'편 클릭률 '+rng(co.map(function(r){return r.ctr;}))+'(참고)',iv:iv};
        return {mk:'—',c:'#94a3b8',t:'같은 꼴 편 없음',iv:iv};}
      var js=m.map(function(r){return r.s['판정'];}),up=js.indexOf('A')>=0||m.some(function(r){return r.x!=null&&r.x>=1.5;}),dn=js.indexOf('C')>=0||js.indexOf('D')>=0||m.some(function(r){return r.x!=null&&r.x<0.8;});
      return {mk:up&&dn?'◆':up?'▲':dn?'▼':'·',c:up&&dn?'#b45309':up?'#15803d':dn?'#b91c1c':'#64748b',t:m.slice(0,3).map(function(r){return r.no+(r.s['판정']?' '+r.s['판정']:'')+(r.x!=null?' '+r.x.toFixed(1)+'배':'');}).join(' · ')+(m.length>3?' 외 '+(m.length-3)+'편':''),iv:iv};}
    pN+=sub('주제 후보','결정 대기 중 점수 상위 '+TPS.length+'건 · 점수에 「실적」 가감 포함(▲ +8 · ▼ −8 · 유입 검색 300회 이상 +4 · 매주 토 11:07 갱신)');
    pN+='<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:.76rem">'+th(['주제','점수','검색','시즌','벤치','단체','재료','실적','우리 실적 근거 (같은 키워드·지역 편의 판정·직전 10편 대비)','우리 영상 유입 검색'])
      +(TPS.length?TPS.map(function(tp){var o=ours(tp),d=(tp['근거']||{})['실적'];
        if(d){var mk=d['표시']||'—',ee=String(d['편']||'').split(' · ');o={mk:mk,c:mk==='▲'?'#15803d':mk==='▼'?'#b91c1c':mk==='◆'?'#b45309':'#94a3b8',t:d['편']?ee.slice(0,3).join(' · ')+(ee.length>3?' 외 '+(ee.length-3)+'편':''):'같은 꼴 편 없음'+(!/제주/.test(String(tp['지역']||''))&&tp['지역']&&co.length?' · 제주 밖 '+co.length+'편 클릭률 '+rng(co.map(function(r){return r.ctr;}))+'(참고 · 감점 없음)':''),iv:+d['유입검색']||0};}
        var sa=+tp['점수_실적']||0;return '<tr style="border-top:1px solid #eef2f7"><td style="padding:6px"><b>'+E(tp['주제'])+'</b> <span style="color:#94a3b8;font-size:.7rem">'+E(tp['지역']||'')+'</span></td><td style="padding:6px;font-weight:700">'+N(tp['점수'])+'</td><td style="padding:6px">'+N(tp['점수_검색'])+'</td><td style="padding:6px">'+N(tp['점수_시즌'])+'</td><td style="padding:6px">'+N(tp['점수_벤치'])+'</td><td style="padding:6px">'+N(tp['점수_단체'])+'</td><td style="padding:6px">'+N(tp['점수_재료'])+'</td><td style="padding:6px;font-weight:700;color:'+(sa>0?'#15803d':sa<0?'#b91c1c':'#94a3b8')+'">'+(sa>0?'+':'')+sa+'</td><td style="padding:6px;color:'+o.c+'"><b>'+o.mk+'</b> '+E(o.t)+'</td><td style="padding:6px;color:'+(o.iv?'#0f172a':'#94a3b8')+'">'+(o.iv?N(o.iv)+'회':'—')+'</td></tr>';}).join(''):'<tr><td colspan="10" style="padding:8px;color:#94a3b8">결정 대기 후보 없음</td></tr>')+'</table></div>';
    pN+='<div style="font-size:.7rem;color:#94a3b8;margin-top:4px">같은 키워드 편이 없으면 같은 지역 편을 봄 · ▲ = 그 편이 판정 A이거나 직전 10편의 1.5배 이상 · ▼ = 판정 C·D이거나 0.8배 미만 · ◆ = 둘 다 있음 · 후보 결정은 ⑦ 콘텐츠 기획 창고에서</div>';
    /* 시청자가 찾는 것 */
    pN+=sub('시청자가 찾는 것','우리 영상으로 들어온 검색어와 댓글 질문');
    pN+='<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:12px;font-size:.76rem"><div><table style="width:100%;border-collapse:collapse">'+th(['유입 검색어','조회','들어온 편'])+TERMS.slice(0,8).map(function(t){return '<tr style="border-top:1px solid #eef2f7"><td style="padding:5px 6px">'+E(t.k)+'</td><td style="padding:5px 6px">'+N(t.v)+'</td><td style="padding:5px 6px;color:#94a3b8">'+E(String(t.ep||'').split(',').slice(0,3).join('·'))+'</td></tr>';}).join('')+'</table></div>'
      +'<div><table style="width:100%;border-collapse:collapse">'+th(['편','댓글 질문·요청 (원문)'])+(QS.length?QS.slice(0,6).map(function(p){return '<tr style="border-top:1px solid #eef2f7"><td style="padding:5px 6px;white-space:nowrap"><b style="color:#1d4ed8">'+E(p['대상편'])+'</b></td><td style="padding:5px 6px">'+E(String(p['근거']['원문']).slice(0,70))+'</td></tr>';}).join(''):'<tr><td colspan="2" style="padding:8px;color:#94a3b8">진단 중인 댓글 질문 없음</td></tr>')+'</table></div></div></div>';
    var hN=$('yt5-next'),hP=$('yt5-proof');
    if(hN&&hP){el.innerHTML=h;hN.innerHTML=pN;hP.innerHTML=p3;}else{el.innerHTML=h+pN+p3;}
    el.style.color='';if(window.__yt5Apply)window.__yt5Apply();
    if(!el.__ytBound){el.__ytBound=1;el.addEventListener('click',function(ev){
      var f=ev.target.closest&&ev.target.closest('[data-ytfmt]');
      if(f){ST.fmt=f.getAttribute('data-ytfmt');ST.open=null;ytFill();return;}
      var t=ev.target.closest&&ev.target.closest('tr[data-ytep]');if(!t)return;
      var no=t.getAttribute('data-ytep');ST.open=ST.open===no?null:no;ytFill();
      if(ST.open&&!ST.diag[no]){sb.rpc('rpc_yt_ep_diag',{p_slot:no}).then(function(r){ST.diag[no]=r.error?{err:r.error.message}:(r.data||{});if(ST.open===no)ytFill();});}
    });}
  }catch(e){el.innerHTML='<span style="color:#dc2626">로드맵 데이터를 읽지 못했습니다: '+E((e&&e.message)||e)+'</span>';}
}
window.__rpYtFill=ytFill;
ytFill();
})();

/* v1.2.2 · 2026-12-01 깔때기 유형별 묶음 · 빠진 구간에서 엔딩 제외 · v1.2.1 · 2026-12-01 처방 보드 접기(칸마다 5장 · 신호별 개수) · v1.2.0 · 2026-12-01 동영상 방 · 대표 「진행」 — ⑧ 성과 진단·개선 탭 신설(데이터 신호등 · 처방 카드 보드 · 편별 깔때기 · 유입 경로 · 구간 유지 지도 · 시청자가 원하는 것) + 로드맵 칸 「불러오는 중」 멈춤 재시도 · 원천 = v_yt_data_health · v_yt_ep_funnel · v_yt_ep_traffic · v_yt_ep_search_terms · v_yt_segment_board · v_yt_subscribed · mk_youtube_comments · mk_youtube_prescriptions · 롤백 = 이 커밋 앞 판 */
(function(){
'use strict';
var tries=0;
function retryFill(){ if(document.getElementById('gr-yt-l1')&&typeof sb!=='undefined'&&window.__rpYtFill){var el=document.getElementById('gr-yt-l1');if(/불러오는 중/.test(el.textContent||''))window.__rpYtFill();return;} if(++tries<40)setTimeout(retryFill,1000); }
setTimeout(retryFill,1500);
})();

(function(){
'use strict';
if(window.__rpYtInsight)return;window.__rpYtInsight='v1.3.0';
function $(i){return document.getElementById(i);}
function E(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function N(v){return v==null||v===''?'—':Number(v).toLocaleString('ko-KR');}
function F(v,d){return v==null||v===''?'—':Number(v).toFixed(d==null?1:d);}
var S={loaded:false,busy:false};
var CSS='#trv2-p8 .yi-box{background:#fff;border:1px solid #e2e8f0;border-radius:10px;padding:12px 14px;margin-bottom:12px}'
+'#trv2-p8 h4{font-size:.9rem;font-weight:700;margin:0 0 8px}#trv2-p8 h4 small{font-weight:400;color:#64748b;font-size:.7rem;margin-left:6px}'
+'#trv2-p8 .yi-lab{display:inline-block;background:#1d4ed8;color:#fff;border-radius:4px;padding:0 6px;font-size:.68rem;margin-right:6px}'
+'#trv2-p8 .yi-sig{display:flex;flex-wrap:wrap;gap:6px}#trv2-p8 .yi-sig div{border-radius:8px;padding:6px 10px;font-size:.74rem;min-width:150px}'
+'#trv2-p8 .ok{background:#ecfdf5;border:1px solid #a7f3d0}#trv2-p8 .bad{background:#fef2f2;border:1px solid #fecaca}#trv2-p8 .wr{background:#fffbeb;border:1px solid #fde68a}'
+'#trv2-p8 table{width:100%;border-collapse:collapse;font-size:.74rem}#trv2-p8 th{text-align:left;color:#64748b;border-bottom:2px solid #e5e7eb;padding:4px}#trv2-p8 td{padding:4px;border-bottom:1px solid #f1f5f9;vertical-align:middle}'
+'#trv2-p8 .bar{position:relative;height:6px;background:#f1f5f9;border-radius:4px;width:110px;margin:2px 0}#trv2-p8 .bar i{position:absolute;left:0;top:0;bottom:0;border-radius:4px}#trv2-p8 .bar b{position:absolute;top:-3px;bottom:-3px;left:33.3%;width:2px;background:#334155}'
+'#trv2-p8 .up{color:#059669}#trv2-p8 .dn{color:#dc2626}#trv2-p8 .eq{color:#64748b}'
+'#trv2-p8 .stack{display:flex;height:16px;border-radius:4px;overflow:hidden;flex:1}#trv2-p8 .stack i{font-style:normal;color:#fff;font-size:.62rem;text-align:center;line-height:16px}'
+'#trv2-p8 .hb{display:flex;height:34px;border-radius:5px;overflow:hidden;flex:1}#trv2-p8 .hb i{font-style:normal;border-right:1px solid #fff;display:flex;align-items:center;justify-content:center;text-align:center;font-size:.6rem;line-height:1.2;color:#111;overflow:hidden}'
+'#trv2-p8 .kan{display:grid;grid-template-columns:repeat(6,1fr);gap:8px}#trv2-p8 .kc h5{font-size:.72rem;margin:0 0 6px;color:#475569}'
+'#trv2-p8 .card{background:#fff;border:1px solid #e5e7eb;border-left:4px solid #7c3aed;border-radius:6px;padding:6px;margin-bottom:6px;font-size:.7rem;line-height:1.4}'
+'#trv2-p8 .card button{font-size:.64rem;margin:3px 3px 0 0;padding:1px 6px;border:1px solid #cbd5e1;border-radius:4px;background:#f8fafc;cursor:pointer}'
+'#trv2-p8 .note{font-size:.68rem;color:#64748b;margin-top:6px;line-height:1.5}#trv2-p8 .two{display:grid;grid-template-columns:1fr 1fr;gap:12px}'
+'@media(max-width:900px){#trv2-p8 .two,#trv2-p8 .kan{grid-template-columns:1fr}}';
function ensure(){
  var tabs=$('trv2-tabs');if(!tabs)return false;
  if(!$('trv2-p8')){
    var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
    var b=document.createElement('button');b.setAttribute('data-p','p8');b.textContent='⑧ 성과 진단·개선';
    b.onclick=function(){if(window.trv2Tab)window.trv2Tab('p8');load(false);};tabs.appendChild(b);
    var p=document.createElement('div');p.id='trv2-p8';p.className='trv2-sub';
    p.innerHTML='<div style="margin:4px 0 8px"><h3 style="font-size:1rem;font-weight:700">⑧ 성과 진단·개선 <span style="font-size:.72rem;color:#94a3b8;font-weight:500">· 진단 → 처방 → 적용 → 검증 → 채택 · 매일 13:50 자동 갱신</span></h3></div><div id="yi-body">불러오는 중…</div>';
    var last=$('trv2-p7')||$('trv2-p6');if(last&&last.parentNode)last.parentNode.insertBefore(p,last.nextSibling);else tabs.parentNode.appendChild(p);
  }
  return true;
}
async function q(t,sel,f){var r=sb.from(t).select(sel||'*');if(f)r=f(r);var x=await r;return x.error?{err:x.error.message,rows:[]}:{rows:x.data||[]};}
async function load(force){
  if(!ensure()||typeof sb==='undefined')return;
  if(S.busy||(S.loaded&&!force)){render();return;}
  S.busy=true;
  try{
    var R=await Promise.all([
      q('v_yt_data_health'),
      q('v_yt_ep_funnel','*',function(r){return r.order('발행일',{ascending:true});}),
      q('v_yt_ep_traffic'),
      q('v_yt_ep_search_terms'),
      q('v_yt_segment_board','*',function(r){return r.order('슬롯번호').order('순번');}),
      q('v_yt_subscribed'),
      q('mk_youtube_comments','*',function(r){return r.eq('채널주인',false).is('부모id',null).order('작성시각',{ascending:false}).limit(200);}),
      q('mk_youtube_prescriptions','*',function(r){return r.order('생성일',{ascending:false}).limit(400);}),
      q('mk_youtube_anatomy','id,슬롯번호,묶음,유형,구분,영상id,채널,제목,조회,항목,중간값,하위25,상위75,편수,쓰는자리,우리값,적합성,승인,결과,도구판,생성일',function(r){return r.order('슬롯번호',{ascending:false}).order('id');})
    ]);
    S.h=R[0];S.f=R[1];S.t=R[2];S.k=R[3];S.g=R[4];S.u=R[5];S.c=R[6];S.p=R[7];S.a=R[8];S.loaded=true;
  }catch(e){S.fail=(e&&e.message)||String(e);}
  S.busy=false;render();
}
function err(x,n){return x&&x.err?'<div class="note dn">'+E(n)+' 읽기 실패: '+E(x.err)+'</div>':'';}
function cls(r){return r==null?'eq':r>=1.2?'up':r<=0.8?'dn':'eq';}
function cell(v,base,ratio,fmt){var w=ratio==null?0:Math.min(ratio,3)/3*100,c=cls(ratio);var col=c==='up'?'#10b981':c==='dn'?'#ef4444':'#94a3b8';
  return '<td><b>'+(v==null?'—':fmt(v))+'</b><div class="bar"><i style="width:'+w.toFixed(0)+'%;background:'+col+'"></i><b></b></div><span class="'+c+'" style="font-size:.66rem">'+(ratio==null?'':ratio.toFixed(1)+'배')+'</span></td>';}
function secHealth(){
  var rows=S.h.rows,now=Date.now();
  var h='<div class="yi-box"><h4><span class="yi-lab">①</span>데이터 신호등<small>마지막 성공 시각 · 빨강이면 아래 판단을 믿지 않음</small></h4><div class="yi-sig">';
  rows.forEach(function(r){var t=r['마지막']?Date.parse(r['마지막']):null,age=t?(now-t)/864e5:null,lim=+r['기준일']||2;
    var c=t==null?'bad':age<=lim?'ok':age<=lim*2?'wr':'bad';
    h+='<div class="'+c+'"><b>'+E(r['항목'])+'</b><br>'+(t?new Date(t+9*3600e3).toISOString().slice(5,16).replace('T',' ').replace('-','/'):'기록 없음')+'</div>';});
  return h+'</div>'+err(S.h,'데이터 상태')+'</div>';
}
var STEPS=['진단','처방','적용','검증','채택','폐기'];
function secPres(){
  var P=S.p.rows,by={};STEPS.forEach(function(s){by[s]=[];});P.forEach(function(r){(by[r['상태']]||by['진단']).push(r);});
  var sg={};P.forEach(function(r){if(r['상태']!=='폐기')sg[r['신호']]=(sg[r['신호']]||0)+1;});var h='<div class="yi-box"><h4><span class="yi-lab">②</span>처방 카드 보드<small>카드 1장 = 진단 1개 · 버튼으로 단계 이동 · 같은 방향 3편이면 채택</small></h4><div style="font-size:.72rem;margin-bottom:8px">'+Object.keys(sg).sort(function(a,b){return sg[b]-sg[a];}).map(function(k){return '<span style="display:inline-block;background:#f5f3ff;border:1px solid #ddd6fe;border-radius:12px;padding:1px 8px;margin:0 4px 4px 0">'+E(k)+' <b>'+sg[k]+'</b></span>';}).join('')+' <button id="yi-more" style="font-size:.68rem;padding:1px 8px;border:1px solid #cbd5e1;border-radius:5px;background:#fff;cursor:pointer">'+(S.more?'줄여 보기':'칸마다 30장까지 펼치기')+'</button></div><div class="kan">';
  STEPS.forEach(function(s,i){
    h+='<div class="kc"><h5>'+(i+1)+' '+s+' ('+by[s].length+')</h5>';
    by[s].slice(0,S.more?30:5).forEach(function(r){var g=r['근거']||{};var ev=Object.keys(g).slice(0,4).map(function(k){var v=g[k];return E(k)+' '+E(typeof v==='object'?JSON.stringify(v):v);}).join(' · ');
      h+='<div class="card"><b>'+E(r['신호'])+'</b> · '+E(r['대상편']||'')+'<br><span style="color:#7c3aed">'+E(r['고칠단계'])+'</span><br>'+E(r['처방'])+'<div style="color:#64748b;margin-top:2px">'+ev+'</div>';
      if(i<4)h+='<button data-id="'+r.id+'" data-s="'+STEPS[i+1]+'">→ '+STEPS[i+1]+'</button>';
      if(s!=='폐기')h+='<button data-id="'+r.id+'" data-s="폐기">폐기</button>';
      h+='</div>';});
    var lim=S.more?30:5;if(by[s].length>lim)h+='<div class="note">외 '+(by[s].length-lim)+'장</div>';
    h+='</div>';});
  return h+'</div>'+err(S.p,'처방 카드')+'</div>';
}
function secFunnel(){
  var F2=S.f.rows.slice().sort(function(a,b){var o={'장소형':0,'토크형':1,'광고형':2};return ((o[a['유형']]||9)-(o[b['유형']]||9))||String(a['발행일']).localeCompare(String(b['발행일']));}),h='<div class="yi-box yi-funnel"><h4><span class="yi-lab">③</span>편별 깔때기 · 7일 값<small>막대 = 같은 편집 유형 첫 4편(기준선) 대비 배수 · 검은 선 = 1배 · 초록 1.2배 이상 · 빨강 0.8배 이하</small></h4>';
  h+='<table><tr><th>편</th><th>노출수</th><th>노출 클릭률</th><th>첫 30초 유지</th><th>평균 시청 지속</th><th>조회</th><th>문의 · 홈A 방문</th><th>4칸 초안</th></tr>';
  var ty=null;
  F2.forEach(function(r){
    if(r['유형']!==ty){ty=r['유형'];h+='<tr><td colspan="8" style="background:#f8fafc;font-weight:600">'+E(ty)+' · 기준선 노출 '+N(r['기준_노출'])+' · 클릭률 '+F(r['기준_클릭률'])+'% · 30초 '+F(r['기준_첫30초'],0)+'% · 지속 '+F(r['기준_지속'],0)+'% · 조회 '+N(r['기준_조회'])+'</td></tr>';}
    var pct=function(v){return Number(v).toFixed(1)+'%';},n=function(v){return N(v);};
    h+='<tr><td><b>'+E(r['슬롯번호'])+'</b>'+(r['기준선편']?' <span style="font-size:.62rem;background:#e5e7eb;border-radius:3px;padding:0 3px">기준선</span>':'')+'<br><span style="color:#94a3b8;font-size:.64rem">'+E(String(r['발행일']||'').slice(5))+'</span></td>';
    if(r['조회7']==null&&r['노출7']==null){h+='<td colspan="5" style="color:#94a3b8">7일 값 대기</td>';}
    else{h+=cell(r['노출7'],r['기준_노출'],r['배수_노출'],n)+cell(r['클릭률7'],r['기준_클릭률'],r['배수_클릭률'],pct)+cell(r['첫30초7'],r['기준_첫30초'],r['배수_첫30초'],pct)+cell(r['지속7'],r['기준_지속'],r['배수_지속'],pct)+cell(r['조회7'],r['기준_조회'],r['배수_조회'],n);}
    h+='<td>'+N(r['문의'])+' · '+N(r['홈a방문'])+'</td><td>'+E(r['판정']||r['판정초안']||'—')+'</td></tr>';});
  return h+'</table><div class="note">문의 = 문의 출처 표(유튜브 유입) · 홈A 방문 = utm_medium=yt_travel 링크 방문(답글로 보낸 링크) · 둘 다 0이면 문의 축이 아직 비어 있음</div>'+err(S.f,'깔때기')+'</div>';
}
function secTraffic(){
  var T=S.t.rows,by={},ord=[];T.forEach(function(r){if(!by[r['슬롯번호']]){by[r['슬롯번호']]={};ord.push(r['슬롯번호']);}by[r['슬롯번호']][r['경로']]=(by[r['슬롯번호']][r['경로']]||0)+(+r['비율']||0);});
  ord.sort();var K=[['탐색(홈·구독)','#64748b'],['유튜브 검색','#2563eb'],['추천 동영상','#f59e0b']];
  var h='<div class="yi-box"><h4><span class="yi-lab">④</span>유입 경로<small>조회 비율 · 검색이 큰 편 = 검색어 편 · 추천이 큰 편 = 비슷한 영상 옆에 뜸</small></h4>';
  h+='<div style="font-size:.66rem;margin-bottom:4px">'+K.map(function(k){return '<span style="display:inline-block;width:9px;height:9px;background:'+k[1]+';margin:0 3px 0 8px"></span>'+k[0];}).join('')+'<span style="display:inline-block;width:9px;height:9px;background:#cbd5e1;margin:0 3px 0 8px"></span>기타</div>';
  ord.forEach(function(s){var o=by[s],rest=100;h+='<div style="display:flex;align-items:center;gap:6px;margin:3px 0"><span style="width:34px;font-size:.7rem;font-weight:600">'+E(s)+'</span><div class="stack">';
    K.forEach(function(k){var v=o[k[0]]||0;rest-=v;h+='<i style="width:'+v+'%;background:'+k[1]+'">'+(v>=8?Math.round(v)+'%':'')+'</i>';});
    h+='<i style="width:'+Math.max(0,rest)+'%;background:#cbd5e1;color:#334155">'+(rest>=8?Math.round(rest)+'%':'')+'</i></div></div>';});
  return h+err(S.t,'유입 경로')+'</div>';
}
function colr(v){return v==null?'#f1f5f9':v>=.6?'#059669':v>=.5?'#34d399':v>=.4?'#cbd5e1':v>=.33?'#fca5a5':'#dc2626';}
function secSeg(){
  var G=S.g.rows,by={},ord=[];G.forEach(function(r){if(!by[r['슬롯번호']]){by[r['슬롯번호']]=[];ord.push(r['슬롯번호']);}by[r['슬롯번호']].push(r);});
  var h='<div class="yi-box"><h4><span class="yi-lab">⑤</span>구간별 시청 유지 지도<small>색 = 상대 유지(같은 길이 유튜브 영상 대비) · ★최고 ↻다시 본 구간 ↓이탈 · 구간 = 설명란 챕터·잠금 구간표</small></h4>';
  ord.forEach(function(s){var a=by[s],tot=Math.max.apply(null,a.map(function(x){return +x['끝_초']||0;}))||1;
    h+='<div style="display:flex;align-items:center;gap:6px;margin:4px 0"><span style="width:70px;font-size:.68rem;font-weight:600">'+E(s)+' '+E(a[0]['유형']||'')+'</span><div class="hb">';
    a.forEach(function(x){var w=((+x['끝_초'])-(+x['시작_초']))/tot*100,v=x['상대유지']==null?null:+x['상대유지'],mk={'최고':'★','다시봄':'↻','이탈':'↓'}[x['주요순간']]||'';
      h+='<i title="'+E(x['장소']||x['구간종류'])+' · '+(v==null?'측정 전':v.toFixed(2))+'" style="width:'+w.toFixed(2)+'%;background:'+colr(v)+'">'+(w>6?E(String(x['장소']||x['구간종류']).slice(0,8))+'<br>':'')+(v==null?'':v.toFixed(2))+mk+'</i>';});
    h+='</div></div>';});
  var best=G.filter(function(x){return x['상대유지']!=null;}).slice().sort(function(a,b){return b['상대유지']-a['상대유지'];});
  var worst=G.filter(function(x){return x['상대유지']!=null&&x['순번']>1&&x['구간종류']!=='종료화면';}).slice().sort(function(a,b){return a['상대유지']-b['상대유지'];});
  function li(x){return '<tr><td>'+E(x['슬롯번호'])+'</td><td>'+E(x['장소']||x['구간종류'])+'</td><td>'+Number(x['상대유지']).toFixed(2)+'</td></tr>';}
  h+='<div class="two" style="margin-top:8px"><div><b class="up" style="font-size:.74rem">가장 좋았던 구간 TOP 8</b> → 촬영 목록 필수 컷·훅 후보<table>'+best.slice(0,8).map(li).join('')+'</table></div><div><b class="dn" style="font-size:.74rem">가장 빠진 구간 TOP 8</b> → 구성·컷 처방<table>'+worst.slice(0,8).map(li).join('')+'</table></div></div>';
  return h+err(S.g,'구간')+'</div>';
}
function secWant(){
  var K=S.k.rows,agg={};K.forEach(function(r){agg[r['검색어']]=(agg[r['검색어']]||0)+(+r['조회']||0);});
  var top=Object.keys(agg).sort(function(a,b){return agg[b]-agg[a];}).slice(0,12);
  var C=S.c.rows,cc={};C.forEach(function(r){cc[r['분류']]=(cc[r['분류']]||0)+1;});
  var U=S.u.rows,ub={};U.forEach(function(r){(ub[r['슬롯번호']]=ub[r['슬롯번호']]||{})[r['구분']]=r;});
  var h='<div class="yi-box"><h4><span class="yi-lab">⑥</span>시청자가 원하는 것<small>궁금해하는 것 = 조회로 · 필요한 것 = 문의로</small></h4><div class="two">';
  h+='<div><b style="font-size:.74rem">우리 영상으로 들어온 검색어 TOP 12</b> <span style="font-size:.66rem;color:#64748b">(롱폼+쇼츠 합)</span><table>'+top.map(function(k){return '<tr><td>'+E(k)+'</td><td style="text-align:right">'+N(agg[k])+'</td></tr>';}).join('')+'</table>'+err(S.k,'검색어')+'</div>';
  h+='<div><b style="font-size:.74rem">우리 채널 댓글</b> <span style="font-size:.68rem;color:#64748b">'+['질문','요청','칭찬','아쉬움','기타'].map(function(k){return k+' '+(cc[k]||0);}).join(' · ')+'</span><table>'
    +C.filter(function(r){return r['분류']==='질문'||r['분류']==='요청'||r['분류']==='아쉬움';}).slice(0,10).map(function(r){return '<tr><td style="width:40px">'+E(r['슬롯번호'])+'</td><td style="width:44px">'+E(r['분류'])+'</td><td>'+E(String(r['원문']||'').slice(0,80))+'</td></tr>';}).join('')+'</table>'+err(S.c,'댓글')+'</div>';
  h+='</div><div style="margin-top:8px"><b style="font-size:.74rem">구독자 vs 비구독자 (조회 · 평균 시청률)</b><table><tr><th>편</th><th>구독자</th><th>비구독자</th></tr>'
    +Object.keys(ub).sort().map(function(s){var a=ub[s]['구독자'],b=ub[s]['비구독자'];function t(x){return x?N(x['조회'])+'회 · '+F(x['평균시청률'])+'%':'—';}return '<tr><td>'+E(s)+'</td><td>'+t(a)+'</td><td>'+t(b)+'</td></tr>';}).join('')+'</table>'
    +(Object.keys(ub).length?'':'<div class="note">구독 여부는 12/01부터 매일 수시 수집에 들어감 · 다음 수집(12:55·13:05) 뒤 채워짐</div>')+err(S.u,'구독 여부')+'</div>';
  return h+'</div>';
}
function secAnat(){
  var A=(S.a&&S.a.rows)||[],G={},ord=[];
  A.forEach(function(r){var k=r['슬롯번호']+'|'+r['묶음'];if(!G[k]){G[k]={s:r['슬롯번호'],m:r['묶음'],t:r['유형'],v:[],c:[],l:[],d:r['도구판']};ord.push(k);}G[k][r['구분']==='영상'?'v':r['구분']==='공통구조'?'c':'l'].push(r);});
  var NM={'길이초':'전체 길이(초)','컷길이중간초':'컷 길이 중간(초)','분당컷':'분당 컷','3초미만컷%':'3초 미만 컷 %','얼굴있음%':'얼굴 나온 장면 %','큰얼굴%':'큰 얼굴 %','말%':'말 나오는 %','첫장소시작초':'첫 장소 시작(초)','장소당초':'장소 하나당(초)','말자막화면%':'말자막 화면 %','감탄분당':'감탄 글자 분당','큰글자분당':'큰 글자 분당'};
  var h='<div class="yi-box"><h4><span class="yi-lab">⑦</span>새 편 벤치 해부<small>새 편 D1(촬영 전) · 같은 주제 잘된 영상 5~10편 · 숫자 = 중간값(가운데 50%) · 5편 중 3편 이상 같은 것만 공통 구조 · 지침 제5조</small></h4>';
  if(!ord.length)h+='<div class="note">아직 기록된 해부가 없습니다.</div>';
  ord.forEach(function(k){var g=G[k];
    h+='<div style="margin:6px 0 10px"><b style="font-size:.8rem">'+E(g.s)+'</b> <span style="font-size:.72rem;color:#64748b">'+E(g.m)+' · 유형 '+E(g.t)+' · 영상 '+g.v.length+'편 · 도구 '+E(g.d||'')+(g.v.length<5?' · <span class="dn">5편 미만 = 판단 불가</span>':'')+'</span>';
    h+='<div class="two"><div><table><tr><th>칸</th><th>중간값</th><th>가운데 50%</th><th>편</th></tr>'+g.c.map(function(r){var n=r['항목'];return '<tr><td>'+E(NM[n]||n.replace('10분당_','10분당 말: '))+'</td><td>'+F(r['중간값'])+'</td><td>'+F(r['하위25'])+'~'+F(r['상위75'])+'</td><td>'+N(r['편수'])+'</td></tr>';}).join('')+'</table></div>';
    h+='<div><b style="font-size:.74rem">해부 연결표</b> <span style="font-size:.66rem;color:#64748b">(공통 구조 → 그 편에 쓰는 자리)</span><table><tr><th>쓰는 자리</th><th>공통 구조</th><th>우리 값</th><th>승인</th><th>28일 결과</th></tr>'
      +(g.l.length?g.l.map(function(r){return '<tr><td>'+E(r['쓰는자리'])+'</td><td>'+E(r['항목'])+'</td><td>'+E(r['우리값']||'')+'</td><td>'+E(r['승인']||'대기')+'</td><td>'+E(r['결과']||'—')+'</td></tr>';}).join(''):'<tr><td colspan="5" class="note">연결표는 D1 승인 때 채움</td></tr>')+'</table>'
      +'<div class="note">영상: '+g.v.map(function(r){return E(r['채널'])+' '+N(r['조회'])+'회';}).join(' · ')+'</div></div></div></div>';});
  return h+err(S.a,'해부')+'</div>';
}
function render(){
  var b=$('yi-body');if(!b)return;
  if(S.fail){b.innerHTML='<div class="dn">읽지 못했습니다: '+E(S.fail)+'</div>';return;}
  if(!S.loaded){b.innerHTML='불러오는 중…';return;}
  b.innerHTML='<div style="text-align:right;margin-bottom:6px"><button id="yi-re" style="font-size:.7rem;padding:2px 8px;border:1px solid #cbd5e1;border-radius:5px;background:#fff;cursor:pointer">새로 읽기</button></div>'
    +secHealth()+secPres()+secFunnel()+secTraffic()+secSeg()+secWant()+secAnat();
  var re=$('yi-re');if(re)re.onclick=function(){S.loaded=false;load(true);};var mo=$('yi-more');if(mo)mo.onclick=function(){S.more=!S.more;render();};
  Array.prototype.forEach.call(b.querySelectorAll('.card button'),function(x){x.onclick=async function(){
    x.disabled=true;var r=await sb.from('mk_youtube_prescriptions').update({'상태':x.getAttribute('data-s'),'수정일':new Date().toISOString()}).eq('id',x.getAttribute('data-id'));
    if(r.error){x.textContent='실패: '+r.error.message;x.disabled=false;return;}
    S.p.rows.forEach(function(p){if(p.id===x.getAttribute('data-id'))p['상태']=x.getAttribute('data-s');});render();};});
}
window.__rpYtInsightOpen=function(){if(ensure()){if(window.trv2Tab)window.trv2Tab('p8');load(false);}};
var n=0;(function wait(){if(ensure())return;if(++n<60)setTimeout(wait,1000);})();
})();

/* ── RP-YT5 · 2026-12-23 SYS · 유튜브 운영(리얼플랜여행) 탭 5개 묶음 — 옛 탭·패널·함수는 그대로 두고 보여 주는 묶음만 바꾼다 ── */
(function(){
'use strict';
var G={g1:{t:'① 성과',p:['p4','p8'],top:'yt5-perf'},g2:{t:'② 다음 편',p:['p7'],top:'yt5-next'},g3:{t:'③ 검증된 것',p:['p5'],top:'yt5-proof'},g4:{t:'④ 제작',p:['p2','p3'],top:'yt5-make'},g5:{t:'⑤ 기준·자료',p:['p1','p6'],top:null}};
var LAB={p4:'측정 추이 · 데이터 판정 · 교체 대장 입력',p8:'성과 진단 (데이터 신호등 · 처방 카드 · 유입 경로 · 구간 유지 지도)',p7:'콘텐츠 기획 창고 (주제 후보 전체 · 결정)',p5:'외부 검증 · 장점 대장 전체',p3:'편 카드'};
var CUR='g1',orig=null,busy=false;
function $(i){return document.getElementById(i);}
function gof(p){for(var k in G)if(G[k].p.indexOf(p)>=0)return k;return null;}
function btn(p){return document.querySelector('#trv2-tabs button[data-p="'+p+'"]');}
function apply(){
  var tabs=$('trv2-tabs'),box=$('ytc-travel');if(!tabs||!box||!tabs.getAttribute('data-yt5'))return;
  var c=$('gr-yt'),hp=$('yt5-perf');if(c&&hp&&c.parentNode!==hp)hp.appendChild(c);
  if(c){Array.prototype.forEach.call(c.children,function(d){if(/dashed/.test(d.getAttribute('style')||'')||d.querySelector('#gr-yt-imp'))d.style.display='none';});}
  var k=$('yt-kpi'),hm=$('yt5-make');if(k&&hm&&k.parentNode!==hm)hm.appendChild(k);
  Array.prototype.forEach.call(tabs.querySelectorAll('button[data-g]'),function(b){b.classList.toggle('on',b.getAttribute('data-g')===CUR);});
  Array.prototype.forEach.call(box.querySelectorAll('.trv2-sub'),function(d){var p=String(d.id||'').replace('trv2-','');d.classList.toggle('yt5-on',G[CUR].p.indexOf(p)>=0);
    if(LAB[p]&&!d.querySelector(':scope > .yt5-lab')){var l=document.createElement('div');l.className='yt5-lab';l.textContent=LAB[p];d.insertBefore(l,d.firstChild);}
    var h3=d.querySelector('h3');if(h3&&h3.firstChild&&h3.firstChild.nodeType===3&&/^\s*[①-⑧]\s*/.test(h3.firstChild.nodeValue)){if(LAB[p])h3.style.display='none';else h3.firstChild.nodeValue=h3.firstChild.nodeValue.replace(/^\s*[①-⑧]\s*/,'');}});
  Array.prototype.forEach.call(box.querySelectorAll('.yt5-host'),function(d){d.style.display=(G[CUR].top===d.id&&d.firstChild)?'block':'none';});
  /* 묶음 안 패널을 한 번씩 불러온다(옛 단추의 불러오기 그대로) */
  G[CUR].p.forEach(function(p){var d=$('trv2-'+p),b=btn(p);if(d&&b&&!d.getAttribute('data-yt5l')){d.setAttribute('data-yt5l','1');busy=true;try{b.click();}finally{busy=false;}}});
}
function go(g){if(!G[g])return;CUR=g;busy=true;try{G[g].p.forEach(function(p){if($('trv2-'+p)&&$('trv2-'+p).getAttribute('data-yt5l'))orig(p);});}finally{busy=false;}apply();}
function init(){
  var tabs=$('trv2-tabs'),box=$('ytc-travel');if(!tabs||!box||typeof window.trv2Tab!=='function')return false;
  if(tabs.getAttribute('data-yt5'))return true;
  var st=document.createElement('style');st.id='yt5-css';
  st.textContent='#trv2-tabs[data-yt5] button[data-p]{display:none}#t13 #ytc-travel[data-yt5] .trv2-sub{display:none!important}#t13 #ytc-travel[data-yt5] .trv2-sub.yt5-on{display:block!important;margin-bottom:14px}'
   +'#ytc-travel[data-yt5] .yt5-host{display:none;margin:0 0 14px}#ytc-travel[data-yt5] #yt5-next,#ytc-travel[data-yt5] #yt5-proof{background:#fff;border:1px solid #e2e8f0;border-radius:10px;padding:2px 14px 14px;font-size:.78rem}'
   +'#ytc-travel[data-yt5] #yt5-next>div:first-child,#ytc-travel[data-yt5] #yt5-proof>div:first-child{border-top:0!important;margin-top:0!important}'
   +'#ytc-travel[data-yt5] .yt5-lab{font-size:.9rem;font-weight:700;color:#0f172a;border-left:4px solid #2563eb;padding:2px 0 2px 9px;margin:6px 0 10px}'
   +'#ytc-travel[data-yt5] #trv2-growth .trv2-two:has(.trv2-quad){display:none}#ytc-travel[data-yt5] .yi-funnel{display:none}#ytc-travel[data-yt5] #gr-yt{margin-top:0}';
  document.head.appendChild(st);
  var first=tabs.firstChild;
  Object.keys(G).forEach(function(g){var b=document.createElement('button');b.setAttribute('data-g',g);b.textContent=G[g].t;b.onclick=function(){go(g);};tabs.insertBefore(b,first);});
  var ref=tabs.nextSibling;
  ['yt5-perf','yt5-next','yt5-proof','yt5-make'].forEach(function(id){var d=document.createElement('div');d.id=id;d.className='yt5-host';tabs.parentNode.insertBefore(d,ref);});
  tabs.setAttribute('data-yt5','1');box.setAttribute('data-yt5','1');
  orig=window.trv2Tab;
  window.trv2Tab=function(p){orig(p);var g=gof(p);if(!g)return;if(busy){return;}var chg=CUR!==g;CUR=g;apply();var d=$('trv2-'+p);if(d&&(chg||G[g].p[0]!==p)&&d.scrollIntoView)d.scrollIntoView({block:'start'});};
  var og=window.trv2Go;if(typeof og==='function')window.trv2Go=function(j){CUR='g5';apply();og(j);};
  window.__yt5Go=go;window.__yt5Apply=apply;
  go('g1');
  if(window.__rpYtFill&&$('gr-yt-l1'))window.__rpYtFill();
  var n=0,iv=setInterval(function(){apply();if(++n>25)clearInterval(iv);},1000);
  return true;
}
var tries=0;(function boot(){if(init())return;if(++tries<80)setTimeout(boot,500);})();
})();
