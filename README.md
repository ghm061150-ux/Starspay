# Starspay — Telegram Serverless test build

A JavaScript Telegram bot project targeting TGCloud Serverless. The package keeps the required `tgcloud/` runtime layout and root-level project files.

## Included in this build
- Persian, English and Russian user menus.
- Telegram Stars invoice flow in XTR, including pre-checkout validation, successful-payment recording and charge-ID deduplication.
- TON Connect wallet-link Mini App hosted by TGCloud, with authenticated endpoints to store/retrieve a user's public wallet address.
- User registration, referral links and referral records.
- Stars and Premium quote/order creation with configurable rates.
- Stars sell request flow and TON destination collection.
- Wallet overview, ledger history and internal-credit transfer flow.
- Admin panel for users, orders, finance, service switches, pricing, coupons, reports and audit events.
- Management commands and hourly reports.
- Expiry reconciliation for stale unpaid quotes.
- Optional private JSON backup channel (must be configured separately).
- Owner `7048466991`, developer `858897695`, management group `-5250025402`.

## Install / deploy
1. Node.js 18+.
2. `npm install`
3. Review `tgcloud/lib/config.js`.
4. `npx tgcloud login` using the TGCloud CLI Access token.
5. `npx tgcloud push`
6. `npx tgcloud migrate`
7. `npx tgcloud webhook sync` (to activate the `pre_checkout_query` update handler).
8. `npx tgcloud status`

After the first `npx tgcloud push`, copy the exact Mini App host printed by TGCloud into `CONFIG.MINI_APP_URL` and replace `REPLACE_WITH_TGCLOUD_APP_HOST` in `web/tonconnect-manifest.json`; then push again. See `SETUP_FA.txt` for Persian setup and test instructions.

## Important production boundary
This build is a testable bot/admin/order/payment-flow build, **not a live-money production release**. It includes the Telegram Stars XTR invoice and successful-payment reconciliation flow, plus a TON Connect wallet-link Mini App. It does not contain a contracted Stars/Premium supplier integration, automatic TON payout signer, or on-chain deposit/withdrawal watcher. Those require provider credentials, supported TGCloud secret/runtime capabilities, and end-to-end testing. Until those integrations are installed and independently verified, successful XTR payments are recorded as `paid` but orders are not fulfilled automatically; the bot must not claim delivery or credit a wallet based on an unverified event.

Do not put Bot API tokens, provider API keys, wallet private keys or seed phrases in source code or Telegram messages. Configure secrets only through the platform's supported secure secret manager.

## Management commands
`/admin`, `/menu`, `/help`, `/status`, `/health`, `/api`, `/order SPxxxxxx`, `/orders`, `/pending`, `/failed`, `/cancel SPxxxxxx`, `/complete CODE DELIVERY_REF`, `/price stars RATE`, `/price premium3 RATE`, `/price sell RATE`, `/bot on|off`, `/stars on|off`, `/premium on|off`, `/sell on|off`, `/deposit on|off`, `/withdraw on|off`, `/balance USER_ID`, `/user USER_ID`, `/ban USER_ID`, `/unban USER_ID`, `/vip USER_ID`, `/vipset USER_ID LEVEL`, `/coupon CODE percent VALUE MAX_USES`, `/profit today`, `/report`, `/backup`, `/logs`.

## انتشار مستقیم از GitHub
فایل `.github/workflows/deploy.yml` امکان Deploy خودکار با GitHub Actions را فراهم می‌کند. در Repository یک Actions Secret با نام `TGCLOUD_TOKEN` بساز و مقدار آن را از BotFather → Serverless → CLI Access بگیر. با هر Push به `main` یا `master` پروژه به Telegram Serverless منتشر می‌شود. راهنمای کامل فارسی در `GITHUB_ACTIONS_FA.txt` است.
