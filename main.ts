s=require('fs');[a]=s.globSync('/input/*')
s.writeFileSync(a.replace(/in/g,'out'),s.readFileSync(a,'utf8').replace(/\d+\n|(\w)\1*/g,(s,c)=>c?s.length+c:''))