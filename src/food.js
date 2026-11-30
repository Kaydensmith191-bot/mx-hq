
/* ---------- daily meal plan: breakfast, lunch, dinner, snacks, fuel around training and races ---------- */
/* Day types follow the training: gym (hard), rec (easy), track, load (1-2 days before a race: carb up),
   race, post (day after a race). Carbs move with the work: low on easy days, high before and on race days. */
function nutType(p){const c=p.c||{};if(p.type==='race'||c.k===0)return 'race';if(c.k===1||c.k===2)return 'load';if(c.k===-1)return 'post';return NT[p.type]?p.type:'gym'}
const NT={gym:['TRAINING DAY','Hard training today, so carbs are high to fuel it and protein at every meal to rebuild.'],
  rec:['EASY DAY','Light training, so fewer carbs than a hard day. Protein stays high.'],
  track:['RIDING DAY','Big breakfast early, carbs and fluid between every session, a proper meal after.'],
  load:['CARB UP · RACE COMING','Fill your muscles with fuel for race day: more carbs, less fat and fibre, only foods you know sit well. Expect to be up to 1 kg heavier: that\'s stored fuel and water, not fat.'],
  race:['RACE DAY','Eat early, top up between every moto, drink before you\'re thirsty.'],
  post:['RECOVERY · DAY AFTER RACING','Refill and repair: normal carbs, extra protein, plenty of fluid.']};
/* portion helpers: F scales a meal to the rider's daily target */
const gr=(F,x,st)=>Math.max(st||5,Math.round(x*F/(st||5))*(st||5)),cnt=(F,x)=>Math.max(1,Math.round(x*F));
const BFAST=[
  {t:'Overnight oats',k:600,p:40,it:F=>[gr(F,80)+' g oats',gr(F,300,10)+' ml semi-skimmed milk',gr(F,150,10)+' g 0% Greek yoghurt','A handful of frozen berries','1 tsp honey'],n:'Make it the night before: mix everything in a tub and leave it in the fridge.'},
  {t:'Scrambled eggs on toast',k:590,p:30,it:F=>[cnt(F,3)+' eggs, scrambled',cnt(F,2)+' slices wholemeal toast','1 banana','200 ml orange juice']},
  {t:'Protein porridge',k:650,p:45,it:F=>[gr(F,80)+' g oats, cooked with '+gr(F,300,10)+' ml semi-skimmed milk','1 scoop whey protein stirred in at the end (or 150 g 0% Greek yoghurt on top)','1 banana, sliced','1 tsp honey']},
  {t:'Bagel, eggs and yoghurt',k:560,p:38,it:F=>[cnt(F,1)+' bagel, toasted',cnt(F,2)+' eggs, poached or scrambled',gr(F,150,10)+' g 0% Greek yoghurt with berries']}];
const BF_CARB={t:'Carb-up breakfast',k:750,p:30,it:F=>[gr(F,70)+' g oats, made into porridge with '+gr(F,300,10)+' ml semi-skimmed milk and 1 tbsp honey',cnt(F,1)+' white bagel with jam','1 banana','250 ml orange juice'],n:'White bread and bagels, not wholemeal: less fibre means a settled stomach on race day.'};
const BF_RIDE={t:'Big breakfast, 3–4 hours before riding',k:750,p:30,it:F=>[gr(F,70)+' g oats with milk and 1 tbsp honey',cnt(F,2)+' slices white toast with jam',cnt(F,2)+' eggs','500 ml water with an electrolyte tab'],n:'Eat it early. Nothing new on a riding day: only food you know sits well.'};
const LUNCH_ALT=[
  {t:'Chicken wraps',k:600,p:50,it:F=>[cnt(F,2)+' wraps',gr(F,150,10)+' g cooked chicken','Lettuce, tomato, cucumber','1 tbsp light mayo or sweet chilli']},
  {t:'Jacket potato with tuna',k:600,p:45,it:F=>['1 large potato, about '+gr(F,300,10)+' g, baked or microwaved','1 tin tuna mixed with sweetcorn and 1 tbsp light mayo','Side salad']}];
