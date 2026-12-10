
const $ = (s, scope = document) => scope.querySelector(s), $$ = (s, scope = document) => [...scope.querySelectorAll(s)];
$("#year").textContent = new Date().getFullYear();
const menu = $(".menu-toggle"), nav = $(".nav");
menu?.addEventListener("click", () => { nav.classList.toggle("open"); menu.setAttribute("aria-expanded", nav.classList.contains("open")); });
$$(".nav a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));
const toast = $("#toast"); let toastTimer;
function showToast(message) { toast.textContent = message; toast.classList.add("show"); clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove("show"), 2600); }
$(".contact-form")?.addEventListener("submit", e => { e.preventDefault(); const f = e.currentTarget; if (!f.reportValidity()) return; $(".form-message", f).textContent = "Thanks! Connect this form to an email service to receive inquiries."; showToast("Demo inquiry submitted."); f.reset(); });
let cart = 0; $$(".add-cart").forEach(b => b.addEventListener("click", () => { cart++; $("#cart-count").textContent = cart; showToast(`${b.dataset.name} added to bag (demo).`); }));
$$(".property-view").forEach(b => b.addEventListener("click", () => showToast(`${b.dataset.name} · ${b.dataset.location} · ${b.dataset.price}`)));
$$(".lesson-view").forEach(b => b.addEventListener("click", () => showToast(`Course preview: ${b.dataset.name}`)));
$$(".book-trip").forEach(b => b.addEventListener("click", () => showToast(`Availability inquiry: ${b.dataset.name}`)));
if ("IntersectionObserver" in window) { const ob = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("is-visible"); ob.unobserve(e.target); } }), { threshold: .12 }); $$(".card,.split-copy,.stats div").forEach(el => { el.classList.add("reveal"); ob.observe(el); }); }
