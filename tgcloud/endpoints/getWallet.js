import { db, EndpointError } from 'sdk';
import { eq } from 'sdk/db';
import { wallets } from '../schema.js';
export default async function(_input, ctx) {
  const userId = Number(ctx.initData?.user?.id);
  if (!Number.isSafeInteger(userId) || userId <= 0) throw new EndpointError('کاربر تلگرام معتبر نیست.');
  const row = await db.select().from(wallets).where(eq(wallets.userId,userId)).get();
  return { connected:Boolean(row?.walletAddress), address:row?.walletAddress || null, chain:row?.walletChain || null };
}
