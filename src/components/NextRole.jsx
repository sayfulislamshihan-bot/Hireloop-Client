import Link from "next/link";

export default function NextRole() {
  return (
    <section className="relative isolate flex min-h-[320px] items-center justify-center overflow-hidden bg-black px-5 py-16 text-center text-white sm:min-h-[340px] sm:px-8">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-[url('/images/cta-bg.png')] bg-cover bg-[position:center_top]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_18%,rgba(104,75,255,0.75)_0%,rgba(61,48,150,0.38)_27%,rgba(0,0,0,0)_66%)]"
      />

      <div className="relative mx-auto flex max-w-2xl flex-col items-center">
        <h2 className="text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl sm:leading-[1.18]">
          Your next role is
          <br />
          already looking for you
        </h2>
        <p className="mt-3 max-w-xl text-xs leading-5 text-white/55 sm:text-sm">
          Build a profile in three minutes. The matches start arriving tomorrow morning.
        </p>

        <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row">
          <Link
            href="/auth/signup"
            className="inline-flex h-11 items-center justify-center rounded-lg bg-white px-5 text-sm font-medium text-black transition hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Create a free account
          </Link>
          <Link
            href="/plans"
            className="inline-flex h-11 items-center justify-center rounded-lg border border-white/10 bg-black/35 px-5 text-sm font-medium text-white/90 transition hover:border-white/25 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            View pricing
          </Link>
        </div>
      </div>
    </section>
  );
}
