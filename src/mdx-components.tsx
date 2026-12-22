import type { MDXComponents } from "mdx/types";

/** Required by @next/mdx. Case-study components are registered in Step 6. */
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return { ...components };
}
