import { createClient } from "@/lib/supabase/server";
import InvestButton from "@/app/(investor)/properties/components/InvestButton";

export default async function PropertiesPage() {
const supabase = await createClient();

const { data: properties } = await supabase
.from("properties")
.select("*")
.eq("status", "Active")
.order("created_at", {
ascending: false,
});

return (
<main className="min-h-screen bg-[#f7f6f2] text-neutral-950">

  {/* HEADER */}

  <section className="bg-neutral-950 px-6 py-24 text-white lg:px-8">

    <div className="mx-auto max-w-7xl">

      <div className="max-w-4xl">

        <div className="flex items-center gap-4">

          <span className="h-px w-12 bg-[#c7a86b]" />

          <p className="text-xs font-bold uppercase tracking-[0.35em] text-[#d8bd83]">
            BlackStone Opportunities
          </p>

        </div>

        <h1 className="mt-7 text-5xl font-semibold leading-[1.05] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
          Real estate opportunities
          <span className="block text-[#d8bd83]">
            worth exploring.
          </span>
        </h1>

        <p className="mt-7 max-w-2xl text-lg leading-8 text-white/60">
          Explore available properties, review investment information
          and discover opportunities across the BlackStone platform.
        </p>

      </div>

    </div>

  </section>

  {/* MARKETPLACE */}

  <section className="px-6 py-20 lg:px-8">

    <div className="mx-auto max-w-7xl">

      <div className="mb-12 flex flex-col justify-between gap-5 border-b border-neutral-200 pb-7 md:flex-row md:items-end">

        <div>

          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#9b7a3f]">
            Available now
          </p>

          <h2 className="mt-3 text-3xl font-semibold tracking-tight">
            Investment opportunities
          </h2>

        </div>

        <p className="text-sm text-neutral-500">
          {properties?.length || 0} active{" "}
          {properties?.length === 1 ? "opportunity" : "opportunities"}
        </p>

      </div>

      {properties && properties.length > 0 ? (

        <div className="grid gap-8 lg:grid-cols-2">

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
                className="group overflow-hidden border border-neutral-200 bg-white transition duration-500 hover:-translate-y-1 hover:shadow-2xl"
              >

                {/* IMAGE */}

                <div className="relative h-80 overflow-hidden bg-neutral-900">

                  {property.image_url ? (

                    <img
                      src={property.image_url}
                      alt={property.title}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />

                  ) : (

                    <div className="flex h-full items-center justify-center text-xs uppercase tracking-[0.25em] text-white/40">
                      BlackStone Property
                    </div>

                  )}

                  {/* TOP LABELS */}

                  <div className="absolute left-5 top-5 bg-black px-4 py-2 text-xs font-bold uppercase tracking-wider text-white">
                    Active
                  </div>

                  {property.expected_roi !== null && (

                    <div className="absolute right-5 top-5 bg-[#c7a86b] px-4 py-2 text-sm font-bold text-black">
                      {property.expected_roi}% ROI
                    </div>

                  )}

                  {/* LOCATION */}

                  <div className="absolute bottom-5 left-5 bg-black/70 px-4 py-2 backdrop-blur-md">

                    <p className="text-xs font-medium uppercase tracking-wider text-white/80">
                      {property.city}, {property.country}
                    </p>

                  </div>

                </div>

                {/* CONTENT */}

                <div className="p-8">

                  <h2 className="text-3xl font-semibold tracking-tight">
                    {property.title}
                  </h2>

                  {property.description && (

                    <p className="mt-4 line-clamp-2 text-sm leading-6 text-neutral-500">
                      {property.description}
                    </p>

                  )}

                  {/* FINANCIAL INFORMATION */}

                  <div className="mt-8 grid grid-cols-2 border-y border-neutral-200">

                    <div className="border-r border-neutral-200 py-5 pr-5">

                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-400">
                        Property Value
                      </p>

                      <p className="mt-2 text-xl font-semibold">
                        $
                        {Number(
                          property.total_value || 0
                        ).toLocaleString()}
                      </p>

                    </div>

                    <div className="py-5 pl-5">

                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-400">
                        Minimum Investment
                      </p>

                      <p className="mt-2 text-xl font-semibold">
                        $
                        {Number(
                          property.minimum_investment || 0
                        ).toLocaleString()}
                      </p>

                    </div>

                  </div>

                  {/* FUNDING */}

                  <div className="mt-7">

                    <div className="mb-3 flex items-center justify-between">

                      <p className="text-xs font-bold uppercase tracking-[0.15em] text-neutral-500">
                        Funding progress
                      </p>

                      <p className="text-sm font-semibold">
                        {Math.round(funded)}%
                      </p>

                    </div>

                    <div className="h-1.5 bg-neutral-200">

                      <div
                        className="h-full bg-[#c7a86b]"
                        style={{
                          width: `${funded}%`,
                        }}
                      />

                    </div>

                    <div className="mt-2 flex justify-between text-xs text-neutral-400">

                      <span>
                        $
                        {amountRaised.toLocaleString()}
                        {" "}raised
                      </span>

                      <span>
                        $
                        {fundingGoal.toLocaleString()}
                        {" "}goal
                      </span>

                    </div>

                  </div>

                  {/* ACTION */}

                  <div className="mt-8">

                    <InvestButton
                      propertyId={property.id}
                      minimumInvestment={property.minimum_investment}
                      propertyName={property.title}
                      location={`${property.city}, ${property.country}`}
                    />

                  </div>

                </div>

              </article>

            );
          })}

        </div>

      ) : (

        <div className="border border-dashed border-neutral-300 bg-white px-6 py-24 text-center">

          <div className="mx-auto max-w-md">

            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#9b7a3f]">
              Marketplace
            </p>

            <h2 className="mt-4 text-3xl font-semibold">
              Opportunities coming soon
            </h2>

            <p className="mt-4 leading-7 text-neutral-500">
              New real estate investment opportunities will appear here
              once they are published on the BlackStone platform.
            </p>

          </div>

        </div>

      )}

    </div>

  </section>

  {/* TRUST SECTION */}

  <section className="border-t border-neutral-200 bg-white px-6 py-20 lg:px-8">

    <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-3">

      <TrustPoint
        number="01"
        title="Review"
        text="Understand the property, location and investment information before making a decision."
      />

      <TrustPoint
        number="02"
        title="Invest"
        text="Choose an available opportunity and submit your investment through the platform."
      />

      <TrustPoint
        number="03"
        title="Monitor"
        text="Keep track of your investment activity through your BlackStone account."
      />

    </div>

  </section>

</main>

);
}

function TrustPoint({
number,
title,
text,
}: {
number: string;
title: string;
text: string;
}) {
return (
<div className="border-t border-neutral-200 pt-6">

  <p className="text-sm font-bold text-[#b08b4b]">
    {number}
  </p>

  <h3 className="mt-5 text-2xl font-semibold">
    {title}
  </h3>

  <p className="mt-3 max-w-sm text-sm leading-7 text-neutral-500">
    {text}
  </p>

</div>

);
}
