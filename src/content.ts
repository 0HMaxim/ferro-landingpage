import { useEffect, useState, type Dispatch, type SetStateAction } from 'react'
export type Effects = { enabled: boolean; type: 'snow' | 'gold' | 'confetti'; density: number }
export type Named = { id: string; name: string; img: string; text: string }
export type Pack = { id: string; name: string; price: string; featured: boolean; features: string }
export type Step = { id: string; title: string; sub: string }
export type Media = { id: string; type: 'image' | 'video'; src: string; alt: string }
export type Content = {
  contact: { email: string; phone: string; whatsapp: string; address: string }
  hero: { img1: string; img2: string }
  drinks: Named[]
  events: Named[]
  formats: Named[]
  packs: Pack[]
  steps: Step[]
  media: Media[] // neueste zuerst
  effects: Effects
}

// v2: neue Testdaten. Bei Änderungen an der Datenstruktur Version erhöhen.
const KEY = 'ferro-content-v6'
export const newId = (): string => Math.random().toString(36).slice(2, 9)

// Testdaten – im Admin (#/admin) änderbar. Bild-Felder: URL oder data:-URL (Upload)
export const defaults: Content = {
  contact: { email: 'info@ferro-bar.de', phone: '+49 176 12345678', whatsapp: '4917612345678', address: 'Hamburg & Umgebung' },
  hero: { img1: '', img2: '' },
  drinks: [
    // Твои текущие
    ['Mojito', 'Frischer Minzklassiker mit Rum, Limette und Soda'],
    ['Aperol Spritz', 'Aperol, Prosecco und Soda mit Orangenscheibe'],
    ['Moscow Mule', 'Wodka, Ginger Beer und Limette im Kupferbecher'],
    ['Gin Tonic', 'Premium-Gin mit Tonic, Gurke und Wacholder'],
    ['Signature Cocktails', 'Hauskreationen, passend zu Ihrem Event'],
    ['Alkoholfrei', 'Virgin Mojito, Ipanema und weitere Mocktails'],

    // Neue Klassiker
    ['Espresso Martini', 'Wodka, Kaffeelikör und frischer Espresso mit Schaumkrone'],
    ['Old Fashioned', 'Bourbon, Zucker und Angostura, mit Orangenzeste serviert'],
    ['Negroni', 'Gin, Campari und roter Wermut zu gleichen Teilen'],
    ['Margarita', 'Tequila, Triple Sec und Limette mit Salzrand'],
    ['Cosmopolitan', 'Wodka, Cranberry, Limette und Orangenlikör'],
    ['Pornstar Martini', 'Vanillewodka, Passionsfrucht und ein Glas Prosecco dazu'],
    ['Whisky Sour', 'Whisky, Zitrone und Zucker, samtig mit Eiweißschaum'],
    ['Daiquiri', 'Weißer Rum, Limettensaft und Zuckersirup, pur und frisch'],
    ['Caipirinha', 'Cachaça mit gestoßener Limette, braunem Zucker und Eis'],
    ['Piña Colada', 'Rum, Ananas und Kokosnuss, cremig und tropisch'],
    ['Tequila Sunrise', 'Tequila, Orangensaft und Grenadine im Farbverlauf'],
    ['Hugo', 'Holunderblütensirup, Prosecco, Minze und Limette'],
    ['Lillet Wild Berry', 'Lillet Blanc mit Tonic und frischen Beeren'],
    ['Ipanema', 'Alkoholfrei mit Limette, braunem Zucker und Ginger Ale'],
    ['Virgin Colada', 'Alkoholfreie Variante mit Ananas, Kokos und Sahne'],
  ].map(([name, text]) => ({ id: newId(), name, img: '', text })),
  // ===== EVENTS (20 Einträge) =====
  events: [
    // Private Feiern
    ['Hochzeiten', 'Welcome-Drinks, Cocktailstunde und Nachtbar für Ihren großen Tag'],
    ['Geburtstage & Jubiläen', 'Runde Geburtstage und Jubiläen mit Drinks nach Ihrem Geschmack'],
    ['JGA & Junggesellenabschied', 'Die Bar für Mädelsabend und Jungs-Party, mit Cocktails und guter Laune'],
    ['Verlobung & Jahrestage', 'Ein stilvoller Toast auf Ihre besonderen Momente'],
    ['Abschlussfeiern & Babyparty', 'Abiball, Baby Shower oder Gender Reveal mit passenden Drinks und Mocktails'],
    ['Silvester & Weihnachten privat', 'Festliche Hausfeier mit Signature Drinks, Punsch und Glühwein'],

    // Firmenevents
    ['Firmen- & Weihnachtsfeiern', 'Professioneller Barservice für Sommerfest, Jubiläum und Weihnachtsfeier'],
    ['Produktpräsentationen & Markenlaunch', 'Eigene Drinks im Branding Ihrer Marke für einen starken Auftritt'],
    ['Eröffnungen', 'Office- oder Store-Opening mit Empfangsdrinks für Ihre Gäste'],
    ['Konferenzen & After-Work', 'Entspanntes Networking mit Barstation und Getränkekarte'],
    ['Teambuilding & Firmentage', 'Cocktail-Workshops und Barservice für Ihr Team'],
    ['Partnerempfänge & Kundenabende', 'Hochwertige Drinks für Geschäftsessen und exklusive Empfänge'],

    // Kultur & Öffentlich
    ['Vernissagen & Modeschauen', 'Elegante Drinks, passend zu Kunst, Mode und Atmosphäre'],
    ['Konzerte, Festivals & Märkte', 'Schneller Service und Barstationen für große Besucherzahlen'],
    ['Open-Air & Kinoabende', 'Cocktails unter freiem Himmel für Filmabende und Open-Air-Events'],
    ['Charity & Galaabende', 'Festlicher Rahmen für Benefizabende und Auktionen'],
    ['Messen & Pop-up-Events', 'Mobile Bar für Messestand, Pop-up-Store und Aktionstage'],

    // Sport & Saison
    ['Turniere, Golf & Regatten', 'Barservice am Spielfeldrand, auf dem Golfplatz oder am Hafen'],
    ['Rooftop- & Boots-Partys', 'Sommerliche Drinks mit Blick über Hamburg und die Elbe'],
    ['Winter-Events', 'Glühwein, Punsch und heiße Drinks für kalte Tage'],
  ].map(([name, text]) => ({ id: newId(), name, img: '', text })),


// ===== BAR-FORMATE (7 Einträge) – z. B. zu "drinks" hinzufügen =====
  formats: [
    ['Cocktailbar mit eigener Karte', 'Individuelle Getränkekarte, abgestimmt auf Ihr Event'],
    ['Alkoholfreie Bar', 'Kreative Mocktails, die auch ohne Alkohol begeistern'],
    ['Gin-, Spritz- & Whisky-Bar', 'Gin-Tonic-Bar, Spritz-Variationen sowie Whisky- und Rum-Tasting'],
    ['Cocktail-Workshop', 'Ihre Gäste mixen unter Anleitung selbst ihre Drinks'],
    ['Kaffee- & Limonadenbar', 'Specialty Coffee, hausgemachte Sirupe und frische Limonaden'],
    ['Flair-Show', 'Bartender mit Flair-Einlagen für den Wow-Effekt'],
    ['Themenbar', 'Retro, Tropical oder Great Gatsby, die Bar passend zu Ihrem Konzept'],
  ].map(([name, text]) => ({ id: newId(), name, img: '', text })),
  // features: eine Zeile = ein Punkt. Preise sind Testwerte!
  // In src/content.ts den Block `packs: [...]` in `defaults` durch diesen ersetzen.
// features: eine Zeile = ein Punkt. Preise sind Testwerte!
  packs: [
    {
      id: newId(), name: 'Basic', price: 'ab 29 € pro Person', featured: false,
      features: 'Klassische Cocktails: Mojito, Aperol Spritz, Gin Tonic\nSoftdrinks und Longdrinks\nBartender für 4 Stunden\nGläser, Eis und Zubehör\nAuf- und Abbau inklusive',
    },
    {
      id: newId(), name: 'Premium', price: 'ab 45 € pro Person', featured: true,
      features: 'Erweiterte Auswahl mit 10 Cocktails\n2 Signature Cocktails nach Ihrem Geschmack\nAlkoholfreie Mocktail-Auswahl\nBartender-Team für 5 Stunden\nDekoration der Barstation',
    },
    {
      id: newId(), name: 'Exclusive', price: 'Preis auf Anfrage', featured: false,
      features: 'Individuelle Getränkekarte\nPersonalisierte Signature Drinks\nBartender-Team nach Bedarf\nKomplettes Bar-Konzept\nPersönliche Beratung vor Ort',
    },
    {
      id: newId(), name: 'Hochzeit', price: 'ab 59 € pro Person', featured: true,
      features: 'Welcome-Drinks und Sektempfang\nCocktailstunde am Abend\nNachtbar bis Mitternacht\nSignature Drink für das Brautpaar\nBartender-Team für 6 Stunden\nBarstation im Hochzeitsstil dekoriert',
    },
    {
      id: newId(), name: 'Firmenfeier', price: 'ab 39 € pro Person', featured: false,
      features: 'Cocktailkarte mit Ihrem Branding\n2 Signature Drinks im Namen Ihrer Firma\nSchneller Service für große Gruppen\nAlkoholfreie Auswahl für alle Gäste\nRechnung auf die Firma',
    },
    {
      id: newId(), name: 'Cocktail-Workshop', price: 'ab 49 € pro Person', featured: false,
      features: 'Profi-Bartender zeigt Technik und Rezepte\nJeder Gast mixt 3 eigene Drinks\nAlle Zutaten und Barwerkzeuge inklusive\nPerfekt für JGA, Teambuilding und Geburtstage\nAuf Wunsch mit Mocktail-Variante',
    },
  ],

  steps: [
    ['Anfrage senden', 'Online oder WhatsApp'],
    ['Persönliche Beratung', '& Konzept'],
    ['Ihr individuelles Angebot', ''],
    ['Unvergessliches Event', ''],
  ].map(([title, sub]) => ({ id: newId(), title, sub })),
  media: ['Hochzeit an der Elbe', 'Signature Cocktails', 'Firmenfeier', 'Geburtstagsparty', 'Barstation am Abend', 'Terrassen-Event']
      .map((alt) => ({ id: newId(), type: 'image' as const, src: '', alt })),
  effects: { enabled: true, type: 'snow', density: 2 },
}

export function useContent(): [Content, Dispatch<SetStateAction<Content>>] {
  const [c, setC] = useState<Content>(() => {
    try { return { ...defaults, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') } } catch { return defaults }
  })
  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(c)) }
    catch { alert('Speicher voll. Bitte kleinere Bilder verwenden oder ein Backend anbinden.') }
  }, [c])
  return [c, setC]
}