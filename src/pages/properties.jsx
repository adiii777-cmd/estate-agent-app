import { useState } from "react";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";

import Header from "../components/Header";
import Footer from "../components/Footer";
import PropertyList from "../components/propertyList";
import data from "../data/properties.json";

export default function Properties() {
  const [favourites, setFavourites] = useState([]);

  function toggleFavourite(property) {
    setFavourites((prev) =>
      prev.some((p) => p.id === property.id)
        ? prev.filter((p) => p.id !== property.id)
        : [...prev, property]
    );
  }

  return (
    <DndProvider backend={HTML5Backend}>
      <Header />

      <main className="page">
        <h1>Our Properties</h1>
        <p>
          Explore our full portfolio of houses, flats, bungalows, and apartments.
        </p>

        <PropertyList
          properties={data.properties}
          favourites={favourites}
          onFavourite={toggleFavourite}
        />
      </main>

      <Footer />
    </DndProvider>
  );
}
