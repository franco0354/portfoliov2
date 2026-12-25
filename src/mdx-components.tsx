import type { MDXComponents } from "mdx/types";
import {
  CaseSection,
  Decision,
  DecisionList,
  EnrollaPipelineDiagram,
  MessengerRealtimeDiagram,
  OutcomeList,
  ReboluzyonSystemsDiagram,
} from "@/components/case-study/mdx-blocks";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    CaseSection,
    DecisionList,
    Decision,
    OutcomeList,
    EnrollaPipelineDiagram,
    MessengerRealtimeDiagram,
    ReboluzyonSystemsDiagram,
    p: (props) => <p className="max-w-[65ch] text-base leading-relaxed text-muted" {...props} />,
    strong: (props) => <strong className="font-medium text-fg" {...props} />,
    h3: (props) => <h3 className="pt-2 font-display text-lead font-medium text-fg" {...props} />,
    ul: (props) => (
      <ul
        className="max-w-[65ch] list-disc space-y-2.5 pl-5 text-base text-muted marker:text-accent-ink"
        {...props}
      />
    ),
    ol: (props) => (
      <ol
        className="max-w-[65ch] list-decimal space-y-2.5 pl-5 text-base text-muted marker:font-mono marker:text-xs marker:text-accent-ink"
        {...props}
      />
    ),
    code: (props) => (
      <code
        className="rounded-sm border border-line bg-surface px-1.5 py-0.5 font-mono text-[0.875em] text-fg"
        {...props}
      />
    ),
    blockquote: (props) => (
      <blockquote
        className="max-w-[60ch] border-l-2 border-accent pl-5 font-display text-lead text-fg"
        {...props}
      />
    ),
    a: (props) => (
      <a
        className="text-fg underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-accent-ink"
        target={props.href?.startsWith("http") ? "_blank" : undefined}
        rel={props.href?.startsWith("http") ? "noopener noreferrer" : undefined}
        {...props}
      />
    ),
    ...components,
  };
}
