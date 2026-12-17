import heroPortrait from "../assets/photos/hero-portrait-cutout.webp";
import skillsPortrait from "../assets/photos/skills-portrait-new.webp";
import quotePortrait from "../assets/photos/quote-portrait.webp";
import workspacePortrait from "../assets/photos/workspace-portrait.webp";

import srinathonCert from "../assets/hackathons/srinathon-certificate.webp";
import srinathonPrizes from "../assets/hackathons/srinathon-prize-envelopes.webp";

import aiDocImg from "../assets/projects/AI-Doc.webp";
import liveConnectImg from "../assets/projects/liveconnect-thumbnail.webp";
import crowdFundingImg from "../assets/projects/crowd-funding-thumbnail.webp";
import collegeCompassImg from "../assets/projects/college-compass-thumbnail.webp";
import nextGenHireImg from "../assets/projects/next-gen-hire-thumbnail.webp";
import serviceHubImg from "../assets/projects/service-hub-thumbnail.webp";
import inventoryImg from "../assets/projects/inventory-pic.webp";
import realEstateImg from "../assets/projects/RealEstate.webp";
import botTradingImg from "../assets/projects/Bot-Trading.webp";

import * as data from "./publicData.js";
export * from "./publicData.js";
const assets = {
  heroPortrait,
  skillsPortrait,
  quotePortrait,
  workspacePortrait,
  srinathonCert,
  srinathonPrizes,
  aiDocImg,
  liveConnectImg,
  crowdFundingImg,
  collegeCompassImg,
  nextGenHireImg,
  serviceHubImg,
  inventoryImg,
  realEstateImg,
  botTradingImg,
};
function illustrated(record) {
  return Object.fromEntries(
    Object.entries(record).map(([k, v]) => [
      k,
      typeof v === "string" && Object.hasOwn(assets, v) ? assets[v] : v,
    ]),
  );
}
export const HERO_DATA = illustrated(data.HERO_DATA),
  ABOUT_DATA = illustrated(data.ABOUT_DATA),
  FEATURED_PROJECT = illustrated(data.FEATURED_PROJECT),
  PROJECTS_LIST = data.PROJECTS_LIST.map(illustrated);
const { flagshipEvent } = data.HACKATHONS_DATA;
export const HACKATHONS_DATA = {
  ...data.HACKATHONS_DATA,
  flagshipEvent: {
    ...flagshipEvent,
    photos: flagshipEvent.photos.map(illustrated),
  },
};