const LU_CARB={t:'Chicken and white rice',k:750,p:45,it:F=>[gr(F,110)+' g white rice (dry weight)',gr(F,150,10)+' g chicken breast','2 tbsp sweet chilli or teriyaki sauce','A small handful of peas or sweetcorn'],n:'White rice on purpose: easy to digest, packs in carbs.'};
const LU_RIDE={t:'After riding: wraps and milk',k:700,p:50,it:F=>[cnt(F,2)+' chicken wraps (cooked chicken, salad, sauce)','500 ml milk or a chocolate milk','A piece of fruit'],n:'Within an hour of your last session. This starts the refuel for tomorrow.'};
const DINNERS=[
  {t:'Pasta bolognese',k:680,p:48,it:F=>[gr(F,100)+' g pasta (dry weight)',gr(F,150,10)+' g 5% fat beef mince','Tomato sauce with onion, carrot and pepper blended in','20 g grated cheese'],shop:['Pasta','5% beef mince','Passata or chopped tomatoes','Onion, carrot, pepper','Cheddar']},
  {t:'Chicken stir-fry with noodles',k:650,p:50,it:F=>[gr(F,150,10)+' g chicken breast, sliced',cnt(F,2)+' nests of egg noodles','200 g bag of stir-fry veg','2 tbsp soy sauce + 1 tbsp sweet chilli'],shop:['Chicken breast','Egg noodles','Stir-fry veg bag','Soy sauce, sweet chilli']},
  {t:'Salmon, potatoes and greens',k:620,p:35,it:F=>['1 salmon fillet, about 120 g, oven-baked 15 min',gr(F,300,10)+' g new potatoes','Broccoli and green beans','A squeeze of lemon'],shop:['Salmon fillets','New potatoes','Broccoli, green beans','Lemon']},
  {t:'Turkey chilli with rice',k:640,p:50,it:F=>[gr(F,150,10)+' g 2% turkey mince',gr(F,80)+' g rice (dry weight)','Half a tin of kidney beans','Chopped tomatoes, chilli powder, cumin'],shop:['Turkey mince','Rice','Kidney beans','Chopped tomatoes','Chilli powder, cumin']},
  {t:'Chicken curry with rice',k:680,p:48,it:F=>[gr(F,150,10)+' g chicken, diced',gr(F,80)+' g rice (dry weight)','1 tbsp curry paste, half a tin of chopped tomatoes, 100 ml light coconut milk','A big handful of spinach'],shop:['Chicken','Rice','Curry paste','Light coconut milk','Spinach']},
  {t:'Chicken fajitas',k:720,p:52,it:F=>[gr(F,150,10)+' g chicken, sliced',cnt(F,3)+' wraps','Peppers and onion, fried with fajita seasoning','Salsa and 30 g grated cheese'],shop:['Chicken','Wraps','Peppers, onions','Fajita seasoning, salsa']},
  {t:'Homemade burgers and oven chips',k:750,p:45,it:F=>[cnt(F,2)+' 5% fat beef burgers, grilled','2 burger buns',gr(F,150,10)+' g oven chips','Salad and a squeeze of ketchup'],shop:['5% beef burgers','Burger buns','Oven chips','Salad']}];
