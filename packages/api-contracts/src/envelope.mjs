import { randomUUID } from "node:crypto";

export const ENVELOPE_VERSION = "2026-12-01.proposed";

export function createEnvelope({ sender, recipient = null, topic, seq, payload, ts = Math.floor(Date.now() / 1000) }) {
  return {
    v: ENVELOPE_VERSION,
    id: randomUUID(),
    sender,
    recipient,
    topic,
    seq,
    ts,
    payload,
  };
}

export function validateEnvelope(env) {
  const errors = [];
  if (!env || typeof env !== "object") errors.push("envelope must be object");
  for (const k of ["id", "sender", "topic", "seq", "ts", "payload"]) {
    if (!(k in (env || {}))) errors.push(`missing ${k}`);
  }
  if (env && typeof env.seq !== "number") errors.push("seq must be number");
  if (env && typeof env.ts !== "number") errors.push("ts must be number");
  if (env && !["hmac-sha256", "ed25519"].includes(String(env.alg || ""))) errors.push("alg must be hmac-sha256 or ed25519");
  if (env && typeof env.sig !== "string") errors.push("sig must be string");
  return { ok: errors.length === 0, errors };
}
