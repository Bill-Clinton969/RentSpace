"use client";

import { useEffect, useState } from "react";

type Property = {
  id: number;
  name: string;
  location: string;
  price: number;
  mode: "Rent" | "Buy";
  beds: number;
  baths: number;
  image: string;
  description?: string;
  propertyType?: string;
  status?: "Available" | "Rented" | "Sold";
};

type BookingRequest = {
  id: number;
  propertyId: number;
  propertyName: string;
  customerName: string;
  phone: string;
  viewingDate: string;
  status: "Pending" | "Approved" | "Rejected";
};

const properties: Property[] = [
  {
    id: 1,
    name: "Westlands Modern Apartment",
    location: "Westlands, Nairobi",
    price: 65000,
    mode: "Rent",
    beds: 2,
    baths: 2,
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000&q=85",
  },
  {
    id: 2,
    name: "Kilimani Executive Suite",
    location: "Kilimani, Nairobi",
    price: 85000,
    mode: "Rent",
    beds: 3,
    baths: 2,
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1000&q=85",
  },
  {
    id: 3,
    name: "Karen Garden Villa",
    location: "Karen, Nairobi",
    price: 28500000,
    mode: "Buy",
    beds: 4,
    baths: 4,
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1000&q=85",
  },
  {
    id: 4,
    name: "Runda Family Home",
    location: "Runda, Nairobi",
    price: 42000000,
    mode: "Buy",
    beds: 5,
    baths: 4,
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1000&q=85",
  },
  {
    id: 5,
    name: "Kasarani City Apartment",
    location: "Kasarani, Nairobi",
    price: 28000,
    mode: "Rent",
    beds: 2,
    baths: 1,
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1000&q=85",
  },
  {
    id: 6,
    name: "Ruiru Contemporary House",
    location: "Ruiru, Kiambu",
    price: 12500000,
    mode: "Buy",
    beds: 3,
    baths: 3,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1000&q=85",
  },
];