const DIN_DAY=[0,3,1,2,4,0,5,6];
/* the day's dinner, moved on one if it would repeat the prep-box lunch (chilli twice, fajitas twice) */
function dinFor(s){let i=DIN_DAY[dow(s)];const box=String(prepFor(s).name).toLowerCase(),clash=j=>['chilli','fajita','pesto'].some(w=>box.includes(w)&&DINNERS[j].t.toLowerCase().includes(w));if(clash(i))i=(i+1)%DINNERS.length;return DINNERS[i]} /* index by weekday 1-7: Mon chilli, Tue stir-fry, Wed salmon, Thu curry, Fri pasta (fuel for the weekend), Sat fajitas, Sun burgers */
const DI_CARB={t:'Carb-up pasta',k:900,p:45,it:F=>[gr(F,150)+' g white pasta (dry weight)',gr(F,130,10)+' g chicken breast','Tomato pasta sauce (smooth, no chunks of veg)','1 slice of white bread'],n:'Bigger portion of pasta than normal, light on fat. Skip the big salad tonight.'};
const SNACKS=[
  {t:'Greek yoghurt bowl',k:220,p:25,it:F=>[gr(F,250,10)+' g 0% Greek yoghurt','A handful of berries','1 tsp honey']},
  {t:'Rice cakes, peanut butter, banana',k:300,p:8,it:()=>['2 rice cakes','1 tbsp peanut butter','1 banana']},
  {t:'Protein shake and banana',k:350,p:33,it:()=>['1 scoop whey in 300 ml semi-skimmed milk','1 banana']},
  {t:'Apple and nuts',k:250,p:7,it:F=>['1 apple',gr(F,30)+' g almonds or mixed nuts']},
  {t:'Cottage cheese and fruit',k:220,p:24,it:F=>[gr(F,200,10)+' g cottage cheese','Pineapple chunks or berries']},
  {t:'Tuna wrap',k:330,p:30,it:()=>['1 wrap','1 small tin of tuna with sweetcorn and 1 tsp light mayo']},
  {t:'Boiled eggs and fruit',k:220,p:13,it:()=>['2 boiled eggs','1 apple or orange']}];
const PRE_AM={t:'Banana or 1 slice of toast with jam',k:100,p:2,it:()=>['1 banana, or 1 slice of toast with jam','A glass of water'],n:'Quick fuel so you\'re not training on empty.'};
const PRE_PM={t:'Rice cakes with jam and a banana',k:250,p:4,it:()=>['2 rice cakes with jam','1 banana'],n:'45–60 min before the session: fast carbs, nothing heavy.'};
const BED={t:'Greek yoghurt or cottage cheese',k:200,p:25,it:()=>['250 g 0% Greek yoghurt or cottage cheese'],n:'Slow protein for overnight repair.'};
const BED_CARB={t:'Cereal and milk',k:300,p:12,it:()=>['A bowl of cornflakes or Rice Krispies with milk'],n:'One more easy top-up of carbs.'};
const SN_CARB=[{t:'Bagel with jam and a banana',k:350,p:10,it:()=>['1 white bagel with jam or honey','1 banana']},{t:'Rice cakes with honey and juice',k:300,p:4,it:()=>['3 rice cakes with honey','250 ml orange juice']}];
const TRACK_FUEL={t:'Between every session',k:600,p:5,fix:true,it:()=>['30–60 g carbs in every break: a jam sandwich, 2 rice cakes with honey, a banana or a handful of jelly sweets','500–750 ml of drink in every break, with an electrolyte tab in at least one bottle','Weigh yourself before you ride and when you finish: every 1 kg lost = 1.5 L to drink back'],n:'Little and often. Sitting in the van without eating is how the last session goes wrong.'};
const RACE_FUEL={t:'Between practice and every moto',k:600,p:5,fix:true,it:()=>['Within 15 min of getting off the bike: 30–60 g carbs (jam sandwich, rice cakes with honey, banana or jelly sweets)','500–750 ml of drink after every session, electrolyte in at least one bottle','Sit in the shade, gear off your top half','Last real food 2 hours before your next gate drop; after that, only small carbs and sips'],n:'Same routine after every session, so you line up for moto 2 as fuelled as moto 1.'};
const WAKE={t:'Water and electrolytes',k:0,p:0,fix:true,it:()=>['500 ml water with an electrolyte tab or a pinch of salt'],n:'Start the day topped up.'};

