// Test dei token della newsletter (node --experimental-strip-types scripts/test-newsletter-token.mjs)
import assert from "node:assert/strict";
import { createToken, verifyToken } from "../lib/newsletter/token.ts";

const secret = "test-secret-123";
const now = 1_800_000_000_000;

const t = createToken({ e: "a@b.it", a: "confirm", l: "it", ttlSeconds: 60 }, secret, now);
assert.deepEqual(verifyToken(t, secret, "confirm", now + 1000), { e: "a@b.it", a: "confirm", l: "it", x: 1_800_000_060 });
assert.equal(verifyToken(t, secret, "confirm", now + 61_000), null, "scaduto");
assert.equal(verifyToken(t, secret, "unsubscribe", now), null, "azione sbagliata");
assert.equal(verifyToken(t, "altro-segreto", "confirm", now), null, "firma sbagliata");
const [d, s] = t.split(".");
const forged = Buffer.from(JSON.stringify({ e: "x@y.it", a: "confirm", l: "it", x: 0 })).toString("base64url");
assert.equal(verifyToken(`${forged}.${s}`, secret, "confirm", now), null, "payload manomesso");
assert.equal(verifyToken(`${d}.${s}.x`, secret, "confirm", now), null, "formato");
assert.equal(verifyToken("", secret, "confirm", now), null);
const u = createToken({ e: "a@b.it", a: "unsubscribe", l: "en" }, secret, now);
assert.ok(verifyToken(u, secret, "unsubscribe", now + 10 ** 12), "la disiscrizione non scade");
console.log("newsletter token: OK");
