import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import { checkInvestmentMaturity } from "@/lib/investment/checkMaturity";
import { settleCompletedInvestments } from "@/lib/investment/settleInvestment";



function StatCard({
  label,
  value,
  accent = false,
}: {
  label: string;
  value: string | number;
  accent?: boolean;
}) {
  return (
    <div
      className={`
        border
        border-neutral-200
        bg-white
        p-6
        shadow-sm
        transition
        hover:-translate-y-0.5
        hover:shadow-lg
        ${accent ? "border-[#c7a86b]/40" : ""}
      `}
    >
      <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-neutral-400">
        {label}
      </p>

      <p
        className={`
          mt-3
          text-2xl
          font-semibold
          tracking-tight
          ${accent ? "text-[#9b7a3f]" : "text-neutral-950"}
        `}
      >
        {value}
      </p>
    </div>
  );
}



function StatusBadge({
  status,
}: {
  status: string;
}) {
  const normalized = status?.toLowerCase();

  const active =
    normalized === "active" ||
    normalized === "approved";

  const completed =
    normalized === "completed" ||
    normalized === "matured";

  return (
    <span
      className={`
        inline-flex
        items-center
        border
        px-3
        py-1.5
        text-[10px]
        font-bold
        uppercase
        tracking-[0.15em]
        ${
          completed
            ? "border-neutral-200 bg-neutral-100 text-neutral-600"
            : active
              ? "border-[#c7a86b]/40 bg-[#f8f3e8] text-[#8d6c32]"
              : "border-neutral-200 bg-neutral-50 text-neutral-500"
        }
      `}
    >
      <span
        className={`
          mr-2
          h-1.5
          w-1.5
          rounded-full
          ${
            completed
              ? "bg-neutral-400"
              : active
                ? "bg-[#c7a86b]"
                : "bg-neutral-300"
          }
        `}
      />

      {status}
    </span>
  );
}



