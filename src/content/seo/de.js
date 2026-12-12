/* SEO-Ergänzungen der Leistungsseiten (Dezember 2026): suchorientierte Titel, Leitfäden und FAQ.
   Werden in build.js auf src/content/de.js angewendet. Gleiche Struktur wie ru.js und en.js. */
const src = {
  mig: `<a href="https://www.gov.cy/mip-md/en/documents/legislation-and-policy/" target="_blank" rel="noopener">Migrationsbehörde Zypern</a>`,
  dn: `<a href="https://moi.gov.cy/moi/CRMD/crmd.nsf/All/BF9908B541BFF7D3C22587EA003CD306" target="_blank" rel="noopener">Digital-Nomad-Visum</a>`,
  pr: `<a href="https://www.mondaq.com/cyprus/general-immigration/1770630/cyprus-permanent-residency-under-regulation-62-category-62-a-comprehensive-legal-guide" target="_blank" rel="noopener">Daueraufenthalt nach Regulation 6(2)</a>`,
  pwc: `<a href="https://taxsummaries.pwc.com/cyprus/individual/residence" target="_blank" rel="noopener">PwC: Steuerwohnsitz natürlicher Personen</a>`,
  dls: `<a href="https://portal.dls.moi.gov.cy/en/application_forms/symvasis-polisis-antiparochis-antallagis" target="_blank" rel="noopener">Katasteramt Zypern</a>`,
};

