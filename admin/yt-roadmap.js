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
    var r1=await sb.from('mk_youtube_slots').select('id,슬롯번호,영상형식,발행일,상태,판정,편태그,최종제목,다음편_바꿀것').eq('채널',CH).eq('상태','발행').in('영상형식',['롱폼','쇼츠']).order('발행일',{ascending:true});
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
    var r3=await sb.from('mk_youtube_strengths').select('상태');
    var ver=r3.error?null:(r3.data||[]).filter(function(x){return x['상태']==='검증됨';}).length;
    var V2={},MED={},AUD={},LOG=[];
    try{var rv=await sb.rpc('rpc_yt_ops_plus');if(!rv.error&&rv.data){(rv.data.eps||[]).forEach(function(e){V2[e.no]=e;});MED=rv.data.med||{};AUD=rv.data.aud||{};LOG=rv.data.log||[];}}catch(_e){}
    var FN={};try{var rf=await sb.from('v_yt_ep_funnel').select('슬롯번호,홈a방문,문의');if(!rf.error)(rf.data||[]).forEach(function(x){FN[x['슬롯번호']]=x;});}catch(_e){}
    var SG=[];try{var rs=await sb.from('v_yt_segment_board').select('슬롯번호,장소,구간종류,상대유지').not('상대유지','is',null).order('상대유지',{ascending:false}).limit(60);if(!rs.error)SG=rs.data||[];}catch(_e){}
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
    el.innerHTML=h;el.style.color='';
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
  var F2=S.f.rows.slice().sort(function(a,b){var o={'장소형':0,'토크형':1,'광고형':2};return ((o[a['유형']]||9)-(o[b['유형']]||9))||String(a['발행일']).localeCompare(String(b['발행일']));}),h='<div class="yi-box"><h4><span class="yi-lab">③</span>편별 깔때기 · 7일 값<small>막대 = 같은 편집 유형 첫 4편(기준선) 대비 배수 · 검은 선 = 1배 · 초록 1.2배 이상 · 빨강 0.8배 이하</small></h4>';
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
