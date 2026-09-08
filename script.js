// Load Favorites //
const saved = JSON.parse(localStorage.getItem("favoriteDrinks")) || [];
const favoriteDrinks = saved;
const modal = document.querySelector("#modal");
const openBtn = document.querySelector(".btn");
const closeBtn = document.querySelector(".close");
const whiskeyBtn = document.querySelector("#whiskey-search");
const tequilaBtn = document.querySelector("#tequila-search");
const rumBtn = document.querySelector("#rum-search");
const ginBtn = document.querySelector("#gin-search");
const form = document.querySelector("#form");
const spinner = document.querySelector("#loading-spinner");

document.addEventListener("click", async (event) => {
  if (event.target.classList.contains("view-btn")) {
    const id = event.target.dataset.id;

    const res = await fetch(
      `https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${id}`,
    );
    const data = await res.json();
    const drink = data.drinks[0];

    openModal(drink);
  }
});

document.addEventListener("click", (event) => {
  if (event.target.classList.contains("remove-btn")) {
    const id = event.target.dataset.id;
    removeFavorite(id);
    renderFavorites();
  }
});

document.addEventListener("click", (event) => {
  if (event.target.id === "favorite-btn") {
    const drink = {
      id: event.target.dataset.id,
      name: event.target.dataset.name,
      thumb: event.target.dataset.thumb,
    };

    addFavorite(drink);
    modal.classList.remove("open");
    console.log(
      "Favorite drink successfully saved! ID =",
      drink.id,
      drink.name,
    );
  }
});

renderFavorites();

function addFavorite(drink) {
  if (!favoriteDrinks.some((d) => d.id === drink.id)) {
    favoriteDrinks.push(drink);
    localStorage.setItem("favoriteDrinks", JSON.stringify(favoriteDrinks));
  }
}

function removeFavorite(id) {
  const index = favoriteDrinks.findIndex((d) => d.id === id);
  if (index !== -1) {
    favoriteDrinks.splice(index, 1);
    localStorage.setItem("favoriteDrinks", JSON.stringify(favoriteDrinks));
  }
}

function renderFavorites() {
  const container = document.querySelector("#favorites-container");
  container.innerHTML = "";

  favoriteDrinks.forEach((drink) => {
    const card = document.createElement("div");
    card.classList.add("favorite-card");

    card.innerHTML = `
    <img src="${drink.thumb}" alt="${drink.name}">
      <h3>${drink.name}</h3>
      <button class="view-btn" data-id="${drink.id}">View Details</button>
      <button class="remove-btn" data-id="${drink.id}">Remove</button>
    `;

    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";

    removeBtn.addEventListener("click", () => {
      removeFavorite(drink.id);
      renderFavorites();
    });

    container.appendChild(card);
  });
}

spinner.style.display = "block"; //shows spinner//
spinner.style.display = "none"; //hides spinner//

ginBtn.addEventListener("click", () => {
  getGin();
});

rumBtn.addEventListener("click", () => {
  getRum();
});

tequilaBtn.addEventListener("click", () => {
  getTequila();
});

whiskeyBtn.addEventListener("click", () => {
  getWhiskey();
});

closeBtn.addEventListener("click", () => {
  document.querySelector("#modal").classList.remove("open");
});

document.querySelector("#modal").addEventListener("click", (event) => {
  if (event.target.id === "modal") {
    event.target.classList.remove("open");
  }
});

function openModal(drink) {
  const modal = document.querySelector("#modal");

  //Populate the modal fields
  document.querySelector("#modalTitle").textContent = drink.strDrink;
  document.querySelector("#modalImage").src = drink.strDrinkThumb;
  document.querySelector("#modalCategory").textContent =
    `Category: ${drink.strCategory}`;
  document.querySelector("#modalInstructions").textContent =
    drink.strInstructions;

  const ingredientsList = document.querySelector("#modalIngredients");
  ingredientsList.innerHTML - "";

  for (let i = 1; i <= 15; i++) {
    const ing = drink[`strIngredient${i}`];
    const meas = drink[`strMeasure${i}`];

    if (ing) {
      const li = document.createElement("li");
      li.textContent = `${ing} ${meas || ""}`;
      ingredientsList.appendChild(li);
    }
  }
  modal.classList.add("open");

  // Attach drink data to the button//
  const favBtn = document.querySelector("#favorite-btn");
  favBtn.dataset.id = drink.idDrink;
  favBtn.dataset.name = drink.strDrink;
  favBtn.dataset.thumb = drink.strDrinkThumb;

  console.log(drink.idDrink);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  spinner.classList.remove("hidden");
  getRecipe();
});

