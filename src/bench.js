
/* ---------- benchmark tests: baseline on the first gym day, then every 7 weeks ---------- */
const BM_EVERY=49;
const BMT=()=>isBW()
  ?[['vj','Vertical jump','cm',1,'Jump and reach. Stand side-on to a wall, reach up and mark it. Jump from both feet and touch as high as you can. The gap is your score. Best of 3.'],
    ['bj','Broad jump','cm',1,'Both feet behind a line, swing and jump forward, stick the landing. Measure to the back of the nearest heel. Best of 3.'],
    ['ws','Wall sit','s',1,'Back flat on the wall, thighs parallel to the floor. One max hold.'],
    ['pull','Max pull-ups','reps',1,'Strict: dead hang, chin over the bar, no kipping. One set.'],
    ['push','Max push-ups','reps',1,'Chest to a fist\'s height off the floor, full lockout. No resting at the top. One set.'],
    ['bike','20-min bike','km',1,'Flat loop or turbo: 20 minutes as hard as you can hold. Log the distance.']]
  :[['vj','Vertical jump','cm',1,'Jump and reach. Stand side-on to a wall, reach up and mark it. Jump from both feet and touch as high as you can. The gap is your score. Best of 3.'],
    ['bj','Broad jump','cm',1,'Both feet behind a line, swing and jump forward, stick the landing. Measure to the back of the nearest heel. Best of 3.'],
    ['lp','Leg press','kg',1,'Warm up, then add weight in sets of 3–5 until you hit a heavy set you can do cleanly with full depth. Log the weight and reps: the app works out your max. No grinding, no bouncing.'],
    ['pull','Max pull-ups','reps',1,'Strict: dead hang, chin over the bar, no kipping. One set.'],
    ['push','Max push-ups','reps',1,'Chest to a fist\'s height off the floor, full lockout. No resting at the top. One set.'],
    ['row','2 km row','time',-1,'Damper 5. All-out, but pace it: hold your target split, empty the tank in the last 500 m. Log the time as m:ss.']];
const bmAll=()=>((S.prof||{}).bm)||{};
const secs=v=>{if(typeof v==='number')return v>0?v:0;const m=/^\s*(\d+):(\d{1,2}(?:\.\d+)?)\s*$/.exec(String(v||''));if(m)return +m[1]*60+ +m[2];const n=+v;return n>0?n:0};
const mmss=t=>{t=Math.round(t*10)/10;const m=Math.floor(t/60),s=t-m*60;return m+':'+(s<10?'0':'')+(Number.isInteger(s)?s:s.toFixed(1))};
function bmVal(r,k){if(!r)return 0;if(k==='row')return secs(r.row);if(k==='lp'){const kg=+r.lp,n=+r.lpr||1;return kg>0?Math.round(kg*(1+Math.min(n,10)/30)):0}return +r[k]>0?+r[k]:0}
const bmShow=(k,v)=>!v?'—':k==='row'?mmss(v):k==='bike'?(+v).toFixed(1):String(Math.round(v));
const bmRounds=()=>Object.keys(bmAll()).filter(d=>BMT().some(t=>bmVal(bmAll()[d],t[0])>0)).sort();
const gymDay=s=>{const p=plan(s);return !!((p.am||p.pm)&&!p.track)};
/* the round that is open on day s: an unfinished one from today, or a new one when due */
function bmDue(s){const R=bmRounds(),all=bmAll();if(all[s])return true;const fr=(S.prof||{}).bmFrom;if(fr&&s<fr)return false;if(typeof injNow==='function'&&injNow(s))return false;if(!gymDay(s))return false;
  if(!R.length)return s>=START||!START;return toN(s)-toN(R[R.length-1])>=BM_EVERY}
