
/* ---------- Garmin rides through intervals.icu (Garmin isn't approving new apps, intervals.icu already is one) ---------- */
async function gmf(body){const {data,error}=await window.MXSB.functions.invoke('garmin',{body});if(error){let m=error.message;try{const j=await error.context.json();m=j.error||m}catch(_){}throw new Error(m)}return data}
const GMSG={icu_auth:'That API key didn\'t work. Copy it again from intervals.icu › Settings › Developer settings.',icu_athlete:'Athlete ID not found. It starts with an i, like i123456.',bad_key:'Paste your intervals.icu API key.',not_connected:'Not connected yet.',no_file:'intervals.icu doesn\'t have the GPS file for that ride. Export the file yourself instead (steps in Getting the file).',not_signed_in:'Sign in again.'};
const gmErr=e=>GMSG[e.message]||('Could not reach intervals.icu: '+e.message);
const showGarmin=()=>{const d=devs();return !d||d.has('garmin')||d.has('apple')||!!(S.garmin&&S.garmin.connected)};
/* which watch the intervals.icu card talks about: 'garmin', 'apple' or 'both' */
const icuMode=()=>{const d=devs();if(!d)return 'garmin';const g=d.has('garmin'),a=d.has('apple');return g&&a?'both':a?'apple':'garmin'};
const ICU_WHO={garmin:'Garmin',apple:'Apple Watch',both:'Garmin / Apple Watch'};
const ICU_LAB={garmin:'GARMIN · VIA INTERVALS.ICU',apple:'APPLE WATCH · VIA INTERVALS.ICU',both:'GARMIN / APPLE WATCH · VIA INTERVALS.ICU'};
function icuSteps(m){
  const keys='<li>In intervals.icu: <b>Settings</b>, scroll down to <b>Developer settings</b>. Copy your <b>Athlete ID</b> (starts with i) and tap to get an <b>API key</b>, then copy that too.</li><li>Paste both here and tap Connect.</li>';
  const g='<ol class="steps"><li>Go to <a href="https://intervals.icu" target="_blank" rel="noopener">intervals.icu</a> and make a free account.</li><li>In intervals.icu: <b>Settings › Connections › Garmin Connect › Connect</b>, sign in to Garmin and allow everything. Make sure <b>Download activities</b> is ticked.</li>'+keys+'</ol>';
  const a='<ol class="steps"><li>Go to <a href="https://intervals.icu" target="_blank" rel="noopener">intervals.icu</a> and make a free account.</li><li>On your iPhone, install <b>HealthFit</b> from the App Store (one-off cost, about £6). Open it, allow Health access, then add <b>Intervals.icu</b> as a sync service and turn <b>Auto upload</b> on. Every Apple Watch workout now goes to intervals.icu on its own.</li>'+keys+'</ol>'
    +'<p class="mut" style="font-size:13px;margin:10px 0 0"><b>Record every ride with Apple\'s own Workout app, set to Outdoor Cycle.</b> Strava, Nike and most other watch apps don\'t save the GPS track to Apple Health, so there\'s nothing to time.</p>'
    +'<p class="mut" style="font-size:13px;margin:6px 0 0">Don\'t want to pay for HealthFit? Skip this card. Use a free app like RouteDrop to export the ride as GPX and choose it in Import a session.</p>';
  const gw='<p class="mut" style="font-size:13px;margin:10px 0 0"><b>Garmin setting, or your laps won\'t time properly:</b> on the watch, Settings › System › Data recording › <b>Every second</b>.</p>';
  return m==='apple'?a:m==='both'?'<p style="margin:0 0 4px"><b>Garmin</b></p>'+g+gw+'<p style="margin:14px 0 4px"><b>Apple Watch</b></p>'+a:g+gw}
