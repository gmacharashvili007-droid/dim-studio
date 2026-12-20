export type MediaCategory = 'all' | 'ceremony' | 'portraits' | 'cinema' | 'details';

export interface MediaAsset {
  id: string;
  type: 'image' | 'video';
  src: string;
  poster?: string;
  width: number;
  height: number;
  objectPosition: string;
  category: Exclude<MediaCategory, 'all'>;
  title: {
    en: string;
    ka: string;
  };
  caption: {
    en: string;
    ka: string;
  };
}

export const GALLERY_PHOTOS: MediaAsset[] = [
  {
    id: 'D1',
    type: 'image',
    src: '/gallery/D1.webp',
    width: 2048,
    height: 1365,
    objectPosition: '50% 45%',
    category: 'ceremony',
    title: { en: 'Forest Vows', ka: 'ტყის ფიცი' },
    caption: { en: 'Quiet forehead touch beneath mossy Georgian oaks.', ka: 'მშვიდი შეხება ხავსმოკიდებული მუხების ჩრდილში.' },
  },
  {
    id: 'D2',
    type: 'image',
    src: '/gallery/D2.webp',
    width: 1363,
    height: 2048,
    objectPosition: '45% 32%',
    category: 'portraits',
    title: { en: 'First Spin', ka: 'პირველი ცეკვა' },
    caption: { en: 'Laughter and motion framed by palace arches.', ka: 'სიცილი და მოძრაობა სასახლის თაღებთან.' },
  },
  {
    id: 'D3',
    type: 'image',
    src: '/gallery/D3.webp',
    width: 1363,
    height: 2048,
    objectPosition: '42% 35%',
    category: 'portraits',
    title: { en: 'Autumn Steps', ka: 'შემოდგომის კიბეები' },
    caption: { en: 'Warm golden leaves framing a timeless gaze.', ka: 'შემოდგომის ოქროსფერი ფოთლები და მარადიული მზერა.' },
  },
  {
    id: 'D4',
    type: 'image',
    src: '/gallery/D4.webp',
    width: 2048,
    height: 1365,
    objectPosition: '40% 38%',
    category: 'details',
    title: { en: 'Lantern Evening', ka: 'საღამოს ფარნები' },
    caption: { en: 'Intimate dusk portrait glowing with warm lantern light.', ka: 'თბილი ფარნების შუქზე აღბეჭდილი საღამოს პორტრეტი.' },
  },
  {
    id: 'D5',
    type: 'image',
    src: '/gallery/D5.webp',
    width: 1363,
    height: 2048,
    objectPosition: '40% 48%',
    category: 'ceremony',
    title: { en: 'Palace Courtyard', ka: 'სასახლის ეზო' },
    caption: { en: 'Historic Georgian architecture behind a serene embrace.', ka: 'ისტორიული ქართული არქიტექტურა და ნაზი ჩახუტება.' },
  },
  {
    id: 'D6',
    type: 'image',
    src: '/gallery/D6.webp',
    width: 2048,
    height: 1365,
    objectPosition: '50% 52%',
    category: 'ceremony',
    title: { en: 'A Promise Kept', ka: 'შენახული დაპირება' },
    caption: { en: 'A gentle kiss on the hand before the chapel and palace.', ka: 'ნაზი კოცნა ხელზე სასახლისა და ტაძრის ფონზე.' },
  },
  {
    id: 'D7',
    type: 'image',
    src: '/gallery/D7.webp',
    width: 1363,
    height: 2048,
    objectPosition: '50% 22%',
    category: 'portraits',
    title: { en: 'Bridal Grace', ka: 'პატარძლის სინაზე' },
    caption: { en: 'Editorial solo portrait with pearl crown and soft light.', ka: 'კლასიკური პორტრეტი რბილ ბუნებრივ განათებაში.' },
  },
  {
    id: 'D8',
    type: 'image',
    src: '/gallery/D8.webp',
    width: 1363,
    height: 2048,
    objectPosition: '45% 40%',
    category: 'details',
    title: { en: 'Lakeside Waltz', ka: 'ტბისპირა ვალსი' },
    caption: { en: 'Twirling in pure joy beside emerald mountain waters.', ka: 'ბედნიერი ბრუნვა ზურმუხტისფერი ტბის პირას.' },
  },
  {
    id: 'D9',
    type: 'image',
    src: '/gallery/D9.webp',
    width: 1363,
    height: 2048,
    objectPosition: '50% 25%',
    category: 'details',
    title: { en: 'Quiet Devotion', ka: 'ჩუმი ერთგულება' },
    caption: { en: 'Close-up forehead kiss surrounded by twilight bokeh.', ka: 'ახლო კადრი საღამოს რბილ ბოკეში.' },
  },
  {
    id: 'D10',
    type: 'image',
    src: '/gallery/D10.webp',
    width: 1363,
    height: 2048,
    objectPosition: '42% 32%',
    category: 'ceremony',
    title: { en: 'Under the Arch', ka: 'თაღის ქვეშ' },
    caption: { en: 'Joyful smiles captured in a candid embrace.', ka: 'გულწრფელი ღიმილი და ბუნებრივი ჩახუტება.' },
  },
];

