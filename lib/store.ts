"use client";
import { useCallback, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { jobs as seedJobs, type Job, type Status } from "@/lib/data";

const KEY = "jobpilot:status:v1";
type Overrides = Record<string, { status: Status; at: string }>;

const listeners = new Set<() => void>();
let cache: Overrides | null = null;

function read(): Overrides {
  if (cache) return cache;
  if (typeof window === "undefined") return {};
  try {
    cache = JSON.parse(localStorage.getItem(KEY) || "{}");
  } catch {
    cache = {};
  }
  return cache!;
}
const EMPTY: Overrides = {};

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export function setStatus(id: string, status: Status) {
  const next = { ...read(), [id]: { status, at: new Date().toISOString() } };
  cache = next;
  localStorage.setItem(KEY, JSON.stringify(next));
  listeners.forEach((l) => l());
}

export function useJobs(): (Job & { updatedAt: string | null })[] {
  const overrides = useSyncExternalStore(subscribe, read, () => EMPTY);
  return useMemo(
    () =>
      seedJobs.map((j) => {
        const o = overrides[j.id];
        return { ...j, status: o?.status ?? j.status, updatedAt: o?.at ?? null };
      }),
    [overrides]
  );
}

export function useMounted() {
  const [m, setM] = useState(false);
  useEffect(() => setM(true), []);
  return m;
}

export function useCopy() {
  const [copied, setCopied] = useState<string | null>(null);
  const copy = useCallback(async (text: string, id = "x") => {
    await navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 1600);
  }, []);
  return { copied, copy };
}
