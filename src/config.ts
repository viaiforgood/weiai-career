export const SITE_CONFIG = {
  canonicalOrigin: (import.meta.env.VITE_SITE_URL || 'https://alumnivouch.org').replace(/\/$/, ''),
  canonicalHost: (import.meta.env.VITE_SITE_URL || 'https://alumnivouch.org')
    .replace(/^https?:\/\//, '')
    .replace(/\/$/, ''),
  brandZh: '校友荐',
  brandEn: 'Alumni Vouch',
  brandFull: '校友荐 · Alumni Vouch',
  sloganZh: '有校友具名，才叫举荐',
  sloganEn: 'Vouched by alumni. Submitted by them.',
  contactEmail: 'michael@alumnivouch.org',
  backupEmail: 'alumnivouch@gmail.com',
  wechatOfficialAccount: 'agentalliance',
  trinity: {
    signal: {
      zh: '校友讯',
      en: 'Alumni Signal',
      url: 'https://alumnisignal.org/',
    },
    vouch: {
      zh: '校友荐',
      en: 'Alumni Vouch',
      url: (import.meta.env.VITE_SITE_URL || 'https://alumnivouch.org').replace(/\/$/, '') + '/',
    },
    foundry: {
      zh: '校友创',
      en: 'Alumni Foundry',
      url: 'https://alumnifoundry.org/',
    },
  },
} as const;
