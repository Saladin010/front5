import type { SVGProps } from 'react';

export function MenuIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="14" height="10" viewBox="0 0 14 10" fill="none" overflow="visible" {...props}>
      <path
        d="M 14 0 L 0 0 M 14 10 L 0 10"
        fill="transparent"
        strokeWidth="1.5"
        stroke="currentColor"
        strokeLinecap="square"
        strokeMiterlimit="10"
      />
    </svg>
  );
}

export function CloseIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" overflow="visible" {...props}>
      <path
        d="M 10 0 L 0 10 M 0 0 L 10 10"
        fill="transparent"
        strokeWidth="2"
        stroke="currentColor"
        strokeLinecap="square"
        strokeMiterlimit="10"
      />
    </svg>
  );
}

export function CartBagIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="15" height="16" viewBox="0 0 15 16" fill="none" overflow="visible" {...props}>
      <path
        d="M 0 5.484 L 0.828 15.158 C 0.872 15.637 1.27 16.002 1.744 16 L 13.257 16 C 13.731 16.002 14.129 15.637 14.173 15.158 L 15 5.484 Z M 12.242 5.368 L 12.313 5.484 L 9.732 1.254 C 9.251 0.474 8.408 0 7.5 0 C 6.592 0 5.749 0.474 5.268 1.254 L 2.687 5.484 L 2.749 5.382"
        fill="transparent"
        strokeWidth="1.5"
        stroke="currentColor"
        strokeLinecap="square"
        strokeMiterlimit="10"
      />
    </svg>
  );
}

export function CircleRingIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" overflow="visible" {...props}>
      <path
        d="M 8 0 C 12.418 0 16 3.582 16 8 C 16 12.418 12.418 16 8 16 C 3.582 16 0 12.418 0 8 C 0 3.582 3.582 0 8 0 Z"
        fill="transparent"
        stroke="currentColor"
      />
    </svg>
  );
}

export function QuoteIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="20" height="14" viewBox="0 0 20 14" fill="none" overflow="visible" {...props}>
      <path
        d="M 1.429 14 L 5.714 14 L 8.571 8.4 L 8.571 0 L 0 0 L 0 8.4 L 4.286 8.4 Z M 12.857 14 L 17.143 14 L 20 8.4 L 20 0 L 11.429 0 L 11.429 8.4 L 15.714 8.4 Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function BatterySpecIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="14" height="9" viewBox="0 0 13.444 9" fill="none" overflow="visible" {...props}>
      <rect
        x="0.75"
        y="0.75"
        width="10.944"
        height="7.5"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M 3.111 3.75 L 3.111 5.25 M 12.444 2.625 L 12.844 2.625 C 13.176 2.625 13.444 3.129 13.444 3.75 L 13.444 5.25 C 13.444 5.871 13.176 6.375 12.844 6.375 L 12.444 6.375"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function AncSpecIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="12" height="9" viewBox="0 0 12 8.667" fill="none" overflow="visible" {...props}>
      <path
        d="M 12 5.051 L 10.352 5.051 L 8.541 0 L 5.282 8.667 L 2.54 2.822 L 1.394 5.051 L 0 5.051"
        fill="transparent"
        stroke="currentColor"
        strokeLinecap="square"
        strokeMiterlimit="10"
      />
    </svg>
  );
}

export function SoundSpecIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="11" height="12" viewBox="0 0 11 12" fill="none" overflow="visible" {...props}>
      <path
        d="M 1.658 11.198 L 0.376 9.412 C -0.003 8.884 -0.103 8.196 0.11 7.577 L 0.202 7.31 C 0.328 6.943 0.64 6.678 1.014 6.621 C 1.388 6.564 1.761 6.724 1.986 7.037 L 4.338 10.312 C 4.563 10.624 4.602 11.039 4.439 11.39 C 4.276 11.741 3.938 11.97 3.56 11.986 L 3.286 11.998 C 2.648 12.026 2.038 11.727 1.658 11.198 Z M 9.341 11.198 L 10.624 9.412 C 11.003 8.884 11.103 8.196 10.89 7.577 L 10.798 7.31 C 10.671 6.943 10.359 6.679 9.986 6.622 C 9.612 6.565 9.239 6.724 9.014 7.037 L 6.662 10.312 C 6.437 10.624 6.398 11.039 6.561 11.39 C 6.724 11.74 7.062 11.97 7.439 11.986 L 7.715 11.998 C 8.353 12.026 8.962 11.727 9.342 11.198 Z"
        fill="transparent"
        stroke="currentColor"
        strokeLinecap="round"
        strokeMiterlimit="10"
      />
      <path
        d="M 0.368 6.987 C -0.249 4.748 0.572 2.352 2.419 1.008 C 4.265 -0.336 6.734 -0.336 8.58 1.008 C 10.426 2.352 11.248 4.748 10.63 6.987"
        fill="transparent"
        stroke="currentColor"
        strokeMiterlimit="10"
      />
      <path
        d="M 3.75 4.048 L 3.75 4.648 M 7.249 4.048 L 7.249 4.648 M 5.5 3.147 L 5.5 5.548"
        fill="transparent"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MinusIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M5 12h14" />
    </svg>
  );
}

export function PlusIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </svg>
  );
}
