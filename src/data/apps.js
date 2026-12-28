import kanaIcon from '../assets/app_icon__kana_challenges__512.png';
import fabIcon from '../assets/app_icon__fab_collect__512.png';
import kanaShot1 from '../assets/kana_challenges/kana_challenges__trace.png';
import kanaShot2 from '../assets/kana_challenges/kana_challenges__home.png';
import kanaShot3 from '../assets/kana_challenges/kana_challenges__progress.png';
import kanaShot4 from '../assets/kana_challenges/kana_challenges__stats.png';
import fabShot1 from '../assets/fab_collect/fab_collect__ios_products.png';
import fabShot2 from '../assets/fab_collect/fab_collect__ios_product_cards.png';
import fabShot3 from '../assets/fab_collect/fab_collect__ios_card_details.png';
import fabShot4 from '../assets/fab_collect/fab_collect__ios_search.png';

// Each app's page, privacy policy and store listings.
// Screenshots render as labelled placeholders until an `image` (an imported
// asset) is added. `render` is the device image on the home page app card.
// `theme` (optional) gives the app's page and card their own colours.
export const APPS = {
  kana: {
    name: 'Kana Challenges',
    storeName: 'Learn Japanese: Write Hiragana',
    href: '/kana-challenges/',
    privacyHref: '/kana-challenges/privacy-policy/',
    icon: kanaIcon,
    render: kanaShot3,
    tagline: 'Write Japanese the right way,\none stroke at a time.',
    // Shown under the name, inside the page's main heading.
    headline: 'Learn to write hiragana and katakana',
    summary: 'Write Japanese the right way, one stroke at a time. Trace characters with your finger, then review them just before you forget.',
    appStore: 'https://apps.apple.com/app/id6739795837',
    googlePlay: 'https://play.google.com/store/apps/details?id=com.twosixmitch.kanachallenges&referrer=utm_source%3Dwebsite%26utm_medium%3Dreferral%26utm_campaign%3Dapp_page',
    supportForm: 'https://docs.google.com/forms/d/e/1FAIpQLSc-3mf1pKwSNg47W_R6xIxxY4bG2GBBLEc3htsAp4meOdSbfw/viewform?embedded=true',
    privacySummary: 'No accounts and no ads. The app collects usage data to help improve it.',
    featuresHeading: 'Everything you need to learn kana.',
    features: [
      {
        title: 'Writing practice',
        text: 'Trace hiragana and katakana with your finger and get instant feedback on stroke order.',
      },
      {
        title: 'Spaced repetition',
        text: "Review the characters you find hardest, right when you're about to forget them.",
      },
      {
        title: 'Mini-games',
        text: 'Short quizzes match each character to its sound, so you learn to read kana as well as write it.',
      },
      {
        title: 'Progress tracking',
        text: "Stats show how far you've come and which characters to practise next.",
      },
    ],
    screenshots: [
      { caption: 'Write each character', image: kanaShot1, alt: 'Tracing the hiragana character お (o) with a stroke order guide' },
      { caption: 'Play mini-games', image: kanaShot2, alt: 'Hiragana characters floating on the Learn screen, ready to practise' },
      { caption: 'Track your progress', image: kanaShot3, alt: 'Hiragana chart with the level reached for each character' },
      { caption: 'Build a daily streak', image: kanaShot4, alt: 'Daily streak and practice calendar in the Kana Challenges app' },
    ],
    learnHeading: 'What you learn.',
    learnIntro: 'Kana Challenges teaches the two Japanese alphabets, known together as kana. It starts from the very first character, あ, so you can begin with no Japanese at all.',
    learn: [
      { sample: 'あ い う え お', title: 'Hiragana', text: 'All 46 basic characters, used for Japanese words and grammar.' },
      { sample: 'ア イ ウ エ オ', title: 'Katakana', text: 'All 46 basic characters, used mostly for words from other languages.' },
      { sample: 'が ざ だ ば ぱ', title: 'Dakuten and handakuten', text: 'The small marks that change a sound, such as か (ka) to が (ga).' },
      { sample: 'きゃ しゅ ちょ', title: 'Combined sounds', text: 'Two characters read together, such as きゃ (kya).' },
    ],
    faqHeading: 'Common questions.',
    faq: [
      {
        question: 'Should I learn hiragana or katakana first?',
        answer: 'Most beginners start with hiragana, because it appears in almost every Japanese sentence. Katakana has the same sounds, so it is easier to pick up afterwards. In the app you can start with either one.',
      },
      {
        question: 'Does stroke order matter?',
        answer: 'Yes. Writing the strokes in the usual order helps your characters look right and makes your handwriting easier to read. The app shows you where each stroke starts and which way it goes.',
      },
      {
        question: 'Do I need to know any Japanese?',
        answer: 'No. Each character comes with its sound written in the Roman alphabet (romaji), and new rows unlock as you learn.',
      },
      {
        question: 'Is Kana Challenges free?',
        answer: 'It is free to download. The first 3 rows of hiragana and the first 3 rows of katakana are free. Premium unlocks all the other characters with a one-time purchase, not a subscription.',
      },
    ],
    // Details for search engines (schema.org MobileApplication).
    schema: { category: 'EducationalApplication', alternateName: 'Hiragana & Katakana Writing' },
  },
  fab: {
    name: 'FaB Collect',
    storeName: 'FaB Collect',
    href: '/fab-collect/',
    privacyHref: '/fab-collect/privacy-policy/',
    // Colour theme for its page and home page card (see global.css).
    theme: 'fab',
    icon: fabIcon,
    render: fabShot2,
    tagline: 'Every Flesh and Blood product and card, in your pocket.',
    summary: 'Every Flesh and Blood product and card, in your pocket. Browse each set and explore the cards inside.',
    appStore: 'https://apps.apple.com/app/id6756224739',
    googlePlay: 'https://play.google.com/store/apps/details?id=com.twosixmitch.fabcollect',
    supportForm: 'https://docs.google.com/forms/d/e/1FAIpQLSdwVo-ojXGNIeyYlbAqAktDxSednmgJOXp4WpzYOM2bMGjuxw/viewform?embedded=true',
    privacySummary: 'No accounts and no personal details. Only anonymous usage stats, used to improve the app.',
    featuresHeading: 'Your Flesh and Blood reference.',
    features: [
      {
        title: 'Browse products',
        text: "Explore every Flesh and Blood product and see what's available.",
      },
      {
        title: 'View cards',
        text: 'See all the cards inside each product and browse your collection.',
      },
      {
        title: 'Card details',
        text: 'Full card images and specifications, one tap away.',
      },
      {
        title: 'Easy navigation',
        text: 'A simple layout that gets you from product to card fast.',
      },
    ],
    screenshots: [
      { caption: 'Browse every product', image: fabShot1 },
      { caption: 'See the cards inside', image: fabShot2 },
      { caption: 'Check card details', image: fabShot3 },
      { caption: 'Search every card', image: fabShot4 },
    ],
  },
};

export const APP_LIST = [APPS.kana, APPS.fab];
