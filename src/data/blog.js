import { PHOTOS } from './images.js'

/**
 * Journal articles. Content is rendered from simple "blocks" so students
 * can see how structured data turns into JSX (see pages/BlogDetails.jsx).
 * Articles are general educational content written for this demo —
 * not medical advice.
 */

export const BLOG_CATEGORIES = ['Training', 'Nutrition', 'Recovery', 'Mindset']

export const posts = [
  {
    slug: 'progressive-overload-explained',
    title: 'Progressive Overload, Explained Simply',
    category: 'Training',
    excerpt: 'The single principle behind every strength gain — and five practical ways to apply it without burning out.',
    author: 'Marcus Reid',
    date: '2026-11-24',
    readTime: 6,
    image: PHOTOS.benchPress,
    featured: true,
    content: [
      { type: 'p', text: 'Your body adapts to the demands you place on it. Progressive overload simply means gradually increasing those demands so it has a reason to keep adapting. Without it, training becomes maintenance.' },
      { type: 'h2', text: 'More weight is only one option' },
      { type: 'p', text: 'Adding load is the classic approach, but it is not the only one. When the bar will not move, you can still progress by changing another variable.' },
      { type: 'list', items: ['Add a rep to each set at the same weight', 'Add a set to your main lift', 'Slow the lowering phase to three seconds', 'Reduce rest between sets by 15 seconds', 'Improve range of motion or technique'] },
      { type: 'h2', text: 'Track it, or it did not happen' },
      { type: 'p', text: 'Write down every working set. A simple log turns vague effort into clear decisions: if you hit the top of your rep range on all sets, increase the load next session.' },
      { type: 'quote', text: 'Progress is rarely dramatic. It is a kilogram here and a rep there, repeated for years.' },
      { type: 'p', text: 'Finally, plan easier weeks. A lighter deload every four to six weeks lets fatigue drop so your fitness can show up.' },
    ],
  },
  {
    slug: 'protein-without-the-confusion',
    title: 'Protein Without the Confusion',
    category: 'Nutrition',
    excerpt: 'How much you need, when to eat it, and the simple meals our coaches recommend to hit your target.',
    author: 'Dante Okafor',
    date: '2026-11-17',
    readTime: 5,
    image: PHOTOS.bandsAndBells,
    content: [
      { type: 'p', text: 'Protein supports muscle repair and growth, keeps you full and helps protect lean mass while losing fat. Most active adults benefit from more than the minimum recommendation.' },
      { type: 'h2', text: 'A practical target' },
      { type: 'p', text: 'Many sports nutrition guidelines suggest roughly 1.6 g per kilogram of body weight per day for people who lift regularly. Spread it over three to five meals.' },
      { type: 'list', items: ['Greek yoghurt with berries and oats', 'Eggs and wholegrain toast', 'Chicken, rice and vegetables', 'Lentil and bean chilli', 'Tofu stir-fry with noodles'] },
      { type: 'quote', text: 'Consistency beats precision. Hit your target most days and you are winning.' },
      { type: 'p', text: 'If you have a medical condition or specific dietary needs, speak to a registered dietitian before making big changes.' },
    ],
  },
  {
    slug: 'sleep-the-free-supplement',
    title: 'Sleep: The Free Performance Supplement',
    category: 'Recovery',
    excerpt: 'Why the hours you spend in bed matter as much as the hours you spend under the bar.',
    author: 'Lena Voss',
    date: '2026-11-09',
    readTime: 4,
    image: PHOTOS.yogaSunset,
    content: [
      { type: 'p', text: 'Training is the stimulus; recovery is where adaptation happens. Sleep is the most powerful recovery tool you have, and it costs nothing.' },
      { type: 'h2', text: 'Build a wind-down routine' },
      { type: 'list', items: ['Keep a consistent bedtime, even at weekends', 'Dim screens 45 minutes before bed', 'Keep the bedroom cool and dark', 'Limit caffeine after early afternoon'] },
      { type: 'p', text: 'Most adults need seven to nine hours. If you consistently feel tired despite good habits, talk to a doctor.' },
    ],
  },
  {
    slug: 'discipline-over-motivation',
    title: 'Discipline Over Motivation',
    category: 'Mindset',
    excerpt: 'Motivation gets you started. Systems keep you going when motivation disappears.',
    author: 'Sofia Marín',
    date: '2026-10-30',
    readTime: 5,
    image: PHOTOS.darkLift,
    content: [
      { type: 'p', text: 'Everyone feels motivated in January. The members who transform are the ones who keep showing up in March, when the excitement is gone.' },
      { type: 'h2', text: 'Make it automatic' },
      { type: 'p', text: 'Schedule training like a meeting. Pack your bag the night before. Choose a default time and protect it.' },
      { type: 'quote', text: 'You do not rise to the level of your goals. You fall to the level of your systems.' },
      { type: 'list', items: ['Set a minimum session you can always complete', 'Track streaks, not perfection', 'Find a training partner or coach'] },
    ],
  },
  {
    slug: 'deadlift-technique-checklist',
    title: 'The Deadlift Technique Checklist',
    category: 'Training',
    excerpt: 'Five cues our coaches use to make the deadlift safer, stronger and more consistent.',
    author: 'Viktor Hale',
    date: '2026-10-21',
    readTime: 7,
    image: PHOTOS.deadliftTiles,
    content: [
      { type: 'p', text: 'The deadlift is one of the best full-body strength exercises. These cues help you set up the same way every rep.' },
      { type: 'list', items: ['Bar over mid-foot', 'Grip just outside the legs', 'Shins to the bar, hips set', 'Brace: big breath into the belly', 'Push the floor away, then stand tall'] },
      { type: 'h2', text: 'Film your sets' },
      { type: 'p', text: 'A side-on video tells you more than any mirror. Check that the bar travels in a straight vertical line.' },
      { type: 'quote', text: 'Own the setup and the lift takes care of itself.' },
    ],
  },
  {
    slug: 'pre-workout-meals',
    title: 'What to Eat Before You Train',
    category: 'Nutrition',
    excerpt: 'Simple pre-training meals and snacks for energy without the stomach issues.',
    author: 'Jonah Price',
    date: '2026-10-12',
    readTime: 4,
    image: PHOTOS.runnersNight,
    content: [
      { type: 'p', text: 'A balanced meal two to three hours before training — carbohydrates, some protein, little fat — gives most people steady energy.' },
      { type: 'list', items: ['Oats with banana and yoghurt', 'Rice with chicken and vegetables', 'A bagel with peanut butter (60–90 minutes before)'] },
      { type: 'p', text: 'Training early? A small snack like a banana and water is often enough. Experiment and note what works for you.' },
    ],
  },
  {
    slug: 'mobility-for-lifters',
    title: 'Ten Minutes of Mobility for Lifters',
    category: 'Recovery',
    excerpt: 'A short routine to open hips, ankles and thoracic spine before heavy sessions.',
    author: 'Amara Cole',
    date: '2026-10-02',
    readTime: 5,
    image: PHOTOS.stretching,
    content: [
      { type: 'p', text: 'Mobility work does not need to take an hour. Ten focused minutes before training can improve your positions noticeably.' },
      { type: 'list', items: ['90/90 hip switches — 60 seconds', 'Ankle rocks — 10 per side', 'Open-book thoracic rotations — 8 per side', 'Deep squat hold — 60 seconds', 'Band pull-aparts — 20 reps'] },
      { type: 'quote', text: 'Mobility is strength at the end of your range.' },
    ],
  },
  {
    slug: 'beginners-first-month',
    title: 'Your First Month in the Gym',
    category: 'Mindset',
    excerpt: 'Everything new members ask in week one — answered honestly by our coaches.',
    author: 'Marcus Reid',
    date: '2026-09-22',
    readTime: 6,
    image: PHOTOS.gymFloor,
    content: [
      { type: 'p', text: 'Starting is the hardest part. The first month is about building the habit and learning the basic movements, not chasing exhaustion.' },
      { type: 'h2', text: 'Keep it simple' },
      { type: 'list', items: ['Train three times per week', 'Learn five movements: squat, hinge, push, pull, carry', 'Leave two reps in reserve on every set', 'Ask a coach — that is what we are here for'] },
      { type: 'p', text: 'Soreness is normal at first and fades as your body adapts. Sharp pain is not — stop and ask for help.' },
    ],
  },
  {
    slug: 'hiit-how-often',
    title: 'HIIT: How Often Is Too Often?',
    category: 'Training',
    excerpt: 'High-intensity intervals work — but only when you balance them with recovery.',
    author: 'Sofia Marín',
    date: '2026-09-11',
    readTime: 5,
    image: PHOTOS.battleRopes,
    content: [
      { type: 'p', text: 'HIIT is efficient, but true high-intensity work is demanding. For most people, two to three sessions per week is plenty.' },
      { type: 'h2', text: 'Signs you need more recovery' },
      { type: 'list', items: ['Performance dropping week to week', 'Persistent soreness or poor sleep', 'Elevated resting heart rate', 'Dreading every session'] },
      { type: 'p', text: 'Pair intervals with easy zone-2 cardio and strength training for a well-rounded week.' },
    ],
  },
]

export const getPostBySlug = (slug) => posts.find((p) => p.slug === slug)
