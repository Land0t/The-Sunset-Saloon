import { useEffect, useState } from "react";

const API = "https://www.thecocktaildb.com/api/json/v1/1";

function readFavorites() {
    try {
        return JSON.parse(localStorage.getItem("favoriteDrinks") || "[]")
    } catch {
        return [];
    }
}

export default function CocktailFinder() {
    const [search, setSearch] = useState("");
    const [drinks, setDrinks] = useState([]);
    const [favorites, setFavorites] = useState(readFavorites)
    const [selectedDrink, setSelectedDrink] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        localStorage.setItem("favoriteDrinks", JSON.stringify(favorites));}, [favorites]);

    async function searchDrinks(query) {
        setLoading(true);
        setError("");

        try {
            const response = await fetch(
                `${API}/search.php?s=${(query)}`,);
                if (!response.ok) throw new Error(`Request failed (${response.status})`);

                const data = await response.json();
                setDrinks(data.drinks ?? []);
        } catch (err) {
            setError(err.message);
            setDrinks([]);
        } finally {
            setLoading(false);
        }
    }
    async function showDetails(id) {
        setError("");

        try {
            const response = await fetch(`${API}/lookup.php?i=${id}`);
            if (!response.ok) throw new Error(`Request failed (${response.status})`)

            const data = await response.json();
            setSelectedDrink(data.drinks[0] ?? null);
        } catch (err) {
            setError(err.message);
        }
    }

    function toggleFavorite(selectedDrink){
        const favorite = {
          id: selectedDrink.idDrink,
          name: selectedDrink.strDrink,
          thumb: selectedDrink.strDrinkThumb,
        };

        setFavorites((current) =>
            current.some((item) => item.id === favorite.id)
            ? current.filter((item) => item.id !== favorite.id)
            :[...current, favorite],)
    };

    const favoriteIds = new Set(favorites.map((drink) => drink.id));

  return (
    <main className="page-wrapper">
      <h2 style={{ fontStyle: "italic" }}>Search your recipe or liquor by name</h2>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          searchDrinks(search);
        }}
      >
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="What's your poison?"
        />
        <button type="submit">Ask the bartender</button>
      </form>

      <h2 style={{ fontStyle: "italic" }}>
        Or, click a button and find something that uses:
      </h2>
      {["whiskey", "tequila", "rum", "gin"].map((spirit) => (
        <button
          className="btn"
          key={spirit}
          onClick={() => {
            searchDrinks(spirit);
          }}
        >
          {spirit[0].toUpperCase() + spirit.slice(1)}
        </button>
      ))}

      {loading && <div className="Spinner" />}
      {error && <p role="alert">{error}</p>}

      <section id="search-results">
        {drinks.map((drink) => (
          <article className="drink-card" key={drink.idDrink}>
            <h2>{drink.strDrink}</h2>
            <button
              type="button"
              className="drink-image-button"
              onClick={() => showDetails(drink.idDrink)}
            >
              <img
                className="drink-image"
                src={drink.strDrinkThumb}
                alt={drink.strDrink}
              />
            </button>
            <p>Category: {drink.strCategory}</p>
            {favoriteIds.has(drink.idDrink)}
          </article>
        ))}
      </section>

      <section>
        <h2>Favorites</h2>
        {favorites.map((drink) => (
          <article className="favorite-card" key={drink.id}>
            <button
              className="drink-image-button"
              onClick={() => showDetails(drink.id)}
            >
              <img className="drink-image" src={drink.thumb} alt={drink.name} />
              <h3>{drink.name}</h3>
            </button>
            <button
              className="btn"
              onClick={() =>
                setFavorites((current) =>
                  current.filter((item) => item.id !== drink.id),
                )
              }
            >
              Remove from Favorites
            </button>
          </article>
        ))}
      </section>

      {selectedDrink && (
        <div
          className="modal open"
          onClick={(event) => {
            if (event.target === event.currentTarget) setSelectedDrink(null);
          }}
        >
          <div className="modal-content">
            <button className="close" onClick={() => setSelectedDrink(null)}>
              &times;
            </button>
            <button
              type="button"
              className="btn"
              onClick={() => toggleFavorite(selectedDrink)}
            >
              {favoriteIds.has(selectedDrink.idDrink)
                ? "Remove from Favorites"
                : "❤️ Favorite"}
            </button>
            <h2>{selectedDrink.strDrink}</h2>
            <img
              src={selectedDrink.strDrinkThumb}
              alt={selectedDrink.strDrink}
            />
            <p>Category: {selectedDrink.strCategory}</p>
            <p>{selectedDrink.strInstructions}</p>
            <h3>Ingredients</h3>
            <ul>
              {Array.from({ length: 15 }, (_, index) => {
                const ingredient = selectedDrink[`strIngredient${index + 1}`];
                const measure = selectedDrink[`strMeasure${index + 1}`];
                return ingredient ? (
                  <li key={`${ingredient}-${index}`}>
                    {ingredient} {measure}
                  </li>
                ) : null;
              })}
            </ul>
          </div>
        </div>
      )}
    </main>
  );
}