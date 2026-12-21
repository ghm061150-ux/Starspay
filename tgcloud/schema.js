import { table, integer, text, real, boolean, json, index, sql } from 'sdk/db';

export const users = table('users', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  tgId: integer('tg_id').notNull().unique(),
  username: text('username'), firstName: text('first_name'), lastName: text('last_name'),
  lang: text('lang').notNull().default('fa'), role: text('role').notNull().default('user'),
  status: text('status').notNull().default('active'), vipLevel: integer('vip_level').notNull().default(0),
  referralCode: text('referral_code').notNull().unique(), referredBy: integer('referred_by'),
  createdAt: integer('created_at').notNull().default(sql`(unixepoch())`),
  updatedAt: integer('updated_at').notNull().default(sql`(unixepoch())`),
}, t => ({ tgIdx: index('idx_users_tg').on(t.tgId), refIdx: index('idx_users_ref').on(t.referralCode) }));

export const wallets = table('wallets', {
  id: integer('id').primaryKey({ autoIncrement: true }), userId: integer('user_id').notNull().unique(),
  credit: real('credit').notNull().default(0), tonBalance: real('ton_balance').notNull().default(0),
  walletAddress: text('wallet_address'), walletChain: text('wallet_chain'), walletConnectedAt: integer('wallet_connected_at'),
  updatedAt: integer('updated_at').notNull().default(sql`(unixepoch())`),
});

export const ledger = table('ledger', {
  id: integer('id').primaryKey({ autoIncrement: true }), userId: integer('user_id').notNull(),
  kind: text('kind').notNull(), asset: text('asset').notNull(), amount: real('amount').notNull(),
  balanceAfter: real('balance_after').notNull(), ref: text('ref'), note: text('note'),
  createdAt: integer('created_at').notNull().default(sql`(unixepoch())`),
}, t => ({ userIdx: index('idx_ledger_user').on(t.userId), refIdx: index('idx_ledger_ref').on(t.ref) }));

export const orders = table('orders', {
  id: integer('id').primaryKey({ autoIncrement: true }), code: text('code').notNull().unique(),
  userId: integer('user_id').notNull(), service: text('service').notNull(), direction: text('direction').notNull().default('buy'),
  quantity: integer('quantity').notNull(), recipient: text('recipient'), walletAddress: text('wallet_address'),
  unitPrice: real('unit_price').notNull().default(0), total: real('total').notNull().default(0), fee: real('fee').notNull().default(0),
  currency: text('currency').notNull().default('TON'), status: text('status').notNull().default('pending'),
  paymentMethod: text('payment_method'), paymentRef: text('payment_ref'), providerRef: text('provider_ref'),
  details: json('details'), createdAt: integer('created_at').notNull().default(sql`(unixepoch())`),
  updatedAt: integer('updated_at').notNull().default(sql`(unixepoch())`),
}, t => ({ userIdx: index('idx_orders_user').on(t.userId), codeIdx: index('idx_orders_code').on(t.code), statusIdx: index('idx_orders_status').on(t.status) }));

export const settings = table('settings', { key: text('key').primaryKey(), value: json('value'), updatedAt: integer('updated_at').notNull().default(sql`(unixepoch())`) });
export const states = table('states', { userId: integer('user_id').primaryKey(), state: text('state').notNull(), data: json('data'), updatedAt: integer('updated_at').notNull().default(sql`(unixepoch())`) });
export const coupons = table('coupons', { id: integer('id').primaryKey({ autoIncrement: true }), code: text('code').notNull().unique(), kind: text('kind').notNull(), value: real('value').notNull(), maxUses: integer('max_uses'), used: integer('used').notNull().default(0), active: boolean('active').notNull().default(true), expiresAt: integer('expires_at') });
export const referrals = table('referrals', { id: integer('id').primaryKey({ autoIncrement: true }), inviterId: integer('inviter_id').notNull(), inviteeId: integer('invitee_id').notNull().unique(), reward: real('reward').notNull().default(0), status: text('status').notNull().default('pending'), createdAt: integer('created_at').notNull().default(sql`(unixepoch())`) });
export const audit = table('audit_logs', { id: integer('id').primaryKey({ autoIncrement: true }), actorId: integer('actor_id').notNull(), action: text('action').notNull(), target: text('target'), details: json('details'), createdAt: integer('created_at').notNull().default(sql`(unixepoch())`) });
export const supportEvents = table('support_events', { id: integer('id').primaryKey({ autoIncrement: true }), userId: integer('user_id').notNull(), event: text('event').notNull(), details: json('details'), createdAt: integer('created_at').notNull().default(sql`(unixepoch())`) });
