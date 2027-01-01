// Pure local model. No network, storage or personal data.
export const areas=["admin","finance","sales","operations","production","service"];
export const systems=["spreadsheet","email","m365","erp","multiple","other"];
export const frequency=["daily","weekly","monthly","irregular"];
export const priorities=["time","errors","capacity","traceability"];
export const reviews=["always","exceptions","unknown"];
export const questions={area:areas,system:systems,frequency,priority:priorities,review:reviews};
export const defaultDiagnostic=()=>({area:"",system:"",frequency:"",priority:"",review:""});
export const defaultEstimate=()=>({mode:"team",volume:120,people:1,current:15,low:12,base:9,high:6,cost:""});
export const publicEmail="daniellosada17@gmail.com";
const decimal=(v)=>typeof v==="number"?v:typeof v==="string"&&v.trim()!==""?Number(v):NaN;
function read(v,min,max,integer=false){
 const n=decimal(v);
 return Number.isFinite(n)&&n>=min&&n<=max&&(!integer||Number.isInteger(n))?n:null;
}
export function calculateOpportunity(input){
 const mode=input?.mode;
 if(!["team","person"].includes(mode))return {ok:false,error:"mode"};
 const volume=read(input.volume,0,1000000,true),people=mode==="person"?read(input.people,1,1000,true):1,current=read(input.current,0.1,1440),
 low=read(input.low,0,1440),base=read(input.base,0,1440),high=read(input.high,0,1440),costBlank=input.cost===""||input.cost==null,cost=costBlank?null:read(input.cost,0,10000000);
 if(volume===null||people===null||current===null||low===null||base===null||high===null||(!costBlank&&cost===null))return {ok:false,error:"inputs"};
 if(!(low>=base&&base>=high))return {ok:false,error:"scenarios"};
 const teamVolume=volume*people;
 if(teamVolume>1000000)return {ok:false,error:"inputs"};
 const currentHours=teamVolume*current/60;
 const scenarios={};
 for(const [key,minutes] of Object.entries({low,base,high})){
  const revisedHours=teamVolume*minutes/60,capacityHours=currentHours-revisedHours;
  scenarios[key]={minutes,revisedHours,capacityHours,percent:(current-minutes)/current*100,value:cost===null?null:capacityHours*cost};
 }
 return {ok:true,teamVolume,currentHours,currentValue:cost===null?null:currentHours*cost,scenarios,cost,mode,people};
}
export function diagnose(answers){
 if(!answers||Object.entries(questions).some(([k,values])=>!values.includes(answers[k])))return null;
 // Match by business process. Review requirements affect suggested next step, not a probability score.
 return {area:answers.area,system:answers.system,frequency:answers.frequency,priority:answers.priority,review:answers.review,next:answers.review==="unknown"||answers.frequency==="irregular"?"map":"pilot"};
}
export function draftLink(subject,body,{confirmed=false}={}){
 // Not a transport; only a draft URI for user-initiated interaction. No fields can override destination.
 if(!confirmed||typeof subject!=="string"||typeof body!=="string"||!subject.trim()||!body.trim())return null;
 if(subject.length>150||body.length>3500||/[\r\n]/.test(subject))return null;
 return "mailto:"+publicEmail+"?subject="+encodeURIComponent(subject)+"&body="+encodeURIComponent(body);
}
// Two explicit gates: default/preview Vite mode cannot activate commercial solicitation.
export function commercialMode(env={}){return env.MODE==="commercial"&&env.VITE_COMMERCIAL_MODE==="true";}
// V7 guides are published and verified. Explicit false is a rollback switch.
export function docsReady(env={}){return env.VITE_SUITE_DOCS_READY!=="false";}
export const docsBase="https://portfolio-fullstack-ia.vercel.app/lab/documentacion/";
export const documentationSlugs=["campo","guardia","conteo","norte","abasto","crm","reconix","caja","orbita","ruta","piloto-empresarial"];
export function documentationLink(slug){return documentationSlugs.includes(slug)?docsBase+slug+".html":null;}
export const personalOrigin="https://portfolio-daniellosada.vercel.app";
export function siteOrigin(env={}){
 if(!commercialMode(env))return personalOrigin;
 const s=env.VITE_SITE_ORIGIN;
 if(typeof s!=="string"||!/^https:\/\/[A-Za-z0-9.-]+(?::\d+)?$/.test(s))return null;
 try{
  const u=new URL(s),h=u.hostname.toLowerCase();
  // Only explicitly configured public HTTPS hostnames; reject local/IP and Vercel.
  if(!/^[a-z0-9-]+(?:\.[a-z0-9-]+)+$/.test(h)||/^\d+(?:\.\d+)+$/.test(h)||!/[a-z]/.test(h.split(".").at(-1))||
     h==="vercel.app"||h.endsWith(".vercel.app")||/\.(?:local|localhost|internal|test|invalid)$/.test(h))return null;
  return u.origin;
 }catch{return null;}
}

export function buildSummary({copy,answers,estimate,includeEstimate=false,commercial=false,format=String}){
 const lines=commercial?[copy.draftIntro,copy.draftSummary]:[copy.draftSummary];
 const chosen=diagnose(answers);
 if(chosen){
   lines.push(...Object.keys(questions).map(k=>copy.questionLabels[k]+": "+copy.options[k][chosen[k]]),
    copy.recommendation+": "+copy.diagnosticNext[chosen.next]);
 }else lines.push(copy.genericDraft);
 if(includeEstimate){
   const r=calculateOpportunity(estimate);
   if(r.ok){
    lines.push(copy.draftEstimate.replace("{volume}",format(r.teamVolume)).replace("{current}",format(r.currentHours)).replace("{base}",format(r.scenarios.base.capacityHours)));
    lines.push(copy.current+": "+format(estimate.current),...["low","base","high"].map(k=>copy[k]+": "+format(r.scenarios[k].minutes)));
   }
 }
 return lines.join("\n");
}
