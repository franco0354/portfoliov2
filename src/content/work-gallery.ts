import type { StaticImageData } from "next/image";
import analyticsCover from "@/assets/img/analytics.png";
import messengerCover from "@/assets/img/messenger.png";
import pinoyCodeXCover from "@/assets/img/work/pinoy-code-x-cover.webp";
import reboluzyonCover from "@/assets/img/work/reboluzyon-cover.webp";
import reboluzyonDossier from "@/assets/img/work/reboluzyon-dossier.webp";
import reboluzyonFil from "@/assets/img/work/reboluzyon-fil.webp";
import reboluzyonModes from "@/assets/img/work/reboluzyon-modes.webp";
import reboluzyonSystems from "@/assets/img/work/reboluzyon-systems.webp";

export type WorkMedia = {
  src: StaticImageData;
  alt: string;
  caption: string;
};

/** Full multi-slide galleries, imported only by `/work/[slug]` so extra
 *  screenshots and blur placeholders never enter the homepage bundle. */
export const workGalleries: Record<string, WorkMedia[]> = {
  "enrolla-analytics": [
    {
      src: analyticsCover,
      alt: "Enrolla Analytics passwordless email-code authentication portal",
      caption:
        "Passwordless email-code authentication scoped to verified college tenants via Supabase and Resend.",
    },
  ],
  reboluzyon: [
    {
      src: reboluzyonCover,
      alt: "ReboluZyon hero section in English",
      caption: "Bilingual landing view with instant FIL/EN switching and direct Windows download.",
    },
    {
      src: reboluzyonFil,
      alt: "ReboluZyon hero section in Filipino",
      caption: "Filipino localization written specifically for the game's Manila 2036 setting.",
    },
    {
      src: reboluzyonDossier,
      alt: "Classified lore dossier for Proyekto Bigas",
      caption: "Interactive lore dossier introducing the 2036 outbreak narrative and characters.",
    },
    {
      src: reboluzyonModes,
      alt: "Wave Survival and Battle Royale game modes",
      caption: "Breakdown of Wave Survival and Battle Royale modes tied to Unity 6 C# managers.",
    },
    {
      src: reboluzyonSystems,
      alt: "Core gameplay systems grid",
      caption: "Core combat, loot spawner, ambush zones and tactical minimap architecture.",
    },
  ],
  "pinoy-code-x": [
    {
      src: pinoyCodeXCover,
      alt: "Pinoy Code X authentication and resource directory overview",
      caption:
        "Split authentication entry with Email, Google and Facebook OAuth alongside categorized resource counts.",
    },
  ],
  "messenger-app": [
    {
      src: messengerCover,
      alt: "Messenger App sign-in screen with multi-provider authentication",
      caption: "Multi-provider Firebase authentication gating live Firestore message threads.",
    },
  ],
};
