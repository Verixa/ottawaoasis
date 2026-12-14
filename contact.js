"use strict";

// Every client-side scheme is recoverable. This adds effort for generic harvesters.
// No recipient is decoded or fetched at page load, and synthetic clicks are rejected.
const contactGate = (() => {
  let pending;
  async function load() {
    if (!globalThis.crypto?.subtle) throw new Error("Contact details require a secure, current browser.");
    const fragments = [[153,210,97,143,132,62,20,63],[182,73,203,123,243,27,244,146],[70,204,247,205,241,85,61,8],[135,239,44,165,42,250,9,229]];
    const order = [11,10,14,31,17,20,25,0,2,26,24,19,18,4,21,16,12,15,7,23,27,29,28,5,13,8,9,3,6,22,30,1];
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
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email) || !/^\+1\d{10}$/.test(details.phone)) throw new Error("Contact details are unavailable.");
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
