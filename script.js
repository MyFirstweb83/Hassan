const btn = document.querySelector(".nav-toggle");
const nav = document.getElementById("primnav");

function toggleMenu() {
  const open = btn.getAttribute("aria-expanded") === "true";
  btn.setAttribute("aria-expanded", !open);
  nav.hidden = open;
}
btn.addEventListener("click", toggleMenu);

/*klokka*/

function tick() {
  const el = document.getElementById("klokke");
  if (!el) return;
  const t = new Date();
  const dato = t.toLocaleDateString("no-NO", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
  const tid = t.toLocaleTimeString("no-NO", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
  el.textContent = `${dato} ${tid}`;
}
setInterval(tick, 1000);
tick();

/* lukk med Escape*/
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    btn.setAttribute("aria-expanded", "false");
    nav.hidden = true;
  }
});

//Auto-lukk når vi går opp til nettbrettt-bredde
const mq = matchMedia("(min-width: 768px)");
mq.addEventListener("change", (e) => {
  if (e.matches) {
    btn.setAttribute("aria-expanded", "false");
    nav.hidden = true;
  }
});
document.getElementById("btnMission").addEventListener("click", function () {
  document.getElementById("contentMission").style.display = "block";
  document.getElementById("contentVision").style.display = "none";
});

document.getElementById("btnVision").addEventListener("click", function () {
  document.getElementById("contentVision").style.display = "block";
  document.getElementById("contentMission").style.display = "none";
});
