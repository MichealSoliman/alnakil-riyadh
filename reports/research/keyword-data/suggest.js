const seeds = process.argv.slice(2).length ? process.argv.slice(2) : require("fs").readFileSync("seeds.txt","utf8").split("\n").map(s=>s.trim()).filter(Boolean);
const out = {};
(async()=>{
 for (const q of seeds){
  try{
   const r = await fetch("https://suggestqueries.google.com/complete/search?client=firefox&hl=ar&gl=sa&q="+encodeURIComponent(q),{headers:{"User-Agent":"Mozilla/5.0"}});
   const j = JSON.parse(await r.text());
   out[q]=j[1];
  }catch(e){ out[q]=["ERR "+e.message]; }
  await new Promise(r=>setTimeout(r,350));
 }
 require("fs").writeFileSync("suggest_out.json",JSON.stringify(out,null,1));
 for (const [k,v] of Object.entries(out)) console.log("## "+k+"\n  "+v.join(" | "));
})();
