import type { MarketId } from "@/lib/market";

export type IconCard = { icon: string; title: string; desc: string };
export type FaqCard = { q: string; a: string };

type MayaPage = {
  features: IconCard[];
  faqs: FaqCard[];
  seoParagraphs: string[];
  seoTitleBefore: string;
  seoTitleHighlight: string;
  valueExample: string;
};

type WhatsAppPage = {
  features: IconCard[];
  steps: { n: string; title: string; desc: string }[];
  featuresSubtitle: string;
};

type LocalSeoPage = {
  features: IconCard[];
  cities: string[];
  citiesBlurb: string;
  citiesTitle: string;
};

type BlogHero = {
  titleBefore: string;
  titleHighlight: string;
  sub: string;
};

const mayaUs: MayaPage = {
  features: [
    { icon: "📞", title: "24/7 Call Answering", desc: "No more missed calls for your Houston clinic. The AI picks up every time — nights, weekends, public holidays — in natural English." },
    { icon: "💬", title: "Live Website Chat", desc: "The same AI receptionist answers chat on your website in real time, so patients get instant replies without ever picking up the phone." },
    { icon: "🟢", title: "WhatsApp Integration", desc: "Booking confirmations, reminders, and follow-ups land straight in the patient's WhatsApp — the channel Houston patients already check first." },
    { icon: "🎙️", title: "Live Voice Agent", desc: "Patients can talk to the AI receptionist directly, in real time, and get a natural spoken conversation — not a robotic phone tree." },
    { icon: "📅", title: "Automated Appointment Booking", desc: "It checks your calendar and books the next available slot automatically, straight into your system. No human needed." },
    { icon: "🚨", title: "Emergency Triage", desc: "Detects bleeding, severe pain, swelling, and other urgent symptoms — alerts your front desk, holds an emergency slot, and offers an immediate transfer." },
    { icon: "✅", title: "Instant Confirmations & Reminders", desc: "Every booking is confirmed by WhatsApp and email immediately, with automatic reminders that cut no-shows before they happen." },
    { icon: "🔁", title: "Missed-Call Follow-Ups", desc: "Calls back missed numbers automatically so no Houston patient who tried to reach you is ever left hanging." },
    { icon: "🧠", title: "Trained on Your Clinic", desc: "Trained on your services, prices, hours, and FAQs — gives accurate answers without ever putting patients on hold." },
    { icon: "🎯", title: "Patient Qualification", desc: "Asks the right questions to qualify each caller before booking, so your calendar fills with patients who actually show up." },
    { icon: "🗣️", title: "Voice Notes Support", desc: "Patients who'd rather speak than type can send a voice note and still get booked — no app download required." },
    { icon: "📊", title: "Call & Chat Analytics Dashboard", desc: "See every call, chat, duration, outcome, and booking — in a live dashboard updated in real time." },
    { icon: "🔗", title: "Connects to Your System", desc: "Integrates with your existing clinic software or our EHR platform — no manual data entry, no double-booking." },
  ],
  faqs: [
    { q: "Does it sound natural?", a: "Yes. The AI speaks natural, fluent English — no accent issues, no hold music." },
    { q: "What if a patient has a complex query?", a: "It handles common questions automatically and escalates complex cases to your human staff via WhatsApp. For emergencies (bleeding, severe pain, swelling), it runs triage: alerts your front desk, holds an emergency slot, and offers an immediate transfer." },
    { q: "How long to set up?", a: "Typically 3–5 days. We train it on your clinic, test it, and go live." },
    { q: "Does it work with my existing number?", a: "Yes. We port your existing clinic number or set up a new dedicated line." },
    { q: "How many calls can it handle at once?", a: "Unlimited — it answers every call and website chat simultaneously. Unlike a human front desk, it never puts patients on hold or misses a call during peak hours, lunch, or after closing." },
    { q: "Will it reduce no-shows at my clinic?", a: "Yes. It sends automatic WhatsApp confirmations and reminders before each appointment, which typically cuts no-shows significantly for busy clinics." },
    { q: "How much does an AI receptionist cost for a Houston clinic?", a: "Pricing depends on your call volume and features. For most busy Houston and Texas clinics it costs a fraction of a full-time receptionist's salary while handling far more calls. Book a free demo and we'll quote based on your clinic." },
    { q: "Can it book appointments into my calendar?", a: "Yes. It qualifies the patient, checks the service and preferred time, and books the appointment directly — then confirms by email and WhatsApp, with the booking landing in your system instantly." },
    { q: "Is it only for dental clinics?", a: "No. It works for dental, aesthetic, dermatology, hair transplant, and multi-specialty clinics — any high-volume practice losing patients to missed calls. It's trained on your specific services and prices." },
  ],
  seoTitleBefore: "Built for",
  seoTitleHighlight: "High-Volume Clinics",
  valueExample:
    "Recovering even 5 missed bookings a day — at an average patient value of $500 — is over $40,000 a month in appointments you were already paying marketing to generate but losing at the phone.",
  seoParagraphs: [
    "If your clinic takes dozens of calls a day, your front desk is drowning. During peak hours the line is busy, patients hang up, and every unanswered call is a patient who just booked with the clinic down the road instead. Research shows clinics miss 25–40% of incoming calls at their busiest — and most callers never try again.",
    "An AI receptionist removes that ceiling. It answers every call and website chat at once, 24/7, in English — no hold music, no voicemail, no missed patients after hours or on weekends. While your staff handles the patient in the chair, the AI handles the twenty patients trying to reach you: answering price and timing questions, qualifying them, and booking appointments straight into your calendar.",
    "VALUE_PLACEHOLDER",
    "It also cuts your no-show rate with automatic confirmations and reminders, and gives you a record of every conversation — so you finally see how many patients are calling after hours. It works alongside your existing staff and phone number, not instead of them: your team stops firefighting the phone and starts closing high-value treatments.",
    "We built this for clinics right here in Houston, TX — from practices in Memorial and The Woodlands to Sugar Land, Katy, and Pearland — where patients are searching “dentist near me” or “AI answering service Houston” and expect an instant reply. If you’re a dental, aesthetic, or medical practice anywhere in the Houston metro or elsewhere in Texas, our AI receptionist is trained on your services and hours from day one, so every Houston-area caller gets a fast, accurate answer — not a busy signal.",
  ],
};

