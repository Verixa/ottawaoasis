"use strict";

const paths = {
  message:
    "M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8A8.5 8.5 0 0 1 8.7 3.9a8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z",
  mail: "M3 5h18v14H3ZM3 6l9 7 9-7",
  star: "m12 3 2.8 5.7 6.3.9-4.6 4.5 1.1 6.3-5.6-3-5.6 3 1.1-6.3L3 9.6l6.2-.9L12 3Z",
  share: "M12 16V3m-5 5 5-5 5 5M5 13v8h14v-8",
  grid: "M3 3h6v6H3ZM15 3h6v6h-6ZM3 15h6v6H3ZM15 15h6v6h-6Z",
  external: "M14 3h7v7m0-7L10 14M10 4H4v16h16v-6",
  pool: "M3 20c2-3 4 3 6 0s4 3 6 0 4 3 6 0M3 16c2-3 4 3 6 0s4 3 6 0 4 3 6 0M7 13V5a2 2 0 0 1 4 0m3 8V5a2 2 0 0 1 4 0M7 7h7M7 11h7",
  leaf: "M20 3C8 2 3 8 5 15s15 5 15-12ZM4 21l11-11M9 16l-1-5m4 2 5 1",
  key: "M8 14a5 5 0 1 0-5-5 5 5 0 0 0 5 5Zm4-1 9 9m-5-5 3-3m-6 0 3-3M7 8h.01",
  family:
    "M9 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM3 20v-3a6 6 0 0 1 12 0v3m2-10a2.5 2.5 0 1 0 0-5m1 9a4 4 0 0 1 4 4v2",
  wifi: "M2 8a17 17 0 0 1 20 0M5 12a12 12 0 0 1 14 0m-10 4a6 6 0 0 1 6 0m-3 4h.01",
  kitchen: "M4 3v7a3 3 0 0 0 6 0V3M7 3v18M19 3c-4 2-5 7-4 10h4V3Zm0 10v8",
  car: "M5 6h14l2 7H3l2-7Zm-2 7v6h18v-6M5 19v2m14-2v2M6 16h2m8 0h2",
  tv: "M2 5h20v13H2ZM8 22h8m-4-4v4",
  desk: "M3 10h18M5 10v11m14-11v11M7 3h10v7M8 15h8",
  wash: "M4 2h16v20H4ZM4 7h16M7 4.5h.01M10 4.5h.01M12 19a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9Zm-4-5c3-3 5 3 8 0",
  snow: "M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 4l3 3 3-3M9 20l3-3 3 3M3 10l4-1-1-4m12 14-1-4 4-1M3 14l4 1-1 4M18 5l-1 4 4 1",
  heart:
    "M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z",
  sun: "M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5",
  pin: "M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Zm-8 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
  clock: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm0-16v6l4 2",
  home: "m3 10 9-8 9 8M5 9v13h14V9M9 22v-8h6v8",
  shield: "m12 2 9 4v6c0 6-9 10-9 10S3 18 3 12V6l9-4Zm-4 9 3 3 5-5",
  close: "m6 6 12 12M6 18 18 6",
  "chevron-left": "m15 5-7 7 7 7",
  "chevron-right": "m9 5 7 7-7 7",
};

function hydrateIcons(root = document) {
  root.querySelectorAll("[data-icon]").forEach((el) => {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("class", "icon");
    svg.setAttribute("aria-hidden", "true");
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", paths[el.dataset.icon] || paths.home);
    svg.append(path);
    el.replaceChildren(svg);
  });
}
hydrateIcons();
document.querySelector("#year").textContent = new Date().getFullYear();
let toastTimer;
function toast(text) {
  const el = document.querySelector("#toast");
  el.textContent = text;
  el.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("visible"), 4000);
}
function openDialog(dialog) {
  if (!dialog.open) dialog.showModal();
  document.body.classList.add("modal-open");
}
document.querySelectorAll("dialog").forEach((dialog) => {
  dialog
    .querySelectorAll("[data-close]")
    .forEach((button) =>
      button.addEventListener("click", () => dialog.close()),
    );
  dialog.addEventListener("close", () => {
    if (!document.querySelector("dialog[open]"))
      document.body.classList.remove("modal-open");
  });
  dialog.addEventListener("click", (e) => {
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    )
      dialog.close();
  });
});