module.exports = {
  home: {
    meta: {
      title: `Firmengründung, Bankkonto & Umzug nach Zypern | ZY IMMO`,
      description: `Firma gründen, Bankkonto, Aufenthalt, Steuern und Immobilienkauf auf Zypern mit einem Koordinator. Regulierte Leistungen erbringen lizenzierte Fachleute.`,
    },
  },
  services: {
    'relocation-residence': {
      meta: {
        title: `Auswandern nach Zypern: Aufenthaltsgenehmigung 2026 | ZY IMMO`,
        description: `Auswandern nach Zypern 2026: Voraussetzungen, Aufenthalt über die eigene Firma, Daueraufenthalt durch Investition, Digital-Nomad-Visum, Anmeldung für EU-Bürger.`,
      },
      h1: `Auswandern nach Zypern: Aufenthalt & Umzug`,
      guide: {
        title: `Aufenthaltsgenehmigung auf Zypern: die wichtigsten Wege`,
        intro: `Welcher Weg passt, hängt von Staatsangehörigkeit, Einkommen und Plänen ab. EU-Bürger melden sich einfach an. Alle anderen, auch Briten seit dem Brexit, brauchen eine Aufenthaltsgenehmigung aus einem der folgenden Gründe. Das sind die wichtigsten im Jahr 2026.`,
        reqTitle: `Was Sie fast immer brauchen`,
        req: [
          `Einen gültigen Reisepass`,
          `Eine Krankenversicherung mit Deckung auf Zypern`,
          `Ein Führungszeugnis, meist mit Apostille und Übersetzung`,
          `Nachweis von Einkommen oder Mitteln, die für das Leben auf Zypern reichen`,
          `Wohnraum auf Zypern: Mietvertrag oder Eigentum`,
          `Für Angehörige: Heirats- und Geburtsurkunden`,
        ],
        stepsTitle: `Aufenthaltsgründe`,
        steps: [
          { t: `EU-Bürger: die Anmeldebescheinigung`, d: `EU-Bürger brauchen kein Visum. Wer länger als drei Monate bleibt, stellt innerhalb von vier Monaten nach der Einreise den Antrag MEU1. Angehörige aus Drittstaaten beantragen MEU2.` },
          { t: `Arbeit in der eigenen Firma (BSC)`, d: `Eine im Register des Business Support Centre eingetragene Firma kann Arbeits- und Aufenthaltstitel für Schlüsselpersonal beantragen, auch für den Gründer. Seit dem 1. Dezember 2026 zählt die Tätigkeit, dazu kommen mindestens 200.000 Euro Investition und ein echtes Büro.` },
          { t: `Daueraufenthalt durch Investition`, d: `Daueraufenthalt für Bürger aus Drittstaaten: Investition ab 300.000 Euro, etwa in eine neue Immobilie vom Bauträger, und gesichertes Jahreseinkommen ab 50.000 Euro, für Familien mehr. Das ist keine Staatsbürgerschaft und keine allgemeine Arbeitserlaubnis.` },
          { t: `Digital-Nomad-Visum`, d: `Für alle, die remote für Arbeitgeber oder Kunden außerhalb Zyperns arbeiten. Nettoeinkommen ab 3.500 Euro im Monat, Genehmigung für ein Jahr mit Verlängerung um zwei weitere. Die Zahl der Plätze ist begrenzt.` },
          { t: `Kategorie F und Besuchergenehmigung`, d: `Für Menschen, die von Einkommen aus dem Ausland leben und auf Zypern nicht arbeiten. Die Einkommensgrenzen wurden mehrfach angepasst, deshalb prüft ein Anwalt die aktuellen Zahlen vor dem Antrag.` },
          { t: `Familie`, d: `Ehepartner und Kinder können oft gemeinsam mit dem Hauptantragsteller oder später nachziehen. Die Bedingungen hängen von dessen Aufenthaltsgrund ab.` },
        ],
        note: `Ein Immobilienkauf allein begründet kein Aufenthaltsrecht. Mehr dazu in unseren Artikeln über den <a href="../../insights/residence-through-own-company-cyprus/">Aufenthalt über die eigene Firma</a> und den <a href="../../insights/cyprus-tax-residency-60-day-rule/">Steuerwohnsitz auf Zypern</a>. Quellen: ${src.mig}, ${src.dn}, ${src.pr}.`,
      },
      table: {
        title: `Aufenthaltswege im Vergleich`,
        intro: `Ein schneller Überblick, welcher Weg zu Ihrer Situation passt. Die endgültige Wahl trifft ein Anwalt.`,
        head: [`Weg`, `Für wen`, `Hauptbedingung`, `Status`, `Arbeit auf Zypern`],
        rows: [
          [`EU-Bürger (MEU1)`, `Staatsangehörige der EU`, `Anmeldung innerhalb von 4 Monaten nach Einreise`, `Anmeldung`, `Ja, frei`],
          [`Eigene Firma (BSC)`, `Gründer und Schlüsselpersonal`, `Firma im BSC-Register, mindestens 200.000 Euro Investition, echtes Büro`, `Befristet`, `Für diese Firma`],
          [`Daueraufenthalt durch Investition`, `Investoren aus Drittstaaten`, `Mindestens 300.000 Euro Investition und 50.000 Euro Jahreseinkommen`, `Dauerhaft`, `Keine allgemeine Arbeitserlaubnis`],
          [`Digital-Nomad-Visum`, `Remote-Arbeitende aus Drittstaaten`, `Nettoeinkommen ab 3.500 Euro im Monat aus dem Ausland`, `Befristet, 1 Jahr plus 2 bei Verlängerung`, `Nur für Arbeitgeber und Kunden im Ausland`],
          [`Kategorie F`, `Menschen mit Einkommen aus dem Ausland`, `Stabiles Auslandseinkommen, Höhe klärt ein Anwalt`, `Dauerhaft`, `In der Regel nein`],
        ],
        note: `Allgemeine Information, Stand Dezember 2026, keine Rechtsberatung. Die Anforderungen ändern sich, deshalb prüft ein lizenzierter Anwalt sie vor dem Antrag.`,
      },
      faqAdd: [
        { q: `Können Rentner nach Zypern auswandern?`, a: `Ja. EU-Bürger melden sich mit Nachweis ausreichender Mittel und einer Krankenversicherung über MEU1 an. Rentner aus Drittstaaten nutzen meist die Kategorie F oder eine Besuchergenehmigung. Welche Unterlagen nötig sind, prüft Ihr Anwalt.` },
        { q: `Darf ich mit einer Aufenthaltsgenehmigung auf Zypern arbeiten?`, a: `Das hängt vom Aufenthaltsgrund ab. EU-Bürger arbeiten frei. Eine Genehmigung über eine BSC-Firma erlaubt die Arbeit für diese Firma. Das Digital-Nomad-Visum erlaubt keine Arbeit für einen zyprischen Arbeitgeber, und der Daueraufenthalt durch Investition ist keine allgemeine Arbeitserlaubnis. Details klärt Ihr Anwalt.` },
      ],
    },

    'banking-assistance': {
      meta: {
        title: `Bankkonto auf Zypern eröffnen: Firma & Privat | ZY IMMO`,
        description: `Bankkonto auf Zypern eröffnen, auch ohne Wohnsitz: was Banken verlangen, welche Unterlagen, ob es aus der Ferne geht. Sorgfältig vorbereitet, ohne Garantie.`,
      },
      h1: `Bankkonto auf Zypern eröffnen`,
      guide: {
        title: `Konto auf Zypern eröffnen: das Wichtigste`,
        intro: `Firmen, Privatpersonen und Nichtansässige können auf Zypern ein Konto eröffnen. Entscheiden darf aber nur die Bank, nach ihren eigenen Compliance-Regeln. Entscheidend ist also nicht, wo Sie beantragen, sondern was Sie vorlegen.`,
        reqTitle: `Was Banken üblicherweise verlangen`,
        req: [
          `Reisepass und Adressnachweis`,
          `Herkunft des Vermögens und der Mittel, mit Belegen`,
          `Für Firmen: Gesellschaftsunterlagen und Beteiligungsstruktur bis zu den wirtschaftlich Berechtigten`,
          `Beschreibung des Geschäfts, Kunden und Lieferanten, Länder und erwartete Umsätze`,
          `Bezug zu Zypern: Wohnsitz, Büro, Mitarbeiter oder ein klarer geschäftlicher Grund`,
          `Steuerwohnsitz und Steuernummern der Eigentümer`,
        ],
        stepsTitle: `So läuft die Kontoeröffnung ab`,
        steps: [
          { t: `Profil und Bankauswahl`, d: `Wir sehen uns Ihr Geschäft, Länder und Zahlungsströme an und wählen zyprische Banken oder lizenzierte E-Geld-Institute (EMI) aus, die passen könnten.` },
          { t: `Antragspaket`, d: `Formulare, Geschäftsbeschreibung und Nachweise zur Mittelherkunft. Alle Zahlen und Angaben müssen in allen Unterlagen übereinstimmen.` },
          { t: `Identifizierung`, d: `Termin in der Filiale oder Video-Identifizierung. Das Format bestimmt die Bank.` },
          { t: `Compliance-Rückfragen`, d: `Banken haben fast immer Rückfragen. Schnelle, stimmige Antworten sparen Wochen.` },
          { t: `Entscheidung und erste Zahlungen`, d: `Nach der Freigabe aktivieren Sie das Online-Banking. Die ersten Zahlungen sollten zum angegebenen Profil passen.` },
        ],
        note: `Warum Banken ablehnen, erklären wir im Artikel über <a href="../../insights/why-cyprus-banks-refuse-accounts/">Kontoablehnungen</a>, und wann ein EMI reicht, im Artikel <a href="../../insights/emi-or-bank-cyprus/">EMI oder Bank</a>. Ein Konto kann niemand seriös garantieren.`,
      },
      faqAdd: [
        { q: `Kann man auf Zypern ein Konto ohne Wohnsitz eröffnen?`, a: `Ja, zyprische Banken arbeiten auch mit Nichtansässigen. Sie brauchen aber einen nachvollziehbaren Grund für ein Konto auf Zypern und eine transparente Mittelherkunft. Je schwächer der Bezug zu Zypern, desto genauer die Prüfung.` },
        { q: `Was tun, wenn die Bank das Konto ablehnt?`, a: `Zuerst den Grund verstehen: Geschäftsprofil, Mittelherkunft, Länder oder Branche. Ein neuer Antrag bei einer anderen Bank lohnt sich nur mit überarbeiteten Unterlagen. Manchmal ist ein lizenziertes Zahlungsinstitut der bessere erste Schritt.` },
      ],
    },

    'tax-accounting': {
      meta: {
        title: `Steuern auf Zypern 2026 & Buchhaltung für Firmen | ZY IMMO`,
        description: `Steuern auf Zypern 2026: 15% Körperschaftsteuer, 60-Tage-Regel, Non-Dom-Status. Buchhaltung, Jahresabschluss und Prüfung durch lizenzierte Fachleute.`,
      },
      h1: `Steuern & Buchhaltung auf Zypern`,
      guide: {
        title: `Steuern auf Zypern 2026: das Wichtigste`,
        intro: `Seit dem 1. Januar 2026 gilt eine große Steuerreform. Das sind die Zahlen, nach denen Unternehmer am häufigsten fragen. Wie sie in Ihrem Fall wirken, bestätigt ein qualifizierter Steuerberater.`,
        reqTitle: `Wichtige Zahlen 2026`,
        req: [
          `Körperschaftsteuer 15%, vorher 12,5%`,
          `Die ersten 22.000 Euro persönliches Einkommen pro Jahr sind steuerfrei`,
          `Verteidigungsabgabe auf Dividenden: 5% für Ansässige mit zyprischem Domizil, 0% für Non-Doms`,
          `Verluste der Firma sind sieben Jahre vortragbar`,
          `Stempelsteuer seit dem 1. Januar 2026 abgeschafft`,
          `Firmen reichen in der Regel jedes Jahr einen geprüften Abschluss und eine Steuererklärung ein`,
        ],
        stepsTitle: `So werden Sie in Zypern steuerlich ansässig`,
        steps: [
          { t: `183-Tage-Regel`, d: `Mehr als 183 Tage im Kalenderjahr auf Zypern: Sie sind für dieses Jahr steuerlich ansässig.` },
          { t: `60-Tage-Regel`, d: `Mindestens 60 Tage auf Zypern und in keinem anderen Land insgesamt mehr als 183 Tage im selben Jahr.` },
          { t: `Bezug zu Zypern`, d: `Nach der 60-Tage-Regel müssen Sie ein Geschäft betreiben, angestellt sein oder ein Amt wie Geschäftsführer einer zyprisch ansässigen Firma innehaben, und zwar bis Jahresende.` },
          { t: `Ständige Wohnung`, d: `Eigene oder gemietete Wohnung auf Zypern. Eine kurze Miete nur für den Aufenthalt reicht meist nicht.` },
          { t: `Ansässigkeitsbescheinigung`, d: `Sie wird vom zyprischen Steueramt ausgestellt. Nach der 60-Tage-Regel reichen Sie das Formular T.D. 126 mit Nachweisen ein.` },
        ],
        note: `Mehr in unseren Artikeln über die <a href="../../insights/cyprus-tax-reform-2026-business-owners/">Steuerreform 2026</a>, die <a href="../../insights/cyprus-tax-residency-60-day-rule/">60-Tage-Regel</a> und den <a href="../../insights/non-dom-cyprus/">Non-Dom-Status</a>. Wir erbringen keine Steuerberatung und versprechen keine Ersparnis. Quelle: ${src.pwc}.`,
      },
      faqAdd: [
        { q: `Welche Steuern zahlen Privatpersonen auf Zypern?`, a: `Einkommensteuer nach einem progressiven Tarif, die ersten 22.000 Euro im Jahr sind steuerfrei. Dazu Sozialversicherung und Beiträge zum Gesundheitssystem GeSY. Ansässige ohne zyprisches Domizil zahlen keine Verteidigungsabgabe auf Dividenden und Zinsen.` },
        { q: `Brauche ich für meine zyprische Firma einen Buchhalter?`, a: `Ja. Eine zyprische Firma führt Bücher, reicht Jahresabschluss und Steuererklärung ein und bei Umsatzsteuerregistrierung auch Umsatzsteuererklärungen. Das übernimmt ein lizenzierter Buchhalter, den wir auswählen und koordinieren.` },
      ],
    },

    'investment-real-estate': {
      meta: {
        title: `Immobilien auf Zypern kaufen als Ausländer | ZY IMMO`,
        description: `Immobilie auf Zypern kaufen als Ausländer: Grundbuchprüfung, Mehrwertsteuer, Übertragungsgebühren, Vertragshinterlegung und Genehmigung für Nicht-EU-Käufer.`,
      },
      h1: `Immobilien auf Zypern kaufen & investieren`,
      guide: {
        title: `Immobilien auf Zypern kaufen: das Wichtigste`,
        intro: `Ausländer dürfen auf Zypern Immobilien kaufen. Der Ablauf ist für eine Wohnung in Paphos und eine Villa in Limassol gleich, und die teuersten Fehler passieren vor der Vertragsunterzeichnung.`,
        reqTitle: `Steuern und Kosten für Käufer`,
        req: [
          `Neubau vom Bauträger: 19% Mehrwertsteuer, für den Hauptwohnsitz unter Bedingungen 5%`,
          `Wird Mehrwertsteuer gezahlt, fallen keine Übertragungsgebühren an`,
          `Bestandsimmobilie: Übertragungsgebühren des Katasteramts von 3% bis 8%, derzeit um 50% ermäßigt`,
          `Stempelsteuer seit dem 1. Januar 2026 abgeschafft`,
          `Ein unabhängiger Anwalt und bei Bedarf ein Gutachter oder Ingenieur`,
          `Käufer außerhalb der EU brauchen eine Genehmigung nach Cap. 109`,
        ],
        stepsTitle: `Ablauf des Kaufs`,
        steps: [
          { t: `Eigener Anwalt vor jeder Zahlung`, d: `Ein unabhängiger Anwalt, der nur für Sie arbeitet. Klären Sie vorab, was mit der Reservierungsgebühr passiert, wenn der Kauf scheitert.` },
          { t: `Titel und Belastungen`, d: `Ein aktueller Grundbuchauszug vom Katasteramt: Eigentümer, Hypotheken, Verbote. Gibt es keinen eigenen Titel, müssen Sie den Grund kennen.` },
          { t: `Genehmigungen und Gebäude`, d: `Der Anwalt prüft Planungs- und Baugenehmigungen, ein Ingenieur prüft, ob das Gebaute ihnen entspricht.` },
          { t: `Vertrag und Zahlungen`, d: `Zahlungen an Baufortschritt gekoppelt. Den vollen Preis besser nicht vor der Übertragung des Titels zahlen.` },
          { t: `Hinterlegung des Vertrags`, d: `Den Vertrag innerhalb von sechs Monaten beim Bezirkskatasteramt hinterlegen. Das schützt den Käufer nach Gesetz 81(I)/2011.` },
          { t: `Genehmigung und Titel`, d: `Käufer außerhalb der EU erhalten die Erwerbsgenehmigung, danach wird der Titel auf den neuen Eigentümer übertragen.` },
        ],
        note: `Die vollständige Checkliste finden Sie im Artikel über die <a href="../../insights/property-due-diligence-cyprus/">Immobilienprüfung vor dem Kauf</a>. Ein Immobilienkauf allein begründet kein Aufenthaltsrecht, außer beim Daueraufenthalt durch Investition, wenn alle Bedingungen erfüllt sind. ZY IMMO ist kein Maklerbüro, die rechtliche Prüfung übernehmen unabhängige Anwälte. Quelle: ${src.dls}.`,
      },
      faqAdd: [
        { q: `Welche Steuern zahlt der Käufer einer Immobilie auf Zypern?`, a: `Auf Neubauten meist 19% Mehrwertsteuer oder 5% für den Hauptwohnsitz unter Bedingungen, dann keine Übertragungsgebühren. Bestandsimmobilien sind mehrwertsteuerfrei, dafür fallen Übertragungsgebühren an. Die Stempelsteuer wurde 2026 abgeschafft. Die genaue Rechnung macht Ihr Anwalt.` },
        { q: `Begleiten Sie auch Käufe in Nordzypern?`, a: `Nein. Wir arbeiten ausschließlich in der Republik Zypern, wo Käufe beim Katasteramt registriert werden.` },
      ],
    },

    'corporate-services': {
      meta: {
        title: `Firmenverwaltung auf Zypern: Sitz & Secretary | ZY IMMO`,
        description: `Sitzadresse, Company Secretary, jährliche Meldungen und laufende Verwaltung Ihrer zyprischen Gesellschaft, koordiniert über lizenzierte Anbieter.`,
      },
      h1: `Firmenverwaltung auf Zypern`,
      faqAdd: [],
    },
  },
};
