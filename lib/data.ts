// Content data for services, service areas, testimonials, FAQs and blog posts.
// Structured to power both the UI and the JSON-LD structured data.

export type Service = {
  slug: string;
  name: string;
  short: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  features: string[];
  includes: string[];
  image: string;
  icon: string;
};

export type Area = {
  slug: string;
  name: string;
  blurb: string;
};

export type Testimonial = {
  name: string;
  location: string;
  rating: number;
  text: string;
};

export type Review = {
  id: string;
  name: string;
  location: string;
  rating: number;
  date: string;
  service: string;
  text: string;
};

export type Faq = { q: string; a: string };

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "quote"; text: string };

export type BlogPost = {
  slug: string;
  title: string;
  metaDescription: string;
  date: string;
  readTime: string;
  category: string;
  excerpt: string;
  image: string;
  content: Block[];
};

export const IMAGES = {
  hero: "/images/1.webp",
  intro: "/images/2.webp",
  about: "/images/3.webp",
  gallery: [
    "/images/4.webp",
    "/images/5.webp",
    "/images/6.webp",
    "/images/7.webp",
    "/images/8.webp",
    "/images/9.webp",
  ],
};

export const SERVICES: Service[] = [
  {
    slug: "man-and-van",
    name: "Man and Van",
    short:
      "Two strong movers and a clean, fully-equipped van for moves of any size — hourly or fixed price.",
    metaTitle: "Man and Van Oxford | Man with a Van Oxfordshire | 07733 154444",
    metaDescription:
      "Need a man and van in Oxford? Friendly, fully-insured man and van service across Oxfordshire. Two-person teams, open 7 days a week. Call 07733 154444 for a free quote.",
    intro:
      "Our man and van service is the flexible, affordable way to move when you don't need a full removal company. You get two careful, experienced movers and a clean, well-maintained van for as long as you need us — paid by the hour or as a fixed price agreed up front.",
    features: [
      "Two-person team as standard — faster loading and safer lifting",
      "Available 7 days a week, including evenings until 9:30pm",
      "Fixed price or hourly rate — no hidden extras",
      "Fully insured with Goods in Transit cover",
      "Clean, modern vans with blankets, straps and trolleys",
      "Local Oxford team that knows the city and surrounding villages",
    ],
    includes: [
      "Two experienced movers and a fully-equipped van",
      "Loading and unloading of your items",
      "Furniture blankets, straps and a sack trolley",
      "Goods in Transit insurance on every job",
      "Free advice on how to pack and prepare",
    ],
    image: "/images/1.webp",
    icon: "truck",
  },
  {
    slug: "house-removals",
    name: "House Removals",
    short:
      "Stress-free home moves across Oxfordshire — from studio flats to family homes, with careful handling.",
    metaTitle: "House Removals Oxford & Oxfordshire | Home Moves | 07733 154444",
    metaDescription:
      "Affordable house removals in Oxford and Oxfordshire. Careful, fully-insured home moves for flats and family homes. Free quotes — call 07733 154444.",
    intro:
      "Moving home is one of life's biggest jobs, so we treat it that way. Our house removal service covers everything from a one-bedroom flat to a four-bedroom family home, with a calm, careful team that protects your floors, walls and furniture throughout.",
    features: [
      "Full or part load house moves",
      "Careful handling of furniture, white goods and boxes",
      "Dismantling and reassembly of beds and wardrobes",
      "Protective covers for floors and door frames",
      "Fixed, transparent pricing agreed before moving day",
      "Experienced local team with hundreds of completed moves",
    ],
    includes: [
      "Two or more movers depending on the size of your home",
      "A suitably-sized van (Transit or Luton) for your belongings",
      "Furniture blankets, straps and trolleys",
      "Careful loading, transport and unloading",
      "Goods in Transit insurance",
    ],
    image: "/images/2.webp",
    icon: "home",
  },
  {
    slug: "office-removals",
    name: "Office & Commercial Removals",
    short:
      "Minimal-disruption office and business relocations, including IT, desks, filing and furniture.",
    metaTitle: "Office Removals Oxford | Commercial Moves | 07733 154444",
    metaDescription:
      "Professional office and commercial removals in Oxford and Oxfordshire. Move desks, IT, filing and furniture with minimal downtime. Call 07733 154444.",
    intro:
      "We understand that a business move means lost hours, so we plan around you. Our office removal team relocates desks, chairs, IT equipment, filing and furniture quickly and safely — often outside core working hours to keep your business running.",
    features: [
      "Out-of-hours and weekend moves to avoid downtime",
      "Careful handling of IT, monitors and office equipment",
      "Dismantling and rebuilding of desks and workstations",
      "Labelled boxes and systematic loading for a fast set-up",
      "Discreet, uniformed and professional team",
      "One point of contact from quote to completion",
    ],
    includes: [
      "Site survey and clear, fixed quote",
      "Experienced commercial moving team",
      "Protective packing of monitors and IT",
      "Desk dismantling and reassembly",
      "Flexible scheduling to suit your business",
    ],
    image: "/images/5.webp",
    icon: "building",
  },
  {
    slug: "student-moves",
    name: "Student Moves",
    short:
      "Quick, budget-friendly moves for Oxford students — rooms, shared houses and storage runs.",
    metaTitle: "Student Moves Oxford | Student Removals | 07733 154444",
    metaDescription:
      "Affordable student moves in Oxford. Quick man and van removals for rooms, shared houses, halls and storage. Student-friendly prices — call 07733 154444.",
    intro:
      "Oxford is the student capital of the world, and we've helped thousands of students move between halls, shared houses and term-time lets. Our student moves are fast, cheap and timed around term dates — so you can settle in without the stress.",
    features: [
      "Budget-friendly pricing designed for students",
      "Moves between halls, houses and private lets",
      "Quick single-room moves and shared-house clear-outs",
      "Help with storage between terms",
      "Flexible slots around lectures and exam periods",
      "Friendly team used to Oxford's narrow streets and colleges",
    ],
    includes: [
      "Two movers and a van sized to your room contents",
      "Loading and unloading at both ends",
      "Furniture blankets and straps",
      "Fixed price agreed before the move",
      "Friendly, reliable local service",
    ],
    image: "/images/6.webp",
    icon: "cap",
  },
  {
    slug: "furniture-removals",
    name: "Furniture & Large Item Removals",
    short:
      "Single items to full van loads — sofas, beds, white goods, eBay and Gumtree collections.",
    metaTitle: "Furniture Removals Oxford | Sofa & Large Items | 07733 154444",
    metaDescription:
      "Furniture and large item removals in Oxford and Oxfordshire. Sofas, beds, white goods plus eBay and Gumtree collections. Call 07733 154444.",
    intro:
      "Bought a sofa on eBay? Need a bed moved to a new flat? We specialise in moving single pieces of furniture and large, awkward items that won't fit in a normal car — safely and without scratching a thing.",
    features: [
      "Sofas, beds, wardrobes, white goods and appliances",
      "eBay, Gumtree and Facebook Marketplace collections",
      "Careful wrapping and floor protection",
      "Disassembly and reassembly when needed",
      "Same-day and next-day availability",
      "Piano and antique moves by arrangement",
    ],
    includes: [
      "Two movers for heavy or awkward items",
      "Protective blankets and straps",
      "Collection and delivery to your address",
      "Help positioning the item in your home",
      "Friendly, damage-free guarantee",
    ],
    image: "/images/7.webp",
    icon: "sofa",
  },
  {
    slug: "small-moves",
    name: "Small Moves & Single Items",
    short:
      "A few boxes, one room or a single item — the same care at a price that makes sense.",
    metaTitle: "Small Moves Oxford | Single Item Delivery | 07733 154444",
    metaDescription:
      "Small moves and single item delivery in Oxford and Oxfordshire. A few boxes or one room, moved affordably. Call 07733 154444 for a quick quote.",
    intro:
      "Not every move needs a full removal company. If you're moving a few boxes, a single room or just one piece of furniture, our small moves service gives you the same careful, insured team without paying for a full day.",
    features: [
      "Moves from a single item up to a studio flat",
      "Hourly rates with no minimum-day charge",
      "Quick, same-day availability when possible",
      "Perfect for flat shares and new tenants",
      "Ideal for donations and charity shop runs",
      "Fully insured as standard",
    ],
    includes: [
      "Two movers and a van sized to the job",
      "Careful loading and unloading",
      "Blankets and straps for protection",
      "Transparent hourly or fixed pricing",
    ],
    image: "/images/8.webp",
    icon: "box",
  },
  {
    slug: "packing-services",
    name: "Packing Services & Materials",
    short:
      "Full or part packing using quality materials — boxes, bubble wrap and experienced packers.",
    metaTitle: "Packing Services Oxford | Packing Materials | 07733 154444",
    metaDescription:
      "Full and part packing services in Oxford and Oxfordshire, plus quality packing materials delivered to your door. Call 07733 154444.",
    intro:
      "Packing is the part most people dread — and where most damage happens. Let our experienced packers wrap and box everything properly using quality materials, or simply order boxes and packing supplies delivered to your door.",
    features: [
      "Full packing service — we pack your whole home",
      "Part packing for kitchens, glass and valuables",
      "Quality double-wall boxes in all sizes",
      "Bubble wrap, packing paper and tape",
      "Careful wrapping of crockery and fragile items",
      "Materials delivered to your door",
    ],
    includes: [
      "Experienced, careful packers",
      "All packing materials provided",
      "Room-by-room labelling for easy unpacking",
      "Fragile items wrapped and protected",
      "Optional removal of empty boxes after unpacking",
    ],
    image: "/images/9.webp",
    icon: "package",
  },
  {
    slug: "storage",
    name: "Storage Solutions",
    short:
      "Secure, flexible storage in Oxfordshire — short or long term, for a few boxes or a whole home.",
    metaTitle: "Storage Oxford & Oxfordshire | Secure Storage | 07733 154444",
    metaDescription:
      "Secure, flexible storage in Oxford and Oxfordshire. Short or long-term storage for a few boxes or a whole home, with collection. Call 07733 154444.",
    intro:
      "Between homes, downsizing or just need space? We offer secure, flexible storage across Oxfordshire for anything from a few boxes to the contents of a whole house — and we'll collect and deliver your belongings too.",
    features: [
      "Short-term and long-term options",
      "Secure, clean and monitored storage",
      "Collection and delivery included",
      "Store anything from a box to a full home",
      "Ideal between house moves or for students",
      "Flexible access and simple pricing",
    ],
    includes: [
      "Collection of your items by our team",
      "Secure, clean storage space",
      "Inventory of everything stored",
      "Delivery back to you when needed",
      "Goods in Transit insurance",
    ],
    image: "/images/4.webp",
    icon: "warehouse",
  },
];

