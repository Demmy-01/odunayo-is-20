// Birthday messages for Odunayo, taken from the "Words for Odunayo" magazine pages.
// photo: path to the friend's picture in /public/photos. Friends without one get a text-only layout.
// voiceNote: add a path such as "/voices/daniella.mp3" if that friend sends one.

export type FriendMessage = {
  name: string;
  photo: string | null;
  voiceNote: string | null;
  message: string;
};

export const friendMessages: FriendMessage[] = [
  {
    name: "Daniella",
    photo: "/photos/gallery/wanda-and-daniella.webp",
    voiceNote: null,
    message: `Happy birthday, Frog Voice! I thought of so many ways to start this message, and most of them were insults. Happy birthday, my bestest friend. I'm wishing you the best year ever and so much happiness and joy. I couldn't think of anyone more deserving of all the good things life has to offer than you, my sweet girl. When I think back to all the times we've had together (all the laughs, disagreements, tears, ups and downs), I honestly can't believe how much time has gone by. It feels like just yesterday we were in Mr. Tosin's class in that razz school, where I met the most self-assured, confident, firmly grounded, opinionated young girl that I grew to love. Since then, we've planned and failed to start an empire (DMW), struggled through exams and crazy experiences, and dragged ourselves up and down. People literally started saying '5&6' and 'Coke and Fanta.' I don't know if you remember when someone asked if we were sisters. I have cherished all these times with you and wouldn't trade them for anything in the world (except probably a plate of amala). With all the free will I have, I choose you to be my best friend, and I always will. There's so much about you that I admire, and sometimes even envy: your intentionality, your push for more in life, your ambition, your empathy, and your immense love and attention for the people you care about, my baby. This year, we had a lot of space, and even then, I thought about you almost all the time. People asked why I was crying and saying I missed you, as if you were my babe or I was in love with you, but they don't know how far and how deep this goes for me. YES, I AM IN LOVE WITH YOU!! And I hope to remain in love with you till my last breath. I promise not to let any fight we ever have last that long again, to pay more attention to you and your feelings, to make you happy, and to try to understand where you're coming from. I know you will probably read this and be like, 'Does this one want to propose to me?' because your head is not correct. I know you'll look at this magazine and probably cry. And yes, cry, because this is coming from the bottom of my heart. If you no cry, na to wipe you. Well... with everything said, I wish you the best year yet. I pray that your business grows tremendously. I pray that the love and light in your heart never die. I pray that your voice and opinions never get overshadowed, and that you are still the brightest in any room you enter. I pray that all you wish to achieve comes sooner, and that the favour and grace of the Lord forever abide with you. HAPPY BIRTHDAY, WANDA ODUNAYO OSAMUDIAMEN JULIUS!`,
  },
  {
    name: "Excel",
    photo: "/photos/gallery/wanda-and-excel.webp",
    voiceNote: null,
    message: `Happy birthday Wanda........that should be enough right, but I find myself thinking deeply about what to write. You fascinate me in ways that make me question my own sanity, leaving me to wonder how I even became friends with you, and also in ways that make me proud that we're friends. You don't try to fit into any space or seek unnecessary acknowledgement, you create your own space and eventually those around you see your worth and give you your accolades. You intentionally build yourself and not the version people assume of you. You are a great person with a lot of loose nuts in your head, which makes you daring and bold enough to own spaces and rooms people are scared to own. I applaud you for your strength, but I also see the young lady trying to navigate life while still battling demons of her own. I'm happy you found the love that you deserve and I'm happy you're happy. Welcome to a new dispensation Osemudiame. May this be the year of your full bloom and adornment with stacks of Swarovski pieces. And with your birthday we sign off for the year 2026!!!!!!!!!`,
  },
  {
    name: "Nifemi Olalere",
    photo: "/photos/gallery/wanda-and-nifemi.webp",
    voiceNote: null,
    message: `Happy birthday baby Wanda. I wish you long life and prosperity, I pray the Lord orders your footsteps and is a light unto your path. I pray as you clock this new age the Lord will open great doors and opportunities. Today is all about you, and I want to take a moment to let you know just how much you mean to me. From the moment we met, I knew there was something special about our bond. We've shared countless memories, laughter, tears, and I wouldn't trade those moments for anything in the world. You have a heart of gold, and your kindness and compassion inspire me every day. You are the epitome of strength and resilience. I've watched you overcome challenges with grace and determination, and it's truly awe-inspiring. Thank you for the English lessons, God will not allow your children to be illiterates. On this special day, I wish you all the happiness, love, and success that your heart desires. May your dreams come true and may this year be filled with beautiful moments and wonderful surprises. You deserve nothing but the best, my dear friend. Thank you for being the incredible person that you are. Thank you for your unwavering friendship and your listening ear. You bring so much joy and positivity into my life, and I am beyond lucky to call you my friend. Here's to another year of adventures, laughter, and unforgettable memories together. Happy birthday, my beautiful friend! I love you to the moon and back.`,
  },
  {
    name: "Elizabeth",
    photo: "/photos/gallery/wanda-and-elizabeth.webp",
    voiceNote: null,
    message: `Happy 20th birthday, girl! It's so crazy to think that four years ago, you were just the girl I shared a room with when I first got to Redeemer's, and now you're one of my closest friends. I'm genuinely grateful that my first roommate turned into someone I get to call a friend. One thing I've always admired about you is your optimism, ambition and that natural boss lady energy you carry. You're so business-minded, and I genuinely have no doubt that you're going to become somebody great in life. I can't wait to see all the amazing things you'll achieve. Thank you for being someone who comes through, whether it's with genuine support, care or simply showing up when it matters. I hope you receive the same love and kindness you constantly give to others. Here's to a new decade of bigger dreams, answered prayers, financial abundance and beautiful experiences. Never stop being the ambitious, optimistic girl that you are. Happy birthday, future billionaire! Love you!`,
  },
  {
    name: "Esther Amao",
    photo: "/photos/gallery/wanda-and-esther.webp",
    voiceNote: null,
    message: `To my elegant friend, Julius Wanda Odunayo. To know you is to feel like you have a support system willing to back you up. You have FRA pro max, but you are one of my smartest friends. I'm proud of you every time and I'm rooting for you like mad. I pray that you will fulfil purpose, achieve more than your mind can imagine, and experience ease at every step. As you have decided to pick the last day of the year, may you experience 364 days (and more) of unlimited favour, access, opportunities, and plenty of money. I love you and hope you have the best birthday ever.`,
  },
  {
    name: "Zoe",
    photo: "/photos/gallery/wanda-and-zoe.webp",
    voiceNote: null,
    message: `Odun!!!! Odunayo mi, you're a thorn in my side but I can't imagine how life would have been without you. I love that you're my friend and I can't wait to see what this new year has in store for you. I still don't love you, but I wish you all God has in store for you.`,
  },
  {
    name: "Precious",
    photo: "/photos/gallery/wanda-and-precious.webp",
    voiceNote: null,
    message: `Happy birthday Wanda my love. You're such a blessing in my life and I'm so grateful for the gift of you. Thank you for always showing up, thank you for being a listening ear and thank you for being such a wonderful friend to me, also thank you for ironing my clothes all through 300 level. I've loved knowing you and having you in my life and I pray this new year brings you nothing but joy, peace, big smiles and may all the things you've been working towards be achieved, and I also pray that the Lord expands your business and increases you on every side. Have a wonderful year ahead and may this be your best year yet.`,
  },
  {
    name: "Sholape",
    photo: null,
    voiceNote: null,
    message: `Happy birthday, Wanda! Wishing you a beautiful year filled with happiness, peace, good health, endless blessings and beautiful moments. May all your heart desires come to pass. Have an amazing day!`,
  },
  {
    name: "Rokibat",
    photo: null,
    voiceNote: null,
    message: `Happy birthday to an amazing friend! My one and only Wandaja. I pray this new chapter brings you endless happiness, genuine love, success and beautiful opportunities. May Almighty God continue to guide your steps, bless everything you lay your hands on and grant you the desires of your heart. May you never lack reasons to smile, celebrate and be grateful. Here's to more life, more wins and unforgettable memories. Have the best birthday ever. I love youuu`,
  },
  {
    name: "Sabina",
    photo: "/photos/friends/sabina.webp",
    voiceNote: null,
    message: `Wandaaaa! My sweet girl! ❤️ my love!!
One of the kindest, most thoughtful and caring soul  I know. This babe will pick up my calls at 2 a.m. and still put up with my plenty wahala. 😂😂😂 Always looking out for others and always showing up.
She is also one of the hardest-working people I know, and I genuinely admire her drive and how she keeps  pushing and building. I'm so proud of you, Wanda!
I'm grateful to have met and have you in my corner. May life be as sweet to you as you are to the people around you.

Happy birthday, girl! I Love you and you know that!!❤❤❤❤`,
  },
  {
    name: "Anita",
    photo: null,
    voiceNote: null,
    message: `Happy Birthday, Wanda ❤️
My big sister, I know we fight and argue a lot but even with that you still love me and show care towards me. Thank you for being the kind of sister anyone would be lucky to have. You’ve been a friend, a confidant, and a blessing to me in more ways than you know. I’m so proud of the woman you’re becoming. I pray this new year brings you peace, good health, endless joy, and everything you’ve been quietly praying for. You deserve it all and more because you've been a really good big sister to me. You have your flaws tho but there's no perfect human on this earth.
Happy Birthday Wanda. Enjoy your day, you’ve earned it. I love you so very much ❤️`,
  },
];
