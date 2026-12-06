'use strict';
const {fail,text}=require('./purchasing-values');
const tables={'finished-goods':'fg_items','raw-oil':'raw_oil_items','raw-materials':'purchase_materials','operational-supplies':'inventory_operational_supplies'};
function validate(value){const name=text(value,'Item Name',200);if(/[\u0000-\u001f\u007f]/.test(name))throw fail('Item Name must be a single line.');return name;}
async function rename(c,u,type,id,source,value){if(value===undefined)return;const table=tables[type];if(!table||!/^\d+$/.test(String(id)))throw fail('Item not found',404);const name=validate(value);if(name===source.name)return;await c.execute('UPDATE '+table+' SET name=? WHERE id=?',[name,id]);await require('./inventory-item-management').audit(c,type,id,'ITEM_RENAMED',{name:source.name},{name},u);}
module.exports={validate,rename};
