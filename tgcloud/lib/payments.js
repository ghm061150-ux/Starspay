import { api, db } from 'sdk';
import { eq } from 'sdk/db';
import { orders } from '../schema.js';
import { now } from './core.js';

// Telegram digital-goods invoices must use XTR (Telegram Stars).
export async function sendStarsInvoice(chatId, order, amount, title, description) {
  const units = Math.trunc(Number(amount));
  if (!Number.isSafeInteger(units) || units < 1) throw new Error('Invoice amount must be a positive integer in XTR.');
  const payload = `starspay:${order.code}`;
  return api.sendInvoice({
    chat_id: Number(chatId),
    title: String(title).slice(0, 32),
    description: String(description).slice(0, 255),
    payload,
    provider_token: '',
    currency: 'XTR',
    prices: [{ label: String(title).slice(0, 32), amount: units }],
    start_parameter: `pay_${order.code.toLowerCase()}`,
  });
}

export async function handlePreCheckout(query) {
  const payload = String(query.invoice_payload || '');
  const code = payload.startsWith('starspay:') ? payload.slice(9) : '';
  const order = code ? await db.select().from(orders).where(eq(orders.code, code)).get() : null;
  let ok = Boolean(order && Number(order.userId) === Number(query.from?.id) && order.status === 'pending' &&
    query.currency === 'XTR' && Number(query.total_amount) === Number(order.details?.invoiceAmount) &&
    (!order.details?.quoteExpiresAt || Number(order.details.quoteExpiresAt) >= now()));
  let error = 'این فاکتور معتبر نیست یا منقضی شده است. لطفاً سفارش جدید ثبت کنید.';
  if (ok) {
    await api.answerPreCheckoutQuery({ pre_checkout_query_id: query.id, ok: true });
    return;
  }
  await api.answerPreCheckoutQuery({ pre_checkout_query_id: query.id, ok: false, error_message: error });
}

export async function handleSuccessfulPayment(message) {
  const payment = message?.successful_payment;
  if (!payment) return false;
  const payload = String(payment.invoice_payload || '');
  const code = payload.startsWith('starspay:') ? payload.slice(9) : '';
  if (!code || payment.currency !== 'XTR') return true;
  const order = await db.select().from(orders).where(eq(orders.code, code)).get();
  if (!order || Number(order.userId) !== Number(message.from?.id)) return true;
  if (order.status === 'paid' || order.status === 'completed') return true;
  if (order.status !== 'pending' || Number(payment.total_amount) !== Number(order.details?.invoiceAmount)) return true;
  const charge = String(payment.telegram_payment_charge_id || '');
  const duplicate = charge ? await db.select().from(orders).where(eq(orders.paymentRef, charge)).get() : null;
  if (duplicate) return true;
  if (!charge) return true;
  await db.update(orders).set({
    status: 'paid', paymentMethod: 'telegram_stars', paymentRef: charge,
    updatedAt: now(), details: { ...(order.details || {}), paidAt: now(), currency: 'XTR', totalAmount: payment.total_amount, providerPaymentChargeId: payment.provider_payment_charge_id || null },
  }).where(eq(orders.id, order.id)).run();
  return true;
}
