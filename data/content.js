/* ============================================================================
 *  Anchor of Home — Minimalist Offline Keepsake for Papa Ramer
 *  Single source of truth for the Featured Verse & Message, Family Polaroid,
 *  5 "Read Me When..." Letters, and Nautical Symbol Meanings.
 *  All Bible verses use Public Domain KJV text.
 * ============================================================================ */

(function (global) {
  "use strict";

  global.APP_CONTENT = {
    // Bump this version whenever content or assets change so sw.js refreshes offline cache
    cacheVersion: "v2",

    appTitle: "Anchor of Home",
    dadName: "Papa Ramer",
    signoff: "Love, Pikot and Family",

    // Single cherished family Polaroid displayed in the Hero Card & Lightbox
    photo: {
      src: "./assets/photos/family-polaroid.jpg",
      alt: "Family Polaroid of Papa Ramer holding our little one together with Mom and the girls at home",
      caption: "Always anchored in our hearts — Love, Pikot and Family"
    },

    // CARD 1: Featured Bible Verse FIRST, then Enhanced Poetic Message
    featuredMessage: {
      label: "anchor of home",
      title: "In God's Perfect Time",
      verseRef: "Isaiah 60:22 (KJV)",
      verseText:
        "A little one shall become a thousand, and a small one a strong nation: I the LORD will hasten it in his time.",
      body:
        "This is a gentle reminder for us, Pa, that the Lord will make it happen in His right and perfect time. We may be struggling through this present season because of financial challenges, yet not a single prayer or quiet sacrifice is ever wasted. One day soon, we will look back on these days with deeply thankful hearts—rejoicing together as we finally harvest our hard-earned crops and savor the blessings of everything you have faithfully sown for us.",
      signoff: "Love, Pikot and Family"
    },

    // CARD 2: Strictly the 5 "Read Me When..." Letters
    readMeWhenLetters: [
      {
        id: "miss-home",
        title: "Read this when you miss home",
        subtitle: "When the ocean feels too wide between us",
        symbol: "anchor",
        salutation: "Dearest Papa Ramer,",
        paragraphs: [
          "Whenever the quiet hits hard and you find yourself longing for the noise, laughter, and warmth of home, please close your eyes for a moment and remember how deeply we miss you too. Even with miles of ocean between us, our love keeps you anchored right here beside us at every meal, every prayer, and every bedtime.",
          "Pa, we want you to always remember this: without your work and dedication, our family would not be where we are today. Landing this job is a true blessing from God, and we know that every worthwhile calling asks for real sacrifice—even the hardest sacrifice of all, spending precious time away from the people you love most.",
          "Please never think for a second that your sacrifices go unnoticed or are ever taken for granted. Every mile you sail is building a safer, brighter life for us, and every day brings you one sunrise closer to coming home into our arms."
        ],
        verse:
          "The LORD watch between me and thee, when we are absent one from another.",
        verseRef: "Genesis 31:49 (KJV)",
        signoff: "Love, Pikot and Family"
      },
      {
        id: "tired",
        title: "Read this when you are tired",
        subtitle: "After long shifts and heavy seas",
        symbol: "waves",
        salutation: "Dearest Pa,",
        paragraphs: [
          "If your body aches from long hours on deck and your eyes are heavy from another exhausting day at sea, please pause for a moment and let our love wrap around you. You carry so much on your shoulders without ever complaining, and we wish we could reach across the water just to hand you a warm meal and tell you to rest.",
          "Pikot and the whole family are so, so proud of you, Papa Ramer. It takes an extraordinary kind of courage to stand strong and keep working bravely through high waves, restless nights, and tiring days far from shore—all out of pure love for your family.",
          "You have done more than enough today, Pa. Lay down your worries for tonight, let your tired hands rest, and sleep peacefully knowing that our prayers are keeping watch over your ship until morning."
        ],
        verse:
          "Come unto me, all ye that labour and are heavy laden, and I will give you rest.",
        verseRef: "Matthew 11:28 (KJV)",
        signoff: "Love, Pikot and Family"
      },
      {
        id: "sad",
        title: "Read this when you're feeling sad",
        subtitle: "For quiet nights when your heart feels heavy",
        symbol: "lighthouse",
        salutation: "My Dearest Papa Ramer,",
        paragraphs: [
          "Even the strongest captains have nights when the sea feels lonely and the heart feels heavy—and Pa, it is completely okay to feel sad sometimes. You do not always have to hide your tears or pretend everything is easy just to be strong for us.",
          "On nights like this, please take a gentle look back at how far you have come. Think of your younger self—that little \"mini you\" who once looked at the horizon with big hopes in his eyes. If mini you could see you right now, he would be beaming with pride, amazed that you actually reached your dream and grew into the brave, selfless, deeply loving father you are today.",
          "Whenever sadness tries to dim your light, remember that you are our steady lighthouse and our greatest blessing. You are never truly alone out there; our love shines straight to wherever you are, holding you close until the heaviness passes."
        ],
        verse:
          "The LORD is nigh unto them that are of a broken heart; and saveth such as be of a contrite spirit.",
        verseRef: "Psalm 34:18 (KJV)",
        signoff: "Love, Pikot and Family"
      },
      {
        id: "happy",
        title: "Read this when you are happy",
        subtitle: "Celebrating your bright days across the sea",
        symbol: "sunrise",
        salutation: "Dearest Papa Ramer,",
        paragraphs: [
          "Knowing that you are smiling today fills our home with so much sunshine! Whether it was a calm ocean breeze, a good laugh with your crewmates, a peaceful watch under clear skies, or simply a light and joyful heart, we are cheering and celebrating right alongside you from across the ocean.",
          "You deserve every single moment of joy, laughter, and peace that comes your way, Pa. Hold onto this bright feeling and tuck it safely into your pocket for the days ahead—and remember to save all your happy stories to share with us when we talk next.",
          "Seeing you happy is one of our favorite gifts in the whole world. May God keep multiplying your good days, filling your journey with calm waters, warm sunrises, and countless reasons to smile."
        ],
        verse:
          "This is the day which the LORD hath made; we will rejoice and be glad in it.",
        verseRef: "Psalm 118:24 (KJV)",
        signoff: "Love, Pikot and Family"
      },
      {
        id: "frustrated",
        title: "Read this when you're frustrated about work",
        subtitle: "When a tough shift tests your patience",
        symbol: "compass",
        salutation: "Dearest Pa,",
        paragraphs: [
          "Take a slow, deep breath in, Pa—and let it all out. We know life aboard ship can be intensely stressful, and there are tough shifts when nothing goes smoothly, tempers run thin, or the pressure feels completely unfair. It is completely human to feel frustrated when you are giving your best in a demanding place.",
          "Whenever a rough day at work tries to shake your peace, let this letter be your compass back to what truly matters. Step back for a quiet minute, unclench your shoulders, and remember that no difficult shift, harsh word, or stressful day defines who you are.",
          "Your worth is infinitely greater than any hard day at work. To us, you are not measured by a tough shift—you are our hardworking hero, our steady protector, and our deeply loved Papa Ramer. This storm will pass, and tomorrow brings a fresh horizon."
        ],
        verse:
          "Cast thy burden upon the LORD, and he shall sustain thee: he shall never suffer the righteous to be moved.",
        verseRef: "Psalm 55:22 (KJV)",
        signoff: "Love, Pikot and Family"
      }
    ],

    // Symbol Meanings modal content
    symbolMeanings: [
      {
        id: "anchor",
        name: "Anchor",
        title: "Home & Steadfast Love",
        meaning: "No matter how far you sail, our love keeps you anchored to us."
      },
      {
        id: "waves",
        name: "Calm Waves",
        title: "Strength & Endurance",
        meaning: "Courage to stand strong through high waves and rest in God's peace."
      },
      {
        id: "lighthouse",
        name: "Lighthouse",
        title: "Hope in Dark Nights",
        meaning: "A steady light reminding you how proud we—and your younger self—are of you."
      },
      {
        id: "sunrise",
        name: "Sunrise",
        title: "Joy & Gratitude",
        meaning: "Celebrating every bright morning, good day, and smile across the ocean."
      },
      {
        id: "compass",
        name: "Compass",
        title: "True North & Worth",
        meaning: "Grounding your heart on tough shifts and reminding you of who you truly are."
      }
    ]
  };
})(typeof self !== "undefined" ? self : window);
