// Pure functions: no network, no AI. Used by the page and by test.js.
function sentences(t){return t.split(/(?<=[.!?])\s+/).map(s=>s.trim()).filter(Boolean)}
function words(t){return (t.match(/[A-Za-z']+/g)||[])}
function syllables(w){w=w.toLowerCase().replace(/[^a-z]/g,'');if(!w)return 0;if(w.length<=3)return 1;
  w=w.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/,'').replace(/^y/,'');const m=w.match(/[aeiouy]{1,2}/g);return m?m.length:1}
function fleschKincaidGrade(t){const s=sentences(t).length,w=words(t);if(!s||!w.length)return 0;
  const syl=w.reduce((a,x)=>a+syllables(x),0);return +(0.39*(w.length/s)+11.8*(syl/w.length)-15.59).toFixed(1)}
function longSentences(t,max=20){return sentences(t).filter(s=>words(s).length>max)}
function hardWords(t,minSyl=3){const seen=new Set();return words(t).filter(w=>syllables(w)>=minSyl&&!seen.has(w.toLowerCase())&&seen.add(w.toLowerCase()))}
// Split a long sentence at commas/conjunctions into shorter lines (display only; wording is never changed).
function chunkSentence(s,max=12){const parts=s.split(/(?<=,|;|:)\s+|\s+(?=(?:and|but|because|which|while|although|so)\b)/i);
  const out=[];let cur='';for(const p of parts){if(cur&&words(cur+' '+p).length>max){out.push(cur);cur=p}else cur=cur?cur+' '+p:p}
  if(cur)out.push(cur);return out}
function syllableSplit(w){const m=w.match(/[^aeiouy]*[aeiouy]+(?:[^aeiouy]+$|[^aeiouy](?=[^aeiouy]))?|[^aeiouy]+$/gi);return m?m.join('·'):w}
if(typeof module!=='undefined')module.exports={sentences,words,syllables,fleschKincaidGrade,longSentences,hardWords,chunkSentence,syllableSplit};
