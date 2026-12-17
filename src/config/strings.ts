/**
 * Bilingual microcopy dictionary (en / hi).
 *
 * Scope (plan D2): navigation, buttons, chips, eyebrows, short titles,
 * safety lines and footer labels. Long-form body copy stays English —
 * full-page translation is backlog. Missing hi keys fall back to en.
 */

export type Lang = "en" | "hi";

const en = {
  // Chrome
  "nav.home": "Home",
  "nav.care": "Care",
  "nav.shop": "Shop",
  "nav.how": "How it works",
  "nav.help": "Help",
  "nav.account": "Account",
  "nav.pets": "My pets",
  "nav.appointments": "Appointments",
  "nav.orders": "Orders",
  "nav.cart": "Cart",
  "header.serving": "Serving Dhanbad",
  "header.myAccount": "My account",
  "header.checkArea": "Check service area",
  "toggle.label": "Language",
  // Hero
  "hero.eyebrow": "Serving Dhanbad — dogs & cats",
  "hero.titleLead": "Care that knows",
  "hero.titleAccent": "your pet",
  "hero.titleTail": "by name.",
  "hero.ctaPrimary": "Check my locality",
  "hero.ctaVets": "Meet the vets",
  "hero.ctaWhatsapp": "WhatsApp us",
  "hero.ctaHelp": "Need help?",
  "hero.chip1": "Registered vets only",
  "hero.chip2": "Home visits across Dhanbad",
  "hero.chip3": "Pay on delivery",
  "hero.chip4": "Emergency guidance, not guesses",
  "hero.trustTitle": "Checked local partners",
  "hero.trustSub": "Credentials before listings",
  // Trust strip
  "trust.where": "Where we work",
  "trust.check": "Check your address",
  "trust.line": "Registered veterinarians · verified local sellers · pay on delivery · Dhanbad only",
  "trust.manual": "Localities are confirmed manually before any booking or delivery.",
  // Services
  "services.eyebrow": "Ways we help",
  "services.title": "From the daily bowl to the next vet visit.",
  "services.vet": "Meet your vet",
  "services.shop": "Stock the basics",
  "services.coverage": "We come to you",
  "services.records": "Keep their story",
  // How it works
  "how.eyebrow": "How it works",
  "how.title": "Book in minutes. Track every step.",
  "how.cta": "See the full journey",
  "how.step1": "Tell us your locality",
  "how.step2": "Choose care or essentials",
  "how.step3": "Partners confirm",
  "how.step4": "Follow every step",
  // What we are / are not
  "weAre.title": "What we are — and what we are not",
  "weAre.are": "We are",
  "weAre.arent": "We are not",
  "weAre.r1": "A local care coordinator",
  "weAre.r2": "Pay on delivery",
  "weAre.r3": "Manual coverage checks",
  "weAre.r4": "Registered vets only",
  "weAre.x1": "An emergency or ambulance service",
  "weAre.x2": "A prescription-medicine seller",
  "weAre.x3": "An unverified marketplace",
  "weAre.x4": "An online-payments app",
  // Emergency
  "emergency.title": "Emergency?",
  "emergency.step1": "For bites, seizures, collapse, poisoning or severe distress, contact a veterinarian or human medical service immediately.",
  "emergency.step2": "We coordinate visits — we are not an ambulance service.",
  "emergency.link": "Read the safety guidance",
  // Verified partners
  "verified.title": "Verified partners",
  "verified.empty": "No partner is verified yet. Credential checks and agreements come before anyone appears here — the directory shows Demo listings only for now.",
  "verified.ctaPartners": "Express partner interest",
  "verified.ctaHow": "How verification works",
  // Community card
  "community.eyebrow": "Community care",
  "community.title": "Care beyond your home",
  "community.link": "Read the guidance",
  // CTA
  "cta.eyebrow": "No guesswork",
  "cta.title": "See if we reach your street.",
  "cta.primary": "Check service area",
  "cta.secondary": "Explore how it works",
  // Transparency
  "transparency": "Partner names, prices, and hours appear only after verification.",
  "transparency.link": "About the service",
  // Policy blocks
  "policy.price.title": "Price before you pay",
  "policy.price.body": "See the full quote before checkout — delivery ₹39, free over ₹499.",
  "policy.confirm.title": "Nothing is confirmed early",
  "policy.confirm.body": "Bookings and orders stay requests until your partner accepts.",
  "policy.pay.title": "What you pay on delivery",
  "policy.pay.body": "The order total, in cash or UPI. No card data, no hidden charges.",
  // Footer
  "footer.service": "Service",
  "footer.company": "Company",
  "footer.support": "Support",
  "footer.help": "Help & support",
  "footer.hours": "Hours",
  "footer.phone": "Phone/WhatsApp",
  "footer.email": "Email",
  "footer.payNote": "Pay on delivery only.",
};

