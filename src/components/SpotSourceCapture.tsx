"use client";

import { useEffect } from "react";
import { captureFirstTouchSource } from "@/lib/spot-source";

/**
 * Remembers the first UTM landing, or an external referrer when there is no
 * UTM. localStorage survives the Google sign-in round trip back to /spots/new.
 * Hosts from that round trip are not stored.
 */
export default function SpotSourceCapture() {
  useEffect(() => {
    captureFirstTouchSource();
  }, []);
  return null;
}
