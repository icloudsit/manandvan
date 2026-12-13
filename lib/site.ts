// Central site configuration — single source of truth for NAP (Name, Address, Phone)
// and business details used across pages, metadata and structured data.

export const SITE = {
  name: "Man and Van Oxfordshire",
  legalName: "Man and Van Oxfordshire",
  url: "https://www.manandvanoxfordshire.co.uk",
  domain: "manandvanoxfordshire.co.uk",
  tagline:
    "Reliable, affordable man and van, removals and courier services across Oxford & Oxfordshire",
  description:
    "Man and Van Oxfordshire offers affordable, fully-insured man and van, house removals, office moves, student moves, furniture removals and packing services across Oxford and the whole of Oxfordshire. Open 7 days a week — call 07733 154444 for a free, no-obligation quote.",
  phone: "07733 154444",
  phoneDisplay: "07733 154444",
  phoneIntl: "+447733154444",
  email: "info@manandvanoxfordshire.co.uk",
  whatsapp: "https://wa.me/447733154444",
  gmb: "https://share.google/KyVwtBeaGtf6fdl0s",

  address: {
    streetAddress: "Prama House, 267 Banbury Rd",
    addressLocality: "Summertown",
    addressRegion: "Oxford",
    postalCode: "OX2 7HT",
    addressCountry: "GB",
  },
  fullAddress: "Prama House, 267 Banbury Rd, Summertown, Oxford OX2 7HT",
  geo: { latitude: 51.7784, longitude: -1.2626 },
  mapLink:
    "https://www.google.com/maps/search/?api=1&query=Prama+House+267+Banbury+Rd+Summertown+Oxford+OX2+7HT",
  mapEmbed:
    "https://www.google.com/maps?q=Prama+House,+267+Banbury+Rd,+Summertown,+Oxford+OX2+7HT&z=15&output=embed",

  hours: [
    { day: "Monday", opens: "08:00", closes: "21:30" },
    { day: "Tuesday", opens: "08:00", closes: "21:30" },
    { day: "Wednesday", opens: "08:00", closes: "21:30" },
    { day: "Thursday", opens: "08:00", closes: "21:30" },
    { day: "Friday", opens: "08:00", closes: "21:30" },
    { day: "Saturday", opens: "08:00", closes: "21:30" },
    { day: "Sunday", opens: "09:00", closes: "17:00" },
  ],
} as const;

export function hoursSummary(): string {
  return "Mon–Sat: 8am–9:30pm · Sun: 9am–5pm";
}

export function telHref(phone: string = SITE.phone): string {
  return `tel:${phone.replace(/\s+/g, "")}`;
}
