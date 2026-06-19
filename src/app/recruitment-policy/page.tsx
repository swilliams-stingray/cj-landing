import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Recruitment Policy — The Caymanian Journal.",
  description:
    "Recruitment Policy of Stingray Media, publisher of The Caymanian Journal.",
};

const POLICY_PARAGRAPHS = [
  "Stingray Media hires on merit, and we are proud to put Caymanians first.",
  "We comply fully with Cayman Islands law, which gives preference in employment to Caymanians, the spouses of Caymanians, Permanent Residents and those already lawfully resident — and we embrace that obligation as an investment in the people of these Islands. Within that framework, every hiring decision is made on merit.",
  "We do not discriminate on the basis of race, gender, religion or any other characteristic protected by law, and we never will. We oppose discrimination in all its forms, and we stand for peace, harmony and tolerance for the benefit of every resident of these Islands.",
  "That is who we are, and it is not up for debate.",
];

export default function RecruitmentPolicyPage() {
  return (
    <div className="min-h-screen bg-bg-primary">
      {/* Back link — top of page */}
      <div className="sticky top-0 z-10 border-b border-border bg-bg-primary/90 backdrop-blur-sm">
        <div className="mx-auto flex max-w-3xl items-center px-6 py-4 md:px-8">
          <Link
            href="/"
            className="group flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-text-secondary transition-colors hover:text-accent-navy"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-transform group-hover:-translate-x-0.5"
              aria-hidden="true"
            >
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            Back
          </Link>
        </div>
      </div>

      {/* Statement body */}
      <article className="fade-in-up mx-auto max-w-3xl px-6 pb-16 pt-8 md:px-8 md:pb-24 md:pt-12">
        <header className="mb-10 text-center">
          <p className="mb-4 font-[family-name:var(--font-marion)] text-xs uppercase tracking-[0.25em] text-text-secondary">
            Stingray Media
          </p>
          <h1 className="font-[family-name:var(--font-old-standard)] text-xl font-bold uppercase tracking-[0.1em] text-text-primary md:text-2xl">
            Recruitment
          </h1>
          <hr className="mx-auto mt-6 w-20 border-t border-accent-navy" />
        </header>

        <div className="space-y-6 font-sans text-base leading-relaxed text-text-primary md:text-lg md:leading-relaxed [&>p]:text-justify">
          {POLICY_PARAGRAPHS.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>

        <footer className="mt-12 border-t border-border pt-6 text-center">
          <p className="text-xs uppercase tracking-[0.15em] text-text-secondary">
            Stingray Media &middot; The Caymanian Journal.
          </p>
        </footer>
      </article>
    </div>
  );
}
