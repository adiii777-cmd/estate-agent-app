import { Link } from "react-router-dom";
import { useDrag } from "react-dnd";

const ITEM_TYPE = "PROPERTY_CARD";

export default function PropertyCard({ property, onToggleFavourite, isFavourite }) {
  const [{ isDragging }, dragRef] = useDrag(
    () => ({
      type: ITEM_TYPE,
      item: { property },
      collect: (monitor) => ({
        isDragging: monitor.isDragging(),
      }),
    }),
    [property]
  );

  return (
    <article
      ref={dragRef}
      className="pCard"
      style={{ opacity: isDragging ? 0.6 : 1 }}
    >
      <div className="pImgWrap">
        <img className="pImg" src={property.picture} alt={property.location} />

        <button
          className={`heartBtn ${isFavourite ? "active" : ""}`}
          onClick={() => onToggleFavourite(property)}
          type="button"
        >
          ♥
        </button>
      </div>

      <div className="pBody">
        <div className="pTitle">{property.location}</div>
        <div className="pPrice">£{property.price.toLocaleString()}</div>
        <div className="pMeta">
          {property.type} • {property.bedrooms} Bed • {property.postcode}
        </div>

        <p className="pDesc">{property.description}</p>

        <div className="pActions">
          <Link className="viewBtn" to={`/property/${property.id}`}>
            View Details
          </Link>

          <button
            className={`saveBtn ${isFavourite ? "saved" : ""}`}
            onClick={() => onToggleFavourite(property)}
            type="button"
          >
            {isFavourite ? "Remove" : "Save"}
          </button>
        </div>
      </div>
    </article>
  );
}
