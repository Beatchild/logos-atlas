import React from "react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex h-dvh w-screen flex-col items-center justify-center bg-[var(--bg-canvas)] px-6 text-center text-[var(--text-primary)]">
      <div className="font-mono-num text-[11px] tracking-[0.14em] text-[var(--accent-bright)] uppercase">
        404 · ARCHIVAL RECORD NOT FOUND
      </div>
      <h1 className="font-display mt-3 text-[36px] leading-tight font-semibold sm:text-[44px]">
        გვერდი ვერ მოიძებნა
      </h1>
      <p className="mt-2 max-w-[44ch] text-[14.5px] leading-relaxed text-[var(--text-secondary)]">
        მოთხოვნილი კვანძი ან გვერდი ატლასის არქივში არ არსებობს. დაბრუნდი მთავარ რუკაზე ან მარტივ რეჟიმში.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex h-[42px] items-center rounded-[6px] bg-[var(--chrome-active-bg)] px-6 text-[13.5px] font-medium text-[var(--chrome-active-ink)] hover:opacity-90"
        >
          მთავარი ატლასი →
        </Link>
        <Link
          href="/simple"
          className="inline-flex h-[42px] items-center rounded-[6px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-6 text-[13.5px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]"
        >
          მარტივი რეჟიმი
        </Link>
      </div>
    </div>
  );
}
