// 1 - Tester le lien de l'API dans le navigateur
//  (https://restcountries.com/v3.1/all) : OK
// 2 - Créer une fonction pour "fetcher" les données,
// afficher les données dans la console: OK
// 3 - Passer les données à une variable : OK
// 4 - Créer une fonction d'affichage, et paramétrer l'affichage des cartes
// de chaque pays grace à la méthode MAP : OK
// 5 - Récupérer ce qui est tapé dans l'input et filtrer (avant le map)
// les données country.name.includes(inputSearch.value) : OK
// 6 - Avec la méthode Slice gérer le nombre de pays affichés
// (inputRange.value): OK
// 7 - Gérer les 3 boutons pour trier (méthode sort()) les pays : OK

const croissant = document.getElementById("minToMax");
const decroissant = document.getElementById("maxToMin");
const alphabetic = document.getElementById("alphabetic");
const rangeValue = document.getElementById("rangeValue");
const display = document.getElementById("countries-container");
const inputSearch = document.getElementById("inputSearch");
const inputRange = document.getElementById("inputRange");
let countries = [];
let displayedCountries = [];

async function fetchCountries() {
  const response = await fetch(
    "https://restcountries.com/v3.1/all?fields=name,population,region,capital,flags"
  );
  countries = await response.json();
  displayedCountries = [...countries];
  countriesDisplay(displayedCountries);
  filterSearch();
}

function countriesDisplay(countriesToDisplay) {
  display.innerHTML = countriesToDisplay
    .map((country) => {
      return `
    <div class="card"> 
    <img alt="${country.flags.alt}" src="${country.flags.png}">
    <h3>${country.name.common}</h3>
    <p>${country.capital[0]}</p>
    <p>Population : ${country.population.toLocaleString()}</p>
    </div>
    `;
    })
    .join("");
}

inputSearch.addEventListener("input", (e) => {
  e.preventDefault();
  const input = e.target.value.toLowerCase();
  const filter = countries.filter((country) =>
    country.name.common.toLowerCase().includes(input)
  );
  countriesDisplay(filter);
});

function filterSearch() {
  inputRange.addEventListener("change", (e) => {
    const range = e.target.value;
    displayedCountries = countries.slice(0, inputRange.value);
    rangeValue.innerHTML = inputRange.value;
    console.log(range);
    countriesDisplay(displayedCountries);
  });
  croissant.addEventListener("click", () => {
    const triCroissant = [...displayedCountries].sort(
      (a, b) => a.population - b.population
    );
    countriesDisplay(triCroissant);
  });
  decroissant.addEventListener("click", () => {
    const triDecroissant = [...displayedCountries].sort(
      (a, b) => b.population - a.population
    );
    countriesDisplay(triDecroissant);
  });
  alphabetic.addEventListener("click", () => {
    const ordreAlpha = [...displayedCountries].sort((a, b) =>
      a.name.common.localeCompare(b.name.common)
    );
    countriesDisplay(ordreAlpha);
    console.log(ordreAlpha);
  });
}

fetchCountries();
