import type { ProjectText, Strings } from './types';

// TODO(Suheda): Finnish text is a draft based on the English content and the old fi.json.
// Please proofread it (or ask a Finnish-speaking friend) before deploying.

export const fi: Strings = {
  meta: {
    homeTitle: 'Suheda Sener · Järjestelmä-, ohjelmisto- ja tekoälyinsinööri',
    homeDescription:
      'Tietotekniikan insinööriopiskelija, valmistun toukokuussa 2027. Järjestelmätekniikkaa, ohjelmistokehitystä ja sovellettua tekoälyä: tuotantojärjestelmien vianselvitystä, dataintegraatioita, IoT:tä ja LLM-sovelluksia. Etsin junioritehtäviä ja harjoittelupaikkoja.',
    projectsTitle: 'Projektit · Suheda Sener',
    projectsDescription:
      'Suheda Senerin projekteja: tekoälypohjainen tietojärjestelmä verkko-operaatioihin, opinnäytetyö metsäpalojen varhaisvaroituksesta, hackathonin finaaliin päässyt telemetriajärjestelmä sekä verkko-, mobiili- ja automaatioprojekteja.',
    notFoundTitle: 'Sivua ei löytynyt · Suheda Sener',
  },
  nav: { work: 'Työt', experience: 'Kokemus', skills: 'Osaaminen', contact: 'Yhteystiedot', projects: 'Projektit', mainLabel: 'Päävalikko', menu: 'Valikko' },
  skipLink: 'Siirry sisältöön',
  theme: { toDark: 'Vaihda tummaan teemaan', toLight: 'Vaihda vaaleaan teemaan' },
  langSwitch: { label: 'Kieli', other: 'In English', otherShort: 'EN' },
  cv: 'Lataa CV',
  hero: {
    hello: 'Hei, olen',
    role: 'Järjestelmä-, ohjelmisto- ja tekoälyinsinööri',
    lead: 'Opiskelen tietotekniikkaa Oulun ammattikorkeakoulussa (OAMK) ja valmistun toukokuussa 2027. Työskentelen järjestelmien, ohjelmistojen ja sovelletun tekoälyn parissa — tuotantojärjestelmien vianselvitystä, taustapalveluita ja dataintegraatioita, IoT-anturijärjestelmiä ja LLM-pohjaisia sovelluksia. Minusta on kiinnostavaa selvittää, miten järjestelmän osat toimivat yhdessä, ja muuttaa se käytännön ratkaisuiksi.',
    status: 'Etsin junioritehtäviä ja harjoittelupaikkoja · Suomi',
    sayHello: 'Ota yhteyttä',
    avatarAlt: 'Piirroskuva Suhedasta vilkuttamassa',
  },
  about: {
    eyebrow: 'Minusta',
    title: 'Vähän minusta',
    paragraphs: [
      'Pidän työstä, jossa järjestelmän eri osien täytyy toimia yhdessä: laitteet ja anturit, niiden tuottama data, sitä käsittelevät palvelut ja käyttöliittymät, joita ihmiset oikeasti käyttävät. Useimmissa projekteissani olen tehnyt montaa näistä samaan aikaan.',
      'Opiskelin alun perin metallurgiaa. Vaihdoin IT-alalle, kun huomasin, että pystyin ratkomaan ongelmia ja rakentamaan pieniä työkaluja tuntikausia huomaamatta ajan kulumista. Opintojeni aikana osallistuin myös korkeakoulujen yhteiseen Erasmus+ -projektiin Alankomaissa.',
      'Etsin nyt junioritehtävää tai harjoittelupaikkaa Suomesta. Minua kiinnostavat järjestelmätekniikka, tekoälytekniikka, ohjelmistokehitys, data ja integraatiot sekä testaus ja laadunvarmistus — tehtävät, joissa pääsen työskentelemään käyttöliittymien, palveluiden, datan ja infrastruktuurin parissa.',
    ],
    educationLabel: 'Koulutus',
    // CHECK(Suheda): use the exact degree name from your study records
    // (OAMK's Finnish name for the programme may be "tieto- ja viestintätekniikka").
    degree: 'Insinööri (AMK), tietotekniikka',
    school: 'Oulun ammattikorkeakoulu',
    graduation: 'Valmistun toukokuussa 2027',
    gpa: 'Keskiarvo 4,97 / 5',
    basedLabel: 'Sijainti',
    based: 'Suomi',
    languagesLabel: 'Kielet',
    languages: [
      { name: 'Englanti', level: 'sujuva' },
      { name: 'Suomi', level: 'B1 (YKI-keskitaso, arvosana 3 kaikissa osakokeissa)' },
      { name: 'Turkki', level: 'äidinkieli' },
    ],
  },
  work: {
    eyebrow: 'Poimintoja töistäni',
    title: 'Tärkeimmät projektini',
    problem: 'Ongelma',
    built: 'Mitä rakensin',
    builtTeam: 'Mitä tiimi rakensi',
    stack: 'Teknologiat',
    result: 'Tulos',
    role: 'Roolini',
    readMore: 'Lue lisää',
    moreTitle: 'Muita projekteja',
    allProjects: 'Kaikki projektit',
    inProgress: 'Kesken',
  },
  experience: {
    eyebrow: 'Kokemus',
    title: 'Työkokemus',
    jobs: [
      {
        role: 'Ohjelmistotekniikan harjoittelija',
        company: 'Haltian Oy',
        period: '2/2026 – 4/2026',
        start: '2026-02',
        end: '2026-04',
        description:
          'Selvitin Docker-pohjaisessa tuotantoympäristössä toistuvia Nextcloud-varmuuskopioinnin virheitä ja jäljitin niiden juurisyyt. Arvioin tiimin kanssa korjausvaihtoehtoja luotettavuuden, operatiivisen riskin ja tuotantovaikutusten kannalta. Järjestelmätekniikan työtä: juurisyyanalyysiä ja tuotantojärjestelmien ylläpitoa.',
        tags: ['Docker', 'Linux', 'Nextcloud', 'Vianselvitys', 'Tuotantojärjestelmät'],
      },
      {
        role: 'Ohjelmistoinsinööri (harjoittelu)',
        company: 'Wasala Oy',
        period: '1/2026 – 4/2026',
        start: '2026-01',
        end: '2026-04',
        description:
          'Rakensin taustapalveluita ja dataintegraatioita Autotoriin, ajoneuvoilmoituksia kokoavaan palveluun: palveluntarjoajien datan sisäänluku ja normalisointi, Node.js/Express-palvelut ja REST-rajapinnat. Toteutin myös haun, suodatuksen ja tekoälyavusteisia toimintoja React/Vite-käyttöliittymään osana Scrum-tiimiä — ohjelmistotekniikkaa yhdistettynä datajärjestelmien suunnitteluun ja rajapinta-arkkitehtuuriin.',
        tags: ['Node.js', 'Express', 'REST-rajapinnat', 'Dataintegraatio', 'React', 'Scrum'],
      },
      {
        role: 'Ohjelmistoinsinööriharjoittelija',
        company: 'The Zimba Company Oy',
        period: '10/2025 – 1/2026',
        start: '2025-10',
        end: '2026-01',
        description:
          'Rakensin ominaisuuksia monialustaisiin React Native -sovelluksiin ketterässä tiimissä, myös suuria kielimalleja (LLM) hyödyntäviä toimintoja osana mobiilikäyttökokemusta — mobiiliohjelmistotekniikkaa yhdistettynä sovellettuun tekoälyyn.',
        tags: ['React Native', 'TypeScript', 'LLM-integraatio', 'Sovellettu tekoäly', 'Ketterä kehitys'],
      },
    ],
  },
  skills: {
    eyebrow: 'Osaaminen',
    title: 'Osaaminen ja työkalut',
    groups: [
      { title: 'Järjestelmät ja IoT', items: ['MQTT', 'ESP32', 'Reaaliaikainen telemetria', 'Simulointi', 'Linux', 'Docker', 'Wireshark', 'Tuotantojärjestelmien vianselvitys'] },
      {
        title: 'Testaus ja DevOps',
        items: ['Automaatio- ja integraatiotestaus', 'pytest', 'Postman', 'Puppeteer', 'CI/CD', 'GitHub Actions', 'Git'],
      },
      { title: 'Ohjelmointikielet', items: ['Python', 'JavaScript', 'TypeScript', 'Java', 'Kotlin'] },
      {
        title: 'Backend ja data',
        items: ['Node.js', 'Express', 'FastAPI', 'Spring Boot', 'REST-rajapinnat', 'PostgreSQL', 'pgvector', 'MySQL', 'MongoDB', 'Dataputket'],
      },
      { title: 'Frontend', items: ['React', 'React Native', 'Next.js', 'Qt/QML', 'Tailwind CSS', 'Figma'] },
      {
        title: 'Sovellettu tekoäly, koneoppiminen ja pilvi',
        items: [
          'LLM-integraatio',
          'Gemini- ja OpenAI-rajapinnat',
          'RAG / hybridihaku',
          'Upotukset (pgvector)',
          'Kehotteiden suunnittelu',
          'Koneoppiminen (Random Forest)',
          'Poikkeamien tunnistus',
          'Tekoälyavusteinen kehitys',
          'Azure',
          'Render',
          'Cloudflare',
        ],
      },
    ],
  },
  contact: {
    eyebrow: 'Yhteystiedot',
    title: 'Ota yhteyttä',
    text: 'Jos haet tiimiisi junioria tai harjoittelijaa järjestelmätekniikan, tekoälyn, ohjelmistokehityksen, datan ja integraatioiden tai testauksen tehtäviin, tai haluat vain jutella projektista, kuulen sinusta mielelläni. Voit lähettää sähköpostia tai viestin LinkedInissä.',
    emailLabel: 'Sähköposti',
    write: 'Lähetä minulle sähköpostia',
    linkedin: 'LinkedIn',
    github: 'GitHub',
  },
  projectsPage: {
    title: 'Projektit',
    intro: 'Tekoälyhackathonin prototyyppi, opinnäytetyöni, hackathonin finaaliin päässyt telemetriajärjestelmä sekä matkan varrella tehdyt koulu-, tiimi- ja omat projektit.',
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
  footer: { built: 'Tehty Reactilla ja Vitellä', source: 'Lähdekoodi GitHubissa' },
};

export const fiProjects: Record<string, ProjectText> = {
  'elisa-echo': {
    tagline: 'Tekoälypohjainen tietojärjestelmä verkko-operaatioihin',
    context: 'Since AI Hackathon 2026 · Elisa-haasteen prototyyppi · tiimiprojekti',
    summary:
      'Prototyyppi, joka poimii operatiivista tietoa verkkosuunnittelijoiden ja kenttäinsinöörien keskusteluketjuista ja muuttaa sen todennettaviksi tietueiksi, joita voi hakea ja hyödyntää vianetsinnässä.',
    problem:
      'Suuri osa verkon toiminnan kannalta tärkeästä tiedosta ei päädy koskaan dokumentaatioon. Korjaus jaetaan keskusteluketjussa, se toimii, ketju hautautuu — ja seuraava insinööri aloittaa samasta oireesta tyhjästä. Valvonta kertoo, että linkki kaatui, mutta ei miksi.',
    teamBuilt: true,
    built: [
      'Tiedon poiminta Slack-ketjuista (Socket Mode): tunnistaa operatiivista tietoa sisältävät ketjut ja muodostaa rakenteisia tietueita, joissa jokainen väite viittaa lähdeviesteihinsä',
      'Entiteettilinkitys ja voimassaoloajat: tietueet sidotaan verkon kohteisiin (solmu, laiteluokka, sijainti, tapahtuma) ja niille määritellään voimassaoloaika',
      'Hybridihaku PostgreSQL-tietokannasta pgvector-upotuksilla, jolloin uusi solmu voi löytää vahvistetun korjauksen samankaltaisesta laitteesta, vaikka solmua ei olisi mainittu aiemmin',
      'Google Gemini -pohjainen poiminta ja näytön validointi; samankaltaiset tapaukset ryhmitellään ja ristiriidat näytetään rinnakkain',
      'Ohjattu vianetsintä: näyttöön perustuvat päätöspuut, tallennetut istunnot, muistiinpanot ja ”Toimiko se?” -palaute',
      'React 19/TypeScript-käyttöliittymä ja FastAPI-taustajärjestelmä Docker Compose -kontteina; 343 taustajärjestelmän testiä läpäisty viimeisessä täydessä ajossa',
    ],
    // TODO(Suheda): tiimiprojekti. Lisää oma osuutesi `role: ['…']`-kenttään.
    result:
      'Toimiva prototyyppi Since AI Hackathon 2026 -tapahtuman Elisa-haasteeseen Turussa. Taustajärjestelmä on testattu (343 testiä) ja rajoitukset on dokumentoitu — tuotantotason käyttöoikeuksien hallinta ja asiantuntijahyväksyntä puuttuvat vielä.',
  },
  argus: {
    tagline: 'Metsäpalojen varhaisvaroitusjärjestelmä',
    context: 'Opinnäytetyö, 2026 · yhdessä Seraj Shekhin kanssa',
    summary:
      'Varhaisvaroitusjärjestelmä, joka yhdistää maastoon sijoitettujen antureiden mittaukset avoimeen sää- ja paloaineistoon, tunnistaa poikkeavat olosuhteet Random Forest -mallilla ja selittää hälytykset selkeästi kielimallin avulla.',
    problem:
      'Metsäpaloriskin varoitusmerkit ovat hajallaan eri lähteissä. Halusimme yhdistää maastosta kerätyt anturimittaukset avoimeen ympäristödataan ja tehdä niistä hälytyksiä, joiden perusteella voi oikeasti toimia.',
    built: [
      'ESP32-anturisolmut, jotka mittaavat lämpötilaa, kosteutta ja kaasuja, MicroPython-ohjelmisto sekä Raspberry Pi 5 yhdyskäytävänä',
      'Dataputki, joka yhdistää anturidatan EFFISin ja Ilmatieteen laitoksen avoimeen dataan',
      'Random Forest -malli, joka on opetettu yli 15 000 EFFIS-palohavainnolla ja Ilmatieteen laitoksen säädatalla',
      'FastAPI- ja PostgreSQL-taustajärjestelmä sekä React-näkymä, jossa on Suomen maakuntien riskikartta',
      'Suomen- ja englanninkieliset hälytykset, jotka kielimalli selittää OpenAI API:n avulla',
    ],
    // CHECK(Suheda): confirm how you and Seraj split the work.
    role: [
      'Rakensin ja kytkin ESP32-anturisolmut ja kirjoitin niiden MicroPython-ohjelmiston. Suunnittelimme järjestelmän ja kirjoitimme opinnäytetyön yhdessä Serajin kanssa.',
    ],
    // CHECK(Suheda): confirm the prototype ran from sensors to dashboard.
    result:
      'Valmistui opinnäytetyönäni Oulun ammattikorkeakoulussa vuonna 2026. Tuloksena toimiva prototyyppi antureista valvontanäkymään asti.',
  },
  helios: {
    tagline: 'Telemetrian valvonta- ja simulointijärjestelmä',
    context: 'Qtathon 2025 · finalisti',
    summary:
      'Avaruuspuvun telemetriaa valvova sovellus, joka antaa turvallisuushälytyksiä reaaliajassa. Sisäänrakennetulla simulaattorilla hälytyksiä voi testata ilman oikeaa laitteistoa.',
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
  'privacy-inspector': {
    tagline: 'Tekoälyavusteinen tietosuojaskanneri',
    context: 'Tiimiprojekti (4 opiskelijaa) · tammi–helmikuu 2026',
    summary:
      'Työkalu, joka etsii tietokoneen sovellusdatasta ja verkkosivuilta henkilö- ja seurantatietoja. Sen jälkeen tekoäly arvioi tietosuojariskit ja ehdottaa, mitä niille kannattaa tehdä.',
    teamBuilt: true,
    built: [
      'Skanneri Windows-sovellusten datakansioille (JSON-, teksti- ja SQLite-tiedostot), joka tunnistaa henkilötietoja, kuten sähköpostiosoitteita ja puhelinnumeroita',
      'Verkkosivuskanneri, joka löytää seurantaskriptit, evästeet ja tiedonkeruun',
      'Tekoälyanalyysi Google Geminillä: löydösten luokittelu, riskiarvio ja korjausehdotukset',
      'FastAPI-taustajärjestelmä ja React/TypeScript-verkkokäyttöliittymä tuloksille',
    ],
    role: [
      'Pystytin FastAPI-taustajärjestelmän ja sen API-dokumentaation (Swagger)',
      'Rakensin Gemini-pohjaisen tekoälyanalyysipalvelun, mukaan lukien kehotteet ja riskisuositukset',
      'Yhdistin työpöytä- ja verkkosivuskannerit tekoälyanalyysiin ja osallistuin verkkosivuskannerin rakentamiseen',
      'Yhdistin React-käyttöliittymän skannausrajapintoihin',
    ],
  },
  'x-it': {
    tagline: 'Pakohuonealusta',
    context: 'Erasmus+ -projekti alankomaalaisten opiskelijoiden kanssa',
    summary:
      'Tablettisovellus pakohuoneen henkilökunnalle pelaajien check-iniin ja sosiaalinen mobiilisovellus pelaajille. Huoneen oikea laitteisto korvattiin simulaattorilla.',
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
      'Backend-kehittäjä (osa-aikaisesti): toteutin pelien, pelaajien ja varausten toiminnot ja huolehdin, että varaukset pysyivät oikeina ja data yhtenäisenä sovellusten välillä',
      'Toteutin yritysten rekisteröitymisen, huoneiden hallinnan ja aikataulutuksen',
      'Osallistuin Firebase-integraatioon, jolla tablettisovelluksen laitteisto simuloitiin',
      'Avustin Docker-konttien käyttöönotossa',
    ],
  },
  nordflix: {
    tagline: 'Full-stack-elokuvasovellus',
    context: 'Edistyneet verkkosovellukset -kurssi',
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
  'duunitori-scraper': {
    tagline: 'Työpaikkailmoitusten automaatio',
    context: 'Oma projekti',
    summary: 'Puppeteer-työkalu, joka kerää Duunitorin työpaikkailmoitukset JSON-muotoon päivittäin.',
    problem:
      'Halusin Duunitorin työpaikkailmoitukset jäsenneltynä datana, samaan tapaan kuin rajapinnasta, ja automaattisesti ajan tasalla.',
    built: [
      'Puppeteer-skriptit, jotka poimivat tehtävänimikkeen, yrityksen ja tiedot',
      'Jäsennetyn datan vienti JSON-muotoon',
      'Kestävät valitsimet ja varalogiikka sivurakenteen muutoksia varten',
      'Päivittäiset ajot Windowsin Task Schedulerilla',
    ],
    // CHECK(Suheda): confirm you built it alone.
    role: ['Oma projekti, jonka suunnittelin ja toteutin itse'],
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
    tagline: 'Päivittäinen tekstiviestiautomaatio',
    context: 'Oma projekti · 2025',
    summary:
      'Pieni TypeScript-botti, joka lähettää minulle joka aamu kello 7 motivoivan tekstiviestin, täysin automaattisesti GitHub Actionsin avulla.',
    problem:
      'Halusin pienen piristyksen jokaisen päivän alkuun ja samalla käytännön tavan harjoitella automaatiota ja ulkoisten rajapintojen käyttöä.',
    built: [
      'Hakee satunnaisen lainauksen ZenQuotes-rajapinnasta, ja jos rajapinta ei vastaa, käyttää varaviestiä',
      'Lisää lainaukseen lyhyen, satunnaisesti valitun kannustuksen',
      'Lähettää viestin tekstiviestinä Twilio-rajapinnan kautta',
      'Toimii automaattisesti joka aamu ajastetulla GitHub Actions -työnkululla, ja tunnukset on tallennettu salaisuuksina',
    ],
    role: ['Oma projekti, jonka suunnittelin ja toteutin itse'],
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
    role: ['Suunnittelin ja toteutin sivuston itse'],
  },
};
