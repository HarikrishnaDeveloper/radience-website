import React, { useId } from "react";

/** The folded "d" from the Radience mark, redrawn so it stays sharp at any scale. */
export function LetterD({ className = "" }: { className?: string }) {
  const id = useId();
  return (
    <svg viewBox="250 380 526 666" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}a`} x1="0" y1="0.8" x2="1" y2="0.1">
          <stop offset="0" stopColor="#4a12e0" />
          <stop offset="1" stopColor="#d81af2" />
        </linearGradient>
        <linearGradient id={`${id}b`} x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="#7a10d8" />
          <stop offset="1" stopColor="#ee22f5" />
        </linearGradient>
        <linearGradient id={`${id}c`} x1="0" y1="0.2" x2="1" y2="0.7">
          <stop offset="0" stopColor="#2c0a94" />
          <stop offset="0.5" stopColor="#8a16e0" />
          <stop offset="1" stopColor="#ee22f5" />
        </linearGradient>
        <linearGradient id={`${id}d`} x1="0" y1="1" x2="0.8" y2="0">
          <stop offset="0" stopColor="#7a16dc" />
          <stop offset="1" stopColor="#22067a" />
        </linearGradient>
      </defs>
      <path
        fill={`url(#${id}c)`}
        d="M280 910C295 800 370 735 470 685C430 705 406 745 406 790C406 838 432 877 470 893C540 945 620 975 700 962C654 1013 584 1043 505 1043C400 1043 312 990 280 910Z"
      />
      <path
        fill={`url(#${id}a)`}
        d="M613 545V676C592 668 570 664 548 664C519 664 492 671 470 685C370 735 295 800 280 910C263 877 253 840 253 800C253 650 380 535 540 535C568 535 590 538 613 545Z"
      />
      <path
        fill={`url(#${id}d)`}
        d="M634 600C634 690 690 760 772 804C769 866 742 920 700 962C620 975 540 945 470 893C482 897 496 898 510 898C580 898 634 845 634 775Z"
      />
      <path
        fill={`url(#${id}b)`}
        d="M634 392Q636 383 652 388C730 415 772 480 772 560V804C690 760 634 690 634 600Z"
      />
    </svg>
  );
}

/** The dot of the "i". The robot keeps it hovering over its fingertip. */
export function LetterDot({
  className = "",
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <span aria-hidden="true" className={`letter-dot ${className}`}>
      {children}
    </span>
  );
}