async function getRecipe() {
  const search = document.querySelector("#search").value;

  try {
    const response = await fetch(
      `https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${search}`,
    );

    if (!response.ok) {
      throw new Error(`Error! Status: ${response.status}`);
    }

    const data = await response.json();
    console.log("API data:", data);

    const results = document.querySelector("#search-results");
    results.innerHTML = "";

    data.drinks.forEach((drink) => {
      const card = document.createElement("div");
      card.classList.add("drink-card");

      card.innerHTML = `
        <button id="favorite-btn" classList.contains("remove-btn")="favorite-btn">❤️ Favorite</button>

        <h2>${drink.strDrink}</h2>
        <img src="${drink.strDrinkThumb}" alt="${drink.strDrink}">
        <p><strong>Category:</strong> ${drink.strCategory}</p>
      `;

      card.addEventListener("click", () => openModal(drink));

      results.appendChild(card);
      spinner.classList.add("hidden");
    });
  } catch (error) {
    console.error("Fetch error:", error);
  }
}

async function getWhiskey() {
  try {
    const response = await fetch(
      `https://www.thecocktaildb.com/api/json/v1/1/search.php?s=whiskey`,
    );

    if (!response.ok) {
      throw new Error(`Error! Status: ${response.status}`);
    }

    const data = await response.json();
    console.log("API data:", data);

    const results = document.querySelector("#search-results");
    results.innerHTML = "";

    data.drinks.forEach((drink) => {
      const card = document.createElement("div");
      card.classList.add("drink-card");

      card.innerHTML = `
        <button id="favorite-btn" classList.contains("remove-btn")="favorite-btn">❤️ Favorite</button>

        <h2>${drink.strDrink}</h2>
        <img src="${drink.strDrinkThumb}" alt="${drink.strDrink}">
        <p><strong>Category:</strong> ${drink.strCategory}</p>
      `;

      card.addEventListener("click", () => openModal(drink));

      results.appendChild(card);
    });
  } catch (error) {
    console.error("Fetch error:", error);
  }
}

async function getTequila() {
  try {
    const response = await fetch(
      `https://www.thecocktaildb.com/api/json/v1/1/search.php?s=tequila`,
    );

    if (!response.ok) {
      throw new Error(`Error! Status: ${response.status}`);
    }

    const data = await response.json();
    console.log("API data:", data);

    const results = document.querySelector("#search-results");
    results.innerHTML = "";

    data.drinks.forEach((drink) => {
      const card = document.createElement("div");
      card.classList.add("drink-card");

      card.innerHTML = `
        <button id="favorite-btn" classList.contains("remove-btn")="favorite-btn">❤️ Favorite</button>

        <h2>${drink.strDrink}</h2>
        <img src="${drink.strDrinkThumb}" alt="${drink.strDrink}">
        <p><strong>Category:</strong> ${drink.strCategory}</p>
      `;

      card.addEventListener("click", () => openModal(drink));

      results.appendChild(card);
    });
  } catch (error) {
    console.error("Fetch error:", error);
  }
}

async function getGin() {
  try {
    const response = await fetch(
      `https://www.thecocktaildb.com/api/json/v1/1/search.php?s=gin`,
    );

    if (!response.ok) {
      throw new Error(`Error! Status: ${response.status}`);
    }

    const data = await response.json();
    console.log("API data:", data);

    const results = document.querySelector("#search-results");
    results.innerHTML = "";

    data.drinks.forEach((drink) => {
      const card = document.createElement("div");
      card.classList.add("drink-card");

      card.innerHTML = `
        <button id="favorite-btn" classList.contains("remove-btn")="favorite-btn">❤️ Favorite</button>

        <h2>${drink.strDrink}</h2>
        <img src="${drink.strDrinkThumb}" alt="${drink.strDrink}">
        <p><strong>Category:</strong> ${drink.strCategory}</p>
      `;

      card.addEventListener("click", () => openModal(drink));

      results.appendChild(card);
    });
  } catch (error) {
    console.error("Fetch error:", error);
  }
}

async function getRum() {
  try {
    const response = await fetch(
      `https://www.thecocktaildb.com/api/json/v1/1/search.php?s=rum`,
    );

    if (!response.ok) {
      throw new Error(`Error! Status: ${response.status}`);
    }

    const data = await response.json();
    console.log("API data:", data);

    const results = document.querySelector("#search-results");
    results.innerHTML = "";

    data.drinks.forEach((drink) => {
      const card = document.createElement("div");
      card.classList.add("drink-card");

      card.innerHTML = `
        <button class="favorite-btn" id="favorite-btn" classList.contains("remove-btn")="favorite-btn">❤️ Favorite</button>

        <h2>${drink.strDrink}</h2>
        <img src="${drink.strDrinkThumb}" alt="${drink.strDrink}">
        <p><strong>Category:</strong> ${drink.strCategory}</p>
      `;

      card.addEventListener("click", () => openModal(drink));

      results.appendChild(card);
    });
  } catch (error) {
    console.error("Fetch error:", error);
  }
}
