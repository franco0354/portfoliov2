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