const showPolarCard=()=>{const d=devs();return !d||d.has('polar')||!!(S.polar&&S.polar.connected)};
async function garminStatus(){S.garmin={loading:true};try{const r=await gmf({action:'status'});S.garmin={connected:r.connected,name:r.name,athlete:r.athlete}}catch(e){S.garmin={err:gmErr(e)}}render()}
function garminCard(){if(!window.MXSB)return '';if(!S.garmin){setTimeout(garminStatus,0);S.garmin={loading:true}}const g=S.garmin,mode=icuMode(),who=ICU_WHO[mode];let b='';
  const imported=new Set(Object.values(S.gpsx).map(d=>d&&d.garminId).filter(Boolean)),trkName=S.gtrk&&S.tracks[S.gtrk]?S.tracks[S.gtrk].name:(S.gname||'');
  if(g.loading)b='<p class="mut">Checking intervals.icu…</p>';
  else if(g.err)b='<p style="color:var(--red);font-weight:600">'+esc(g.err)+'</p><button class="ghost" id="gmstat">Try again</button>';
  else if(!g.connected)b='<p class="mut" style="margin-top:0">'+who+' rides come in through <b>intervals.icu</b>, a free training site. Set it up once (about 5 minutes):</p>'+icuSteps(mode)
    +'<div class="fields"><div><label for="icuAth">Athlete ID</label><input id="icuAth" placeholder="i123456" autocomplete="off" value="'+esc(S.icuAth||'')+'"></div><div><label for="icuKey">API key</label><input id="icuKey" placeholder="Paste API key" autocomplete="off" value="'+esc(S.icuKey||'')+'"></div></div>'
    +'<button id="gmcon"'+(g.busy?' disabled':'')+'>'+(g.busy?'Checking…':'Connect '+who)+'</button>';
  else{b='<p class="mut" style="margin-top:0">Connected'+(g.name?' as <b>'+esc(g.name)+'</b>':'')+'. After a ride, '+(mode==='apple'?'open HealthFit on your iPhone so it uploads':mode==='both'?'sync your watch (Garmin Connect app, or open HealthFit for Apple Watch)':'sync your watch to the Garmin Connect app')+', wait a minute, then check here.</p><div class="row2"><button id="gmlist">'+(g.busy?'Checking…':'Check for new rides')+'</button><button class="ghost" id="gmdis">'+(S.gmdisAsk?'Tap again to disconnect':'Disconnect')+'</button></div>';
    if(g.acts){const A=g.acts.slice().sort((a,b)=>String(b.start).localeCompare(String(a.start)));
      b+='<p class="mut" style="font-size:13px">'+(trkName?'Imports go to <b>'+esc(trkName)+'</b>. Change it in Import a session below.':'Pick the track in Import a session below, then tap Import.')+'</p>';
      b+=A.length?A.map(a=>{const done=imported.has(a.id),mins=a.duration?Math.round(a.duration/60):null;
        return '<div class="chk" style="grid-template-columns:minmax(0,1fr) auto"><span><b>'+esc(nice(String(a.start).slice(0,10)))+' · '+esc(String(a.start).slice(11,16))+'</b><br><small class="mut">'+esc(a.name||String(a.sport||'').replace(/([a-z])([A-Z])/g,'$1 $2'))+(mins?' · '+mins+' min':'')+(a.distance?' · '+(a.distance/1000).toFixed(1)+' km':'')+'</small></span>'
          +(done?'<small style="color:var(--go);font-weight:700">Imported</small>':a.strava?'<small class="mut">from Strava: not shared</small>':a.route?'<button data-gmimp="'+esc(a.id)+'" data-gmdate="'+esc(String(a.start).slice(0,10))+'">'+(g.imp===a.id?'Importing…':'Import')+'</button>':'<small class="mut">no GPS</small>')+'</div>'}).join('')
        :'<p class="mut">No rides in the last 45 days. Check intervals.icu shows your ride: if not, '+(mode==='apple'?'HealthFit isn\'t uploading yet (open HealthFit and check Intervals.icu is on).':'its Garmin link isn\'t sending yet (Settings › Connections).')+'</p>'}}
  return '<div class="card"><span class="lab">'+ICU_LAB[mode]+'</span>'+b+(g.msg?'<p style="color:var(--amb);font-weight:600">'+esc(g.msg)+'</p>':'')+'</div>'}
document.addEventListener('input',e=>{const t=e.target;if(!t)return;if(t.id==='icuAth')S.icuAth=t.value;else if(t.id==='icuKey')S.icuKey=t.value});
document.addEventListener('click',async e=>{const t=e.target.closest&&e.target.closest('#gmstat,#gmcon,#gmlist,#gmdis,[data-gmimp]');if(!t)return;const g=S.garmin||(S.garmin={});
  if(t.id==='gmstat'){garminStatus();return}
  if(t.id==='gmcon'){g.busy=true;g.msg='';render();try{const r=await gmf({action:'connect',athlete:S.icuAth||'',key:S.icuKey||''});S.icuKey='';S.garmin={connected:true,name:r.name,athlete:r.athlete,msg:'Connected. Tap Check for new rides.'}}catch(err){g.busy=false;g.msg=gmErr(err)}render();return}
  if(t.id==='gmdis'){if(!S.gmdisAsk){S.gmdisAsk=true;render();return}S.gmdisAsk=false;try{await gmf({action:'disconnect'})}catch(_){}S.garmin=null;render();return}
  if(t.id==='gmlist'){g.busy=true;g.msg='';render();try{const r=await gmf({action:'list'});g.acts=r.activities||[]}catch(err){g.msg=gmErr(err)}g.busy=false;render();return}
  if(t.dataset.gmimp){const id=t.dataset.gmimp;g.imp=id;g.msg='';render();
    try{const r=await gmf({action:'file',id}),bin=atob(r.data);let data;if(r.ext==='fit'){const u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);data=u.buffer}else data=new TextDecoder().decode(Uint8Array.from(bin,c=>c.charCodeAt(0)));
      gImportData('garmin.'+r.ext,data,t.dataset.gmdate||todayS(),{garminId:id});window.scrollTo(0,0)}
    catch(err){g.msg=err.message in GMSG?GMSG[err.message]:err.message}g.imp=null;render();return}
});
