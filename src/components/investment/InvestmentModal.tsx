
"use client";

import { useState } from "react";
import { createInvestment } from "@/app/(investor)/properties/actions";

export default function InvestmentModal({
propertyId,
minimumInvestment,
propertyName,
location,
onClose,
}: {
propertyId: string;
minimumInvestment: number;
propertyName: string;
location: string;
onClose: () => void;
}) {
const [amount, setAmount] = useState(minimumInvestment);
const [plan, setPlan] = useState("Quarterly");
const [loading, setLoading] = useState(false);

const selectedPlan =
plan === "Quarterly"
? {
name: "Quarterly",
days: 90,
roi: 8,
}
: {
name: "Half Year",
days: 180,
roi: 10,
};

const monthlyProfit = amount * (selectedPlan.roi / 100);

const weeklyProfit = monthlyProfit / 4;

const totalProfit =
monthlyProfit * (selectedPlan.days / 30);

async function handleInvest() {
setLoading(true);

try {
  await createInvestment(
    propertyId,
    amount,
    selectedPlan.name,
    selectedPlan.days,
    selectedPlan.roi,
    monthlyProfit,
    weeklyProfit,
    totalProfit
  );

  window.location.href = "/dashboard";
} catch (error: any) {
  alert(error.message);
}

setLoading(false);

}

return (
<div
className="
fixed
inset-0
z-[100]
flex
items-center
justify-center
bg-black/75
px-4
py-8
backdrop-blur-sm
"
>

  <div
    className="
      relative
      max-h-[90vh]
      w-full
      max-w-xl
      overflow-y-auto
      border
      border-neutral-200
      bg-[#f7f6f2]
      shadow-2xl
    "
  >

    {/* HEADER */}

    <div className="border-b border-neutral-200 bg-black px-7 py-7 text-white">

      <div className="flex items-start justify-between gap-5">

        <div>

          <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#d8bd83]">
            BlackStone Investment
          </p>

          <h2 className="mt-3 text-2xl font-semibold tracking-tight">
            {propertyName}
          </h2>

          <p className="mt-2 text-sm text-white/50">
            {location}
          </p>

        </div>

        <button
          type="button"
          onClick={onClose}
          className="
            flex
            h-9
            w-9
            shrink-0
            items-center
            justify-center
            border
            border-white/20
            text-lg
            text-white/60
            transition
            hover:border-white/40
            hover:text-white
          "
          aria-label="Close investment modal"
        >
          ×
        </button>

      </div>

    </div>

    {/* FORM */}

    <div className="p-7">

      {/* INVESTMENT AMOUNT */}

      <div>

        <label
          htmlFor="investment-amount"
          className="text-xs font-bold uppercase tracking-[0.18em] text-neutral-500"
        >
          Investment Amount
        </label>

        <div className="relative mt-3">

          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg font-semibold text-neutral-400">
            $
          </span>

          <input
            id="investment-amount"
            type="number"
            value={amount}
            min={minimumInvestment}
            onChange={(e) =>
              setAmount(Number(e.target.value))
            }
            className="
              w-full
              border
              border-neutral-300
              bg-white
              py-4
              pl-9
              pr-4
              text-xl
              font-semibold
              outline-none
              transition
              focus:border-[#b08b4b]
              focus:ring-1
              focus:ring-[#b08b4b]
            "
          />

        </div>

        <p className="mt-2 text-xs text-neutral-400">
          Minimum investment: $
          {Number(minimumInvestment || 0).toLocaleString()}
        </p>

      </div>

      {/* PLAN */}

      <div className="mt-7">

        <label
          htmlFor="investment-plan"
          className="text-xs font-bold uppercase tracking-[0.18em] text-neutral-500"
        >
          Investment Plan
        </label>

        <select
          id="investment-plan"
          value={plan}
          onChange={(e) => setPlan(e.target.value)}
          className="
            mt-3
            w-full
            border
            border-neutral-300
            bg-white
            px-4
            py-4
            text-sm
            font-semibold
            outline-none
            transition
            focus:border-[#b08b4b]
            focus:ring-1
            focus:ring-[#b08b4b]
          "
        >

          <option value="Quarterly">
            Quarterly — 90 Days
          </option>

          <option value="Half Year">
            Half Year — 180 Days
          </option>

        </select>

      </div>

      {/* PLAN SUMMARY */}

      <div className="mt-8 border border-neutral-200 bg-white">

        <div className="border-b border-neutral-200 px-5 py-4">

          <p className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-400">
            Investment Summary
          </p>

        </div>

        <div className="divide-y divide-neutral-100">

          <SummaryRow
            label="Lock Period"
            value={`${selectedPlan.days} days`}
          />

          <SummaryRow
            label="Expected ROI"
            value={`${selectedPlan.roi}%`}
            highlighted
          />

          <SummaryRow
            label="Estimated Weekly Profit"
            value={`$${weeklyProfit.toFixed(2)}`}
          />

          <SummaryRow
            label="Estimated Total Profit"
            value={`$${totalProfit.toFixed(2)}`}
            highlighted
          />

        </div>

      </div>

      {/* NOTICE */}

      <div className="mt-6 border-l-2 border-[#c7a86b] bg-[#eee9dd] px-4 py-3">

        <p className="text-xs leading-5 text-neutral-600">
          Review the investment amount and selected plan carefully
          before confirming your investment.
        </p>

      </div>

      {/* ACTIONS */}

      <div className="mt-7 grid grid-cols-2 gap-3">

        <button
          type="button"
          onClick={onClose}
          disabled={loading}
          className="
            border
            border-neutral-300
            bg-white
            py-4
            text-sm
            font-bold
            text-neutral-700
            transition
            hover:bg-neutral-100
            disabled:cursor-not-allowed
            disabled:opacity-50
          "
        >
          Cancel
        </button>

        <button
          type="button"
          disabled={loading}
          onClick={handleInvest}
          className="
            bg-black
            py-4
            text-sm
            font-bold
            text-white
            transition
            hover:bg-neutral-800
            disabled:cursor-not-allowed
            disabled:opacity-60
          "
        >
          {loading
            ? "Processing..."
            : "Confirm Investment"}
        </button>

      </div>

    </div>

  </div>

</div>

);
}

function SummaryRow({
label,
value,
highlighted = false,
}: {
label: string;
value: string;
highlighted?: boolean;
}) {
return (
<div className="flex items-center justify-between gap-5 px-5 py-4">

  <span className="text-sm text-neutral-500">
    {label}
  </span>

  <span
    className={
      highlighted
        ? "text-sm font-bold text-[#9b7a3f]"
        : "text-sm font-semibold text-neutral-900"
    }
  >
    {value}
  </span>

</div>

);
}
