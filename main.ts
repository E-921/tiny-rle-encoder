s=require('fs');[b]=s.globSync('/input/*')
s.writeFileSync(b.replace(/in/g,'out'),s.readFileSync(b,'utf8').replace(/\d+\n|(\w)\1*/g,(s,c)=>c?s.length+c:''))