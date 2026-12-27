/**
 * Documented architecture modules and layers for each case study.
 * Strictly grounded in `src/content/work/*.mdx` — literal filenames are used
 * only where explicitly named in MDX (e.g. `weatherService.js`, `taskReducer.ts`,
 * `dateParser.ts`).
 */

export type StructureFileNode = {
  name: string;
  meta?: string;
};

export type StructureFolderNode = {
  id: string;
  name: string;
  meta?: string;
  files: StructureFileNode[];
};

export type ProjectStructureData = {
  label: string;
  defaultOpen: string[];
  folders: StructureFolderNode[];
};

export const workStructures: Record<string, ProjectStructureData> = {
  "enrolla-analytics": {
    label: "Warehouse → Tenant UI",
    defaultOpen: ["ingestion-and-modeling", "auth-and-isolation"],
    folders: [
      {
        id: "ingestion-and-modeling",
        name: "Ingestion & Modeling Layer",
        meta: "Scheduled sync · Marts",
        files: [
          { name: "Fivetran Ad Connectors", meta: "Google & Meta Ads" },
          { name: "BigQuery Raw Schemas", meta: "Synced ad payloads" },
          { name: "dbt Staging & Reporting Marts", meta: "Tenant, channel, date" },
        ],
      },
      {
        id: "auth-and-isolation",
        name: "Authentication & Tenant Isolation",
        meta: "Supabase Auth · Resend",
        files: [
          { name: "Passwordless Email-Code Auth", meta: "Resend verification" },
          { name: "Session Tenant & Role Claims", meta: "Institution roster" },
          { name: "Parameterized BigQuery Filters", meta: "Server-enforced routes" },
        ],
      },
      {
        id: "dashboard-and-state",
        name: "Dashboard State & UI",
        meta: "Next.js · Zustand",
        files: [
          { name: "Next.js Reporting Views", meta: "TypeScript · Tailwind CSS" },
          { name: "Zustand Filter Store", meta: "Date windows & pacing" },
        ],
      },
    ],
  },
  "messenger-app": {
    label: "Client ↔ API ↔ Supabase",
    defaultOpen: ["client-workspace", "api-route-handlers", "supabase-realtime-storage"],
    folders: [
      {
        id: "client-workspace",
        name: "Client Workspace",
        meta: "Next.js 15 · React 19",
        files: [
          { name: "Two-Pane Thread UI", meta: "Radix UI · Tailwind CSS v4" },
          { name: "/preview", meta: "Zero-auth simulated shell" },
          { name: "System, Light & Dark Themes", meta: "Adaptive surfaces" },
        ],
      },
      {
        id: "api-route-handlers",
        name: "Route Handlers (/api/*)",
        meta: "Zod v4 · Guards",
        files: [
          { name: "requireAuth() & requireParticipant()", meta: "Membership checks" },
          { name: "Zod v4 Validation & Rate Limits", meta: "Per-user sliding window" },
          { name: "Attachment Upload Validator", meta: "MIME + magic-byte checks" },
        ],
      },
      {
        id: "supabase-realtime-storage",
        name: "Supabase Realtime & Storage",
        meta: "Postgres · Broadcast · Presence",
        files: [
          { name: "Postgres + RLS & Changes", meta: "Messages, reactions, receipts" },
          { name: "Broadcast & Presence Channels", meta: "Typing & reconnect resync" },
          { name: "Private Attachment Storage", meta: "1-hour signed URLs" },
        ],
      },
    ],
  },
  "pinoy-code-x": {
    label: "Taxonomy & Auth Catalog",
    defaultOpen: ["resource-taxonomy", "auth-and-persistence"],
    folders: [
      {
        id: "resource-taxonomy",
        name: "Structured Resource Taxonomy",
        meta: "7 categories",
        files: [
          { name: "Design & UI Libraries", meta: "Curated catalog" },
          { name: "Code Snippets & Generators", meta: "Searchable entries" },
          { name: "Icons, AI Tools, Database & Hosting", meta: "Job-to-be-done groups" },
        ],
      },
      {
        id: "auth-and-persistence",
        name: "Authentication & Persistence",
        meta: "Next.js · Supabase",
        files: [
          { name: "Split-Screen OAuth Entry", meta: "Email, Google & Facebook" },
          { name: "Structured Resource Storage", meta: "Supabase · Tailwind CSS" },
        ],
      },
    ],
  },
  reboluzyon: {
    label: "Unity 6 Runtime + Web Portal",
    defaultOpen: ["unity-runtime-managers", "bilingual-web-portal"],
    folders: [
      {
        id: "unity-runtime-managers",
        name: "Unity 6 & C# Runtime Managers",
        meta: "Gameplay systems",
        files: [
          { name: "PlayerController & ThirdPersonCamera", meta: "Combat & movement" },
          { name: "ZombieSpawner & RoundManager", meta: "Pooled · 20 spawn points" },
          { name: "RivalSurvivorSpawner & BattleRoyaleHUD", meta: "Battle Royale AI" },
          { name: "House Loot Spawners & Ambush Zones", meta: "67 trigger zones" },
          { name: "MinimapCamera", meta: "Overhead tactical HUD" },
        ],
      },
      {
        id: "bilingual-web-portal",
        name: "Bilingual Web Dossier & Portal",
        meta: "Next.js · TypeScript",
        files: [
          { name: "FIL / EN Localization Switch", meta: "First-class bilingual copy" },
          { name: "Proyekto Bigas Lore Dossier", meta: "Mode breakdowns" },
          { name: "Windows / itch.io Download Flow", meta: "Direct build portal" },
        ],
      },
    ],
  },
  "weather-dashboard": {
    label: "Telemetry UI & Provider Pipeline",
    defaultOpen: ["editorial-telemetry-ui", "providers-and-cache"],
    folders: [
      {
        id: "editorial-telemetry-ui",
        name: "Editorial Telemetry UI",
        meta: "React 19 · Tailwind CSS",
        files: [
          { name: "Station Header & Temperature Curve", meta: "24h / 48h flat SVG" },
          { name: "10-Day Forecast & 8-Panel Grid", meta: "Wind, UV, AQI, Pressure" },
          { name: "Derived Lifestyle Guidance Cards", meta: "4 activity insights" },
        ],
      },
      {
        id: "radar-and-map",
        name: "Interactive Radar & Station Map",
        meta: "Leaflet · RainViewer",
        files: [
          { name: "Leaflet Grayscale OSM Map", meta: "Station coordinates" },
          { name: "RainViewer Radar Playback", meta: "IR canopy & wind vectors" },
        ],
      },
      {
        id: "providers-and-cache",
        name: "Provider Abstraction & Cache",
        meta: "weatherService.js",
        files: [
          { name: "weatherService.js", meta: "Open-Meteo · WeatherAPI · Demo" },
          { name: "Metric Normalization & TTL Cache", meta: "10-min TTL · localStorage" },
          { name: "Jest Unit Test Suite", meta: "Unit math, bearings, WMO" },
        ],
      },
    ],
  },
  "todo-list": {
    label: "Local-First State & Parser",
    defaultOpen: ["state-and-parsers", "workspace-and-shortcuts"],
    folders: [
      {
        id: "state-and-parsers",
        name: "Pure State & Parsers",
        meta: "React 19 · TypeScript",
        files: [
          { name: "taskReducer.ts", meta: "50-step Undo/Redo stack" },
          { name: "dateParser.ts", meta: "Dates, times & #list tags" },
        ],
      },
      {
        id: "workspace-and-shortcuts",
        name: "Workspace & Keyboard Control",
        meta: "Shortcuts · Drag & Drop",
        files: [
          { name: "Views & Inline Subtask Depth", meta: "Today, Upcoming, All, Done" },
          { name: "Keyboard Shortcuts & Reordering", meta: "N, /, J/K, Alt + ↑/↓, ?" },
        ],
      },
      {
        id: "persistence-and-tests",
        name: "Persistence & Test Suite",
        meta: "Vite 6 · Vitest",
        files: [
          { name: "localStorage + JSON Export/Import", meta: "Quota-error recovery" },
          { name: "Paper-and-Ink Themes", meta: "Auto, Light & Dark tokens" },
          { name: "Vitest & Testing Library Suite", meta: "Parser & reducer tests" },
        ],
      },
    ],
  },
};
