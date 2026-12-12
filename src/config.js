/**
 * ZY IMMO website: central configuration.
 * Everything a non-developer may need to change lives here.
 * Empty strings are hidden on the site (never shown as fake data).
 */
module.exports = {
  // Production domain, no trailing slash. Used for canonical, hreflang, sitemap, Open Graph.
  siteUrl: 'https://zyimmo.com',

  brand: 'ZY IMMO',
  legalName: 'ZY IMMO Capital Ltd',
  registrationNumber: 'HE 475591', // shown in footer; set '' to hide

  contact: {
    email: 'info@zyimmo.com',
    phone: '',            // e.g. '+357 00 000000'  (TO CONFIRM)
    whatsapp: '',         // digits only, e.g. '35700000000' (TO CONFIRM)
    telegram: 'inna_zyimmo', // username without @
    calendly: 'https://calendly.com/zyimmo/consultation', // booking link ('' to hide)
    linkedin: '',         // full URL (optional)
  },

  registeredOffice: {
    line1: '1 Chrysanthou Mylona, Panayides Building, Floor 2, Office 1',
    postalCode: '3030',
    city: 'Limassol',
    country: 'Cyprus',
  },

  /**
   * Form delivery.
   * formEndpoint: URL that accepts a POST with JSON. Options:
   *   '/api/contact.php'           (included PHP mailer, see server/contact.php)
   *   'https://formspree.io/f/xxxx' (or any compatible form service)
   * Leave '' until configured: the site then tells visitors honestly that
   * online sending is not active and offers email instead. Nothing is faked.
   */
  formEndpoint: process.env.FORM_ENDPOINT ?? '/api/contact.php',

  // Optional Cloudflare Turnstile (spam protection). Leave '' to use honeypot + timing only.
  turnstileSiteKey: '',

  // Optional analytics. Loaded ONLY after the visitor accepts analytics cookies.
  // Founder (real, verifiable person: used for the About page and Article author markup)
  founder: { name: 'Inna Katsy Ignatiou', linkedin: 'https://www.linkedin.com/in/inna-katsy-ignatiou', university: 'Neapolis University Pafos', photo: 'inna-katsy-ignatiou' },
  // Official company profiles elsewhere (schema.org sameAs)
  sameAs: ['https://t.me/zyimmocapital'],

  analytics: {
    plausibleDomain: '', // e.g. 'zyimmo.com' (cookieless, recommended)
    googleAnalyticsId: 'G-Z81CYKGBZF', // e.g. 'G-XXXXXXX'
    clarityId: 'zqryxlnmpr',       // Microsoft Clarity project ID, e.g. 'abc123xyz'
    // Google Ads conversion tracking (loaded only after consent):
    googleAdsId: '',            // e.g. 'AW-123456789'
    googleAdsFormLabel: '',     // conversion label for a submitted enquiry form, e.g. 'AbCdEfGhIj'
    googleAdsTelegramLabel: '', // optional: conversion label for clicks on the Telegram link
    googleAdsBookingLabel: '',  // optional: conversion label for clicks on the Calendly booking link
  },

  languages: ['en', 'ru', 'de'],
  defaultLanguage: 'en',
  locales: { en: 'en_GB', ru: 'ru_RU', de: 'de_DE' },

  /**
   * Photography. Put licensed images into src/assets/img/photos/ and set the file
   * name here (e.g. 'hero-limassol.jpg'). While empty, the site uses its own
   * line-art illustrations, so nothing looks broken.
   */
  photos: {
    hero: '',
    about: '',
    privateClient: '',
  },

  lastUpdatedLegal: '2026-12-07',
};
