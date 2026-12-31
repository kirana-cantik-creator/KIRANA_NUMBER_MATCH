(function(root){
const W=9;
function rng(seed){return()=>{seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function generate(seed,n){const r=rng(seed);return Array.from({length:n},()=>1+Math.floor(r()*9))}
function clearPath(c,i,j,step){for(let k=i+step;k<j;k+=step)if(c[k])return false;return true}
/* returns 0 = invalid, 2 = adjacent pair, 4 = distant pair */
function match(c,a,b){
  const i=Math.min(a,b),j=Math.max(a,b);
  if(i===j||!c[i]||!c[j]||(c[i]!==c[j]&&c[i]+c[j]!==10))return 0;
  const dr=Math.floor(j/W)-Math.floor(i/W),dc=j%W-i%W,steps=[1];
  if(dc===0)steps.push(W);
  if(dr===Math.abs(dc))steps.push(dc>0?W+1:W-1);
  const open=steps.filter(s=>clearPath(c,i,j,s));
  if(open.length)return open.includes(j-i)?2:4;
  return 0;
}
function findMove(c){for(let i=0;i<c.length;i++)if(c[i])for(let j=i+1;j<c.length;j++)if(match(c,i,j))return[i,j];return null}
function play(s,a,b){
  let p=match(s.c,a,b);if(!p)return 0;
  s.c[a]=s.c[b]=0;
  for(let r=Math.ceil(s.c.length/W)-1;r>=0;r--)if(s.c.slice(r*W,r*W+W).every(v=>!v)){s.c.splice(r*W,W);p+=10}
  if(!s.c.length)p+=150;
  s.score+=p;return p;
}
function addRow(s){if(s.adds<1)return false;s.c.push(...s.c.filter(Boolean));s.adds--;return true}
function shuffle(s,r=Math.random){if(s.mix<1)return false;const v=s.c.filter(Boolean);for(let i=v.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[v[i],v[j]]=[v[j],v[i]]}let k=0;s.c=s.c.map(x=>x?v[k++]:0);s.mix--;return true}
function newState(mode,level,date){
  let seed=Math.random()*1e9|0,n=36,adds=5;
  if(mode==='daily'){seed=+date.replace(/-/g,'');n=45}
  if(mode==='level'){seed=level*7919;n=Math.min(63,18+Math.floor(level/10));adds=level<200?5:level<400?4:3}
  if(mode==='expert'){n=54;adds=3}
  if(mode==='zen'||mode==='relax')adds=99;
  const mix=adds===99?99:mode==='expert'?1:3;
  return{t:180,c:generate(seed,n),score:0,adds,mix,level,date};
}
const api={match,findMove,play,addRow,shuffle,generate,newState};
if(typeof module!=='undefined')module.exports=api;else root.Game=api;
})(this);
