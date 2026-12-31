export const LOCATIONS = [
  { id: 'beach', name: 'Moonlight Beach', x: 0, z: 42, color: 0x6ecbff, icon: '🌙', desc: 'Soft waves & glowing sand' },
  { id: 'avesh_villa', name: "Avesh's Oceanfront Villa", x: -24, z: 36, color: 0x4b7bff, icon: '🏖️', desc: 'Modern dark-blue ocean retreat' },
  { id: 'siya_house', name: "Siya's Dream House", x: 24, z: 34, color: 0xd19cff, icon: '💜', desc: 'Silver-violet sanctuary' },
  { id: 'mansion', name: 'Our Shared Mansion', x: 0, z: 10, color: 0xffd97d, icon: '🏰', desc: 'Heart of the island' },
  { id: 'garden', name: 'Garden of Dreams', x: -16, z: 12, color: 0xff9de2, icon: '🌸', desc: 'Floating blossoms & swings' },
  { id: 'amusement', name: 'Amusement Park', x: 34, z: 8, color: 0xff7b7b, icon: '🎡', desc: 'Ferris wheel & carousel' },
  { id: 'memory_house', name: 'Memory House', x: -30, z: 4, color: 0xffd97d, icon: '💌', desc: 'Letters, timeline & gallery' },
  { id: 'gift_room', name: 'Gift Room', x: -38, z: 12, color: 0xffb3c6, icon: '🎁', desc: 'Wrapped surprises for Siya' },
  { id: 'secret_room', name: 'Secret Room', x: -46, z: -6, color: 0x8d6bff, icon: '🔐', desc: 'Hidden chamber behind the arch' },
  { id: 'lake', name: 'Moonlight Lake', x: 18, z: -8, color: 0x5ce1e6, icon: '💧', desc: 'Reflective crystal waters' },
  { id: 'music_garden', name: 'Music Garden', x: -14, z: -12, color: 0xc8a2ff, icon: '🎵', desc: 'Chimes & starlight piano' },
  { id: 'butterfly_valley', name: 'Butterfly Valley', x: 36, z: -14, color: 0xffa8e2, icon: '🦋', desc: 'Glowing wings everywhere' },
  { id: 'observatory', name: 'Observatory', x: 0, z: -32, color: 0x9ab8ff, icon: '🔭', desc: 'Stargazing & New Year sky' },
  { id: 'forest', name: 'Enchanted Forest', x: -28, z: -26, color: 0x5ee09a, icon: '🌲', desc: 'Fireflies & ancient trees' },
  { id: 'frozen', name: 'Frozen Kingdom', x: -42, z: -38, color: 0xb8f2ff, icon: '❄️', desc: 'Crystal spires & snowfall' },
  { id: 'cloud', name: 'Cloud Kingdom', x: 0, z: -50, color: 0xf4f0ff, icon: '☁️', desc: 'Floating sky terrace' },
  { id: 'royal', name: 'Royal Kingdom', x: 26, z: -36, color: 0xffd27a, icon: '👑', desc: 'Golden banners & courtyard' },
  { id: 'wonderland', name: 'Wonderland Village', x: 44, z: -28, color: 0xff8fab, icon: '🏘️', desc: 'Cozy cafes & lanterns' },
  { id: 'underwater', name: 'Underwater Kingdom', x: 0, z: 62, color: 0x2ec4b6, icon: '🌊', desc: 'Bioluminescent coral dome' },
  { id: 'cinema', name: 'Open-air Cinema', x: -18, z: 24, color: 0xff9f1c, icon: '🎬', desc: 'Movies under the stars' },
  { id: 'library', name: 'Magic Library', x: 18, z: 22, color: 0xc9a227, icon: '📚', desc: 'Floating glowing books' },
  { id: 'flower_paradise', name: 'Flower Paradise', x: 38, z: 26, color: 0xff70a6, icon: '🌺', desc: 'Endless pastel blooms' },
  { id: 'secret_garden', name: 'Secret Garden', x: -4, z: -18, color: 0x80ed99, icon: '🗝️', desc: 'Quiet hideaway with lantern tree' }
];

