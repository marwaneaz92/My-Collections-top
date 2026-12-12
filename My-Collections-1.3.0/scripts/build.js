const fs=require('fs');fs.rmSync('www',{recursive:true,force:true});fs.mkdirSync('www',{recursive:true});
for(const f of['index.html','styles.css','app.js','manifest.json','service-worker.js'])fs.copyFileSync(f,'www/'+f);fs.cpSync('assets','www/assets',{recursive:true});console.log('built www/');
