import { media } from "./media";
export const goals = [
  [
    "Build muscle",
    "Build muscle",
    "Which muscle groups would you like to work on first?",
    media.strength,
  ],
  [
    "Get stronger",
    "Improve strength",
    "Pick one movement you want to feel stronger in. Bring it up on your first visit.",
    media.equipment,
  ],
  [
    "Improve fitness",
    "Improve general fitness",
    "Think of a daily activity you’d like to find easier, from taking the stairs to a longer walk.",
    media.cardio,
  ],
  [
    "Lose weight",
    "Lose weight",
    "Start by thinking about how often you can make time for a session.",
    media.coaching,
  ],
  [
    "Get started",
    "I’m just getting started",
    "Ask what to bring and what to expect on day one.",
    media.entrance,
  ],
] as const;
export const links = [
  ["gym", "The Gym"],
  ["training", "Training"],
  ["experience", "Experience"],
  ["visit", "Visit"],
];
export const gallery = [
  media.gallery01,
  media.interior,
  media.gallery02,
  media.gallery03,
  media.gallery04,
  media.gallery05,
];