export const AREAS: Area[] = [
  { slug: "oxford", name: "Oxford", blurb: "Man and van and removals across central Oxford, including Jericho, the city centre and surrounding postcodes." },
  { slug: "summertown", name: "Summertown", blurb: "Based in Summertown, we're on your doorstep for quick, friendly man and van removals." },
  { slug: "headington", name: "Headington", blurb: "Man and van services across Headington, Marston and the surrounding OX3 area." },
  { slug: "cowley", name: "Cowley", blurb: "Reliable removals and man and van services across Cowley, Temple Cowley and Littlemore." },
  { slug: "botley", name: "Botley", blurb: "Local man and van removals covering Botley, Dean Court and West Oxford." },
  { slug: "kidlington", name: "Kidlington", blurb: "House moves, man and van and furniture removals across Kidlington and the OX5 area." },
  { slug: "abingdon", name: "Abingdon", blurb: "Affordable man and van and house removals in Abingdon-on-Thames and South Oxfordshire." },
  { slug: "banbury", name: "Banbury", blurb: "Man and van, house and office removals covering Banbury and North Oxfordshire." },
  { slug: "bicester", name: "Bicester", blurb: "Removals and man and van services across Bicester and the surrounding villages." },
  { slug: "witney", name: "Witney", blurb: "Friendly man and van and house removals in Witney and West Oxfordshire." },
  { slug: "didcot", name: "Didcot", blurb: "Man and van removals and home moves across Didcot and the OX11 area." },
  { slug: "wantage", name: "Wantage", blurb: "Reliable removals and man and van services covering Wantage and the Vale of White Horse." },
  { slug: "thame", name: "Thame", blurb: "House removals and man and van services across Thame and East Oxfordshire." },
  { slug: "wallingford", name: "Wallingford", blurb: "Man and van and removals in Wallingford and South Oxfordshire." },
  { slug: "chipping-norton", name: "Chipping Norton", blurb: "Removals and man and van services covering Chipping Norton and the Cotswolds edge." },
  { slug: "woodstock", name: "Woodstock", blurb: "Local man and van and house removals in Woodstock and the OX20 area." },
  { slug: "eynsham", name: "Eynsham", blurb: "Man and van and removals across Eynsham and West Oxfordshire." },
  { slug: "faringdon", name: "Faringdon", blurb: "Reliable removals and man and van services in Faringdon and the Vale of White Horse." },
  { slug: "henley-on-thames", name: "Henley-on-Thames", blurb: "House removals and man and van services covering Henley and South Oxfordshire." },
  { slug: "carterton", name: "Carterton", blurb: "Man and van and removals across Carterton, Witney and West Oxfordshire." },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Sarah T.",
    location: "Headington, Oxford",
    rating: 5,
    text: "Booked a man and van to move my one-bedroom flat. The two lads were on time, really careful with my furniture and finished quicker than quoted. Best price I found in Oxford too.",
  },
  {
    name: "James M.",
    location: "Abingdon",
    rating: 5,
    text: "Moved our three-bedroom house from Abingdon to Witney. Professional from the first call to the last box. Nothing was too much trouble and not a single scratch on anything.",
  },
  {
    name: "Priya S.",
    location: "Summertown, Oxford",
    rating: 5,
    text: "Used them twice now — once for a sofa collection from eBay and once for a house move. Both times brilliant. Friendly, fair pricing and genuinely careful with everything.",
  },
  {
    name: "David W.",
    location: "Witney",
    rating: 5,
    text: "They moved our office over a weekend so we didn't lose a single working day. Desks rebuilt, IT handled with care, and everything labelled. Can't recommend them enough.",
  },
  {
    name: "Emma R.",
    location: "Kidlington",
    rating: 5,
    text: "Helped my son move between student houses in Oxford. Quick, cheap and stress-free — they even helped pack the kitchen. A lifesaver during freshers' week.",
  },
  {
    name: "Tom B.",
    location: "Cowley, Oxford",
    rating: 5,
    text: "Turned up on a Sunday at short notice to move a bed and wardrobe. Polite, careful and a very fair price. This is now my go-to man and van in Oxford.",
  },
];

