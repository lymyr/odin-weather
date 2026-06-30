import { Render } from "./render.js";

class Weather {
  static unitType;
  static async search(loc) {
    const cleanedLoc = loc.replace(/(\s|,)+/g, "+");
    try {
      Render.isLoading = true;
      Render.clearDisplay();
      Render.load();
      // key is public. assignment does not involve backend
      let response = await fetch(
        `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${cleanedLoc}?unitGroup=${this.unitType}&key=82HYNEMU79T85V28M73QMDBM6&contentType=json`,
      );
      if (!response.ok) throw new Error(response.status, response.statusText);
      response = await response.json();
      Render.displayWeather(response);
    } catch (e) {
      Render.error.textContent = e;
    } finally {
      Render.isLoading = false;
    }
  }
}

export { Weather };
