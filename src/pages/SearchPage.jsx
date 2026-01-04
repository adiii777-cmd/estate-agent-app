import { useEffect, useMemo, useState } from "react";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";

import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import SearchForm from "../components/SearchForm.jsx";
import PropertyList from "../components/propertyList.jsx";
import Favourites from "../components/Favourites.jsx";

import data from "../data/properties.json";
import { filterProperties } from "../utils/filterProperties.js";

const LS_KEY = "estate_favourites_v2";

export default function SearchPage() {
  const allProperties = data.properties || [];

  const [filters, setFilters] = useState({
    type: "",
    postcode: "",
    minPrice: "",
    maxPrice: "",
    minBeds: "",
    maxBeds: "",
    after: null,
    before: null,
  });

  const [favourites, setFavourites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(LS_KEY)) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(LS_KEY, JSON.stringify(favourites));
  }, [favourites]);

  // ✅ TOGGLE logic (click save again = remove)
  function toggleFavourite(property) {
    setFavourites((prev) => {
      const exists = prev.some((p) => p.id === property.id);
      return exists
        ? prev.filter((p) => p.id !== property.id)
        : [...prev, property];
    });
  }

  function removeFavourite(id) {
    setFavourites((prev) => prev.filter((p) => p.id !== id));
  }

  function clearFavourites() {
    setFavourites([]);
  }

  function clearFilters() {
    setFilters({
      type: "",
      postcode: "",
      minPrice: "",
      maxPrice: "",
      minBeds: "",
      maxBeds: "",
      after: null,
      before: null,
    });
  }

  const filtered = useMemo(
    () => filterProperties(allProperties, filters),
    [allProperties, filters]
  );

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="appShell">
        <Header />

        <div className="contentGrid">
          <Favourites
            favourites={favourites}
            onAdd={toggleFavourite}
            onRemove={removeFavourite}
            clearFavourites={clearFavourites}
          />

          <main>
            <section className="searchPanel">
              <SearchForm
                filters={filters}
                setFilters={setFilters}
                onClear={clearFilters}
              />
            </section>

            <section className="resultsPanel">
              <h2>Property Listings</h2>
              <PropertyList
                properties={filtered}
                favourites={favourites}
                onFavourite={toggleFavourite}
              />
            </section>
          </main>
        </div>

        <Footer />
      </div>
    </DndProvider>
  );
}
