"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const client = () => true;
const server = () => false;

// A pre-hydration edit can change an input's DOM value without updating the
// React state used for totals, filtering and downloads. Client-only mounts
// are ready immediately and do not need to wait for a timer or page load.
export function useHydrated() {
  return useSyncExternalStore(subscribe, client, server);
}
