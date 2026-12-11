import type { ProjectText, Strings } from './types';

// TODO(Suheda): Finnish text is a draft based on the English content and the old fi.json.
// Please proofread it (or ask a Finnish-speaking friend) before deploying.

export const fi: Strings = {
  meta: {
    homeTitle: 'Suheda Sener · Ohjelmisto- ja järjestelmäkehittäjä, Oulu',
    homeDescription:
      'Tietotekniikan insinööriopiskelija Oulusta. Rakennan kokonaisia järjestelmiä: anturidatan käsittelyä, reaaliaikaista valvontaa, koneoppimiseen perustuvaa poikkeamien tunnistusta, taustajärjestelmiä ja käyttöliittymiä.',
    projectsTitle: 'Projektit · Suheda Sener',
    projectsDescription:
      'Suheda Senerin projekteja: Argus-metsäpalojen varhaisvaroitusjärjestelmä, HELIOS-telemetriavalvonta sekä full-stack-, mobiili- ja automaatioprojekteja.',
    notFoundTitle: 'Sivua ei löytynyt · Suheda Sener',
  },
  nav: { work: 'Työt', experience: 'Kokemus', skills: 'Osaaminen', contact: 'Yhteystiedot', projects: 'Projektit', mainLabel: 'Päävalikko' },
  skipLink: 'Siirry sisältöön',
  theme: { toDark: 'Vaihda tummaan teemaan', toLight: 'Vaihda vaaleaan teemaan' },
  langSwitch: { label: 'Kieli', other: 'In English', otherShort: 'EN' },
  cv: 'Lataa CV',
  hero: {
    hello: 'Hei, olen',
    role: 'Ohjelmisto- ja järjestelmäkehittäjä',
    lead: 'Olen tietotekniikan insinööriopiskelija Oulusta. Rakennan kokonaisia järjestelmiä: anturidatan käsittelyä, reaaliaikaista valvontaa, koneoppimiseen perustuvaa poikkeamien tunnistusta sekä niihin liittyviä taustajärjestelmiä ja käyttöliittymiä.',
    status: 'Avoin junioritehtäville · Oulu',
    sayHello: 'Ota yhteyttä',
    avatarAlt: 'Piirroskuva Suhedasta vilkuttamassa',
  },
  about: {
    eyebrow: 'Minusta',
    title: 'Anturit, data, mallit ja käyttöliittymät',
    paragraphs: [
      'Rakennan järjestelmiä alusta loppuun: anturisolmuja ja dataputkia, reaaliaikaista valvontaa, koneoppimiseen perustuvaa poikkeamien tunnistusta sekä taustajärjestelmiä ja käyttöliittymiä, jotka yhdistävät kaiken.',
      'Vaihdoin IT-alalle metallurgiainsinöörin opinnoista, kun huomasin voivani viettää tunteja ongelmia ratkoen ja työkaluja rakentaen huomaamatta ajan kulumista. Opintojeni aikana osallistuin myös korkeakoulujen yhteiseen Erasmus+ -projektiin Alankomaissa.',
      'Etsin junioritehtäviä ohjelmistokehityksen, järjestelmien, testiautomaation ja integraatioiden parista Suomessa.',
    ],
    educationLabel: 'Koulutus',
    degree: 'Insinööri (AMK), tietotekniikka',
    school: 'Oulun ammattikorkeakoulu',
    graduation: 'Valmistun toukokuussa 2027',
    gpa: 'Keskiarvo 4,97 / 5',
    basedLabel: 'Sijainti',
    based: 'Oulu',
    languagesLabel: 'Kielet',
    languages: [
      { name: 'Englanti', level: 'sujuva' },
      { name: 'Suomi', level: 'keskitaso, B1' },
      { name: 'Turkki', level: 'äidinkieli' },
    ],
  },
  work: {
    eyebrow: 'Valitut työt',
    title: 'Järjestelmiä, joita olen rakentanut',
    intro: 'Kaksi projektia, jotka näyttävät, miten työskentelen laitteiston, datan, mallien ja käyttöliittymien parissa.',
    problem: 'Ongelma',
    built: 'Mitä rakensin',
    stack: 'Teknologiat',
    result: 'Tulos',
    role: 'Roolini',
    readMore: 'Lue lisää',
    moreTitle: 'Muita projekteja',
    allProjects: 'Kaikki projektit kuvineen',
    inProgress: 'Kesken',
  },
  experience: {
    eyebrow: 'Kokemus',
    title: 'Työkokemus',
    jobs: [
      {
        role: 'Harjoittelija',
        company: 'Haltian Oy',
        period: '2/2026 – 4/2026',
        start: '2026-02',
        end: '2026-04',
        description:
          'Selvitin toistuvien Nextcloud-varmuuskopiointivirheiden juurisyitä tuotantoympäristössä ja arvioin mahdollisia korjauksia tiimin kanssa luotettavuuden ja tuotantovaikutusten kannalta.',
        tags: ['Nextcloud', 'Juurisyyanalyysi', 'Tuotantojärjestelmät'],
      },
      {
        role: 'Full-stack-kehittäjä',
        company: 'Wasala Oy',
        period: '1/2026 – 4/2026',
        start: '2026-01',
        end: '2026-04',
        description:
          'Rakensin Autotorin, ajoneuvoilmoituksia kokoavan palvelun, Node.js/Express-taustajärjestelmän: datan sisäänluku, normalisointi ja REST-rajapinnat. Toteutin haun, suodatuksen ja tekoälyavusteisia ominaisuuksia React/Vite-sovellukseen Scrum-tiimissä.',
        tags: ['Node.js', 'Express', 'REST-rajapinnat', 'React', 'Vite', 'Scrum'],
      },
      {
        role: 'Full-stack-kehittäjäharjoittelija',
        company: 'The Zimba Company Oy',
        period: '10/2025 – 1/2026',
        start: '2025-10',
        end: '2026-01',
        description:
          'Rakensin ominaisuuksia, myös LLM-pohjaisia toimintoja, monialustaisiin React Native -sovelluksiin ketterässä tiimissä.',
        tags: ['React Native', 'LLM-integraatio', 'Ketterä kehitys'],
      },
    ],
  },
  skills: {
    eyebrow: 'Osaaminen',
    title: 'Työkaluni',
    groups: [
      { title: 'Järjestelmät & IoT', items: ['MQTT', 'ESP32', 'Reaaliaikainen telemetria', 'Simulointi', 'Linux', 'Wireshark'] },
      {
        title: 'Testaus & DevOps',
        items: ['Automaatio- ja integraatiotestaus', 'Postman', 'Puppeteer', 'CI/CD', 'GitHub Actions', 'Git'],
      },
      { title: 'Ohjelmointikielet', items: ['Python', 'JavaScript', 'TypeScript', 'Java', 'Kotlin'] },
      {
        title: 'Backend & data',
        items: ['Node.js', 'Express', 'FastAPI', 'Spring Boot', 'REST-rajapinnat', 'PostgreSQL', 'MySQL', 'MongoDB'],
      },
      { title: 'Frontend', items: ['React', 'React Native', 'Next.js', 'Qt/QML', 'Tailwind CSS', 'Figma'] },
      {
        title: 'Pilvi & koneoppiminen',
        items: ['Azure', 'Render', 'Cloudflare', 'Random Forest', 'Poikkeamien tunnistus', 'LLM-integraatio'],
      },
    ],
  },
  contact: {
    eyebrow: 'Yhteystiedot',
    title: 'Sano hei',
    text: 'Etsitkö juniorikehittäjää ohjelmistojen, järjestelmien, testiautomaation tai integraatioiden pariin? Tai haluatko jutella projektista? Lähetä sähköpostia tai viesti LinkedInissä.',
    emailLabel: 'Sähköposti',
    copy: 'Kopioi',
    copied: 'Kopioitu',
    linkedin: 'LinkedIn',
    github: 'GitHub',
  },
  projectsPage: {
    title: 'Projektit',
    intro: 'Opinnäytetyöstä ja hackathonin finaalista koulu-, tiimi- ja omiin projekteihin.',
  },
  detail: {
    back: 'Kaikki projektit',
    links: 'Linkit',
    linkLabels: { github: 'Lähdekoodi GitHubissa', live: 'Sivusto', demo: 'Demovideo' },
    next: 'Seuraava projekti',
    previous: 'Edellinen projekti',
    screenshot: 'Kuvakaappaus:',
  },
  notFound: {
    title: 'Tämä sivu lähti omille teilleen',
    text: 'Etsimääsi sivua ei ole olemassa tai se on siirretty.',
    home: 'Takaisin etusivulle',
  },
  footer: { built: 'Tehty Reactilla ja Vitellä, valmiiksi renderöity staattiseksi HTML:ksi.', source: 'Lähdekoodi GitHubissa' },
};

