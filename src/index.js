import "./styles.css";
import { Render } from "./render.js";
import { Weather } from "./api.js";

Render.button.addEventListener("click", () => {
  Weather.search(Render.input.value);
});

Render.fahBtn.addEventListener("click", () => {
  if (!Render.fahBtn.classList.contains("active")) {
    Weather.unitType = "us";
    Render.celBtn.setAttribute("class", "");
    Render.fahBtn.setAttribute("class", "active");
    if (Render.address.textContent) Weather.search(Render.address.textContent);
  }
});
Render.celBtn.addEventListener("click", () => {
  if (!Render.celBtn.classList.contains("active")) {
    Weather.unitType = "metric";
    Render.fahBtn.setAttribute("class", "");
    Render.celBtn.setAttribute("class", "active");
    if (Render.address.textContent) Weather.search(Render.address.textContent);
  }
});

Render.input.addEventListener("keypress", (e) => {
  if (e.key == "Enter") Render.button.click();
});
Render.celBtn.click();

const img = new Image();
Render.display.appendChild(img);

console.log(await import(`./assets/fog.svg`).default);

// check bookmark icons weather