export default async function DashboardPage() {
  const supabase = await createClient();



  const {
    data: {
      user,
    },
  } = await supabase.auth.getUser();



  if (!user) {
    redirect("/login");
  }



  /*
    BLACKSTONE INVESTMENT ENGINE

    Keep the existing maturity and settlement
    logic untouched.
  */

  await checkInvestmentMaturity(user.id);

  await settleCompletedInvestments(user.id);



  const {
    data: profile,
  } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();



  const {
    data: investments,
  } = await supabase
    .from("investments")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", {
      ascending: false,
    });



  const {
    data: wallet,
  } = await supabase
    .from("wallets")
    .select("*")
    .eq("user_id", user.id)
    .single();



  const {
    data: transactions,
  } = await supabase
    .from("transactions")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", {
      ascending: false,
    })
    .limit(5);



  const totalInvested =
    investments?.reduce(
      (total, item) =>
        total +
        Number(item.amount || 0),
      0
    ) || 0;



  const activeInvestments =
    investments?.filter(
      (item) =>
        item.status === "Active"
    ).length || 0;



  const expectedProfit =
    investments?.reduce(
      (total, item) =>
        total +
        Number(
          item.total_expected_profit || 0
        ),
      0
    ) || 0;



  const totalProfitPaid =
    investments?.reduce(
      (total, item) =>
        total +
        Number(
          item.profit_paid || 0
        ),
      0
    ) || 0;



  const weeklyIncome =
    investments?.reduce(
      (total, item) =>
        total +
        Number(
          item.weekly_profit || 0
        ),
      0
    ) || 0;



  return (
    <main className="min-h-screen bg-[#f7f6f2] text-neutral-950">

      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-6 lg:px-8">



        {/* HEADER */}

        <section
          className="
            relative
            overflow-hidden
            bg-neutral-950
            px-7
            py-10
            text-white
            shadow-xl
            sm:px-10
            sm:py-12
          "
        >

          <div
            className="
              absolute
              right-0
              top-0
              h-48
              w-48
              rounded-full
              bg-[#c7a86b]/10
              blur-3xl
            "
          />



          <div className="relative z-10">

            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">

              <div>

                <div className="mb-5 flex items-center gap-3">

                  <span className="h-px w-10 bg-[#c7a86b]" />

                  <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#d8bd83]">
                    BlackStone Investor Portal
                  </p>

                </div>



                <h1
                  className="
                    text-3xl
                    font-semibold
                    tracking-[-0.03em]
                    sm:text-5xl
                  "
                >
                  Welcome,{" "}
                  {profile?.full_name || "Investor"}
                </h1>



                <p className="mt-4 max-w-2xl text-sm leading-7 text-white/55 sm:text-base">
                  Monitor your real estate portfolio,
                  investment performance and available
                  opportunities from one place.
                </p>

              </div>



              <div className="flex flex-wrap gap-3">

                <Link
                  href="/properties"
                  className="
                    bg-[#c7a86b]
                    px-6
                    py-3
                    text-xs
                    font-bold
                    uppercase
                    tracking-wider
                    text-black
                    transition
                    hover:bg-[#d8bd83]
                  "
                >
                  Explore Properties
                </Link>

              </div>

            </div>



            <div
              className="
                mt-10
                grid
                border-t
                border-white/10
                pt-7
                sm:grid-cols-3
              "
            >

              <div className="border-white/10 sm:border-r sm:px-6 sm:first:pl-0">

                <p className="text-[10px] uppercase tracking-[0.2em] text-white/35">
                  Portfolio
                </p>

                <p className="mt-2 text-lg font-semibold">
                  ${totalInvested.toFixed(2)}
                </p>

              </div>



              <div className="mt-5 border-white/10 sm:mt-0 sm:border-r sm:px-6">

                <p className="text-[10px] uppercase tracking-[0.2em] text-white/35">
                  Active Positions
                </p>

                <p className="mt-2 text-lg font-semibold">
                  {activeInvestments}
                </p>

              </div>



              <div className="mt-5 sm:mt-0 sm:px-6 sm:last:pr-0">

                <p className="text-[10px] uppercase tracking-[0.2em] text-white/35">
                  Expected Returns
                </p>

                <p className="mt-2 text-lg font-semibold text-[#d8bd83]">
                  ${expectedProfit.toFixed(2)}
                </p>

              </div>

            </div>

          </div>

        </section>



        {/* PORTFOLIO SNAPSHOT */}

        <section className="mt-6">

          <div className="mb-4">

            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#9b7a3f]">
              Portfolio Overview
            </p>

            <h2 className="mt-2 text-2xl font-semibold tracking-tight">
              Your financial position
            </h2>

          </div>



          <div
            className="
              grid
              gap-4
              sm:grid-cols-2
              lg:grid-cols-3
              xl:grid-cols-6
            "
          >

            <StatCard
              label="Wallet Balance"
              value={`$${Number(
                wallet?.balance || 0
              ).toFixed(2)}`}
            />



            <StatCard
              label="Total Invested"
              value={`$${totalInvested.toFixed(2)}`}
              accent
            />



            <StatCard
              label="Active Investments"
              value={activeInvestments}
            />



            <StatCard
              label="Portfolio Value"
              value={`$${totalInvested.toFixed(2)}`}
            />



            <StatCard
              label="Expected Profit"
              value={`$${expectedProfit.toFixed(2)}`}
              accent
            />



            <StatCard
              label="Weekly Income"
              value={`$${weeklyIncome.toFixed(2)}`}
            />

          </div>

        </section>



        {/* QUICK ACTIONS */}

        <section className="mt-8">

          <div className="grid gap-4 md:grid-cols-3">

            <Link
              href="/deposit"
              className="
                group
                border
                border-neutral-200
                bg-white
                p-6
                transition
                hover:border-[#c7a86b]
                hover:shadow-lg
              "
            >

              <div className="flex items-center justify-between">

                <div>

                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400">
                    Funding
                  </p>

                  <h3 className="mt-2 text-lg font-semibold">
                    Deposit Funds
                  </h3>

                </div>

                <span className="text-xl text-[#9b7a3f]">
                  ↑
                </span>

              </div>

              <p className="mt-4 text-sm text-neutral-500">
                Add funds to your BlackStone wallet.
              </p>

            </Link>



            <Link
              href="/withdraw"
              className="
                group
                border
                border-neutral-200
                bg-white
                p-6
                transition
                hover:border-[#c7a86b]
                hover:shadow-lg
              "
            >

              <div className="flex items-center justify-between">

                <div>

                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400">
                    Liquidity
                  </p>

                  <h3 className="mt-2 text-lg font-semibold">
                    Withdraw Funds
                  </h3>

                </div>

                <span className="text-xl text-[#9b7a3f]">
                  ↓
                </span>

              </div>

              <p className="mt-4 text-sm text-neutral-500">
                Manage your available withdrawals.
              </p>

            </Link>



            <Link
              href="/properties"
              className="
                group
                bg-neutral-950
                p-6
                text-white
                transition
                hover:bg-neutral-800
              "
            >

              <div className="flex items-center justify-between">

                <div>

                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">
                    Opportunities
                  </p>

                  <h3 className="mt-2 text-lg font-semibold">
                    Explore Properties
                  </h3>

                </div>

                <span className="text-xl text-[#d8bd83]">
                  →
                </span>

              </div>

              <p className="mt-4 text-sm text-white/45">
                Discover available real estate opportunities.
              </p>

            </Link>

          </div>

        </section>



        {/* INVESTMENTS */}

        <section className="mt-10">

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">

            <div>

              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#9b7a3f]">
                Portfolio Holdings
              </p>

              <h2 className="mt-2 text-3xl font-semibold tracking-tight">
                My Investments
              </h2>

            </div>



            <Link
              href="/investments"
              className="
                text-sm
                font-bold
                underline
                decoration-[#c7a86b]
                decoration-2
                underline-offset-8
              "
            >
              View all →
            </Link>

          </div>



          <div className="mt-6 space-y-5">

            {investments && investments.length > 0 ? (

              investments.slice(0, 3).map((investment) => (

                <article
                  key={investment.id}
                  className="
                    overflow-hidden
                    border
                    border-neutral-200
                    bg-white
                    shadow-sm
                    transition
                    hover:shadow-lg
                  "
                >

                  <div className="border-b border-neutral-200 bg-[#faf9f6] px-6 py-5 sm:px-8">

                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">

                      <div>

                        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400">
                          Real Estate Position
                        </p>

                        <h3 className="mt-2 text-xl font-semibold tracking-tight">
                          {investment.property_name}
                        </h3>

                        <p className="mt-1 text-sm text-neutral-500">
                          {investment.location}
                        </p>

                      </div>



                      <StatusBadge
                        status={investment.status}
                      />

                    </div>

                  </div>



                  <div className="px-6 py-6 sm:px-8">

                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

                      <div>

                        <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                          Investment
                        </p>

                        <p className="mt-2 text-lg font-semibold">
                          $
                          {Number(
                            investment.amount || 0
                          ).toFixed(2)}
                        </p>

                      </div>



                      <div>

                        <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                          Investment Plan
                        </p>

                        <p className="mt-2 text-lg font-semibold">
                          {investment.investment_plan || "—"}
                        </p>

                      </div>



                      <div>

                        <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                          Monthly ROI
                        </p>

                        <p className="mt-2 text-lg font-semibold text-[#9b7a3f]">
                          {investment.monthly_roi || 0}%
                        </p>

                      </div>



                      <div>

                        <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                          Weekly Profit
                        </p>

                        <p className="mt-2 text-lg font-semibold">
                          $
                          {Number(
                            investment.weekly_profit || 0
                          ).toFixed(2)}
                        </p>

                      </div>

                    </div>



                    <div
                      className="
                        mt-7
                        grid
                        gap-6
                        border-t
                        border-neutral-200
                        pt-6
                        sm:grid-cols-2
                        lg:grid-cols-4
                      "
                    >

                      <div>

                        <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                          Profit Received
                        </p>

                        <p className="mt-2 font-semibold text-[#9b7a3f]">
                          $
                          {Number(
                            investment.profit_paid || 0
                          ).toFixed(2)}
                        </p>

                      </div>



                      <div>

                        <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                          Expected Profit
                        </p>

                        <p className="mt-2 font-semibold">
                          $
                          {Number(
                            investment.total_expected_profit || 0
                          ).toFixed(2)}
                        </p>

                      </div>



                      <div>

                        <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                          Principal
                        </p>

                        <p className="mt-2 font-semibold">
                          {investment.principal_status || "—"}
                        </p>

                      </div>



                      <div>

                        <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                          Next Payment
                        </p>

                        <p className="mt-2 font-semibold">

                          {investment.next_profit_date
                            ? new Date(
                                investment.next_profit_date
                              ).toLocaleDateString()
                            : "N/A"}

                        </p>

                      </div>

                    </div>



                    <div className="mt-7 flex justify-end">

                      <Link
                        href={`/investments/${investment.id}`}
                        className="
                          bg-neutral-950
                          px-6
                          py-3
                          text-xs
                          font-bold
                          uppercase
                          tracking-wider
                          text-white
                          transition
                          hover:bg-neutral-800
                        "
                      >
                        View Investment
                      </Link>

                    </div>

                  </div>

                </article>

              ))

            ) : (

              <div
                className="
                  border
                  border-dashed
                  border-neutral-300
                  bg-white
                  px-6
                  py-20
                  text-center
                "
              >

                <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-neutral-400">
                  Portfolio empty
                </p>

                <h3 className="mt-3 text-2xl font-semibold">
                  No investments yet
                </h3>

                <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-neutral-500">
                  Explore available BlackStone properties
                  and begin building your real estate portfolio.
                </p>

                <Link
                  href="/properties"
                  className="
                    mt-7
                    inline-block
                    bg-neutral-950
                    px-7
                    py-3
                    text-xs
                    font-bold
                    uppercase
                    tracking-wider
                    text-white
                  "
                >
                  Explore Properties
                </Link>

              </div>

            )}

          </div>

        </section>



        {/* RECENT ACTIVITY */}

        <section className="mt-10">

          <div className="border border-neutral-200 bg-white p-6 shadow-sm sm:p-8">

            <div className="flex items-end justify-between">

              <div>

                <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#9b7a3f]">
                  Account Activity
                </p>

                <h2 className="mt-2 text-2xl font-semibold">
                  Recent Transactions
                </h2>

              </div>

            </div>



            <div className="mt-6 divide-y divide-neutral-200">

              {transactions?.length ? (

                transactions.map((transaction) => (

                  <div
                    key={transaction.id}
                    className="
                      flex
                      flex-col
                      gap-2
                      py-5
                      sm:flex-row
                      sm:items-center
                      sm:justify-between
                    "
                  >

                    <div>

                      <p className="font-semibold">
                        {transaction.description ||
                          transaction.type}
                      </p>

                      <p className="mt-1 text-xs text-neutral-400">
                        {new Date(
                          transaction.created_at
                        ).toLocaleDateString()}
                      </p>

                    </div>



                    <p className="font-semibold">
                      $
                      {Number(
                        transaction.amount || 0
                      ).toFixed(2)}
                    </p>

                  </div>

                ))

              ) : (

                <p className="py-8 text-sm text-neutral-500">
                  No recent activity.
                </p>

              )}

            </div>

          </div>

        </section>



        {/* FOOTER */}

        <footer className="mt-12 border-t border-neutral-200 py-8">

          <div className="flex flex-col justify-between gap-3 text-xs text-neutral-400 sm:flex-row">

            <p className="font-bold uppercase tracking-[0.2em] text-neutral-500">
              BlackStone
            </p>

            <p>
              Real Estate Investment Platform
            </p>

          </div>

        </footer>

      </div>

    </main>
  );
}
