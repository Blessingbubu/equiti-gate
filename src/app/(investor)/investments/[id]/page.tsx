import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function InvestmentDetailsPage({
  params,
}: {
  params: Promise<{
    id: string;
  }>;
}) {
  const { id } = await params;

  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: investment, error } = await supabase
    .from("investments")
    .select("*")
    .eq("id", id)
    .eq("user_id", user.id)
    .single();

  if (error || !investment) {
    return (
      <main className="min-h-screen bg-[#f7f6f2] px-6 py-12 text-neutral-950 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <Link
            href="/dashboard"
            className="text-sm font-bold text-[#9b7a3f]"
          >
            ← Back to Dashboard
          </Link>

          <div className="mt-8 border border-neutral-200 bg-white p-10 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#9b7a3f]">
              BlackStone
            </p>

            <h1 className="mt-4 text-3xl font-semibold">
              Investment Not Found
            </h1>

            <p className="mt-4 text-neutral-500">
              We could not find this investment in your portfolio.
            </p>
          </div>
        </div>
      </main>
    );
  }

  let daysPassed = 0;

  if (investment.start_date) {
    const startDate = new Date(investment.start_date);
    const today = new Date();

    daysPassed = Math.floor(
      (today.getTime() - startDate.getTime()) /
        (1000 * 60 * 60 * 24)
    );

    if (daysPassed < 0) {
      daysPassed = 0;
    }
  }

  const durationDays = Number(
    investment.duration_days || 0
  );

  const daysRemaining = Math.max(
    durationDays - daysPassed,
    0
  );

  const investmentAmount = Number(
    investment.amount || 0
  );

  const totalReturn = Number(
    investment.total_return || 0
  );

  const expectedProfit =
    Number(
      investment.total_expected_profit || 0
    ) ||
    Math.max(
      totalReturn - investmentAmount,
      0
    );

  const profitPaid = Number(
    investment.profit_paid || 0
  );

  const dailyProfit = Number(
    investment.daily_profit || 0
  );

  const weeklyProfit = Number(
    investment.weekly_profit || 0
  );

  const roi = Number(
    investment.roi_percentage ||
      investment.monthly_roi ||
      0
  );

  const progress =
    durationDays > 0
      ? Math.min(
          (daysPassed / durationDays) * 100,
          100
        )
      : 0;

  const status =
    investment.status || "Pending";

  const statusLabel =
    status === "Active"
      ? "Active Investment"
      : status;

  return (
    <main className="min-h-screen bg-[#f7f6f2] text-neutral-950">

      {/* HEADER */}

      <section className="bg-neutral-950 px-6 py-10 text-white lg:px-8">

        <div className="mx-auto max-w-7xl">

          <Link
            href="/dashboard"
            className="text-sm font-semibold text-white/60 transition hover:text-white"
          >
            ← Back to Dashboard
          </Link>

          <div className="mt-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">

            <div>

              <p className="text-xs font-bold uppercase tracking-[0.35em] text-[#d8bd83]">
                My Investment
              </p>

              <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
                {investment.property_name}
              </h1>

              <p className="mt-3 text-white/50">
                {investment.location}
              </p>

            </div>

            <div>

              <span
                className={`
                  inline-flex
                  items-center
                  border
                  px-4
                  py-2
                  text-xs
                  font-bold
                  uppercase
                  tracking-wider
                  ${
                    status === "Active"
                      ? "border-[#c7a86b]/40 bg-[#c7a86b]/10 text-[#d8bd83]"
                      : "border-white/20 bg-white/5 text-white/70"
                  }
                `}
              >
                <span className="mr-2 h-2 w-2 rounded-full bg-[#c7a86b]" />
                {statusLabel}
              </span>

            </div>

          </div>

        </div>

      </section>


      {/* MAIN CONTENT */}

      <section className="px-6 py-12 lg:px-8">

        <div className="mx-auto max-w-7xl">

          <div className="grid gap-8 lg:grid-cols-[1.4fr_0.8fr]">

            {/* LEFT */}

            <div className="space-y-8">

              {/* INVESTMENT OVERVIEW */}

              <section className="border border-neutral-200 bg-white shadow-sm">

                <div className="border-b border-neutral-200 px-8 py-7">

                  <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#9b7a3f]">
                    Investment Overview
                  </p>

                  <h2 className="mt-3 text-2xl font-semibold">
                    Your position in this opportunity
                  </h2>

                </div>


                <div className="grid sm:grid-cols-2">

                  <DetailCard
                    label="Investment Amount"
                    value={`$${investmentAmount.toLocaleString(
                      undefined,
                      {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      }
                    )}`}
                  />

                  <DetailCard
                    label="Expected ROI"
                    value={`${roi}%`}
                    gold
                  />

                  <DetailCard
                    label="Expected Profit"
                    value={`$${expectedProfit.toFixed(2)}`}
                  />

                  <DetailCard
                    label="Total Return"
                    value={`$${totalReturn.toFixed(2)}`}
                    gold
                  />

                </div>

              </section>


              {/* EARNINGS */}

              <section className="border border-neutral-200 bg-white shadow-sm">

                <div className="border-b border-neutral-200 px-8 py-7">

                  <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#9b7a3f]">
                    Earnings
                  </p>

                  <h2 className="mt-3 text-2xl font-semibold">
                    Investment performance
                  </h2>

                </div>


                <div className="grid gap-px bg-neutral-200 sm:grid-cols-3">

                  <PerformanceCard
                    label="Daily Profit"
                    value={`$${dailyProfit.toFixed(2)}`}
                  />

                  <PerformanceCard
                    label="Weekly Profit"
                    value={`$${weeklyProfit.toFixed(2)}`}
                  />

                  <PerformanceCard
                    label="Profit Received"
                    value={`$${profitPaid.toFixed(2)}`}
                  />

                </div>

              </section>


              {/* TIMELINE */}

              <section className="border border-neutral-200 bg-white p-8 shadow-sm">

                <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#9b7a3f]">
                  Investment Timeline
                </p>

                <h2 className="mt-3 text-2xl font-semibold">
                  Investment period
                </h2>


                <div className="mt-8 grid gap-6 sm:grid-cols-3">

                  <TimelineItem
                    label="Start Date"
                    value={
                      investment.start_date
                        ? new Date(
                            investment.start_date
                          ).toLocaleDateString()
                        : "-"

                  />

                  <TimelineItem
                    label="Maturity Date"
                    value={
                      investment.maturity_date
                        ? new Date(
                            investment.maturity_date
                          ).toLocaleDateString()
                        : "-"
                    }
                  />

                  <TimelineItem
                    label="Days Remaining"
                    value={`${daysRemaining} days`}
                  />

                </div>

              </section>


              {/* PROGRESS */}

              <section className="border border-neutral-200 bg-white p-8 shadow-sm">

                <div className="flex items-end justify-between gap-4">

                  <div>

                    <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#9b7a3f]
