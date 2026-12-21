import { db, api, InputFile } from 'sdk';
import { users, wallets, ledger, orders, settings, referrals, audit } from '../schema.js';
import { CONFIG } from '../lib/config.js';
// Sends a private, timestamped JSON snapshot to the configured private channel.
// Keep that channel private and restrict membership to trusted owners only.
export default async function(){
  if(!CONFIG.BACKUP_CHAT_ID)return;
  const snapshot={
    product:'Starspay', schema:1, createdAt:new Date().toISOString(),
    users:await db.select().from(users).all(),
    wallets:await db.select().from(wallets).all(),
    ledger:await db.select().from(ledger).all(),
    orders:await db.select().from(orders).all(),
    settings:await db.select().from(settings).all(),
    referrals:await db.select().from(referrals).all(),
    audit:await db.select().from(audit).all(),
  };
  const bytes=new TextEncoder().encode(JSON.stringify(snapshot,null,2));
  const filename=`starspay-backup-${Math.floor(Date.now()/1000)}.json`;
  await api.sendDocument({chat_id:CONFIG.BACKUP_CHAT_ID,document:new InputFile(bytes,filename,{type:'application/json'}),caption:'🔐 Starspay • نسخه پشتیبان خودکار'});
}
