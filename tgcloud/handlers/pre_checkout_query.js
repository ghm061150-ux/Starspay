import { api } from 'sdk';
import { handlePreCheckout } from '../lib/payments.js';
export default async function(query) {
  if (!query?.id) return;
  try { await handlePreCheckout(query); }
  catch (error) {
    console.error('pre_checkout_query failed', error);
    try { await api.answerPreCheckoutQuery({pre_checkout_query_id:query.id,ok:false,error_message:'در حال حاضر امکان تأیید پرداخت وجود ندارد. دوباره تلاش کنید.'}); } catch {}
  }
};
