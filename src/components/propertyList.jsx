import PropertyCard from "./propertyCard.jsx";

export default function PropertyList({ properties, favourites, onFavourite }) {
  return (
    <div className="cardsGrid">
      {properties.map((p) => (
        <PropertyCard
          key={p.id}
          property={p}
          isFavourite={favourites.some((f) => f.id === p.id)}
          onToggleFavourite={onFavourite}
        />
      ))}
    </div>
  );
}
