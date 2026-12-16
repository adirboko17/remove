"use client";
import { useEffect } from "react";
import { startStore } from "../lib/store";
export default function StoreInteractions() {
  useEffect(() => {
    startStore();
  }, []);
  return null;
}
