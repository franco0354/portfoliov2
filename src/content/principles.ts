export type Principle = {
  index: string;
  title: string;
  body: string;
};

export const principles: Principle[] = [
  {
    index: "01",
    title: "Readable by default",
    body: "Descriptive naming, small focused functions and early returns keep complex logic scannable for the next engineer who opens the file.",
  },
  {
    index: "02",
    title: "Modular and consistent",
    body: "Shared patterns become composable UI and data modules, with strict TypeScript and formatting rules enforcing codebase uniformity.",
  },
  {
    index: "03",
    title: "Intent over noise",
    body: "Code shows what happens; comments explain why — capturing trade-offs, invariants and tenant boundaries so refactors stay safe.",
  },
  {
    index: "04",
    title: "Production guardrails",
    body: "Feature-based structure, strict linting, type safety and deliberate profiling catch regressions long before deployment.",
  },
];

export type LabItem = {
  index: string;
  title: string;
  year: string;
  stack: string[];
  note: string;
  live?: string;
  github?: string;
};

export const labItems: LabItem[] = [
  {
    index: "01",
    title: "Weather Dashboard",
    year: "2024",
    stack: ["Next.js", "Tailwind CSS", "WeatherAPI"],
    note: "Global weather tracker showing live temperatures, daily ranges, sunrise and sunset times, wind metrics, coordinates and lunar phases.",
    live: "https://franco-weather.vercel.app/",
    github: "https://github.com/akatsuki0354/weather",
  },
  {
    index: "02",
    title: "Todo List",
    year: "2024",
    stack: ["Next.js", "Firebase", "Tailwind CSS"],
    note: "Minimal task manager with instant creation, completion tracking, inline editing and Firebase persistence.",
    live: "https://todo-app2-bice.vercel.app/",
    github: "https://github.com/akatsuki0354/todo-app2",
  },
  {
    index: "03",
    title: "QR-A2 Mobile Scanner",
    year: "2024",
    stack: ["Android", "Firebase"],
    note: "Lightweight Android QR scanner engineered to decode student and contact records on the fly and pass results to native share flows.",
  },
];
