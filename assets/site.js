const page = document.body.dataset.page || "start";
const navItems = [["start","Startseite","index.html"],["leistungen","Leistungen","leistungen.html"],["kontakt","Kontakt","kontakt.html"]];
const brand = `<span class="brand-word">ANA</span><span class="brand-sub">Gebäudereinigung</span>`;
const logo = `<img class="brand-logo" src="assets/ana-logo.png" alt="ANA Gebäudereinigung">`;
const header = document.querySelector("[data-site-header]");
if (header) {
  header.innerHTML = `<a class="skip-link" href="#inhalt">Zum Inhalt</a><div class="topline"><div class="shell topline-inner"><a class="topline-link" href="https://www.ana-sicherheitsdienst.de/" target="_blank" rel="noopener">ANA Security &amp; Detektei ↗</a></div></div><div class="shell nav-wrap"><a class="brand" href="index.html" aria-label="ANA Gebäudereinigung – Startseite">${logo}</a><button class="menu-button" type="button" aria-expanded="false" aria-controls="hauptnavigation"><span></span><span></span><span></span><span class="sr-only">Menü öffnen</span></button><nav id="hauptnavigation" aria-label="Hauptnavigation">${navItems.map(([id,label,href]) => `<a ${id === page ? 'aria-current="page"' : ""} href="${href}">${label}</a>`).join("")}<a class="nav-cta" href="kontakt.html">Angebot anfragen</a></nav></div>`;
}
const footer = document.querySelector("[data-site-footer]");
if (footer) {
  footer.innerHTML = `<div class="shell footer-grid"><div class="footer-about"><a class="brand footer-brand" href="index.html">${brand}</a><p>Reinigung von Büros, Treppenhäusern, Fenstern und Gebäuden, regional und überregional.</p><a class="footer-cta" href="kontakt.html">Angebot anfragen <span>→</span></a></div><div><h2>Leistungen</h2><a href="leistungen.html#unterhalt">Unterhaltsreinigung</a><a href="leistungen.html#buero">Büroreinigung</a><a href="leistungen.html#glas">Glas- und Fensterreinigung</a><a href="leistungen.html#treppen">Treppenhausreinigung</a><a href="leistungen.html#winter">Winterdienst</a></div><div class="footer-contact"><h2>Kontakt</h2><div class="footer-contact-grid"><p><span class="footer-label">Hauptsitz</span>Carl-Zeiß-Straße 4<br>99097 Erfurt</p><p><span class="footer-label">Kontaktadresse</span>Stauffenbergstraße 3<br>99427 Weimar</p><p><span class="footer-label">Telefon</span><a href="tel:+4917631001041">+49 176 31001041</a></p><p><span class="footer-label">E-Mail</span><a href="mailto:info@ana-objektpflege.de">info@ana-objektpflege.de</a></p></div></div><div><h2>Rechtliches</h2><a href="impressum.html">Impressum</a><a href="datenschutz.html">Datenschutz</a><h2 class="footer-sub">ANA Gruppe</h2><a href="https://www.ana-sicherheitsdienst.de/" target="_blank" rel="noopener">ANA Security &amp; Detektei ↗</a></div></div><div class="shell footer-bottom"><span>© ${new Date().getFullYear()} ANA Gebäudereinigung Ost-West</span></div>`;
}
const menuButton = document.querySelector(".menu-button");
const navigation = document.querySelector("#hauptnavigation");
menuButton?.addEventListener("click", () => { const open = menuButton.getAttribute("aria-expanded") === "true"; menuButton.setAttribute("aria-expanded", String(!open)); navigation?.classList.toggle("is-open", !open); });
document.querySelectorAll("[data-contact-form]").forEach((form) => {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const notice = form.querySelector("[data-form-notice]");
    const button = form.querySelector("button[type=submit]");
    const say = (text) => { if (notice) notice.textContent = text; };
    say("Wird gesendet ...");
    if (button) button.disabled = true;
    try {
      const res = await fetch(form.getAttribute("action") || "kontakt.php", { method: "POST", body: new FormData(form), headers: { "Accept": "application/json" } });
      const data = await res.json().catch(() => null);
      if (res.ok && data && data.ok) { form.reset(); say("Vielen Dank. Ihre Anfrage ist bei uns angekommen, wir melden uns zeitnah."); }
      else if (data && data.error) { say(data.error); }
      else { say("In dieser Vorschau wird die Anfrage nicht gesendet. Auf der Live-Seite funktioniert das Formular."); }
    } catch (err) {
      say("Das Senden hat nicht geklappt. Bitte rufen Sie uns an oder schreiben Sie an info@ana-objektpflege.de.");
    } finally { if (button) button.disabled = false; }
  });
});
const observer = new IntersectionObserver((entries) => { entries.forEach((entry) => { if (entry.isIntersecting) entry.target.classList.add("visible"); }); }, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
