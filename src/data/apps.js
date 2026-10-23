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
    href: '/kana-challenges',
    privacyHref: '/kana-challenges/privacy-policy',
    icon: kanaIcon,
    render: kanaShot3,
    tagline: 'Write Japanese the right way,\none stroke at a time.',
    summary: 'Write Japanese the right way, one stroke at a time. Master every Hiragana and Katakana character.',
    appStore: 'https://apps.apple.com/us/app/hiragana-practice-katakana/id6739795837',
    googlePlay: 'https://play.google.com/store/apps/details?id=com.twosixmitch.kanachallenges',
    supportForm: 'https://docs.google.com/forms/d/e/1FAIpQLSc-3mf1pKwSNg47W_R6xIxxY4bG2GBBLEc3htsAp4meOdSbfw/viewform?embedded=true',
    privacySummary: 'No accounts and no personal details. Only anonymous usage stats, used to improve the app.',
    featuresHeading: 'Everything you need to learn kana.',
    features: [
      {
        title: 'Drawing practice',
        text: 'Draw each character with your finger and get instant feedback on stroke order and shape.',
      },
      {
        title: 'Spaced repetition',
        text: "Review the characters you find hardest, right when you're about to forget them.",
      },
      {
        title: 'Mini-games',
        text: 'Short games that keep practice fun and keep you coming back.',
      },
      {
        title: 'Progress tracking',
        text: "Stats show how far you've come and which characters to practise next.",
      },
    ],
    screenshots: [
      { caption: 'Write each character', image: kanaShot1 },
      { caption: 'Play mini-games', image: kanaShot2 },
      { caption: 'Track your progress', image: kanaShot3 },
      { caption: 'Build a daily streak', image: kanaShot4 },
    ],
  },
  fab: {
    name: 'FaB Collect',
    storeName: 'FaB Collect',
    href: '/fab-collect',
    privacyHref: '/fab-collect/privacy-policy',
    // Colour theme for its page and home page card (see global.css).
    theme: 'fab',
    icon: fabIcon,
    render: fabShot2,
    tagline: 'Every Flesh and Blood product and card, in your pocket.',
    summary: 'Every Flesh and Blood product and card, in your pocket. Browse each set and explore the cards inside.',
    appStore: 'https://apps.apple.com/us/app/fab-collect/id6756224739',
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
