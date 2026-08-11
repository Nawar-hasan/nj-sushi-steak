export type Locale = 'ar' | 'en';

export const locales: Locale[] = ['ar', 'en'];

export const site = {
  name: 'N&J Sushi & Steak',
  shortName: 'N&J',
  tagline: 'FIRE. SEA. N&J.',
  city: 'Safita',
  area: 'South Corniche',
  region: 'Tartus Governorate',
  country: 'Syria',
  openingDate: '2026-10-01',
  restaurantHours: {
    winter: '12:00–00:00',
    summer: '12:00–02:00'
  },
  seating: {
    ground: 16,
    upper: 16,
    counter: 5,
    totalApprox: 37
  },
  cuisines: ['Sushi', 'Steak', 'Seafood', 'Coffee'],
  priceRange: '$$–$$$',
  concept: 'Premium Casual',
  smoking: 'Smoking permitted; no shisha/hookah.',
  partners: ['Nawar', 'Jaffar']
};

export const getBaseUrl = () =>
  (process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com').replace(/\/$/, '');

export const contact = {
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '',
  phone: process.env.NEXT_PUBLIC_PHONE || '',
  email: process.env.NEXT_PUBLIC_EMAIL || '',
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || '',
  facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL || '',
  tiktok: process.env.NEXT_PUBLIC_TIKTOK_URL || ''
};

export const copy = {
  ar: {
    dir: 'rtl' as const,
    langName: 'العربية',
    nav: {
      home: 'الرئيسية', menu: 'القائمة', coffee: 'N&J Coffee', story: 'القصة', visit: 'الزيارة والحجز', ask: 'اسأل N&J', journal: 'الدليل'
    },
    hero: {
      eyebrow: 'صافيتا • الكورنيش الجنوبي',
      title: 'النار تلتقي بالبحر.',
      subtitle: 'سوشي دقيق. ستيك على النار. قريدس بتوقيع N&J. تجربة Premium Casual مصممة لتصبح علامة تُنسخ، لا مجرد مطعم يُزار.',
      primary: 'استكشف القائمة',
      secondary: 'احجز طاولتك',
      opening: 'الافتتاح الرسمي • 01.10.2026'
    },
    sections: {
      oneTable: 'طاولة واحدة. رغبات مختلفة.',
      oneTableBody: 'صُممت N&J لتجمع من يريد السوشي ومن يريد الستيك ومن جاء من أجل القريدس أو القهوة — ضمن هوية واحدة متماسكة.',
      signatures: 'تواقيع N&J',
      space: 'المكان',
      spaceBody: 'طابق أرضي مريح، Upper Dining أكثر خصوصية، Counter Dining للفرد، وN&J Coffee يعمل كوجهة سريعة مستقلة.',
      manifesto: 'ليس هدفنا أن نبدو فاخرين فقط. هدفنا أن تكون كل تفصيلة قابلة للقياس والتكرار والتوسع.',
      launch: '01 أكتوبر 2026',
      launchBody: 'Safita — South Corniche. Soft opening يسبق ليلة الافتتاح الكبرى.'
    },
    footer: {
      line: 'SUSHI • STEAK • SIGNATURE SHRIMP • COFFEE',
      rights: 'N&J Sushi & Steak. جميع الحقوق محفوظة.'
    }
  },
  en: {
    dir: 'ltr' as const,
    langName: 'English',
    nav: {
      home: 'Home', menu: 'Menu', coffee: 'N&J Coffee', story: 'Story', visit: 'Visit & Reserve', ask: 'Ask N&J', journal: 'Journal'
    },
    hero: {
      eyebrow: 'Safita • South Corniche',
      title: 'Where fire meets the sea.',
      subtitle: 'Precise sushi. Fire-led steak. Signature shrimp. A premium-casual restaurant designed to grow into a repeatable brand, not just a single dining room.',
      primary: 'Explore the menu',
      secondary: 'Reserve a table',
      opening: 'Grand Opening • 01.10.2026'
    },
    sections: {
      oneTable: 'One table. Different cravings.',
      oneTableBody: 'N&J is built for the group that wants sushi, steak, shrimp and coffee without compromising the identity of the experience.',
      signatures: 'N&J Signatures',
      space: 'The Space',
      spaceBody: 'A relaxed ground floor, quieter Upper Dining, solo Counter Dining, and an independent quick-service N&J Coffee experience.',
      manifesto: 'The goal is not to look premium. The goal is to make every premium detail measurable, repeatable and ready to scale.',
      launch: 'October 01, 2026',
      launchBody: 'Safita — South Corniche. A controlled soft opening comes before the grand opening night.'
    },
    footer: {
      line: 'SUSHI • STEAK • SIGNATURE SHRIMP • COFFEE',
      rights: 'N&J Sushi & Steak. All rights reserved.'
    }
  }
};