/* diet swaps written for these exact meals (vegetarian, dairy-free) */
const FSW={veg:[[/Salmon, potatoes and greens/g,'Tofu, potatoes and greens'],[/1 salmon fillet, about 120 g, oven-baked 15 min/g,'200 g firm tofu, cubed and oven-baked 20 min'],[/(\d+) g chicken breast, sliced/g,'$1 g firm tofu, sliced'],[/(\d+) g chicken breast/g,'$1 g firm tofu'],[/(\d+) g cooked chicken/g,'$1 g Quorn pieces'],[/(\d+) g chicken, (diced|sliced)/g,'$1 g Quorn pieces'],[/chicken wraps \(cooked chicken, salad, sauce\)/g,'Quorn wraps (Quorn pieces, salad, sauce)'],[/Chicken stir-fry/g,'Tofu stir-fry'],[/Chicken curry/g,'Quorn curry'],[/Chicken fajitas/g,'Quorn fajitas'],[/Chicken wraps/g,'Quorn wraps'],[/Chicken and white rice/g,'Tofu and white rice'],[/(\d+) g 5% fat beef mince/g,'$1 g Quorn mince'],[/(\d+) g 2% turkey mince/g,'$1 g Quorn mince'],[/Turkey chilli/g,'Quorn chilli'],[/5% fat beef burgers/g,'veggie burgers'],[/Homemade burgers/g,'Veggie burgers'],[/1 small tin of tuna/g,'2 chopped boiled eggs'],[/1 tin tuna mixed/g,'3 chopped boiled eggs mixed'],[/Tuna wrap/g,'Egg mayo wrap'],[/with tuna/g,'with egg mayo']],
  df:[[/semi-skimmed milk/g,'soya milk'],[/0% Greek yoghurt/g,'soya yoghurt'],[/Greek yoghurt/g,'soya yoghurt'],[/cottage cheese/gi,'soya yoghurt'],[/whey protein/g,'plant protein powder'],[/whey/g,'plant protein powder'],[/20 g grated cheese/g,'nutritional yeast or dairy-free cheese'],[/ and 30 g grated cheese/g,''],[/chocolate milk/g,'chocolate soya milk'],[/(?<!coconut |soya )\bmilk\b/g,'soya milk']]};
function foodSwap(){const ds=String(CFG&&CFG.diet||'').split(',').map(x=>FSW[x]).filter(Boolean);
  return t=>{let x=ds.reduce((y,rs)=>rs.reduce((z,[a,b])=>z.replace(a,b),y),t);x=x.replace(/\b([\w ]+?) or \1\b/gi,'$1').replace(/Greek yoghurt or soya yoghurt|soya yoghurt or soya yoghurt/gi,'soya yoghurt');return x.charAt(0).toUpperCase()+x.slice(1)}}
