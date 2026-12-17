import React, { Suspense } from "react";
import { InvitationClientBridge } from "@/components/InvitationClientBridge";

export function generateStaticParams() {
  return [
    { theme: "old-money" },
    { theme: "heritage" },
    { theme: "aceh" },
    { theme: "batak" },
    { theme: "minang" },
    { theme: "betawi" },
    { theme: "sunda" },
    { theme: "bali" },
    { theme: "bugis" },
    { theme: "papua" },
    { theme: "botanical" },
    { theme: "black-tie" },
    { theme: "kipli" },
    { theme: "ananda-rafi" },
  ];
}

export default async function InvitationThemePage({
  params,
}: {
  params: Promise<{ theme: string }>;
}) {
  const { theme } = await params;

  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#FAF7F2] text-[#1E1A16] font-serif italic text-xl">
          Menyiapkan undangan...
        </div>
      }
    >
      <InvitationClientBridge slug={theme} />
    </Suspense>
  );
}
