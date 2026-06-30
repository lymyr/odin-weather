import { format } from "date-fns";
import { Weather } from "./api.js";

class Render {
  static input = document.querySelector("input");
  static button = document.querySelector(".search");
  static display = document.querySelector(".display");
  static celBtn = document.querySelector("#cel");
  static fahBtn = document.querySelector("#fah");
  static error = document.querySelector(".error");

  // main header
  static #mainHeader = document.createElement("div");
  static #tempAddress = document.createElement("div");
  static #tempWrapper = document.createElement("div");
  static #temp = document.createElement("h1");
  static #feelsLike = document.createElement("p");
  static #currentDate = document.createElement("p");
  static address = document.createElement("p"); // used when changing units
  static #weatherWrapper = document.createElement("div");
  static #weatherIcon = document.createElement("img");
  static #weatherCondition = document.createElement("p");

  static #sunWrapper = document.createElement("div");
  static #sunrise = document.createElement("div");
  static #sunriseP = document.createElement("p");
  static #sunriseTime = document.createElement("p");
  static #sunset = document.createElement("div");
  static #sunsetP = document.createElement("p");
  static #sunsetTime = document.createElement("p");

  static #extraDetails = document.createElement("div");
  static #weatherDetailsWrapper = document.createElement("div");
  static #description = document.createElement("p");
  static #humidity = document.createElement("p");
  static #precip = document.createElement("p");
  static #windspeed = document.createElement("p");

  static #daysWrapper = document.createElement("div");

  static #days = []; // have icon, conditions, description

  static isLoading = false;

  static clearInput() {
    this.input.value = "";
  }

  static clearDisplay() {
    this.error.textContent = "";
    this.address.textContent = "";
    this.display.innerHTML = "";
    document.querySelector("body").setAttribute("class", "");
  }

