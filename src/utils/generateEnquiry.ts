import { business as b } from "../config/business";
import { goals } from "../config/content";
export const options = [
  goals.map((g) => g[1]),
  ["Beginner", "Intermediate", "Advanced"],
  ["Morning", "Evening", "Flexible"],
];
export function generate([g, e, t]: number[], lang: number) {
  if (lang === 1)
    return `నమస్తే స్కై జిమ్,

నేను మీ జిమ్‌లో చేరాలని అనుకుంటున్నాను.
నా లక్ష్యం ${["కండరాలను పెంచుకోవడం", "బలం పెంచుకోవడం", "ఫిట్‌నెస్ మెరుగుపరచుకోవడం", "బరువు తగ్గడం", "వ్యాయామం మొదలుపెట్టడం"][g]}.
నేను ${["ప్రారంభ", "మధ్యస్థ", "ఉన్నత"][e]} స్థాయిలో ఉన్నాను.
${["ఉదయం వ్యాయామం చేయాలనుకుంటున్నాను.", "సాయంత్రం వ్యాయామం చేయాలనుకుంటున్నాను.", "నాకు ఏ సమయమైనా అనుకూలమే."][t]}

మెంబర్‌షిప్ ఫీజులు, సమయాలు మరియు ట్రైనింగ్ వివరాలు తెలియజేయగలరా?

ధన్యవాదాలు.`;
  if (lang === 2)
    return `Namaste ${b.businessName},

Nenu mee gym lo join avvalani anukuntunnanu.
Naa lakshyam ${["muscle build cheyadam", "balam penchukovadam", "fitness meruguparachukovadam", "baruvu taggadam", "workouts modalu pettadam"][g]}.
Nenu ${options[1][e].toLowerCase()} level lo unnanu.
${["Morning workout ki interest undi.", "Evening workout ki interest undi.", "Naaku ye samayamaina parvaledu."][t]}

Membership fees, timings and training details cheppagalara?

Thank you.`;
  return `Hi ${b.businessName},

I’m interested in joining your gym.
I’d like to ${g === 4 ? "get started" : options[0][g].toLowerCase()}.
My experience level is ${options[1][e].toLowerCase()}.
${["I prefer morning workouts.", "I prefer evening workouts.", "My schedule is flexible."][t]}

Please share your membership fees, available timings and training options.

Thank you.`;
}
