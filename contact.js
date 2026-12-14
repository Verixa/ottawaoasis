"use strict";

// Every client-side scheme is recoverable. This adds effort for generic harvesters.
// No recipient is decoded or fetched at page load, and synthetic clicks are rejected.
const contactGate = (() => {
  let pending;
  async function load() {
    if (!globalThis.crypto?.subtle) throw new Error("Contact details require a secure, current browser.");
    const fragments = [[136,185,98,160,232,120,142,133],[73,177,39,6,195,230,94,48],[207,66,239,41,202,110,117,254],[70,25,108,129,58,70,83,128]];
    const order = [10,16,14,11,6,19,9,25,5,20,17,8,22,21,24,1,29,28,31,15,4,13,7,30,12,23,3,27,18,2,0,26];
    const bytes = new Uint8Array(32);
    fragments.flat().forEach((value, i) => { bytes[order[i]] = value ^ ((i * 47 + 173) & 255); });
    const key = await crypto.subtle.importKey("raw", bytes, "AES-GCM", false, ["decrypt"]);
    bytes.fill(0);
    const response = await fetch("assets/contact.dat", { credentials: "omit", cache: "no-cache" });
    if (!response.ok) throw new Error("Contact details could not load.");
    const payload = new Uint8Array(await response.arrayBuffer());
    const decoded = await crypto.subtle.decrypt({ name: "AES-GCM", iv: payload.slice(0, 12) }, key, payload.slice(12));
    const details = JSON.parse(new TextDecoder().decode(decoded));
    new Uint8Array(decoded).fill(0);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email) || !/^\+1\d{10}$/.test(details.phone) ||
        !/^[a-zA-Z0-9.]{5,50}$/.test(details.facebook)) throw new Error("Contact details are unavailable.");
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
