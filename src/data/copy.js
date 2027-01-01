// All visible text for the site, in English (en) and simple everyday Tamil (ta).
// Brand names (K2D2, Exide, Amaron, Dolphin ...) stay in English on purpose: that is how
// customers say and search them. Nothing here is an offer or a claim the shop did not make.
import { BUSINESS } from "./business";

const PHONE = BUSINESS.phoneDisplay;
const EMAIL = BUSINESS.email;

export const COPY = {
  en: {
    code: "en",
    htmlLang: "en-IN",
    path: "/",
    otherPath: "/ta",
    switchLabel: "தமிழ்",
    switchTitle: "தமிழில் பார்க்க",
    switchLang: "ta",
    brandSub: "Kolambakkam, Chengalpattu",
    nav: { products: "Products", photos: "Photos", reviews: "Reviews", nearby: "Nearby areas", visit: "Visit", faq: "Questions" },
    call: "Call",
    whatsapp: "WhatsApp",
    directions: "Directions",
    quickActions: "Quick actions",
    homeLabel: "K2D2 Batteries home",
    mainNav: "Main",
    hero: {
      h1: ["", "Battery", " and ", "water purifier", " shop in Kolambakkam, near Padalam and Madurantakam"],
      text1:
        "K2D2 Batteries is a shop at Plot No. 13, Anand Nagar Phase II, Kolambakkam, Palayanur (Chengalpattu district, 603308), 3 km from Padalam and 13 km from Madurantakam. We sell car, bike, auto and heavy-vehicle batteries, home inverters, lithium batteries, RO water purifiers, solar systems and water motor pumps. ",
      hours: "Open every day, 8 AM to 8 PM.",
      callWord: "Call",
      waMessage: "Hi K2D2, I need help with a battery or water purifier.",
      photoAlt: "K2D2 Batteries shop front in Kolambakkam",
      caption: "Our shop in Kolambakkam",
      otherLangLine: {
        lang: "ta",
        text: "பேட்டரி மற்றும் RO வாட்டர் பியூரிபையர் கடை – கொளம்பாக்கம், செங்கல்பட்டு. தினமும் காலை 8 முதல் இரவு 8 வரை. ",
        linkText: "தமிழில் பார்க்க →",
      },
      factRating: (n) => `${n} ratings on Google Maps`,
      starsLabel: (r) => `Rated ${r} out of 5`,
      factHoursTitle: "8 AM – 8 PM",
      factHoursText: "Open every day of the week",
      factPlaceTitle: "Kolambakkam",
      factPlaceText: "About 15 km by road from Chengalpattu town",
    },
    products: {
      h2: "Products",
      lede: "Tell us your vehicle or inverter model, or where your water comes from, and we will tell you what fits.",
      batteries: {
        h3: "Batteries",
        tags: ["Car", "Bike", "Auto", "Heavy vehicle", "Home inverter", "Lithium"],
        text: "Exide, Amaron and Microtek are on our shelves. Bring the old battery or send us a photo of it.",
        cta: "Ask about a battery",
        msg: "Hi K2D2, I need a battery. My vehicle / inverter model is: ",
        alt: "Exide and Amaron batteries on the shelves at K2D2",
      },
      purifiers: {
        h3: "RO water purifiers",
        tags: ["RO", "Dolphin", "Aqua Sonnet"],
        text: "Purifiers are on display in the shop. Tell us if your water is from a borewell, a tank or a supply line.",
        cta: "Ask about a purifier",
        msg: "Hi K2D2, I want to buy an RO water purifier. My water source is: ",
        alt: "RO water purifier boxes (Dolphin, Aqua Sonnet) on a shelf at K2D2",
      },
      solar: {
        h3: "Solar systems",
        text: "Solar systems for homes. Call or message us with what you want to run on it.",
        cta: "Ask about solar",
        msg: "Hi K2D2, I want to know about solar systems for my home.",
      },
      pumps: { h3: "Water motor pumps", text: "Call to check which pumps are in stock.", cta: "Call" },
    },
    gallery: { h2: "Photos of the shop", before: "Photos from our ", link: "Google Maps listing", after: "." },
    reviews: {
      h2: "Reviews on Google",
      count: (n) => `${n} ratings on Google Maps`,
      starsLabel: (r) => `Rated ${r} out of 5 on Google`,
      cta: "Read or write a review",
      fallbackMeta: "Google review",
      reply: "Reply from K2D2",
      note: "",
    },
    nearby: {
      h2: "How far we are from nearby towns",
      lede: "The shop is in Kolambakkam, Chengalpattu district. Distances are by road, rounded to the nearest kilometre.",
      caption: "Road distance from K2D2 Batteries to nearby towns",
      thTown: "Town",
      thDist: "Distance from the shop",
      km: "km",
    },
    visit: {
      h2: "Visit the shop",
      address: "Address",
      addressLines: ["Plot No. 13, Anand Nagar Phase II", "Kolambakkam, Chengalpattu", "Tamil Nadu 603308"],
      open: "Open",
      hoursLong: "Every day, 8:00 AM – 8:00 PM",
      phone: "Phone and WhatsApp",
      email: "Email",
      mapTitle: "K2D2 Batteries on Google Maps",
    },
    faq: {
      h2: "Questions people ask",
      items: [
        {
          q: "Where is K2D2 Batteries located?",
          a: "Plot No. 13, Anand Nagar Phase II, Kolambakkam, Chengalpattu, Tamil Nadu 603308. Tap “Directions” on this page to open the exact spot on Google Maps.",
        },
        {
          q: "Is there a battery or water purifier shop near Chengalpattu?",
          a: "Yes. K2D2 Batteries is in Kolambakkam, about 15 km by road from Chengalpattu town, 13 km from Madurantakam and 3 km from Padalam. We sell batteries and RO water purifiers, and we are open every day from 8 AM to 8 PM.",
        },
        { q: "What are your opening hours?", a: "We are open every day, Monday to Sunday, from 8:00 AM to 8:00 PM." },
        {
          q: "Do you sell water purifiers in Chengalpattu?",
          a: `Yes. We sell RO water purifiers, including Dolphin and Aqua Sonnet models. Call or WhatsApp ${PHONE} with your water source and we will suggest a model.`,
        },
        {
          q: "Which batteries do you have?",
          a: "Car, bike, auto and heavy-vehicle batteries, home inverter batteries and lithium batteries. Brands on our shelves include Exide, Amaron, Microtek and Luminous.",
        },
        {
          q: "Do you also sell solar systems and motor pumps?",
          a: "Yes. We sell solar systems and water motor pumps. Call to check what is in stock today.",
        },
        {
          q: "How can I contact K2D2?",
          a: `Call or WhatsApp ${PHONE}, or email ${EMAIL}. You can also walk in to the shop in Kolambakkam.`,
        },
      ],
    },
    footer: {
      about: "Batteries, RO water purifiers, solar systems and motor pumps in Kolambakkam, Chengalpattu.",
      addressH: "Address",
      openLine: (h) => `Open every day, ${h}`,
      contactH: "Contact",
      waLabel: "WhatsApp",
      waMsg: "Hi K2D2",
      mapsLabel: "Google Maps listing",
      copyright: "© 2027 K2D2 Batteries & Motor Pumps, Chengalpattu 603308. All rights reserved.",
      credit: "Reviews and photos are from our Google Maps listing.",
    },
    // Used by the structured data.
    schema: {
      pageName: "Battery & Water Purifier Shop, Kolambakkam near Madurantakam | K2D2",
      pageDesc:
        "Battery and RO water purifier shop in Kolambakkam, 3 km from Padalam and 13 km from Madurantakam. Car, bike, inverter and lithium batteries. Open daily 8 AM to 8 PM.",
      storeDesc:
        "Car, bike, auto and heavy-vehicle batteries, home inverters, lithium batteries, RO water purifiers, solar systems and water motor pumps in Kolambakkam, Chengalpattu.",
      offers: [
        "Car, Bike, Auto and Heavy Vehicle Batteries",
        "Home Inverter Batteries",
        "Lithium Batteries",
        "RO Water Purifiers",
        "Solar Systems",
        "Water Motor Pumps",
      ],
      knowsAbout: ["Car batteries", "Bike batteries", "Inverter batteries", "Lithium batteries", "RO water purifiers", "Solar systems", "Water motor pumps"],
    },
  },

  ta: {
    code: "ta",
    htmlLang: "ta-IN",
    path: "/ta",
    otherPath: "/",
    switchLabel: "English",
    switchTitle: "Read in English",
    switchLang: "en",
    brandSub: "கொளம்பாக்கம், செங்கல்பட்டு",
    nav: { products: "பொருட்கள்", photos: "படங்கள்", reviews: "விமர்சனங்கள்", nearby: "அருகில் உள்ள ஊர்கள்", visit: "கடைக்கு வர", faq: "கேள்விகள்" },
    call: "அழைக்க",
    whatsapp: "வாட்ஸ்அப்",
    directions: "வழி காட்டு",
    quickActions: "விரைவு செயல்கள்",
    homeLabel: "K2D2 Batteries முகப்பு",
    mainNav: "முக்கிய மெனு",
    hero: {
      h1: ["கொளம்பாக்கத்தில் ", "பேட்டரி", " மற்றும் ", "வாட்டர் பியூரிபையர்", " கடை – படாளம், மதுராந்தகம் அருகில்"],
      text1:
        "K2D2 Batteries கடை Plot No. 13, Anand Nagar Phase II, Kolambakkam, Palayanur (Chengalpattu district, 603308) என்ற முகவரியில் உள்ளது. படாளத்தில் இருந்து 3 கி.மீ, மதுராந்தகத்தில் இருந்து 13 கி.மீ தூரம். கார், பைக், ஆட்டோ, கனரக வாகன பேட்டரிகள், வீட்டு இன்வெர்ட்டர், லித்தியம் பேட்டரி, RO வாட்டர் பியூரிபையர், சோலார் சிஸ்டம், தண்ணீர் மோட்டார் பம்ப் எல்லாம் எங்களிடம் கிடைக்கும். ",
      hours: "தினமும் காலை 8 மணி முதல் இரவு 8 மணி வரை திறந்திருக்கும்.",
      callWord: "அழைக்க:",
      waMessage: "வணக்கம் K2D2, எனக்கு பேட்டரி அல்லது வாட்டர் பியூரிபையர் பற்றி உதவி வேண்டும்.",
      photoAlt: "கொளம்பாக்கத்தில் K2D2 Batteries கடையின் முன்புறம்",
      caption: "கொளம்பாக்கத்தில் உள்ள எங்கள் கடை",
      otherLangLine: {
        lang: "en",
        text: "Battery and RO water purifier shop in Kolambakkam, Chengalpattu. Open daily 8 AM to 8 PM. ",
        linkText: "Read in English →",
      },
      factRating: (n) => `Google Maps-ல் ${n} மதிப்பீடுகள்`,
      starsLabel: (r) => `5-க்கு ${r} மதிப்பீடு`,
      factHoursTitle: "காலை 8 – இரவு 8",
      factHoursText: "வாரத்தின் எல்லா நாளும் திறந்திருக்கும்",
      factPlaceTitle: "கொளம்பாக்கம்",
      factPlaceText: "செங்கல்பட்டு நகரில் இருந்து சாலை வழியாக சுமார் 15 கி.மீ",
    },
    products: {
      h2: "பொருட்கள்",
      lede: "உங்கள் வண்டி அல்லது இன்வெர்ட்டர் மாடல் என்ன, அல்லது உங்கள் தண்ணீர் எங்கிருந்து வருகிறது என்று சொல்லுங்கள். எது பொருந்தும் என்று நாங்கள் சொல்கிறோம்.",
      batteries: {
        h3: "பேட்டரிகள்",
        tags: ["கார்", "பைக்", "ஆட்டோ", "கனரக வாகனம்", "வீட்டு இன்வெர்ட்டர்", "லித்தியம்"],
        text: "கடையில் Exide, Amaron, Microtek பேட்டரிகள் உள்ளன. பழைய பேட்டரியை கொண்டு வாருங்கள் அல்லது அதன் போட்டோவை அனுப்புங்கள்.",
        cta: "பேட்டரி பற்றி கேட்க",
        msg: "வணக்கம் K2D2, எனக்கு பேட்டரி வேண்டும். என் வண்டி / இன்வெர்ட்டர் மாடல்: ",
        alt: "K2D2 கடை அலமாரியில் Exide, Amaron பேட்டரிகள்",
      },
      purifiers: {
        h3: "RO வாட்டர் பியூரிபையர்",
        tags: ["RO", "Dolphin", "Aqua Sonnet"],
        text: "கடையில் பியூரிபையர்கள் காட்சிக்கு வைக்கப்பட்டுள்ளன. உங்கள் தண்ணீர் போர்வெல், டேங்க் அல்லது குழாய் இணைப்பு – எது என்று சொல்லுங்கள்.",
        cta: "பியூரிபையர் பற்றி கேட்க",
        msg: "வணக்கம் K2D2, எனக்கு RO வாட்டர் பியூரிபையர் வேண்டும். என் தண்ணீர் வருவது: ",
        alt: "K2D2 கடை அலமாரியில் RO வாட்டர் பியூரிபையர் பெட்டிகள் (Dolphin, Aqua Sonnet)",
      },
      solar: {
        h3: "சோலார் சிஸ்டம்",
        text: "வீடுகளுக்கான சோலார் சிஸ்டம். நீங்கள் எதை இயக்க வேண்டும் என்று அழைத்து அல்லது மெசேஜ் செய்து சொல்லுங்கள்.",
        cta: "சோலார் பற்றி கேட்க",
        msg: "வணக்கம் K2D2, என் வீட்டுக்கு சோலார் சிஸ்டம் பற்றி தெரிந்துகொள்ள வேண்டும்.",
      },
      pumps: { h3: "தண்ணீர் மோட்டார் பம்ப்", text: "எந்த பம்புகள் இருப்பில் உள்ளன என்று அழைத்து கேளுங்கள்.", cta: "அழைக்க" },
    },
    gallery: { h2: "கடையின் படங்கள்", before: "படங்கள் எங்கள் ", link: "Google Maps பக்கத்தில்", after: " இருந்து எடுக்கப்பட்டவை." },
    reviews: {
      h2: "Google-ல் விமர்சனங்கள்",
      count: (n) => `Google Maps-ல் ${n} மதிப்பீடுகள்`,
      starsLabel: (r) => `Google-ல் 5-க்கு ${r} மதிப்பீடு`,
      cta: "விமர்சனம் படிக்க அல்லது எழுத",
      fallbackMeta: "Google விமர்சனம்",
      reply: "K2D2 பதில்",
      note: "விமர்சனங்கள் வாடிக்கையாளர்கள் எழுதியபடியே (ஆங்கிலத்தில்) காட்டப்படுகின்றன.",
    },
    nearby: {
      h2: "அருகில் உள்ள ஊர்களில் இருந்து தூரம்",
      lede: "கடை செங்கல்பட்டு மாவட்டம், கொளம்பாக்கத்தில் உள்ளது. தூரம் சாலை வழியாக, அருகிலுள்ள கிலோமீட்டருக்கு மாற்றி கொடுக்கப்பட்டுள்ளது.",
      caption: "K2D2 Batteries கடையில் இருந்து அருகில் உள்ள ஊர்களுக்கு சாலை தூரம்",
      thTown: "ஊர்",
      thDist: "கடையில் இருந்து தூரம்",
      km: "கி.மீ",
    },
    visit: {
      h2: "கடைக்கு வாருங்கள்",
      address: "முகவரி",
      addressLines: ["Plot No. 13, Anand Nagar Phase II", "Kolambakkam, Chengalpattu", "Tamil Nadu 603308"],
      open: "திறந்திருக்கும் நேரம்",
      hoursLong: "தினமும், காலை 8:00 – இரவு 8:00",
      phone: "போன் / வாட்ஸ்அப்",
      email: "மின்னஞ்சல்",
      mapTitle: "Google Maps-ல் K2D2 Batteries",
    },
    faq: {
      h2: "பலர் கேட்கும் கேள்விகள்",
      items: [
        {
          q: "K2D2 Batteries எங்கே உள்ளது?",
          a: "Plot No. 13, Anand Nagar Phase II, Kolambakkam, Chengalpattu, Tamil Nadu 603308. Google Maps-ல் சரியான இடத்தைப் பார்க்க இந்தப் பக்கத்தில் “வழி காட்டு” பட்டனை அழுத்துங்கள்.",
        },
        {
          q: "செங்கல்பட்டு அருகில் பேட்டரி அல்லது வாட்டர் பியூரிபையர் கடை இருக்கிறதா?",
          a: "ஆம். K2D2 Batteries கொளம்பாக்கத்தில் உள்ளது. செங்கல்பட்டு நகரில் இருந்து சாலை வழியாக சுமார் 15 கி.மீ, மதுராந்தகத்தில் இருந்து 13 கி.மீ, படாளத்தில் இருந்து 3 கி.மீ தூரம். பேட்டரிகள் மற்றும் RO வாட்டர் பியூரிபையர் விற்கிறோம். தினமும் காலை 8 முதல் இரவு 8 வரை திறந்திருக்கும்.",
        },
        { q: "கடை எத்தனை மணிக்கு திறந்திருக்கும்?", a: "திங்கள் முதல் ஞாயிறு வரை, தினமும் காலை 8:00 மணி முதல் இரவு 8:00 மணி வரை திறந்திருக்கும்." },
        {
          q: "செங்கல்பட்டில் வாட்டர் பியூரிபையர் விற்கிறீர்களா?",
          a: `ஆம். Dolphin, Aqua Sonnet உட்பட RO வாட்டர் பியூரிபையர்கள் விற்கிறோம். உங்கள் தண்ணீர் எங்கிருந்து வருகிறது என்று ${PHONE} எண்ணுக்கு அழைத்து அல்லது வாட்ஸ்அப் செய்து சொல்லுங்கள். பொருத்தமான மாடலை நாங்கள் சொல்கிறோம்.`,
        },
        {
          q: "என்னென்ன பேட்டரிகள் கிடைக்கும்?",
          a: "கார், பைக், ஆட்டோ, கனரக வாகன பேட்டரிகள், வீட்டு இன்வெர்ட்டர் பேட்டரி, லித்தியம் பேட்டரி. கடையில் Exide, Amaron, Microtek, Luminous பிராண்டுகள் உள்ளன.",
        },
        {
          q: "சோலார் சிஸ்டம், மோட்டார் பம்ப் விற்கிறீர்களா?",
          a: "ஆம். சோலார் சிஸ்டம் மற்றும் தண்ணீர் மோட்டார் பம்ப் விற்கிறோம். இன்று எது இருப்பில் உள்ளது என்று அழைத்து கேளுங்கள்.",
        },
        {
          q: "K2D2-ஐ எப்படி தொடர்பு கொள்வது?",
          a: `${PHONE} எண்ணுக்கு அழைக்கலாம் அல்லது வாட்ஸ்அப் செய்யலாம். ${EMAIL} முகவரிக்கு மின்னஞ்சலும் அனுப்பலாம். கொளம்பாக்கத்தில் உள்ள கடைக்கு நேரிலும் வரலாம்.`,
        },
      ],
    },
    footer: {
      about: "கொளம்பாக்கம், செங்கல்பட்டில் பேட்டரிகள், RO வாட்டர் பியூரிபையர், சோலார் சிஸ்டம், மோட்டார் பம்ப்.",
      addressH: "முகவரி",
      openLine: () => "தினமும் திறந்திருக்கும், காலை 8 – இரவு 8",
      contactH: "தொடர்புக்கு",
      waLabel: "வாட்ஸ்அப்",
      waMsg: "வணக்கம் K2D2",
      mapsLabel: "Google Maps பக்கம்",
      copyright: "© 2027 K2D2 Batteries & Motor Pumps, செங்கல்பட்டு 603308. அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.",
      credit: "விமர்சனங்களும் படங்களும் எங்கள் Google Maps பக்கத்தில் இருந்து எடுக்கப்பட்டவை.",
    },
    schema: {
      pageName: "பேட்டரி & வாட்டர் பியூரிபையர் கடை – கொளம்பாக்கம், மதுராந்தகம் அருகில் | K2D2",
      pageDesc:
        "கொளம்பாக்கத்தில் பேட்டரி மற்றும் RO வாட்டர் பியூரிபையர் கடை. படாளத்தில் இருந்து 3 கி.மீ, மதுராந்தகத்தில் இருந்து 13 கி.மீ. கார், பைக், இன்வெர்ட்டர், லித்தியம் பேட்டரிகள். தினமும் காலை 8 – இரவு 8.",
      storeDesc:
        "கொளம்பாக்கம், செங்கல்பட்டில் கார், பைக், ஆட்டோ, கனரக வாகன பேட்டரிகள், வீட்டு இன்வெர்ட்டர், லித்தியம் பேட்டரி, RO வாட்டர் பியூரிபையர், சோலார் சிஸ்டம், தண்ணீர் மோட்டார் பம்ப்.",
      offers: ["கார், பைக், ஆட்டோ, கனரக வாகன பேட்டரிகள்", "வீட்டு இன்வெர்ட்டர் பேட்டரிகள்", "லித்தியம் பேட்டரிகள்", "RO வாட்டர் பியூரிபையர்", "சோலார் சிஸ்டம்", "தண்ணீர் மோட்டார் பம்ப்"],
      knowsAbout: ["கார் பேட்டரி", "பைக் பேட்டரி", "இன்வெர்ட்டர் பேட்டரி", "லித்தியம் பேட்டரி", "RO வாட்டர் பியூரிபையர்", "சோலார் சிஸ்டம்", "தண்ணீர் மோட்டார் பம்ப்"],
    },
  },
};

export const LANGS = ["en", "ta"];
export const getCopy = (lang) => COPY[lang] || COPY.en;
