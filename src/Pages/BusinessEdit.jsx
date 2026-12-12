import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

const API_URL = 'http://localhost:3000/api/businesses';

function isValidUrl(value) {
    if (!value) return false;
    try {
        const url = new URL(value);
        return url.protocol === 'https:' || url.protocol === 'http:'
    } catch (error) {
        console.error(error)
        return false;
    }
}

function checkPhone(phone) {
    const digitOnly = String(phone || ' ').trim();
    if (!digitOnly) {
        return 'Please type Phone Nummber';
    }
    if (!/^\d+$/.test(digitOnly)) {
        return 'Only Numbers are Allowed';
    }
    if (digitOnly.length < 7 || digitOnly.length > 15) {
        return 'Phone number should be between 7 numbers and 15';
    }
}

function validateForm(data) {
    const error = {};
    if (!data.businessName) {
        error.businessName = "Please Enter Business Name";
    }
    const phoneError = checkPhone();
    if (phoneError) {
        error.phone = phoneError;
    }
    if (data.email && !/^\S+@\S+\.\S+$/.test(data.email)) {
        error.email = "Please Enter valid Email"
    }
    if (data.website && !isValidUrl(data.website)) {
        error.website = "Please Enter Valid Website"
    }
    if (!data.township) {
        error.township = "Please Choose Township"
    }
    if (!data.contactPerson) {
        error.contactPerson = "Please Enter Person to Contact"
    }
    if (!data.category) {
        error.category = "Please Choose a Category"
    }
    if (!data.status) {
        error.status = "Please Choose a Status"
    }
    return error;
}

function BusinessEdit() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [data, setData] = useState({
        businessName: '',
        phone: '',
        category: '',
        contactPerson: '',
        status: '',
        website: '',
        email: '',
        township: ''
    })

    const [error, setError] = useState({})
    const [message, setMessage] = useState("")
    const [submitting, setSubmitting] = useState(false)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        async function fetchData() {
            try {
                const res = await fetch(`${API_URL}/${id}`)
                if (!res.ok) {
                    throw new Error('Failed to load Business')
                }

                const business = await res.json();

                setData({
                    businessName: business.businessName || '',
                    phone: business.phone,
                    category: business.category,
                    contactPerson: business.contactPerson,
                    status: business.status,
                    website: business.website,
                    email: business.email,
                    township: business.township,
                    address: business.address,
                    description: business.description
                });
            } catch (error) {
                console.error(error);
                setMessage(error.message || 'Could not load Business')
            } finally {
                setLoading(false);
            }
        }

        fetchData();
    }, [id]);

    function handleChange(e) {
        const { name, value } = e.target;
        setData((c) => ({
            ...c,
            [name]: value,
        }));
        if (error[name]) {
            setError((e) => ({ ...e, [name]: '' }))
        }
    }

    async function submitHandle(e) {
        e.preventDefault();
        setMessage('');

        const validateErrors = validateForm(data);
        setError(validateErrors);

        if (Object.keys(validateErrors).length > 0) {
            return;
        }

        setSubmitting(true);
        try {
            const res = await fetch(`${API_URL}/${id}`, {
                method: 'PUT',
                body: JSON.stringify(data),
                headers: { 'Content-Type': 'application/json' }
            });

            if (!res.ok) {
                const error = await res.json().catch(() => null);
                const message = error?.message || error?.error || 'Request Fail';
                throw new Error(message);
            }
            navigate('/');
        } catch (error) {
            console.error(error);
            setMessage(error.message || 'Failed to Submit the Business Details')
        }
        finally {
            setSubmitting(false);
        }
    }

    async function deleteHandle(){
        const confirm = window.confirm("Are you sure you want to delete this forever ?")
        if(!confirm){
            return;
        }

        setSubmitting(true);
        setMessage('');

        try{
            const res = await fetch(`${API_URL}/${id}`, 
                { 
                    method: 'DELETE',
                }
            );

            if(!res.ok) {
                const error = await json.catch(() => null);
                const message = error?.message || error?.error || "Failed to Delete Business"
                throw new Error(message);
            }

        }catch(error){
            console.error(error);
            setMessage(error.message || 'Could not Delete Business!')
        }finally{
            setSubmitting(false);
        }
    }
    return (
        <div className="container">
            <h2>Edit</h2>
            {message && <span className="formMessage error">{message}</span>}

            <form onSubmit={submitHandle}>
                <div className="formGroup">
                    <label htmlFor="businessName">Business Name</label>
                    <input type="text"
                        id="businessName"
                        name="businessName"
                        onChange={handleChange}
                        value={setData.businessName} />
                    {error.businessName && <span className="errorText">{error.businessName}</span>}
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
                    {submitting ? 'Submitting' : 'Add a Business'}
                </button>
            </form>
        </div>
    );
}

export default BusinessEdit