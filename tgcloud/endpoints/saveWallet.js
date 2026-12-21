import { db, EndpointError } from 'sdk';
import { eq } from 'sdk/db';
import { wallets } from '../schema.js';
import { now } from '../lib/core.js';

export default async function(input, ctx) {
  const userId = Number(ctx.initData?.user?.id);
  if (!Number.isSafeInteger(userId) || userId <= 0) throw new EndpointError('کاربر تلگرام معتبر نیست.');
  const address = String(input?.address || '').trim();
  if (!address) {
    await db.update(wallets).set({walletAddress:null,walletChain:null,walletConnectedAt:null,updatedAt:now()}).where(eq(wallets.userId,userId)).run();
    return { connected:false };
  }
  if (address.length < 40 || address.length > 70 || !/^[A-Za-z0-9_:=+\-]+$/.test(address)) throw new EndpointError('آدرس TON معتبر نیست.');
  const chain = String(input?.chain || '').slice(0,32);
  await db.insert(wallets).values({userId,credit:0,tonBalance:0,walletAddress:address,walletChain:chain,walletConnectedAt:now()})
    .onConflictDoUpdate({target:wallets.userId,set:{walletAddress:address,walletChain:chain,walletConnectedAt:now(),updatedAt:now()}}).run();
  return { connected:true, address, chain };
}
