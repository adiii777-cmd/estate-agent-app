import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

export default function SearchForm({ filters, setFilters, onClear }) {
  return (
    <div className="searchGrid">
      <div className="field">
        <label>Property Type</label>
        <select
          value={filters.type}
          onChange={(e) => setFilters((p) => ({ ...p, type: e.target.value }))}
        >
          <option value="">Any</option>
          <option value="House">House</option>
          <option value="Flat">Flat</option>

          {/* ✅ NEW TYPES */}
          <option value="Bungalow">Bungalow</option>
          <option value="Apartment">Apartment</option>
        </select>
      </div>

      <div className="field">
        <label>Postcode</label>
        <input
          value={filters.postcode}
          placeholder="Area (e.g. BR1)"
          onChange={(e) =>
            setFilters((p) => ({ ...p, postcode: e.target.value }))
          }
        />
      </div>

      <div className="field">
        <label>Price (£)</label>
        <div className="twoInputs">
          <input
            type="number"
            value={filters.minPrice}
            placeholder="Min"
            onChange={(e) =>
              setFilters((p) => ({ ...p, minPrice: e.target.value }))
            }
          />
          <input
            type="number"
            value={filters.maxPrice}
            placeholder="Max"
            onChange={(e) =>
              setFilters((p) => ({ ...p, maxPrice: e.target.value }))
            }
          />
        </div>
      </div>

      <div className="field">
        <label>Bedrooms</label>
        <div className="twoInputs">
          <input
            type="number"
            value={filters.minBeds}
            placeholder="Min"
            onChange={(e) =>
              setFilters((p) => ({ ...p, minBeds: e.target.value }))
            }
          />
          <input
            type="number"
            value={filters.maxBeds}
            placeholder="Max"
            onChange={(e) =>
              setFilters((p) => ({ ...p, maxBeds: e.target.value }))
            }
          />
        </div>
      </div>

      <div className="field">
        <label>Added After</label>
        <DatePicker
          selected={filters.after}
          onChange={(d) => setFilters((p) => ({ ...p, after: d }))}
          placeholderText="Select Date"
          className="dateInput"
        />
      </div>

      <div className="field">
        <label>Added Before</label>
        <DatePicker
          selected={filters.before}
          onChange={(d) => setFilters((p) => ({ ...p, before: d }))}
          placeholderText="Select Date"
          className="dateInput"
        />
      </div>

      <div className="field">
        <button className="clearBtn" type="button" onClick={onClear}>
          Clear Filters
        </button>
      </div>
    </div>
  );
}
