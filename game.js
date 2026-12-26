const months=['January','February','March','April','May','June','July','August','September','October','November','December'];
const metrics={approval:['Approval','%',0],economy:['Economy','/100',0],security:['Security','/100',0],trust:['Public trust','/100',0],diplomacy:['World standing','/100',0],deficit:['Annual deficit','B',1]};
const issues=[
['DOMESTIC CRISIS','Severe floods strike the Midwest','Governors request emergency aid after widespread damage. FEMA needs your decision.',[['Declare a federal emergency','Deploy disaster relief and coordinate rebuilding.',{approval:4,trust:3,deficit:35}],['Request targeted relief','Limit aid to the worst-affected areas.',{approval:1,trust:1,deficit:12}],['Wait for state assessments','Delay federal action until the full costs are known.',{approval:-4,trust:-3,deficit:-4}]]],
['ECONOMY','Factory closures threaten jobs','Several major employers announce layoffs. Your Treasury Secretary warns that consumer confidence could suffer.',[['Launch a retraining initiative','Support displaced workers and new industries.',{economy:4,approval:3,deficit:45}],['Offer investment tax incentives','Encourage firms to expand domestically.',{economy:5,deficit:65,trust:-1}],['Let markets adjust','Avoid new federal costs.',{economy:-3,approval:-3,deficit:-8}]]],
['FOREIGN AFFAIRS','A tense diplomatic standoff','Two allied nations are locked in a dispute. Both ask Washington to intervene.',[['Host peace talks','Send diplomatic envoys and mediate.',{diplomacy:7,security:2,deficit:6}],['Back the closer ally','Offer strong political support.',{diplomacy:-2,security:4,approval:1}],['Stay neutral','Call for restraint without committing resources.',{diplomacy:-3,approval:1}]]],
['PUBLIC HEALTH','Hospitals face a winter surge','Health officials request extra supplies and staffing assistance.',[['Coordinate federal medical aid','Fund staffing and supplies.',{trust:4,approval:4,deficit:35}],['Issue public health guidance','Help states coordinate their response.',{trust:2,deficit:4}],['Leave response to states','Preserve federal resources.',{approval:-3,trust:-4}]]],
['NATIONAL SECURITY','Cyberattack disrupts public services','Federal investigators report a serious intrusion affecting essential infrastructure.',[['Authorize emergency cyber assistance','Help restore services and strengthen defenses.',{security:7,trust:3,deficit:25}],['Order a federal investigation','Focus on attribution and coordination.',{security:3,trust:1,deficit:7}],['Minimize public communication','Avoid panic while agencies investigate.',{security:-2,trust:-4}]]],
['ENERGY','Energy prices climb sharply','Households are struggling with higher utility costs and transportation expenses.',[['Fund household energy rebates','Provide temporary support.',{approval:5,economy:2,deficit:50}],['Accelerate energy investment','Improve supply over the longer term.',{economy:4,approval:1,deficit:30}],['Monitor the market','Avoid federal intervention.',{approval:-4,economy:-2}]]],
['CONGRESS','A bipartisan reform coalition emerges','Senators from both parties offer to work with you on government transparency.',[['Endorse the compromise','Accept concessions and build trust.',{trust:5,approval:2,influence:12}],['Demand a stronger bill','Press for wider reform.',{trust:3,influence:-4}],['Decline the proposal','Save political capital for other priorities.',{influence:-8,trust:-2}]]],
['IMMIGRATION','A humanitarian emergency at the border','Officials request resources for processing and humanitarian services.',[['Expand processing capacity','Fund staff, courts and temporary shelter.',{security:3,trust:3,deficit:30}],['Increase enforcement resources','Prioritize border operations.',{security:5,approval:1,trust:-2,deficit:20}],['Seek a regional agreement','Work with neighboring countries.',{diplomacy:5,security:1,deficit:8}]]],
['ETHICS','An agency faces an ethics scandal','Investigators allege improper contracting practices at a federal department.',[['Support an independent investigation','Empower the inspector general.',{trust:7,approval:2,influence:-3}],['Replace agency leadership','Bring in a caretaker administrator.',{trust:3,approval:1,influence:-6}],['Defend the agency publicly','Avoid disruption to its operations.',{trust:-6,approval:-3}]]],
['TECHNOLOGY','A major scientific breakthrough','Researchers seek federal support to commercialize a promising clean technology.',[['Fund research partnerships','Invest in public-private innovation.',{economy:5,trust:2,deficit:28}],['Invite private investment','Encourage firms to compete.',{economy:3,deficit:5}],['Maintain current programs','Avoid new spending.',{economy:0,approval:-1}]]],
['LABOR','Transportation workers threaten a strike','A dispute could disrupt freight movement and raise costs nationwide.',[['Mediate negotiations','Bring unions and employers together.',{economy:3,approval:3,influence:-5}],['Prepare contingency plans','Coordinate essential logistics.',{security:2,economy:1,deficit:10}],['Stay out of negotiations','Let the parties resolve the dispute.',{economy:-4,approval:-3}]]],
['INTERNATIONAL','Allies propose a new trade agreement','Negotiators offer improved market access in exchange for reciprocal concessions.',[['Support negotiations','Seek a balanced agreement.',{economy:4,diplomacy:5,influence:-4}],['Demand protections for workers','Seek revised terms before agreeing.',{approval:3,diplomacy:-1,economy:1}],['Reject the offer','Protect existing trade arrangements.',{diplomacy:-5,economy:-2}]]]
];
const bills=[
['Infrastructure Renewal Act','Repair roads, bridges and public transit.',{economy:8,approval:5,deficit:120},64],['Affordable Healthcare Act','Expand subsidies and lower patient costs.',{approval:7,trust:5,deficit:150},46],['Fiscal Responsibility Act','Reduce federal spending and close tax loopholes.',{deficit:-160,economy:-2,approval:-3,trust:3},58],['Clean Energy & Jobs Act','Invest in new power generation and skilled employment.',{economy:6,approval:3,diplomacy:3,deficit:85},49],['Education Opportunity Act','Expand training and school funding.',{economy:4,approval:5,trust:3,deficit:70},66],['National Security Modernization Act','Upgrade critical infrastructure and cybersecurity.',{security:8,deficit:75,approval:2},73],['Small Business Tax Relief Act','Reduce taxes and increase access to capital.',{economy:6,approval:4,deficit:100},62],['Government Accountability Act','Strengthen oversight and procurement transparency.',{trust:9,deficit:-35,approval:2},70],['Housing Supply Act','Support affordable housing and remove construction bottlenecks.',{economy:4,approval:6,deficit:80},55],['Veterans Care Act','Improve healthcare and services for veterans.',{trust:5,approval:5,deficit:55},78]];
const executive=[
['Federal ethics order','Require agency ethics disclosures and procurement transparency.',{trust:5,approval:1},'Executive order'],
['Disaster readiness directive','Coordinate agencies and prepare emergency resources.',{security:4,deficit:12},'Executive order'],
['Regulatory review','Review existing regulations for efficiency and public impact.',{economy:3,trust:-1},'Executive order'],
['Federal hiring reform','Improve recruitment and training across agencies.',{trust:3,deficit:12},'Executive order']];
const departments=[['Secretary of State','Diplomacy and foreign policy','diplomacy'],['Treasury Secretary','Economic policy and federal finances','economy'],['Secretary of Defense','National security','security'],['Attorney General','Justice and government integrity','trust']];
const nominees=[
  [
    {
      "name": "Maya Ellison",
      "background": "Career ambassador · 24 years in the foreign service",
      "focus": "Coalition building",
      "bonus": {
        "diplomacy": 6,
        "trust": 2
      },
      "monthly": {
        "metric": "diplomacy",
        "chance": 65
      },
      "support": 88
    },
    {
      "name": "Daniel Okafor",
      "background": "Former international trade negotiator",
      "focus": "Economic diplomacy",
      "bonus": {
        "diplomacy": 4,
        "economy": 5
      },
      "monthly": {
        "metric": "economy",
        "chance": 55
      },
      "support": 74
    },
    {
      "name": "Elena Voss",
      "background": "Former national security adviser",
      "focus": "Strategic alliances",
      "bonus": {
        "diplomacy": 5,
        "security": 5
      },
      "monthly": {
        "metric": "security",
        "chance": 60
      },
      "support": 58
    }
  ],
  [
    {
      "name": "Lena Mercer",
      "background": "Economics professor and former central bank researcher",
      "focus": "Stable growth",
      "bonus": {
        "economy": 6,
        "trust": 2
      },
      "monthly": {
        "metric": "economy",
        "chance": 65
      },
      "support": 86
    },
    {
      "name": "Marcus Chen",
      "background": "Former state budget director",
      "focus": "Fiscal discipline",
      "bonus": {
        "economy": 3,
        "deficit": -45
      },
      "monthly": {
        "metric": "deficit",
        "chance": 55,
        "amount": -5
      },
      "support": 77
    },
    {
      "name": "Amara Whitfield",
      "background": "Former economic development commissioner",
      "focus": "Public investment",
      "bonus": {
        "economy": 8,
        "approval": 3,
        "deficit": 25
      },
      "monthly": {
        "metric": "economy",
        "chance": 75
      },
      "support": 59
    }
  ],
  [
    {
      "name": "Adrian Brooks",
      "background": "Retired military officer and joint staff planner",
      "focus": "Readiness",
      "bonus": {
        "security": 7,
        "trust": 1
      },
      "monthly": {
        "metric": "security",
        "chance": 65
      },
      "support": 87
    },
    {
      "name": "Priya Halden",
      "background": "Former cybersecurity agency director",
      "focus": "Critical infrastructure",
      "bonus": {
        "security": 6,
        "economy": 3
      },
      "monthly": {
        "metric": "security",
        "chance": 75
      },
      "support": 70
    },
    {
      "name": "Gabriel Reyes",
      "background": "Former defense policy and arms-control negotiator",
      "focus": "Alliance coordination",
      "bonus": {
        "security": 4,
        "diplomacy": 6
      },
      "monthly": {
        "metric": "diplomacy",
        "chance": 60
      },
      "support": 60
    }
  ],
  [
    {
      "name": "Nora Sinclair",
      "background": "Former federal judge",
      "focus": "Institutional integrity",
      "bonus": {
        "trust": 7,
        "approval": 1
      },
      "monthly": {
        "metric": "trust",
        "chance": 65
      },
      "support": 90
    },
    {
      "name": "Isaiah Bennett",
      "background": "Former federal prosecutor and inspector general",
      "focus": "Government accountability",
      "bonus": {
        "trust": 5,
        "deficit": -30
      },
      "monthly": {
        "metric": "trust",
        "chance": 55
      },
      "support": 73
    },
    {
      "name": "Sofia Marquez",
      "background": "Former state attorney general and civil rights attorney",
      "focus": "Public confidence",
      "bonus": {
        "trust": 5,
        "approval": 5
      },
      "monthly": {
        "metric": "approval",
        "chance": 60
      },
      "support": 61
    }
  ]
];
const nomineeProfiles=Object.fromEntries([["Maya Ellison","24 years","Career diplomat","Rose through embassy postings and led several multilateral negotiations. Her experience with coalition governments makes her a dependable bridge between competing interests.","Build durable alliances; resolve disputes through negotiations; restore confidence in American commitments.","Broad Senate appeal and strong diplomatic gains.","A consensus-driven approach may be slower during crises."],["Daniel Okafor","18 years","Trade specialist","Negotiated regional trade frameworks and coordinated economic delegations with domestic industry. He sees foreign policy and economic competitiveness as closely linked.","Open foreign markets; strengthen supply chains; pursue balanced trade agreements.","Improves both diplomacy and economic health.","Less experienced in military-security negotiations."],["Elena Voss","21 years","Security strategist","Advised two fictional administrations on international security and served on interagency crisis teams. She favors clear commitments and close coordination with allies.","Reinforce strategic partnerships; coordinate security diplomacy; deter escalation through credible commitments.","Strong combined security and diplomacy benefits.","Divisive Senate reception and a tougher confirmation vote."],["Lena Mercer","22 years","Economic technocrat","Studied labor markets and inflation, taught macroeconomics, and helped design economic stabilization programs.","Protect price stability; encourage sustained growth; strengthen confidence in fiscal institutions.","Reliable economic improvements and institutional credibility.","Does not directly reduce the deficit."],["Marcus Chen","19 years","Budget specialist","Managed a state budget through a recession and negotiated cross-party spending agreements. He prioritizes predictable long-term finances.","Review wasteful spending; improve budget oversight; reduce fiscal pressure.","Reduces the deficit immediately and over time.","More modest economic growth gains."],["Amara Whitfield","16 years","Investment advocate","Led state economic development programs, infrastructure partnerships, and workforce initiatives.","Invest in infrastructure; expand employment opportunities; support new industries.","Largest initial economic boost among Treasury candidates.","Raises the deficit and faces a more difficult confirmation."],["Adrian Brooks","30 years","Defense administrator","Served in military planning and later coordinated joint readiness and procurement reviews. Known for steady institutional leadership.","Improve readiness; modernize logistics; maintain dependable civilian oversight.","Strong initial security gain and broad Senate support.","Offers few direct benefits to the economy or diplomacy."],["Priya Halden","17 years","Cybersecurity specialist","Directed a civilian cybersecurity agency and coordinated public-private efforts to protect essential infrastructure.","Strengthen digital resilience; modernize agency technology; protect essential services.","Highest recurring security improvement chance in Defense.","More specialized background than a traditional defense administrator."],["Gabriel Reyes","20 years","Diplomatic defense expert","Worked on arms-control negotiations, regional security dialogues, and allied defense coordination.","Build allied cooperation; support strategic dialogue; coordinate international security commitments.","Substantial boost to international standing.","Smaller immediate security gain and lower Senate support."],["Nora Sinclair","26 years","Judicial independent","Spent much of her career on the bench and led judicial ethics training. She emphasizes impartial enforcement and institutional independence.","Strengthen ethics rules; protect due process; ensure consistent enforcement.","High trust gain and the strongest Senate confirmation outlook.","Limited direct effect on the federal budget."],["Isaiah Bennett","20 years","Anti-corruption specialist","Investigated public contracting fraud and led an inspector general office focused on accountability.","Improve procurement oversight; recover wasted funds; enforce anti-corruption rules.","Combines greater public trust with deficit savings.","More modest approval gains than a public-facing reformer."],["Sofia Marquez","18 years","Public service reformer","Served as a state attorney general and represented communities in civil rights cases. Her leadership style emphasizes accessibility and transparency.","Expand access to justice; improve public communication; strengthen community confidence.","Boosts public approval as well as trust.","Her ambitious reform agenda faces a tougher Senate vote."]].map(([name,experience,style,bio,agenda,strength,tradeoff])=>[name,{experience,style,bio,agenda,strength,tradeoff}]));
let key='oval-office-v1',s,active='office',toastTimer;
function fresh(name,party){return {name,party,month:0,ap:3,approval:55,economy:62,security:65,trust:57,diplomacy:63,deficit:850,influence:55,house:222,senate:51,issue:0,resolved:false,used:[],passed:[],vetoed:[],pending:null,record:[],approvalHistory:[55],cabinet:[false,false,false,false],cabinetAttempts:{},cabinetService:{},cabinetAwarded:{},budget:'Balanced',ended:false,midterms:false};}
try{s=JSON.parse(localStorage.getItem(key))}catch(e){} if(!s)s=fresh('President','Independent');
function save(){try{localStorage.setItem(key,JSON.stringify(s))}catch(e){}}
function esc(v){return String(v).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]))}
function date(){return months[s.month%12]+' '+(2029+Math.floor(s.month/12))}
function clamp(v,a=0,b=100){return Math.max(a,Math.min(b,v))}
function effects(e){for(const [k,v] of Object.entries(e))s[k]=k==='deficit'?clamp(s[k]+v,-500,3000):clamp(s[k]+v);}
function describe(e){return Object.entries(e).map(([k,v])=>{let names={approval:'approval',economy:'economy',security:'security',trust:'trust',diplomacy:'world standing',deficit:'deficit',influence:'political capital'};return (v>=0?'+':'−')+Math.abs(v)+(k==='deficit'?'B':'')+' '+names[k]}).join(' · ')}
function log(title,detail){s.record.unshift({date:date(),title,detail});}
function notify(t){const d=document.getElementById('toast');d.textContent=t;d.classList.remove('hidden');clearTimeout(toastTimer);toastTimer=setTimeout(()=>d.classList.add('hidden'),4000)}
function use(e,title){if(s.ap<=0||s.ended)return false;s.ap--;effects(e);log(title,describe(e));save();return true}
function tab(t){active=t;render()}
function choice(i){if(s.resolved||s.ended)return;let a=issues[s.issue][3][i];if(!use(a[2],a[0]))return;s.resolved=true;log(issues[s.issue][1],a[0]);save();render();notify('Decision recorded. '+describe(a[2]))}
function act(id){let a=[...executive,...publicActions,...worldActions].find(x=>x[0]===id);if(!a||s.used.includes(id)||s.ap<=0||s.ended)return;if(use(a[2],a[0])){s.used.push(id);save();render();notify(a[0]+' completed. '+describe(a[2]))}}
const publicActions=[['Address the nation','Explain your priorities in a televised address.',{approval:3,trust:2},'Public communication'],['Hold a press conference','Take questions and explain your decisions.',{trust:4,influence:2},'Public communication'],['Meet congressional leaders','Negotiate with both parties and build support.',{influence:13},'Political capital'],['Visit a local community','Hear directly from families and local leaders.',{approval:3,trust:2,deficit:2},'Public outreach']];
const worldActions=[['Host an allied summit','Coordinate trade, security and diplomatic strategy.',{diplomacy:6,security:2,deficit:8},'Diplomacy'],['Negotiate a trade framework','Work with partners on better market access.',{economy:4,diplomacy:4,deficit:3},'Foreign policy'],['Increase cyber preparedness','Fund protective capabilities and interagency coordination.',{security:6,deficit:25},'National security'],['Send humanitarian assistance','Provide aid to a region facing a humanitarian crisis.',{diplomacy:5,trust:2,deficit:20},'Foreign aid']];
function voteChance(b){return clamp(b[3]+(s.house-218)*.45+(s.senate-50)*1.7+(s.influence-50)*.45+(s.approval-50)*.25,12,95)}
function introduce(i){if(s.pending||s.passed.includes(i)||s.vetoed.includes(i)||s.ap<=0||s.ended)return;s.ap--;let b=bills[i],chance=voteChance(b);s.influence=clamp(s.influence-7);let house=Math.random()*100<chance,senate=Math.random()*100<clamp(chance+4,0,98);if(house&&senate){s.pending=i;log(b[0],'Passed both chambers. Awaiting presidential signature.');notify('Congress passed the bill. It is on your desk.')}else{log(b[0],(house?'House passed':'House rejected')+' · '+(senate?'Senate passed':'Senate rejected')+'. Bill failed.');notify('Bill failed in Congress. You may try again next month.');s.used.push('bill'+i)} save();render()}
function sign(yes){if(s.pending===null||s.ended)return;let i=s.pending,b=bills[i];if(yes){effects(b[2]);s.passed.push(i);log('Signed: '+b[0],describe(b[2]));notify('Signed into law. '+describe(b[2]));}else{s.vetoed.push(i);effects({influence:-7,trust:-2});log('Vetoed: '+b[0],'Returned to Congress. Political capital −7, trust −2.');notify('Bill vetoed.')}s.pending=null;save();render()}
function currentNominee(i){return typeof s.cabinet[i]==='string'?nominees[i].find(n=>n.name===s.cabinet[i]):null}
function confirmationChance(n){return clamp(n.support+(s.senate-50)*2+(s.influence-50)*.35,15,98)}
function nomineeTried(i,j){return s.cabinetAttempts?.[i+':'+j]===s.month}
function monthlyCabinetEffect(n){return (n.monthly.amount??1)}
function monthlyCabinetDescription(n){return n.monthly.chance+'% monthly chance: '+describe({[n.monthly.metric]:monthlyCabinetEffect(n)})}
function priorNomination(n){
  return Boolean(s.cabinetAwarded?.[n.name]||s.cabinet.includes(n.name)||s.record.some(r=>r.title.startsWith('Confirmed:')&&r.detail.startsWith(n.name+' ·')));
}
function serviceEntry(i){
  s.cabinetService??={};
  if(!s.cabinetService[i]){
    const n=currentNominee(i);
    const prior=s.record.find(r=>r.title==='Confirmed: '+departments[i][0]&&(!n||r.detail.startsWith(n.name+' ·')));
    s.cabinetService[i]={since:prior?.date||null,month:null,months:0,improvements:0,total:0,trackedFrom:date()};
  }
  return s.cabinetService[i];
}
function cabinetTick(i){
  const n=currentNominee(i),metric=n?n.monthly.metric:departments[i][2],chance=n?n.monthly.chance:40,amount=n?monthlyCabinetEffect(n):1;
  const entry=serviceEntry(i);entry.months++;
  if(Math.random()*100<chance){
    const before=s[metric];effects({[metric]:amount});const actual=s[metric]-before;
    if(actual!==0){entry.improvements++;entry.total+=actual;}
  }
}
function initials(name){return name.split(' ').map(v=>v[0]).join('')}
function profileIdentity(n){
  const p=nomineeProfiles[n.name];
  return '<div style="display:flex;align-items:center;gap:14px;width:100%;padding:4px 0"><div aria-hidden="true" style="width:54px;height:54px;flex:0 0 54px;display:grid;place-items:center;border:1px solid #58708a;background:#20384f;border-radius:12px;font:22px Georgia,serif;color:var(--gold)">'+esc(initials(n.name))+'</div><div><h3 style="font:normal 23px Georgia,serif;margin:0;color:var(--gold)">'+esc(n.name)+'</h3><small>'+esc(p.style)+' · '+esc(p.experience)+' experience</small><div style="font-size:13px;color:var(--muted);margin-top:3px">'+esc(n.background)+'</div></div></div>'
}
function profileDetails(n){
  const p=nomineeProfiles[n.name];
  return '<p style="flex:none;line-height:1.6;font-size:14px">'+esc(p.bio)+'</p><div style="width:100%;display:grid;gap:9px"><div><div class="label">Policy priorities</div><p style="margin:4px 0;flex:none">'+esc(p.agenda)+'</p></div><div><div class="label" style="color:var(--good)">Strength</div><p style="margin:4px 0;flex:none">'+esc(p.strength)+'</p></div><div><div class="label" style="color:var(--gold)">Trade-off</div><p style="margin:4px 0;flex:none">'+esc(p.tradeoff)+'</p></div></div>'
}
function profileBenefits(n,isCandidate){
  const already=isCandidate&&priorNomination(n);
  return '<div style="width:100%;border-top:1px solid var(--line);padding-top:13px;display:grid;gap:9px"><div><div class="label">'+(isCandidate?'On confirmation':'Initial confirmation benefits')+'</div><div class="gold" style="font-size:15px">'+(already?'Already awarded this term':esc(describe(n.bonus)))+'</div></div><div><div class="label">Ongoing performance</div><div style="font-size:14px">'+esc(monthlyCabinetDescription(n))+'</div><div class="track"><i style="width:'+n.monthly.chance+'%;background:var(--good)"></i></div></div></div>'
}
function chooseNominee(i){
  if(s.ended||s.cabinet[i]||!nominees[i])return;
  const d=departments[i];
  openModal('<div class="tag">Cabinet nomination · No action cost</div><h2>'+esc(d[0])+'</h2><p>Compare the candidates and submit a nomination to the Senate. Rejected nominees can be reconsidered next month.</p><div class="choices">'+nominees[i].map((n,j)=>'<div class="action" style="gap:12px">'+profileIdentity(n)+profileDetails(n)+profileBenefits(n,true)+'<div style="width:100%"><div class="label">Estimated Senate confirmation</div><strong style="font-size:21px">'+Math.round(confirmationChance(n))+'%</strong><div class="track"><i style="width:'+Math.round(confirmationChance(n))+'%"></i></div></div><button class="primary" onclick="appoint('+i+','+j+')" '+(nomineeTried(i,j)?'disabled':'')+'>'+(nomineeTried(i,j)?'Nomination already attempted this month':'Nominate '+esc(n.name))+'</button></div>').join('')+'</div><button class="ghost" style="width:100%;margin-top:14px" onclick="closeModal()">Return to Cabinet</button>')
}
function appoint(i,j){
  if(s.ended||s.cabinet[i]||!nominees[i]?.[j]||nomineeTried(i,j))return;
  const d=departments[i],n=nominees[i][j];
  s.cabinetAttempts??={};s.cabinetAttempts[i+':'+j]=s.month;
  if(Math.random()*100<confirmationChance(n)){
    const already=priorNomination(n);
    s.cabinetAwarded??={};s.cabinetAwarded[n.name]=true;
    s.cabinet[i]=n.name;
    s.cabinetService??={};
    s.cabinetService[i]={since:date(),month:s.month,months:0,improvements:0,total:0,trackedFrom:date()};
    if(!already)effects(n.bonus);
    log('Confirmed: '+d[0],n.name+' · '+(already?'Reappointed; initial bonus already awarded.':describe(n.bonus)));
    closeModal();notify(n.name+' confirmed by the Senate.');
  }else{
    effects({influence:-4});
    log('Nominee rejected: '+d[0],n.name+' was rejected by the Senate. Political capital −4.');
    notify(n.name+' was rejected. Choose another nominee or wait until next month.');
    chooseNominee(i);
  }
  save();render();
}
function dismissAsk(i){
  if(s.ended||!departments[i]||!s.cabinet[i])return;
  const n=currentNominee(i),name=n?n.name:departments[i][0];
  openModal('<div class="tag" style="color:var(--bad)">Cabinet dismissal</div><h2>Dismiss '+esc(name)+'?</h2><p>The position will become vacant, and their monthly benefits will stop. An acting official will oversee the department until a replacement is confirmed.</p><p class="bad">−5 political capital · −1 public trust</p><p>No action points are spent. Previous policy benefits remain, but rehiring a former nominee will not award their initial bonus again.</p><div class="actions"><button onclick="closeModal()">Keep member</button><button style="border-color:#9e5559;color:var(--bad);background:#35232d" onclick="dismissMember('+i+')">Dismiss member</button></div>')
}
function dismissMember(i){
  if(s.ended||!departments[i]||!s.cabinet[i])return;
  const d=departments[i],n=currentNominee(i),name=n?n.name:d[0];
  if(n){s.cabinetAwarded??={};s.cabinetAwarded[n.name]=true;s.cabinetAttempts??={};s.cabinetAttempts[i+':'+nominees[i].indexOf(n)]=s.month;}
  const service=s.cabinetService?.[i];
  s.cabinet[i]=false;if(s.cabinetService)delete s.cabinetService[i];
  effects({influence:-5,trust:-1});
  log('Dismissed: '+d[0],name+' · '+(service?.since?'Served since '+service.since+'. ':'')+'−5 political capital · −1 public trust.');
  save();closeModal();render();notify(name+' dismissed. You can nominate a replacement.');
}
function cabinetMemberDetails(i,n){
  const d=departments[i],entry=serviceEntry(i),metric=n?n.monthly.metric:d[2];
  return '<div style="width:100%;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:6px 0"><div style="background:#101d2e;border-radius:8px;padding:12px"><div class="label">Appointed</div><strong>'+esc(entry.since||'Previous appointment')+'</strong></div><div style="background:#101d2e;border-radius:8px;padding:12px"><div class="label">Tracked impact</div><strong class="good">'+esc(describe({[metric]:entry.total}))+'</strong><div style="font-size:12px;color:var(--muted)">'+entry.improvements+' improvements over '+entry.months+' monthly reviews</div></div></div>'
}
function budget(mode){if(s.used.includes('budget')||s.ap<=0||s.ended)return;let e=mode==='Investment'?{deficit:95,economy:5,approval:3}:mode==='Austerity'?{deficit:-100,economy:-3,approval:-3}:{deficit:-25,trust:2,economy:1};if(use(e,'Budget proposal: '+mode)){s.budget=mode;s.used.push('budget');save();render();notify('Budget proposal implemented by simplified congressional process.')}}
function advance(){if(s.ended)return;if(s.pending!==null){notify('Sign or veto the bill awaiting your decision first.');tab('congress');return}if(!s.resolved){openModal('<div class="tag">Unresolved briefing</div><h2>Leave this issue unresolved?</h2><p>Skipping a presidential decision costs 3 approval and 2 trust.</p><div class="actions"><button onclick="closeModal()">Return to brief</button><button class="primary" onclick="closeModal();next()">Advance anyway</button></div>');return}next()}
function next(){if(s.ended)return;if(!s.resolved){effects({approval:-3,trust:-2});log('Briefing left unresolved',issues[s.issue][1]);}let drift=(s.economy-60)/20+(s.trust-55)/30-(s.deficit-850)/500;effects({approval:Math.round(drift+(Math.random()-.5)*3),economy:Math.round((Math.random()-.5)*4),influence:3});s.cabinet.forEach((ok,i)=>{if(ok)cabinetTick(i)});s.approvalHistory.push(s.approval);if(s.month===47){s.ended=true;let score=Math.round(s.approval*.40+s.economy*.18+s.trust*.17+s.security*.12+s.diplomacy*.13);log('Term concluded','Legacy score '+score+'/100. '+(s.approval>=50?'Re-elected':'Defeated at the polls'));save();render();endModal();return} s.month++;s.ap=3;s.used=[];s.resolved=false;let old=s.issue;do{s.issue=Math.floor(Math.random()*issues.length)}while(s.issue===old);if(s.month===22&&!s.midterms){s.midterms=true;let swing=Math.round((s.approval-50)*.9+(Math.random()-.5)*12);s.house=clamp(218+swing,170,270);s.senate=clamp(50+Math.round(swing/8),40,60);log('Midterm elections','Your governing coalition now holds '+s.house+' House seats and '+s.senate+' Senate seats.');notify('Midterms: '+s.house+' House / '+s.senate+' Senate seats.')}save();tab('office')}
function stat(k){let [name,unit]=metrics[k],v=s[k],color=k==='deficit'?(v>1100?'bad':'gold'):v>=65?'good':v<45?'bad':'';return '<div class="stat"><div class="label">'+name+'</div><div class="v '+color+'">'+(k==='deficit'?'$'+v+'B':v+(k==='approval'?'%':''))+'</div><small>'+(k==='deficit'?'Fiscal year estimate':k==='approval'?'National polling':'Index out of 100')+'</small><div class="track"><i style="width:'+clamp(k==='deficit'?v/15:v)+'%;background:'+(color==='good'?'var(--good)':color==='bad'?'var(--bad)':'var(--gold)')+'"></i></div></div>'}
function actionCards(list){return '<div class="actions">'+list.map(a=>'<div class="action"><div class="tag">'+a[3]+'</div><h3>'+a[0]+'</h3><p>'+a[1]+'</p><small class="gold">'+describe(a[2])+'</small><button '+(s.ap<=0||s.ended||s.used.includes(a[0])?'disabled':'')+' onclick="act('+JSON.stringify(a[0]).replace(/"/g,'&quot;')+')">'+(s.used.includes(a[0])?'Completed this month':'Authorize · 1 action')+'</button></div>').join('')+'</div>'}
function section(title,sub){return '<div class="titleline"><h2>'+title+'</h2><p>'+sub+'</p></div>'}
function news(){return s.record.length?s.record.slice(0,4).map(r=>'<div class="news"><b>'+esc(r.title)+'</b><small>'+esc(r.detail)+'</small></div>').join(''):'<div class="news"><b>Inauguration day</b><small>After taking the oath of office, you begin your first term with a narrow majority in Congress.</small></div><div class="news"><b>Congress convenes</b><small>Major legislation requires both chambers to approve.</small></div>'}

let adviserResult=null, adviserBusy=false;
function adviserSnapshot(){return Object.fromEntries(['month','issue','approval','economy','security','trust','diplomacy','deficit','influence','house','senate'].map(k=>[k,s[k]]))}
function localAdviser(){
  const i=issues[s.issue];
  const weights={approval:s.approval<50?2.2:1.2,economy:s.economy<50?2:1.2,security:s.security<50?2:1,trust:s.trust<50?2:1,diplomacy:1,influence:0.3,deficit:s.deficit>1100?-0.05:-0.022};
  const options=i[3].map(a=>({a,score:Object.entries(a[2]).reduce((sum,[k,v])=>sum+v*(weights[k]||0),0)})).sort((a,b)=>b.score-a.score);
  return 'Consider “'+options[0].a[0]+'”. '+options[0].a[1]+' Expected effects: '+describe(options[0].a[2])+'. Also weigh “'+options[1].a[0]+'” ('+describe(options[1].a[2])+').';
}
function adviserPanel(){
  if(s.resolved||s.ended)return '';
  const result=adviserResult?.snapshot===JSON.stringify(adviserSnapshot())?adviserResult:null;
  return '<div class="line"></div><h3 style="font:normal 21px Georgia,serif;margin:0 0 10px">Presidential adviser</h3>'+(result?'<div class="tag">'+(result.ai?'✦ AI briefing':'Local assessment')+'</div><p style="white-space:pre-wrap;overflow-wrap:anywhere">'+esc(result.text)+'</p>':'<p class="muted" style="font-size:14px">Get a second opinion on your current decision. Only fictional game statistics are shared when AI is available.</p><button class="ghost" '+(adviserBusy?'disabled':'')+' onclick="askAdviser()">'+(adviserBusy?'Preparing briefing…':'Consult adviser')+'</button>');
}
async function askAdviser(){
  if(adviserBusy||s.resolved||s.ended)return;
  const state=adviserSnapshot(),snapshot=JSON.stringify(state),session=s;
  if(adviserResult?.snapshot===snapshot)return;
  adviserBusy=true;render();
  let result;
  try{
    const response=await fetch('/api/adviser',{method:'POST',headers:{'Content-Type':'application/json'},body:snapshot,signal:AbortSignal.timeout(15000)});
    if(!response.ok)throw Error('Unavailable');
    const body=await response.json();if(typeof body.advice!=='string'||!body.advice.trim())throw Error('Empty response');
    result={snapshot,text:body.advice.slice(0,1500),ai:true};
  }catch{
    if(s===session&&JSON.stringify(adviserSnapshot())===snapshot)result={snapshot,text:localAdviser(),ai:false};
  }finally{
    if(s===session&&!s.resolved&&!s.ended&&JSON.stringify(adviserSnapshot())===snapshot&&result)adviserResult=result;
    adviserBusy=false;render();
  }
}

function office(){let i=issues[s.issue];return section('Your daily brief','One urgent decision each month')+'<div class="grid"><div class="panel inbox"><div class="eventtype">'+(s.resolved?'Decision recorded':i[0])+'</div><h3>'+i[1]+'</h3><p>'+i[2]+'</p>'+(s.resolved?'<div class="good">✓ Your administration has responded.</div>':'<div class="choices">'+i[3].map((a,j)=>'<button class="choice" onclick="choice('+j+')" '+(s.ap<=0||s.ended?'disabled':'')+'><b>'+a[0]+'</b><small>'+a[1]+'</small><span>'+describe(a[2])+'</span></button>').join('')+'</div>')+'</div><div class="panel"><div class="tag">White House situation report</div><h2 style="margin-top:8px">Latest developments</h2>'+news()+(s.pending!==null?'<button class="primary" onclick="tab(\'congress\')">Review bill on your desk</button>':'')+adviserPanel()+'</div></div>'+section('Executive desk','Issue directives within executive authority')+actionCards(executive)}
function congress(){let pb=s.pending===null?'':'<div class="panel inbox"><div class="tag">Passed by Congress · Awaiting signature</div><h2>'+bills[s.pending][0]+'</h2><p>'+bills[s.pending][1]+'</p><p class="gold">'+describe(bills[s.pending][2])+'</p><div class="actions"><button class="primary" onclick="sign(true)">Sign into law</button><button onclick="sign(false)">Veto bill</button></div></div>';return section('Capitol Hill','Political capital: '+s.influence+'/100')+'<div class="grid"><div class="panel"><h2>House of Representatives</h2><div class="congressbar"><i class="party" style="width:'+s.house/435*100+'%"></i><i class="opposition" style="flex:1"></i></div><b>'+s.house+' coalition seats</b> · '+(435-s.house)+' opposition<p>218 votes typically needed for passage.</p></div><div class="panel"><h2>Senate</h2><div class="congressbar"><i class="party" style="width:'+s.senate+'%"></i><i class="opposition" style="flex:1"></i></div><b>'+s.senate+' coalition seats</b> · '+(100-s.senate)+' opposition<p>Rules and negotiations are simplified.</p></div></div>'+pb+section('Legislative agenda','Propose bills; Congress votes independently')+'<div class="actions">'+bills.map((b,i)=>'<div class="action"><div class="tag">'+(s.passed.includes(i)?'Enacted':s.vetoed.includes(i)?'Vetoed':'Legislation')+'</div><h3>'+b[0]+'</h3><p>'+b[1]+'</p><small class="gold">'+describe(b[2])+'</small><small class="muted">Estimated House support: '+Math.round(voteChance(b))+'%</small><button '+(s.pending!==null||s.ap<=0||s.ended||s.passed.includes(i)||s.vetoed.includes(i)||s.used.includes('bill'+i)?'disabled':'')+' onclick="introduce('+i+')">'+(s.passed.includes(i)?'Signed into law':s.vetoed.includes(i)?'Vetoed':'Introduce bill · 1 action')+'</button></div>').join('')+'</div>'}
function economy(){return section('Economic policy','Your budget approach: '+s.budget)+'<div class="grid"><div class="panel"><h2>Federal finances</h2><div class="budgetline"><span>Projected annual deficit</span><b class="gold">$'+s.deficit+'B</b></div><div class="budgetline"><span>Economic health</span><b>'+s.economy+'/100</b></div><div class="budgetline"><span>Political capital</span><b>'+s.influence+'/100</b></div><p>Spending increases the annual deficit estimate. Growth and trust affect your approval over time.</p></div><div class="panel"><h2>Budget proposal</h2><p>Choose a fiscal approach for the month. Congressional budget negotiations are abstracted in this simulation.</p><div class="choices">'+[['Investment','Expand public investment and services.','+95B deficit · +5 economy'],['Balanced','Target efficiencies while protecting programs.','−25B deficit · +2 trust'],['Austerity','Cut spending to reduce the deficit.','−100B deficit · −3 approval']].map(b=>'<button class="choice" '+(s.ap<=0||s.used.includes('budget')||s.ended?'disabled':'')+' onclick="budget(\''+b[0]+'\')"><b>'+b[0]+'</b><small>'+b[1]+'</small><span>'+b[2]+'</span></button>').join('')+'</div></div></div>'+section('Economic legislation','For major changes, work with Congress')+'<button onclick="tab(\'congress\')">View legislative agenda</button>'}
function cabinet(){
  const filled=s.cabinet.filter(Boolean).length;
  return section('Your cabinet',filled+' of '+departments.length+' positions filled')+'<div class="actions">'+departments.map((d,i)=>{
    const n=currentNominee(i),confirmed=Boolean(s.cabinet[i]),available=nominees[i].filter((_,j)=>!nomineeTried(i,j)).length;
    const details=n?profileIdentity(n)+profileDetails(n)+profileBenefits(n,false)+cabinetMemberDetails(i,n):confirmed?'<h3 style="color:var(--gold)">Previously confirmed official</h3><p style="flex:none">This appointment predates detailed cabinet profiles.</p><small class="good">40% monthly chance: '+esc(describe({[d[2]]:1}))+'</small>'+cabinetMemberDetails(i,null):'<p style="flex:none">An acting official is overseeing the department. Nominate a permanent cabinet member to gain their policy benefits.</p><small class="muted">'+available+' of '+nominees[i].length+' candidates available this month</small>';
    return '<div class="action" style="gap:12px"><div class="tag" style="color:'+(confirmed?'var(--good)':'var(--gold)')+'">'+(confirmed?'Confirmed by Senate':'Vacant · Acting official')+'</div><h3>'+d[0]+'</h3><p style="flex:none">'+d[1]+'</p><div class="line" style="width:100%;margin:3px 0"></div>'+details+(confirmed?'<button class="ghost" style="margin-top:auto;color:var(--bad);border-color:#75464e" onclick="dismissAsk('+i+')" '+(s.ended?'disabled':'')+'>Dismiss cabinet member</button>':'<button class="primary" style="margin-top:auto" onclick="chooseNominee('+i+')" '+(s.ended||available===0?'disabled':'')+'>'+(available===0?'New nominations next month':'Review candidates · Free')+'</button>')+'</div>'
  }).join('')+'</div>'
}
function record(){return section('Presidential archive','All decisions in your term')+'<div class="panel"><h2>Approval history</h2><div class="history" aria-label="Monthly approval history">'+s.approvalHistory.map(v=>'<div title="'+v+'%" style="height:'+v+'%"></div>').join('')+'</div><p>Starting 55% · Current '+s.approval+'%</p><div class="line"></div><h2>Official record</h2><p>'+s.passed.length+' bills signed · '+s.vetoed.length+' vetoes · '+s.cabinet.filter(Boolean).length+' confirmed cabinet secretaries</p>'+(s.record.length?'<table class="table"><thead><tr><th>Date</th><th>Action</th><th>Result</th></tr></thead><tbody>'+s.record.map(r=>'<tr><td>'+esc(r.date)+'</td><td>'+esc(r.title)+'</td><td>'+esc(r.detail)+'</td></tr>').join('')+'</tbody></table>':'<div class="empty">Your presidential decisions will appear here.</div>')+'</div>'}
function render(){document.getElementById('date').textContent=date();document.querySelectorAll('.nav').forEach(n=>n.classList.toggle('active',n.dataset.tab===active));let content={office,congress,economy,cabinet,world:()=>section('Situation Room','Diplomatic and national security decisions')+actionCards(worldActions),public:()=>section('Public affairs','Communicate and negotiate to maintain support')+actionCards(publicActions),record}[active]();document.getElementById('main').innerHTML='<div class="hero"><div><div class="label" style="color:var(--gold)">'+(s.ended?'Term complete':'The White House · Washington, D.C.')+'</div><h1>'+(s.ended?'Your presidential legacy':'Good morning, '+esc(s.name)+'.')+'</h1><p>'+(s.ended?'Review your record and start a new administration.':'The country is looking to you for leadership.')+'</p></div><div class="term"><div class="label">Term progress</div><strong>Month '+(s.month+1)+' / 48</strong><div class="track"><i style="width:'+((s.month+1)/48*100)+'%"></i></div><small>'+esc(s.party)+' administration · Year '+(1+Math.floor(s.month/12))+'</small></div></div><div class="stats">'+Object.keys(metrics).map(stat).join('')+'</div>'+content+'<div class="bottom"><div><div class="points">'+[0,1,2].map(i=>'<i class="dot '+(i>=s.ap?'used':'')+'"></i>').join('')+' <b>'+s.ap+' / 3 actions remaining</b></div><small class="muted">Your progress saves automatically in this browser.</small></div><button class="primary" onclick="'+(s.ended?'endModal()':'advance()')+'">'+(s.ended?'View term results':s.month===47?'Conclude term':'Advance month')+'</button></div>'}
function openModal(html){document.getElementById('modal').innerHTML=html;document.getElementById('modalwrap').classList.remove('hidden')}
function closeModal(){document.getElementById('modalwrap').classList.add('hidden')}
function newForm(){openModal('<div class="tag">Inauguration · January 2029</div><h2>Take the oath of office</h2><p>Lead the United States through a fictional four-year term. Your choices determine how the country fares and whether you win re-election.</p><label class="field">How should your staff address you?<input id="name" maxlength="35" value="President" autocomplete="off"></label><label class="field">Political affiliation<select id="party"><option>Independent</option><option>Democratic</option><option>Republican</option></select></label><button class="primary" style="width:100%" onclick="start()">Begin your presidency</button>')}
function start(){adviserResult=null;let n=document.getElementById('name').value.trim()||'President',p=document.getElementById('party').value;s=fresh(n,p);log('Inauguration','Sworn into office for a four-year term.');save();closeModal();tab('office')}
function resetAsk(){openModal('<h2>Start a new term?</h2><p>This will replace your current saved presidency.</p><div class="actions"><button onclick="closeModal()">Keep playing</button><button class="primary" onclick="newForm()">Start new game</button></div>')}
function help(){openModal('<div class="tag">Presidential handbook</div><h2>How to govern</h2><p>Every month you receive a new briefing and three actions. Respond to crises, issue executive orders, propose legislation, negotiate, appoint cabinet officials and conduct diplomacy.</p><ul><li>Congress independently votes on bills; sign or veto those that pass.</li><li>Choose from unique cabinet nominees, each with different benefits and confirmation chances. Nominations and dismissals do not use monthly actions. Dismissal costs 5 political capital and 1 public trust, and a replacement needs Senate confirmation.</li><li>Political capital improves your ability to get legislation passed.</li><li>At month 23, midterm elections alter your congressional coalition.</li><li>After 48 months, approval determines your simulated re-election result and your metrics determine your legacy score.</li></ul><p>This is a simplified fictional strategy game, not an exact model of U.S. laws or elections.</p><button class="primary" onclick="closeModal()">Return to office</button>')}
function endModal(){let score=Math.round(s.approval*.4+s.economy*.18+s.trust*.17+s.security*.12+s.diplomacy*.13);openModal('<div class="tag">Term concluded</div><h2>'+(s.approval>=50?'You won re-election!':'You lost re-election')+'</h2><p>Your final approval was '+s.approval+'%. Your legacy score:</p><div style="font:68px Georgia,serif;color:var(--gold)">'+score+'<span style="font-size:25px">/100</span></div><p>'+s.passed.length+' bills signed into law · '+s.cabinet.filter(Boolean).length+' cabinet secretaries confirmed.</p><div class="actions"><button onclick="closeModal();tab(\'record\')">Review record</button><button class="primary" onclick="newForm()">New presidency</button></div>')}
render();if(!localStorage.getItem(key))newForm();
