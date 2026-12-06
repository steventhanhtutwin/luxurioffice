'use strict';
const fs=require('fs'),path=require('path');
for(const [file,cls] of [['views/warehouse-location.ejs','wl-heading-icon'],['views/pos-categories.ejs','posc-icon']]){
 const target=path.join(__dirname,file);
 if(!fs.existsSync(target))throw new Error('Missing '+file+'. Run this script from your application folder.');
 const old=fs.readFileSync(target,'utf8');
 const pattern=new RegExp('<span\\b[^>]*class="'+cls+'"[^>]*>[\\s\\S]*?<\\/span>','g');
 const next=old.replace(pattern,'');
 if(next===old){console.log('Already updated: '+file);continue;}
 fs.copyFileSync(target,target+'.before-heading-icons-'+Date.now()+'.bak');
 fs.writeFileSync(target,next);console.log('Updated: '+file);
}
