import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const API_URL = "http://localhost:3000/api/businesses";

function isValidUrl(value) {
    if (!value) return false;
    try {
        const url = new URL(value);
        return url.protocol === 'http:' || url.protocol === 'https:';
    } catch (error) {
        console.error(error);
        return false;
    }
}

function checkPhoneNumber(phone) {
    const digitOnly = String(phone || '').trim();
    if (!digitOnly) {
        return 'Please Enter Phone Number';
    }
    if (!/^\d+$/.test(digitOnly)) {
        return 'Only enter Numbers';
    }
    if (digitOnly.length < 7 || digitOnly.length > 15) {
        return 'Phone Number should be between 7 and 15 numbers';
    }
    return '';
}

function validateForm(data) {
    const error = {};
    if (!data.businessName.trim()) {
        error.businessName = 'Please Enter Business Name';
    }
    const phoneError = checkPhoneNumber(data.phone);
    if (phoneError) {
        error.phone = phoneError;
    }
    if (data.email && !/^\S+@\S+\.\S+$/.test(data.email)) {
        error.email = 'Please Enter Valid Email';
    }
    if (data.website && !isValidUrl(data.website)) {
        error.website = 'Please Enter Valid Website (e.g., https://example.com)';
    }
    if (!data.category) {
        error.category = 'Please Choose a Category';
    }
    if (!data.township) {
        error.township = 'Please Choose a TownShip';
    }
    if (!data.status) {
        error.status = 'Please Choose a Status';
    }
    return error;
}

function BusinessForm() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        businessName: '',
        phone: '',
        category: '',
        township: '',
        status: '',
        website: '',
        email: '',
        contactPerson: '',
        address: '',
        description: ''
    });

    const [error, setError] = useState({});
    const [formMessage, setFormMessage] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    function handleChange(e) {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
        if (error[name]) {
            setError((err) => ({ ...err, [name]: '' }));
        }
    }

    async function submitHandle(e) {
        e.preventDefault();
        setFormMessage('');

        const validationErrors = validateForm(formData);
        setError(validationErrors);

        if (Object.keys(validationErrors).length > 0) {
            return;
        }

        setIsSubmitting(true);

        try {
            const res = await fetch(API_URL, {
                method: 'POST',
                body: JSON.stringify(formData),
                headers: { 'Content-Type': 'application/json' }
            });

            if (!res.ok) {
                const errorData = await res.json().catch(() => null);
                const message = errorData?.message || errorData?.error || 'Request Fail';
                throw new Error(message);
            }

            navigate('/');
        } catch (error) {
            console.error(error);
            setFormMessage(error.message || 'Failed to Submit the Business Details');
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
    <div className="page-header">
      <div className="header-titles">
        <h1>Add New Business</h1>
        <div className="breadcrumbs">
          <Link to="/businesses">Businesses</Link> / <span>Add New Business</span>
        </div>

        <div className="card">
          {formMessage && <span className="formMessage error">{formMessage}</span>}

          <form id="BusinessForm" onSubmit={submitHandle}>
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="businessName">Business Name</label>
                <input
                  type="text"
                  id="businessName"
                  name="businessName"
                  placeholder="Enter Business Name"
                  value={formData.businessName}
                  onChange={handleChange}
                />
                {error.businessName && <span className="errorText">{error.businessName}</span>}

                <label htmlFor="contactPerson">Contact Person</label>
                <input
                  type="text"
                  id="contactPerson"
                  name="contactPerson"
                  placeholder="Enter Contact Person"
                  value={formData.contactPerson}
                  onChange={handleChange}
                />
                {error.contactPerson && <span className="errorText">{error.contactPerson}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="category">Category</label>
                <select
                  name="category"
                  id="category"
                  value={formData.category}
                  onChange={handleChange}
                >
                  <option value="">Select Category</option>
                  <option value="Restaurant">Restaurant</option>
                  <option value="Retail">Retail</option>
                  <option value="Service">Service</option>
                  <option value="Technology">Technology</option>
                </select>
                {error.category && <span className="errorText">{error.category}</span>}

                <label htmlFor="phone">Phone</label>
                <input
                  type="text"
                  id="phone"
                  name="phone"
                  placeholder="Enter Phone Number"
                  value={formData.phone}
                  onChange={handleChange}
                />
                {error.phone && <span className="errorText">{error.phone}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Enter Email Address"
                  value={formData.email}
                  onChange={handleChange}
                />
                {error.email && <span className="errorText">{error.email}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="township">TownShip</label>
                <select
                  name="township"
                  id="township"
                  value={formData.township}
                  onChange={handleChange}
                >
                  <option value="">Select TownShip</option>
                  <option value="ThuWanna">ThuWanna</option>
                  <option value="YayKyaw">YayKyaw</option>
                  <option value="Bahan">Bahan</option>
                </select>
                {error.township && <span className="errorText">{error.township}</span>}
              </div>

              <div className="form-group full-width">
                <label htmlFor="website">Website</label>
                <input
                  type="text"
                  id="website"
                  name="website"
                  placeholder="Enter Website URL"
                  value={formData.website}
                  onChange={handleChange}
                />
                {error.website && <span className="errorText">{error.website}</span>}
              </div>

              <div className="form-group full-width">
                <label htmlFor="address">Address</label>
                <textarea
                  id="address"
                  name="address"
                  placeholder="Enter Business Address"
                  value={formData.address}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group full-width">
                <label htmlFor="description">Description</label>
                <textarea
                  id="description"
                  name="description"
                  placeholder="Enter Description about the Business"
                  value={formData.description}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group full-width">
                <div className="radio-inline">
                  <span className="radio-label">Status</span>
                  <div className="radio-option">
                    <input
                      type="radio"
                      name="status"
                      value="active"
                      checked={formData.status === 'active'}
                      onChange={handleChange}
                    />
                    <span>Active</span>
                  </div>
                  <div className="radio-option">
                    <input
                      type="radio"
                      name="status"
                      value="inactive"
                      checked={formData.status === 'inactive'}
                      onChange={handleChange}
                    />
                    <span>Inactive</span>
                  </div>
                </div>
                {error.status && <span className="errorText">{error.status}</span>}
              </div>
            </div>

            <div className="form-actions">
              <Link to="/businesses" className="btn btn-primary">
                Cancel
              </Link>
              <button type="submit" className="btn btn-secondary" disabled={isSubmitting}>
                {isSubmitting ? 'Submitting...' : 'Create'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default BusinessForm;