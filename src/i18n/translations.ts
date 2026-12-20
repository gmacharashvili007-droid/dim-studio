import type { MediaCategory } from '../data/media';

export type Language = 'en' | 'ka';

export const STUDIO_CONTACT = {
  brandName: 'DIM Studio',
  copyright: 'Dimstudio © 2026',
  phoneDisplay: '558 79 23 06',
  phoneHref: 'tel:+995558792306',
  email: '[ADD_EMAIL]',
  iban: 'GE50HS0010005335933600',
  depositAmount: '300 GEL',
  bookingDays: 60,
  deliveryDays: 60,
} as const;

export interface ServiceItem {
  id: string;
  label: string;
  detail: string;
}

export interface TranslationDict {
  langToggleLabel: string;
  nav: {
    home: string;
    portfolio: string;
    about: string;
    services: string;
    contact: string;
    openMenu: string;
    closeMenu: string;
  };
  heroHints: {
    dragToSpin: string; // Kept verbatim in English per requirement
    scrollToEnter: string; // Kept verbatim in English per requirement
  };
  viewfinder: {
    eyebrow: string;
    headline: string;
    hint: string;
  };
  stories: {
    topLine: string;
    paragraph1: string;
    paragraph2: string;
    bottomLine1: string;
    bottomLine2: string;
  };
  aboutServices: {
    aboutTitleLine1: string;
    aboutTitleLine2: string;
    aboutBody: string;
    aboutCta: string;
    servicesTitle: string;
    servicesLead: string;
    services: ServiceItem[];
    bookCta: string;
  };
  portfolio: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filters: Record<MediaCategory, string>;
    videoBadge: string;
    photoBadge: string;
    openLightbox: string;
    closeLightbox: string;
    prevItem: string;
    nextItem: string;
    emptyState: string;
  };
  terms: {
    eyebrow: string;
    title: string;
    bookingLabel: string;
    bookingValue: string;
    depositLabel: string;
    depositValue: string;
    ibanLabel: string;
    copyIban: string;
    copiedIban: string;
    deliveryLabel: string;
    deliveryValue: string;
    phoneLabel: string;
    emailLabel: string;
  };
  bookingModal: {
    title: string;
    subtitle: string;
    close: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    dateLabel: string;
    servicesLabel: string;
    notesLabel: string;
    notesPlaceholder: string;
    termsNotice: string;
    submit: string;
    errors: {
      name: string;
      phone: string;
      date: string;
      services: string;
    };
    successTitle: string;
    successBody: string;
    successReference: string;
    newRequest: string;
    callNow: string;
  };
  footer: {
    heading: string;
    col1Poetic: string[];
    col2Poetic: string[];
    col3Poetic: string[];
    col4Poetic: string[];
    phoneLabel: string;
    emailLabel: string;
    bookingLabel: string;
    bookingValue: string;
    deliveryLabel: string;
    deliveryValue: string;
    depositLabel: string;
    depositValue: string;
    ibanLabel: string;
    bookButton: string;
    copyright: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationDict> = {
  en: {
    langToggleLabel: 'Switch language',
    nav: {
      home: 'Home',
      portfolio: 'Portfolio',
      about: 'About',
      services: 'Services',
      contact: 'Contact',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    heroHints: {
      dragToSpin: 'Drag to spin 360°',
      scrollToEnter: 'Scroll to enter',
    },
    viewfinder: {
      eyebrow: 'DIM Studio · Wedding Photography & Videography',
      headline: 'Where Love Becomes Art.',
      hint: 'Move cursor to focus · Scroll to reveal',
    },
    stories: {
      topLine: 'Where Moments',
      paragraph1:
        'Photography and videography are more than just capturing moments — they are about freezing honest emotion and storytelling in its purest form, anticipating every glance before it happens.',
      paragraph2:
        'One vision across Sony 4K cinema, aerial drone perspectives, crane motion, and timeless editorial portraits crafted in Georgia.',
      bottomLine1: 'Become',
      bottomLine2: 'Memories.',
    },
    aboutServices: {
      aboutTitleLine1: 'About',
      aboutTitleLine2: 'DIM Studio',
      aboutBody:
        'We are a Georgian wedding photography and videography studio devoted to honest emotions, natural light, and the quiet details that make your celebration unmistakably yours. From palace courtyards to late-night dances, we turn real moments into timeless art.',
      aboutCta: 'Book Session',
      servicesTitle: 'Services',
      servicesLead: 'Full-production wedding cinema & photography gear',
      services: [
        { id: 'sony-4k', label: 'Sony 4K Camera', detail: 'Razor-sharp cinematic resolution & dynamic range' },
        { id: 'photo-camera', label: 'Photo Camera', detail: 'Full-frame editorial stillness & natural skin tones' },
        { id: 'video-camera', label: 'Video Camera', detail: 'Multi-angle ceremony & celebration coverage' },
        { id: 'video-crane', label: 'Video Crane', detail: 'Elevated sweeping motion for grand venues' },
        { id: 'drone-shoot', label: 'Drone Aerial Shoot', detail: 'Breathtaking sky views across Georgia' },
        { id: 'photo-session', label: 'Wedding Photo Session', detail: 'Guided couple portraits & candid storytelling' },
        { id: 'wedding-clip', label: 'Color-Graded Wedding Clip', detail: 'Signature cinematic film grade & sound design' },
        { id: 'wedding-story', label: 'Wedding Story', detail: 'A cohesive emotional film from morning to night' },
      ],
      bookCta: 'Reserve Date',
    },
    portfolio: {
      eyebrow: 'Selected Archive',
      title: 'Wedding Gallery',
      subtitle: 'Filter real DIM Studio photography and 4K wedding films. Click any frame to view in full screen.',
      filters: {
        all: 'All',
        ceremony: 'Ceremony',
        portraits: 'Portraits',
        cinema: 'Cinema',
        details: 'Details',
      },
      videoBadge: '4K Film',
      photoBadge: 'Photo',
      openLightbox: 'View media',
      closeLightbox: 'Close viewer',
      prevItem: 'Previous frame',
      nextItem: 'Next frame',
      emptyState: 'No media items found in this category.',
    },
    terms: {
      eyebrow: 'Booking & Delivery Terms',
      title: 'Transparent Reservations',
      bookingLabel: 'Booking Window',
      bookingValue: 'Within 60 calendar days',
      depositLabel: 'Advance Deposit',
      depositValue: '300 GEL (non-refundable)',
      ibanLabel: 'Bank Account (IBAN)',
      copyIban: 'Copy IBAN',
      copiedIban: 'Copied',
      deliveryLabel: 'Delivery Timeframe',
      deliveryValue: 'Within 60 calendar days',
      phoneLabel: 'Phone',
      emailLabel: 'Email',
    },
    bookingModal: {
      title: 'Book Your Wedding Date',
      subtitle: 'Choose your desired services and share your celebration details with DIM Studio.',
      close: 'Close booking dialog',
      nameLabel: 'Couple / Full Name',
      namePlaceholder: 'e.g. Nino & Giorgi',
      phoneLabel: 'Phone Number',
      phonePlaceholder: '+995 5XX XX XX XX',
      emailLabel: 'Email Address',
      emailPlaceholder: 'you@example.com',
      dateLabel: 'Wedding Date',
      servicesLabel: 'Select Services & Equipment',
      notesLabel: 'Venue / Notes',
      notesPlaceholder: 'Location, schedule, or special wishes...',
      termsNotice:
        'Booking requires confirmation within 60 calendar days and a 300 GEL non-refundable advance deposit to IBAN GE50HS0010005335933600. Final photos and films are delivered within 60 calendar days.',
      submit: 'Confirm Inquiry',
      errors: {
        name: 'Please enter your name.',
        phone: 'Please enter a valid phone number.',
        date: 'Please select your wedding date.',
        services: 'Select at least one service.',
      },
      successTitle: 'Booking Request Saved',
      successBody:
        'Thank you for reaching out to DIM Studio. To lock your date, please complete the 300 GEL advance deposit or call us directly.',
      successReference: 'Reference',
      newRequest: 'Submit Another Request',
      callNow: 'Call 558 79 23 06',
    },
    footer: {
      heading: 'Captured Forever.',
      col1Poetic: ['Slow Moments', 'Unspoken Feelings', 'Shared Silence', 'Calm Movement'],
      col2Poetic: ['How It Felt', 'Just For A Moment', 'Feeling Stayed'],
      col3Poetic: ['Before It Faded', 'Exactly Like That', 'Still Here', 'Not Lost', 'Remembered'],
      col4Poetic: ['Fleeting Seconds', 'Warm Evenings', 'Almost Forgotten'],
      phoneLabel: 'Phone:',
      emailLabel: 'Email:',
      bookingLabel: 'Booking window:',
      bookingValue: '60 calendar days',
      deliveryLabel: 'Delivery:',
      deliveryValue: 'Within 60 calendar days',
      depositLabel: 'Advance deposit:',
      depositValue: '300 GEL (non-refundable)',
      ibanLabel: 'IBAN:',
      bookButton: 'Book Your Date',
      copyright: STUDIO_CONTACT.copyright,
    },
  },
  ka: {
    langToggleLabel: 'ენის შეცვლა',
    nav: {
      home: 'მთავარი',
      portfolio: 'პორტფოლიო',
      about: 'ჩვენ შესახებ',
      services: 'სერვისები',
      contact: 'კონტაქტი',
      openMenu: 'მენიუს გახსნა',
      closeMenu: 'მენიუს დახურვა',
    },
    heroHints: {
      dragToSpin: 'Drag to spin 360°',
      scrollToEnter: 'Scroll to enter',
    },
    viewfinder: {
      eyebrow: 'DIM Studio · საქორწილო ფოტო და ვიდეო სტუდია',
      headline: 'სადაც სიყვარული ხელოვნებად იქცევა.',
      hint: 'ამოძრავეთ კურსორი ფოკუსისთვის · ჩამოყევით ქვემოთ',
    },
    stories: {
      topLine: 'სადაც წამები',
      paragraph1:
        'ფოტოგრაფია და ვიდეოგრაფია მხოლოდ კადრის დაჭერა არ არის — ეს არის გულწრფელი ემოციისა და ისტორიის შენახვა მის ყველაზე წმინდა ფორმაში, სანამ ის წამი გაქრება.',
      paragraph2:
        'ერთი ხედვა: Sony 4K კინოხარისხი, დრონის საჰაერო კადრები, ვიდეო კრანის დინამიკა და მარადიული საქორწილო პორტრეტები საქართველოში.',
      bottomLine1: 'მოგონებებად',
      bottomLine2: 'იქცევა.',
    },
    aboutServices: {
      aboutTitleLine1: 'DIM Studio-ს',
      aboutTitleLine2: 'შესახებ',
      aboutBody:
        'ჩვენ ვართ ქართული საქორწილო ფოტო და ვიდეო სტუდია, რომელიც ფოკუსირებულია გულწრფელ ემოციებზე, ბუნებრივ განათებასა და იმ დეტალებზე, რაც თქვენს დღეს უნიკალურს ხდის. თითოეული კადრი იქცევა მარადიულ მოგონებად.',
      aboutCta: 'დაჯავშნა',
      servicesTitle: 'სერვისები',
      servicesLead: 'სრული საქორწილო ფოტო და ვიდეო აღჭურვილობა',
      services: [
        { id: 'sony-4k', label: 'Sony 4K კამერა', detail: 'კინემატოგრაფიული გარჩევადობა და მკაფიო დეტალები' },
        { id: 'photo-camera', label: 'ფოტო კამერა', detail: 'ბუნებრივი ფერები და მაღალი ხარისხის პორტრეტები' },
        { id: 'video-camera', label: 'ვიდეო კამერა', detail: 'ცერემონიისა და დღესასწაულის მრავალრაკურსიანი გადაღება' },
        { id: 'video-crane', label: 'ვიდეო კრანი', detail: 'ფართო და დინამიკური კადრები სივრცული ეფექტით' },
        { id: 'drone-shoot', label: 'დრონით საჰაერო გადაღება', detail: 'შთამბეჭდავი საჰაერო ხედები საქართველოს ნებისმიერ ლოკაციაზე' },
        { id: 'photo-session', label: 'საქორწილო ფოტოსესია', detail: 'წყვილის პორტრეტები და ბუნებრივი რეპორტაჟი' },
        { id: 'wedding-clip', label: 'ფერდამუშავებული საქორწილო კლიპი', detail: 'საფირმო კინემატოგრაფიული ფერკორექცია და მონტაჟი' },
        { id: 'wedding-story', label: 'საქორწილო ისტორია', detail: 'სრული ემოციური ფილმი დილიდან საღამომდე' },
      ],
      bookCta: 'თარიღის დაჯავშნა',
    },
    portfolio: {
      eyebrow: 'რჩეული არქივი',
      title: 'საქორწილო გალერეა',
      subtitle: 'გაფილტრეთ DIM Studio-ს რეალური ფოტოები და 4K საქორწილო ფილმები. დააჭირეთ სრულ ეკრანზე სანახავად.',
      filters: {
        all: 'ყველა',
        ceremony: 'ცერემონია',
        portraits: 'პორტრეტები',
        cinema: 'კინო',
        details: 'დეტალები',
      },
      videoBadge: '4K ფილმი',
      photoBadge: 'ფოტო',
      openLightbox: 'ნახვა',
      closeLightbox: 'დახურვა',
      prevItem: 'წინა კადრი',
      nextItem: 'შემდეგი კადრი',
      emptyState: 'ამ კატეგორიაში მასალა ვერ მოიძებნა.',
    },
    terms: {
      eyebrow: 'ჯავშნისა და ჩაბარების პირობები',
      title: 'მკაფიო პირობები',
      bookingLabel: 'ჯავშნის ვადა',
      bookingValue: '60 კალენდარული დღის ვადაში',
      depositLabel: 'წინასწარი ჯავშნის თანხა',
      depositValue: '300 ₾ (არ ბრუნდება)',
      ibanLabel: 'საბანკო ანგარიში (IBAN)',
      copyIban: 'კოპირება',
      copiedIban: 'დაკოპირდა',
      deliveryLabel: 'მასალის ჩაბარება',
      deliveryValue: '60 კალენდარული დღის ვადაში',
      phoneLabel: 'ტელეფონი',
      emailLabel: 'ელ-ფოსტა',
    },
    bookingModal: {
      title: 'საქორწილო თარიღის დაჯავშნა',
      subtitle: 'აირჩიეთ სასურველი სერვისები და მოგვწერეთ თქვენი დღესასწაულის დეტალები.',
      close: 'ფანჯრის დახურვა',
      nameLabel: 'სახელი და გვარი / წყვილი',
      namePlaceholder: 'მაგ. ნინო და გიორგი',
      phoneLabel: 'ტელეფონის ნომერი',
      phonePlaceholder: '558 XX XX XX',
      emailLabel: 'ელ-ფოსტა',
      emailPlaceholder: 'you@example.com',
      dateLabel: 'ქორწილის თარიღი',
      servicesLabel: 'აირჩიეთ სერვისები და ტექნიკა',
      notesLabel: 'ლოკაცია / შენიშვნა',
      notesPlaceholder: 'ქალაქი, დარბაზი ან სპეციალური სურვილები...',
      termsNotice:
        'ჯავშანი ფორმდება 60 კალენდარული დღის ვადაში. თარიღის დასაფიქსირებლად საჭიროა 300 ₾ წინასწარი ჯავშნის თანხა (არ ბრუნდება) ანგარიშზე GE50HS0010005335933600. მასალის ჩაბარება ხდება 60 კალენდარული დღის ვადაში.',
      submit: 'ჯავშნის მოთხოვნის გაგზავნა',
      errors: {
        name: 'გთხოვთ მიუთითოთ სახელი.',
        phone: 'გთხოვთ მიუთითოთ სწორი ტელეფონის ნომერი.',
        date: 'გთხოვთ აირჩიოთ ქორწილის თარიღი.',
        services: 'აირჩიეთ მინიმუმ ერთი სერვისი.',
      },
      successTitle: 'მოთხოვნა შენახულია',
      successBody:
        'მადლობა DIM Studio-სთან დაკავშირებისთვის. თარიღის საბოლოოდ დასაჯავშნად გთხოვთ ჩარიცხოთ 300 ₾ წინასწარი თანხა ან დაგვირეკოთ პირდაპირ.',
      successReference: 'კოდი',
      newRequest: 'ახალი მოთხოვნა',
      callNow: 'დარეკეთ: 558 79 23 06',
    },
    footer: {
      heading: 'სამუდამოდ აღბეჭდილი.',
      col1Poetic: ['მშვიდი წამები', 'უთქმელი გრძნობები', 'საერთო სიჩუმე', 'ნაზი მოძრაობა'],
      col2Poetic: ['როგორ იგრძნობოდა', 'მხოლოდ ერთი წამით', 'გრძნობა დარჩა'],
      col3Poetic: ['სანამ გაქრებოდა', 'ზუსტად ისე', 'ჯერ კიდევ აქ', 'დაუკარგავი', 'დამახსოვრებული'],
      col4Poetic: ['გაქცეული წამები', 'თბილი საღამოები', 'მარადიული კადრი'],
      phoneLabel: 'ტელეფონი:',
      emailLabel: 'ელ-ფოსტა:',
      bookingLabel: 'ჯავშანი:',
      bookingValue: '60 კალენდარული დღე',
      deliveryLabel: 'ჩაბარება:',
      deliveryValue: '60 კალენდარულ დღეში',
      depositLabel: 'წინასწარი თანხა:',
      depositValue: '300 ₾ (არ ბრუნდება)',
      ibanLabel: 'IBAN:',
      bookButton: 'დაჯავშნე თარიღი',
      copyright: STUDIO_CONTACT.copyright,
    },
  },
};
