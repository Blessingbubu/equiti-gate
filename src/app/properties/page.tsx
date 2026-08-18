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

  /*
    Get approved/active investments.

    We count UNIQUE users for each property,
    so one investor is counted only once even
    if they have multiple investments.
  */
  const { data: investments } = await supabase
    .from("investments")
    .select("property_id, user_id, status")
    .in("status", ["Approved", "Active"]);

  const investorSets: Record<string, Set<string>> = {};

  investments?.forEach((investment) => {
    if (!investment.property_id || !investment.user_id) {
      return;
    }

    if (!investorSets[investment.property_id]) {
      investorSets[investment.property_id] = new Set();
    }

    investorSets[investment.property_id].add(
      investment.user_id
    );
  });

  const investorCounts: Record<string, number> = {};

  Object.keys(investorSets).forEach((propertyId) => {
    investorCounts[propertyId] =
      investorSets[propertyId].size;
  });

  return (
    <main className="min-h-screen bg-[#f7f6f2] text-neutral-950">

      {/* MARKETPLACE HEADER */}

      <section className="bg-neutral-950 px-6 py-24 text-white lg:px-8">

        <div className="mx-auto max-w-7xl">

          <div className="max-w-4xl">

            <div className="mb-7 flex items-center gap-4">

              <span className="h-px w-12 bg-[#c7a86b]" />

              <p className="text-xs font-bold uppercase tracking-[0.35em] text-[#d8bd83]">
                BlackStone Investment Marketplace
              </p>

            </div>

            <h1 className="text-5xl font-semibold leading-[1.05] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
              Real assets.
              <span className="block text-[#d8bd83]">
                Selected with discipline.
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-white/65 sm:text-xl">
              Explore carefully selected real estate opportunities
              and build your portfolio through BlackStone.
            </p>

          </div>

        </div>

      </section>


      {/* PROPERTY MARKETPLACE */}

      <section className="px-6 py-20 lg:px-8">

        <div className="mx-auto max-w-7xl">

          {/* SECTION HEADER */}

          <div className="flex flex-col justify-between gap-6 border-b border-neutral-200 pb-8 md:flex-row md:items-end">

            <div>

              <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#9b7a3f]">
                Available Opportunities
              </p>

              <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
                Selected properties
              </h2>

            </div>

            <p className="max-w-md text-sm leading-6 text-neutral-500 md:text-right">
              Explore property opportunities, review the key
              investment information and choose where you want
              to build your portfolio.
            </p>

          </div>


          {/* PROPERTY GRID */}

          {properties && properties.length > 0 ? (

            <div className="mt-12 grid gap-8 lg:grid-cols-3">

              {properties.map((property) => {

                const investorCount =
                  investorCounts[property.id] || 0;

                return (

                  <article
                    key={property.id}
                    className="
                      group
                      overflow-hidden
                      border
                      border-neutral-200
                      bg-white
                      transition
                      duration-500
                      hover:-translate-y-1
                      hover:shadow-2xl
                    "
                  >

                    {/* PROPERTY IMAGE */}

                    <div className="relative h-72 overflow-hidden bg-neutral-900">

                      {property.image_url ? (

                        <img
                          src={property.image_url}
                          alt={property.title}
                          className="
                            h-full
                            w-full
                            object-cover
                            transition
                            duration-700
                            group-hover:scale-105
                          "
                        />

                      ) : (

                        <div className="flex h-full items-center justify-center bg-neutral-900">

                          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-white/40">
                            BlackStone Property
                          </span>

                        </div>

                      )}


                      {/* STATUS */}

                      <div className="absolute left-5 top-5 bg-black px-4 py-2 text-xs font-bold uppercase tracking-wider text-white">
                        Active Opportunity
                      </div>


                      {/* ROI */}

                      {property.expected_roi !== null && (

                        <div className="absolute right-5 top-5 bg-[#c7a86b] px-4 py-2 text-sm font-bold text-black">
                          {property.expected_roi}% ROI
                        </div>

                      )}

                    </div>


                    {/* PROPERTY CONTENT */}

                    <div className="p-7">

                      {/* LOCATION */}

                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
                        {property.city}, {property.country}
                      </p>


                      {/* TITLE */}

                      <h3 className="mt-3 text-2xl font-semibold tracking-tight">
                        {property.title}
                      </h3>


                      {/* DESCRIPTION */}

                      {property.description && (

                        <p className="mt-4 line-clamp-2 text-sm leading-6 text-neutral-500">
                          {property.description}
                        </p>

                      )}


                      {/* KEY INFORMATION */}

                      <div className="mt-7 grid grid-cols-2 border-y border-neutral-200">

                        <div className="border-r border-neutral-200 py-5 pr-4">

                          <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-neutral-500">
                            Property Value
                          </p>

                          <p className="mt-2 text-lg font-semibold">

                            $
                            {Number(
                              property.total_value || 0
                            ).toLocaleString()}

                          </p>

                        </div>


                        <div className="py-5 pl-4">

                          <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-neutral-500">
                            Minimum Investment
                          </p>

                          <p className="mt-2 text-lg font-semibold">

                            $
                            {Number(
                              property.minimum_investment || 0
                            ).toLocaleString()}

                          </p>

                        </div>

                      </div>


                      {/* INVESTOR INFORMATION */}

                      <div className="mt-7 border-b border-neutral-200 pb-6">

                        <div className="flex items-center justify-between">

                          <div>

                            <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-neutral-500">
                              Investors
                            </p>

                            <p className="mt-2 text-2xl font-semibold">
                              {investorCount}
                            </p>

                          </div>


                          <div className="text-right">

                            <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-neutral-500">
                              Participation
                            </p>

                            <p className="mt-2 text-sm font-bold text-[#9b7a3f]">
                              {investorCount === 0
                                ? "Be the first"
                                : "Investors participating"}
                            </p>

                          </div>

                        </div>

                      </div>


                      {/* INVEST BUTTON */}

                      <div className="mt-7">

                        <InvestButton
                          propertyId={property.id}
                          minimumInvestment={
                            Number(
                              property.minimum_investment || 0
                            )
                          }
                          propertyName={
                            property.title
                          }
                          location={`${property.city}, ${property.country}`}
                        />

                      </div>

                    </div>

                  </article>

                );
              })}

            </div>

          ) : (

            /* EMPTY STATE */

            <div className="mt-12 border border-dashed border-neutral-300 bg-white px-6 py-24 text-center">

              <div className="mx-auto max-w-xl">

                <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#9b7a3f]">
                  BlackStone Marketplace
                </p>

                <h2 className="mt-5 text-3xl font-semibold">
                  Opportunities coming soon
                </h2>

                <p className="mt-4 leading-7 text-neutral-500">
                  New real estate investment opportunities will
                  appear here once they are published on the platform.
                </p>

              </div>

            </div>

          )}

        </div>

      </section>


      {/* MARKETPLACE CTA */}

      <section className="bg-neutral-950 px-6 py-20 text-white lg:px-8">

        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-center">

          <div>

            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#d8bd83]">
              BlackStone
            </p>

            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              Build a portfolio around real assets.
            </h2>

          </div>

        </div>

      </section>

    </main>
  );
}
