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
    data: {
      user,
    },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect(`/register?redirect=/invest/${id}`);
  }

  /*
    Get approved/active investments for this property.
    We count unique users rather than investment transactions.
  */
  const {
    data: investments,
  } = await supabase
    .from("investments")
    .select("user_id, status")
    .eq("property_id", id)
    .in("status", ["Approved", "Active"]);

  const uniqueInvestors = new Set<string>();

  investments?.forEach((investment) => {
    if (investment.user_id) {
      uniqueInvestors.add(investment.user_id);
    }
  });

  const investorCount = uniqueInvestors.size;

  const fundingGoal = Number(
    property.funding_goal || 0
  );

  const amountRaised = Number(
    property.amount_raised || 0
  );

  const fundingPercentage =
    fundingGoal > 0
      ? Math.min(
          (amountRaised / fundingGoal) * 100,
          100
        )
      : 0;

  return (
    <main className="min-h-screen bg-[#f7f6f2] text-neutral-950">

      {/* HERO */}

      <section className="bg-neutral-950 px-6 py-16 text-white lg:px-8">

        <div className="mx-auto max-w-7xl">

          <div className="flex items-center gap-4">

            <span className="h-px w-12 bg-[#c7a86b]" />

            <p className="text-xs font-bold uppercase tracking-[0.35em] text-[#d8bd83]">
              BlackStone Investment Opportunity
            </p>

          </div>

          <h1 className="mt-7 max-w-5xl text-4xl font-semibold leading-tight tracking-[-0.03em] sm:text-5xl lg:text-6xl">
            {property.title}
          </h1>

          <p className="mt-5 text-sm uppercase tracking-[0.18em] text-white/50">
            {property.city}, {property.country}
          </p>

        </div>

      </section>


      {/* PROPERTY IMAGE */}

      <section className="px-6 pt-8 lg:px-8">

        <div className="mx-auto max-w-7xl">

          <div className="relative h-[420px] overflow-hidden bg-neutral-900 lg:h-[560px]">

            {property.image_url ? (

              <img
                src={property.image_url}
                alt={property.title}
                className="h-full w-full object-cover"
              />

            ) : (

              <div className="flex h-full items-center justify-center">

                <span className="text-xs font-semibold uppercase tracking-[0.3em] text-white/30">
                  BlackStone Property
                </span>

              </div>

            )}

            {/* ROI BADGE */}

            {property.expected_roi !== null && (

              <div className="absolute left-6 top-6 bg-[#c7a86b] px-5 py-3 text-sm font-bold text-black">

                {property.expected_roi}% Expected ROI

              </div>

            )}

          </div>

        </div>

      </section>


      {/* PROPERTY OVERVIEW */}

      <section className="px-6 py-16 lg:px-8">

        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.4fr_0.6fr]">

          {/* DESCRIPTION */}

          <div>

            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#9b7a3f]">
              Property Overview
            </p>

            <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
              An opportunity built around real assets.
            </h2>

            <div className="mt-7 max-w-3xl text-lg leading-8 text-neutral-600">

              {property.description ? (
                <p>{property.description}</p>
              ) : (
                <p>
                  Detailed property information will be
                  provided as part of the investment opportunity.
                </p>
              )}

            </div>

          </div>


          {/* LOCATION */}

          <div className="border-l border-neutral-200 pl-8">

            <p className="text-xs font-bold uppercase tracking-[0.25em] text-neutral-500">
              Location
            </p>

            <p className="mt-4 text-2xl font-semibold">
              {property.city}
            </p>

            <p className="mt-1 text-neutral-500">
              {property.country}
            </p>

          </div>

        </div>

      </section>


      {/* KEY DETAILS */}

      <section className="border-y border-neutral-200 bg-white px-6 py-12 lg:px-8">

        <div className="mx-auto grid max-w-7xl gap-px bg-neutral-200 sm:grid-cols-2 lg:grid-cols-4">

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
            value={`${property.expected_roi || 0}%`}
            highlight
          />

          <InfoCard
            title="Investors"
            value={`${investorCount}`}
            subtitle={
              investorCount === 1
                ? "Investor"
                : "Investors"
            }
          />

        </div>

      </section>


      {/* FUNDING */}

      {fundingGoal > 0 && (

        <section className="px-6 pt-16 lg:px-8">

          <div className="mx-auto max-w-7xl">

            <div className="border border-neutral-200 bg-white p-8">

              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">

                <div>

                  <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#9b7a3f]">
                    Opportunity Progress
                  </p>

                  <h2 className="mt-3 text-2xl font-semibold">
                    Funding progress
                  </h2>

                </div>

                <p className="text-sm font-bold">
                  {Math.round(fundingPercentage)}% funded
                </p>

              </div>

              <div className="mt-6 h-2 bg-neutral-200">

                <div
                  className="h-full bg-[#c7a86b]"
                  style={{
                    width: `${fundingPercentage}%`,
                  }}
                />

              </div>

            </div>

          </div>

        </section>

      )}


      {/* INVESTMENT SECTION */}

      <section className="px-6 py-20 lg:px-8">

        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">

          {/* LEFT INFORMATION */}

          <div>

            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#9b7a3f]">
              Invest with BlackStone
            </p>

            <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-tight">
              Start building your real estate portfolio.
            </h2>

            <p className="mt-6 text-base leading-7 text-neutral-600">
              Review the investment details carefully before
              committing capital. Your investment information
              will be available through your BlackStone dashboard.
            </p>


            {/* INVESTOR COUNT */}

            <div className="mt-8 border-l-2 border-[#c7a86b] pl-5">

              <p className="text-2xl font-semibold">
                {investorCount}
              </p>

              <p className="mt-1 text-sm text-neutral-500">
                {investorCount === 1
                  ? "investor currently participating"
                  : "investors currently participating"}
              </p>

            </div>


            {/* IMPORTANT INFORMATION */}

            <div className="mt-10 border-t border-neutral-200 pt-8">

              <p className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-500">
                Before you invest
              </p>

              <ul className="mt-5 space-y-3 text-sm leading-6 text-neutral-600">

                <li className="flex gap-3">
                  <span className="text-[#9b7a3f]">01</span>
                  Review the property information.
                </li>

                <li className="flex gap-3">
                  <span className="text-[#9b7a3f]">02</span>
                  Confirm the minimum investment amount.
                </li>

                <li className="flex gap-3">
                  <span className="text-[#9b7a3f]">03</span>
                  Review the applicable investment terms.
                </li>

                <li className="flex gap-3">
                  <span className="text-[#9b7a3f]">04</span>
                  Confirm your investment before submitting.
                </li>

              </ul>

            </div>

          </div>


          {/* INVESTMENT FORM */}

          <div className="border border-neutral-200 bg-white p-8 shadow-sm sm:p-10">

            <div className="border-b border-neutral-200 pb-7">

              <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#9b7a3f]">
                Investment Details
              </p>

              <h3 className="mt-3 text-2xl font-semibold">
                Start your investment
              </h3>

              <p className="mt-2 text-sm text-neutral-500">
                Minimum investment:{" "}
                <strong className="text-neutral-900">
                  $
                  {Number(
                    property.minimum_investment || 0
                  ).toLocaleString()}
                </strong>
              </p>

            </div>


            <div className="mt-8">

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

        </div>

      </section>


      {/* DISCLAIMER */}

      <section className="border-t border-neutral-200 bg-[#eeece5] px-6 py-12 lg:px-8">

        <div className="mx-auto max-w-7xl">

          <p className="text-xs font-bold uppercase tracking-[0.25em] text-neutral-500">
            Important Information
          </p>

          <p className="mt-4 max-w-4xl text-sm leading-7 text-neutral-500">
            Investment opportunities involve risk and returns are
            not guaranteed. Please review all available information
            and applicable investment terms before committing funds.
          </p>

        </div>

      </section>

    </main>
  );
}


function InfoCard({
  title,
  value,
  subtitle,
  highlight = false,
}: {
  title: string;
  value: string;
  subtitle?: string;
  highlight?: boolean;
}) {
  return (
    <div className="bg-white p-7">

      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-neutral-500">
        {title}
      </p>

      <p
        className={`mt-3 text-2xl font-semibold ${
          highlight
            ? "text-[#9b7a3f]"
            : "text-neutral-950"
        }`}
      >
        {value}
      </p>

      {subtitle && (
        <p className="mt-1 text-xs text-neutral-500">
          {subtitle}
        </p>
      )}

    </div>
  );
}