document.querySelector("#share").addEventListener("click", async () => {
  const url = location.href.split("#")[0];
  try {
    if (navigator.share)
      await navigator.share({
        title: "Ottawa Oasis",
        text: "A family home near Mooney’s Bay in Ottawa, Ontario.",
        url,
      });
    else {
      await navigator.clipboard.writeText(url);
      toast("Website link copied.");
    }
  } catch (error) {
    if (error.name !== "AbortError")
      toast("Copy the website address from your browser to share.");
  }
});

const property = fetch("assets/property.json").then((r) => {
  if (!r.ok) throw new Error("Property data unavailable");
  return r.json();
});
// Catch early network failures so the read-only page remains usable without an unhandled rejection.
property.catch(() => {});
let galleryBuilt = false;
let selectedPhoto = 0;
const galleryDialog = document.querySelector("#gallery-dialog");
const photoDialog = document.querySelector("#photo-dialog");
async function openGallery() {
  try {
    const data = await property;
    if (!galleryBuilt) {
      const fragment = document.createDocumentFragment();
      data.photos.forEach((photo, i) => {
        const button = document.createElement("button");
        button.type = "button";
        button.dataset.photo = i;
        button.setAttribute(
          "aria-label",
          `View photo ${i + 1}: ${photo.caption}`,
        );
        const img = document.createElement("img");
        img.src = photo.file;
        img.alt = photo.caption;
        img.loading = "lazy";
        img.width = 720;
        img.height = 540;
        const caption = document.createElement("span");
        caption.textContent = photo.caption;
        button.append(img, caption);
        fragment.append(button);
      });
      document.querySelector("#gallery-content").append(fragment);
      galleryBuilt = true;
    }
    openDialog(galleryDialog);
  } catch {
    toast("The gallery couldn’t load. Please refresh and try again.");
  }
}
document.querySelector("#all-photos").addEventListener("click", openGallery);
async function showPhoto(index) {
  try {
    const data = await property;
    selectedPhoto = (index + data.photos.length) % data.photos.length;
    const photo = data.photos[selectedPhoto];
    const img = document.querySelector("#viewer-image");
    img.src = photo.file;
    img.alt = photo.caption;
    document.querySelector("#viewer-caption").textContent = photo.caption;
    document.querySelector("#photo-position").textContent =
      `${selectedPhoto + 1} / ${data.photos.length}`;
    openDialog(photoDialog);
  } catch {
    toast("The photo couldn’t load. Please refresh and try again.");
  }
}
document.addEventListener("click", (e) => {
  const trigger = e.target.closest("[data-photo]");
  if (trigger) showPhoto(Number(trigger.dataset.photo));
});
document
  .querySelector("#previous-photo")
  .addEventListener("click", () => showPhoto(selectedPhoto - 1));
document
  .querySelector("#next-photo")
  .addEventListener("click", () => showPhoto(selectedPhoto + 1));
photoDialog.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") {
    e.preventDefault();
    showPhoto(selectedPhoto - 1);
  }
  if (e.key === "ArrowRight") {
    e.preventDefault();
    showPhoto(selectedPhoto + 1);
  }
});
document.querySelector("#back-gallery").addEventListener("click", () => {
  photoDialog.close();
  openGallery();
});

let amenitiesBuilt = false;
document.querySelector("#all-amenities").addEventListener("click", async () => {
  try {
    const data = await property;
    if (!amenitiesBuilt) {
      const fragment = document.createDocumentFragment();
      const categories = [...data.amenities];
      if (data.not_included?.length) {
        categories.push({ category: "Not included", unavailable: true, items: data.not_included });
      }
      categories.forEach((category) => {
        const group = document.createElement("section");
        group.className = "amenity-category";
        if (category.unavailable) group.dataset.unavailable = "true";
        const heading = document.createElement("h3");
        heading.textContent = category.category;
        const ul = document.createElement("ul");
        category.items.forEach((item) => {
          const li = document.createElement("li");
          li.textContent = item.name;
          if (item.description) {
            const detail = document.createElement("small");
            detail.textContent = item.description;
            li.append(detail);
          }
          ul.append(li);
        });
        group.append(heading, ul);
        fragment.append(group);
      });
      document.querySelector("#amenities-content").append(fragment);
      amenitiesBuilt = true;
    }
    openDialog(document.querySelector("#amenities-dialog"));
  } catch {
    toast("The amenity list couldn’t load. Please refresh and try again.");
  }
});

// Modest protection from basic address harvesters, not a secret or security boundary.
const hostEmail = () =>
  ["bWFya291ZWlz", "Z21haWwuY29t"].map((part) => atob(part)).join("@");
