export type Slot = {
  id: string;
  title: string;
  category: string;
  aspectRatio: string;
  imageSource: string | null;
  videoSource: string | null;
  posterSource: string | null;
  altText: string;
  approved: boolean;
  objectPosition: string;
  theme: number;
  showLabel: boolean;
  className?: string;
};
function slot(
  id: string,
  title: string,
  aspectRatio: string,
  theme: number,
): Slot {
  return {
    id,
    title,
    aspectRatio,
    theme,
    category: "Sky Gym",
    imageSource: null,
    videoSource: null,
    posterSource: null,
    altText: "",
    approved: false,
    objectPosition: "center",
    showLabel: true,
  };
}
export const media = {
  story: slot("story", "Discipline", "3/4", 1),
  hero: slot("hero", "Strength", "16/9", 0),
  poster: slot("poster", "Sky", "16/9", 1),
  interior: slot("interior", "The floor", "16/9", 2),
  strength: slot("strength", "Build", "4/5", 3),
  cardio: slot("cardio", "Movement", "4/5", 4),
  coaching: slot("coaching", "Focus", "4/5", 5),
  equipment: slot("equipment", "Power", "3/2", 6),
  trainer: slot("trainer", "Discipline", "3/4", 1),
  community: slot("community", "Community", "16/9", 5),
  entrance: slot("entrance", "Kothagudem", "3/2", 2),
  gallery01: slot("gallery01", "Strength", "4/5", 1),
  gallery02: slot("gallery02", "Momentum", "16/9", 4),
  gallery03: slot("gallery03", "Discipline", "3/2", 3),
  gallery04: slot("gallery04", "Rise", "4/5", 6),
  gallery05: slot("gallery05", "Sky Gym", "16/9", 5),
};
