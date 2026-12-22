const sample={source:{Language:'Urdu',Reference:'TX-184',Transcript:'CHAT-82',Escalation:'Requested'},draft:{Language:'English',Reference:'',Transcript:'',Escalation:'Requested'}};
function analyze({source,draft},step){
 const rows=['Language','Reference','Transcript','Escalation'].map(k=>{
  const a=source[k],b=(step>=2&&['Language','Reference'].includes(k)||step>=3&&k==='Transcript')?a:draft[k];
  return [k,a||'—',b||'—',!step?'Unchecked':!a?'No source':!b?'Missing':a===b?'Match':'Mismatch'];
 });
 const n=rows.filter(r=>r[3]==='Match').length;
 return [step?n+' / 4 match':'Draft','Keep the original request, case reference and transcript together. '+(n===4?'Ready for review.':'Verify context before transfer.'),rows];
}
function valid(d){return !!(d&&JSON.stringify(d).length<50000&&['source','draft'].every(k=>d[k]&&Object.keys(sample.source).every(f=>typeof d[k][f]==='string')))}
if(typeof module!=="undefined")module.exports={sample,analyze,valid};
