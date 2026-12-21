import {
  API_URL,
  REGIONS,
  REGION_LABELS,
  getRegionKey,
  reloadCountries
} from "./utils.js";

export { API_URL };

const INITIAL_REGION = "Africa";

const state = {
  region: INITIAL_REGION,
  query: "",
  sortByPopulation: false,
  countries: [],
  loadError: null,
  loading: false
};

const dom = {
  regionSelect: document.getElementById("select-region"),
  searchInput: document.getElementById("country-search"),
  clearSearch: document.getElementById("clear-search"),
  sortButton: document.getElementById("trier-par-population"),
  resetButton: document.getElementById("reset-filters"),
  cardsContainer: document.getElementById("cards-container"),
  loader: document.getElementById("loader"),
  errorState: document.getElementById("error-state"),
  errorMessage: document.querySelector("[data-error-message]"),
  retryButton: document.getElementById("retry-button"),
  emptyState: document.getElementById("empty-state"),
  emptyReset: document.getElementById("empty-reset"),
  resultsCount: document.getElementById("results-count"),
  statCountries: document.getElementById("stat-countries"),
  statRegions: document.getElementById("stat-regions"),
  dialog: document.getElementById("country-dialog"),
  dialogContent: document.getElementById("dialog-content")
};

const populationFormatter = new Intl.NumberFormat("fr-FR");
const areaFormatter = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 });
const searchIndexCache = new WeakMap();
const countryIndex = new Map();

