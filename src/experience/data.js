import {
  FEATURED_PROJECT,
  PROJECTS_LIST,
  EXPERIENCE_DATA,
  EDUCATION_DATA,
  ABOUT_DATA,
  HERO_DATA,
} from "../data/portfolioData";
export const work = [
  {
    ...FEATURED_PROJECT,
    id: "health",
    subtitle: "AI-assisted consultations and video appointments",
    category: "Healthcare · AI",
  },
  ...PROJECTS_LIST,
].map((item, i) => ({ ...item, aspect: [0, 4, 6].includes(i) ? 1.5 : 1 }));
export const chapters = [
  ["home", "Home"],
  ["about", "About"],
  ["skills", "Engineering"],
  ["projects", "Work"],
  ["experience", "Experience"],
  ["hackathons", "Awards"],
  ["contact", "Contact"],
];
export const photos = [
  HERO_DATA.portrait,
  ABOUT_DATA.workspacePhoto,
  ABOUT_DATA.skillsPhoto,
  work[0].image,
  ABOUT_DATA.quotePhoto,
];
export const journey = [
  ...EDUCATION_DATA.slice()
    .reverse()
    .map((e, i) => ({
      name: e.institution,
      role: e.degree,
      when: e.duration,
      info: [e.status],
      photo: [photos[4], photos[2]][i],
    })),
  ...EXPERIENCE_DATA.slice()
    .reverse()
    .map((e, i) => ({
      name: e.company,
      role: e.role,
      when: e.duration,
      info: e.bullets,
      photo: [work[6].image, photos[4], photos[1]][i],
    })),
];
export const fmt = (n) => String(n).padStart(2, "0");
export function jump(id, instant = false) {
  window.dispatchEvent(new CustomEvent("chapter", { detail: { id, instant } }));
}
