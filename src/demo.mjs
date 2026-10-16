import { evaluateStrategy, previousBarMomentum } from './market-lab.mjs';
const bars = [100,102,101,104,103,106,105].map((close,i)=>({timestamp:new Date(Date.UTC(2025,0,i+1)).toISOString(),close}));
console.log(JSON.stringify(evaluateStrategy(bars,{signal:previousBarMomentum}),null,2));