const stayForm = document.querySelector("#stay-form");
const inquiryForm = document.querySelector("#inquiry-form");
const inquiryDialog = document.querySelector("#inquiry-dialog");
function localDate(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}
function nextDay(date) {
  const d = new Date(`${date}T12:00:00`);
  d.setDate(d.getDate() + 1);
  return localDate(d);
}
function syncDates(form) {
  const checkin = form.elements.checkin,
    checkout = form.elements.checkout;
  checkin.min = localDate();
  checkout.min = checkin.value ? nextDay(checkin.value) : nextDay(localDate());
  if (checkin.value && checkout.value && checkout.value <= checkin.value)
    checkout.value = "";
}
[stayForm, inquiryForm].forEach((form) => {
  syncDates(form);
  form.elements.checkin.addEventListener("change", () => syncDates(form));
});
function showInquiry(values) {
  if (values)
    ["checkin", "checkout", "guests"].forEach((key) => {
      if (values[key]) inquiryForm.elements[key].value = values[key];
    });
  syncDates(inquiryForm);
  inquiryForm.hidden = false;
  document.querySelector("#email-ready").hidden = true;
  document.querySelector("#form-error").textContent = "";
  openDialog(inquiryDialog);
}
document.querySelectorAll("[data-inquire]").forEach((button) =>
  button.addEventListener("click", () => {
    showInquiry(Object.fromEntries(new FormData(stayForm)));
  }),
);
stayForm.addEventListener("submit", (e) => {
  e.preventDefault();
  showInquiry(Object.fromEntries(new FormData(stayForm)));
});
const prettyDate = (value) =>
  new Intl.DateTimeFormat("en-CA", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(`${value}T12:00:00`));
let preparedInquiry = "";
inquiryForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const values = Object.fromEntries(new FormData(inquiryForm));
  const error = document.querySelector("#form-error");
  const guests = Number(values.guests);
  if (
    values.checkin < localDate() ||
    values.checkout <= values.checkin ||
    !Number.isInteger(guests) ||
    guests < 1 ||
    guests > 9 ||
    !values.name.trim()
  ) {
    error.textContent =
      "Please enter your name, future travel dates and 1–9 guests. Checkout must be after check-in.";
    return;
  }
  error.textContent = "";
  const from = prettyDate(values.checkin),
    to = prettyDate(values.checkout);
  const subject = `Ottawa Oasis inquiry: ${values.checkin} to ${values.checkout}`;
  preparedInquiry = `Hi Mark and Kimberley,\n\nI’m interested in staying at Ottawa Oasis.\n\nName: ${values.name.trim()}\nCheck-in: ${from}\nCheckout: ${to}\nGuests: ${guests}\n\n${values.message.trim() ? values.message.trim() + "\n\n" : ""}Could you please confirm availability and send a quote, including all fees and taxes, along with the booking and cancellation terms?\n\nThank you,\n${values.name.trim()}`;
  document.querySelector("#open-email").href =
    `mailto:${hostEmail()}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(preparedInquiry)}`;
  document.querySelector("#inquiry-summary").textContent =
    `${from} to ${to} · ${guests} ${guests === 1 ? "guest" : "guests"}. Open your email app to review and send your inquiry.`;
  inquiryForm.hidden = true;
  document.querySelector("#email-ready").hidden = false;
  document.querySelector("#open-email").focus();
});
document.querySelector("#copy-inquiry").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(
      `To: ${hostEmail()}\n\n${preparedInquiry}`,
    );
    toast("Inquiry and host email copied. Paste them into your email service.");
  } catch {
    toast("Clipboard unavailable. Use the host email shown below.");
    document.querySelector("#reveal-email").click();
    document.querySelector(".direct-email").open = true;
  }
});
document.querySelector("#edit-inquiry").addEventListener("click", () => {
  inquiryForm.hidden = false;
  document.querySelector("#email-ready").hidden = true;
  inquiryForm.elements.name.focus();
});
document.querySelector("#reveal-email").addEventListener("click", (e) => {
  const link = document.createElement("a");
  link.href = `mailto:${hostEmail()}`;
  link.textContent = hostEmail();
  document.querySelector("#host-email").replaceChildren(link);
  e.currentTarget.hidden = true;
});
document
  .querySelector("#privacy")
  .addEventListener("click", () =>
    openDialog(document.querySelector("#privacy-dialog")),
  );
