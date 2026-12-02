import { PHOTOS } from './images.js'

/* ===================== Site-wide info (DEMO CONTENT) ===================== */
export const SITE = {
  name: 'IRONCORE FITNESS',
  slogan: 'BUILT DIFFERENT.',
  // Fictional contact details used for demonstration only.
  address: '214 Foundry Lane, Riverside District, Metro City 10012',
  phone: '+1 (555) 014-2266',
  email: 'hello@ironcore.example',
  hours: [
    { days: 'Monday – Friday', time: '05:00 – 23:00' },
    { days: 'Saturday', time: '07:00 – 21:00' },
    { days: 'Sunday', time: '08:00 – 18:00' },
  ],
}

export const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/programs', label: 'Programs' },
  { to: '/trainers', label: 'Trainers' },
  { to: '/membership', label: 'Membership' },
  { to: '/workouts', label: 'Workouts' },
  { to: '/contact', label: 'Contact' },
]

export const MORE_LINKS = [
  { to: '/booking', label: 'Book a Session', description: 'Reserve time with a coach' },
  { to: '/bmi-calculator', label: 'BMI Calculator', description: 'Quick health screening tool' },
  { to: '/blog', label: 'Journal', description: 'Training & nutrition articles' },
  { to: '/dashboard', label: 'Dashboard', description: 'Your progress (demo login)' },
  { to: '/api-demo', label: 'API Demo', description: 'Axios GET & POST for students' },
]

/* ============================ Membership ============================ */
export const YEARLY_DISCOUNT = 0.2 // 20% off when billed yearly

export const plans = [
  {
    id: 'basic',
    name: 'Basic',
    tagline: 'Everything you need to start training.',
    monthly: 39,
    features: ['Full gym floor access', 'Locker rooms & showers', 'Progress app access', '2 group classes / month'],
    excluded: ['Personal training sessions', 'Recovery zone', 'Nutrition coaching'],
  },
  {
    id: 'pro',
    name: 'Pro',
    tagline: 'The complete IRONCORE experience.',
    monthly: 69,
    recommended: true,
    features: ['Everything in Basic', 'Unlimited group classes', '2 personal training sessions / month', 'Recovery zone access', 'Quarterly body assessment'],
    excluded: ['Nutrition coaching'],
  },
  {
    id: 'elite',
    name: 'Elite',
    tagline: 'Coached. Programmed. Uncompromising.',
    monthly: 119,
    features: ['Everything in Pro', '6 personal training sessions / month', 'Custom nutrition coaching', '24/7 access', '4 guest passes / month', 'Priority booking'],
    excluded: [],
  },
]

/** Price for a plan in the chosen billing period (yearly = monthly equivalent) */
export function planPrice(plan, billing) {
  return billing === 'yearly' ? Math.round(plan.monthly * (1 - YEARLY_DISCOUNT)) : plan.monthly
}

export const comparisonRows = [
  { label: 'Gym floor access', values: ['05:00–23:00', '05:00–23:00', '24/7'] },
  { label: 'Group classes', values: ['2 / month', 'Unlimited', 'Unlimited'] },
  { label: 'Personal training', values: [false, '2 / month', '6 / month'] },
  { label: 'Locker rooms & showers', values: [true, true, true] },
  { label: 'Recovery zone (sauna, cold plunge)', values: [false, true, true] },
  { label: 'Body composition assessment', values: [false, 'Quarterly', 'Monthly'] },
  { label: 'Nutrition coaching', values: [false, false, true] },
  { label: 'Guest passes', values: [false, '1 / month', '4 / month'] },
  { label: 'Priority class booking', values: [false, false, true] },
]

/* ================================ FAQs ================================ */
export const membershipFaqs = [
  { q: 'Is there a joining fee?', a: 'No. IRONCORE has no joining fee on any plan. You pay your first month (or year) and start training the same day.' },
  { q: 'Can I freeze or cancel my membership?', a: 'Monthly plans can be cancelled with 30 days notice. All plans can be frozen for up to 3 months per year for travel, injury or life events.' },
  { q: 'Can I switch plans later?', a: 'Yes — upgrade any time and the difference is pro-rated. Downgrades take effect at the start of your next billing period.' },
  { q: 'Do personal training sessions roll over?', a: 'Unused sessions roll over for one month, so you never lose a session because of a busy week.' },
  { q: 'Is this a real payment page?', a: 'No. This website is a demonstration project. The registration flow stores a demo record in your browser only — no payment is taken and no data is sent anywhere.' },
]

export const contactFaqs = [
  { q: 'Can I try the gym before joining?', a: 'Yes. Book a free 45-minute intro session with a coach and get a full day pass to explore the facility.' },
  { q: 'Do you offer student discounts?', a: 'Students with a valid ID receive 15% off any monthly plan.' },
  { q: 'Is parking available?', a: 'There is free parking for members in the Foundry Lane car park for up to three hours.' },
  { q: 'How quickly will you reply?', a: 'In a real gym we would reply within one working day. On this demo site, messages are sent to a public test API and are not read by anyone.' },
]