const mayaPk: MayaPage = {
  features: [
    { icon: "📞", title: "24/7 Call Answering", desc: "No more missed calls during peak OPD. Maya picks up every time — nights, weekends, and public holidays — in natural English." },
    { icon: "💬", title: "Live Website Chat", desc: "The same AI answers chat on your website in real time, so patients get instant replies without calling." },
    { icon: "🟢", title: "WhatsApp-First Follow-Up", desc: "Confirmations, reminders, and follow-ups land on WhatsApp — the channel Pakistan patients already use every day." },
    { icon: "🎙️", title: "Live Voice Agent", desc: "Patients can talk to Maya in real time — a natural conversation, not a robotic phone tree." },
    { icon: "📅", title: "Automated Appointment Booking", desc: "Checks your calendar and books the next available slot automatically. No human needed." },
    { icon: "🚨", title: "Emergency Triage", desc: "Detects urgent symptoms — alerts your front desk, holds an emergency slot, and offers an immediate transfer." },
    { icon: "✅", title: "Instant Confirmations & Reminders", desc: "Every booking confirmed on WhatsApp and email, with reminders that cut no-shows." },
    { icon: "🔁", title: "Missed-Call Follow-Ups", desc: "Calls back missed numbers automatically so no patient who tried to reach you is left hanging." },
    { icon: "🧠", title: "Trained on Your Clinic", desc: "Trained on your services, fees (PKR), hours, and FAQs — accurate answers without putting patients on hold." },
    { icon: "🎯", title: "Patient Qualification", desc: "Asks the right questions before booking so your calendar fills with patients who actually show up." },
    { icon: "🗣️", title: "Voice Notes Support", desc: "Patients who'd rather speak than type can send a voice note and still get booked." },
    { icon: "📊", title: "Call & Chat Analytics", desc: "See every call, chat, duration, outcome, and booking in a live dashboard." },
    { icon: "🔗", title: "Connects to Your System", desc: "Integrates with your calendar or our EHR — no double entry, no double-booking." },
  ],
  faqs: [
    { q: "Does it sound natural?", a: "Yes. Maya speaks natural, fluent English. WhatsApp workflows can also support Urdu + English for messaging." },
    { q: "What if a patient has a complex query?", a: "Common questions are handled automatically; complex cases escalate to your staff on WhatsApp. Emergencies trigger triage and transfer." },
    { q: "How long to set up?", a: "Typically 3–5 days. We train it on your clinic, test it, and go live." },
    { q: "Does it work with my existing number?", a: "Yes. We port your existing clinic number or set up a dedicated line." },
    { q: "How many calls can it handle at once?", a: "Unlimited — every call and website chat at once. Never on hold during peak OPD." },
    { q: "Will it reduce no-shows?", a: "Yes. Automatic WhatsApp confirmations and reminders typically cut no-shows for busy clinics." },
    { q: "How much does Maya cost in Pakistan?", a: "We publish PKR packages on the pricing page. Book a free demo and we'll recommend the right plan for your call volume." },
    { q: "Can it book into my calendar?", a: "Yes. It qualifies the patient, checks preferred time, books the appointment, and confirms on WhatsApp/email." },
    { q: "Is it only for dental clinics?", a: "No. Dental, skin/aesthetic, physio, gynecology, ENT, GP, labs, and multi-specialty clinics — any practice losing patients to missed calls." },
  ],
  seoTitleBefore: "Built for",
  seoTitleHighlight: "Busy Pakistan Clinics",
  valueExample:
    "Recovering even 5 missed bookings a day — at a typical consultation value — adds up to hundreds of thousands of rupees a month in appointments you were already paying to generate but losing at the phone.",
  seoParagraphs: [
    "If your clinic takes dozens of calls a day, your front desk is drowning. During peak OPD the line is busy, patients hang up or message another clinic on WhatsApp, and every unanswered call is a lost booking.",
    "An AI receptionist removes that ceiling. It answers every call and website chat at once, 24/7 — no hold music, no voicemail, no missed patients after hours. While your team treats the patient in the chair, Maya handles the queue: fees, timings, qualification, and booking.",
    "VALUE_PLACEHOLDER",
    "It also cuts no-shows with WhatsApp confirmations and reminders, and gives you a record of every conversation. It works with your staff and number — not instead of them.",
    "We build this for clinics across Pakistan — Karachi, Lahore, Islamabad, Faisalabad, and nationwide — where patients expect a fast reply on call or WhatsApp. Maya is trained on your services, fees, and hours from day one.",
  ],
};

