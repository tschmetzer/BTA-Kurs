// Mobiles Menü und aktive Markierung beim Scrollen. Ohne JavaScript bleibt die Seite voll nutzbar.
function initRadwerk() {
  document.documentElement.classList.add("js");

  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector("#nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    nav.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  const links = document.querySelectorAll(".nav__link");
  const sections = [...links]
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            links.forEach((link) => {
              link.classList.toggle("is-active", link.getAttribute("href") === "#" + entry.target.id);
            });
          }
        });
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );
    sections.forEach((section) => observer.observe(section));
  }
}

// B2B-Formular. Der Versand ist simuliert: Es entsteht eine Textdatei für Merle,
// die zum Speichern im Ordner B2B-Anfragen_Merle angeboten wird. Es wird nichts an einen Server gesendet.
const EMPFAENGERIN = "merle@radwerk-mitte.de";
const ORDNER = "B2B-Anfragen_Merle";

function initAnfrage() {
  const form = document.querySelector("#b2b-anfrage");
  if (!form) return;
  const status = document.querySelector("#b2b-status");
  const meldungen = {
    firma: "Bitte nennen Sie Ihre Firma oder Einrichtung.",
    ansprechperson: "Bitte nennen Sie eine Ansprechperson.",
    email: "Bitte geben Sie eine gültige E-Mail-Adresse an, zum Beispiel name@firma.de.",
    nachricht: "Bitte schreiben Sie uns kurz, worum es geht.",
    datenschutz: "Bitte bestätigen Sie, dass Sie die Datenschutzerklärung gelesen haben.",
  };

  function pruefe(feld) {
    const fehler = document.querySelector("#" + feld.id + "-error");
    const gueltig = feld.type === "checkbox" ? feld.checked : feld.value.trim() !== "" && feld.checkValidity();
    feld.setAttribute("aria-invalid", String(!gueltig));
    fehler.textContent = gueltig ? "" : meldungen[feld.name];
    fehler.hidden = gueltig;
    return gueltig;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    status.hidden = true;
    status.classList.remove("is-error");
    const felder = [...form.querySelectorAll("input[required], textarea[required]")];
    const ungueltig = felder.filter((feld) => !pruefe(feld));
    if (ungueltig.length) {
      ungueltig[0].focus();
      return;
    }

    const jetzt = new Date();
    const daten = Object.fromEntries(new FormData(form));
    const text = [
      "An: " + EMPFAENGERIN,
      "Betreff: B2B-Anfrage Dienstrad von " + daten.firma.trim(),
      "Eingegangen: " + jetzt.toLocaleString("de-DE"),
      "Hinweis: Simulierter Versand, keine echte E-Mail.",
      "",
      "Firma: " + daten.firma.trim(),
      "Ansprechperson: " + daten.ansprechperson.trim(),
      "E-Mail: " + daten.email.trim(),
      "",
      "Nachricht:",
      daten.nachricht.trim(),
      "",
    ].join("\r\n");

    const stempel = jetzt.toISOString().slice(0, 19).replace(/[-:]/g, "").replace("T", "_");
    const firmaDatei = daten.firma.trim().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "").slice(0, 30);
    const dateiname = "B2B-Anfrage_" + stempel + "_" + firmaDatei + ".txt";

    try {
      const url = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }));
      const link = document.createElement("a");
      link.href = url;
      link.download = dateiname;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
      status.textContent = "Danke, Ihre Anfrage ist bei uns angekommen. Wir melden uns persönlich bei Ihnen. (Simulation: Die Textdatei " + dateiname + " gehört in den Ordner " + ORDNER + ".)";
      form.reset();
      form.querySelectorAll("[aria-invalid]").forEach((feld) => feld.removeAttribute("aria-invalid"));
    } catch (e) {
      status.textContent = "Das Senden hat leider nicht geklappt. Schreiben Sie uns bitte direkt an " + EMPFAENGERIN + ".";
      status.classList.add("is-error");
    }
    status.hidden = false;
  });

  form.addEventListener("focusout", (event) => {
    if (event.target.matches("input[required], textarea[required]") && form.dataset.touched) pruefe(event.target);
  });
  form.addEventListener("input", () => { form.dataset.touched = "1"; });
}

initRadwerk();
initAnfrage();
