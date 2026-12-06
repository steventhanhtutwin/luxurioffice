'use strict';
const fs=require('fs'),path=require('path');
const file=path.join(__dirname,'views/inventory-item-detail.ejs');
const old=fs.readFileSync(file,'utf8');
const start=old.indexOf('<label for="iid-category">Category</label>');
if(start<0){if(old.includes('name="category"')&&!old.includes('id="iid-category"')){console.log('Already updated.');process.exit(0);}throw new Error('Pricing Category field not found. No changes made.');}
const end=old.indexOf('</select>',start);if(end<0)throw new Error('Category field is incomplete. No changes made.');
const next=old.slice(0,start)+'<input type="hidden" name="category" value="<%= String(val(\'category\',settings.general_category||item.type_id)) %>">'+old.slice(end+9);
fs.copyFileSync(file,file+'.before-remove-pricing-category-'+Date.now()+'.bak');fs.writeFileSync(file,next);console.log('Removed Pricing & Taxes Category field. Unit unchanged.');