export const REVIEWS: Review[] = [
  {
    id: "r1",
    name: "Sarah T.",
    location: "Headington, Oxford",
    rating: 5,
    date: "2026-11-20",
    service: "House Removals",
    text: "Booked a man and van to move my one-bedroom flat. The two lads were on time, really careful with my furniture and finished quicker than quoted. Best price I found in Oxford too.",
  },
  {
    id: "r2",
    name: "James M.",
    location: "Abingdon",
    rating: 5,
    date: "2026-10-28",
    service: "House Removals",
    text: "Moved our three-bedroom house from Abingdon to Witney. Professional from the first call to the last box. Nothing was too much trouble and not a single scratch on anything.",
  },
  {
    id: "r3",
    name: "Priya S.",
    location: "Summertown, Oxford",
    rating: 5,
    date: "2026-10-05",
    service: "Furniture Removals",
    text: "Used them twice now — once for a sofa collection from eBay and once for a house move. Both times brilliant. Friendly, fair pricing and genuinely careful with everything.",
  },
  {
    id: "r4",
    name: "David W.",
    location: "Witney",
    rating: 5,
    date: "2026-09-18",
    service: "Office Removals",
    text: "They moved our office over a weekend so we didn't lose a single working day. Desks rebuilt, IT handled with care, and everything labelled. Can't recommend them enough.",
  },
  {
    id: "r5",
    name: "Emma R.",
    location: "Kidlington",
    rating: 5,
    date: "2026-09-12",
    service: "Student Moves",
    text: "Helped my son move between student houses in Oxford. Quick, cheap and stress-free — they even helped pack the kitchen. A lifesaver during freshers' week.",
  },
  {
    id: "r6",
    name: "Tom B.",
    location: "Cowley, Oxford",
    rating: 5,
    date: "2026-08-30",
    service: "Man and Van",
    text: "Turned up on a Sunday at short notice to move a bed and wardrobe. Polite, careful and a very fair price. This is now my go-to man and van in Oxford.",
  },
  {
    id: "r7",
    name: "Hannah P.",
    location: "Banbury",
    rating: 4,
    date: "2026-08-14",
    service: "House Removals",
    text: "Really smooth move from Banbury to Oxford. The team were friendly and efficient and the fixed quote came in exactly right. Would happily use them again.",
  },
  {
    id: "r8",
    name: "Chris L.",
    location: "Bicester",
    rating: 5,
    date: "2026-07-22",
    service: "Small Moves",
    text: "Just needed a few boxes and a wardrobe moved across Bicester. They squeezed me in the same day, were super careful and charged a very reasonable rate.",
  },
  {
    id: "r9",
    name: "Amelia K.",
    location: "Headington, Oxford",
    rating: 5,
    date: "2026-07-08",
    service: "Student Moves",
    text: "Moved out of my college room in under an hour. The movers were lovely, handled my books and plants with care, and it cost less than I expected. Thank you!",
  },
  {
    id: "r10",
    name: "Mark D.",
    location: "Didcot",
    rating: 5,
    date: "2026-06-15",
    service: "Man and Van",
    text: "Collected a large sofa and sideboard I'd bought online and delivered them to Didcot the same afternoon. Communication was great from start to finish.",
  },
  {
    id: "r11",
    name: "Laura G.",
    location: "Thame",
    rating: 4,
    date: "2026-05-29",
    service: "Packing Services",
    text: "The packing team wrapped our whole kitchen and all our glassware beautifully — not a single breakage. Took the stress right out of the move.",
  },
  {
    id: "r12",
    name: "Nathan R.",
    location: "Wantage",
    rating: 5,
    date: "2026-05-10",
    service: "Storage",
    text: "Stored the contents of a two-bed flat for three months between house sales. Everything came back exactly as it went in, and the collection and delivery were painless.",
  },
];

