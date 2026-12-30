const content = window.vektorContent;
const byId = (id) => document.getElementById(id);

byId("hero-eyebrow").textContent = content.hero.eyebrow;
byId("hero-title").textContent = content.hero.title;
byId("hero-intro").textContent = content.hero.intro;
byId("club-title").textContent = content.club.title;
byId("club-copy").textContent = content.club.copy;

byId("discipline-list").innerHTML = content.disciplines.map((item, index) => `
  <article class="discipline-card">
    <div class="discipline-image image-${index + 1}" style="--card-image: url('${item.image}')"><span>${item.tag}</span></div>
    <div class="card-copy"><h3>${item.name}</h3><p>${item.detail}</p></div>
  </article>`).join("");

byId("event-list").innerHTML = content.events.map((event) => `
  <article class="event-card">
    <span class="event-date">${event.date}</span><h3>${event.name}</h3><p>${event.detail}</p>
    <a class="text-link" href="${event.link}" target="_blank" rel="noreferrer">${event.label}</a>
  </article>`).join("");

byId("result-list").innerHTML = content.results.map((result, index) => `
  <a class="result-row" href="${result.link}"><span class="result-index">0${index + 1}</span><span><strong>${result.name}</strong><small>${result.period}</small></span><span aria-hidden="true">↗</span></a>`).join("");

byId("contact-email").textContent = content.contact.email;
byId("contact-email").href = `mailto:${content.contact.email}`;
byId("contact-phone").textContent = content.contact.phone;
byId("contact-location").textContent = content.contact.location;
byId("year").textContent = new Date().getFullYear();

const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".site-nav");
toggle.addEventListener("click", () => {
  const expanded = toggle.getAttribute("aria-expanded") === "true";
  toggle.setAttribute("aria-expanded", String(!expanded));
  nav.classList.toggle("is-open", !expanded);
});
nav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    toggle.setAttribute("aria-expanded", "false");
    nav.classList.remove("is-open");
  }
});
