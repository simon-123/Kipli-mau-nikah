import React, { Suspense } from "react";
import { InvitationClientBridge } from "@/components/InvitationClientBridge";

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#FAF7F2] text-[#1E1A16] font-serif italic text-xl">
          The Wedding Of Ananda &amp; Rafi...
        </div>
      }
    >
      <InvitationClientBridge slug="kipli" guestOnly={true} />
    </Suspense>
  );
}
