/* SEO additions to service pages (December 2026): search-led titles, guide blocks and FAQs.
   Applied in build.js on top of src/content/en.js. Same structure as ru.js and de.js. */
const src = {
  mig: `<a href="https://www.gov.cy/mip-md/en/documents/legislation-and-policy/" target="_blank" rel="noopener">Cyprus Migration Department</a>`,
  dn: `<a href="https://moi.gov.cy/moi/CRMD/crmd.nsf/All/BF9908B541BFF7D3C22587EA003CD306" target="_blank" rel="noopener">Digital Nomad Visa</a>`,
  pr: `<a href="https://www.mondaq.com/cyprus/general-immigration/1770630/cyprus-permanent-residency-under-regulation-62-category-62-a-comprehensive-legal-guide" target="_blank" rel="noopener">Regulation 6(2) permanent residence</a>`,
  pwc: `<a href="https://taxsummaries.pwc.com/cyprus/individual/residence" target="_blank" rel="noopener">PwC: individual residence</a>`,
  dls: `<a href="https://portal.dls.moi.gov.cy/en/application_forms/symvasis-polisis-antiparochis-antallagis" target="_blank" rel="noopener">Department of Lands and Surveys</a>`,
};

module.exports = {
  home: {
    meta: {
      title: `Cyprus Company Formation, Banking & Relocation | ZY IMMO`,
      description: `Company formation, bank accounts, residence permits, tax and property in Cyprus with one coordinator. Licensed lawyers and accountants do the regulated work.`,
    },
  },
  services: {
    'relocation-residence': {
      meta: {
        title: `Move to Cyprus: Residence Permit Options 2026 | ZY IMMO`,
        description: `How to get a Cyprus residence permit in 2026: your own company, permanent residence by investment, the Digital Nomad Visa and EU registration.`,
      },
      h1: `Move to Cyprus: Residence & Relocation`,
      guide: {
        title: `How to get residence in Cyprus: the main routes`,
        intro: `Your route depends on your nationality, your income and your plans. EU citizens simply register. Everyone else, including UK nationals since Brexit, needs a residence permit on one of the grounds below. These are the main ones in 2026.`,
        reqTitle: `What you will need in almost every case`,
        req: [
          `A valid passport`,
          `Health insurance that covers you in Cyprus`,
          `A clean criminal record certificate, usually apostilled and translated`,
          `Proof of income or funds sufficient to live in Cyprus`,
          `Accommodation in Cyprus: a lease or title documents`,
          `For family members: marriage and birth certificates`,
        ],
        stepsTitle: `Grounds for residence`,
        steps: [
          { t: `EU citizens: the yellow slip`, d: `EU citizens need no visa. If you stay longer than three months, you file form MEU1 within four months of arrival. Non-EU family members apply on form MEU2.` },
          { t: `Working for your own company (BSC)`, d: `A company on the Business Support Centre register can obtain work and residence permits for key staff, including the founder. Since 1 December 2026 eligibility depends on the activity, with at least €200,000 invested and a real office.` },
          { t: `Permanent residence by investment`, d: `Permanent residence for non-EU nationals: an investment of at least €300,000, for example new property from a developer, plus secured annual income of at least €50,000, more for a family. It is not citizenship and not a general work permit.` },
          { t: `Digital Nomad Visa`, d: `For people who work remotely for an employer or clients outside Cyprus. Net income of at least €3,500 a month, a one-year permit renewable for two more years. The number of permits is capped.` },
          { t: `Category F and visitor permits`, d: `For people living on income from abroad who will not work in Cyprus. The income thresholds have been revised over time, so a lawyer confirms the current figures before you apply.` },
          { t: `Family`, d: `A spouse and children can often apply with the main applicant or join later. The conditions depend on the main applicant's ground.` },
        ],
        note: `Buying property does not give residence on its own. Read more in our articles on <a href="../../insights/residence-through-own-company-cyprus/">residence through your own company</a> and <a href="../../insights/cyprus-tax-residency-60-day-rule/">Cyprus tax residency</a>. Sources: ${src.mig}, ${src.dn}, ${src.pr}.`,
      },
      table: {
        title: `Residence routes compared`,
        intro: `A quick view of which route is closest to your situation. A lawyer makes the final call on the ground.`,
        head: [`Route`, `Who it suits`, `Main condition`, `Status`, `Work in Cyprus`],
        rows: [
          [`EU citizens (MEU1)`, `EU nationals`, `Register within 4 months of arrival`, `Registration`, `Yes, freely`],
          [`Your own company (BSC)`, `Founders and key staff`, `Company on the BSC register, at least €200,000 invested, a real office`, `Temporary`, `For that company`],
          [`Permanent residence by investment`, `Non-EU investors`, `At least €300,000 invested and €50,000 annual income`, `Permanent`, `Not a general work permit`],
          [`Digital Nomad Visa`, `Non-EU remote workers`, `Net income of at least €3,500 a month from abroad`, `Temporary, 1 year plus 2 on renewal`, `Only for employers and clients abroad`],
          [`Category F`, `People living on income from abroad`, `Stable income from abroad, amount confirmed by a lawyer`, `Permanent`, `Generally no`],
        ],
        note: `General information as of December 2026, not legal advice. Requirements change, so a licensed lawyer checks them before you apply.`,
      },
      faqAdd: [
        { q: `Can UK citizens move to Cyprus after Brexit?`, a: `Yes, but UK nationals arriving now are treated as non-EU citizens and need a residence permit on one of the routes above. People who were already registered under the Withdrawal Agreement keep their own status.` },
        { q: `Can I work in Cyprus with a residence permit?`, a: `It depends on the ground. EU citizens work freely. A permit through a BSC company lets you work for that company. The Digital Nomad Visa does not allow work for a Cyprus employer, and permanent residence by investment is not a general work permit. Your lawyer confirms the details for your case.` },
      ],
    },

    'banking-assistance': {
      meta: {
        title: `Open a Bank Account in Cyprus as a Non-Resident | ZY IMMO`,
        description: `How to open a Cyprus bank account as a non-resident, company or individual: what banks ask for, documents and remote options. No approval guarantee.`,
      },
      h1: `Open a Bank Account in Cyprus`,
      guide: {
        title: `Opening a bank account in Cyprus: the essentials`,
        intro: `Companies, individuals and non-residents can all open accounts in Cyprus. But only the bank decides, under its own compliance rules. So what matters is not where you apply but what you show.`,
        reqTitle: `What banks usually ask for`,
        req: [
          `Passport and proof of address`,
          `Source of wealth and source of funds, with evidence`,
          `For a company: corporate documents and the ownership chart up to the beneficial owners`,
          `A description of the business, clients and suppliers, countries and expected turnover`,
          `A link to Cyprus: residence, an office, staff or a clear business reason`,
          `Tax residence and tax numbers of the owners`,
        ],
        stepsTitle: `How the process works`,
        steps: [
          { t: `Profile and bank selection`, d: `We look at your business, countries and payment flows and shortlist Cyprus banks or licensed electronic money institutions (EMIs) that may fit.` },
          { t: `Application pack`, d: `Forms, business description and source-of-funds evidence. Every figure and fact has to match across all documents.` },
          { t: `Identification`, d: `A branch meeting or video identification. The bank chooses the format.` },
          { t: `Compliance questions`, d: `Banks almost always come back with questions. Fast, consistent answers save weeks.` },
          { t: `Decision and first transactions`, d: `Once approved, you activate online banking. Keep your first transactions within the profile you described to the bank.` },
        ],
        note: `We explain why banks refuse in our article on <a href="../../insights/why-cyprus-banks-refuse-accounts/">bank account refusals</a>, and when an EMI is enough in <a href="../../insights/emi-or-bank-cyprus/">EMI or bank</a>. Nobody can honestly guarantee an account.`,
      },
      faqAdd: [
        { q: `Can a non-resident open a bank account in Cyprus?`, a: `Yes, Cyprus banks do work with non-residents. They need a clear reason why you want an account in Cyprus and a transparent source of funds. The weaker your link to Cyprus, the closer the review.` },
        { q: `What if a bank refuses my account?`, a: `First find the reason: the business profile, source of funds, countries or sector. A new application elsewhere only makes sense with a corrected file. Sometimes starting with a licensed payment institution is the better step.` },
      ],
    },

    'tax-accounting': {
      meta: {
        title: `Cyprus Tax 2026: Residency, Non-Dom & Accounting | ZY IMMO`,
        description: `Cyprus tax in 2026: 15% corporate tax, the 60-day rule and non-dom status. Bookkeeping, financial statements and audit handled by licensed professionals.`,
      },
      h1: `Cyprus Tax & Accounting`,
      guide: {
        title: `Cyprus tax in 2026: the essentials`,
        intro: `A major tax reform applies from 1 January 2026. These are the figures business owners ask about most. How they apply to you is confirmed by a qualified tax adviser.`,
        reqTitle: `Key figures for 2026`,
        req: [
          `Corporate income tax 15%, up from 12.5%`,
          `The first €22,000 of personal income each year is tax free`,
          `Defence contribution on dividends: 5% for Cyprus-domiciled residents, 0% for non-doms`,
          `Company tax losses can be carried forward for seven years`,
          `Stamp duty abolished from 1 January 2026`,
          `Companies generally file audited financial statements and a tax return every year`,
        ],
        stepsTitle: `How to become a Cyprus tax resident`,
        steps: [
          { t: `The 183-day rule`, d: `Spend more than 183 days in Cyprus in a calendar year and you are tax resident for that year.` },
          { t: `The 60-day rule`, d: `At least 60 days in Cyprus and no more than 183 days in total in any other single country in the same year.` },
          { t: `A link to Cyprus`, d: `Under the 60-day rule you must run a business, be employed or hold an office such as director of a Cyprus tax-resident company, and keep it until the year ends.` },
          { t: `A permanent home`, d: `A property in Cyprus that you own or rent. A short let for the length of your visit usually does not count.` },
          { t: `Residence certificate`, d: `Issued by the Cyprus Tax Department. Under the 60-day rule you file form T.D. 126 with supporting documents.` },
        ],
        note: `Read more in our articles on <a href="../../insights/cyprus-tax-reform-2026-business-owners/">the 2026 tax reform</a>, <a href="../../insights/cyprus-tax-residency-60-day-rule/">the 60-day rule</a> and <a href="../../insights/non-dom-cyprus/">non-dom status</a>. We do not give tax advice or promise savings. Source: ${src.pwc}.`,
      },
      faqAdd: [
        { q: `What taxes do individuals pay in Cyprus?`, a: `Income tax on a progressive scale, with the first €22,000 a year tax free. Then social insurance and GeSY healthcare contributions. Non-domiciled residents pay no defence contribution on dividends and interest.` },
        { q: `Do I need an accountant for my Cyprus company?`, a: `Yes. A Cyprus company keeps books, files financial statements and a tax return, and VAT returns if it is VAT registered. A licensed accountant does this work; we select and coordinate them.` },
      ],
    },

    'investment-real-estate': {
      meta: {
        title: `Buying Property in Cyprus as a Foreigner | ZY IMMO`,
        description: `How to buy property in Cyprus as a foreigner: title checks, VAT and transfer fees, depositing the contract and the permit for non-EU buyers.`,
      },
      h1: `Buying Property & Investing in Cyprus`,
      guide: {
        title: `Buying property in Cyprus: the essentials`,
        intro: `Foreigners can buy property in Cyprus. The process is the same for an apartment in Paphos and a villa in Limassol, and the costliest mistakes happen before the contract is signed.`,
        reqTitle: `Buyer taxes and costs`,
        req: [
          `New build from a developer: 19% VAT, or 5% for a main residence if the conditions are met`,
          `Where VAT is paid, no Land Registry transfer fees are due`,
          `Resale property: Land Registry transfer fees on a scale from 3% to 8%, currently reduced by 50%`,
          `Stamp duty abolished from 1 January 2026`,
          `An independent lawyer and, where needed, a valuer or engineer`,
          `Non-EU buyers need a permit under Cap. 109`,
        ],
        stepsTitle: `The buying process`,
        steps: [
          { t: `Your own lawyer before any payment`, d: `An independent lawyer who acts only for you. Find out in advance what happens to the reservation deposit if the deal falls through.` },
          { t: `Title and encumbrances`, d: `A fresh search certificate from the Department of Lands and Surveys: owner, mortgages, prohibitions. If there is no separate title, you need to know why.` },
          { t: `Permits and the building`, d: `The lawyer checks planning and building permits; an engineer checks that what was built matches them.` },
          { t: `Contract and payments`, d: `Payments tied to milestones. Avoid paying the full price before title is transferred to you.` },
          { t: `Depositing the contract`, d: `Deposit the contract at the District Land Office within six months. This protects the buyer under Law 81(I)/2011.` },
          { t: `Permit and title`, d: `Non-EU buyers obtain the acquisition permit, then the title is transferred to the new owner.` },
        ],
        note: `See the full checklist in our article on <a href="../../insights/property-due-diligence-cyprus/">property due diligence</a>. Buying property does not give residence on its own, except through permanent residence by investment when all conditions are met. ZY IMMO is not an estate agency; independent lawyers carry out the legal checks. Source: ${src.dls}.`,
      },
      faqAdd: [
        { q: `What taxes does a buyer pay on property in Cyprus?`, a: `A new build usually carries 19% VAT, or 5% for a main residence if the conditions are met, and then no transfer fees. Resale property has no VAT but Land Registry transfer fees apply. Stamp duty was abolished in 2026. Your lawyer calculates the exact figures for a specific property.` },
        { q: `Do you work in Northern Cyprus?`, a: `No. We work only in the Republic of Cyprus, where purchases are registered with the Department of Lands and Surveys.` },
      ],
    },

    'corporate-services': {
      meta: {
        title: `Cyprus Corporate Services & Company Secretary | ZY IMMO`,
        description: `Registered office, company secretary, annual filings and ongoing administration for your Cyprus company, coordinated through licensed providers.`,
      },
      h1: `Corporate Services in Cyprus`,
      faqAdd: [],
    },
  },
};
