import { useEffect, useState } from "react"; 
import { useParams } from "react-router-dom";
import { Link } from 'react-router-dom';

const API_URL = "http://localhost:3000/api/businesses";

function getSafeWebsiteUrl(website) {
  if (!website) return null;
  const trimmed = website.trim();
  if (!trimmed) return null;
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}
 function BusinessDetail() {
    const { id }  = useParams();
    const [business, setBusiness] = useState(null);
    const [viewState, setViewState] = useState("loading"); 

    async function loadBusinessDetail() {
        if(!id) {
            setViewState("error");
            return;
        }
        setViewState("loading");
        try {
            const res = await fetch (`${API_URL}/${id}`);
            if (!res.ok) {
                throw new Error("Loading Fail");
            }
            const data = await res.json();
            setBusiness(data);
            setViewState("ready");
        }
        catch (error) {
            console.error(error);
            setViewState("error")
        }
    }
    useEffect(() => {
        loadBusinessDetail();
    }, [id]);
    if (viewState === "loading") {
        return <p id="loadingMsg">Loading...</p>;
    }
    if (viewState === "error" || !business) {
        return (
            <div id="errorMsg">
                <p>Failed to load business details. Please try again later.</p>
                <button id="retryBtn" onClick={loadBusinessDetail}>
                    Retry
                </button>
            </div>
        );
    }

    const safeUrl = getSafeWebsiteUrl(business.website);
    const isActive = business.status?.toLowerCase() === "active";
    
    return (
        <div className="business-detail-page">
            <div className="page-header">
                <div className="header-titles">
                    <h1>Business Detail</h1>
                    <div className="breadcrumbs">
                        <Link to="/businesses">Businesses</Link> / <span>Details</span>
                    </div>

                    <div className="card">
                        <div className="detail-header">
                            <div className="logo-container">
                                <img src={business.logo} alt={business.name} />
                            </div>
                            <div className="detail-title">
                                <h3>{business.businessName}</h3>
                                <p>{business.category}</p>
                                <span id="detailStatus" className={`badge-status ${isActive ? "active" : "inactive"}`}>{business.status || "Inactive"}</span>
                            </div>
                        </div>
                    </div>

                    <hr className="detail-divider"/>

                    <div className="detail-group">
                        <div className="detail-row">
                            <div className="detail-label">Contact Person</div>
                            <div className="detail-value">{business.contactPerson || "-"}</div>
                        </div>
                        <div className="detail-row">
                            <div className="detail-label">Phone</div>
                            <div className="detail-value">{business.phone || "-"}</div>
                        </div>
                        <div className="detail-row">
                            <div className="detail-label">Email</div>
                            <div className="detail-value">{business.email || "-"}</div>
                        </div>
                        <div className="detail-row">
                            <div className="detail-label">Website</div>
                            <div className="detail-value">
                                {safeUrl ? (
                                    <a href={safeUrl} target="_blank" rel="noopener noreferrer">
                                        {business.website.trim()}
                                    </a> ) : ( " - " )}
                            </div>
                        </div>
                        <div className="detail-row">
                            <div className="detail-label">Township</div>
                            <div className="detail-value">{business.township || "-"}</div>
                        </div>
                        <div className="detail-row">
                            <div className="detail-label">Address</div>
                            <div className="detail-value">{business.address || "-"}</div>
                        </div>
                        <div className="detail-row">
                            <div className="detail-label">Description</div>
                            <div className="detail-value">{business.description || "-"}</div>
                        </div>

                        <hr className="detail-divider"/>

                        <div className="detail-row">
                            <div className="detail-label">Created Date</div>
                            <div className="detail-value">
                                {business.createdAt ? new Date(business.createdAt).toLocaleString() : "-"}
                            </div>
                        </div>
                        <div className="detail-row">
                            <div className="detail-label">Updated Date</div>
                            <div className="detail-value">
                                {business.updatedAt ? new Date(business.updatedAt).toLocaleString() : "-"}
                            </div>
                        </div>

                        <hr className="detail-divider" />
                        <div className="detail-actions">
                            <Link to="/business" className="btn btn-primary">Back</Link>
                        </div>
                        <div className="detail-actions">
                            <Link to={`/business/${business._id}/edit`} className="btn btn-secondary">Edit</Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default BusinessDetail;