function dayMeals(p,s){
  const f=fuel(p),nt=f.nt,N=toN(s),d=dow(s),wd=d>=1&&d<=5;
  const M=[],add=(key,time,name,m,extra)=>M.push({...m,...(extra||{}),key,time,name});
  const sn=i=>SNACKS[((N+i*3)%SNACKS.length+SNACKS.length)%SNACKS.length];
  const box=()=>{const r=prepFor(s);return {t:'Prep box: '+r.name,k:r.kcal,p:r.p,fix:true,it:()=>['This week\'s prep box (see Meal prep below)','A piece of fruit'],box:true}};
  if(nt==='track'||nt==='race'||(nt==='load'&&p.track)){
    add('wk','Wake','Wake up',WAKE);add('bf',nt==='race'?'3–4 h before practice':'3–4 h before riding','Breakfast',BF_RIDE);
    add('pr','60–90 min before','Snack before riding',{t:'Bagel with jam or honey',k:350,p:10,it:()=>['1 bagel with jam or honey','500 ml electrolyte drink']});
    add('tf','At the track','Track fuel',nt==='race'?RACE_FUEL:TRACK_FUEL);add('lu','After riding','Lunch',LU_RIDE);
    add('di','Evening','Dinner',nt==='load'?DI_CARB:dinFor(s),nt==='load'?{}:{n:'Recovery dinner: a bigger portion than a gym day, because you\'ve burned a lot.'});
    add('bed','Before bed','Before bed',nt==='load'?BED_CARB:BED);
  }else if(nt==='load'){
    add('bf','08:00','Breakfast',BF_CARB);add('s1','10:30','Snack',SN_CARB[0]);add('lu','13:00','Lunch',LU_CARB);add('s2','15:30','Snack',SN_CARB[1]);
    if(p.pm)add('pt','17:00','Before training',PRE_PM);
    add('di','19:00','Dinner',DI_CARB);add('bed','21:00','Before bed',BED_CARB);
  }else{
    const amT=p.am&&p.am.kind!=='mob';
    if(amT)add('pre','05:00','Before training',PRE_AM);
    add('bf',amT?'06:45':'07:30','Breakfast',BFAST[(N%4+4)%4]);add('s1','10:00','Snack',sn(0));
    add('lu','13:00','Lunch',wd?box():LUNCH_ALT[(N%2+2)%2]);add('s2','15:30','Snack',sn(1));
    if(p.pm&&p.pm.kind!=='mob')add('pt','17:00','Before training',PRE_PM);
    add('di','19:15','Dinner',dinFor(s));add('bed','20:45','Before bed',nt==='post'?{...BED,t:'Protein shake or Greek yoghurt'}:BED);
  }
  /* scale the flexible meals so the day adds up to the rider's target */
  const fixedK=M.filter(m=>m.fix).reduce((a,m)=>a+m.k,0),flexK=M.filter(m=>!m.fix).reduce((a,m)=>a+m.k,0);
  const F=Math.min(1.6,Math.max(0.6,(f.kcal-fixedK)/(flexK||1))),sw=foodSwap();
  return {f,nt,F,meals:M.map(m=>{const G=m.fix?1:F;return {k:m.key,time:m.time,name:m.name,title:sw(m.t),kcal:Math.round(m.k*G/10)*10,p:Math.round(m.p*(m.fix?1:Math.sqrt(G))),items:m.it(G).map(sw),note:m.n||'',box:!!m.box}})};
}
/* off-plan food: days/<date>.xf.<id> = {n:name, k:kcal, p:protein, for:meal key it replaced, or none if it was extra} */
const xfList=o=>Object.entries((o&&o.xf)||{}).filter(([,x])=>x&&x.n).map(([id,x])=>({id,...x}));
function mealsEaten(dm,o){const xs=xfList(o),sw=new Set(xs.filter(x=>x.for).map(x=>x.for));
  const r=dm.meals.reduce((a,m)=>sw.has(m.k)?{...a,n:a.n+1}:getK(o,'meals.'+m.k)?{k:a.k+m.kcal,p:a.p+m.p,n:a.n+1}:a,{k:0,p:0,n:0});
  xs.forEach(x=>{r.k+=+x.k||0;r.p+=+x.p||0});r.off=xs.reduce((a,x)=>a+(+x.k||0),0);return r}
/* common foods, UK portions, rounded: [name, kcal, protein g] */
const QF=[['Takeaway and eating out',[['Big Mac meal, medium fries and Coke',1100,28],['9 chicken nuggets and medium fries',780,30],['Doner kebab in pitta',900,40],['Fish and chips',1000,40],['Half a 12-inch takeaway pizza',1000,40],['Chinese: sweet and sour chicken + egg fried rice',1300,45],['Indian: chicken tikka masala + pilau rice',1200,50],['Nando\'s: quarter chicken, regular chips',800,45],['Subway 6-inch chicken sub',450,30],['Meal deal: sandwich, crisps, drink',750,25],['Greggs sausage roll',330,9],['Greggs steak bake',400,13]]],
  ['Snacks and drinks',[['Chocolate bar (Mars, Snickers)',250,4],['Bag of crisps',130,2],['Sharing bag of crisps',750,9],['2 chocolate biscuits',170,2],['Doughnut',300,4],['2 scoops of ice cream',250,4],['Protein bar',200,20],['Can of Coke (not diet)',140,0],['Energy drink, 500 ml (not sugar-free)',230,0],['Pint of milk',280,20],['Pint of lager',220,2],['Banana',100,1]]],
  ['At home',[['Ham and cheese sandwich',400,22],['Bowl of cereal with milk',250,9],['2 slices of toast with butter',250,7],['Beans on toast',400,17],['Plate of pasta with sauce',600,18],['Chicken burger in a bun',500,30],['Roast dinner',800,45]]]];
