export const siteConfig = {
  name: process.env.NEXT_PUBLIC_COMPANY_NAME || 'Aman Solar Energy',
  phone: process.env.NEXT_PUBLIC_PHONE_NUMBER || '7011709118',
  phoneDisplay: process.env.NEXT_PUBLIC_PHONE_DISPLAY || '+91 7011709118',
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '917011709118',
  email: process.env.NEXT_PUBLIC_COMPANY_EMAIL || 'info@amansolar.in',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://amansolar.in',

  offers: {
    twoKw: {
      price: process.env.NEXT_PUBLIC_OFFER_2KW_PRICE || '₹50,000',
      subsidy: process.env.NEXT_PUBLIC_OFFER_2KW_SUBSIDY || '₹90,000',
    },
    threeKw: {
      price: process.env.NEXT_PUBLIC_OFFER_3KW_PRICE || '₹72,000',
      subsidy: process.env.NEXT_PUBLIC_OFFER_3KW_SUBSIDY || '₹1,08,000',
    },
    fiveKw: {
      price: process.env.NEXT_PUBLIC_OFFER_5KW_PRICE || '₹1,72,000',
      subsidy: process.env.NEXT_PUBLIC_OFFER_5KW_SUBSIDY || '₹1,08,000',
    },
  },
};
