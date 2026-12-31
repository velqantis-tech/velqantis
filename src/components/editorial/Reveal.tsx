"use client";

import { useEffect } from "react";
import { initReveals } from "@/lib/motion";

/**
 * Client island that activates the `[data-reveal]` entry-reveal system.
 * Mounted once in the root layout; renders nothing.
 */
export default function Reveal() {
  useEffect(() => initReveals(), []);
  return null;
}
