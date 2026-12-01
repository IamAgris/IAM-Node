import test from "node:test";
import assert from "node:assert/strict";
import { MaincoreCapabilityClient } from "../apps/node-runtime/connection/capability_client.mjs";

test("capability client accepts published registry", async () => {
  const client = new MaincoreCapabilityClient({
    baseUrl: "http://maincore.local",
    fetchImpl: async () => ({ ok: true, json: async () => ({ boundary: { published_capabilities_only: true }, capabilities: [] }) }),
  });
  const body = await client.listPublishedCapabilities();
  assert.equal(body.boundary.published_capabilities_only, true);
});

test("capability client rejects missing boundary", async () => {
  const client = new MaincoreCapabilityClient({
    baseUrl: "http://maincore.local",
    fetchImpl: async () => ({ ok: true, json: async () => ({ capabilities: [] }) }),
  });
  await assert.rejects(() => client.listPublishedCapabilities(), /invalid capability registry boundary/);
});
