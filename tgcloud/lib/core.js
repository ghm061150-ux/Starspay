import { db, api } from 'sdk';
import { eq, desc, and } from 'sdk/db';
import { users, wallets, states, settings, orders, ledger, audit, referrals } from '../schema.js';
import { CONFIG } from './config.js';
import { t } from './i18n.js';

export const now = () => Math.floor(Date.now()/1000);
export const code = () => 'SP' + now().toString().slice(-6) + Math.floor(Math.random()*9000+1000);
export const money = n => Number(n || 0).toFixed(3).replace(/\.000$/,'');
export const isOwner = id => CONFIG.OWNER_IDS.includes(Number(id)) || (CONFIG.DEVELOPER_IDS || []).includes(Number(id));
export const roleOf = id => CONFIG.OWNER_IDS.includes(Number(id)) ? 'owner' : ((CONFIG.DEVELOPER_IDS || []).includes(Number(id)) ? 'developer' : 'user');
export async function getUser(id){ return db.select().from(users).where(eq(users.tgId,Number(id))).get(); }
export async function ensureUser(from, startParam='') {
  let u = await getUser(from.id);
  if (!u) {
    const refCode = 'u' + from.id.toString(36);
    let inviter = null;
    if (startParam && startParam.startsWith('ref_')) { const codeValue = startParam.slice(4); const refUser = await db.select().from(users).where(eq(users.referralCode,codeValue)).get(); if (refUser && refUser.tgId !== from.id) inviter = refUser.tgId; }
    await db.insert(users).values({tgId:Number(from.id),username:from.username || null,firstName:from.first_name || '',lastName:from.last_name || '',lang:CONFIG.DEFAULT_LANG,role:roleOf(from.id),status:'active',referralCode:refCode,referredBy:inviter}).run();
    await db.insert(wallets).values({userId:Number(from.id),credit:0,tonBalance:0}).run();
    if (inviter) { await db.insert(referrals).values({inviterId:inviter,inviteeId:Number(from.id),reward:CONFIG.REFERRAL_REWARD,status:'pending'}).run(); }
    u = await getUser(from.id);
  } else {
    await db.update(users).set({username:from.username || null,firstName:from.first_name || '',lastName:from.last_name || '',updatedAt:now()}).where(eq(users.tgId,Number(from.id))).run();
  }
  return u;
}
export async function langOf(id){ const u=await getUser(id); return u?.lang || CONFIG.DEFAULT_LANG; }
export async function send(chatId,text,reply_markup){ return api.sendMessage({chat_id:chatId,text, ...(reply_markup?{reply_markup}:{})}); }
export async function setState(id,state,data={}) { await db.insert(states).values({userId:Number(id),state,data,updatedAt:now()}).onConflictDoUpdate({target:states.userId,set:{state,data,updatedAt:now()}}).run(); }
export async function getState(id){ return db.select().from(states).where(eq(states.userId,Number(id))).get(); }
export async function clearState(id){ await db.delete(states).where(eq(states.userId,Number(id))).run(); }
export async function setting(key, fallback=null){ const row=await db.select().from(settings).where(eq(settings.key,key)).get(); return row ? row.value : fallback; }
export async function setSetting(key,value){ await db.insert(settings).values({key,value,updatedAt:now()}).onConflictDoUpdate({target:settings.key,set:{value,updatedAt:now()}}).run(); }
export async function auditLog(actorId,action,target=null,details={}){ await db.insert(audit).values({actorId:Number(actorId),action,target:target?String(target):null,details,createdAt:now()}).run(); }
export async function mainMenu(chatId,userId){
 const lang=await langOf(userId); const rows=[[t(lang,'buyStars'),t(lang,'buyPremium')],[t(lang,'sellStars'),t(lang,'wallet')],[t(lang,'history'),t(lang,'referrals')],[t(lang,'support'),t(lang,'settings')]];
 await send(chatId,t(lang,'welcome'),{keyboard:rows.map(r=>r.map(text=>({text}))),resize_keyboard:true});
}
export async function adminMenu(chatId,lang='fa'){
 await send(chatId,'🛡️ Starspay • مرکز مدیریت\nبخش موردنظر را انتخاب کنید:',{inline_keyboard:[
 [{text:'👥 کاربران',callback_data:'adm:users'},{text:'📦 سفارش‌ها',callback_data:'adm:orders'}],
 [{text:'💰 امور مالی',callback_data:'adm:finance'},{text:'⚙️ سرویس‌ها',callback_data:'adm:services'}],
 [{text:'💲 قیمت‌گذاری',callback_data:'adm:pricing'},{text:'🎟️ کوپن‌ها',callback_data:'adm:coupons'}],
 [{text:'📊 گزارش‌ها',callback_data:'adm:reports'},{text:'🧾 رویدادهای امنیتی',callback_data:'adm:audit'}],
 [{text:'🔧 تنظیمات',callback_data:'adm:settings'},{text:'📚 راهنما',callback_data:'adm:help'}],
 [{text:'🏠 منوی کاربر',callback_data:'nav:home'}]
 ]});
}
export async function createOrder({userId,service,direction='buy',quantity,recipient=null,walletAddress=null,total=0,fee=0,currency='TON',details={}}){
 const c=code(); await db.insert(orders).values({code:c,userId:Number(userId),service,direction,quantity,recipient,walletAddress,total,fee,currency,status:'pending',details,createdAt:now(),updatedAt:now()}).run();
 return db.select().from(orders).where(eq(orders.code,c)).get();
}
export async function notifyManagement(text){ if(CONFIG.MANAGEMENT_CHAT_ID) { try { await send(CONFIG.MANAGEMENT_CHAT_ID,text); } catch(e){ console.error('management notify failed',e); } } }
export async function setOrderStatus(order,status,actorId=null,note=''){
 await db.update(orders).set({status,updatedAt:now(),details:{...(order.details||{}),statusNote:note}}).where(eq(orders.id,order.id)).run();
 if(actorId) await auditLog(actorId,'order_status',order.code,{status,note});
}