export const FAQS: Faq[] = [
  {
    q: "How much does a man and van cost in Oxford?",
    a: "Our man and van service is priced by the hour or as a fixed quote agreed up front. The final price depends on the size of the move, the distance and how many movers you need, but because there are no hidden fees or call-out charges you always know exactly where you stand. Call 07733 154444 for a free, no-obligation quote.",
  },
  {
    q: "What areas do you cover?",
    a: "We're based in Summertown, Oxford and cover the whole of Oxfordshire, including Oxford, Headington, Cowley, Kidlington, Abingdon, Banbury, Bicester, Witney, Didcot, Wantage, Thame, Wallingford, Chipping Norton and Henley-on-Thames. We also regularly move people to and from London and further afield.",
  },
  {
    q: "Are you insured?",
    a: "Yes. Every move is covered by Goods in Transit insurance as standard, and our team handles your belongings with furniture blankets, straps and protective covers to minimise risk. We're happy to discuss cover before your move.",
  },
  {
    q: "Do you provide packing materials and packing services?",
    a: "Yes. We can supply quality double-wall boxes, bubble wrap, packing paper and tape delivered to your door, or provide a full or part packing service where our experienced packers wrap and box everything for you.",
  },
  {
    q: "How far in advance should I book?",
    a: "We recommend booking as early as possible, especially for weekends and the end of the month. That said, we keep slots for same-day and next-day moves, so it's always worth calling even at short notice.",
  },
  {
    q: "Can you move single items or small loads?",
    a: "Absolutely. Our small moves service covers everything from a single sofa or bed to a few boxes or one room. It's the same careful, insured team, just for a shorter job.",
  },
  {
    q: "Do you offer student moves?",
    a: "Yes — student moves are one of our most popular services. We move students between halls, shared houses and private lets across Oxford, with budget-friendly pricing and flexible slots around term dates.",
  },
  {
    q: "What size vans do you have?",
    a: "We run a fleet of clean, well-maintained vans from smaller Transits up to Luton box vans with tail lifts, so we always send a van that's the right size for your move — never too small, and never paying for space you don't need.",
  },
  {
    q: "Do you work evenings and weekends?",
    a: "Yes. We're open 7 days a week — Monday to Saturday from 8am to 9:30pm and Sunday from 9am to 5pm — so we can work around your schedule, including evening and weekend moves.",
  },
  {
    q: "How do I get a quote?",
    a: "The quickest way is to call 07733 154444 or email info@manandvanoxfordshire.co.uk with the size of your move, your postcodes and your preferred date. We'll get back to you quickly with a clear, fixed price.",
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "how-much-does-a-man-and-van-cost-in-oxford",
    title: "How Much Does a Man and Van Cost in Oxford?",
    metaDescription:
      "A clear guide to man and van prices in Oxford in 2026 — hourly rates, what affects the cost, and how to avoid hidden fees when booking a man and van.",
    date: "2026-11-04",
    readTime: "5 min read",
    category: "Cost Guide",
    excerpt:
      "Wondering what a man and van actually costs in Oxford? Here's what affects the price, what you should expect to pay, and how to get the best value.",
    image: "/images/1.webp",
    content: [
      { type: "p", text: "If you're moving a few items across Oxford and don't need a full removal company, a man and van is usually the cheapest and most flexible option. But prices can vary a lot, so it helps to understand what you're actually paying for." },
      { type: "h2", text: "How man and van pricing works" },
      { type: "p", text: "Most man and van services in Oxford are charged in one of two ways: an hourly rate, or a fixed price quoted for the whole job. Hourly rates typically cover the van, fuel and one or two movers, with a minimum charge per job. Fixed prices are agreed up front and are usually best for larger moves where the total time is harder to predict." },
      { type: "h2", text: "What affects the price?" },
      { type: "ul", items: [
        "The number of movers — a two-person team costs more but is far faster and safer for heavy items",
        "The size of the van — larger Luton vans cost more than smaller Transits",
        "The distance between your old and new address",
        "How much needs moving and how many flights of stairs are involved",
        "The day and time — weekends and evenings are often in higher demand",
      ] },
      { type: "h2", text: "How to avoid hidden fees" },
      { type: "p", text: "Always ask whether the price includes fuel, congestion or parking charges, and whether there's a call-out or minimum charge. A reputable company will give you a clear, fixed quote with no surprises. Here at Man and Van Oxfordshire we always quote clearly up front — what we agree is what you pay." },
      { type: "h2", text: "Get an accurate quote" },
      { type: "p", text: "The fastest way to get an accurate price is to call us on 07733 154444 with a rough idea of what you're moving, your postcodes and your preferred date. We'll give you a free, no-obligation quote straight away." },
    ],
  },
  {
    slug: "man-and-van-vs-removals-company",
    title: "Man and Van vs a Full Removals Company: Which Do You Need?",
    metaDescription:
      "Not sure whether to book a man and van or a full removals company in Oxford? We break down the difference so you only pay for what you need.",
    date: "2026-10-12",
    readTime: "4 min read",
    category: "Advice",
    excerpt:
      "A man and van and a full removals company can both move your things — but they suit different jobs. Here's how to choose.",
    image: "/images/2.webp",
    content: [
      { type: "p", text: "One of the most common questions we get is whether someone needs a man and van or a full removals service. The short answer: it depends on the size of your move and how much you want to do yourself." },
      { type: "h2", text: "When a man and van is enough" },
      { type: "p", text: "If you're moving a studio, a single room, a few pieces of furniture or a student's belongings, a man and van is almost always the right choice. You'll typically do your own packing, and the movers handle the loading, transport and unloading." },
      { type: "h2", text: "When you need a removals company" },
      { type: "p", text: "For a full family home, a removals company usually offers a bigger van, a larger team, and optional extras like full packing, dismantling and storage. That's the point where a house removals service really earns its keep." },
      { type: "ul", items: [
        "Man and van: smaller moves, single items, furniture, eBay collections, student moves",
        "House removals: full homes, multiple rooms, dismantling and packing",
        "Office removals: business relocations with IT and desks",
      ] },
      { type: "h2", text: "A middle ground" },
      { type: "p", text: "Many of our customers do their own packing but book our two-person man and van team for a house move, saving money while still getting experienced movers and a properly-sized van. If you're unsure, call 07733 154444 and we'll tell you honestly what you need." },
    ],
  },
  {
    slug: "student-moving-checklist-oxford",
    title: "The Oxford Student Moving Checklist",
    metaDescription:
      "Moving between halls or houses in Oxford? Use this simple checklist to move your student room without the stress — and save money doing it.",
    date: "2026-09-03",
    readTime: "4 min read",
    category: "Students",
    excerpt:
      "Term-time moves in Oxford don't have to be chaos. Here's a simple checklist to get you in and out fast and cheaply.",
    image: "/images/6.webp",
    content: [
      { type: "p", text: "Oxford's short lets and college calendars mean students move more often than almost anyone. A little planning makes the difference between a smooth move and a stressful one." },
      { type: "h2", text: "Two weeks before" },
      { type: "ul", items: [
        "Book your man and van early — weekends and term-end dates fill up fast",
        "Start sorting what to keep, sell or donate",
        "Collect boxes and packing tape",
      ] },
      { type: "h2", text: "The week of the move" },
      { type: "ul", items: [
        "Pack non-essentials first and label every box by room",
        "Defrost and empty the fridge the day before",
        "Take photos of any existing damage in your new room",
      ] },
      { type: "h2", text: "On moving day" },
      { type: "p", text: "Have everything packed and by the door before the van arrives — that keeps the hourly rate low. Keep valuables, chargers and documents with you rather than in the van." },
      { type: "h2", text: "How to save money" },
      { type: "p", text: "Book on a weekday if you can, share the move with a housemate, and have everything ready to load. For a free quote for your Oxford student move, call 07733 154444." },
    ],
  },
  {
    slug: "moving-home-in-oxfordshire-tips",
    title: "Moving Home in Oxfordshire: 7 Tips from Local Movers",
    metaDescription:
      "Practical tips for moving home in Oxfordshire — from planning around narrow streets to choosing the right van and packing fragile items.",
    date: "2026-08-19",
    readTime: "5 min read",
    category: "Advice",
    excerpt:
      "After hundreds of Oxfordshire home moves, we've learned what makes the difference. These seven tips will make your move smoother.",
    image: "/images/4.webp",
    content: [
      { type: "p", text: "Every area of Oxfordshire has its own quirks — from the narrow lanes of the Cotswolds to the busy streets around Oxford city centre. Here's what we've learned after hundreds of local moves." },
      { type: "h2", text: "1. Book early for Fridays and weekends" },
      { type: "p", text: "End-of-month Fridays and weekends are the busiest times for movers across the county. Booking two to three weeks ahead secures your preferred slot." },
      { type: "h2", text: "2. Measure the big items" },
      { type: "p", text: "Sofas and wardrobes don't always fit through Oxford's older doorways. Measure your furniture and the doorways at both ends before moving day." },
      { type: "h2", text: "3. Pack a moving-day essentials box" },
      { type: "p", text: "Kettle, mugs, phone chargers, toiletries, a change of clothes and important documents. Keep it with you, not buried in the van." },
      { type: "h2", text: "4. Label boxes by room" },
      { type: "p", text: "Labelling by the room they're going to — not where they came from — makes unloading dramatically faster." },
      { type: "h2", text: "5. Protect floors and doorways" },
      { type: "p", text: "A good mover will use protective covers, but it's worth clearing the route and taking doors off their hinges if needed." },
      { type: "h2", text: "6. Check parking" },
      { type: "p", text: "If you're on a narrow street or have permit parking, arrange a space for the van in advance — it saves time and stress on the day." },
      { type: "h2", text: "7. Use a local team" },
      { type: "p", text: "Local movers know Oxfordshire's roads and parking realities, which genuinely saves time and money. For a free quote, call Man and Van Oxfordshire on 07733 154444." },
    ],
  },
];
