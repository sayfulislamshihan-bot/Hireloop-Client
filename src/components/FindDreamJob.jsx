import Link from "next/link";
import { BriefcaseBusiness, MapPin, Search } from "lucide-react";

const trendingPositions = [
  "Product Designer",
  "AI Engineering",
  "Dev-ops Engineer",
];

export default function FindDreamJob() {
  return (
    <section className="relative isolate flex min-h-[510px] overflow-hidden bg-black px-4 pb-16 pt-16 text-white sm:min-h-[540px] sm:px-6 sm:pt-20">
      {/* Soft glow and subtle star-like details */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_42%,rgba(43,37,68,0.28)_0%,rgba(0,0,0,0)_58%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-50 [background-image:radial-gradient(circle_at_15%_68%,rgba(111,76,255,0.45)_0_1px,transparent_1.5px),radial-gradient(circle_at_30%_83%,rgba(111,76,255,0.5)_0_1px,transparent_1.5px),radial-gradient(circle_at_71%_91%,rgba(111,76,255,0.45)_0_1px,transparent_1.5px),radial-gradient(circle_at_86%_72%,rgba(111,76,255,0.55)_0_1px,transparent_1.5px)]"
      />

      <div className="relative mx-auto flex w-full max-w-5xl flex-col items-center text-center">
        <div className="mb-6 flex items-center gap-3 sm:mb-7">
          <span aria-hidden="true" className="hidden h-px w-10 bg-gradient-to-r from-transparent to-white/20 sm:block" />
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-xs shadow-[0_8px_30px_rgba(0,0,0,0.35)] backdrop-blur sm:text-sm">
            <BriefcaseBusiness aria-hidden="true" className="h-4 w-4 text-orange-300" />
            <span className="font-semibold tracking-wide text-white">50,000+</span>
            <span className="font-mono uppercase tracking-wider text-white/50">New jobs this month</span>
          </div>
          <span aria-hidden="true" className="hidden h-px w-10 bg-gradient-to-l from-transparent to-white/20 sm:block" />
        </div>

        <h1 className="max-w-4xl text-4xl font-semibold leading-[1.08] tracking-[-0.045em] sm:text-5xl md:text-[56px]">
          Find Your Dream Job Today
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-6 text-white/60 sm:mt-5 sm:text-base sm:leading-7">
          HireLoop connects top talent with world-class companies. Browse thousands of
          curated opportunities and land your next role — faster.
        </p>

        <form
          action="/jobs"
          method="get"
          className="mt-8 flex w-full max-w-3xl flex-col gap-2 rounded-2xl border border-white/15 bg-[#111111] p-2 shadow-[0_18px_60px_rgba(0,0,0,0.35)] sm:mt-9 sm:h-[60px] sm:flex-row sm:items-center sm:gap-0 sm:rounded-xl sm:p-1.5"
          role="search"
        >
          <label className="flex min-w-0 flex-1 items-center gap-2.5 px-3 text-white/70 sm:px-3.5">
            <Search aria-hidden="true" className="h-[18px] w-[18px] shrink-0" />
            <span className="sr-only">Job title, skill, or company</span>
            <input
              className="h-10 min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-white/45 sm:h-full"
              name="search"
              placeholder="Job title, skill or company"
              type="search"
            />
          </label>

          <span aria-hidden="true" className="hidden h-7 w-px bg-white/10 sm:block" />

          <label className="flex min-w-0 flex-1 items-center gap-2.5 px-3 text-white/70 sm:px-3.5">
            <MapPin aria-hidden="true" className="h-[18px] w-[18px] shrink-0" />
            <span className="sr-only">Location</span>
            <input
              className="h-10 min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-white/45 sm:h-full"
              name="location"
              placeholder="Location or Remote"
              type="text"
            />
          </label>

          <button
            aria-label="Search jobs"
            className="grid h-10 w-full shrink-0 place-items-center rounded-xl bg-violet-600 text-white transition hover:bg-violet-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300 sm:h-10 sm:w-10"
            type="submit"
          >
            <Search aria-hidden="true" className="h-[18px] w-[18px]" />
          </button>
        </form>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs sm:mt-6 sm:gap-2.5">
          <span className="mr-1 text-white/50">Trending Position</span>
          {trendingPositions.map((position) => (
            <Link
              key={position}
              href={`/jobs?search=${encodeURIComponent(position)}`}
              className="rounded-full border border-white/10 bg-white/[0.07] px-3 py-1.5 text-white/80 transition hover:border-violet-400/40 hover:bg-violet-500/15 hover:text-white"
            >
              {position}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
