import React, { Suspense } from "react";
import { AdminBuilder } from "@/components/AdminBuilder";

export default function BuilderPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#FAF7F2] text-[#1E1A16] font-serif italic text-xl">
          Memuat Atelier Admin Builder...
        </div>
      }
    >
      <AdminBuilder />
    </Suspense>
  );
}