function offPlanCard(s,dm,o){
  const doc='days/'+s,xs=xfList(o),X=S.xfd||{},open=dm.meals.filter(m=>!getK(o,'meals.'+m.k)&&!xs.some(x=>x.for===m.k));
  const list=xs.length?xs.map(x=>{const m=x.for&&dm.meals.find(y=>y.k===x.for);return '<div class="chk" style="grid-template-columns:minmax(0,1fr) auto auto"><span><b>'+esc(x.n)+'</b><br><small class="mut">'+(m?'Instead of '+esc(m.name.toLowerCase())+': '+esc(m.title):'Extra, on top of the plan')+'</small></span><small>'+(+x.k||0)+' kcal'+(+x.p?' · '+x.p+' g protein':'')+'</small><button class="ghost" data-xfdel="'+esc(x.id)+'" aria-label="Remove '+esc(x.n)+'" style="min-height:32px;padding:4px 10px">✕</button></div>'}).join(''):'';
  return '<div class="card"><span class="lab">ATE SOMETHING ELSE?</span><p class="mut" style="margin-top:0">A takeaway, a snack, or you swapped a meal. Pick it from the list or type it in.</p>'
    +'<div class="fields"><div><label for="xfFor">Was it instead of a meal?</label><select id="xfFor"><option value="">No, it was extra</option>'+open.map(m=>'<option value="'+m.k+'"'+(X.for===m.k?' selected':'')+'>Instead of '+esc(m.name.toLowerCase())+' ('+esc(m.title)+')</option>').join('')+'</select></div>'
    +'<div><label for="xfPick">Common foods</label><select id="xfPick"><option value="">Pick one, or type below</option>'+QF.map((g,gi)=>'<optgroup label="'+esc(g[0])+'">'+g[1].map((f,fi)=>'<option value="'+gi+'.'+fi+'">'+esc(f[0])+' · '+f[1]+' kcal</option>').join('')+'</optgroup>').join('')+'</select></div>'
    +'<div><label for="xfName">What was it?</label><input id="xfName" placeholder="e.g. Chicken wrap from the garage" value="'+esc(X.n||'')+'"></div>'
    +'<div><label for="xfK">Calories</label><input id="xfK" inputmode="numeric" placeholder="kcal" value="'+esc(X.k||'')+'"></div>'
    +'<div><label for="xfP">Protein (g), if you know</label><input id="xfP" inputmode="numeric" placeholder="g" value="'+esc(X.p||'')+'"></div>'
    +'<div><label for="xfAmt">How much?</label><select id="xfAmt">'+[['0.5','Half'],['1','One portion'],['1.5','One and a half'],['2','Double']].map(a=>'<option value="'+a[0]+'"'+((X.a||'1')===a[0]?' selected':'')+'>'+a[1]+'</option>').join('')+'</select></div></div>'
    +'<button id="xfAdd" style="margin-top:10px">Add it</button>'+(S.xfmsg?'<p style="color:var(--amb);font-weight:600;margin:8px 0 0">'+esc(S.xfmsg)+'</p>':'')
    +'<p class="mut" style="font-size:13px;margin:10px 0 0">Not sure of the calories? It\'s on the packet, or on the restaurant\'s website. A rough guess beats leaving it out.</p>'
    +(list?'<div style="margin-top:8px"><span class="lab">LOGGED TODAY</span>'+list+'</div>':'')+'</div>';
}
document.addEventListener('input',e=>{const t=e.target;if(!t||!/^xf(Name|K|P)$/.test(t.id))return;S.xfd=S.xfd||{};S.xfd[{xfName:'n',xfK:'k',xfP:'p'}[t.id]]=t.value});
document.addEventListener('change',e=>{const t=e.target;if(!t)return;S.xfd=S.xfd||{};
  if(t.id==='xfFor')S.xfd.for=t.value;else if(t.id==='xfAmt')S.xfd.a=t.value;
  else if(t.id==='xfPick'&&t.value){const [g,f]=t.value.split('.').map(Number),x=QF[g][1][f];Object.assign(S.xfd,{n:x[0],k:String(x[1]),p:String(x[2])});['xfName','xfK','xfP'].forEach((id,i)=>{const el=document.getElementById(id);if(el)el.value=[x[0],x[1],x[2]][i]})}});
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('#xfAdd,[data-xfdel]');if(!t)return;e.preventDefault();const doc='days/'+S.date,o=docObj(doc);
  if(t.dataset.xfdel){if(o.xf)delete o.xf[t.dataset.xfdel];save(doc,true);render();return}
  const X=S.xfd||{},n=String(X.n||'').trim(),a=+(X.a||1),k=Math.round((+X.k||0)*a),p=Math.round((+X.p||0)*a);
  if(!n){S.xfmsg='Say what you ate.';render();return}if(!(k>0)){S.xfmsg='Add the calories, even a rough guess.';render();return}
  o.xf=o.xf||{};o.xf['x'+Date.now().toString(36)]={n:(a!==1?(a===0.5?'Half: ':a+' × '):'')+n,k,p,...(X.for?{for:X.for}:{})};S.xfd={};S.xfmsg='';save(doc,true);render()});

