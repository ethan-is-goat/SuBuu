import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const API_URL = "http://localhost:3000/api/businesses"

function isValidUrl(value) {
    if (!value) return false;
    try {
        const url = new URL(vlaue);
        return url.protocol === 'http:' || url.protocol === 'https:'
    } catch (error) {
        console.error(error)
        return false;
    }
}

function checkPhoneNumber() {
    const digitOnly = String(phone || '').trim();
    if (!digitOnly) {
        return 'Please Enter Phone Number'
    }
    if (!/^\d+$/.test(digitOnly)) {
        return 'Only enter Numbers'
    }
    if (digitOnly.length < 7 || digitOnly.length > 15) {
        return 'Phone Number should be between 7 and 15 numbers'
    }
    return ''
}

function validateForm(data) {
    const error = {};
    if (!data.businessName) {
        error.businessName = 'Please Enter Business Name';
    }
    const phoneError = checkPhoneNumber(data.phone)
    if (phoneError) {
        error.phone = phoneError;
    }
    if (data.email && !/^\S+@\S+\.\S+$/.test(data.email)) {
        error.email = 'Please Enter Email';
    }
    if (data.website && !isValidUrl(data.website)) {
        error.website = 'Please Enter Website';
    }
    if (!data.category) {
        error.category = 'Please Choose a Category';
    }
    if (!data.township) {
        error.township = 'Please Choose a TownShip';
    }
    if (data.status) {
        error.status = 'Please Choose a Status'
    }
    return error;
}

function businessForm() {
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
        setFormData((b) => ({
            ...b,
            [name]: value,
        }));
        if (error[name]) {
            setError((error) => ({ ...error, [name]: '' }))
        }
    }

    async function submitHandle(e) {
        e.preventDefault();
        setFormMessage('');

        const validationErrors = validateForm(formData);
        setError(validationErrors);

        if (Object.keys(validationErrors) > 0) {
            return;
        }

        setIsSubmitting(true)

        try {
            const res = fetch(API_URL, {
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
        }
        finally {
            setIsSubmitting(false);
        }
    }
    return (
        <div className='container'>
            <h2>+Add New Business</h2>
            {formMessage && <span className='formMessage error'>{formMessage}</span>}

            <form onSubmit={submitHandle}>
                <div className='formGroup'>
                    <label htmlFor="businessName">Business Name</label>
                    <input type="text"
                        id='businessName'
                        name='businessName'
                        value={formData.businessName}
                        onChange={handleChange}
                    />
                    {error.businessName && <span className='errorText'>{error.businessName}</span>}
                </div>

                <div className='formGroup'>
                    <label htmlFor="phone">Phone</label>
                    <input type="text"
                        id='phone'
                        name='phone'
                        value={formData.phone}
                        onChange={handleChange}
                    />
                    {error.phone && <span className='errorText'>{error.phone}</span>}
                </div>

                <div className='formGroup'>
                    <label htmlFor="email">Email</label>
                    <input type="email"
                        id='email'
                        name='email'
                        value={formData.email}
                        onChange={handleChange}
                    />
                    {error.email && <span className='errorText'>{error.email}</span>}
                </div>

                <div className='formGroup'>
                    <label htmlFor="website">Website</label>
                    <input type="text"
                        id='website'
                        name='website'
                        value={formData.website}
                        onChange={handleChange} />
                    {error.website && <span className='errorText'>{error.website}</span>}
                </div>

                <div className='formGroup'>
                    <label htmlFor='contactPerson'>Contact Person</label>
                    <input type="text"
                        id='contactPerson'
                        name='contactPerson'
                        value={formData.contactPerson}
                        onChange={handleChange} />
                    {error.contactPerson && <span className='errorText'>{error.contactPerson}</span>}
                </div>

                <div className='formGroup'>
                    <label htmlFor="township">TownShip</label>
                    <select name="township"
                        id="township"
                        value={formData.township}
                        onChange={handleChange}>
                        <option value="">Select TownShip</option>
                        <option value="ThuWanna">ThuWanna</option>
                        <option value="YayKyaw">YayKyaw</option>
                        <option value="Bahan">Bahan</option>
                    </select>
                    {error.township && <span className='errorText'>{error.township}</span>}
                </div>

                <div className='formGroup'>
                    <label htmlFor="Category">Category</label>
                    <select name="category"
                        id="category"
                        value={formData.category}
                        onChange={handleChange}>
                        <option value="">Select Categroy</option>
                        <option value="Restaurant">Restaurant</option>
                        <option value="Retail">Retail</option>
                        <option value="Service">Service</option>
                        <option value="Technology">Technology</option>
                    </select>
                    {error.category && <span className='errorText'>{error.category}</span>}
                </div>

                <div className='formGroup'>
                    <label>Status</label>
                    <div className='radio'>
                        <label>
                            <input type="radio"
                                name='status'
                                value={formData.status}
                                onChange={handleChange} />
                            Active
                        </label>
                        <label>
                            <input type="radio"
                                name='status'
                                value={formData.status}
                                onChange={handleChange} />
                            Inactive
                        </label>
                    </div>
                    {error.status && <span className='errorText'>{error.status}</span>}
                </div>

                <div className="formGroup">
                    <label htmlFor="address">Address</label>
                    <input
                        type="text"
                        id="address"
                        name="address"
                        value={formData.address}
                        onChange={handleChange}/>
                </div>

                <div className="formGroup">
                    <label htmlFor="description">Description</label>
                    <textarea
                        id="description"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}/>
                </div>

                <button type='submmit' disabled={isSubmitting}>
                    {isSubmitting ? 'Submitting' : 'Add a Business'}
                </button>
            </form>
        </div>
    );
}

export default businessForm