const hi: Partial<Record<keyof typeof en, string>> = {
  // Chrome
  "nav.home": "होम",
  "nav.care": "देखभाल",
  "nav.shop": "दुकान",
  "nav.how": "कैसे काम करता है",
  "nav.help": "मदद",
  "nav.account": "खाता",
  "nav.pets": "मेरे पालतू",
  "nav.appointments": "अपॉइंटमेंट",
  "nav.orders": "ऑर्डर",
  "nav.cart": "कार्ट",
  "header.serving": "धनबाद में सेवा में",
  "header.myAccount": "मेरा खाता",
  "header.checkArea": "सेवा क्षेत्र जाँचें",
  "toggle.label": "भाषा",
  // Hero
  "hero.eyebrow": "धनबाद में सेवा — कुत्ते और बिल्लियाँ",
  "hero.titleLead": "जो आपके पालतू को",
  "hero.titleAccent": "नाम से",
  "hero.titleTail": "पहचानती है।",
  "hero.ctaPrimary": "मेरा इलाका जाँचें",
  "hero.ctaVets": "पशु चिकित्सक देखें",
  "hero.ctaWhatsapp": "WhatsApp पर बात करें",
  "hero.ctaHelp": "मदद चाहिए?",
  "hero.chip1": "केवल पंजीकृत डॉक्टर",
  "hero.chip2": "धनबाद भर में घर पर विज़िट",
  "hero.chip3": "डिलीवरी पर भुगतान",
  "hero.chip4": "आपातकालीन दिशानिर्देश, अनुमान नहीं",
  "hero.trustTitle": "जाँचे हुए स्थानीय पार्टनर",
  "hero.trustSub": "लिस्टिंग से पहले साख की जाँच",
  // Trust strip
  "trust.where": "हम कहाँ काम करते हैं",
  "trust.check": "अपना पता जाँचें",
  "trust.line": "पंजीकृत पशु चिकित्सक · सत्यापित स्थानीय विक्रेता · डिलीवरी पर भुगतान · केवल धनबाद",
  "trust.manual": "किसी भी बुकिंग या डिलीवरी से पहले इलाका हाथ से पुष्ट किया जाता है।",
  // Services
  "services.eyebrow": "जिसमें हम मदद करते हैं",
  "services.title": "रोज़ के भोजन से अगले वेट विज़िट तक।",
  "services.vet": "अपना डॉक्टर चुनें",
  "services.shop": "ज़रूरी सामान भरें",
  "services.coverage": "हम आपके पास आते हैं",
  "services.records": "उनकी कहानी संभालें",
  // How it works
  "how.eyebrow": "कैसे काम करता है",
  "how.title": "मिनटों में बुकिंग। हर कदम की जानकारी।",
  "how.cta": "पूरी प्रक्रिया देखें",
  "how.step1": "अपना इलाका बताएं",
  "how.step2": "देखभाल या सामान चुनें",
  "how.step3": "पार्टनर पुष्टि करते हैं",
  "how.step4": "हर कदम देखें",
  // What we are / are not
  "weAre.title": "हम क्या हैं — और क्या नहीं",
  "weAre.are": "हम हैं",
  "weAre.arent": "हम नहीं हैं",
  "weAre.r1": "स्थानीय देखभाल समन्वय सेवा",
  "weAre.r2": "डिलीवरी पर भुगतान",
  "weAre.r3": "हाथ से कवरेज जाँच",
  "weAre.r4": "केवल पंजीकृत डॉक्टर",
  "weAre.x1": "आपातकालीन या एम्बुलेंस सेवा",
  "weAre.x2": "प्रिस्क्रिप्शन दवाओं की दुकान",
  "weAre.x3": "असत्यापित बाज़ार",
  "weAre.x4": "ऑनलाइन भुगतान ऐप",
  // Emergency
  "emergency.title": "आपात स्थिति?",
  "emergency.step1": "काटने, दौरे, बेहोशी, ज़हर या गंभीर तकलीफ़ में तुरंत पशु चिकित्सक या मानव चिकित्सा सेवा से संपर्क करें।",
  "emergency.step2": "हम विज़िट का समन्वय करते हैं — एम्बुलेंस सेवा नहीं।",
  "emergency.link": "सुरक्षा दिशानिर्देश पढ़ें",
  // Verified partners
  "verified.title": "सत्यापित पार्टनर",
  "verified.empty": "अभी कोई पार्टनर सत्यापित नहीं है। साख और समझौतों की जाँच के बाद ही कोई यहाँ दिखता है — फ़िलहाल डायरेक्टरी में केवल Demo लिस्टिंग हैं।",
  "verified.ctaPartners": "पार्टनर बनने में रुचि दें",
  "verified.ctaHow": "सत्यापन कैसे होता है",
  // Community card
  "community.eyebrow": "समुदाय देखभाल",
  "community.title": "आपके घर से आगे की देखभाल",
  "community.link": "दिशानिर्देश पढ़ें",
  // CTA
  "cta.eyebrow": "कोई अनुमान नहीं",
  "cta.title": "देखें, हम आपकी गली तक पहुँचते हैं या नहीं।",
  "cta.primary": "सेवा क्षेत्र जाँचें",
  "cta.secondary": "कैसे काम करता है देखें",
  // Transparency
  "transparency": "पार्टनर के नाम, कीमतें और समय सत्यापन के बाद ही दिखते हैं।",
  "transparency.link": "सेवा के बारे में",
  // Policy blocks
  "policy.price.title": "भुगतान से पहले कीमत",
  "policy.price.body": "चेकआउट से पहले पूरा कोट देखें — डिलीवरी ₹39, ₹499 से ऊपर मुफ़्त।",
  "policy.confirm.title": "जल्दी कुछ भी पुष्ट नहीं",
  "policy.confirm.body": "बुकिंग और ऑर्डर अनुरोध रहते हैं जब तक पार्टनर स्वीकार न करे।",
  "policy.pay.title": "डिलीवरी पर जो चुकाते हैं",
  "policy.pay.body": "ऑर्डर का कुल योग, नकद या UPI से। कोई कार्ड डेटा नहीं, कोई छिपा शुल्क नहीं।",
  // Footer
  "footer.service": "सेवा",
  "footer.company": "कंपनी",
  "footer.support": "सहायता",
  "footer.help": "मदद और सहायता",
  "footer.hours": "समय",
  "footer.phone": "फ़ोन/WhatsApp",
  "footer.email": "ईमेल",
  "footer.payNote": "केवल डिलीवरी पर भुगतान।",
};

export const strings: Record<Lang, Record<keyof typeof en, string>> = {
  en,
  hi: { ...en, ...hi } as Record<keyof typeof en, string>,
};

export type StringKey = keyof typeof en;
