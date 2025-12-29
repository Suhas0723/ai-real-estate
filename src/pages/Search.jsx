import { useEffect, useMemo, useState } from "react";
import { Search as SearchIcon, MapPin, DollarSign } from "lucide-react";
import { Card, Input, Label, Button, GhostButton } from "../components/ui.jsx";

function ListingCard({ l }) {
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-sm font-semibold">{l.address}</div>
          <div className="mt-1 flex items-center gap-2 text-xs text-white/60">
            <MapPin className="h-4 w-4" />
            {l.city}
          </div>
        </div>
        <div className="flex items-center gap-2 text-sm font-semibold">
          <DollarSign className="h-4 w-4" />
          {Number(l.price).toLocaleString()}
        </div>
      </div>

      <div className="mt-4 grid gap-2 text-sm text-white/70">
        <div className="rounded-xl border border-white/10 bg-white/5 p-3">
          Microinsight: “Bright interior vibe, likely good natural light.”
        </div>
        <div className="rounded-xl border border-white/10 bg-white/5 p-3">
          Match note: “Good fit for calm/quiet preference (placeholder).”
        </div>
      </div>

      <div className="mt-4 flex gap-2">
        <GhostButton className="flex-1">Save</GhostButton>
        <Button className="flex-1">View</Button>
      </div>
    </Card>
  );
}

export default function Search() {
  // NEW: address search bar state
  const [address, setAddress] = useState("");

  // your existing filters
  const [q, setQ] = useState("");
  const [city, setCity] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const [loading, setLoading] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);
  const [listings, setListings] = useState([]);

  async function loadListings() {
    setLoading(true);
    try {
      const res = await fetch("/api/listings");
      if (!res.ok) throw new Error("Failed to load listings");
      const data = await res.json();
      setListings(data);
    } catch (e) {
      setListings([
        { id: 1, address: "1208 Cypress Ridge Dr", city: "Alpharetta", price: 725000 },
        { id: 2, address: "44 Midtown Ave Unit 19", city: "Atlanta", price: 489000 },
        { id: 3, address: "9 Lakeview Trail", city: "Cumming", price: 612000 },
      ]);
    } finally {
      setLoading(false);
    }
  }

  // UPDATED: uses address state and updates listings from backend response
  async function handleSubmit(e) {
    e.preventDefault();
    if (!address.trim()) return;

    setSearchLoading(true);
    try {
      const payload = { address: address.trim() };

      const res = await fetch("/api/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || "Search failed");
      }

      const data = await res.json();

      // Expecting backend returns an array of listings:
      // [{ id, address, city, price }, ...]
      // If your backend returns { listings: [...] }, change to: setListings(data.listings)
      setListings(Array.isArray(data) ? data : data.listings || []);
    } catch (err) {
      console.error(err);
      // Optional: keep existing listings if search fails
      // or clear results:
      // setListings([]);
    } finally {
      setSearchLoading(false);
    }
  }

  useEffect(() => {
    loadListings();
  }, []);

  const filtered = useMemo(() => {
    return listings.filter((l) => {
      const text = `${l.address} ${l.city}`.toLowerCase();
      const matchesQ = q.trim() ? text.includes(q.toLowerCase()) : true;
      const matchesCity = city.trim()
        ? l.city.toLowerCase().includes(city.toLowerCase())
        : true;

      const p = Number(l.price);
      const minOk = minPrice ? p >= Number(minPrice) : true;
      const maxOk = maxPrice ? p <= Number(maxPrice) : true;

      return matchesQ && matchesCity && minOk && maxOk;
    });
  }, [listings, q, city, minPrice, maxPrice]);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Search homes</h2>
        <p className="mt-1 text-sm text-white/65">
          Filter normally, then let AI generate vibe scores and microinsights.
        </p>
      </div>

      {/* NEW: Address search bar (wired to handleSubmit) */}
      <Card className="p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label>Search by address</Label>
            <div className="relative">
              <SearchIcon className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-white/40" />
              <Input
                className="pl-10"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Enter an address (e.g., 1208 Cypress Ridge Dr)"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button type="submit" disabled={searchLoading}>
              {searchLoading ? "Searching..." : "Search"}
            </Button>
            <GhostButton
              type="button"
              onClick={() => setAddress("")}
            >
              Clear
            </GhostButton>
          </div>
        </form>
      </Card>

      {/* Your existing filters card */}
      <Card className="p-6">
        <div className="grid gap-4 md:grid-cols-4">
          <div className="md:col-span-2">
            <Label>Keywords</Label>
            <div className="relative">
              <SearchIcon className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-white/40" />
              <Input
                className="pl-10"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="modern, backyard, quiet, natural light..."
              />
            </div>
          </div>

          <div>
            <Label>City</Label>
            <Input
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Atlanta"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label>Min $</Label>
              <Input
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                placeholder="300000"
              />
            </div>
            <div>
              <Label>Max $</Label>
              <Input
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                placeholder="900000"
              />
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-3">
          <Button onClick={loadListings} disabled={loading}>
            {loading ? "Refreshing..." : "Refresh"}
          </Button>
          <GhostButton
            onClick={() => {
              setQ("");
              setCity("");
              setMinPrice("");
              setMaxPrice("");
            }}
          >
            Clear filters
          </GhostButton>
        </div>
      </Card>

      <div className="flex items-center justify-between">
        <div className="text-sm text-white/65">
          Showing <span className="text-white">{filtered.length}</span> results
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((l) => (
          <ListingCard key={l.id} l={l} />
        ))}
      </div>
    </div>
  );
}
