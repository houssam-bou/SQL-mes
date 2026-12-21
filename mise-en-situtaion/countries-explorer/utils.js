const API_URL = "https://countries.dev/countries";

const REGION_LABELS = {
  Africa: "Afrique",
  Americas: "Amériques",
  Europe: "Europe",
  Asia: "Asie",
  Oceania: "Océanie",
  Polar: "Régions polaires"
};

const REGION_ORDER = ["Africa", "Americas", "Europe", "Asia", "Oceania", "Polar"];

const POLAR_REGIONS = new Set(["Polar", "Antarctic", "Antarctic Ocean"]);

let allCountries = [];
let apiError = null;
let REGIONS = [];

function getRegionKey(country) {
  const region = country?.region;
  if (!region) return "";
  return POLAR_REGIONS.has(region) ? "Polar" : region;
}

function buildRegions(countries) {
  const keys = [...new Set(countries.map(getRegionKey).filter(Boolean))];

  return keys.sort((left, right) => {
    const leftIndex = REGION_ORDER.indexOf(left);
    const rightIndex = REGION_ORDER.indexOf(right);

    if (leftIndex === -1 && rightIndex === -1) return left.localeCompare(right, "fr");
    if (leftIndex === -1) return 1;
    if (rightIndex === -1) return -1;
    return leftIndex - rightIndex;
  });
}

async function fetchCountries() {
  if (typeof axios === "undefined") {
    throw new Error("La bibliothèque HTTP n’est pas disponible.");
  }

  const response = await axios.get(API_URL);

  if (!Array.isArray(response?.data)) {
    throw new TypeError("Le format des données reçues est inattendu.");
  }

  return response.data;
}

async function loadCountries() {
  try {
    const countries = await fetchCountries();

    allCountries = countries;
    REGIONS = buildRegions(countries);
    apiError = null;
  } catch (error) {
    apiError = error;
    allCountries = [];
    REGIONS = [];
    console.error("Atlas Voyages – impossible de charger les pays :", error);
  }

  return { countries: allCountries, error: apiError };
}

async function reloadCountries() {
  return loadCountries();
}

// Une seule requête au chargement du module. Les interactions utilisent ce cache.
await loadCountries();

export {
  API_URL,
  allCountries,
  apiError,
  REGIONS,
  REGION_LABELS,
  getRegionKey,
  reloadCountries
};