  static #setupDisplay() {
    this.#mainHeader.setAttribute("class", "main-header");
    this.#tempWrapper.setAttribute("class", "temp-wrapper");
    this.#weatherWrapper.setAttribute("class", "weather-wrapper");
    this.#sunWrapper.setAttribute("class", "sun-time");
    this.#extraDetails.setAttribute("class", "extra-details");
    this.#weatherDetailsWrapper.setAttribute(
      "class",
      "weather-details-wrapper",
    );
    this.#daysWrapper.setAttribute("class", "days-wrapper");

    // div [0] layers for readability purposes
    this.display.appendChild(this.#mainHeader);
    this.#mainHeader.appendChild(this.#tempAddress); // div [0][0]
    this.#tempAddress.appendChild(this.#tempWrapper); // div [0][0][0]
    this.#tempWrapper.appendChild(this.#temp);
    this.#tempWrapper.appendChild(this.#feelsLike);
    this.#tempAddress.appendChild(this.address);
    this.#tempAddress.appendChild(this.#currentDate);
    this.#mainHeader.appendChild(this.#weatherWrapper); // div [0][1]
    this.#weatherWrapper.appendChild(this.#weatherIcon);
    this.#weatherWrapper.appendChild(this.#weatherCondition);

    const suntimeDetails = document.createElement("div");
    suntimeDetails.setAttribute("class", "suntime-details-wrapper");
    this.display.appendChild(suntimeDetails);
    // div [1]
    suntimeDetails.appendChild(this.#sunWrapper);
    this.#sunWrapper.appendChild(this.#sunrise); // div [1][0]
    this.#sunrise.appendChild(this.#sunriseP);
    this.#sunrise.appendChild(this.#sunriseTime);
    this.#sunWrapper.appendChild(this.#sunset); // div [1][1]
    this.#sunset.appendChild(this.#sunsetP);
    this.#sunset.appendChild(this.#sunsetTime);

    // div [2]
    suntimeDetails.appendChild(this.#extraDetails);

    this.#extraDetails.appendChild(this.#description);
    this.#extraDetails.appendChild(this.#weatherDetailsWrapper);
    this.#weatherDetailsWrapper.innerHTML = "";

    const details = ["Humidity", "Precipitation", "Windspeed"];
    const detailElems = [this.#humidity, this.#precip, this.#windspeed];
    details.forEach((detail, i) => {
      const div = document.createElement("div");
      div.setAttribute("class", "weather-details");
      const p = document.createElement("p");
      p.textContent = `${detail}`;
      div.appendChild(p);
      div.appendChild(detailElems[i]);
      this.#weatherDetailsWrapper.appendChild(div);
    });

    this.#days = [];
    // div [3]
    this.display.appendChild(this.#daysWrapper);
    this.#daysWrapper.innerHTML = "";
    for (let i = 0; i < 4; i++) {
      const daysContainer = document.createElement("div");
      const dayIcon = document.createElement("img");
      const dayCondition = document.createElement("p");
      dayCondition.setAttribute("class", "day-condition");
      const dayDate = document.createElement("p");
      dayDate.setAttribute("class", "day-date");
      daysContainer.appendChild(dayIcon);
      daysContainer.appendChild(dayCondition);
      daysContainer.appendChild(dayDate);

      this.#daysWrapper.appendChild(daysContainer); // div [3][i]
      this.#days.push(daysContainer);
    }
  }

  static displayWeather(json) {
    this.clearDisplay();
    this.#setupDisplay();

    document
      .querySelector("body")
      .setAttribute("class", `${json.currentConditions.icon}`);

    this.#temp.textContent = `${json.currentConditions.temp}°`;
    this.#feelsLike.textContent = `Feels Like ${json.currentConditions.feelslike}°`;

    this.#currentDate.textContent = `${format(new Date(json.days[0].datetimeEpoch * 1000), "PPPP")}`;
    this.address.textContent = `${json.resolvedAddress}`;

    import(`./assets/${json.currentConditions.icon}.svg`).then((img) => {
      this.#weatherIcon.src = img.default;
    });
    this.#weatherCondition.textContent = `${json.currentConditions.conditions}`;
    this.#sunriseP.textContent = "Sunrise";
    this.#sunriseTime.textContent = `${formatTime(json.currentConditions.sunrise)}`;
    this.#sunsetP.textContent = "Sunset";
    this.#sunsetTime.textContent = `${formatTime(json.currentConditions.sunset)}`;
    this.#description.textContent = `${json.description}`;
    this.#humidity.textContent = `${json.currentConditions.humidity}%`;
    const precip = json.currentConditions.precip;
    if (precip == null) this.#precip.textContent = "N/A";
    else this.#precip.textContent = precip;
    this.#windspeed.textContent = `${json.currentConditions.windspeed}`;

    if (Weather.unitType == "metric") {
      if (precip != null) this.#precip.textContent += "mm";
      this.#windspeed.textContent += "km/h";
    } else {
      if (precip != null) this.#precip.textContent += "in";
      this.#windspeed.textContent += "mi/h";
    }

    this.#days.forEach((day, i) => {
      const dayIcon = day.querySelector("img");
      import(`./assets/${json.days[i + 1].icon}.svg`).then((img) => {
        dayIcon.src = img.default;
      });
      const dayCondition = day.querySelector(".day-condition");
      const dayDate = day.querySelector(".day-date");
      dayCondition.textContent = `${json.days[i + 1].conditions}`;
      dayDate.textContent = `${format(new Date(json.days[i + 1].datetimeEpoch * 1000), "MMM d")}`;
    });
  }

  static async load() {
    const load = document.createElement("p");
    load.textContent = "";
    load.setAttribute("class", "load");
    this.display.appendChild(load);
    
    let i = 1;
    while (this.isLoading) {
      await this.#addDot(load);
      if (i % 4 == 0) load.textContent = "";
      i += 1;
    }

    if (this.error.textContent != "") load.textContent = ":(";
  }

  static async #addDot(elem) {
    const addDot = new Promise((res) => {
      setTimeout(() => {
        res(".");
      }, 600);
    });
    elem.textContent += await addDot;
  }
}

function formatTime(str) {
  let formatted = str.split(":");
  if (parseInt(formatted[0]) >= 12) {
    formatted[2] = "PM";
    if (parseInt(formatted[0]) > 12) {
      const hour = parseInt(formatted[0]) - 12;
      formatted[0] = "";
      if (hour < 10) formatted[0] = 0;
      formatted[0] += hour;
    }
  } else formatted[2] = "AM";
  return `${formatted[0]}:${formatted[1]} ${formatted[2]}`;
}

export { Render };