export default function Home() {
  const [mode, setMode] = useState<"Rent" | "Buy">("Rent");
  const [query, setQuery] = useState("");
  const [search, setSearch] = useState("");
  const [saved, setSaved] = useState<number[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [showSaved, setShowSaved] = useState(false);
  const [selected, setSelected] = useState<Property | null>(null);
  const [viewingOpen, setViewingOpen] = useState(false);
  const [requestSent, setRequestSent] = useState(false);
  const [bookingRequests, setBookingRequests] = useState<BookingRequest[]>([]);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [viewingDate, setViewingDate] = useState("");
const handleBooking = () => {
  if (!selected) return;

  if (!customerName.trim() || !customerPhone.trim() || !viewingDate) {
    alert("Please complete all booking fields.");
    return;
  }

  const newRequest: BookingRequest = {
    id: Date.now(),
    propertyId: selected.id,
    propertyName: selected.name,
    customerName: customerName.trim(),
    phone: customerPhone.trim(),
    viewingDate,
    status: "Pending",
  };

  setBookingRequests((previous) => [...previous, newRequest]);

  setRequestSent(true);
  setCustomerName("");
  setCustomerPhone("");
  setViewingDate("");
};
  const [locationFilter, setLocationFilter] = useState("");
  const [propertyType, setPropertyType] = useState("All");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [bedrooms, setBedrooms] = useState("Any");
  const [sortOrder, setSortOrder] = useState("default");
  const [userProperties, setUserProperties] = useState<Property[]>([]);
  const [userPropertiesLoaded, setUserPropertiesLoaded] = useState(false);
  const [showAddProperty, setShowAddProperty] = useState(false);
  const [showDashboard, setShowDashboard] = useState(false);
  const [editingProperty, setEditingProperty] = useState<number | null>(null);
  const [newPropertyName, setNewPropertyName] = useState("");
  const [newPropertyLocation, setNewPropertyLocation] = useState("");
  const [newPropertyPrice, setNewPropertyPrice] = useState("");
  const [newPropertyMode, setNewPropertyMode] = useState<"Rent" | "Buy">("Rent");
  const [newPropertyType, setNewPropertyType] = useState("Apartment");
  const [newPropertyBeds, setNewPropertyBeds] = useState("1");
  const [newPropertyBaths, setNewPropertyBaths] = useState("1");
  const [newPropertyImage, setNewPropertyImage] = useState("");
  const [newPropertyDescription, setNewPropertyDescription] = useState("");

  useEffect(() => {
    try {
      const stored = localStorage.getItem("rentspace-saved");
      const ids: unknown = stored ? JSON.parse(stored) : [];
      if (Array.isArray(ids)) {
        setSaved(ids.filter((id): id is number => typeof id === "number"));
      }
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem("rentspace-saved", JSON.stringify(saved));
    } catch {}
  }, [saved, loaded]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("rentspace-booking-requests");
      const items: unknown = stored ? JSON.parse(stored) : [];
      if (Array.isArray(items)) {
        setBookingRequests(items);
      }
    } catch {
      console.error("Could not load booking requests.");
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        "rentspace-booking-requests",
        JSON.stringify(bookingRequests)
      );
    } catch {
      console.error("Could not save booking requests.");
    }
  }, [bookingRequests]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("rentspace-user-properties");
      const items: unknown = stored ? JSON.parse(stored) : [];
      if (Array.isArray(items)) {
        setUserProperties(items);
      }
    } catch {
      console.error("Could not load landlord properties.");
    }
    setUserPropertiesLoaded(true);
  }, []);

  useEffect(() => {
    if (!userPropertiesLoaded) return;
    try {
      localStorage.setItem(
        "rentspace-user-properties",
        JSON.stringify(userProperties)
      );
    } catch {
      console.error("Could not save landlord properties.");
    }
  }, [userProperties, userPropertiesLoaded]);

  const allProperties = [...properties, ...userProperties];

  const visible = allProperties.filter((property) => {
    if (showSaved) return saved.includes(property.id);

    const matchesSearch =
      `${property.name} ${property.location}`
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesLocation =
      property.location.toLowerCase().includes(locationFilter.toLowerCase());

    const type = property.name.includes("Villa")
      ? "Villa"
      : property.name.includes("Home") || property.name.includes("House")
      ? "House"
      : "Apartment";

    const matchesType = propertyType === "All" || type === propertyType;
    const matchesMin = minPrice === "" || property.price >= Number(minPrice);
    const matchesMax = maxPrice === "" || property.price <= Number(maxPrice);
    const matchesBedrooms = bedrooms === "Any" || property.beds >= Number(bedrooms);

    return property.mode === mode && matchesSearch && matchesLocation &&
      matchesType && matchesMin && matchesMax && matchesBedrooms;
  });

  const sortedProperties = [...visible].sort((a, b) => {
    if (sortOrder === "low") return a.price - b.price;
    if (sortOrder === "high") return b.price - a.price;
    return 0;
  });

  function toggleSave(id: number) {
    setSaved((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  }

  function goHome() {
    setShowSaved(false);
    setSearch("");
    setQuery("");
    setLocationFilter("");
    setPropertyType("All");
    setMinPrice("");
    setMaxPrice("");
    setBedrooms("Any");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function findProperties() {
    setSearch(query.trim());
    setShowSaved(false);
    document.getElementById("listings")?.scrollIntoView({
      behavior: "smooth",
    });
  }

  function addProperty() {
    const price = Number(newPropertyPrice);

    if (
      !newPropertyName.trim() ||
      !newPropertyLocation.trim() ||
      !newPropertyPrice.trim() ||
      !Number.isFinite(price) ||
      price <= 0
    ) {
      alert("Please enter a property name, location and valid price.");
      return;
    }

    const property: Property = {
      id: editingProperty ?? Date.now(),
      name: newPropertyName.trim(),
      location: newPropertyLocation.trim(),
      price,
      mode: newPropertyMode,
      beds: Number(newPropertyBeds),
      baths: Number(newPropertyBaths),
      image: newPropertyImage.trim() || "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
      description: newPropertyDescription.trim(),
      propertyType: newPropertyType,
      status: editingProperty !== null
        ? userProperties.find((p) => p.id === editingProperty)?.status || "Available"
        : "Available",
    };

    if (editingProperty !== null) {
      setUserProperties((previous) =>
        previous.map((p) => p.id === editingProperty ? property : p)
      );
      alert("Your property has been updated successfully!");
    } else {
      setUserProperties((previous) => [...previous, property]);
      alert("Your property has been added successfully!");
    }

    setMode(newPropertyMode);
    setShowSaved(false);
    setShowAddProperty(false);
    setEditingProperty(null);

    setNewPropertyName("");
    setNewPropertyLocation("");
    setNewPropertyPrice("");
    setNewPropertyImage("");
    setNewPropertyDescription("");
    setNewPropertyBeds("1");
    setNewPropertyBaths("1");
    setNewPropertyType("Apartment");
  }

  return (
    <main className="site">
      <header className="header">
        <button className="brand" onClick={goHome}>
          <span className="logo">âŒ‚</span> RentSpace
        </button>
        <nav>
          <button onClick={goHome}>Home</button>
          <button onClick={() => {
            setShowSaved(false);
            document.getElementById("listings")?.scrollIntoView({ behavior: "smooth" });
          }}>Properties</button>
          <button onClick={() => {
            setShowSaved(true);
            document.getElementById("listings")?.scrollIntoView({ behavior: "smooth" });
          }}>Saved ({saved.length})</button>
          <button onClick={() => {
            setShowSaved(false);
            setShowAddProperty(true);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}>List Your Property</button>
          <button onClick={() => {
            setShowDashboard(true);
            setShowAddProperty(false);
            setShowSaved(false);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}>Landlord Dashboard</button>
        </nav>
      </header>

      {showAddProperty && (
        <section className="listings">
          <div className="sectionHead">
            <div>
              <span className="eyebrow">LANDLORD PORTAL</span>
              <h2>List Your Property</h2>
              <p>Enter your property details below.</p>
            </div>
            <button className="details" type="button" onClick={() => setShowAddProperty(false)}>
              Cancel
            </button>
          </div>

          <form className="filterPanel" onSubmit={(event) => {
            event.preventDefault();
            addProperty();
          }}>
            <label>Property Name</label>
            <input required value={newPropertyName} onChange={(event) => setNewPropertyName(event.target.value)} placeholder="e.g. Westlands Luxury Apartment" />

            <label>Location</label>
            <input required value={newPropertyLocation} onChange={(event) => setNewPropertyLocation(event.target.value)} placeholder="e.g. Westlands, Nairobi" />

            <label>Price (KSh)</label>
            <input required type="number" min="1" value={newPropertyPrice} onChange={(event) => setNewPropertyPrice(event.target.value)} placeholder="e.g. 65000" />

            <label>Listing Type</label>
            <select value={newPropertyMode} onChange={(event) => setNewPropertyMode(event.target.value as "Rent" | "Buy")}>
              <option value="Rent">For Rent</option>
              <option value="Buy">For Sale</option>
            </select>

            <label>Property Category</label>
            <select value={newPropertyType} onChange={(event) => setNewPropertyType(event.target.value)}>
              <option value="Apartment">Apartment</option>
              <option value="House">House</option>
              <option value="Villa">Villa</option>
            </select>

            <label>Bedrooms</label>
            <input type="number" min="0" value={newPropertyBeds} onChange={(event) => setNewPropertyBeds(event.target.value)} />

            <label>Bathrooms</label>
            <input type="number" min="0" value={newPropertyBaths} onChange={(event) => setNewPropertyBaths(event.target.value)} />

            <label>Property Image URL</label>
            <input type="url" value={newPropertyImage} onChange={(event) => setNewPropertyImage(event.target.value)} placeholder="https://example.com/property.jpg" />

            <label>Property Description</label>
            <textarea value={newPropertyDescription} onChange={(event) => setNewPropertyDescription(event.target.value)} placeholder="Describe your property..." rows={4} />

            <button className="primary" type="submit">Submit Property</button>
          </form>
        </section>
      )}
      {showDashboard && (
        <section className="listings">
          <div className="sectionHead">
            <div>
              <span className="eyebrow">LANDLORD PORTAL</span>
              <h2>Landlord Dashboard</h2>
              <p>Manage your RentSpace property listings.</p>
            </div>
            <button className="details" onClick={() => setShowDashboard(false)}>
              Close Dashboard
            </button>
          </div>

          <div className="grid">
            <article className="card">
              <div className="cardBody">
                <span>Total Properties</span>
                <h2>{userProperties.length}</h2>
              </div>
            </article>

            <article className="card">
              <div className="cardBody">
                <span>Rental Properties</span>
                <h2>{userProperties.filter((p) => p.mode === "Rent").length}</h2>
              </div>
            </article>

            <article className="card">
              <div className="cardBody">
                <span>Properties for Sale</span>
                <h2>{userProperties.filter((p) => p.mode === "Buy").length}</h2>
              </div>
            </article>
          </div>

<h2>Customer Booking Requests</h2>

{bookingRequests.length === 0 ? (
  <div className="empty">
    No customer booking requests yet.
  </div>
) : (
  <div className="grid">
    {bookingRequests.map((request) => (
      <article className="card" key={request.id}>
        <div className="cardBody">
          <h3>{request.propertyName}</h3>

          <p className="location">
            Booking Request #{request.id}
          </p>

          <div className="features">
            <span>Customer: {request.customerName}</span>
          </div>

          <p>
            <strong>Phone:</strong> {request.phone}
          </p>

          <p>
            <strong>Viewing Date:</strong> {request.viewingDate}
          </p>

          <p>
            <strong>Status:</strong>{" "}
            <span
              style={{
                color:
                  request.status === "Approved"
                    ? "#16a34a"
                    : request.status === "Rejected"
                    ? "#dc2626"
                    : "#d97706",
                fontWeight: "bold"
              }}
            >
              {request.status}
            </span>
          </p>

          {request.status === "Pending" && (
            <div className="cardBottom">
              <button
                className="primary"
                onClick={() => {
                  setBookingRequests((previous) =>
                    previous.map((item) =>
                      item.id === request.id
                        ? { ...item, status: "Approved" }
                        : item
                    )
                  );
                }}
              >
                Approve Request
              </button>

              <button
                className="details"
                onClick={() => {
                  setBookingRequests((previous) =>
                    previous.map((item) =>
                      item.id === request.id
                        ? { ...item, status: "Rejected" }
                        : item
                    )
                  );
                }}
              >
                Reject Request
              </button>
            </div>
          )}
        </div>
      </article>
    ))}
  </div>
)}

          <h2>Your Listed Properties</h2>

          {userProperties.length === 0 ? (
            <div className="empty">
              You have not listed any properties yet.
            </div>
          ) : (
            <div className="grid">
              {userProperties.map((property) => (
                <article className="card" key={property.id}>
                  <div className="photo">
                    <img src={property.image} alt={property.name} />
                    <span className="tag">For {property.mode}</span>
                  </div>
                  <div className="cardBody">
                    <h3>{property.name}</h3>
                    <p className="location">{property.location}</p>
                    <div className="features">
                      <span>{property.beds} beds</span>
                      <span>{property.baths} baths</span>
                    </div>
                    <strong>
                      KSh {property.price.toLocaleString("en-KE")}
                    </strong>

                    <div className="statusControl">
                      <label>Availability Status</label>
                      <select
                        value={property.status || "Available"}
                        onChange={(event) => {
                          const newStatus = event.target.value as Property["status"];
                          setUserProperties((previous) =>
                            previous.map((p) =>
                              p.id === property.id
                                ? { ...p, status: newStatus }
                                : p
                            )
                          );
                        }}
                      >
                        <option value="Available">Available</option>
                        <option value="Rented">Rented</option>
                        <option value="Sold">Sold</option>
                      </select>
                    </div>

                    <div className="cardBottom">
                      <button
                        className="details"
                        onClick={() => {
                          setEditingProperty(property.id);
                          setNewPropertyName(property.name);
                          setNewPropertyLocation(property.location);
                          setNewPropertyPrice(String(property.price));
                          setNewPropertyMode(property.mode);
                          setNewPropertyType(property.propertyType || "Apartment");
                          setNewPropertyBeds(String(property.beds));
                          setNewPropertyBaths(String(property.baths));
                          setNewPropertyImage(property.image);
                          setNewPropertyDescription(property.description || "");
                          setShowDashboard(false);
                          setShowAddProperty(true);
                          setShowSaved(false);
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                      >
                        Edit Listing
                      </button>

                      <button
                        className="details"
                        onClick={() => {
                          const confirmed = window.confirm(
                            `Are you sure you want to delete "${property.name}"?`
                          );

                          if (confirmed) {
                            setUserProperties((previous) =>
                              previous.filter((p) => p.id !== property.id)
                            );
                          }
                        }}
                      >
                        Delete Listing
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          <button className="primary" onClick={() => {
            setShowDashboard(false);
            setShowAddProperty(true);
          }}>
            Add Another Property
          </button>
        </section>
      )}
      <section className="hero">
        <div className="heroInner">
          <span className="eyebrow">PROPERTY SEARCH â€¢ KENYA</span>
          <h1>Find a place to call home.</h1>
          <p>Explore apartments and houses for rent or sale in Kenya.</p>

          <div className="searchBox">
            <div className="tabs">
              {(["Rent", "Buy"] as const).map((item) => (
                <button
                  key={item}
                  className={mode === item ? "active" : ""}
                  onClick={() => setMode(item)}
                >
                  {item}
                </button>
              ))}
            </div>
            <form onSubmit={(event) => {
              event.preventDefault();
              findProperties();
            }}>
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search location, e.g. Westlands"
                aria-label="Search properties"
              />
              <button className="primary" type="submit">Search</button>
            </form>
          </div>
        </div>
      </section>

      <section className="listings" id="listings">
        <div className="sectionHead">
          <div>
            <span className="eyebrow">RENTSPACE COLLECTION</span>
            <h2>{showSaved ? "Saved properties" : `${mode === "Rent" ? "Rental" : "Sale"} properties`}</h2>
          </div>
          <div style={{display:"flex", alignItems:"center", gap:12, flexWrap:"wrap"}}>
            <span className="count">{visible.length} listings</span>
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              style={{padding:10, borderRadius:8, border:"1px solid #cbd5df"}}
            >
              <option value="default">Recommended</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
            </select>
          </div>
        </div>

        <div style={{
          background: "white",
          padding: 20,
          borderRadius: 14,
          marginBottom: 24,
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
          gap: 14,
          border: "1px solid #dfe6eb"
        }}>
          <label>
            Location
            <input
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
              placeholder="e.g. Nairobi"
              style={{ width: "100%", marginTop: 6 }}
            />
          </label>

          <label>
            Property type
            <select
              value={propertyType}
              onChange={(e) => setPropertyType(e.target.value)}
              style={{ width: "100%", padding: 13, marginTop: 6, borderRadius: 9 }}
            >
              <option>All</option>
              <option>Apartment</option>
              <option>House</option>
              <option>Villa</option>
            </select>
          </label>

          <label>
            Minimum price (KSh)
            <input
              type="number"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              placeholder="Minimum"
              style={{ width: "100%", marginTop: 6 }}
            />
          </label>

          <label>
            Maximum price (KSh)
            <input
              type="number"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              placeholder="Maximum"
              style={{ width: "100%", marginTop: 6 }}
            />
          </label>

          <label>
            Bedrooms
            <select
              value={bedrooms}
              onChange={(e) => setBedrooms(e.target.value)}
              style={{ width: "100%", padding: 13, marginTop: 6, borderRadius: 9 }}
            >
              <option value="Any">Any</option>
              <option value="1">1 or more</option>
              <option value="2">2 or more</option>
              <option value="3">3 or more</option>
              <option value="4">4 or more</option>
              <option value="5">5 or more</option>
            </select>
          </label>

          <button
            onClick={() => {
              setLocationFilter("");
              setPropertyType("All");
              setMinPrice("");
              setMaxPrice("");
              setBedrooms("Any");
              setSearch("");
              setQuery("");
              setShowSaved(false);
            }}
            style={{
              background: "#123e59",
              color: "white",
              border: 0,
              borderRadius: 9,
              padding: 12,
              alignSelf: "end"
            }}
          >
            Clear filters
          </button>
        </div>
        {visible.length === 0 && (
          <div className="empty">
            {showSaved
              ? "No saved properties yet. Use the heart on a listing to save it."
              : "No properties match your search. Try another location."}
            <button onClick={goHome}>Back to home</button>
          </div>
        )}

        <div className="grid">
          {sortedProperties.map((property) => (
            <article className="card" key={property.id}>
              <div className="photo">
                <img src={property.image} alt={property.name} />
                <span className="tag">For {property.mode}</span>
                <span className={`statusBadge status-${(property.status || "Available").toLowerCase()}`}>
                  {property.status || "Available"}
                </span>
                <button
                  className="heart"
                  aria-label={saved.includes(property.id) ? "Remove from saved" : "Save property"}
                  onClick={() => toggleSave(property.id)}
                >
                  {saved.includes(property.id) ? "â™¥" : "â™¡"}
                </button>
              </div>
              <div className="cardBody">
                <h3>{property.name}</h3>
                <p className="location">{property.location}</p>
                <div className="features">
                  <span>{property.beds} beds</span>
                  <span>{property.baths} baths</span>
                </div>
                <div className="cardBottom">
                  <div>
                    <strong>KSh {property.price.toLocaleString("en-KE")}</strong>
                    {property.mode === "Rent" && <small> / month</small>}
                  </div>
                  <button className="details" onClick={() => setSelected(property)}>
                    Details â†’
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {selected && (
        <div className="overlay" onClick={() => setSelected(null)}>
          <section className="modal" role="dialog" aria-modal="true"
            aria-label="Property details" onClick={(event) => event.stopPropagation()}>
            <button className="close" onClick={() => setSelected(null)}>âœ•</button>
            <img src={selected.image} alt={selected.name} />
            <div className="cardBody">
              <h2>{selected.name}</h2>
              <p>{selected.location}</p>
              <p>{selected.beds} bedrooms Â· {selected.baths} bathrooms</p>
              <p><strong>KSh {selected.price.toLocaleString("en-KE")}</strong>
                {selected.mode === "Rent" ? " / month" : ""}</p>
              <button className="primary" onClick={() => toggleSave(selected.id)}>
                {saved.includes(selected.id) ? "Remove from saved" : "Save property"}
              </button>
<div style={{ marginTop: 20 }}>
  {!viewingOpen && !requestSent && (
    <button
      className="primary"
      onClick={() => setViewingOpen(true)}
    >
      Request Property Viewing
    </button>
  )}

  {viewingOpen && !requestSent && (
    <div style={{ marginTop: 20 }}>
      <h3>Book a Property Viewing</h3>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          handleBooking();
        }}
        style={{ display: "grid", gap: 12 }}
      >
        <input
          type="text"
          placeholder="Your full name"
          value={customerName}
          onChange={(event) => setCustomerName(event.target.value)}
          required
        />

        <input
          type="tel"
          placeholder="Your phone number"
          value={customerPhone}
          onChange={(event) => setCustomerPhone(event.target.value)}
          required
        />

        <input
          type="date"
          value={viewingDate}
          min={new Date().toISOString().split("T")[0]}
          onChange={(event) => setViewingDate(event.target.value)}
          required
        />

        <button type="submit" className="primary">
          Submit Viewing Request
        </button>

        <button
          type="button"
          onClick={() => setViewingOpen(false)}
        >
          Cancel
        </button>
      </form>
    </div>
  )}

  {requestSent && (
    <div style={{
      marginTop: 20,
      padding: 15,
      background: "#dcfce7",
      borderRadius: 10,
      color: "#166534"
    }}>
      <strong>Viewing request submitted successfully!</strong>
      <p>Your request is awaiting landlord approval.</p>
      <button
        onClick={() => {
          setRequestSent(false);
          setViewingOpen(false);
        }}
      >
        Close
      </button>
    </div>
  )}
</div>
            </div>
          </section>
        </div>
      )}

      <footer>Â© RentSpace Â· Property marketplace demo</footer>

      <style jsx>{`
        .site { min-height: 100vh; background: #f5f7fa; color: #182a3b; font-family: Arial, sans-serif; }
        * { box-sizing: border-box; }
        button { cursor: pointer; font: inherit; }
        .header { background: white; display: flex; align-items: center; justify-content: space-between; padding: 18px 6%; gap: 16px; flex-wrap: wrap; }
        .brand { border: 0; background: none; font-size: 26px; font-weight: 800; color: #123e59; display: flex; align-items: center; gap: 8px; }
        .logo { background: #087e83; color: white; border-radius: 12px; width: 40px; height: 40px; display: grid; place-items: center; font-size: 30px; }
        nav { display: flex; gap: 14px; flex-wrap: wrap; }
        nav button { border: 0; background: transparent; color: #40576b; padding: 8px; }
        nav button:hover, .details:hover { color: #087e83; }
        .hero { padding: 70px 6%; background: linear-gradient(90deg, rgba(12,39,55,.91), rgba(12,39,55,.46)), url('https://images.unsplash.com/photo-1600607688969-a5bfcd646154?w=1800&q=85') center/cover; color: white; }
        .heroInner { max-width: 850px; }
        .eyebrow { font-size: 11px; letter-spacing: 2px; font-weight: 700; color: #087e83; }
        .hero .eyebrow { color: #a2eee4; }
        h1 { font-size: clamp(36px, 5.5vw, 72px); line-height: 1.08; margin: 16px 0; letter-spacing: -2px; }
        .hero p { font-size: 18px; line-height: 1.5; color: #e3edf2; }
        .searchBox { margin-top: 28px; background: white; border-radius: 16px; padding: 16px; color: #182a3b; }
        .tabs { display: flex; gap: 8px; margin-bottom: 12px; }
        .tabs button { border: 0; border-radius: 8px; padding: 8px 20px; background: #edf2f4; color: #40576b; }
        .tabs .active { background: #d8f1ed; color: #076b68; font-weight: bold; }
        form { display: flex; gap: 10px; flex-wrap: wrap; }
        input { flex: 1; min-width: 160px; border: 1px solid #cbd5df; border-radius: 9px; padding: 13px; font: inherit; color: #182a3b; background: white; }
        .primary { border: 0; background: #087e83; color: white; padding: 13px 24px; border-radius: 9px; font-weight: bold; }
        .primary:hover { background: #06676c; }
        .listings { padding: 40px 6% 60px; }
        .sectionHead { display: flex; align-items: end; justify-content: space-between; gap: 12px; margin-bottom: 22px; }
        h2 { margin: 7px 0 0; font-size: 30px; letter-spacing: -1px; }
        .count, .location, small { color: #607487; }
        .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr)); gap: 22px; }
        .card { background: white; border: 1px solid #dfe6eb; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 16px #182a3b0b; }
        .photo { position: relative; }
        .photo img, .modal img { width: 100%; height: 215px; object-fit: cover; display: block; }
        .tag, .heart { position: absolute; top: 12px; background: white; border: 0; }
        .tag { left: 12px; padding: 7px 12px; border-radius: 20px; color: #076b68; font-size: 12px; font-weight: bold; }
        .statusBadge { position: absolute; top: 56px; right: 12px; padding: 7px 12px; border-radius: 20px; font-size: 12px; font-weight: bold; }
        .status-available { background: #dcfce7; color: #166534; }
        .status-rented { background: #ffedd5; color: #9a3412; }
        .status-sold { background: #fee2e2; color: #991b1b; }
        .heart { right: 12px; width: 36px; height: 36px; border-radius: 50%; color: #087e83; font-size: 24px; }
        .cardBody { padding: 20px; }
        h3 { margin: 0; font-size: 20px; }
        .location { margin: 8px 0 16px; }
        .features { display: flex; gap: 10px; margin-bottom: 16px; }
        .features span { background: #edf3f6; border-radius: 7px; padding: 7px 10px; font-size: 13px; }
        .cardBottom { border-top: 1px solid #e4e9ed; padding-top: 14px; display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }
        strong { font-size: 19px; color: #123e59; }
        .details { border: 0; background: none; color: #087e83; font-weight: bold; }
        .empty { background: white; padding: 24px; border-radius: 12px; }
        .empty button { display: block; margin-top: 12px; border: 0; color: #087e83; background: none; }
        .overlay { position: fixed; inset: 0; background: #0008; display: grid; place-items: center; padding: 16px; z-index: 10; }
        .modal { position: relative; width: min(480px, 100%); max-height: 90vh; overflow: auto; background: white; border-radius: 16px; }
        .close { position: absolute; right: 12px; top: 12px; border: 0; border-radius: 50%; width: 34px; height: 34px; background: white; }
        footer { padding: 22px 6%; background: white; color: #607487; font-size: 14px; }
      `}</style>
    </main>
  );
}





