let listenersAttached = false;

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function normalizeText(value) {
  return String(value ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("fr");
}

function getCountryName(country) {
  return country?.translations?.fr || country?.name || "Pays inconnu";
}

function getFlagSource(country) {
  return country?.flags?.svg || country?.flags?.png || "";
}

function getFlagEmoji(country) {
  return country?.flag || "🌍";
}

function formatPopulation(value) {
  const population = Number(value);
  return Number.isFinite(population) ? populationFormatter.format(population) : "Non renseignée";
}

function formatArea(value) {
  const area = Number(value);
  return Number.isFinite(area) && area > 0 ? `${areaFormatter.format(area)} km²` : "Non renseignée";
}

function buildSearchIndex(country) {
  return normalizeText([
    country?.name,
    country?.translations?.fr,
    country?.nativeName,
    country?.alpha2Code,
    country?.alpha3Code,
    country?.capital
  ].filter(Boolean).join(" "));
}

function getSearchIndex(country) {
  if (!searchIndexCache.has(country)) {
    searchIndexCache.set(country, buildSearchIndex(country));
  }
  return searchIndexCache.get(country);
}

function filterCountries(countries = state.countries) {
  const query = normalizeText(state.query.trim());

  return countries.filter((country) => {
    const matchesRegion = !state.region || getRegionKey(country) === state.region;
    return matchesRegion && (!query || getSearchIndex(country).includes(query));
  });
}

function sortByPopulation(countries) {
  return [...countries].sort((left, right) => {
    return (Number(right?.population) || 0) - (Number(left?.population) || 0);
  });
}

function createCountryCard(country, index = 0) {
  const name = getCountryName(country);
  const code = escapeHtml(country?.alpha3Code || country?.alpha2Code || name);
  const flagSource = getFlagSource(country);
  const flagEmoji = getFlagEmoji(country);
  const capital = country?.capital ? escapeHtml(country.capital) : "Non renseignée";
  const population = escapeHtml(formatPopulation(country?.population));
  const region = escapeHtml(REGION_LABELS[getRegionKey(country)] || country?.region || "Autre");
  const delay = Math.min(index, 12) * 25;

  const flag = flagSource
    ? `<img src="${escapeHtml(flagSource)}" alt="Drapeau de ${escapeHtml(name)}" loading="lazy" data-flag-fallback="${escapeHtml(flagEmoji)}" />`
    : `<span class="flag-emoji" role="img" aria-label="Drapeau de ${escapeHtml(name)}">${escapeHtml(flagEmoji)}</span>`;

  return `
    <article class="country-card" style="animation-delay:${delay}ms">
      <div class="card-flag">${flag}</div>
      <div class="card-body">
        <div class="card-top">
          <h3>${escapeHtml(name)}</h3>
          <span class="region-pill">${region}</span>
        </div>
        <div class="card-meta">
          <p class="meta-row">
            <svg class="icon" aria-hidden="true"><use href="#icon-pin"></use></svg>
            <span>Capitale : <strong>${capital}</strong></span>
          </p>
          <p class="meta-row">
            <svg class="icon" aria-hidden="true"><use href="#icon-users"></use></svg>
            <span>Population : <strong>${population}</strong></span>
          </p>
        </div>
        <button type="button" class="card-action" data-action="details" data-country-code="${code}">
          Voir la fiche
          <svg class="icon" aria-hidden="true"><use href="#icon-arrow"></use></svg>
        </button>
      </div>
    </article>`;
}

function handleFlagFallbacks(root) {
  root.querySelectorAll("img[data-flag-fallback]").forEach((image) => {
    image.addEventListener("error", () => {
      const emoji = document.createElement("span");
      emoji.className = "flag-emoji";
      emoji.setAttribute("role", "img");
      emoji.setAttribute("aria-label", image.alt || "Drapeau");
      emoji.textContent = image.dataset.flagFallback || "🌍";
      image.replaceWith(emoji);
    }, { once: true });
  });
}

function displayCountries(countries = []) {
  dom.cardsContainer.innerHTML = countries.map(createCountryCard).join("");
  handleFlagFallbacks(dom.cardsContainer);
}

function showLoader(isLoading) {
  dom.loader.hidden = !isLoading;
  dom.cardsContainer.hidden = isLoading;

  if (isLoading) {
    dom.errorState.hidden = true;
    dom.emptyState.hidden = true;
  }
}

function showError(message) {
  dom.errorMessage.textContent = message;
  dom.errorState.hidden = false;
}

function hideError() {
  dom.errorState.hidden = true;
}

function updateStats() {
  dom.statCountries.textContent = state.countries.length
    ? populationFormatter.format(state.countries.length)
    : "—";
  dom.statRegions.textContent = REGIONS.length || "—";
}

function updateResetVisibility() {
  const hasFilters = Boolean(state.query.trim()) ||
    state.sortByPopulation ||
    (state.region && state.region !== INITIAL_REGION);

  dom.clearSearch.hidden = !state.query;
  dom.resetButton.hidden = !hasFilters;
}

function updateResultsCount(count) {
  const regionLabel = state.region
    ? REGION_LABELS[state.region] || state.region
    : "toutes les régions";

  dom.resultsCount.innerHTML = `<strong>${count}</strong> pays trouvé${count > 1 ? "s" : ""} · ${escapeHtml(regionLabel)}`;
}

function populateRegions() {
  const options = ['<option value="">Toutes les régions</option>'];

  REGIONS.forEach((region) => {
    const selected = region === INITIAL_REGION ? " selected" : "";
    options.push(`<option value="${escapeHtml(region)}"${selected}>${escapeHtml(REGION_LABELS[region] || region)}</option>`);
  });

  state.region = REGIONS.includes(INITIAL_REGION) ? INITIAL_REGION : "";
  dom.regionSelect.innerHTML = options.join("");
  dom.regionSelect.value = state.region;
}

function indexCountries(countries) {
  countryIndex.clear();
  countries.forEach((country) => {
    const code = country?.alpha3Code || country?.alpha2Code || country?.name;
    countryIndex.set(code, country);
  });
}

function openCountryDialog(country) {
  const name = getCountryName(country);
  const flagSource = getFlagSource(country);
  const flagEmoji = getFlagEmoji(country);
  const region = REGION_LABELS[getRegionKey(country)] || country?.region || "Autre";

  const details = [
    ["Capitale", country?.capital || "Non renseignée"],
    ["Population", formatPopulation(country?.population)],
    ["Superficie", formatArea(country?.area)],
    ["Sous-région", country?.subregion || "Non renseignée"],
    ["Langues", (country?.languages || []).map((language) => language.name).filter(Boolean).join(", ") || "Non renseignées"],
    ["Devises", (country?.currencies || []).map((currency) => {
      const label = currency.name || currency.code || "Devise inconnue";
      return currency.symbol ? `${label} (${currency.symbol})` : label;
    }).join(", ") || "Non renseignées"],
    ["Fuseaux horaires", (country?.timezones || []).slice(0, 4).join(", ") || "Non renseignés"]
  ];

  const mapLinks = [
    country?.maps?.googleMaps && `<a href="${escapeHtml(country.maps.googleMaps)}" target="_blank" rel="noopener noreferrer">Google Maps <svg class="icon" aria-hidden="true"><use href="#icon-arrow"></use></svg></a>`,
    country?.maps?.openStreetMaps && `<a href="${escapeHtml(country.maps.openStreetMaps)}" target="_blank" rel="noopener noreferrer">OpenStreetMap <svg class="icon" aria-hidden="true"><use href="#icon-arrow"></use></svg></a>`
  ].filter(Boolean).join("");

  const flag = flagSource
    ? `<img src="${escapeHtml(flagSource)}" alt="Drapeau de ${escapeHtml(name)}" data-flag-fallback="${escapeHtml(flagEmoji)}" />`
    : `<span class="flag-emoji" role="img" aria-label="Drapeau de ${escapeHtml(name)}">${escapeHtml(flagEmoji)}</span>`;

  dom.dialogContent.innerHTML = `
    <div class="dialog-header">
      ${flag}
      <button type="button" class="dialog-close" data-close-dialog aria-label="Fermer la fiche">
        <svg class="icon" aria-hidden="true"><use href="#icon-close"></use></svg>
      </button>
    </div>
    <div class="dialog-body">
      <p class="eyebrow">${escapeHtml(region)}</p>
      <h2 id="dialog-title">${escapeHtml(name)}</h2>
      ${country?.nativeName && country.nativeName !== name ? `<p class="dialog-native">${escapeHtml(country.nativeName)}</p>` : ""}
      <div class="detail-grid">
        ${details.map(([label, value]) => `
          <div class="detail-item">
            <span>${escapeHtml(label)}</span>
            <strong>${escapeHtml(value)}</strong>
          </div>`).join("")}
      </div>
      ${mapLinks ? `<div class="dialog-links">${mapLinks}</div>` : ""}
    </div>`;

  handleFlagFallbacks(dom.dialogContent);

  if (typeof dom.dialog.showModal === "function") {
    dom.dialog.showModal();
  } else {
    dom.dialog.setAttribute("open", "");
  }
}

function closeDialog() {
  if (typeof dom.dialog.close === "function") {
    dom.dialog.close();
  } else {
    dom.dialog.removeAttribute("open");
  }
}

function clearSearch({ focus = true } = {}) {
  state.query = "";
  dom.searchInput.value = "";
  if (focus) dom.searchInput.focus();
  render();
}

function resetFilters() {
  state.region = REGIONS.includes(INITIAL_REGION) ? INITIAL_REGION : "";
  state.query = "";
  state.sortByPopulation = false;

  dom.regionSelect.value = state.region;
  dom.searchInput.value = "";
  dom.sortButton.setAttribute("aria-pressed", "false");

  render();
}

function debounce(callback, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => callback(...args), delay);
  };
}

