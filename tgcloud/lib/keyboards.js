import { t } from './i18n.js';
export const inline = rows => ({inline_keyboard:rows});
export const backRow = lang => [{text:t(lang,'back'),callback_data:'nav:back'},{text:t(lang,'home'),callback_data:'nav:home'}];
export function recipientKeyboard(lang){ return inline([[{text:t(lang,'self'),callback_data:'buy:self'},{text:t(lang,'other'),callback_data:'buy:other'}],backRow(lang)]); }
export function amountKeyboard(lang,presets){ const rows=[]; for(let i=0;i<presets.length;i+=3) rows.push(presets.slice(i,i+3).map(n=>({text:String(n),callback_data:`amount:${n}`}))); rows.push([{text:'✍️ مقدار دلخواه',callback_data:'amount:custom'}]); rows.push(backRow(lang)); return inline(rows); }
export function paymentKeyboard(lang){ return inline([[{text:t(lang,'buy'),callback_data:'pay:credit'}],[{text:t(lang,'payTon'),callback_data:'pay:ton'}],backRow(lang)]); }
export const adminKeyboard = () => inline([[{text:'👥 کاربران',callback_data:'adm:users'},{text:'📦 سفارش‌ها',callback_data:'adm:orders'}],[{text:'💰 امور مالی',callback_data:'adm:finance'},{text:'⚙️ سرویس‌ها',callback_data:'adm:services'}],[{text:'📊 گزارش‌ها',callback_data:'adm:reports'},{text:'🧩 تنظیمات',callback_data:'adm:settings'}],[{text:'📚 راهنمای دستورات',callback_data:'adm:help'}]]);