/* race-week fuel plan, shown on the Food page when a race is within a week */
function raceWeekCard(s){
  const nr=nextRace(s);if(!nr||nr[2]>6)return '';const [rd,name,k]=nr;
  const rows=[[2,'2 days before','Start carbing up: more rice, pasta, bagels and porridge. Cut back on fat and fibre (fewer nuts, beans, big salads). Drink steadily all day.'],[1,'Day before','Same again, plus pack your race-day food and drinks tonight. Dinner: a big plate of white pasta or rice. No new foods, no takeaway.'],[0,'Race day','Breakfast 3–4 hours before practice. Carbs and a drink after every session. Last proper food 2 hours before a moto.'],[-1,'Day after','Refill: normal meals, extra protein, plenty of fluid. Weigh yourself: drink back what you lost.']];
  return '<div class="card"><span class="lab">RACE WEEK · '+esc(name.toUpperCase())+' · '+(k===0?'TODAY':k===1?'TOMORROW':'IN '+k+' DAYS')+'</span><p class="mut" style="margin-top:0">The plan below already changes for each of these days.</p>'+rows.map(r=>'<div class="chk" style="grid-template-columns:96px minmax(0,1fr)'+(r[0]===k?';background:var(--s2)':'')+'"><b>'+esc(r[1])+'</b><span>'+esc(r[2])+'</span></div>').join('')+'</div>';
}

