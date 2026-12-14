"use strict";
const vendors=[
  {name:"LeverTRM",ratings:[8.5,9,7.5,8,8.5,8],cost:35500,benefit:18000},
  {name:"Greenhouse",ratings:[8,8.25,7,8.5,8,8.5],cost:38000,benefit:7000},
  {name:"Workday Recruiting",ratings:[9,7,9.5,9,6,8.5],cost:60000,benefit:12000},
  {name:"SAP SuccessFactors",ratings:[8.5,6.5,9,8.5,6.5,8],cost:46000,benefit:9000}
];
const baseline=[30,20,20,15,10,5];
function rank(w){
  if(w.length!==baseline.length||w.some(n=>!Number.isFinite(n)||n<0||n>100))return [];
  const total=w.reduce((a,b)=>a+b,0);
  if(!total)return [];
  return vendors.map(v=>({...v,score:v.ratings.reduce((s,r,i)=>s+r*w[i],0)/total})).sort((a,b)=>b.score-a.score||a.name.localeCompare(b.name));
}
function finance(cost,benefit){
  if(![cost,benefit].every(v=>Number.isFinite(v)&&v>=0))return null;
  return {net:benefit-cost,roi:cost?(benefit-cost)/cost:null,gap:Math.max(0,cost-benefit)};
}
const api={rank,finance,baseline,vendors};
if(typeof module==="object"&&module.exports)module.exports=api;else globalThis.Connectifyr=api;
