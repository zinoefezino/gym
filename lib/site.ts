// Single source of truth for the sample gym's facts, so the homepage,
// pricing, classes, trainers, contact page and footer never disagree.

export const SITE = {
  name: "Gym Fitness",
  area: "Effurun",
  city: "Warri",
  address: "14 Refinery Road, Effurun, Warri, Delta State",
  phoneDisplay: "+234 904 035 5802",
  phoneHref: "tel:+2349040355802",
  hoursWeekday: "Monday to Friday: 5am to 11pm",
  hoursWeekend: "Saturday and Sunday: 7am to 9pm",
};

const WHATSAPP_NUMBER = "2349040355802";

export function whatsappUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

// Every generic WhatsApp button on this sample site carries this message,
// so enquiries about buying a site like this land ready to answer.
export const WHATSAPP_URL = whatsappUrl(
  "Hi, I saw the gym sample website and I want one for my gym.",
);

// First session free for new members; the day pass is for visitors and
// returning drop ins. Stated the same way everywhere it appears.
export const plans = [
  {
    name: "Day Pass",
    price: "₦3,000",
    period: "per day",
    description:
      "For visitors and drop ins. New members train their first session free.",
    features: [
      "Full gym floor access",
      "One class included",
      "Locker room access",
    ],
    featured: false,
    action: "Book a day pass",
  },
  {
    name: "Monthly",
    price: "₦25,000",
    period: "per month",
    description: "For members who want a reliable place to train every week.",
    features: [
      "Unlimited gym floor access",
      "8 classes a month",
      "One guest pass a month",
    ],
    featured: true,
    action: "Start this plan",
  },
  {
    name: "Quarterly",
    price: "₦65,000",
    period: "per 3 months",
    description: "Three months locked in, at less than the monthly rate.",
    features: [
      "Unlimited gym floor access",
      "Unlimited classes",
      "Monthly coaching check in",
    ],
    featured: false,
    action: "Start this plan",
  },
  {
    name: "Annual",
    price: "₦220,000",
    period: "per year",
    description: "The best value for members training all year round.",
    features: [
      "Unlimited gym floor access",
      "Unlimited classes",
      "Monthly coaching check in",
      "Registration fee waived",
    ],
    featured: false,
    action: "Start this plan",
  },
];

export const pricingNotes = [
  "One time registration fee: ₦10,000 for new members (waived on the annual plan).",
  "Personal training: ₦10,000 per session, or ₦80,000 for 10 sessions.",
  "Pay by bank transfer or POS at the front desk. No card details needed online.",
];

// Five class types, 20 sessions a week — the count the homepage claims.
// `sessions` is the structured form of each `time` string; the weekly
// timetable is built from it, so the grid and the claim cannot drift.
export const classes = [
  {
    name: "Strength & Power",
    time: "Mon, Wed, Fri · 6:00am & 6:30pm",
    sessions: [["Mon","6:00am"],["Mon","6:30pm"],["Wed","6:00am"],["Wed","6:30pm"],["Fri","6:00am"],["Fri","6:30pm"]],
    detail:
      "Build durable strength with barbell work, smart progressions, and coaches who care about the rep in front of you.",
    image: "/hero4.avif",
  },
  {
    name: "Conditioning",
    time: "Tue, Thu · 7:00am & 6:30pm",
    sessions: [["Tue","7:00am"],["Tue","6:30pm"],["Thu","7:00am"],["Thu","6:30pm"]],
    detail:
      "Intervals, carries, and engine work that make hard efforts feel more controlled each week.",
    image: "/hero5.jpg",
  },
  {
    name: "Aerobics & Dance",
    time: "Mon, Wed, Fri · 5:30pm, Sat · 8:00am",
    sessions: [["Mon","5:30pm"],["Wed","5:30pm"],["Fri","5:30pm"],["Sat","8:00am"]],
    detail:
      "Music led cardio that burns serious calories and never feels like punishment. All levels welcome.",
    image: "/hero2.jpg",
  },
  {
    name: "Boxing Fitness",
    time: "Tue, Thu · 5:30pm, Sat · 10:00am",
    sessions: [["Tue","5:30pm"],["Thu","5:30pm"],["Sat","10:00am"]],
    detail:
      "Bag work, footwork, and pad rounds for fitness and confidence. Gloves provided for your first sessions.",
    image:
      "https://images.pexels.com/photos/6456209/pexels-photo-6456209.jpeg?auto=compress&cs=tinysrgb&w=1400",
  },
  {
    name: "Mobility & Recovery",
    time: "Wed · 7:00pm, Sat · 9:00am, Sun · 4:00pm",
    sessions: [["Wed","7:00pm"],["Sat","9:00am"],["Sun","4:00pm"]],
    detail:
      "Move better between hard sessions with guided mobility, breathing, and recovery work.",
    image: "/hero.jpg",
  },
];


// Days in timetable order, with the short keys used in `sessions` above.
export const weekDays = [
  { key: "Mon", label: "Monday" },
  { key: "Tue", label: "Tuesday" },
  { key: "Wed", label: "Wednesday" },
  { key: "Thu", label: "Thursday" },
  { key: "Fri", label: "Friday" },
  { key: "Sat", label: "Saturday" },
  { key: "Sun", label: "Sunday" },
] as const;

// Total weekly sessions across all class types (20). Derived, not typed
// twice, so the timetable heading always matches the schedule itself.
export const weeklySessionCount = classes.reduce(
  (total, item) => total + item.sessions.length,
  0,
);

// Coach profiles shown on the homepage teaser and the trainers page.
export const trainers = [
  {
    name: "Tega Owhotu",
    role: "Strength & Conditioning",
    detail:
      "Barbell strength, movement quality, and the steady work that makes big lifts feel inevitable.",
    years: "12 yrs coaching",
    image:
      "https://images.pexels.com/photos/6455970/pexels-photo-6455970.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    name: "Chiamaka Eze",
    role: "Head Coach, Powerlifting",
    detail:
      "Technical powerlifting sessions for athletes who want to train hard and lift with intent.",
    years: "9 yrs coaching",
    image:
      "https://images.pexels.com/photos/6388980/pexels-photo-6388980.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    name: "Funmi Adeyemi",
    role: "Conditioning & Endurance",
    detail:
      "Conditioning that leaves you capable, not crushed, with progress you can actually feel.",
    years: "7 yrs coaching",
    image:
      "https://images.pexels.com/photos/8770422/pexels-photo-8770422.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
];