function benchCard(){const s=S.date;if(!bmDue(s))return '';const R=bmRounds().filter(d=>d<s),first=!R.length,prev=R.length?bmAll()[R[R.length-1]]:null,doc='profile/main',d=S.days[s]||{},rec=+getK(d,'whoop.rec');
  const done=BMT().filter(t=>bmVal(bmAll()[s],t[0])>0).length,n=BMT().length;
  const rows=BMT().map(([k,lab,u,dir,how])=>'<div class="bmrow"><div><b>'+lab+'</b>'+(prev&&bmVal(prev,k)?'<span class="mut"> · last time '+bmShow(k,bmVal(prev,k))+(u==='time'?'':' '+u)+'</span>':'')+'<p class="mut" style="margin:2px 0 6px;font-size:12px">'+how+'</p></div><div class="fields">'+(k==='lp'?fld(doc,'bm.'+s+'.lp','Weight (kg)')+fld(doc,'bm.'+s+'.lpr','Reps (1–10)'):u==='time'?fld(doc,'bm.'+s+'.'+k,'Time (m:ss)',{time:true,ph:'7:05'}):fld(doc,'bm.'+s+'.'+k,lab+' ('+u+')'))+'</div></div>').join('');
  return '<details class="card bmc"'+(done&&done<n?' open':'')+'><summary style="cursor:pointer;list-style:none"><div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px"><span class="lab">'+(first?'BASELINE TESTS · AFTER YOUR SESSION':'7-WEEK RETEST · AFTER YOUR SESSION')+'</span><span class="lab">'+done+' / '+n+' ›</span></div><p style="margin:4px 0 0">6 quick tests to measure your progress. Tap to open.</p></summary>'
   +'<p style="margin:10px 0 8px">'+(first?'Do your session first, then these. They\'re your starting numbers. Every 7 weeks you test again to see what\'s improved.':'Same order and same way as last time, so the numbers are fair.')+' Go in this order.</p>'
   +(rec>0&&rec<34?'<p style="margin:0 0 8px;color:var(--amb);font-weight:600">Recovery is red today. Your numbers will come out low. Fine for a baseline as long as you retest the same way, but any day this week is better if you feel flat.</p>':'')
   +rows+'<p class="mut" style="font-size:12px;margin:8px 0 0">Results save as you type.</p>'+(done?'':'<button class="ghost" data-bmskip="'+esc(s)+'" style="margin-top:8px">Not today: move to my next gym day</button>')+'</details>'}
/* progress table: every round, change against the first and the last */
function benchTable(){const R=bmRounds();if(!R.length)return '<div class="card"><span class="lab">BENCHMARK TESTS · EVERY 7 WEEKS</span><p class="mut" style="margin:4px 0 0">Your baseline tests show up on Today after your first gym session. Then every 7 weeks.</p></div>';
  const all=bmAll(),last=R[R.length-1],next=toS(toN(last)+BM_EVERY),cols=R.slice(-4);
  const ch=(k,dir,a,b)=>{if(!a||!b)return '';const d=b-a,good=dir>0?d>0:d<0,pc=Math.round(Math.abs(d)/a*1000)/10;if(Math.abs(d)<1e-9)return '<span class="mut">same</span>';return '<span style="color:'+(good?'var(--go)':'var(--red)')+';font-weight:700">'+(good?'▲':'▼')+' '+(k==='row'?(Math.abs(d)<60?(Math.round(Math.abs(d)*10)/10)+' s':mmss(Math.abs(d))):(k==='bike'?Math.abs(d).toFixed(1):Math.round(Math.abs(d))))+' ('+pc+'%)</span>'};
  return '<div class="card"><span class="lab">BENCHMARK TESTS · EVERY 7 WEEKS · NEXT FROM '+esc(nice(next).toUpperCase())+'</span><div class="scroll"><table><thead><tr><th>Test</th>'+cols.map(d=>'<th>'+esc(nice(d).slice(4))+'</th>').join('')+(R.length>1?'<th>Since start</th>':'')+'</tr></thead><tbody>'
   +BMT().map(([k,lab,u,dir])=>'<tr><td>'+esc(lab)+'<div class="mut" style="font-size:12px">'+(u==='time'?'m:ss, lower is better':k==='lp'?'kg, estimated max':u)+'</div></td>'+cols.map((d,i)=>{const v=bmVal(all[d],k),pv=i>0?bmVal(all[cols[i-1]],k):0;return '<td><b>'+bmShow(k,v)+'</b>'+(i>0?'<div style="font-size:12px">'+ch(k,dir,pv,v)+'</div>':'')+'</td>'}).join('')+(R.length>1?'<td>'+ch(k,dir,bmVal(all[R[0]],k),bmVal(all[last],k))+'</td>':'')+'</tr>').join('')
   +'</tbody></table></div></div>'}

document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-bmskip]');if(!t)return;e.preventDefault();S.prof=S.prof||{};S.prof.bmFrom=toS(toN(t.dataset.bmskip)+1);save('profile/main',true);render()});
