(() => {
  const key = "skillbench.theme";
  const system = matchMedia("(prefers-color-scheme: dark)");
  const root = document.documentElement;
  let preference = "system";
  let select;

  function apply(value) {
    preference = value === "light" || value === "dark" ? value : "system";
    root.dataset.theme =
      preference === "system"
        ? system.matches
          ? "dark"
          : "light"
        : preference;
    if (select) {
      select.value = preference;
      select.parentElement.dataset.choice = preference;
    }
  }

  function restore() {
    try {
      apply(localStorage.getItem(key));
    } catch {
      apply(preference);
    }
  }

  // Set colors before the first paint, even if storage is blocked.
  restore();
  system.addEventListener("change", () => apply(preference));
  window.addEventListener("storage", (event) => {
    if (event.key === key || event.key === null) restore();
  });
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) restore();
  });

  document.addEventListener("DOMContentLoaded", () => {
    const nav = document.querySelector("nav");
    const picker = document.createElement("label");
    picker.className = "theme";
    picker.innerHTML = `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <g class="system"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M12 17v4M8 21h8"/></g>
        <g class="light"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></g>
        <path class="dark" d="M20.8 13A9 9 0 0 1 11 3.2 9 9 0 1 0 20.8 13Z"/>
      </svg>
      <select aria-label="Theme" title="Theme">
        <option value="light">Light</option>
        <option value="dark">Dark</option>
        <option value="system">Same as system</option>
      </select>`;
    select = picker.querySelector("select");
    select.addEventListener("change", () => {
      apply(select.value);
      try {
        localStorage.setItem(key, preference);
      } catch {
        // Keep the selection for this page when storage is disabled.
      }
    });
    apply(preference);
    nav.insertBefore(picker, nav.querySelector(".navcta"));
  });
})();
