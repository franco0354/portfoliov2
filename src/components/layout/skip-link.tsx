export function SkipLink() {
  return (
    <a
      href="#content"
      className="fixed top-3 left-3 z-[100] -translate-y-[200%] rounded-sm bg-accent px-3 py-2 label-mono text-on-accent transition-transform duration-200 focus-visible:translate-y-0"
    >
      Skip to content
    </a>
  );
}
