import { Render } from "./render.js";

class Weather {
  static unitType;
  static async search(loc) {
    const cleanedLoc = loc.replace(/(\s|,)+/g, "+");
    try {
      Render.clearDisplay();
      Render.load();
      // key is public. assignment does not involve backend
      let response = await fetch(
        `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${cleanedLoc}?unitGroup=${this.unitType}&key=82HYNEMU79T85V28M73QMDBM6&contentType=json`,
      );
      console.log(response);
      if (!response.ok) throw new Error(response.status, response.statusText);
      response = await response.json();
      Render.clearInput();
      console.log(response);
      Render.clearDisplay();
      Render.displayWeather(response);
    } catch (e) {
      Render.clearDisplay();
      Render.error.textContent = e;
      console.log(e);
    }
  }
}

export { Weather };
