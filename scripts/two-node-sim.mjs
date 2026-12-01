#!/usr/bin/env node
import { generateEd25519Identity } from "../packages/security/src/crypto.mjs";
import { P2PTransport, RevocationStore } from "../apps/node-runtime/p2p/transport.mjs";

const revocations = new RevocationStore();
const aId = generateEd25519Identity();
const bId = generateEd25519Identity();

const nodeA = new P2PTransport({ nodeId: "node-A", ed25519PrivateKeyPem: aId.privateKeyPem, ed25519PublicKeys: { "node-B": bId.publicKeyPem }, revocations });
const nodeB = new P2PTransport({ nodeId: "node-B", ed25519PrivateKeyPem: bId.privateKeyPem, ed25519PublicKeys: { "node-A": aId.publicKeyPem }, revocations });

const env1 = nodeA.sign("chat", { msg: "hello from A" }, "node-B", { alg: "ed25519" });
const r1 = nodeB.verify(env1);
const env2 = nodeB.sign("chat", { msg: "hello from B" }, "node-A", { alg: "ed25519" });
const r2 = nodeA.verify(env2);

revocations.revoke("node-B");
const env3 = nodeB.sign("chat", { msg: "should be denied" }, "node-A", { alg: "ed25519" });
const r3 = nodeA.verify(env3);

const result = {
  proof: "local-two-process-simulation",
  separatePhysicalNodes: false,
  passed: r1.ok && r2.ok && !r3.ok && r3.reason === "revoked_sender",
  checks: { a_to_b: r1, b_to_a: r2, revoked_b_to_a: r3 },
  nodeIds: ["node-A", "node-B"],
  timestamp: new Date().toISOString(),
};
console.log(JSON.stringify(result, null, 2));
if (!result.passed) process.exit(1);
