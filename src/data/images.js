/**
 * Central photo library.
 *
 * All photography comes from Unsplash (free to use under the Unsplash License,
 * https://unsplash.com/license). Images are served by Unsplash's image CDN,
 * which returns modern formats (AVIF/WebP) automatically via `auto=format`
 * and resizes on the fly — so we only download the pixels we need.
 *
 * Keeping every photo id in one file makes it easy to swap in your own
 * locally-hosted images later (see README → "Using your own photography").
 */

export const PHOTOS = {
  // Hero / campaign
  heroAthlete: '1517836357463-d25dfeac3438',
  heroInset: '1534367507873-d2d7e24c797f',
  ctaAthlete: '1574680096145-d05b474e2155',
  loginAthlete: '1526506118085-60ce8714f8c5',
  registerAthlete: '1554344728-77cf90d9ed26',
  darkLift: '1605296867304-46d5465a13f1',

  // Facilities & equipment
  dumbbellRack: '1534438327276-14e5300c3a48',
  dumbbellsDark: '1576678927484-cc907957088c',
  gymBright: '1540497077202-7c8a3999166f',
  gymDark: '1593079831268-3381b0db4a77',
  gymWide: '1580086319619-3ed498161c77',
  gymFloor: '1571902943202-507ec2618e8f',
  squatRackDark: '1590487988256-9ed24133863e',
  barbellPlates: '1620188467120-5042ed1eb5da',
  dumbbellsMono: '1544033527-b192daee1f5b',
  weightsMono: '1554284126-aa88f22d8b74',
  bandsAndBells: '1584735935682-2f2b69dff9d2',

  // Training
  squatWoman: '1541534741688-6078c6bfb5c5',
  bicepCurl: '1581009146145-b5ef050c2e1e',
  battleRopes: '1599058917212-d750089bc07e',
  boxingPads: '1517438322307-e67111335449',
  boxingGloves: '1622599511051-16f55a1234d0',
  groupWeights: '1517130038641-a774d04afb3c',
  stairsRun: '1538805060514-97d9cc17730c',
  deadliftFloor: '1517963879433-6ad2b056d712',
  yogaSunset: '1544367567-0f2fcb009e0b',
  runnersNight: '1552674605-db6ffd4facb5',
  coreCrunch: '1571019613454-1cb2f99b2d8b',
  barbellLunge: '1521804906057-1df8fdb718b7',
  latPulldown: '1574680178050-55c6a6a96e0a',
  renegadeRow: '1594737625785-a6cbdabd333c',
  benchPress: '1584466977773-e625c37cdd50',
  pullUp: '1532029837206-abbe2b7620e3',
  deadliftTiles: '1556817411-31ae72fa3ea0',
  stretching: '1599447421416-3414500d18a5',
  pushUpDark: '1566241142559-40e1dab266c6',
  pushUpDumbbell: '1598971639058-fab3c3109a00',
  dumbbellLift: '1583454110551-21f2fa2afe61',
  benchWoman: '1546483875-ad9014c88eba',
  groupClass: '1518611012118-696072aa579a',
  machineTrain: '1579758629938-03607ccdbaba',
  boxerMono: '1517344884509-a0c97ec11bcc',
  athleteMono: '1550345332-09e3ac987658',
  backMuscle: '1574680096145-d05b474e2155',

  // Trainers
  trainerMarcus: '1567013127542-490d757e51fc',
  trainerDante: '1611672585731-fa10603fb9e0',
  trainerSofia: '1548690312-e3b507d8c110',
  trainerAmara: '1594381898411-846e7d193883',
  trainerKai: '1604480133080-602261a680df',
  trainerViktor: '1507398941214-572c25f4b1dc',
  trainerLena: '1550345332-09e3ac987658',
  trainerJonah: '1597452485669-2c7bb5fef90d',

  // Member portraits (testimonials & stories)
  memberA: '1506794778202-cad84cf45f1d',
  memberB: '1494790108377-be9c29b29330',
  memberC: '1500648767791-00dcc994a43e',
  memberD: '1438761681033-6461ffad8d80',
  memberE: '1472099645785-5658abf4ff4e',
  memberF: '1580489944761-15a19d654956',
  memberG: '1507003211169-0a1dd7228f2d',
  memberH: '1531746020798-e6953c6e8e04',
}

/**
 * Build an optimised Unsplash URL.
 * @param {string} id   - photo id from PHOTOS
 * @param {number} w    - target width in CSS pixels
 * @param {object} opts - { h, q } optional height (crops) and quality
 */
export function photo(id, w = 1200, { h, q = 72 } = {}) {
  const params = new URLSearchParams({ auto: 'format', fit: 'crop', w: String(w), q: String(q) })
  if (h) params.set('h', String(h))
  return `https://images.unsplash.com/photo-${id}?${params.toString()}`
}

/** Responsive srcSet string for the same photo at several widths */
export function photoSrcSet(id, widths = [480, 800, 1200, 1600], h, aspect) {
  return widths
    .map((w) => {
      const height = aspect ? Math.round(w / aspect) : h
      return `${photo(id, w, { h: height })} ${w}w`
    })
    .join(', ')
}
