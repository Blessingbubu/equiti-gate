	import { createClient } from "@/lib/supabase/server";
import { notFound, redirect } from "next/navigation";
import InvestmentForm from "@/components/investments/InvestmentForm";

export default async function InvestPage({
params,
}: {
params: Promise<{ id: string }>;
}) {
const { id } = await params;

const supabase = await createClient();

const {
data: property,
error,
} = await supabase
.from("properties")
.select("*")
.eq("id", id)
.single();

if (error || !property) {
notFound();
}

const {
data: { user },
} = await supabase.auth.getUser();

if (!user) {
redirect("/register?redirect=/invest/${id}");
}

const fundingPercentage = Math.min(
(
Number(property.amount_raised || 0) /
Number(property.funding_goal || 1)
) * 100,
100
);

return (
<main className="min-h-screen bg-[#f5f4f0] text-neutral-900">

  {/* HERO IMAGE */}

  <section className="relative">

    <div className="relative h-[520px] w-full overflow-hidden">

      {property.image_url ? (
        <img
          src={property.image_url}
          alt={property.title}
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="h-full w-full bg-neutral-900" />
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-black/10" />

      {/* TOP LABEL */}

      <div className="absolute left-6 top-6 md:left-12 md:top-10">

        <div className="border border-white/25 bg-black/60 px-5 py-3 backdrop-blur-md">

          <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#d7bd82]">
            BlackStone Investment Opportunity
          </p>

        </div>

      </div>

      {/* ROI */}

      <div className="absolute right-6 top-6 md:right-12 md:top-10">

        <div className="border border-[#d7bd82]/50 bg-black/70 px-5 py-3 backdrop-blur-md">

          <p className="text-[10px] uppercase tracking-[0.2em] text-white/60">
            Expected ROI
          </p>

          <p className="mt-1 text-2xl font-bold text-[#d7bd82]">
            {property.expected_roi}%
          </p>

        </div>

      </div>

      {/* HERO CONTENT */}

      <div className="absolute bottom-0 left-0 right-0">

        <div className="mx-auto max-w-7xl px-6 pb-12 md:px-10 md:pb-16">

          <p className="text-sm font-medium text-white/60">
            📍 {property.city}, {property.country}
          </p>

          <h1 className="mt-4 max-w-4xl text-4xl font-semibold tracking-tight text-white md:text-6xl">
            {property.title}
          </h1>

          <p className="mt-5 max-w-3xl text-base leading-7 text-white/70 md:text-lg">
            {property.description}
          </p>

        </div>

      </div>

    </div>

  </section>

  {/* MAIN CONTENT */}

  <div className="mx-auto max-w-7xl px-6 py-12 md:px-10 md:py-16">

    <div className="grid gap-10 lg:grid-cols-[1fr_380px]">

      {/* LEFT COLUMN */}

      <div>

        {/* INVESTMENT SNAPSHOT */}

        <section>

          <div className="mb-6">

            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#9c7b43]">
              Investment Overview
            </p>

            <h2 className="mt-3 text-3xl font-semibold tracking-tight">
              Property Investment Snapshot
            </h2>

          </div>

          <div className="grid gap-px overflow-hidden border border-neutral-200 bg-neutral-200 sm:grid-cols-2">

            <InfoCard
              title="Property Value"
              value={`$${Number(
                property.total_value || 0
              ).toLocaleString()}`}
            />

            <InfoCard
              title="Minimum Investment"
              value={`$${Number(
                property.minimum_investment || 0
              ).toLocaleString()}`}
            />

            <InfoCard
              title="Expected ROI"
              value={`${property.expected_roi}%`}
              gold
            />

            <InfoCard
              title="Investment Status"
              value="Open"
              gold
            />

          </div>

        </section>

        {/* FUNDING PROGRESS */}

        <section className="mt-10 border border-neutral-200 bg-white p-7 md:p-9">

          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">

            <div>

              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-neutral-400">
                Capital Raised
              </p>

              <h2 className="mt-2 text-2xl font-semibold">
                Funding Progress
              </h2>

            </div>

            <p className="text-sm font-semibold text-neutral-600">
              {Math.round(fundingPercentage)}% funded
            </p>

          </div>

          <div className="mt-7 h-2 bg-neutral-200">

            <div
              className="h-2 bg-[#b2945b] transition-all"
              style={{
                width: `${fundingPercentage}%`,
              }}
            />

          </div>

          <div className="mt-4 flex justify-between text-sm">

            <span className="text-neutral-500">
              Raised
            </span>

            <span className="font-semibold">
              ${Number(
                property.amount_raised || 0
              ).toLocaleString()}
              {" "}
              <span className="font-normal text-neutral-400">
                / $
                {Number(
                  property.funding_goal || 0
                ).toLocaleString()}
              </span>
            </span>

          </div>

        </section>

        {/* INVESTMENT INFORMATION */}

        <section className="mt-10 border border-neutral-200 bg-[#eeece6] p-7 md:p-9">

          <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#9c7b43]">
            About This Opportunity
          </p>

          <h2 className="mt-3 text-2xl font-semibold">
            Built for Long-Term Investors
          </h2>

          <p className="mt-5 max-w-3xl leading-7 text-neutral-600">
            BlackStone provides investors with access to selected
            real estate opportunities through a structured investment
            experience. Review the property information, investment
            requirements and projected returns before committing
            capital.
          </p>

          <div className="mt-7 grid gap-4 sm:grid-cols-3">

            <Feature
              number="01"
              title="Selected"
              text="Opportunities are presented through a structured marketplace."
            />

            <Feature
              number="02"
              title="Transparent"
              text="Investment information is displayed before commitment."
            />

            <Feature
              number="03"
              title="Trackable"
              text="Investments can be monitored through your account."
            />

          </div>

        </section>

      </div>

      {/* RIGHT COLUMN */}

      <aside>

        <div className="sticky top-8">

          <section className="border border-neutral-200 bg-white shadow-xl">

            {/* FORM HEADER */}

            <div className="bg-black px-7 py-7 text-white">

              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#d7bd82]">
                Start Investing
              </p>

              <h2 className="mt-3 text-2xl font-semibold">
                Build Your Position
              </h2>

              <p className="mt-2 text-sm leading-6 text-white/50">
                Begin with the minimum investment and review your
                investment details before confirmation.
              </p>

            </div>

            {/* FORM */}

            <div className="p-7">

              <div className="border border-neutral-200 bg-[#f8f7f3] p-5">

                <p className="text-xs uppercase tracking-[0.18em] text-neutral-400">
                  Minimum Investment
                </p>

                <p className="mt-2 text-3xl font-semibold">
                  $
                  {Number(
                    property.minimum_investment || 0
                  ).toLocaleString()}
                </p>

              </div>

              <div className="mt-7">

                <InvestmentForm
                  property={{
                    id: property.id,
                    title: property.title,
                    city: property.city,
                    country: property.country,
                    minimum_investment: Number(
                      property.minimum_investment
                    ),
                    expected_roi: Number(
                      property.expected_roi
                    ),
                    amount_raised: Number(
                      property.amount_raised
                    ),
                  }}
                  userId={user.id}
                />

              </div>

            </div>

          </section>

          <p className="mt-4 text-center text-xs leading-5 text-neutral-400">
            Please review all investment terms before submitting.
          </p>

        </div>

      </aside>

    </div>

  </div>

  {/* FOOTER STRIP */}

  <div className="border-t border-neutral-200 bg-white">

    <div className="mx-auto max-w-7xl px-6 py-7 md:px-10">

      <div className="flex flex-col gap-3 text-xs text-neutral-400 sm:flex-row sm:items-center sm:justify-between">

        <p>
          BLACKSTONE
        </p>

        <p>
          Global Real Estate Investment
        </p>

      </div>

    </div>

  </div>

</main>

);
}

function InfoCard({
title,
value,
gold = false,
}: {
title: string;
value: string;
gold?: boolean;
}) {
return (
<div className="bg-white p-7">

  <p className="text-xs uppercase tracking-[0.16em] text-neutral-400">
    {title}
  </p>

  <p
    className={`mt-3 text-2xl font-semibold ${
      gold ? "text-[#9c7b43]" : "text-neutral-900"
    }`}
  >
    {value}
  </p>

</div>

);
}

function Feature({
number,
title,
text,
}: {
number: string;
title: string;
text: string;
}) {
return (
<div className="border border-neutral-200 bg-white p-5">

  <p className="text-xs font-bold tracking-[0.2em] text-[#b2945b]">
    {number}
  </p>

  <h3 className="mt-4 font-semibold">
    {title}
  </h3>

  <p className="mt-2 text-sm leading-6 text-neutral-500">
    {text}
  </p>

</div>

);
}
