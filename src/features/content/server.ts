import "server-only";

import { cacheLife, cacheTag } from "next/cache";

import { api, unwrap } from "@/lib/api-client";
import type { Policy, StoreInfo } from "@/lib/api-types";
import { nullIfNotFound } from "@/lib/not-found";

export async function getStore(): Promise<StoreInfo> {
  "use cache";
  cacheLife("hours");
  cacheTag("store");
  return (await unwrap(api.GET("/store"))).data;
}

export async function getPolicy(type: Policy["type"]): Promise<Policy | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("policies");
  return nullIfNotFound(async () => (await unwrap(api.GET("/policies/{type}", { params: { path: { type } } }))).data);
}
