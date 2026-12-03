/* admin/plan-cascade.js v1.0.1 · 2026-12-03 회사 시스템 방 · 편성 연쇄 자동화 v1 (대표 「승인」 21:36)
   편성 화면 「자동 반영 · 오늘」 띠 + 기준·알고리즘 「연결 규칙」. marketing.html 이 1MB(GitHub 읽기 한도)를 넘지 않게 별도 파일로 둔다.
   v1.0.1: 연결 규칙 칸이 #t6 숨김 규칙(algov2·mv2-strip 외 숨김)에 가려지던 것 — mv2-strip 클래스 + display:block */
/* 원천 = rpc_plan_cascade_list(읽기) · 되돌리기 = rpc_plan_cascade_undo(관리자) · 처리기 = fn_plan_cascade_run(크론 553 · 15분). 롤백 = 이 블록 제거. */
(function(){
'use strict';
if(window.__rpPlanCascade)return; window.__rpPlanCascade='v1.0.1';
var C={t:0,v:null,p:null}; var ARM={};
var PILL={'자동':['자동','#dcfce7','#166534'],'버튼대기':['버튼 대기','#fef3c7','#92400e'],'예외':['예외','#fee2e2','#991b1b'],'대기':['처리 전','#f1f5f9','#475569'],'되돌림':['되돌림','#f1f5f9','#475569'],'유지':['그대로','#f1f5f9','#475569'],'건너뜀':['맞음','#f1f5f9','#475569']};
function E(s){return (s==null?'':String(s)).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function hm(s){if(!s)return '';try{return new Date(s).toLocaleTimeString('ko-KR',{timeZone:'Asia/Seoul',hour:'2-digit',minute:'2-digit',hour12:false});}catch(e){return '';}}
function md(s){if(!s)return '';var d=new Date(String(s).slice(0,10)+'T00:00:00Z');return (d.getUTCMonth()+1)+'/'+d.getUTCDate();}
async function get(force){
  if(!force&&C.v&&Date.now()-C.t<60e3)return C.v;
  if(C.p)return C.p;
  if(typeof sb==='undefined')return null;
  C.p=sb.rpc('rpc_plan_cascade_list',{p_days:1}).then(function(r){C.p=null;if(r.error)throw r.error;C.v=r.data||{};C.t=Date.now();return C.v;},function(e){C.p=null;throw e;});
  return C.p;
}
function chip(t){return '<span style="font-size:.74rem;border:1px solid #cbd5e1;border-radius:6px;padding:1px 8px;color:#475569;white-space:nowrap">'+t+'</span>';}
function pill(st){var p=PILL[st]||[st,'#f1f5f9','#475569'];return '<span style="font-size:.72rem;border-radius:6px;padding:2px 8px;background:'+p[1]+';color:'+p[2]+';white-space:nowrap">'+E(p[0])+'</span>';}
function row(x){
  var s=x['전후']&&x['전후'].set,o=x['전후']&&x['전후'].occupant;
  var head='<span style="color:#94a3b8;min-width:40px;display:inline-block">'+hm(x['시각'])+'</span>'
    +'<span style="flex:1"><b>유튜브 '+E(x['원천']||'')+'</b> '+E(x['사건']||'')+' → '+E(x['내용']||'처리 전')+'</span>'+pill(x['상태']);
  var body='';
  if(s){
    body+='<div style="margin:4px 0 0 48px;color:#475569">바뀌기 전: '+E(md(s['게시일']))+' · '+E(s['세트키']||'')+' · 상태 '+E(s['상태']||'')+(o?' / 그 날 칸 '+E(o['세트키']||'')+' (상태 '+E(o['상태']||'')+')':'')+'</div>';
    if(x['상태']==='자동')body+='<div style="margin:4px 0 0 48px"><button data-pc-undo="'+x.id+'" style="padding:3px 10px;border:1px solid #cbd5e1;background:#fff;border-radius:6px;font-size:.74rem;cursor:pointer">'+(ARM[x.id]?'한 번 더 누르면 되돌립니다':'되돌리기')+'</button></div>';
  }else if(x['상태']==='버튼대기'){
    body='<div style="margin:4px 0 0 48px;color:#92400e">텔레그램 SNS 방 카드 [새 날짜로 옮기기] [그대로 두기]에서 고릅니다</div>';
  }
  var line='<div style="display:flex;gap:8px;align-items:flex-start">'+head+'</div>';
  return '<div style="border-top:1px solid #eef2f7;padding:6px 0;font-size:.8rem;line-height:1.5">'+(body?'<details><summary style="list-style:none;cursor:pointer">'+line+'</summary>'+body+'</details>':line)+'</div>';
}
function band(d){
  var rows=(d.rows||[]);
  var top='<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-size:.8rem;color:#334155">'
    +'<b>🔄 자동 반영 · 오늘</b>'+chip('감지 '+(d['감지']||0))+chip('자동 반영 '+(d['자동']||0))+chip('버튼 대기 '+(d['버튼대기']||0))+chip('예외 '+(d['예외']||0))
    +'<span style="margin-left:auto;color:#94a3b8;font-size:.74rem">마지막 처리 '+(hm(d['마지막처리'])||'-')+' · 15분마다</span></div>';
  var list=rows.length?rows.map(row).join(''):'<div style="font-size:.78rem;color:#94a3b8;margin-top:6px">오늘 감지된 편성 변경 없음 — 유튜브 쇼츠 공개일·상태가 바뀌면 15분 안에 SNS 재게시 칸을 규칙대로 따라 옮깁니다</div>';
  var foot='<div style="font-size:.72rem;color:#94a3b8;margin-top:6px">줄을 누르면 바꾸기 전 값과 되돌리기 · 규칙 = 기준·알고리즘 › 연결 규칙 · 「맞음」(이미 맞는 날짜)은 숫자에서 뺌</div>';
  return top+list+foot;
}
function placeBand(){
  var p=document.getElementById('tsch');if(!p)return null;
  var b=document.getElementById('pc-band');
  if(!b){b=document.createElement('div');b.id='pc-band';
    b.style.cssText='background:#fff;border:1px solid #e2e8f0;border-radius:10px;padding:8px 12px;margin:0 0 12px';
    var anchor=document.getElementById('lb-tsch')||document.getElementById('p4-host');
    if(anchor&&anchor.parentNode)anchor.parentNode.insertBefore(b,anchor);
    else{var f=p.firstElementChild;if(f&&f.nextSibling)p.insertBefore(b,f.nextSibling);else p.appendChild(b);}
  }
  return b;
}
async function paintBand(force){
  var b=placeBand();if(!b)return;
  if(!C.v)b.innerHTML='<span style="font-size:.78rem;color:#94a3b8">🔄 자동 반영 불러오는 중…</span>';
  try{var d=await get(force);if(!d)return;b.innerHTML=band(d);}
  catch(e){b.innerHTML='<span style="font-size:.76rem;color:#dc2626">자동 반영 조회 실패: '+E((e&&e.message)||e)+'</span>';}
}
function rules(d){
  var r=(d['규칙']||[]);
  var th='<tr style="background:#f8fafc;color:#64748b"><th style="text-align:left;padding:6px 8px">원천 편성</th><th style="text-align:left;padding:6px 8px">따라올 칸 · 날짜</th><th style="text-align:left;padding:6px 8px">처리</th><th style="text-align:left;padding:6px 8px">근거</th></tr>';
  var tr=r.map(function(x){var auto=x['처리']==='자동연쇄';return '<tr style="border-top:1px solid #eef2f7'+(x['활성']?'':';opacity:.5')+'"><td style="padding:6px 8px">'+E(x['원천'])+'</td><td style="padding:6px 8px">'+E(x['대상'])+(x['설명']?'<br><span style="color:#64748b">'+E(x['설명'])+'</span>':'')+'</td><td style="padding:6px 8px">'+(auto?pill('자동').replace('>자동<','>자동 연쇄<'):'<span style="font-size:.72rem;border-radius:6px;padding:2px 8px;background:#f1f5f9;color:#475569">점검만</span>')+(x['활성']?'':' (꺼짐)')+'</td><td style="padding:6px 8px;color:#64748b">'+E(x['근거']||'')+'</td></tr>';}).join('');
  return '<h3 style="margin:0 0 4px;font-size:1rem">🔗 연결 규칙 <span style="font-weight:400;color:#94a3b8;font-size:.78rem">mk_plan_link_rule · 편성 연쇄 처리기와 연결 점검이 이 표 하나를 읽음</span></h3>'
    +'<div style="font-size:.76rem;color:#64748b;margin-bottom:6px">「자동 연쇄」 = 원천 편성이 바뀌면 15분 안에 따라 옮김(제작 전 칸만 · 제작 중이면 텔레그램 버튼) · 「점검만」 = 연결 점검에서 경고만 · 수정은 대표 승인 후 회사 시스템 방에서</div>'
    +'<table style="border-collapse:collapse;width:100%;font-size:.8rem;background:#fff">'+th+tr+'</table>';
}
async function paintRules(){
  var p=document.getElementById('t6');if(!p)return;
  var b=document.getElementById('pc-rules');
  if(!b){b=document.createElement('div');b.id='pc-rules';b.className='mv2-strip';b.style.cssText='display:block;background:#fff;border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;margin:0 0 12px;font-size:.8rem;color:#334155';
    var f=p.firstElementChild;if(f&&f.nextSibling)p.insertBefore(b,f.nextSibling);else p.appendChild(b);}
  try{var d=await get(false);if(!d)return;b.innerHTML=rules(d);}
  catch(e){b.innerHTML='<span style="font-size:.76rem;color:#dc2626">연결 규칙 조회 실패: '+E((e&&e.message)||e)+'</span>';}
}
document.addEventListener('click',async function(ev){
  var t=ev.target.closest&&ev.target.closest('[data-pc-undo]');if(!t)return;
  ev.preventDefault();var id=+t.getAttribute('data-pc-undo');
  if(!ARM[id]){ARM[id]=1;t.textContent='한 번 더 누르면 되돌립니다';setTimeout(function(){if(ARM[id]){delete ARM[id];if(t.isConnected)t.textContent='되돌리기';}},6000);return;}
  delete ARM[id];t.disabled=true;t.textContent='되돌리는 중…';
  try{var r=await sb.rpc('rpc_plan_cascade_undo',{p_id:id});if(r.error)throw r.error;if(r.data&&r.data.ok===false)throw new Error(r.data.err||'되돌리기 실패');await paintBand(true);}
  catch(e){t.disabled=false;t.textContent='되돌리기 실패: '+((e&&e.message)||e);}
});
var _sw=window.switchTab;
if(typeof _sw==='function'){
  window.switchTab=function(id){var r=_sw.apply(this,arguments);if(id==='tsch')setTimeout(function(){paintBand(false);},900);if(id==='t6')setTimeout(paintRules,700);return r;};
}
function init(){var n=0;(function t(){var a=document.querySelector('.tab-panel.active');if(a&&a.id==='tsch')paintBand(false);else if(a&&a.id==='t6')paintRules();else if(++n<20)setTimeout(t,600);})();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
