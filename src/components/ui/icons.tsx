import type { SVGProps } from "react";

/** Hand-drawn 16px icon set: 1.5px stroke, square caps, no fills. Every icon
 *  is decorative (aria-hidden). Its control must carry the accessible name. */

export type IconProps = SVGProps<SVGSVGElement>;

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

export function ChevronDown(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M3.5 6 8 10.5 12.5 6" />
    </Base>
  );
}

export function ChevronRight(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M6 3.5 10.5 8 6 12.5" />
    </Base>
  );
}

export function ChevronUp(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M3.5 10 8 5.5 12.5 10" />
    </Base>
  );
}

export function X(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M4 4l8 8M12 4l-8 8" />
    </Base>
  );
}

export function Menu(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M2.5 4.5h11M2.5 8h11M2.5 11.5h11" />
    </Base>
  );
}

export function Folder(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M2.5 3.5h4l1.5 1.5h5.5v7.5h-11z" />
    </Base>
  );
}

export function FolderOpen(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M2.5 3.5h4l1.5 1.5h4.5v2M2.5 12.5l1.5-5.5h10l-1.5 5.5z" />
    </Base>
  );
}

export function File(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M3.5 2.5h6l3 3v8h-9zM9.5 2.5v3h3" />
    </Base>
  );
}

export function Sliders(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M2.5 4.5h11M2.5 11.5h11M6 2.5v4M10 9.5v4" />
    </Base>
  );
}

export function MoreHorizontal(props: IconProps) {
  return (
    <Base {...props}>
      <circle cx="3.5" cy="8" r="0.85" fill="currentColor" stroke="none" />
      <circle cx="8" cy="8" r="0.85" fill="currentColor" stroke="none" />
      <circle cx="12.5" cy="8" r="0.85" fill="currentColor" stroke="none" />
    </Base>
  );
}

export function Star(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M8 2.25 9.8 5.9l4 .58-2.9 2.82.68 4L8 11.4l-3.58 1.9.68-4L2.2 6.48l4-.58z" />
    </Base>
  );
}

export function ExternalLink(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M9.5 2.5h4v4M7.5 8.5l6-6M13.5 9.5v4h-11v-11h4" />
    </Base>
  );
}

export function Search(props: IconProps) {
  return (
    <Base {...props}>
      <circle cx="7" cy="7" r="4.25" />
      <path d="M10.2 10.2 13.5 13.5" />
    </Base>
  );
}

export function Sun(props: IconProps) {
  return (
    <Base {...props}>
      <circle cx="8" cy="8" r="2.75" />
      <path d="M8 2v1.25M8 12.75V14M2 8h1.25M12.75 8H14M3.75 3.75l.9.9M11.35 11.35l.9.9M12.25 3.75l-.9.9M4.65 11.35l-.9.9" />
    </Base>
  );
}

export function Moon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M12.75 9.75A5 5 0 0 1 6.25 3.25a5.25 5.25 0 1 0 6.5 6.5Z" />
    </Base>
  );
}

export function Monitor(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M2.5 3h11v7.5h-11zM5.5 13.5h5M8 10.5v3" />
    </Base>
  );
}

export function Printer(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M4.5 5.5v-3h7v3M4.5 11.5h-2v-6h11v6h-2M4.5 9.5h7v4h-7z" />
    </Base>
  );
}

export function Plus(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M8 3v10M3 8h10" />
    </Base>
  );
}

export function Minus(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M3 8h10" />
    </Base>
  );
}
