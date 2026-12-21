// Fill these IDs before deployment. Never put API keys or wallet private keys here.
export const CONFIG = {
  OWNER_IDS: [7048466991],        // Primary project owner
  DEVELOPER_IDS: [858897695],     // Project developer / operator
  MANAGEMENT_CHAT_ID: -5250025402,         // private management group ID (negative number)
  BACKUP_CHAT_ID: 0,             // private backup channel ID (negative number)
  MINI_APP_URL: '',              // set to the exact https://app<id>.tgcloud.ai URL after first push
  SUPPORT_USERNAME: '',          // without @, e.g. starspay_support
  MAIN_RECEIVE_WALLET: '',
  OPERATIONS_WALLET: '',
  RESERVE_WALLET: '',
  DEFAULT_LANG: 'fa',
  CURRENCY: 'TON',
  STARS_MIN: 50,
  STARS_MAX: 100000,
  STARS_PRESETS: [100, 250, 500, 1000, 2500, 5000],
  PREMIUM_MONTHS: [3, 6, 12],
  SELL_FEE_PERCENT: 5,
  REFERRAL_REWARD: 0,
  QUOTE_TTL_SECONDS: 300,
};

export const EMOJI = {
  buyStars: '5030538831225422917', buyPremium: '4924700194123023462', sellStars: '4983748881977181112',
  wallet: '4972482444025398275', history: '4990318000096675490', referrals: '4976940882071651344',
  support: '5145750530076706012', settings: '5152140264592115014', ton: '5771755323572359189',
  order: '5967456680940671207', reject: '5872829476143894491', filter: '5875431869842985304',
  details: '5956561916573782596', add: '5775937998948404844', save: '5884064642438795702',
  receive: '5877307202888273539', next: '5875506366050734240', home: '6010362983320916413',
  admin: '5967816500415827773', reports: '5818776492384986148', export: '5875206779196935950',
  message: '5884510167986343350', broadcast: '5771695636411847302', vip: '5332814802702056788',
  status: '6032888897082497570', alert: '5776028541153975845', lock: '5832546462478635761',
  disable: '6032666885927999842', resume: '5938106274599145419', activity: '5942826671290715541',
  approve: '5920052658743283381', address: '5769403330761593044', hash: '5877465816030515018',
  fee: '5778311685638984859', limit: '5913702317667913862', max: '5875078273775439450',
  new: '5886306834410640699', important: '4956368164817470478', guide: '5388953246486269495',
};