/* ============================ Testimonials ============================ */
// SAMPLE testimonials written for this demo — not real customer reviews.
export const testimonials = [
  { id: 1, name: 'Daniel Brooks', role: 'Pro member · 2 years', image: PHOTOS.memberA, quote: 'The coaching here is on a different level. Every session has a purpose, and for the first time I actually understand my own training.' },
  { id: 2, name: 'Priya Shah', role: 'Elite member · 1 year', image: PHOTOS.memberB, quote: 'I came for the equipment and stayed for the people. The community pushes you without ever making you feel out of place.' },
  { id: 3, name: 'Lucas Meyer', role: 'Basic member · 8 months', image: PHOTOS.memberC, quote: 'Clean, focused and serious about training. No noise, no gimmicks — just a great place to get stronger.' },
  { id: 4, name: 'Hannah Lee', role: 'Pro member · 3 years', image: PHOTOS.memberD, quote: 'The boxing program changed how I see fitness. I look forward to every single class now.' },
]

/* ======================= Transformation stories ======================= */
// ILLUSTRATIVE stories — fictional people, not verified results.
export const stories = [
  {
    id: 'ethan',
    name: 'Ethan, 34',
    program: 'Strength Training',
    weeks: 12,
    image: PHOTOS.dumbbellLift,
    quote: 'I stopped guessing and started following a plan. That was the whole difference.',
    metrics: [
      { label: 'Deadlift', unit: 'kg', before: 100, after: 160 },
      { label: 'Sessions / week', unit: '', before: 1, after: 4 },
      { label: 'Resting HR', unit: 'bpm', before: 78, after: 64, lowerIsBetter: true },
    ],
  },
  {
    id: 'maya',
    name: 'Maya, 29',
    program: 'Weight Loss',
    weeks: 16,
    image: PHOTOS.benchWoman,
    quote: 'Small habits every week. No crash diets. I finally feel in control.',
    metrics: [
      { label: 'Body weight', unit: 'kg', before: 84, after: 73, lowerIsBetter: true },
      { label: '5 km run', unit: 'min', before: 38, after: 29, lowerIsBetter: true },
      { label: 'Squat', unit: 'kg', before: 30, after: 70 },
    ],
  },
  {
    id: 'omar',
    name: 'Omar, 41',
    program: 'Functional Fitness',
    weeks: 10,
    image: PHOTOS.pushUpDumbbell,
    quote: 'My back pain is gone and I can play with my kids without thinking twice.',
    metrics: [
      { label: 'Push-ups', unit: 'reps', before: 8, after: 35 },
      { label: 'Farmer carry', unit: 'm', before: 40, after: 120 },
      { label: 'Back pain (0–10)', unit: '', before: 6, after: 1, lowerIsBetter: true },
    ],
  },
]

/* ============================== About page ============================== */
export const milestones = [
  { year: '2015', title: 'The first rack', text: 'IRONCORE opens in a 400 m² former foundry with six racks and one rule: train with purpose.' },
  { year: '2018', title: 'Coaching team', text: 'Our certified coaching team grows to twelve and the first structured programs launch.' },
  { year: '2021', title: 'The new floor', text: 'A 2,000 m² expansion adds a boxing ring, turf track and recovery zone.' },
  { year: '2024', title: 'Community first', text: 'More than 2,000 active members and a free youth strength program for local schools.' },
  { year: '2026', title: 'Built different', text: 'Smart progress tracking and 40+ programs, coached by 25+ experts.' },
]

export const facilities = [
  { id: 'strength', name: 'Strength Floor', detail: '18 competition racks, calibrated plates and deadlift platforms.', image: PHOTOS.squatRackDark },
  { id: 'free', name: 'Free Weights', detail: 'Dumbbells from 2 to 60 kg, benches and cable stations.', image: PHOTOS.dumbbellRack },
  { id: 'conditioning', name: 'Conditioning Zone', detail: 'Turf track, sleds, air bikes, rowers and ropes.', image: PHOTOS.gymBright },
  { id: 'boxing', name: 'Boxing Studio', detail: 'Full-size ring, 14 heavy bags and a dedicated pad area.', image: PHOTOS.boxerMono },
  { id: 'studio', name: 'Group Studio', detail: 'Sprung floor studio for classes of up to 30 people.', image: PHOTOS.groupClass },
  { id: 'recovery', name: 'Recovery Zone', detail: 'Sauna, cold plunge, mobility area and massage rooms.', image: PHOTOS.stretching },
]

export const achievements = [
  { year: '2025', title: 'Best Independent Gym', org: 'Metro Fitness Awards (demo)' },
  { year: '2024', title: 'Coaching Excellence Award', org: 'Strength Coaches Guild (demo)' },
  { year: '2023', title: 'Community Impact Prize', org: 'Riverside Business Council (demo)' },
  { year: '2022', title: 'Top 10 Training Facility', org: 'Athlete Magazine (demo)' },
]

export const gallery = [
  { id: 'g1', image: PHOTOS.gymWide, alt: 'Wide view of the IRONCORE training floor with racks and benches' },
  { id: 'g2', image: PHOTOS.dumbbellsDark, alt: 'Row of black dumbbells on a rack under low light' },
  { id: 'g3', image: PHOTOS.boxingPads, alt: 'Boxing coach holding pads for a member' },
  { id: 'g4', image: PHOTOS.barbellPlates, alt: 'Loaded barbell with weight plates on the gym floor' },
  { id: 'g5', image: PHOTOS.groupWeights, alt: 'Group class training with dumbbells' },
  { id: 'g6', image: PHOTOS.weightsMono, alt: 'Black and white close-up of gym weights' },
  { id: 'g7', image: PHOTOS.pullUp, alt: 'Athlete performing a pull-up' },
  { id: 'g8', image: PHOTOS.gymFloor, alt: 'Bright modern gym floor with machines' },
]
