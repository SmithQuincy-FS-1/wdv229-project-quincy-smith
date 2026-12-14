// src/pages/UserSettingsPage.jsx
import { useState } from "react";

export default function UserSettingsPage() {
  let [notificationsEnabled, setNotificationsEnabled] = useState(true);
  let [metricUnits, setMetricUnits] = useState(false);
  let [darkTheme, setDarkTheme] = useState(false);
  let [mealPrepMode, setMealPrepMode] = useState(false);

  function handleThemeToggle() {
    let nextValue = !darkTheme;
    setDarkTheme(nextValue);

    let rootEl = document.querySelector("body");
    if (rootEl) {
      rootEl.dataset.theme = nextValue ? "dark" : "light";
    }
  }

  return (
    <main>
      <h1>User / Settings</h1>
      <p>Profile: Quincy</p>

      <section aria-label="App Preferences">
        <fieldset>
          <legend>Preferences</legend>

          <label>
            <input
              type="checkbox"
              checked={notificationsEnabled}
              onChange={function (event) {
                setNotificationsEnabled(event.target.checked);
              }}
            />
            Notifications: {notificationsEnabled ? "On" : "Off"}
          </label>

          <label>
            <input
              type="checkbox"
              checked={metricUnits}
              onChange={function (event) {
                setMetricUnits(event.target.checked);
              }}
            />
            Measurement Unit: {metricUnits ? "Metric" : "US Customary"}
          </label>

          <label>
            <input
              type="checkbox"
              checked={darkTheme}
              onChange={handleThemeToggle}
            />
            App Theme: {darkTheme ? "Dark" : "Light"}
          </label>

          <label>
            <input
              type="checkbox"
              checked={mealPrepMode}
              onChange={function (event) {
                setMealPrepMode(event.target.checked);
              }}
            />
            Meal Prep Mode: {mealPrepMode ? "Active" : "Off"}
          </label>
        </fieldset>
      </section>
    </main>
  );
}