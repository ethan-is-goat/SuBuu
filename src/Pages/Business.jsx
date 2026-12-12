import { useEffect, useState } from "react";

const API_URL = "http://localhost:3000/api/businesses";

function getSafeWebsiteUrl(website) {
  if (!website) return null;
  const trimmed = website.trim();
  if (!trimmed) return null;
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

export default function Business() {
  const [businesses, setBusinesses] = useState([]);
  const [viewState, setViewState] = useState("loading"); // "loading" | "empty" | "error" | "ready"
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  async function loadBusinesses() {
    setViewState("loading");
    try {
      const res = await fetch(API_URL);
      if (!res.ok) {
        throw new Error("Loading Fail");
      }
      const data = await res.json();
      setBusinesses(data);
      setViewState(data.length === 0 ? "empty" : "ready");
    } catch (error) {
      console.error(error);
      setViewState("error");
    }
  }

  useEffect(() => {
    loadBusinesses();
  }, []);

  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this forever ?")) {
      return;
    }
    try {
      const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      if (!res.ok) {
        const errorData = await res.json().catch(() => null);
        const message = errorData?.msg || "Failed to delete business";
        throw new Error(message);
      }
      await loadBusinesses();
    } catch (error) {
      console.error("Delete Error", error);
    }
  }

  const query = searchQuery.trim().toLowerCase();
  const filteredBusinesses = businesses.filter((b) => {
    const matchesText =
      !query ||
      (b.businessName && b.businessName.toLowerCase().includes(query)) ||
      (b.township && b.township.toLowerCase().includes(query)) ||
      (b.phone && b.phone.toLowerCase().includes(query));

    const matchesStatus = !statusFilter || b.status === statusFilter;
    return matchesText && matchesStatus;
  });

  return (
    <div className="business-page">
      <div className="controls">
        <input
          id="searchInput"
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search business name, township, or phone"
        />

        <select
          id="statusFilter"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="">All Status</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>

        <a id="addBusinessBtn" href="businessform.html">
          + Add Business
        </a>
      </div>

      {viewState === "loading" && <p id="loadingMsg">Loading businesses...</p>}

      {viewState === "error" && (
        <div id="errorMsg">
          <span>Failed to load businesses.</span>
          <button id="retryBtn" type="button" onClick={loadBusinesses}>
            Retry
          </button>
        </div>
      )}

      {viewState === "empty" && <p id="emptyMsg">No businesses found.</p>}

      {viewState === "ready" && filteredBusinesses.length === 0 && (
        <p id="emptyMsg">No matching businesses found.</p>
      )}

      {viewState === "ready" && filteredBusinesses.length > 0 && (
        <div id="tableWrap">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Business Name</th>
                <th>Category</th>
                <th>Phone</th>
                <th>Township</th>
                <th>Website</th>
                <th>Contact Person</th>
                <th>Email</th>
                <th>Address</th>
                <th>Description</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody id="businessTableBody">
              {filteredBusinesses.map((business, index) => {
                const safeUrl = getSafeWebsiteUrl(business.website);
                return (
                  <tr key={business._id}>
                    <td>{index + 1}</td>
                    <td>{business.businessName}</td>
                    <td>{business.category}</td>
                    <td>{business.phone}</td>
                    <td>{business.township || "-"}</td>
                    <td>
                      {safeUrl ? (
                        <a
                          href={safeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {business.website.trim()}
                        </a>
                      ) : (
                        "-"
                      )}
                    </td>
                    <td>{business.contactPerson}</td>
                    <td>{business.email}</td>
                    <td>{business.address}</td>
                    <td>{business.description}</td>
                    <td>{business.status}</td>
                    <td>
                      <a
                        href={`businessdetail.html?id=${encodeURIComponent(business._id)}`}>
                        View
                      </a>
                      <a
                        href={`businessedit.html?id=${encodeURIComponent(business._id)}`}>
                        Edit
                      </a>
                      <button
                        type="button"
                        onClick={() => handleDelete(business._id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}