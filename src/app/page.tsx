import Link from "next/link";
import Navbar from "@/components/Navbar";
import { createClient } from "@/lib/supabase/server";

export default async function Home() {
const supabase = await createClient();

const { data: properties } = await supabase
.from("properties")
.select("*")
.eq("status", "Active")
.order("created_at", {
ascending: false,
})
.limit(3);

return (
<>
<Navbar />

  <main className="min-h-screen bg-[#f7f6f2] text-neutral-950">

    {/* HERO */}

    <section className="relative min-h-[88vh] overflow-hidden bg-neutral-950">

      <img
        src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2200&auto=format&fit=crop"
        alt="Premium modern property"
        className="absolute inset-0 h-full w-full object-cover opacity-55"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/75 to-black/20" />

      <div className="relative z-10 mx-auto flex min-h-[88vh] max-w-7xl items-center px-6 py-24 lg:px-8">

        <div className="max-w-3xl text-white">

          <div className="mb-7 flex items-center gap-4">
            <span className="h-px w-12 bg-[#c7a86b]" />

            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#d8bd83]">
              Institutional Real Estate Investing
            </p>
          </div>

          <h1 className="text-5xl font-semibold leading-[1.02] tracking-[-0.04em] sm:text-6xl lg:text-8xl">
            Invest in real estate.
            <span className="block text-[#d8bd83]">
              Build what lasts.
            </span>
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-white/75 sm:text-xl">
            Access carefully selected real estate opportunities through
            a modern investment platform designed around transparency,
            discipline and long-term value.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">

            <Link
              href="/properties"
              className="bg-[#c7a86b] px-7 py-4 text-sm font-bold text-black transition hover:bg-[#d8bd83]"
            >
              Explore Opportunities
            </Link>

            <Link
              href="/how-it-works"
              className="border border-white/30 bg-white/5 px-7 py-4 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/10"
            >
              How It Works
            </Link>

          </div>

        </div>

      </div>

      <div className="absolute bottom-0 left-0 right-0 border-t border-white/10 bg-black/30 backdrop-blur-md">

        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-white/10 sm:grid-cols-4">

          <HeroStat label="Asset Focus" value="Real Estate" />
          <HeroStat label="Investment Style" value="Long Term" />
          <HeroStat label="Platform" value="Digital" />
          <HeroStat label="Approach" value="Transparent" />

        </div>

      </div>

    </section>

    {/* INTRODUCTION */}

    <section className="border-b border-neutral-200 bg-[#f7f6f2] px-6 py-24 lg:px-8">

      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[1fr_1.4fr] lg:items-end">

        <div>

          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#9b7a3f]">
            The BlackStone Approach
          </p>

          <h2 className="mt-5 max-w-xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            Real estate investing built around clarity.
          </h2>

        </div>

        <div className="max-w-2xl">

          <p className="text-lg leading-8 text-neutral-600">
            BlackStone is designed to make real estate investment easier
            to understand and easier to manage. Explore opportunities,
            review property information and monitor your investments
            from one digital platform.
          </p>

          <Link
            href="/about"
            className="mt-7 inline-flex items-center border-b border-black pb-1 text-sm font-bold text-black"
          >
            Discover BlackStone
            <span className="ml-3">→</span>
          </Link>

        </div>

      </div>

    </section>

    {/* FEATURED PROPERTIES */}

    <section className="bg-white px-6 py-24 lg:px-8">

      <div className="mx-auto max-w-7xl">

        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">

          <div>

            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#9b7a3f]">
              Investment Opportunities
            </p>

            <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
              Selected properties
            </h2>

          </div>

          <Link
            href="/properties"
            className="text-sm font-bold text-black underline decoration-[#c7a86b] decoration-2 underline-offset-8"
          >
            View all opportunities →
          </Link>

        </div>

        {properties && properties.length > 0 ? (

          <div className="mt-14 grid gap-8 lg:grid-cols-3">

            {properties.map((property) => {

              const fundingGoal = Number(property.funding_goal || 0);
              const amountRaised = Number(property.amount_raised || 0);

              const funded =
                fundingGoal > 0
                  ? Math.min(
                      (amountRaised / fundingGoal) * 100,
                      100
                    )
                  : 0;

              return (

                <article
                  key={property.id}
                  className="group overflow-hidden border border-neutral-200 bg-[#f7f6f2] transition duration-500 hover:-translate-y-1 hover:shadow-2xl"
                >

                  <div className="relative h-72 overflow-hidden bg-neutral-200">

                    {property.image_url ? (

                      <img
                        src={property.image_url}
                        alt={property.title}
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      />

                    ) : (

                      <div className="flex h-full items-center justify-center bg-neutral-900 text-sm uppercase tracking-widest text-white/50">
                        BlackStone Property
                      </div>

                    )}

                    <div className="absolute left-5 top-5 bg-black px-4 py-2 text-xs font-bold uppercase tracking-wider text-white">
                      Active Opportunity
                    </div>

                    {property.expected_roi !== null && (

                      <div className="absolute right-5 top-5 bg-[#c7a86b] px-4 py-2 text-sm font-bold text-black">
                        {property.expected_roi}% ROI
                      </div>

                    )}

                  </div>

                  <div className="p-7">

                    <p className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
                      {property.city}, {property.country}
                    </p>

                    <h3 className="mt-3 text-2xl font-semibold tracking-tight">
                      {property.title}
                    </h3>

                    <div className="mt-7 grid grid-cols-2 gap-4 border-y border-neutral-200 py-5">

                      <div>
                        <p className="text-xs uppercase tracking-wider text-neutral-500">
                          Property Value
                        </p>

                        <p className="mt-1 text-lg font-semibold">
                          $
                          {Number(
                            property.total_value || 0
                          ).toLocaleString()}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs uppercase tracking-wider text-neutral-500">
                          Minimum
                        </p>

                        <p className="mt-1 text-lg font-semibold">
                          $
                          {Number(
                            property.minimum_investment || 0
                          ).toLocaleString()}
                        </p>
                      </div>

                    </div>

                    <div className="mt-6">

                      <div className="mb-2 flex justify-between text-xs font-semibold">

                        <span className="uppercase tracking-wider text-neutral-500">
                          Funding progress
                        </span>

                        <span>
                          {Math.round(funded)}%
                        </span>

                      </div>

                      <div className="h-1.5 bg-neutral-200">

                        <div
                          className="h-full bg-[#c7a86b]"
                          style={{
                            width: `${funded}%`,
                          }}
                        />

                      </div>

                    </div>

                    <Link
                      href={`/invest/${property.id}`}
                      className="mt-7 block bg-black py-4 text-center text-sm font-bold text-white transition hover:bg-neutral-800"
                    >
                      View Opportunity
                    </Link>

                  </div>

                </article>

              );
            })}

          </div>

        ) : (

          <div className="mt-14 border border-dashed border-neutral-300 bg-[#f7f6f2] px-6 py-20 text-center">

            <p className="text-sm font-semibold uppercase tracking-widest text-neutral-500">
              Opportunities coming soon
            </p>

            <p className="mx-auto mt-3 max-w-lg text-neutral-500">
              New real estate investment opportunities will appear here
              once they are published on the platform.
            </p>

          </div>

        )}

      </div>

    </section>

    {/* HOW IT WORKS */}

    <section className="bg-neutral-950 px-6 py-24 text-white lg:px-8">

      <div className="mx-auto max-w-7xl">

        <div className="max-w-2xl">

          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#d8bd83]">
            Simple by design
          </p>

          <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
            From opportunity to ownership.
          </h2>

        </div>

        <div className="mt-16 grid border-t border-white/10 md:grid-cols-4">

          <ProcessStep
            number="01"
            title="Create an account"
            text="Set up your BlackStone investor profile."
          />

          <ProcessStep
            number="02"
            title="Explore opportunities"
            text="Review available properties and investment information."
          />

          <ProcessStep
            number="03"
            title="Choose your investment"
            text="Select an opportunity that fits your investment goals."
          />

          <ProcessStep
            number="04"
            title="Track your portfolio"
            text="Monitor your investments through your dashboard."
          />

        </div>

      </div>

    </section>

    {/* FINAL CTA */}

    <section className="bg-[#c7a86b] px-6 py-24 lg:px-8">

      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-10 md:flex-row md:items-center">

        <div className="max-w-2xl">

          <p className="text-xs font-bold uppercase tracking-[0.3em] text-black/60">
            Begin your journey
          </p>

          <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            Build your real estate portfolio with BlackStone.
          </h2>

        </div>

        <Link
          href="/properties"
          className="shrink-0 bg-black px-8 py-4 text-sm font-bold text-white transition hover:bg-neutral-800"
        >
          Explore Opportunities
        </Link>

      </div>

    </section>

    {/* FOOTER */}

    <footer className="bg-black px-6 py-12 text-white lg:px-8">

      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-center">

        <div>

          <p className="text-xl font-black tracking-[0.08em]">
            BlackStone
          </p>

          <p className="mt-2 text-xs uppercase tracking-widest text-white/40">
            Real Estate Investment
          </p>

        </div>

        <div className="text-sm text-white/50">
          © {new Date().getFullYear()} BlackStone. All rights reserved.
        </div>

      </div>

    </footer>

  </main>
</>

);
}

function HeroStat({
label,
value,
}: {
label: string;
value: string;
}) {
return (
<div className="px-5 py-5 sm:px-8">
<p className="text-[10px] uppercase tracking-[0.2em] text-white/40">
{label}
</p>
<p className="mt-1 text-sm font-semibold text-white">
{value}
</p>
</div>
);
}

function ProcessStep({
number,
title,
text,
}: {
number: string;
title: string;
text: string;
}) {
return (
<div className="border-b border-white/10 px-0 py-8 md:border-b-0 md:border-r md:px-8 md:py-10 first:md:pl-0 last:md:border-r-0">

  <p className="text-sm font-bold text-[#d8bd83]">
    {number}
  </p>

  <h3 className="mt-6 text-xl font-semibold">
    {title}
  </h3>

  <p className="mt-3 max-w-xs text-sm leading-6 text-white/50">
    {text}
  </p>

</div>

);
}
