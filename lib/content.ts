export interface ContentLink {
  label: string;
  url: string;
}

export interface ContentSlide {
  id: string;
  title?: string;
  quote?: string;
  paragraphs: string[];
  bullets?: string[];
  links?: ContentLink[];
}

export const contentSlides: ContentSlide[] = [
  {
    id: "home",
    paragraphs: [
      "Hi I'm xanshiii,",
      "I own this website lol",
    ],
  },
  {
    id: "about",
    title: "Interests",
    paragraphs: [
      "",
    ],
    bullets: [
      "Computers",
      "Knives//Balisongs",
      "Keyboards",
      "Gayming",
      "Gwaaa :33",
      "Fragmovies",
      "Piracy",
      "calling girls mommy",
      "de_nuke"
    ],
  },
  {
    id: "games",
    title: "Games",
    paragraphs: [
      "",
    ],
    bullets: [
      "CS S/GO/2",
      "Osu",
      "Half-Life 1/2/x",
      "Portal 1/2",
      "FPS Chess lmao",
      "Geometry Dash",
      "Left 4 Dead 1/2",
      "Momentum Mod Bhop/KZ",
    ],
    links: [
      { label: "Steam", url: "https://steamcommunity.com/id/Xanshiii/" }
    ],
  },
  {
    id: "future",
    quote: "Please imagine me doing whatever makes you the most happy, and I'm probably doing it :)",
    paragraphs: [
      "",
    ],
  },
];
