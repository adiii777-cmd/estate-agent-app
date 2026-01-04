import { useDrag, useDrop } from "react-dnd";

const ITEM_TYPE = "PROPERTY_CARD";

function FavouriteItem({ property, onRemove }) {
  const [{ isDragging }, dragRef] = useDrag(
    () => ({
      type: ITEM_TYPE,
      item: { property },
      end: (_item, monitor) => {
        if (!monitor.didDrop()) onRemove(property.id);
      },
      collect: (monitor) => ({
        isDragging: monitor.isDragging(),
      }),
    }),
    [property]
  );

  return (
    <div
      ref={dragRef}
      className="favItem"
      style={{ opacity: isDragging ? 0.5 : 1 }}
    >
      <div className="favLeft">
        <div className="favPrice">£{property.price.toLocaleString()}</div>
        <div className="favLoc">{property.location}</div>
        <div className="favMini">
          {property.type} • {property.bedrooms} beds
        </div>
      </div>

      <button className="favRemoveBtn" onClick={() => onRemove(property.id)}>
        Remove
      </button>
    </div>
  );
}

export default function Favourites({ favourites, onAdd, onRemove, clearFavourites }) {
  const [, dropRef] = useDrop(
    () => ({
      accept: ITEM_TYPE,
      drop: (item) => {
        onAdd(item.property);
      },
    }),
    [onAdd]
  );

  return (
    <aside className="favPanel" ref={dropRef}>
      <h3 className="favTitle">
        Favourite Properties ({favourites.length})
      </h3>

      {favourites.length === 0 ? (
        <div className="favEmpty">
          <p>Drag properties here or click ♥ Save</p>
        </div>
      ) : (
        <>
          <button className="clearAllBtn" onClick={clearFavourites}>
            Clear All
          </button>

          <div className="favList">
            {favourites.map((p) => (
              <FavouriteItem
                key={p.id}
                property={p}
                onRemove={onRemove}
              />
            ))}
          </div>

          <div className="favDropHint">🗑 Drag out to remove</div>
        </>
      )}
    </aside>
  );
}