async function handleRetry() {
  if (state.loading) return;

  dom.retryButton.disabled = true;
  state.loading = true;
  render();

  const result = await reloadCountries();

  state.countries = result.countries;
  state.loadError = result.error;
  state.loading = false;

  populateRegions();

  if (state.region && !REGIONS.includes(state.region)) {
    state.region = REGIONS.includes(INITIAL_REGION) ? INITIAL_REGION : "";
    dom.regionSelect.value = state.region;
  }

  render();
  dom.retryButton.disabled = false;
}

function attachEventListeners() {
  if (listenersAttached) return;
  listenersAttached = true;

  const debouncedSearch = debounce((value) => {
    state.query = value;
    render();
  }, 100);

  dom.regionSelect.addEventListener("change", (event) => {
    state.region = event.target.value;
    render();
  });

  dom.searchInput.addEventListener("input", (event) => {
    const value = event.target.value;
    state.query = value;
    updateResetVisibility();
    debouncedSearch(value);
  });

  dom.clearSearch.addEventListener("click", () => clearSearch());

  dom.sortButton.addEventListener("click", () => {
    state.sortByPopulation = !state.sortByPopulation;
    dom.sortButton.setAttribute("aria-pressed", String(state.sortByPopulation));
    render();
  });

  dom.resetButton.addEventListener("click", resetFilters);
  dom.emptyReset.addEventListener("click", resetFilters);
  dom.retryButton.addEventListener("click", handleRetry);

  dom.cardsContainer.addEventListener("click", (event) => {
    const button = event.target.closest("[data-action='details']");
    if (!button) return;

    const country = countryIndex.get(button.dataset.countryCode);
    if (country) openCountryDialog(country);
  });

  dom.dialog.addEventListener("click", (event) => {
    if (event.target === dom.dialog || event.target.closest("[data-close-dialog]")) {
      closeDialog();
    }
  });
}

function render() {
  updateStats();
  updateResetVisibility();
  showLoader(state.loading);

  if (state.loading) {
    dom.resultsCount.textContent = "Chargement des pays…";
    return;
  }

  hideError();
  dom.emptyState.hidden = true;

  if (state.loadError) {
    dom.cardsContainer.hidden = true;
    dom.cardsContainer.innerHTML = "";
    countryIndex.clear();
    showError("Vérifie ta connexion, puis réessaie dans un instant.");
    dom.resultsCount.textContent = "Atlas indisponible";
    dom.resetButton.hidden = true;
    return;
  }

  if (!state.countries.length) {
    dom.cardsContainer.hidden = true;
    dom.cardsContainer.innerHTML = "";
    countryIndex.clear();
    dom.resultsCount.textContent = "Aucune donnée disponible";
    dom.resetButton.hidden = true;
    return;
  }

  const filteredCountries = filterCountries(state.countries);
  const visibleCountries = state.sortByPopulation
    ? sortByPopulation(filteredCountries)
    : filteredCountries;

  indexCountries(visibleCountries);
  displayCountries(visibleCountries);

  dom.emptyState.hidden = visibleCountries.length > 0;
  updateResultsCount(visibleCountries.length);
}

function init(countries = [], error = null) {
  state.countries = Array.isArray(countries) ? countries : [];
  state.loadError = error || null;
  state.loading = false;

  populateRegions();
  attachEventListeners();
  render();
}

export {
  filterCountries,
  sortByPopulation,
  createCountryCard,
  displayCountries,
  showLoader,
  showError,
  init
};
