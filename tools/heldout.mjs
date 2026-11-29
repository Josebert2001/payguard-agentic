import { readFileSync } from "node:fs";
import { Engine } from "../js/engine.js";
const rows = readFileSync(new URL("./heldout_v1.csv", import.meta.url), "utf8").trim().split("\n").slice(1).map(l=>{const m=l.match(/^([^,]+),(".*?"|[^,]*),/);return {label:m[1],text:m[2].replace(/^"|"$/g,"")}});
let s=0,sf=0,ok=0,okn=0;
for (const r of rows){const res=Engine.screen(r.text,()=>0,[]); if(r.label==="safe"){okn++; if(res.verdict==="no_scam_signs") ok++;} else {s++; if(res.verdict!=="no_scam_signs") sf++;} console.log(r.label.padEnd(14),res.verdict.padEnd(14),res.score, res.reasons.map(x=>x.code).join(","));}
console.log(`scams flagged ${sf}/${s}, safe allowed ${ok}/${okn}`);
