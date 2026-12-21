import { db } from 'sdk';
import { eq, lt } from 'sdk/db';
import { orders } from '../schema.js';
// Safe reconciliation: expires stale quotes; never marks a payment successful without chain/provider proof.
export default async function(){
 const cutoff=Math.floor(Date.now()/1000)-900;
 const rows=await db.select().from(orders).where(eq(orders.status,'pending')).all();
 for(const o of rows){const expires=o.details?.quoteExpiresAt;if(expires&&expires<cutoff&&!o.paymentRef){await db.update(orders).set({status:'expired',updatedAt:Math.floor(Date.now()/1000)}).where(eq(orders.id,o.id)).run();}}
}