const whatsappUs: WhatsAppPage = {
  features: [
    { icon: "⚡", title: "Instant Replies", desc: "Patients get a response within 5 seconds — any time of day. No waiting. No ghosting." },
    { icon: "📅", title: "Auto Appointment Booking", desc: "The AI qualifies the patient, checks availability, and confirms the slot — all on WhatsApp." },
    { icon: "🔔", title: "Reminders & Confirmations", desc: "Sends automated appointment reminders 24 hours and 1 hour before — dramatically reduces no-shows." },
    { icon: "💬", title: "Handles FAQs", desc: "Pricing, procedures, directions, availability — the AI answers in English, accurately, every time." },
    { icon: "🔁", title: "Re-engagement Campaigns", desc: "Automatically follows up with patients who haven't visited in 3–6 months. Brings them back." },
    { icon: "📊", title: "Conversation Analytics", desc: "See every conversation, lead status, and booking outcome in your clinic dashboard." },
  ],
  steps: [
    { n: "01", title: "Patient sends a WhatsApp message", desc: "Any question — pricing, availability, treatment info — the AI handles it immediately." },
    { n: "02", title: "AI qualifies and collects details", desc: "Gathers name, treatment interest, and preferred time — like a trained receptionist." },
    { n: "03", title: "Appointment booked and confirmed", desc: "Checks your calendar, books the slot, sends a confirmation — all within seconds." },
    { n: "04", title: "Automated reminders sent", desc: "Day-before and hour-before reminders reduce no-shows by up to 60%." },
  ],
  featuresSubtitle: "Every patient message handled. Every booking confirmed. Zero human effort required.",
};

const whatsappPk: WhatsAppPage = {
  features: [
    { icon: "⚡", title: "Instant Replies", desc: "Patients get a response within 5 seconds — any time of day. No waiting. No ghosting." },
    { icon: "📅", title: "Auto Appointment Booking", desc: "The AI qualifies the patient, checks availability, and confirms the slot — all on WhatsApp." },
    { icon: "🔔", title: "Reminders & Confirmations", desc: "Automated reminders 24 hours and 1 hour before — cuts no-shows for busy OPDs." },
    { icon: "💬", title: "Urdu + English FAQs", desc: "Fees, procedures, directions, availability — answered naturally in Urdu and English." },
    { icon: "🔁", title: "Re-engagement Campaigns", desc: "Follows up with patients who haven't visited in months. Brings them back." },
    { icon: "📊", title: "Conversation Analytics", desc: "See every chat, lead status, and booking outcome in your clinic dashboard." },
  ],
  steps: [
    { n: "01", title: "Patient sends a WhatsApp message", desc: "Any question — fees, availability, treatment info — the AI handles it immediately in Urdu or English." },
    { n: "02", title: "AI qualifies and collects details", desc: "Gathers name, treatment interest, and preferred time — like a trained receptionist." },
    { n: "03", title: "Appointment booked and confirmed", desc: "Checks your calendar, books the slot, sends a WhatsApp confirmation — within seconds." },
    { n: "04", title: "Automated reminders sent", desc: "Day-before and hour-before reminders reduce no-shows by up to 60%." },
  ],
  featuresSubtitle: "Every WhatsApp inquiry handled. Every booking confirmed. Built for how Pakistan patients already message clinics.",
};