export const fiProjects: Record<string, ProjectText> = {
  argus: {
    tagline: 'Metsäpalojen varhaisvaroitusjärjestelmä',
    context: 'Opinnäytetyö, 2026 · yhdessä Seraj Shekhin kanssa',
    summary:
      'Yhdistää ESP32-anturisolmut avoimeen ympäristödataan, tunnistaa poikkeamat Random Forest -mallilla ja selittää hälytykset LLM:n avulla.',
    problem:
      'Tunnistaa metsäpaloriskin varhaiset merkit yhdistämällä maastossa olevien antureiden mittaukset avoimeen ympäristödataan ja muuttaa havainnot hälytyksiksi, joiden perusteella voi toimia.',
    built: [
      'ESP32-anturisolmut ja avoin data (EFFIS, Ilmatieteen laitoksen avoin data) syöttävät dataputkea',
      'Random Forest -poikkeamantunnistin ympäristön aikasarjadatalle',
      'FastAPI- ja PostgreSQL-taustajärjestelmä',
      'Reaaliaikainen valvontanäkymä',
      'LLM-avusteinen hälytysten tulkinta OpenAI API:n kautta',
    ],
  },
  helios: {
    tagline: 'Telemetrian valvonta- ja simulointijärjestelmä',
    context: 'Qtathon 2025 · finalisti',
    summary:
      'Avaruuspuvun reaaliaikainen telemetria MQTT:n yli automaattisine turvallisuushälytyksineen sekä simulaattori, jolla hälytyslogiikkaa testataan ilman laitteistoa.',
    problem:
      'Avaruuspuvun turvallisuushälytysten täytyy toimia aina, mutta niiden testaamiseksi ei voi odottaa oikeaa laitteistoa tai oikeita hätätilanteita.',
    built: [
      'Avaruuspuvun reaaliaikainen telemetria ja elintoimintojen seuranta MQTT:n yli',
      'Automaattiset, monitasoiset turvallisuushälytykset ääni-ilmoituksin',
      'Simulaattori anturilukemille ja hätätilanteille, jolla hälytyslogiikka varmistetaan ilman laitteistoa',
      'Tehtävien suunnittelu ja seuranta',
    ],
    role: [
      'Toteutin telemetrian käsittelyn, simulaattorin ja MQTT-integraation',
      'Rakensin tehtävienhallinnan ja hälytysten käsittelyn',
      'Suunnittelin QML/Qt-käyttöliittymäkomponentit ja visualisoinnit',
    ],
    result: 'Qtathon 2025 -finalisti: top 10 noin 200 tiimistä.',
  },
  'x-it': {
    tagline: 'Pakohuonealusta',
    context: 'Erasmus+ -projekti alankomaalaisten opiskelijoiden kanssa',
    summary: 'Tablettisovellus check-iniin ja sosiaalinen mobiilisovellus pakohuoneille, laitteisto simuloituna.',
    problem:
      'Pakohuoneet tarvitsevat paikan päällä tapahtuvan check-inin, pulmien reaaliaikaisen seurannan ja varausten hallinnan, ja tiimin piti rakentaa se ilman fyysistä laitteistoa.',
    built: [
      'Tablettisovellus check-iniin QR-lippujen skannauksella',
      'Pulmien ja vihjeiden reaaliaikainen tila, laitteisto simuloituna Firebasessa',
      'Automaattinen istuntojen seuranta ja tilastot (aika, vihjeet, onnistuminen)',
      'Tulostaulut ja sosiaalinen mobiilisovellus pelaajille',
      'Yrityspuolen hallinta: huoneet, aikataulut, profiilit ja tilaukset',
    ],
    role: [
      'Backend-kehittäjä (osa-aikaisesti): pelien, pelaajien ja varausten toiminnot, varausten oikeellisuus ja datan johdonmukaisuus',
      'Toteutin yritysten rekisteröitymisen, huoneiden hallinnan ja aikataulutuksen',
      'Työskentelin Firebase-integraation parissa laitteiston simulointia varten',
      'Avustin Docker-konttien käyttöönotossa',
    ],
  },
  nordflix: {
    tagline: 'Full-stack-elokuvasovellus',
    context: 'Edistyneiden verkkosovellusten kurssi',
    summary:
      'Selaa elokuvia ja sarjoja, kirjoita arvosteluja, tallenna suosikkeja, liity ryhmiin ja katso Finnkinon näytösajat.',
    problem:
      'Tuoda maailmanlaajuinen elokuvadata (TMDb) ja Suomen elokuvateatterien aikataulut (Finnkino) yhteen sovellukseen arvostelujen, suosikkien ja ryhmien kanssa.',
    built: [
      'Elokuvien ja sarjojen selaus TMDb-rajapinnan tiedoilla',
      'Arvostelut, suosikit ja kiinnostuksen mukaiset ryhmät',
      'Näytösajat Finnkinon rajapinnasta välimuistilla tehostettuna',
      'Automaattiset yksikkö- ja integraatiotestit Mochalla',
    ],
    role: [
      'Kehitin full-stack-ominaisuuksia: käyttöliittymää ja taustarajapintoja',
      'Integroin TMDb- ja Finnkino-rajapinnat',
      'Kirjoitin automaattisia yksikkö- ja integraatiotestejä Mochalla',
      'Vastasin käyttöönotosta ja suorituskyvyn optimoinnista',
    ],
    result: 'Julkaistu ja käytössä Azuressa.',
  },
  matchnplay: {
    tagline: 'Urheilun otteluiden sopimisalusta',
    context: 'Oma projekti, kesken',
    summary: 'Taustajärjestelmä pelien järjestämiseen, joukkueiden muodostamiseen ja pelaajien väliseen viestintään.',
    problem: 'Pelaajat tarvitsevat helpon tavan löytää pelejä ja pelikavereita.',
    built: [
      'OTP-pohjainen kirjautuminen sähköpostivahvistuksella (kesken)',
      'Pelien luonti ja joukkueiden hallinta',
      'Chat ja palaute',
      'Docker-ympäristö taustajärjestelmälle ja tietokannalle, Redis-välimuisti',
    ],
    role: [
      'Aloitin projektin itsenäisesti huomattuani tarpeen',
      'Suunnittelen taustajärjestelmän arkkitehtuurin ja tietokantarakenteen',
      'Toteutan kirjautumisen, peli- ja joukkuelogiikan sekä viestinnän',
    ],
  },
  'duunitori-scraper': {
    tagline: 'Työpaikkailmoitusten automaatio',
    context: 'Oma projekti',
    summary: 'Puppeteer-työkalu, joka kerää Duunitorin työpaikkailmoitukset JSON-muotoon päivittäin.',
    problem: 'Saada Duunitorin työpaikkailmoitukset jäsenneltynä datana, kuin rajapinnasta, ja pitää ne ajan tasalla automaattisesti.',
    built: [
      'Puppeteer-skriptit, jotka poimivat tehtävänimikkeen, yrityksen ja tiedot',
      'Jäsennetyn datan vienti JSON-muotoon',
      'Kestävät valitsimet ja varalogiikka sivurakenteen muutoksia varten',
      'Päivittäiset ajot Windowsin Task Schedulerilla',
    ],
  },
  tastopia: {
    tagline: 'Reseptien jakosovellus',
    context: 'Ensimmäinen verkkokehityksen kouluprojekti · 4 hengen tiimi · 6 viikkoa',
    summary: 'Jaa, etsi ja arvostele reseptejä. Mukana kirjautuminen ja responsiivinen käyttöliittymä.',
    problem: 'Antaa ruoanlaittajille yksi paikka jakaa reseptejä, löytää uusia ja arvostella toistensa reseptejä.',
    built: [
      'Reseptien jakaminen kuvauksineen ja kuvineen',
      'Haku avainsanoilla tai kategorioilla, arvosanat ja arvostelut',
      'JWT-autentikointi Express-väliohjelmistolla',
      'Responsiivinen käyttöliittymä mobiiliin ja työpöydälle',
    ],
    role: [
      'Suunnittelin tietokantarakenteen PostgreSQL:llä ja Sequelizella',
      'Toteutin Express-rajapintoja hakuun ja kirjautumiseen',
      'Rakensin etusivun, reseptisivun ja hakutulokset',
    ],
    result: 'Arvosana 5/5.',
  },
  'twilio-motivation': {
    tagline: 'Tekstiviestiautomaatio',
    context: 'Oma projekti',
    summary: 'Node.js-työkalu, joka lähettää päivittäin motivoivan tekstiviestin Twilio API:n kautta.',
    problem: 'Lähettää joka päivä eri motivoiva viesti ilman käsityötä.',
    built: [
      'Ajastettu tekstiviestien lähetys node-cronilla',
      'Satunnaistetut päivän lainaukset ja muokattava vastaanottajalista',
      'Twilio API:n nopeusrajoitusten käsittely',
    ],
  },
  portfolio: {
    tagline: 'Henkilökohtainen verkkosivusto',
    summary:
      'Tämä sivusto: kaksikielinen ja valmiiksi renderöity staattiseksi HTML:ksi, jotta hakukoneet ja linkkien esikatselut näkevät oikean sisällön.',
    problem:
      'Portfolion täytyy latautua nopeasti, toimia puhelimella, englanniksi ja suomeksi, ja näyttää oikea sisältö rekrytoijien työkaluille ja linkkien esikatseluille.',
    built: [
      'React-komponentit renderöidään staattiseksi HTML:ksi build-vaiheessa Vitellä',
      'Englannin- ja suomenkieliset versiot omissa osoitteissaan',
      'Vaalea ja tumma teema sekä animaatiot, jotka huomioivat vähennetyn liikkeen asetuksen',
      'Sivukohtaiset otsikot, kuvaukset ja Open Graph -tagit sekä sivukartta',
    ],
  },
};
