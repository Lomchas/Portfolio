import {spawnSync} from "node:child_process";
import {readFileSync,writeFileSync,rmSync} from "node:fs";
import {siteOrigin} from "../src/components/views/ai-integrations/opportunity.js";
if(process.env.VERCEL)throw Error("Commercial build is not permitted on Vercel in this project.");
const env={...process.env,VITE_COMMERCIAL_MODE:"true"};
const args=["node_modules/vite/bin/vite.js","build","--mode","commercial","--outDir","dist-commercial"];
const run=spawnSync(process.execPath,args,{stdio:"inherit",env});
if(run.status!==0)process.exit(run.status??1);
const origin=siteOrigin({...env,MODE:"commercial"});
const folder="dist-commercial/";
let html=readFileSync(folder+"index.html","utf8");
const old="https://portfolio-daniellosada.vercel.app";
if(origin){
 html=html.replaceAll(old,origin);
 for(const name of ["robots.txt","sitemap.xml"])writeFileSync(folder+name,readFileSync(folder+name,"utf8").replaceAll(old,origin));
}else{
 // A candidate without a verified commercial origin must not claim the Vercel domain.
 html=html.replace(/\s*<link rel="canonical"[^>]*\/>/g,"").replace(/\s*<meta property="og:url"[^>]*\/>/g,"")
 .replace(/\s*"url": "https:\/\/portfolio-daniellosada\.vercel\.app\/",/g,"");
 writeFileSync(folder+"robots.txt","User-agent: *\nDisallow: /\n");
 rmSync(folder+"sitemap.xml",{force:true});
}
writeFileSync(folder+"index.html",html);
console.log("Commercial build ready at dist-commercial; no deployment performed. Origin: "+(origin||"unverified, canonical omitted"));
