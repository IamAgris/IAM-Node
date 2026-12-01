import { createHmac, createHash, generateKeyPairSync, sign, verify, randomUUID } from "node:crypto";

export function generateEd25519Identity() {
  const { publicKey, privateKey } = generateKeyPairSync("ed25519");
  return {
    nodeId: randomUUID(),
    publicKeyPem: publicKey.export({ type: "spki", format: "pem" }).toString(),
    privateKeyPem: privateKey.export({ type: "pkcs8", format: "pem" }).toString(),
    alg: "ed25519",
  };
}

export function canonicalJson(value) {
  if (value === null || typeof value !== "object") return JSON.stringify(value);
  if (Array.isArray(value)) return `[${value.map(canonicalJson).join(",")}]`;
  const keys = Object.keys(value).sort();
  return `{${keys.map((k) => `${JSON.stringify(k)}:${canonicalJson(value[k])}`).join(",")}}`;
}

export function sha256Hex(input) {
  return createHash("sha256").update(input).digest("hex");
}

export function hmacSignEnvelope(envelope, sharedSecret) {
  const body = { ...envelope, alg: "hmac-sha256" };
  delete body.sig;
  const sig = createHmac("sha256", String(sharedSecret)).update(canonicalJson(body)).digest("hex");
  return { ...body, sig };
}

export function hmacVerifyEnvelope(envelope, sharedSecret) {
  if (!envelope || typeof envelope !== "object") return false;
  const body = { ...envelope };
  const sig = String(body.sig || "");
  delete body.sig;
  const expected = createHmac("sha256", String(sharedSecret)).update(canonicalJson(body)).digest("hex");
  return sig.length === expected.length && timingSafeEqualHex(sig, expected);
}

function timingSafeEqualHex(a, b) {
  if (a.length !== b.length) return false;
  let out = 0;
  for (let i = 0; i < a.length; i++) out |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return out === 0;
}

export function ed25519SignEnvelope(envelope, privateKeyPem) {
  const body = { ...envelope };
  delete body.sig;
  delete body.alg;
  const payload = Buffer.from(canonicalJson(body));
  const sig = sign(null, payload, privateKeyPem).toString("base64");
  return { ...body, alg: "ed25519", sig };
}

export function ed25519VerifyEnvelope(envelope, publicKeyPem) {
  if (!envelope || typeof envelope !== "object") return false;
  const body = { ...envelope };
  const sig = String(body.sig || "");
  delete body.sig;
  delete body.alg;
  if (!sig) return false;
  try {
    return verify(null, Buffer.from(canonicalJson(body)), publicKeyPem, Buffer.from(sig, "base64"));
  } catch {
    return false;
  }
}
