f=require('fs');
f.writeFileSync((i='/input/'+f.readdirSync('/input')).replace(/in/g,'out'),f.readFileSync(i,"utf8").replace(/.*\n/,'').replace(/(.)\1*/g,m=>m.length+m[0]))