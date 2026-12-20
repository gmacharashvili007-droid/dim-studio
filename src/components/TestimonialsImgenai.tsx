import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Star } from 'lucide-react';
import { GALLERY_PHOTOS, GALLERY_VIDEOS } from '../data/media';
import { useLanguage } from '../i18n/LanguageContext';

interface CoupleReview {
  id: string;
  rating: string;
  starCount: number;
  nameKa: string;
  nameEn: string;
  locationKa: string;
  locationEn: string;
  quoteKa: string;
  quoteEn: string;
  image: string;
  objectPosition: string;
  avatar: string;
  avatarPosition: string;
  highlighted?: boolean;
}

const WEDDING_IMAGES = [
  ...GALLERY_PHOTOS.map((p) => ({ src: p.src, pos: p.objectPosition })),
  ...GALLERY_VIDEOS.map((v) => ({ src: v.poster || '/gallery/D1.webp', pos: '50% 25%' })),
];

const imgAt = (index: number) => WEDDING_IMAGES[index % WEDDING_IMAGES.length];

const TOP_AVATARS = [
  { src: '/gallery/D6.webp', pos: '50% 25%', altKa: 'ქართველი წყვილი 1', altEn: 'Georgian wedding couple 1' },
  { src: '/gallery/D9.webp', pos: '50% 20%', altKa: 'ქართველი წყვილი 2', altEn: 'Georgian wedding couple 2' },
  { src: '/gallery/D1.webp', pos: '50% 22%', altKa: 'ქართველი წყვილი 3', altEn: 'Georgian wedding couple 3' },
  { src: '/gallery/D2.webp', pos: '45% 22%', altKa: 'ქართველი წყვილი 4', altEn: 'Georgian wedding couple 4' },
  { src: '/gallery/D10.webp', pos: '42% 20%', altKa: 'ქართველი წყვილი 5', altEn: 'Georgian wedding couple 5' },
];

