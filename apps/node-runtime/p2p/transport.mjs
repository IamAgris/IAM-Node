import { hmacSignEnvelope, hmacVerifyEnvelope, ed25519SignEnvelope, ed25519VerifyEnvelope } from "../../../packages/security/src/crypto.mjs";
import { createEnvelope, validateEnvelope } from "../../../packages/api-contracts/src/envelope.mjs";

export class RevocationStore {
  constructor() { this.revoked = new Set(); }
  revoke(nodeId) { this.revoked.add(String(nodeId)); }
  isRevoked(nodeId) { return this.revoked.has(String(nodeId)); }
}

export class OfflineQueue {
  constructor() { this.items = []; }
  enqueue(item) { this.items.push({ ...item, queuedAt: Date.now() }); }
  drain() { const out = [...this.items]; this.items = []; return out; }
  size() { return this.items.length; }
}

export class P2PTransport {
  constructor({ nodeId, hmacSecret = null, ed25519PrivateKeyPem = null, ed25519PublicKeys = {}, revocations = new RevocationStore() }) {
    this.nodeId = nodeId;
    this.hmacSecret = hmacSecret;
    this.ed25519PrivateKeyPem = ed25519PrivateKeyPem;
    this.ed25519PublicKeys = ed25519PublicKeys; // nodeId -> pem
    this.revocations = revocations;
    this.seq = 0;
    this.seen = new Set();
    this.offlineQueue = new OfflineQueue();
  }

  sign(topic, payload, recipient = null, { alg = this.ed25519PrivateKeyPem ? "ed25519" : "hmac-sha256" } = {}) {
    const env = createEnvelope({ sender: this.nodeId, recipient, topic, seq: ++this.seq, payload });
    if (alg === "ed25519") {
      if (!this.ed25519PrivateKeyPem) throw new Error("ed25519 private key not configured");
      return ed25519SignEnvelope(env, this.ed25519PrivateKeyPem);
    }
    if (!this.hmacSecret) throw new Error("hmac secret not configured");
    return hmacSignEnvelope(env, this.hmacSecret);
  }

  verify(env, { peerPublicKeyPem = null } = {}) {
    const base = validateEnvelope(env);
    if (!base.ok) return { ok: false, reason: "invalid_envelope", errors: base.errors };
    if (this.revocations.isRevoked(env.sender)) return { ok: false, reason: "revoked_sender" };
    if (this.seen.has(env.id)) return { ok: false, reason: "replay_duplicate" };
    let ok = false;
    if (env.alg === "ed25519") {
      const key = peerPublicKeyPem || this.ed25519PublicKeys[env.sender];
      ok = !!key && ed25519VerifyEnvelope(env, key);
    } else if (env.alg === "hmac-sha256") {
      ok = !!this.hmacSecret && hmacVerifyEnvelope(env, this.hmacSecret);
    }
    if (!ok) return { ok: false, reason: "bad_signature" };
    this.seen.add(env.id);
    return { ok: true };
  }

  assertNotRevoked(nodeId = this.nodeId) {
    if (this.revocations.isRevoked(nodeId)) {
      return { ok: false, reason: "revoked_node", nodeId };
    }
    return { ok: true };
  }

  enqueueOffline(envelope) {
    const rev = this.assertNotRevoked(this.nodeId);
    if (!rev.ok) return { queued: false, ...rev };
    this.offlineQueue.enqueue(envelope);
    return { queued: true, size: this.offlineQueue.size() };
  }
}
