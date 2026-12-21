import { db, api } from 'sdk';
import { eq, gt } from 'sdk/db';
import { orders, users } from '../schema.js';
import { CONFIG } from '../lib/config.js';
import { setting, money } from '../lib/core.js';

export default async function(){
 if(!CONFIG.MANAGEMENT_CHAT_ID)return;
 const now=Math.floor(Date.now()/1000), start=now-3600, dayStart=now-(now%86400);
 const recent=await db.select().from(orders).where(gt(orders.createdAt,start)).all();
 const today=await db.select().from(orders).where(gt(orders.createdAt,dayStart)).all();
 const count=(arr,s)=>arr.filter(o=>o.status===s).length;
 const completed=recent.filter(o=>o.status==='completed');
 const volumeXtr=completed.filter(o=>o.currency==='XTR').reduce((s,o)=>s+Number(o.total||0),0);
 const volumeTon=completed.filter(o=>o.currency==='TON').reduce((s,o)=>s+Number(o.total||0),0);
 const newUsers=await db.$count(users,gt(users.createdAt,start));
 const flags={bot:await setting('service:bot',true),stars:await setting('service:stars',true),premium:await setting('service:premium',true),sell:await setting('service:sell',true),deposit:await setting('service:deposit',true),withdraw:await setting('service:withdraw',true)};
 const text=`📊 Starspay • گزارش ساعتی\n\nسفارش‌های ساعت اخیر: ${recent.length}\n✅ تکمیل: ${count(recent,'completed')}\n⏳ در انتظار: ${count(recent,'pending')}\n❌ ناموفق: ${count(recent,'failed')}\nفاکتورهای تکمیل‌شده: ${volumeXtr} ⭐ XTR\nتسویه‌های ثبت‌شده: ${money(volumeTon)} TON\nکاربران جدید: ${newUsers}\n\n📅 امروز\nسفارش‌ها: ${today.length}\nتکمیل: ${count(today,'completed')}\nدر انتظار: ${count(today,'pending')}\n\nسرویس‌ها:\n${Object.entries(flags).map(([k,v])=>`${v?'🟢':'🔴'} ${k}`).join('\n')}\n\n⚠️ هزینه تأمین‌کننده و سود خالص تا اتصال provider محاسبه نمی‌شود.`;
 await api.sendMessage({chat_id:CONFIG.MANAGEMENT_CHAT_ID,text});
}
