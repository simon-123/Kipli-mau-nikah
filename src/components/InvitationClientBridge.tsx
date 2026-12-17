"use client";

import React, { useMemo, useSyncExternalStore } from "react";
import { useSearchParams } from "next/navigation";
import { resolveTheme } from "@/lib/themes";
import {
  CLIENTS_CHANGED_EVENT,
  parseSavedClients,
  readClientsRaw,
} from "@/lib/client-store";
import { InvitationExperience } from "@/components/InvitationExperience";

export function InvitationClientBridge({
  slug,
  guestOnly = false,
}: {
  slug: string;
  guestOnly?: boolean;
}) {
  const searchParams = useSearchParams();
  const to = searchParams.get("to") ?? undefined;

  const rawClients = useSyncExternalStore(
    (onStoreChange) => {
      const handler = () => onStoreChange();
      window.addEventListener("storage", handler);
      window.addEventListener(CLIENTS_CHANGED_EVENT, handler);
      return () => {
        window.removeEventListener("storage", handler);
        window.removeEventListener(CLIENTS_CHANGED_EVENT, handler);
      };
    },
    () => readClientsRaw(),
    () => null
  );

  const customRecord = useMemo(() => {
    const clients = parseSavedClients(rawClients);
    return clients.find((c) => c.slug === slug);
  }, [rawClients, slug]);

  if (customRecord) {
    return (
      <InvitationExperience
        key={`custom-${customRecord.slug}-${customRecord.baseThemeId}`}
        initialThemeId={customRecord.baseThemeId}
        initialGuestName={to}
        customConfig={customRecord.config}
        customSlug={customRecord.slug}
        guestOnly={guestOnly}
      />
    );
  }

  const fallbackTheme = resolveTheme(slug);
  return (
    <InvitationExperience
      key={`theme-${fallbackTheme.id}`}
      initialThemeId={fallbackTheme.id}
      initialGuestName={to}
      guestOnly={guestOnly}
    />
  );
}
