import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ImageGallery from "react-image-gallery";
import "react-image-gallery/styles/css/image-gallery.css";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";

import data from "../data/properties.json";

export default function PropertyPage() {
  const { id } = useParams();
  const property = (data.properties || []).find((p) => String(p.id) === String(id));

  const [tabIndex, setTabIndex] = useState(0);

  const galleryItems = useMemo(() => {
    const imgs = property?.images?.length ? property.images : [property?.picture].filter(Boolean);
    return imgs.map((url) => ({ original: url, thumbnail: url }));
  }, [property]);

  if (!property) {
    return (
      <div className="page">
        <h2>Property not found</h2>
        <Link className="backBtn" to="/">Back</Link>
      </div>
    );
  }

  return (
    <div className="page">
      <Link className="backBtn" to="/">← Back</Link>

      <div className="detailCard">
        <h2 className="detailTitle">{property.location}</h2>
        <p className="detailMeta">
          {property.type} • {property.bedrooms} bedrooms • {property.postcode} • £{Number(property.price).toLocaleString()}
        </p>

        <ImageGallery items={galleryItems} showPlayButton={false} />

        <Tabs selectedIndex={tabIndex} onSelect={(i) => setTabIndex(i)}>
          <TabList>
            <Tab>Description</Tab>
            <Tab>Floor Plan</Tab>
            <Tab>Google Map</Tab>
          </TabList>

          <TabPanel>
            <p className="detailDesc">{property.description}</p>
          </TabPanel>

          <TabPanel>
            <img
              className="floorImg"
              src={property.floorPlan}
              alt="floor plan"
              onError={(e) => (e.currentTarget.style.display = "none")}
            />
            {!property.floorPlan && <p>No floor plan provided.</p>}
          </TabPanel>

          <TabPanel>
            <iframe
              title="map"
              width="100%"
              height="320"
              style={{ border: 0, borderRadius: "12px" }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src={`https://www.google.com/maps?q=${encodeURIComponent(property.postcode)}&output=embed`}
            />
          </TabPanel>
        </Tabs>
      </div>
    </div>
  );
}
