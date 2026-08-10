"use client";

import { useState } from "react";
import InvestmentModal from "@/components/investment/InvestmentModal";

export default function InvestButton({
propertyId,
minimumInvestment,
propertyName,
location,
}: {
propertyId: string;
minimumInvestment: number;
propertyName: string;
location: string;
}) {
const [open, setOpen] = useState(false);

return (
<div className="mt-6">

  <button
    type="button"
    onClick={() => setOpen(true)}
    className="
      group
      flex
      w-full
      items-center
      justify-center
      gap-3
      bg-black
      px-6
      py-4
      text-sm
      font-bold
      tracking-wide
      text-white
      transition
      duration-300
      hover:bg-neutral-800
      focus:outline-none
      focus:ring-2
      focus:ring-[#c7a86b]
      focus:ring-offset-2
    "
  >
    <span>
      Invest in this opportunity
    </span>

    <span
      className="
        text-[#d8bd83]
        transition-transform
        duration-300
        group-hover:translate-x-1
      "
    >
      →
    </span>
  </button>

  {open && (
    <InvestmentModal
      propertyId={propertyId}
      minimumInvestment={minimumInvestment}
      propertyName={propertyName}
      location={location}
      onClose={() => setOpen(false)}
    />
  )}

</div>

);
}
