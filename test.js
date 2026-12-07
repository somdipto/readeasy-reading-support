const r=require('./readability.js');let f=0;const eq=(a,b,m)=>{if(JSON.stringify(a)!==JSON.stringify(b)){console.log('FAIL',m,a,b);f++}};
eq(r.sentences('Hi there. How are you? Fine!').length,3,'sentences');
eq(r.syllables('cat'),1,'cat');eq(r.syllables('education'),4,'education');eq(r.syllables('table'),2,'table');
eq(r.fleschKincaidGrade('The cat sat on the mat.')<2,true,'easy text low grade');
eq(r.fleschKincaidGrade('Photosynthesis demonstrates extraordinary biochemical complexity throughout vegetation.')>12,true,'hard text high grade');
eq(r.hardWords('The photosynthesis process is important').includes('photosynthesis'),true,'hard word');
eq(r.chunkSentence('The mitochondria produce energy for the cell, and they also help control growth because they store calcium.',8).length>=2,true,'chunk');
eq(r.chunkSentence('Short one.').join(' '),'Short one.','no change to short');
console.log(f?f+' failed':'all tests passed');process.exit(f?1:0)