export const ACTIVITIES = [
  { id: 'dance', name: 'Dance Together', icon: '💃', desc: 'Spin under the lights with Avesh' },
  { id: 'stargaze', name: 'Stargazing', icon: '✨', desc: 'Teleport to Observatory & look at stars' },
  { id: 'boat', name: 'Boat Ride', icon: '⛵', desc: 'Glide across Moonlight Lake' },
  { id: 'movie', name: 'Open-air Cinema', icon: '🎬', desc: 'Watch a cozy night movie screen' },
  { id: 'ferris', name: 'Ferris Wheel', icon: '🎡', desc: 'Visit the Amusement Park wheel' },
  { id: 'picnic', name: 'Garden Picnic', icon: '🧺', desc: 'Relax in the Garden of Dreams' },
  { id: 'karaoke', name: 'Karaoke Night', icon: '🎤', desc: 'Sing at Music Garden' },
  { id: 'icecream', name: 'Ice Cream Date', icon: '🍦', desc: 'Grab sweet treats in Wonderland' },
  { id: 'flower', name: 'Pick Flowers', icon: '🌸', desc: 'Collect pastel blooms in Flower Paradise' },
  { id: 'dinner', name: 'Candlelight Dinner', icon: '🍽️', desc: 'Table for two at Our Shared Mansion' },
  { id: 'swing', name: 'Swing Together', icon: '🪑', desc: 'Quiet evening breeze in Secret Garden' },
  { id: 'fireworks', name: 'New Year Fireworks', icon: '🎆', desc: 'Light up the 2027 night sky' }
];

export const AVESH_DIALOGUES = {
  greeting: [
    {
      mood: 'Playful',
      text: "Arre Chota Don! Aa gayi? Mujhe laga aaj phir ignore karke chali jayegi.",
      choices: [
        { label: "Main ignore nahi karti!", reply: "Haan haan, bilkul! Bas kabhi kabhi 'seen' pe chhod deti ho. Chalo, ghoomne chalein?" },
        { label: "Koi naya joke sunao.", reply: "Suno: Wi-Fi aur tumhare mood mein kya common hai? Dono bina warning ke disconnect ho jaate hain!" },
        { label: "Chup raho aur dance karo.", reply: "Okay boss, Chota Don ka order hai toh mana kaise karun!", action: 'dance' }
      ]
    },
    {
      mood: 'Caring',
      text: "Oye Siya, thak gayi ho toh thoda yahan baith jao. Pure din world explore karna zaroori nahi hai.",
      choices: [
        { label: "Sweet ban rahe ho aaj?", reply: "Arey nahi, bas kabhi kabhi dimaag kaam kar jaata hai. Khush raho bas, yehi kaafi hai." },
        { label: "Fireworks chalao!", reply: "Done! Aasmaan mein thoda magic add karte hain.", action: 'fireworks' }
      ]
    },
    {
      mood: 'Nonchalant',
      text: "Main bas yahan chilling kar raha tha. Tumko laga main tumhara wait kar raha tha? ...Okay shayad thoda sa.",
      choices: [
        { label: "Bade smart ban rahe ho.", reply: "Smart toh main hoon hi, bas kabhi kabhi foolish harqatein bhi free mein mil jaati hain." },
        { label: "Chalo beach pe.", reply: "Chalo Moonlight Beach. Waves bhi tumhari tarah calm aur scary hain.", teleport: 'beach' }
      ]
    }
  ],
  newYear: {
    mood: 'Special 2027',
    text: "Happy New Year 2027, Siya! Chota Don, naye saal mein bhi main yahin hoon—jokes marne, thoda tang karne, aur har ache-bure din mein saath dene.",
    choices: [
      { label: "Thank you Avesh!", reply: "Arey thank you kaisa, abhi toh fireworks baki hain! Dekho upar!", action: 'fireworks' },
      { label: "Secret Room kahan hai?", reply: "Island ke west side pe purple arch ke paas jaao. Wahan ek chhota sa surprise hai.", teleport: 'secret_room' }
    ]
  }
};

export const DEFAULT_LETTERS = [
  {
    title: 'Welcome to Your World, Chota Don',
    body: 'I built this place so you always have a peaceful, magical corner of the internet that belongs just to us. Explore every spot—from Moonlight Beach to the Observatory.'
  },
  {
    title: 'New Year 2027 Note',
    body: 'May 2027 bring you peace, big wins, and endless reasons to smile. Even after the countdown hits zero, this island stays open forever.'
  }
];
