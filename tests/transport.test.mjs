import test from "node:test";
import assert from "node:assert/strict";
import { generateEd25519Identity } from "../packages/security/src/crypto.mjs";
import { P2PTransport, RevocationStore } from "../apps/node-runtime/p2p/transport.mjs";

test("hmac transport signs and verifies", () => {
  const a = new P2PTransport({ nodeId: "a", hmacSecret: "shared" });
  const b = new P2PTransport({ nodeId: "b", hmacSecret: "shared" });
  const env = a.sign("ping", { hello: "world" }, "b");
  assert.equal(env.alg, "hmac-sha256");
  const res = b.verify(env);
  assert.deepEqual(res, { ok: true });
});

test("hmac transport rejects tamper", () => {
  const a = new P2PTransport({ nodeId: "a", hmacSecret: "shared" });
  const b = new P2PTransport({ nodeId: "b", hmacSecret: "shared" });
  const env = a.sign("ping", { hello: "world" }, "b");
  env.payload.hello = "tampered";
  assert.equal(b.verify(env).ok, false);
});

test("ed25519 transport signs and verifies with pinned key", () => {
  const idA = generateEd25519Identity();
  const a = new P2PTransport({ nodeId: "a", ed25519PrivateKeyPem: idA.privateKeyPem });
  const b = new P2PTransport({ nodeId: "b", ed25519PublicKeys: { a: idA.publicKeyPem } });
  const env = a.sign("ping", { ok: true }, "b", { alg: "ed25519" });
  assert.equal(env.alg, "ed25519");
  assert.equal(b.verify(env).ok, true);
});

test("revoked sender is denied", () => {
  const rev = new RevocationStore();
  rev.revoke("a");
  const a = new P2PTransport({ nodeId: "a", hmacSecret: "shared" });
  const b = new P2PTransport({ nodeId: "b", hmacSecret: "shared", revocations: rev });
  const env = a.sign("ping", {}, "b");
  const res = b.verify(env);
  assert.equal(res.ok, false);
  assert.equal(res.reason, "revoked_sender");
});

test("offline queue stores messages", () => {
  const a = new P2PTransport({ nodeId: "a", hmacSecret: "shared" });
  const env = a.sign("event", { x: 1 });
  a.enqueueOffline(env);
  assert.equal(a.offlineQueue.size(), 1);
  const drained = a.offlineQueue.drain();
  assert.equal(drained.length, 1);
  assert.equal(a.offlineQueue.size(), 0);
});

test("revoked local node cannot enqueue protected offline ops", () => {
  const rev = new RevocationStore();
  rev.revoke("a");
  const a = new P2PTransport({ nodeId: "a", hmacSecret: "shared", revocations: rev });
  const env = a.sign("event", { x: 1 });
  const res = a.enqueueOffline(env);
  assert.equal(res.queued, false);
  assert.equal(res.reason, "revoked_node");
  assert.equal(a.offlineQueue.size(), 0);
});