export const GALLERY_VIDEOS: MediaAsset[] = [
  {
    id: 'VIDEO1',
    type: 'video',
    src: '/gallery/VIDEO1.mp4',
    poster: '/posters/VIDEO1.webp',
    width: 1280,
    height: 720,
    objectPosition: '50% 50%',
    category: 'cinema',
    title: { en: 'Wedding Film Reel I', ka: 'საქორწილო ფილმი I' },
    caption: { en: 'Color-graded Sony 4K highlights of the celebration.', ka: 'ფერდამუშავებული Sony 4K საქორწილო კადრები.' },
  },
  {
    id: 'VIDEO2',
    type: 'video',
    src: '/gallery/VIDEO2.mp4',
    poster: '/posters/VIDEO2.webp',
    width: 1280,
    height: 720,
    objectPosition: '50% 50%',
    category: 'cinema',
    title: { en: 'Drone & Cinematic Motion System', ka: 'დრონი და კინემატოგრაფიული მოძრაობის სისტემა' },
    caption: { en: 'Sweeping aerial and cinematic motion shots over the venue.', ka: 'დრონი და კინემატოგრაფიული მოძრაობის სისტემა საქორწილო ლოკაციის თავზე.' },
  },
  {
    id: 'VIDEO4',
    type: 'video',
    src: '/gallery/VIDEO4.mp4',
    poster: '/posters/VIDEO4.webp',
    width: 1280,
    height: 720,
    objectPosition: '50% 50%',
    category: 'cinema',
    title: { en: 'Wedding Story Teaser', ka: 'საქორწილო ისტორია' },
    caption: { en: 'Intimate motion storytelling with cinematic pacing.', ka: 'ინტიმური და კინემატოგრაფიული საქორწილო ისტორია.' },
  },
  {
    id: 'VIDEO5',
    type: 'video',
    src: '/gallery/VIDEO5.mp4',
    poster: '/posters/VIDEO5.webp',
    width: 1280,
    height: 720,
    objectPosition: '50% 50%',
    category: 'cinema',
    title: { en: 'Ceremony Motion Study', ka: 'ცერემონიის კინოკადრები' },
    caption: { en: 'Timeless movement captured in crisp 4K cinema.', ka: 'მარადიული ემოციები მკაფიო 4K ხარისხში.' },
  },
  {
    id: 'VIDEO6',
    type: 'video',
    src: '/gallery/VIDEO6.mp4',
    poster: '/posters/VIDEO6.webp',
    width: 1280,
    height: 720,
    objectPosition: '50% 50%',
    category: 'cinema',
    title: { en: 'Color-Graded Highlight Cut', ka: 'ფერდამუშავებული კლიპი' },
    caption: { en: 'Signature warm tones crafted for lasting memories.', ka: 'საფირმო თბილი ფერები სამუდამო მოგონებებისთვის.' },
  },
];

// Interleaved showcase combining all 10 real photos and 5 real videos
export const ALL_MEDIA: MediaAsset[] = [
  GALLERY_PHOTOS[0], // D1
  GALLERY_VIDEOS[0], // VIDEO1
  GALLERY_PHOTOS[1], // D2
  GALLERY_PHOTOS[5], // D6
  GALLERY_VIDEOS[1], // VIDEO2
  GALLERY_PHOTOS[2], // D3
  GALLERY_PHOTOS[6], // D7
  GALLERY_VIDEOS[2], // VIDEO4
  GALLERY_PHOTOS[3], // D4
  GALLERY_PHOTOS[7], // D8
  GALLERY_VIDEOS[3], // VIDEO5
  GALLERY_PHOTOS[4], // D5
  GALLERY_PHOTOS[8], // D9
  GALLERY_VIDEOS[4], // VIDEO6
  GALLERY_PHOTOS[9], // D10
];

// 16 helix cards using actual studio media (all 10 photos + 5 videos, looping D6 for balance)
export const HELIX_CARDS: MediaAsset[] = [...ALL_MEDIA, GALLERY_PHOTOS[5]];

// Lightweight image-only textures for Matter.js physics bubbles (photos + video posters = 0 extra video decoders)
export const STORY_BUBBLES: { id: string; src: string; alt: string; objectPosition: string }[] = [
  ...GALLERY_PHOTOS.map((p) => ({
    id: p.id,
    src: p.src,
    alt: p.title.en,
    objectPosition: p.objectPosition,
  })),
  ...GALLERY_VIDEOS.map((v) => ({
    id: `${v.id}-poster`,
    src: v.poster || '/gallery/D1.webp',
    alt: v.title.en,
    objectPosition: '50% 50%',
  })),
  {
    id: 'D6-accent',
    src: GALLERY_PHOTOS[5].src,
    alt: GALLERY_PHOTOS[5].title.en,
    objectPosition: GALLERY_PHOTOS[5].objectPosition,
  },
];

export const HERO_SPOTLIGHT_IMAGE = GALLERY_PHOTOS[5]; // D6.webp — iconic Georgian palace & church
export const HERO_SPOTLIGHT_VIDEO = GALLERY_VIDEOS[3]; // VIDEO5.mp4 — looping muted spotlight video
export const ABOUT_COLUMN_IMAGE = GALLERY_PHOTOS[8]; // D9.webp — intimate forehead kiss portrait
export const SERVICES_VIDEO = GALLERY_VIDEOS[0]; // VIDEO1.mp4 with paired poster
