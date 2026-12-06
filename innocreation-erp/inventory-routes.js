const express = require('express');
const pool=require('./db');
const {createRawOilRouter}=require('./raw-oil-routes');
const {createFGRouter}=require('./fg-routes');
const groups = [
 {id:'finished-goods',name:'Finished Goods',subtitle:'ကုန်ချောပစ္စည်းများ',description:'ကုန်ချောစာရင်းနှင့် Warehouse လွှဲပြောင်းမှု',icon:'box',menus:[{id:'list',hidden:true,name:'Finished Goods List',description:'ကုန်ချောပစ္စည်းစာရင်း'},{id:'transfer',hidden:true,name:'New Transfer',description:'လွှဲပြောင်းရန် တောင်းခံခြင်း'},{id:'stock-transfer',name:'Stock Transfer',description:'ကုန်ချော လွှဲပြောင်းမှုစာရင်း'},{id:'transfers',name:'Supervisor Approval',description:'Supervisor နှင့် Accountant အတည်ပြုရန်'},{id:'transactions',name:'Transaction History',description:'အဝင်၊ အထွက်နှင့် လွှဲပြောင်းမှုမှတ်တမ်း'}]},
 {id:'raw-oil',name:'Raw Oil',subtitle:'ကုန်ကြမ်းဆီများ',description:'ကုန်ကြမ်းဆီစာရင်းနှင့် အဝင် / အထွက်',icon:'drop',menus:[{id:'summary',hidden:true,name:'Raw Oil Balance',description:'Warehouse အဝင်၊ အထွက်နှင့် လက်ကျန်'},{id:'transactions',name:'Raw Oil Transaction & Adjustment',description:'ဆီအဝင် / အထွက် မှတ်တမ်းအားလုံး'},{id:'adjustments',hidden:true,name:'Raw Oil Adjustment',description:'Supervisor နှင့် Accountant Approval'},{id:'in',hidden:true,name:'Raw Oil In',description:'ကုန်ကြမ်းဆီ အဝင်'},{id:'out',hidden:true,name:'Raw Oil Out',description:'ကုန်ကြမ်းဆီ အထွက်'}]},
 {id:'raw-materials',name:'Raw Materials',subtitle:'ကုန်ကြမ်းပစ္စည်းများ',description:'ကုန်ကြမ်းပစ္စည်း အဝင် / အထွက်',icon:'layers',menus:[{id:'stock-transfer',name:'Stock Transfer',description:'ကုန်ကြမ်းပစ္စည်း လွှဲပြောင်းခြင်း'},{id:'transactions',name:'Transaction History',description:'အဝင် / အထွက် မှတ်တမ်း'}]}
];
function renderInventory(req,res,group=null,page=null){if(!group)return res.redirect('/inventory/items');res.render('inventory',{user:req.session.user,groups,group,page});}
const router=express.Router();
router.use((req,res,next)=>req.session.user?next():res.redirect('/login'));
router.use('/configuration/pos-categories',require('./pos-categories').router({pool,groups}));
router.use('/configuration/warehouses',require('./warehouse-location').createWarehouseRouter({pool,groups}));
router.use('/receiving-grn',require('./receiving-grn-routes').createReceivingRouter({pool,groups}));
router.use('/scrap-management',require('./scrap-routes').createScrapRouter({pool,groups}));
router.use('/items',require('./inventory-items').createInventoryItemsRouter({pool,groups}));
router.use('/purchase-requests',require('./inventory-purchase-queue').createInventoryPurchaseQueue({pool,groups}));
router.use('/purchase-requests',require('./purchasing-routes').createPurchasingRouter({pool,scope:'inventory',base:'/inventory/purchase-requests'}));
router.use('/raw-materials',require('./raw-material-transfer-routes').router({pool,groups}));
router.use('/raw-materials',require('./raw-material-routes').createRawMaterialRouter({pool,groups}));
router.use(require('./stock-requisition-routes').createRequisitionRouter({pool,groups}));
router.use('/notifications',require('./approval-notifications').createNotificationRouter({pool}));
router.use('/raw-oil',createRawOilRouter({pool,groups}));
router.use('/finished-goods',createFGRouter({pool,groups}));
router.get('/',(req,res)=>renderInventory(req,res));
router.get('/:group/:page',(req,res)=>{const group=groups.find(g=>g.id===req.params.group);const page=group?.menus.find(m=>m.id===req.params.page);if(!page)return res.status(404).send('Inventory page not found');renderInventory(req,res,group,page);});
router.get('/:group',(req,res)=>{const group=groups.find(g=>g.id===req.params.group);if(!group)return res.status(404).send('Inventory category not found');renderInventory(req,res,group);});
module.exports={router,groups,renderInventory};