const localSeoUs: LocalSeoPage = {
  features: [
    { icon: "📍", title: "Google Business Profile", desc: "Full optimisation of your GBP listing — photos, categories, hours, Q&A, posts, and review responses." },
    { icon: "🗺️", title: "Google Maps Ranking", desc: "Local citation building, NAP consistency, and map pack optimisation to rank #1 in your area." },
    { icon: "⭐", title: "Review Generation", desc: "Automated post-appointment review requests that grow your Google rating to 4.9+ stars fast." },
    { icon: "🔍", title: "Local Keyword Targeting", desc: "'Dentist in Midtown', 'aesthetic clinic River Oaks' — we rank you for every local search your patients make." },
    { icon: "📄", title: "Local Landing Pages", desc: "Area-specific pages that rank for neighbourhood searches — Downtown, The Heights, Montrose, and more." },
    { icon: "🔗", title: "Citation & Link Building", desc: "50+ local directory listings and local backlinks that signal authority to Google." },
  ],
  cities: ["Houston", "Los Angeles", "Chicago", "Dallas", "Austin", "San Antonio", "Phoenix", "Miami"],
  citiesTitle: "Cities We Operate In",
  citiesBlurb: "Local SEO for clinics in major US cities.",
};

const localSeoPk: LocalSeoPage = {
  features: [
    { icon: "📍", title: "Google Business Profile", desc: "Full optimisation of your GBP — photos, categories, hours, Q&A, posts, and review responses." },
    { icon: "🗺️", title: "Google Maps Ranking", desc: "Citations, NAP consistency, and map pack work so you rank #1 in your area." },
    { icon: "⭐", title: "Review Generation", desc: "Automated post-appointment review requests that grow your Google rating fast." },
    { icon: "🔍", title: "Local Keyword Targeting", desc: "'Dentist in DHA Lahore', 'skin clinic Karachi' — we rank you for searches patients actually make." },
    { icon: "📄", title: "Local Landing Pages", desc: "Area pages for DHA, Gulberg, Clifton, F-7, and other neighbourhoods patients search." },
    { icon: "🔗", title: "Citation & Link Building", desc: "Local directory listings and backlinks that signal authority to Google in Pakistan." },
  ],
  cities: ["Karachi", "Lahore", "Islamabad", "Rawalpindi", "Faisalabad", "Multan", "Peshawar", "Hyderabad"],
  citiesTitle: "Cities We Serve in Pakistan",
  citiesBlurb: "Local SEO for clinics across major Pakistan cities — and nationwide.",
};

const blogUs: BlogHero = {
  titleBefore: "Clinic Growth Across the",
  titleHighlight: "United States",
  sub: "Location-focused insights for dental and aesthetic clinics — from Houston to New York, Los Angeles to Chicago.",
};

const blogPk: BlogHero = {
  titleBefore: "Clinic Growth Across",
  titleHighlight: "Pakistan",
  sub: "Practical insights for doctors and clinics — WhatsApp booking, local SEO, and AI reception from Karachi to Islamabad.",
};

export function getMayaPageContent(market: MarketId): MayaPage {
  return market === "pk" ? mayaPk : mayaUs;
}

export function getWhatsAppPageContent(market: MarketId): WhatsAppPage {
  return market === "pk" ? whatsappPk : whatsappUs;
}

export function getLocalSeoPageContent(market: MarketId): LocalSeoPage {
  return market === "pk" ? localSeoPk : localSeoUs;
}

export function getBlogHeroContent(market: MarketId): BlogHero {
  return market === "pk" ? blogPk : blogUs;
}

export function getAuditCitySuggestions(market: MarketId): string[] {
  return market === "pk"
    ? ["Karachi", "Lahore", "Islamabad", "Rawalpindi", "Faisalabad", "Multan", "Peshawar", "Hyderabad", "Sialkot", "Quetta"]
    : ["Houston", "Dallas", "Austin", "San Antonio", "Sugar Land", "Katy", "The Woodlands", "Los Angeles", "Miami", "Chicago"];
}

export function getAuditCityPlaceholder(market: MarketId): string {
  return market === "pk" ? "e.g. Lahore, Karachi, Islamabad" : "e.g. Houston, Dallas, Austin";
}
