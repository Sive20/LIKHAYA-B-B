/* LIKHAYA B&B: small helpers shared by every page. */
const WHATSAPP = "27723255877";
const EMAIL = "likhayabnb@gmail.com";
// Optional: paste a Formspree address (https://formspree.io) so enquiries are also emailed automatically.
const FORM_ENDPOINT = "";

const whatsappLink = text => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
const emailLink = (subject, body) => `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

// Phone menu button
const menu = document.getElementById("menu");
const nav = document.getElementById("nav");
menu.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menu.setAttribute("aria-expanded", open);
});

// Photo viewer: any button with class "shot" opens its photo larger
const box = document.getElementById("box");
document.querySelectorAll(".shot").forEach(button => {
  button.addEventListener("click", () => {
    box.querySelector("img").src = button.dataset.src;
    box.querySelector("img").alt = button.dataset.alt;
    box.showModal();
  });
});
box.querySelector("button").addEventListener("click", () => box.close());

// Contact page: send message on WhatsApp
const msg = document.getElementById("msg");
if (msg) msg.addEventListener("submit", e => {
  e.preventDefault();
  window.open(whatsappLink(`Hello, I am ${msg.elements.name.value}. ${msg.elements.text.value}`), "_blank");
});

// Booking page
const form = document.getElementById("book");
if (form) {
  const done = document.getElementById("done");
  const now = new Date();
  const today = new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  const dayAfter = d => new Date(Date.parse(d) + 86400000).toISOString().slice(0, 10);

  form.elements.in.min = today;
  form.elements.out.min = dayAfter(today);
  form.elements.in.addEventListener("change", () => {
    if (form.elements.in.value) form.elements.out.min = dayAfter(form.elements.in.value);
  });

  // "Book now" on a room card sends ?room=Room+Name
  const wanted = new URLSearchParams(location.search).get("room");
  if (wanted) form.elements.room.value = wanted;

  form.addEventListener("input", () => { done.innerHTML = ""; });
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const v = Object.fromEntries(new FormData(form));
    const bad = [...form.elements].find(el => el.willValidate && (!el.checkValidity() || (el.required && !el.value.trim())));
    let error = "";
    if (bad) error = `Please check: ${bad.parentNode.firstChild.textContent.trim()}.`;
    else if (v.out <= v.in) error = "Check-out must be after check-in.";
    form.querySelector(".error").textContent = error;
    if (error) { if (bad) bad.focus(); return; }

    const ref = `LK-${today.replace(/-/g, "")}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
    const text = `Booking enquiry ${ref}\nName: ${v.name}\nCheck-in: ${v.in}\nCheck-out: ${v.out}\nGuests: ${v.guests}\nRoom: ${v.room}\nEmail: ${v.email}\nPhone: ${v.tel}\nRequests: ${v.notes || "None"}`;

    let emailed = false;
    if (FORM_ENDPOINT) {
      try {
        const r = await fetch(FORM_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ ref, ...v }) });
        emailed = r.ok;
      } catch (err) { /* falls back to the WhatsApp and email buttons */ }
    }
    done.innerHTML = `<div class="note"><h3>Enquiry reference: ${ref}</h3>
      <p>${emailed ? "Your enquiry was emailed to us. You can also send it on WhatsApp." : "<b>Not sent yet.</b> Choose WhatsApp or email below, then press send."} Your booking is not confirmed until we reply.</p>
      <div class="row"><a class="btn" target="_blank" rel="noopener" href="${whatsappLink(text)}">Send on WhatsApp</a>
      <a class="btn" href="${emailLink("Booking enquiry " + ref, text)}">Send by email</a></div></div>`;
    done.scrollIntoView({ block: "nearest" });
  });
}
