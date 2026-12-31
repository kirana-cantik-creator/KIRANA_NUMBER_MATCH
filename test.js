const a=require('assert'),G=require('./game.js');
const e=n=>Array(n).fill(0),put=(n,o)=>Object.assign(e(n),o);
a.equal(G.match([1,9],0,1),2);                      // bersebelahan
a.equal(G.match(put(18,{8:5,9:5}),8,9),2);          // sambung baris
a.equal(G.match(put(18,{0:3,9:7}),0,9),2);          // tegak
a.equal(G.match(put(18,{0:4,10:4}),0,10),2);        // diagonal
a.equal(G.match([2,5,2],0,2),0);                    // terhalang
a.equal(G.match([2,0,8],0,2),4);                    // berjauhan
a.equal(G.match([2,3],0,1),0);
const s={c:[1,9,5],score:0,adds:1,mix:1};
a.equal(G.play(s,0,1),2);G.addRow(s);a.deepEqual(s.c,[0,0,5,5]);
a.equal(G.play(s,2,3),162);a.deepEqual(s.c,[]);     // 2 + baris 10 + bersih 150
a.deepEqual(G.newState('daily',1,'2027-01-01').c,G.newState('daily',1,'2027-01-01').c);
for(let l=1;l<=1200;l++)a(G.newState('level',l).c.every(v=>v>0&&v<10));
console.log('Semua tes lulus');