const ALL_REVIEWS: CoupleReview[] = [
  {
    id: 'r-1',
    rating: '5.0',
    starCount: 5,
    nameKa: 'გიორგი & მარიამი',
    nameEn: 'Giorgi & Mariam',
    locationKa: 'ქორწილი თბილისში',
    locationEn: 'Wedding in Tbilisi',
    quoteKa:
      'ალექსი და მისი გუნდი საოცრად კომფორტული ხალხია. მთელი დღე ისე ვიყავით, საერთოდ არ გვიგრძვნია კამერის დაძაბულობა, ფოტოები კი ზუსტად ისეთი ცოცხალი გამოვიდა, როგორიც გვინდოდა.',
    quoteEn:
      'Aleksi and his team make you feel completely at ease. We spent the whole day without any camera tension, and the photos came out just as lively as we dreamed.',
    image: imgAt(0).src,
    objectPosition: imgAt(0).pos,
    avatar: '/gallery/D1.webp',
    avatarPosition: '50% 20%',
  },
  {
    id: 'r-2',
    rating: '5.0',
    starCount: 5,
    nameKa: 'ლუკა & ნინი',
    nameEn: 'Luka & Nini',
    locationKa: 'ჯვრისწერა და წვეულება, მცხეთა',
    locationEn: 'Ceremony & Reception, Mtskheta',
    quoteKa:
      'საუკეთესო გადაწყვეტილება იყო DIM Studio-ს არჩევა. ვიდეოს ყურებისას ორივემ ვიტირეთ, ყველა მნიშვნელოვანი მომენტი და ემოცია ერთ კადრშია თავმოყრილი.',
    quoteEn:
      'Choosing DIM Studio was our best decision. We both cried watching our film—every meaningful moment and emotion is woven together seamlessly.',
    image: imgAt(1).src,
    objectPosition: imgAt(1).pos,
    avatar: '/gallery/D2.webp',
    avatarPosition: '45% 22%',
  },
  {
    id: 'r-3',
    rating: '5.0',
    starCount: 5,
    nameKa: 'ვახტანგი & ქეთევანი',
    nameEn: 'Vakhtang & Ketevan',
    locationKa: 'ქორწილი კახეთში',
    locationEn: 'Wedding in Kakheti',
    quoteKa:
      'ძალიან პუნქტუალური და ყურადღებიანი გუნდია. კახეთში გვქონდა გადაღება და ალექსიმ ისეთი ლოკაციები შეგვირჩია, რომ ფოტოები ნამდვილ ფილმს ჰგავს.',
    quoteEn:
      'An incredibly punctual and attentive team. We shot in Kakheti, and Aleksi chose locations that make our photos look straight out of a film.',
    image: imgAt(2).src,
    objectPosition: imgAt(2).pos,
    avatar: '/gallery/D3.webp',
    avatarPosition: '42% 24%',
  },
  {
    id: 'r-4',
    rating: '5.0',
    starCount: 5,
    nameKa: 'დავითი & ელენე',
    nameEn: 'David & Elene',
    locationKa: 'ხელის მოწერა, თბილისი',
    locationEn: 'Civil Ceremony, Tbilisi',
    quoteKa:
      'არ გვიყვარს დადგმული პოზები და ალექსიმ ეს თავიდანვე ზუსტად გაიგო. მივიღეთ ბუნებრივი, თბილი და ძალიან ესთეტიკური საქორწილო ფოტოები.',
    quoteEn:
      'We dislike stiff poses and Aleksi understood that right away. We received natural, warm, and deeply aesthetic wedding photographs.',
    image: imgAt(3).src,
    objectPosition: imgAt(3).pos,
    avatar: '/gallery/D4.webp',
    avatarPosition: '40% 24%',
  },
  {
    id: 'r-5',
    rating: '5.0',
    starCount: 5,
    nameKa: 'სანდრო & ანა',
    nameEn: 'Sandro & Ana',
    locationKa: 'ქორწილი ყაზბეგში',
    locationEn: 'Wedding in Kazbegi',
    quoteKa:
      'რთული ამინდის მიუხედავად, ბიჭებმა შეუძლებელი შეძლეს. ყაზბეგის კადრები განსაკუთრებული გამოვიდა, მადლობა მთელ სტუდიას ასეთი თავდადებისთვის!',
    quoteEn:
      'Despite challenging weather, the crew achieved the impossible. Our Kazbegi frames turned out extraordinary—thank you to the whole studio!',
    image: imgAt(4).src,
    objectPosition: imgAt(4).pos,
    avatar: '/gallery/D5.webp',
    avatarPosition: '42% 25%',
  },
  {
    id: 'r-6',
    rating: '5.0',
    starCount: 5,
    nameKa: 'ირაკლი & თამარი',
    nameEn: 'Irakli & Tamar',
    locationKa: 'ქორწილი ბათუმში',
    locationEn: 'Wedding in Batumi',
    quoteKa:
      'მასალა დათქმულ ვადაზე ადრე ჩაგვბარდა, რაც ქორწილის სფეროში იშვიათობაა. ხარისხი, ფერები და მონტაჟი უმაღლეს დონეზეა.',
    quoteEn:
      'Everything was delivered ahead of schedule, which is rare in weddings. The quality, color grading, and editing are top-tier.',
    image: imgAt(5).src,
    objectPosition: imgAt(5).pos,
    avatar: '/gallery/D6.webp',
    avatarPosition: '50% 24%',
  },
  {
    id: 'r-7',
    rating: '5.0',
    starCount: 5,
    nameKa: 'ნიკოლოზი & სალომე',
    nameEn: 'Nikoloz & Salome',
    locationKa: 'ქორწილი თბილისში',
    locationEn: 'Wedding in Tbilisi',
    quoteKa:
      'ალექსი მარტო ფოტოგრაფი არ არის, მთელი დღე გვეხმარებოდა განწყობის შექმნაში და დროის სწორად განაწილებაში. უდიდეს რეკომენდაციას ვუწევთ.',
    quoteEn:
      'Aleksi is more than a photographer—he helped lift the mood and pace the whole day effortlessly. We recommend DIM Studio wholeheartedly.',
    image: imgAt(6).src,
    objectPosition: imgAt(6).pos,
    avatar: '/gallery/D7.webp',
    avatarPosition: '50% 18%',
  },
  {
    id: 'r-8',
    rating: '5.0',
    starCount: 5,
    nameKa: 'თორნიკე & ლიკა',
    nameEn: 'Tornike & Lika',
    locationKa: 'წვეულება, წინანდალი',
    locationEn: 'Reception, Tsinandali',
    quoteKa:
      'ჩვენი სტუმრებიც კი აღნიშნავდნენ, რა შეუმჩნევლად და პროფესიონალურად მუშაობდა გადამღები ჯგუფი. არც ერთი ემოცია არ გამორჩენიათ.',
    quoteEn:
      'Even our guests remarked on how discreetly and professionally the crew worked. Not a single emotion was missed.',
    image: imgAt(7).src,
    objectPosition: imgAt(7).pos,
    avatar: '/gallery/D8.webp',
    avatarPosition: '45% 22%',
  },
  {
    id: 'r-9',
    rating: '5.0',
    starCount: 5,
    highlighted: true,
    nameKa: 'ბექა & ნათია',
    nameEn: 'Beka & Natia',
    locationKa: 'ქორწილი თბილისში',
    locationEn: 'Wedding in Tbilisi',
    quoteKa:
      'დიდხანს ვეძებდით საქორწილო ფოტო და ვიდეო გადაღებას, სადაც ფასი და ხარისხი იდეალურად დაემთხვეოდა ერთმანეთს. DIM Studio-მ მოლოდინს გადააჭარბა.',
    quoteEn:
      'We searched for a long time for wedding photo and video where value and quality align perfectly. DIM Studio exceeded every expectation.',
    image: imgAt(8).src,
    objectPosition: imgAt(8).pos,
    avatar: '/gallery/D9.webp',
    avatarPosition: '50% 20%',
  },
  {
    id: 'r-10',
    rating: '5.0',
    starCount: 5,
    nameKa: 'გუგა & თეკლა',
    nameEn: 'Guga & Tekla',
    locationKa: 'ჯვრისწერა, ბოდბე',
    locationEn: 'Ceremony, Bodbe',
    quoteKa:
      'ძალიან თბილი და უშუალო გუნდია. პირველივე შეხვედრაზე მივხვდით, რომ ჩვენი დღე სანდო ხელში იყო და არც შევმცდარვართ.',
    quoteEn:
      'Such a warm and genuine team. From our very first meeting we knew our day was in trusted hands, and they proved it.',
    image: imgAt(9).src,
    objectPosition: imgAt(9).pos,
    avatar: '/gallery/D10.webp',
    avatarPosition: '42% 20%',
  },
  {
    id: 'r-11',
    rating: '5.0',
    starCount: 5,
    nameKa: 'ლევანი & სოფო',
    nameEn: 'Levan & Sopo',
    locationKa: 'ქორწილი საგურამოში',
    locationEn: 'Wedding in Saguramo',
    quoteKa:
      'ვიდეო კლიპი იმდენად დინამიკური და გემოვნებიანია, დღეში რამდენჯერმე ვუყურებთ. მადლობა ალექსის და ოპერატორებს საოცარი ნამუშევრისთვის.',
    quoteEn:
      'Our wedding clip is so dynamic and tasteful that we watch it several times a day. Huge thanks to Aleksi and the camera team.',
    image: imgAt(10).src,
    objectPosition: imgAt(10).pos,
    avatar: '/gallery/D1.webp',
    avatarPosition: '50% 22%',
  },
  {
    id: 'r-12',
    rating: '5.0',
    starCount: 5,
    nameKa: 'რეზი & მაკა',
    nameEn: 'Rezi & Maka',
    locationKa: 'ქორწილი ქუთაისში',
    locationEn: 'Wedding in Kutaisi',
    quoteKa:
      'ყველა დეტალი, რაზეც წინასწარ ვიწვალეთ, კადრებში საოცრად ლამაზად აისახა. ფერების კორექცია და ფოტოების სტილი ზუსტად ისეთია, როგორზეც ვოცნებობდით.',
    quoteEn:
      'Every detail we carefully planned was captured beautifully. The color grading and photography style are exactly what we dreamed of.',
    image: imgAt(11).src,
    objectPosition: imgAt(11).pos,
    avatar: '/gallery/D2.webp',
    avatarPosition: '45% 22%',
  },
  {
    id: 'r-13',
    rating: '5.0',
    starCount: 5,
    nameKa: 'აკაკი & ნანუკა',
    nameEn: 'Akaki & Nanuka',
    locationKa: 'ხელის მოწერა და ფოტოსესია',
    locationEn: 'Ceremony & Photo Session',
    quoteKa:
      'მე და ჩემს მეუღლეს კამერის წინ დგომა სულ გვიჭირდა, მაგრამ ალექსიმ ისე მოგვხსნა კომპლექსი, რომ გადაღება სასიამოვნო გასეირნებად იქცა.',
    quoteEn:
      'My spouse and I usually feel shy on camera, yet Aleksi made us so comfortable that the shoot felt like a relaxed walk.',
    image: imgAt(12).src,
    objectPosition: imgAt(12).pos,
    avatar: '/gallery/D3.webp',
    avatarPosition: '42% 24%',
  },
  {
    id: 'r-14',
    rating: '5.0',
    starCount: 5,
    nameKa: 'ზურა & ეკატერინე',
    nameEn: 'Zura & Ekaterine',
    locationKa: 'ქორწილი თბილისში',
    locationEn: 'Wedding in Tbilisi',
    quoteKa:
      'მაღალი პროფესიონალიზმი და საქმის სიყვარული ეტყობა თითოეულ კადრს. ძალიან გვიხარია, რომ ჩვენი ქორწილის ისტორია სწორედ თქვენ შექმენით.',
    quoteEn:
      'True professionalism and love for the craft show in every single frame. We are thrilled you told our wedding story.',
    image: imgAt(13).src,
    objectPosition: imgAt(13).pos,
    avatar: '/gallery/D4.webp',
    avatarPosition: '40% 24%',
  },
  {
    id: 'r-15',
    rating: '5.0',
    starCount: 5,
    nameKa: 'მიშო & გვანცა',
    nameEn: 'Misho & Gvantsa',
    locationKa: 'ქორწილი ბორჯომში',
    locationEn: 'Wedding in Borjomi',
    quoteKa:
      'ფოტოებიც და სრული ვიდეოც ულამაზესი გამოვიდა. განსაკუთრებით მოგვეწონა ბუნებრივი კადრები, სადაც ჩვენი რეალური ემოციები ჩანს.',
    quoteEn:
      'Both our photos and full film came out breathtaking. We especially love the candid frames filled with real emotion.',
    image: imgAt(14).src,
    objectPosition: imgAt(14).pos,
    avatar: '/gallery/D5.webp',
    avatarPosition: '42% 25%',
  },
  {
    id: 'r-16',
    rating: '5.0',
    starCount: 5,
    nameKa: 'ოთო & მარიტა',
    nameEn: 'Oto & Marita',
    locationKa: 'წვეულება, მუხრანი',
    locationEn: 'Reception, Mukhrani',
    quoteKa:
      'შატო მუხრანში გვქონდა გადაღება და გუნდმა სივრცე მაქსიმალურად გამოიყენა. თითოეული ფოტო ჟურნალის გარეკანს ჰგავს.',
    quoteEn:
      'We celebrated at Chateau Mukhrani and the team made full use of every corner. Every photo looks like a magazine cover.',
    image: imgAt(5).src,
    objectPosition: imgAt(5).pos,
    avatar: '/gallery/D6.webp',
    avatarPosition: '50% 24%',
  },
  {
    id: 'r-17',
    rating: '5.0',
    starCount: 5,
    nameKa: 'კოტე & ანუკი',
    nameEn: 'Kote & Anuki',
    locationKa: 'ქორწილი თბილისში',
    locationEn: 'Wedding in Tbilisi',
    quoteKa:
      'ორგანიზებულობა 10/10! წინასწარ გვქონდა გაწერილი მთელი დღის გეგმა და ყველაფერმა ყოველგვარი სტრესის გარეშე ჩაიარა.',
    quoteEn:
      'Organization was 10/10! Our entire day timeline was planned ahead of time and unfolded completely stress-free.',
    image: imgAt(6).src,
    objectPosition: imgAt(6).pos,
    avatar: '/gallery/D7.webp',
    avatarPosition: '50% 18%',
  },
  {
    id: 'r-18',
    rating: '5.0',
    starCount: 5,
    nameKa: 'გიგა & დიანა',
    nameEn: 'Giga & Diana',
    locationKa: 'ჯვრისწერა და ვახშამი',
    locationEn: 'Ceremony & Dinner',
    quoteKa:
      'მცირე ქორწილი გვქონდა და გვინდოდა, ოჯახური სითბო არ დაკარგულიყო. DIM Studio-მ ზუსტად ეს ატმოსფერო დაიჭირა კადრებში.',
    quoteEn:
      'We hosted an intimate wedding and wanted to preserve its family warmth. DIM Studio captured that atmosphere perfectly.',
    image: imgAt(7).src,
    objectPosition: imgAt(7).pos,
    avatar: '/gallery/D8.webp',
    avatarPosition: '45% 22%',
  },
  {
    id: 'r-19',
    rating: '5.0',
    starCount: 5,
    nameKa: 'შოთა & თინათინი',
    nameEn: 'Shota & Tinatin',
    locationKa: 'ქორწილი კახეთში',
    locationEn: 'Wedding in Kakheti',
    quoteKa:
      'ალექსის ხედვა და დეტალებისადმი ყურადღება განსაკუთრებულია. ისეთი მომენტები დაიჭირა, რაც ჩვენ თვითონაც კი გამოგვრჩა ქორწილის დღეს.',
    quoteEn:
      "Aleksi's eye and attention to detail are special. He caught tender moments we didn't even notice ourselves on the wedding day.",
    image: imgAt(8).src,
    objectPosition: imgAt(8).pos,
    avatar: '/gallery/D9.webp',
    avatarPosition: '50% 20%',
  },
  {
    id: 'r-20',
    rating: '5.0',
    starCount: 5,
    nameKa: 'ნოდარი & ქრისტინე',
    nameEn: 'Nodar & Kristine',
    locationKa: 'ქორწილი თბილისში',
    locationEn: 'Wedding in Tbilisi',
    quoteKa:
      'უღრმესი მადლობა მთელ გუნდს ასეთი შრომისთვის. ეს კადრები მართლა მთელი ცხოვრება გაგვახარებს ჩვენც და ჩვენს შვილებსაც.',
    quoteEn:
      'Deepest thanks to the entire team for such dedication. These frames will truly bring joy to us and our children for a lifetime.',
    image: imgAt(9).src,
    objectPosition: imgAt(9).pos,
    avatar: '/gallery/D10.webp',
    avatarPosition: '42% 20%',
  },
];

