import analyticsLogin from "@/assets/img/analytics.png";
import messengerAuth from "@/assets/img/work/messenger-auth.webp";
import messengerCover from "@/assets/img/work/messenger-cover.webp";
import messengerDetails from "@/assets/img/work/messenger-details.webp";
import messengerLight from "@/assets/img/work/messenger-light.webp";
import pinoyCodeXCover from "@/assets/img/work/pinoy-code-x-cover.webp";
import reboluzyonCover from "@/assets/img/work/reboluzyon-cover.webp";
import reboluzyonDossier from "@/assets/img/work/reboluzyon-dossier.webp";
import reboluzyonFil from "@/assets/img/work/reboluzyon-fil.webp";
import reboluzyonModes from "@/assets/img/work/reboluzyon-modes.webp";
import reboluzyonSystems from "@/assets/img/work/reboluzyon-systems.webp";
import todoListCover from "@/assets/img/work/todo-list-cover.webp";
import todoListFilters from "@/assets/img/work/todo-list-filters.webp";
import todoListLight from "@/assets/img/work/todo-list-light.webp";
import todoListShortcuts from "@/assets/img/work/todo-list-shortcuts.webp";
import weatherCover from "@/assets/img/work/weather-cover.webp";
import weatherLight from "@/assets/img/work/weather-light.webp";
import weatherRadar from "@/assets/img/work/weather-radar.webp";
import weatherTelemetry from "@/assets/img/work/weather-telemetry.webp";
import type { WorkMedia } from "@/content/work";

export type { WorkMedia } from "@/content/work";

/** Full multi-slide galleries, imported only by `/work/[slug]` so extra
 *  screenshots and blur placeholders never enter the homepage bundle.
 *  Ordering convention: strongest product screen first, auth/login screens last. */
export const workGalleries: Record<string, WorkMedia[]> = {
  "enrolla-analytics": [
    // TODO(franco): add screenshot — prepend anonymized campaign pacing & spend dashboard here
    // TODO(franco): add screenshot — prepend anonymized Google & Meta Ads reporting table here
    {
      src: analyticsLogin,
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
    // TODO(franco): add screenshot — replace `pinoyCodeXCover` (shows '0' counts) with populated directory + filtered category screenshots
    {
      src: pinoyCodeXCover,
      alt: "Pinoy Code X authentication and resource directory overview",
      caption:
        "Split authentication entry with Email, Google and Facebook OAuth alongside categorized resource directory.",
    },
  ],
  "messenger-app": [
    {
      src: messengerCover,
      alt: "Messenger App dark two-pane workspace with active thread, attachments and voice note player",
      caption:
        "Two-pane dark workspace showcasing pinned and unread conversations, media and PDF cards, inline replies, emoji reactions and voice notes.",
    },
    {
      src: messengerLight,
      alt: "Messenger App light mode workspace with frosted-glass composer",
      caption:
        "Adaptive light theme with WCAG AA indigo bubbles (#4862FA), read receipts and frosted-glass composer.",
    },
    {
      src: messengerDetails,
      alt: "Messenger App conversation details modal over blurred workspace",
      caption:
        "Conversation details overlay exposing pin, mute, archive and delete controls backed by authenticated Route Handlers.",
    },
    // TODO(franco): add screenshot — insert mobile viewport (~390px) active chat thread here (before login screen)
    {
      src: messengerAuth,
      alt: "Messenger App landing page with live thread showcase and multi-provider sign-in card",
      caption:
        "Split-screen landing view pairing an interactive thread preview with Email, Google and Facebook OAuth sign-in.",
    },
  ],
  "weather-dashboard": [
    {
      src: weatherCover,
      alt: "Atmos Weather Dashboard dark mode hero card and 24-hour SVG temperature curve",
      caption:
        "Asymmetric station header with saved cities bar, monochrome QWeather glyph and a flat 1.5px SVG hourly temperature curve.",
    },
    {
      src: weatherTelemetry,
      alt: "Atmos 10-day forecast beside the 8-cell atmospheric telemetry grid",
      caption:
        "Expandable 10-day range bars paired with an 8-cell telemetry grid covering Wind, UV, US EPA AQI, Humidity, Solar Arc, Precipitation, Pressure and Cloud Deck.",
    },
    {
      src: weatherRadar,
      alt: "Atmos lifestyle guidance cards above the interactive Leaflet and RainViewer radar map",
      caption:
        "Derived lifestyle guidance cards above a collapsible Leaflet map with RainViewer radar playback and grayscale OpenStreetMap tiles.",
    },
    {
      src: weatherLight,
      alt: "Atmos Weather Dashboard light mode switched to Fahrenheit units",
      caption:
        "Swiss hairline light theme switched to °F with zero API refetches via canonical internal metric storage.",
    },
  ],
  "todo-list": [
    {
      src: todoListCover,
      alt: "Folio Todo List dark mode Today workspace with expanded task card and subtasks",
      caption:
        "Warm paper-and-ink dark workspace showing Overdue and Today groups, custom lists sidebar and an inline expanded task with notes and subtasks.",
    },
    {
      src: todoListLight,
      alt: "Folio Todo List light paper-and-ink Today view",
      caption:
        "Light mode Today view designed with terracotta active accents, tabular due dates and zero-clutter hairline task rows.",
    },
    {
      src: todoListFilters,
      alt: "Folio Todo List with active due-date filter pills and search bar",
      caption:
        "Instant search (/) and due-date filter bar spanning All, Overdue, Due today, Scheduled and No date views.",
    },
    {
      src: todoListShortcuts,
      alt: "Folio Todo List keyboard shortcuts modal overlay",
      caption:
        "Keyboard-first shortcuts overlay (?) mapping navigation, inline editing, task reordering, view switching and 50-step undo/redo.",
    },
  ],
};