function renderFood(){
  const s=S.date,p=plan(s),doc='days/'+s,o=docObj(doc),dm=dayMeals(p,s),f=dm.f,e=mealsEaten(dm,o),nt=NT[dm.nt]||NT.gym;
  const bar=(lab,v,t,u,col)=>'<div class="br"><span>'+lab+'</span><div class="t"><span style="width:'+(v>0?Math.min(100,v/t*100):0)+'%;background:'+col+'"></span></div><span class="mut">'+(v>0?v+' / ':'')+t+' '+u+'</span></div>';
  const head='<div class="row2" style="margin:0 0 12px;align-items:center"><button class="ghost" id="prev" aria-label="Previous day">‹</button><b style="text-align:center;flex:1">'+esc(nice(s))+'</b><button class="ghost" id="next" aria-label="Next day">›</button></div>'
    +'<div class="card"><span class="lab">'+esc(nt[0])+(f.cut?' · LEAN-DOWN':'')+'</span><div><span class="kc">'+e.k+'</span><span class="mut"> / '+f.kcal+' kcal eaten</span>'+(e.off?'<small class="mut"> · '+e.off+' off the plan</small>':'')+'</div><div class="bars">'+bar('Protein',e.p,f.p,'g','var(--go)')+bar('Water',+o.water||0,f.water,'L','var(--sleep)')+'</div><p class="mut" style="margin:8px 0 0">'+esc(nt[1])+'</p><p class="mut" style="margin:4px 0 0;font-size:13px">Carbs today: about <b>'+f.c+' g</b>. Fat: about <b>'+f.f+' g</b>.</p></div>';
  const xs=xfList(o),rows=dm.meals.map(m=>{const op=S.mopen===m.k,swp=xs.find(x=>x.for===m.k),dn=getK(o,'meals.'+m.k)||swp;
    return '<div class="meal'+(dn?' dn':'')+'"><div class="mh">'+chk(doc,'meals.'+m.k,m.name+' eaten')+'<a href="#food" data-meal="'+m.k+'"><small>'+esc(m.time)+' · '+esc(m.name)+'</small><b>'+esc(m.title)+'</b>'+(swp?'<small style="color:var(--amb);text-transform:none;letter-spacing:0">Swapped for: '+esc(swp.n)+' · '+(+swp.k||0)+' kcal</small>':'')+'</a><small class="mut">'+(m.kcal?m.kcal+' kcal':'')+'</small></div>'
      +(op?'<div class="mb"><ul class="ing">'+m.items.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>'+(m.p>=5?'<p class="mut" style="margin:6px 0 0">About '+m.p+' g protein.</p>':'')+(m.note?'<p class="mut" style="margin:6px 0 0">'+esc(m.note)+'</p>':'')+(/^s\d$/.test(m.k)?'<p class="mut" style="margin:6px 0 0;font-size:13px">Swap it for any snack in the list below.</p>':'')+'</div>':'')+'</div>'}).join('');
  const meals='<div class="card"><div style="display:flex;justify-content:space-between"><span class="lab">TODAY\'S MEALS · TAP TO SEE, TICK WHEN EATEN</span><span class="lab">'+e.n+' / '+dm.meals.length+'</span></div>'+rows
    +'<div class="fields" style="margin-top:10px">'+fld(doc,'water','Water drunk (L)')+'</div><div class="chk">'+chk(doc,'supp.creatine','Creatine')+'<span>Creatine 5 g, any time</span><small></small></div>'+(['10','11','12','01','02','03'].includes(s.slice(5,7))?'<div class="chk">'+chk(doc,'supp.vitd','Vitamin D')+'<span>Vitamin D 10 micrograms</span><small></small></div>':'')+'</div>';
  const snacks='<details class="item"><summary><span class="tm">SNACK</span><span class="it"><b>Healthy snack swaps</b><span>Any of these can replace a snack</span></span></summary><div class="body">'+SNACKS.map(x=>'<div class="chk" style="grid-template-columns:minmax(0,1fr) auto"><span><b>'+esc(x.t)+'</b><br><small class="mut">'+esc(x.it(1).join(' · '))+'</small></span><small class="mut">'+x.k+' kcal · '+x.p+' g protein</small></div>').join('')+'</div></details>';
  const mon=monOf(s),dins=[1,2,3,4,5,6,7].map(i=>{const dd=toS(toN(mon)+i-1),pp=plan(dd),mm=dayMeals(pp,dd).meals.find(m=>m.k==='di');return [DN[i],mm?mm.title:'']});
  const din='<details class="item"><summary><span class="tm">WEEK</span><span class="it"><b>This week\'s dinners</b><span>'+esc(dins.map(x=>x[0]).join(' · '))+'</span></span></summary><div class="body">'+dins.map(x=>'<div class="chk" style="grid-template-columns:52px minmax(0,1fr)"><b>'+x[0]+'</b><span>'+esc(x[1])+'</span></div>').join('')+'</div></details>';
  return '<div class="grid"><div>'+head+meals+offPlanCard(s,dm,o)+'</div><div>'+raceWeekCard(s)+snacks+din+prepCards(s)+'</div></div>';
}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-meal]');if(!t)return;e.preventDefault();S.mopen=S.mopen===t.dataset.meal?null:t.dataset.meal;render()});
