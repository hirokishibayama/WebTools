"use client";

import { useEffect, useRef } from "react";
import { ADSENSE_CLIENT, ADSENSE_SLOTS, type AdSlotName } from "@/lib/ads";

type AdSlotProps = {
  slot: AdSlotName;
  className?: string;
};

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

/**
 * Google AdSense unit.
 * - Development: dashed placeholder so the layout can be checked.
 * - Production without a client or slot ID: renders nothing (no empty boxes for readers).
 * - Production with client and slot ID: real responsive ad unit.
 */
export function AdSlot({ slot, className = "" }: AdSlotProps) {
  const pushed = useRef(false);
  const clientId = ADSENSE_CLIENT;
  const slotId = ADSENSE_SLOTS[slot];
  const isDev = process.env.NODE_ENV === "development";

  useEffect(() => {
    if (!clientId || !slotId || isDev || pushed.current) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      pushed.current = true;
    } catch (error) {
      console.warn("[ads] push failed", error);
    }
  }, [clientId, slotId, isDev]);

  if (isDev) {
    return (
      <aside aria-label="Ad placeholder" data-ad-slot={slot} className={`ad-slot ad-slot--placeholder ${className}`}>
        Ad slot ({slot})
      </aside>
    );
  }

  if (!clientId || !slotId) return null;

  return (
    <aside aria-label="Advertisement" data-ad-slot={slot} className={`ad-slot ${className}`}>
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client={clientId}
        data-ad-slot={slotId}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}
