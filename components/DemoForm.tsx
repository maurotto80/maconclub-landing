"use client";

import React from "react";
import DemoModal from "@/components/DemoModal";

export default function DemoForm() {

  const [open, setOpen] = React.useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="w-full rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 sm:w-auto"
      >
        Richiedi una demo gratuita
      </button>

      <DemoModal
        open={open}
        onClose={() => setOpen(false)}
      />
    </>
  );
}