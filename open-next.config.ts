// Cloudflare Workers build settings for OpenNext (https://opennext.js.org/cloudflare).
// Pages are cached in Workers KV, so time-based revalidation (the hourly GitHub calendar) keeps working.
import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import kvIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/kv-incremental-cache";
import memoryQueue from "@opennextjs/cloudflare/overrides/queue/memory-queue";

export default defineCloudflareConfig({
  incrementalCache: kvIncrementalCache,
  queue: memoryQueue,
});
