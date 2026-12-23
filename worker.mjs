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

const json=(body,status=200)=>Response.json(body,{status,headers:{"Cache-Control":"no-store","X-Content-Type-Options":"nosniff"}});
const bounds={month:[0,47],issue:[0,issues.length-1],approval:[0,100],economy:[0,100],security:[0,100],trust:[0,100],diplomacy:[0,100],deficit:[-500,3000],influence:[0,100],house:[0,435],senate:[0,100]};
export default {
 async fetch(request,env){
   const url=new URL(request.url);
   if(url.pathname!=="/api/adviser"){
     if(url.pathname.startsWith("/api/"))return json({error:"Not found"},404);
     return env.ASSETS.fetch(request);
   }
   if(request.method!=="POST")return json({error:"Method not allowed"},405);
   const origin=request.headers.get("Origin");
   if(origin!==url.origin)return json({error:"Forbidden"},403);
   const apiKey=env["Gemini-API-Key"]||env.GEMINI_API_KEY;
   if(!apiKey)return json({error:"Adviser unavailable"},503);
   if(!request.headers.get("Content-Type")?.toLowerCase().startsWith("application/json"))return json({error:"JSON required"},415);
   if(Number(request.headers.get("Content-Length"))>2048)return json({error:"Request too large"},413);
   let data;
   try{
     if(!request.body)return json({error:"Missing body"},400);
     const reader=request.body.getReader();let size=0;const chunks=[];
     while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>2048){await reader.cancel();return json({error:"Request too large"},413);}chunks.push(value);}
     const bytes=new Uint8Array(size);let offset=0;for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.byteLength;}
     data=JSON.parse(new TextDecoder().decode(bytes));
   }catch{return json({error:"Invalid request"},400);}
   if(!data||typeof data!=="object"||Array.isArray(data))return json({error:"Invalid request"},400);
   const state={};
   for(const [key,[min,max]] of Object.entries(bounds)){
     if(!Number.isInteger(data[key])||data[key]<min||data[key]>max)return json({error:"Invalid game state"},400);
     state[key]=data[key];
   }
   try {
     const ip=request.headers.get("CF-Connecting-IP")||"unknown";
     const individual=await env.ADVISER_RATE.limit({key:ip});
     if(!individual.success)return json({error:"Adviser busy"},429);
     const overall=await env.ADVISER_SHARED_RATE.limit({key:"adviser"});
     if(!overall.success)return json({error:"Adviser busy"},429);
     const [topic,title,description,options]=issues[state.issue];
     const prompt="You are the nonpartisan chief of staff in a fictional US presidential strategy game. Give a brief tactical assessment (under 100 words) of the choices and their tradeoffs based only on the supplied simulation data. Mention at least one drawback. Do not provide real-world political targeting advice or claim events are real. Do not introduce new game mechanics. Do not carry out an action. Plain text, no markdown.\n"+JSON.stringify({state,briefing:{topic,title,description,options:options.map(o=>({title:o[0],description:o[1],effects:o[2]}))}});
     const model=env.GEMINI_MODEL||"gemini-3.1-flash-lite";
     if(!/^gemini-[a-z0-9.-]+$/.test(model))return json({error:"Adviser unavailable"},503);
     const result=await fetch("https://generativelanguage.googleapis.com/v1beta/models/"+model+":generateContent",{
       method:"POST",headers:{"Content-Type":"application/json","x-goog-api-key":apiKey},
       body:JSON.stringify({contents:[{parts:[{text:prompt}]}],generationConfig:{temperature:0.5,maxOutputTokens:512}}),
       signal:AbortSignal.timeout(12000)
     });
     if(!result.ok)return json({error:"Adviser unavailable"},result.status===429?429:503);
     const response=await result.json();
     const advice=response.candidates?.[0]?.content?.parts?.filter(p=>!p.thought&&typeof p.text==="string").map(p=>p.text).join("\n").trim();
     if(!advice)return json({error:"Adviser unavailable"},503);
     return json({advice:advice.slice(0,1500)});
   }catch{return json({error:"Adviser unavailable"},503);}
 }
};
