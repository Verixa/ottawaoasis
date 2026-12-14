// Static-site obfuscation only: all key material is public. This is not a secret store.
// Read both contact details from stdin so it never appears in this helper's source or arguments.
import { randomBytes, randomInt, createCipheriv } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { resolve, dirname } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const [email, phone, ...extra] = readFileSync(0, "utf8").trim().split(/\r?\n/);
if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !/^\+1\d{10}$/.test(phone) || extra.length) {
  throw new Error("Provide an email and a +1 phone number on separate lines via stdin.");
}
const key = randomBytes(32);
const iv = randomBytes(12);
const cipher = createCipheriv("aes-256-gcm", key, iv);
const ciphertext = Buffer.concat([cipher.update(JSON.stringify({ email, phone }), "utf8"), cipher.final()]);
writeFileSync(resolve(root, "assets/contact.dat"), Buffer.concat([iv, ciphertext, cipher.getAuthTag()]));
const order = Array.from({ length: 32 }, (_, i) => i);
for (let i = order.length - 1; i > 0; i--) {
  const j = randomInt(i + 1);
  [order[i], order[j]] = [order[j], order[i]];
}
const masked = order.map((position, i) => key[position] ^ ((i * 47 + 173) & 255));
const fragments = Array.from({ length: 4 }, (_, i) => masked.slice(i * 8, i * 8 + 8));
writeFileSync(resolve(root, "contact.js"), `"use strict";

// Every client-side scheme is recoverable. This adds effort for generic harvesters.
// No recipient is decoded or fetched at page load, and synthetic clicks are rejected.
const contactGate = (() => {
  let pending;
  async function load() {
    if (!globalThis.crypto?.subtle) throw new Error("Contact details require a secure, current browser.");
    const fragments = ${JSON.stringify(fragments)};
    const order = ${JSON.stringify(order)};
    const bytes = new Uint8Array(32);
    fragments.flat().forEach((value, i) => { bytes[order[i]] = value ^ ((i * 47 + 173) & 255); });
    const key = await crypto.subtle.importKey("raw", bytes, "AES-GCM", false, ["decrypt"]);
    bytes.fill(0);
    const response = await fetch("assets/contact.dat", { credentials: "omit" });
    if (!response.ok) throw new Error("Contact details could not load.");
    const payload = new Uint8Array(await response.arrayBuffer());
    const decoded = await crypto.subtle.decrypt({ name: "AES-GCM", iv: payload.slice(0, 12) }, key, payload.slice(12));
    const details = JSON.parse(new TextDecoder().decode(decoded));
    new Uint8Array(decoded).fill(0);
    if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(details.email) || !/^\\+1\\d{10}$/.test(details.phone)) throw new Error("Contact details are unavailable.");
    return Object.freeze(details);
  }
  return Object.freeze({
    details(event, trap = "") {
      if (!(event instanceof Event) || !event.isTrusted || String(trap).trim() ||
          (navigator.userActivation && !navigator.userActivation.isActive)) {
        return Promise.reject(new Error("Please use the contact button to continue."));
      }
      if (!pending) pending = load().finally(() => { pending = undefined; });
      return pending;
    }
  });
})();
`, "utf8");
console.log("Updated the contact payload and browser decoder. No contact information was printed.");