// All 20 unique Georgian wedding reviews split evenly across 3 marquee rows
const ROW_1_CARDS = ALL_REVIEWS.slice(0, 7);
const ROW_2_CARDS = ALL_REVIEWS.slice(7, 14);
const ROW_3_CARDS = ALL_REVIEWS.slice(14, 20);

interface TestimonialCardProps {
  data: CoupleReview;
  lang: 'en' | 'ka';
  isActive?: boolean;
  onActivate?: () => void;
}

function TestimonialCard({ data, lang, isActive = false, onActivate }: TestimonialCardProps) {
  const isGlowing = isActive || data.highlighted;
  const isKa = lang === 'ka';
  const name = isKa ? data.nameKa : data.nameEn;
  const location = isKa ? data.locationKa : data.locationEn;
  const quote = isKa ? data.quoteKa : data.quoteEn;

  return (
    <div
      onClick={() => onActivate && onActivate()}
      onMouseEnter={() => onActivate && onActivate()}
      className={
        'relative w-[340px] sm:w-[540px] lg:w-[620px] min-h-[268px] sm:min-h-[282px] p-[18px] sm:p-[24px] rounded-[20px] shrink-0 flex items-stretch gap-[14px] sm:gap-[22px] cursor-pointer transition-all duration-500 overflow-hidden ' +
        (isGlowing
          ? 'bg-[#0E0F17] border border-[#4A0191] shadow-[0_0_45px_rgba(177,75,244,0.18)]'
          : 'bg-[#080B0B] border border-[#2C2C38] hover:border-white/20')
      }
      style={{ fontFamily: 'var(--font-active)' }}
    >
      {isGlowing && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
          <div
            className="absolute inset-0 opacity-80"
            style={{
              background: 'radial-gradient(52.19% 100% at 50% 0%, #171829 0%, rgba(14, 15, 23, 0) 95.31%)',
            }}
          />
          <div className="absolute w-[458px] h-[458px] -left-[53px] top-[40%] bg-[#ED4899] opacity-20 blur-[90px] transform -rotate-[6.18deg]" />
          <div
            className="absolute w-[374px] h-[374px] right-[10%] -top-[40px] opacity-30 blur-[90px] transform -rotate-[6.18deg]"
            style={{
              background: 'linear-gradient(177.18deg, #C734FF -2.46%, rgba(198, 52, 255, 0) 80.41%)',
            }}
          />
          <div
            className="absolute w-[948px] h-[240px] left-[50%] -translate-x-1/2 -top-[55px] opacity-25 blur-[65px] transform rotate-[58deg]"
            style={{
              background: 'linear-gradient(96.61deg, #DD429D 0%, #B14AF4 50%, #485DFA 100%)',
            }}
          />
        </div>
      )}

      {/* Couple Wedding Photo */}
      <div className="relative z-10 w-[108px] sm:w-[164px] lg:w-[184px] min-h-[224px] rounded-[16px] overflow-hidden shrink-0 flex flex-col justify-end p-[6px] group">
        <img
          src={data.image}
          alt={name}
          className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
          style={{ objectPosition: data.objectPosition }}
          loading="lazy"
          decoding="async"
        />
        <div
          className="relative z-10 w-full px-[8px] py-[7px] rounded-[11px] flex flex-col gap-[2px] border border-white/20 backdrop-blur-[6px]"
          style={{
            background: 'linear-gradient(115.95deg, rgba(14, 14, 18, 0.72) 10%, rgba(14, 14, 18, 0.45) 96%)',
          }}
        >
          <span className="font-semibold text-[10px] tracking-wider uppercase text-white/75">
            DIM Studio
          </span>
          <span className="font-medium text-[10px] sm:text-[11px] leading-[1.35] text-white line-clamp-2">
            {location}
          </span>
        </div>
      </div>

      {/* Review Content */}
      <div className="relative z-10 flex-1 min-w-0 flex flex-col justify-between gap-[14px]">
        <div className="flex flex-col gap-[10px]">
          <div className="flex items-center gap-[8px]">
            <div className="flex items-center gap-[3px]">
              {[1, 2, 3, 4, 5].map((starIdx) => (
                <Star
                  key={'star-' + starIdx}
                  className={
                    'w-[16px] h-[16px] ' +
                    (starIdx <= data.starCount
                      ? 'fill-[#FFA120] text-[#FFA120]'
                      : 'fill-white/20 text-transparent')
                  }
                />
              ))}
            </div>
            <span className="font-bold text-[15px] leading-[22px] text-[#F5F5F4]">{data.rating}</span>
          </div>
          <p
            className="font-normal text-[#F5F5F4] break-words"
            style={{
              fontSize: isKa ? 'clamp(12.5px, 1.08vw, 14.5px)' : 'clamp(13.5px, 1.15vw, 15.5px)',
              lineHeight: isKa ? 1.56 : 1.5,
            }}
          >
            {quote}
          </p>
        </div>

        <div className="flex items-center gap-[12px] shrink-0">
          <img
            src={data.avatar}
            alt={name}
            className="w-[44px] h-[44px] sm:w-[48px] sm:h-[48px] rounded-full object-cover object-top border border-white/15 shrink-0"
            style={{ objectPosition: data.avatarPosition }}
            loading="lazy"
            decoding="async"
          />
          <div className="flex flex-col justify-center gap-[2px] min-w-0">
            <h4
              className="font-semibold text-[#F5F5F4] truncate"
              style={{
                fontSize: isKa ? '14px' : '15px',
                lineHeight: 1.35,
              }}
            >
              {name}
            </h4>
            <p
              className="font-normal text-[#D7DBDA] truncate"
              style={{
                fontSize: isKa ? '12px' : '13px',
                lineHeight: 1.35,
              }}
            >
              {location}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials({ className }: { className?: string }) {
  const { lang } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: false, amount: 0.1 });
  const [activeCardId, setActiveCardId] = useState<string>('r-9');
  const isKa = lang === 'ka';

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className={
        'relative z-10 w-full py-[80px] sm:py-[100px] lg:py-[120px] flex flex-col items-center select-none overflow-hidden ' +
        (className || '')
      }
      style={{ backgroundColor: '#080B0B', fontFamily: 'var(--font-active)' }}
    >
      <style>{
        '@keyframes marqueeLeft { 0% { transform: translateX(0%); } 100% { transform: translateX(-50%); } } @keyframes marqueeRight { 0% { transform: translateX(-50%); } 100% { transform: translateX(0%); } } .animate-marquee-left { animation: marqueeLeft 72s linear infinite; } .animate-marquee-right { animation: marqueeRight 76s linear infinite; } .animate-marquee-left-alt { animation: marqueeLeft 66s linear infinite; }'
      }</style>

      <div className="w-full flex flex-col items-center gap-[48px] sm:gap-[64px]">
        <div className="w-full max-w-[1040px] px-6 flex flex-col items-center gap-[28px] text-center">
          {/* 5 overlapping wedding couple avatars from real DIM Studio gallery */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 24, filter: 'blur(8px)' }}
            animate={
              isInView
                ? { opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }
                : { opacity: 0, scale: 0.85, y: 24, filter: 'blur(8px)' }
            }
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as const }}
            className="flex items-center justify-center -space-x-[13px]"
          >
            {TOP_AVATARS.map((av, i) => (
              <motion.div
                key={'top-av-' + i}
                whileHover={{ scale: 1.14, zIndex: 30 }}
                transition={{ type: 'spring' as const, stiffness: 400, damping: 25 }}
                className="relative w-[58px] h-[58px] sm:w-[74px] sm:h-[74px] lg:w-[82px] lg:h-[82px] rounded-full border-[3px] border-[#080B0B] overflow-hidden bg-[#23232A] cursor-pointer shadow-lg"
              >
                <img
                  src={av.src}
                  alt={isKa ? av.altKa : av.altEn}
                  className="w-full h-full object-cover object-top"
                  style={{ objectPosition: av.pos }}
                  loading="lazy"
                  decoding="async"
                />
              </motion.div>
            ))}
          </motion.div>

          <div className="flex flex-col items-center gap-[16px] max-w-[980px]">
            <motion.h2
              key={`testimonials-h-${lang}`}
              initial={{ opacity: 0, y: 32, filter: 'blur(8px)' }}
              animate={
                isInView
                  ? { opacity: 1, y: 0, filter: 'blur(0px)' }
                  : { opacity: 0, y: 32, filter: 'blur(8px)' }
              }
              transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] as const }}
              className="dim-text-safe font-semibold tracking-[-0.015em] text-[#F5F5F4]"
              style={{
                fontSize: isKa ? 'clamp(26px, 3.8vw, 48px)' : 'clamp(32px, 4.5vw, 56px)',
                lineHeight: isKa ? 1.28 : 1.16,
              }}
            >
              {isKa ? (
                <>
                  გვენდობა{' '}
                  <span
                    className="italic font-bold inline-block"
                    style={{
                      background: 'linear-gradient(96.61deg, #DD429D 0%, #B14AF4 50%, #485DFA 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    300-ზე მეტი
                  </span>{' '}
                  ბედნიერი წყვილი მთელი საქართველოდან
                </>
              ) : (
                <>
                  Trusted by Over{' '}
                  <span
                    className="italic font-bold inline-block"
                    style={{
                      background: 'linear-gradient(96.61deg, #DD429D 0%, #B14AF4 50%, #485DFA 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    300+
                  </span>{' '}
                  Happy Couples Across Georgia
                </>
              )}
            </motion.h2>

            <motion.p
              key={`testimonials-p-${lang}`}
              initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
              animate={
                isInView
                  ? { opacity: 1, y: 0, filter: 'blur(0px)' }
                  : { opacity: 0, y: 20, filter: 'blur(6px)' }
              }
              transition={{ duration: 0.75, delay: 0.16, ease: [0.16, 1, 0.3, 1] as const }}
              className="font-normal text-[#DADAE7]"
              style={{
                fontSize: isKa ? 'clamp(15px, 1.8vw, 20px)' : 'clamp(16px, 1.9vw, 22px)',
                lineHeight: isKa ? 1.55 : 1.45,
              }}
            >
              {isKa
                ? 'დაგეხმარებით ბედნიერი სამუდამო მოგონებების შექმნაში'
                : 'We help you create happy, lasting memories forever.'}
            </motion.p>
          </div>
        </div>

        {/* 3 Alternating Marquee Rows featuring all 20 unique Georgian wedding reviews */}
        <motion.div
          initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
          animate={
            isInView
              ? { opacity: 1, y: 0, filter: 'blur(0px)' }
              : { opacity: 0, y: 40, filter: 'blur(10px)' }
          }
          transition={{ duration: 0.85, delay: 0.24, ease: [0.16, 1, 0.3, 1] as const }}
          className="relative w-full flex flex-col items-center gap-[22px] sm:gap-[24px] overflow-hidden"
        >
          <div
            className="absolute left-0 top-0 bottom-0 w-[36px] sm:w-[96px] lg:w-[140px] z-20 pointer-events-none"
            style={{
              background: 'linear-gradient(90deg, #080B0B 0%, rgba(9, 10, 10, 0.9) 30%, rgba(9, 10, 10, 0) 100%)',
            }}
          />
          <div
            className="absolute right-0 top-0 bottom-0 w-[36px] sm:w-[96px] lg:w-[140px] z-20 pointer-events-none"
            style={{
              background: 'linear-gradient(270deg, #080B0B 0%, rgba(9, 10, 10, 0.9) 30%, rgba(9, 10, 10, 0) 100%)',
            }}
          />

          <div className="w-full flex overflow-hidden">
            <div className="flex gap-[20px] sm:gap-[24px] shrink-0 animate-marquee-left hover:[animation-play-state:paused]">
              {[...ROW_1_CARDS, ...ROW_1_CARDS].map((card, idx) => (
                <TestimonialCard
                  key={'r1-' + card.id + '-' + idx}
                  data={card}
                  lang={lang}
                  isActive={activeCardId === card.id}
                  onActivate={() => setActiveCardId(card.id)}
                />
              ))}
            </div>
          </div>

          <div className="w-full flex overflow-hidden">
            <div className="flex gap-[20px] sm:gap-[24px] shrink-0 animate-marquee-right hover:[animation-play-state:paused]">
              {[...ROW_2_CARDS, ...ROW_2_CARDS].map((card, idx) => (
                <TestimonialCard
                  key={'r2-' + card.id + '-' + idx}
                  data={card}
                  lang={lang}
                  isActive={activeCardId === card.id}
                  onActivate={() => setActiveCardId(card.id)}
                />
              ))}
            </div>
          </div>

          <div className="w-full flex overflow-hidden">
            <div className="flex gap-[20px] sm:gap-[24px] shrink-0 animate-marquee-left-alt hover:[animation-play-state:paused]">
              {[...ROW_3_CARDS, ...ROW_3_CARDS].map((card, idx) => (
                <TestimonialCard
                  key={'r3-' + card.id + '-' + idx}
                  data={card}
                  lang={lang}
                  isActive={activeCardId === card.id}
                  onActivate={() => setActiveCardId(card.id)}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}