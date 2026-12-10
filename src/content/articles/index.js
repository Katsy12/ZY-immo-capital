/* Editorial hub. Each batch file exports { en: [...], ru: [...], de: [...] } with the same slugs in the same order.
   Bodies are written natively for each language, so their structure may differ. */
const batches = [require('./batch1.js'), require('./batch2.js')];
const articles = { en: [], ru: [], de: [] };
for (const b of batches) for (const l of Object.keys(articles)) articles[l].push(...(b[l] || []));
// Topic labels for the earlier articles that live in the main content files
const topics = {
  'why-cyprus-banks-refuse-accounts': 'banking',
  'company-in-cyprus-order-of-steps': 'company',
  'temporary-or-permanent-residence-cyprus': 'residence',
  'corporate-bank-account-cyprus-preparation': 'banking',
};
module.exports = { articles, topics };
