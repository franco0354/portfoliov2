import type { SVGProps } from "react";

/** Hand-drawn 16px icon set: 1.5px stroke, square caps, no fills. Every icon
 *  is decorative (aria-hidden). Its control must carry the accessible name. */

type IconProps = SVGProps<SVGSVGElement>;

function Base({ children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

export function ArrowRight(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M2.5 8h10M9 4.5 12.5 8 9 11.5" />
    </Base>
  );
}

export function ArrowUpRight(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M4.5 11.5l7-7M5.5 4.5h6v6" />
    </Base>
  );
}

export function ArrowUp(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M8 13.5v-10M4.5 7 8 3.5 11.5 7" />
    </Base>
  );
}

export function ArrowLeft(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M13.5 8h-10M7 4.5 3.5 8 7 11.5" />
    </Base>
  );
}

export function Copy(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M5.5 5.5h7v7h-7zM10.5 5.5v-2h-7v7h2" />
    </Base>
  );
}

export function Check(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M3 8.5 6.5 12 13 4.5" />
    </Base>
  );
}

export function Download(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M8 2.5v8M4.5 7 8 10.5 11.5 7M3 13.5h10" />
    </Base>
  );
}

/** Half-filled disc. The fill side is driven by the theme in CSS. */
export function Contrast(props: IconProps) {
  return (
    <Base {...props}>
      <circle cx="8" cy="8" r="5.75" />
      <path d="M8 2.25v11.5A5.75 5.75 0 0 0 8 2.25Z" fill="currentColor" stroke="none" />
    </Base>
  );
}
