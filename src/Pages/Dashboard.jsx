import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Business from './Business';

const API_URL = 'http://localhost:3000/api/businesses';

function Dashboard() {
    const [business, setBusiness] = useState([]);
    const [viewState, setViewState] = useState('loading');

    async function loadDashboard() {
        setViewState('loading');
        try {
            const res = await fetch(API_URL);
            if (!res.ok) {
                throw new Error("Failed to load DashBoard");
            }
            const data = await res.json();
            setBusiness(data);
            setViewState('ready');
        } catch (error) {
            console.error(error);
            setViewState('error');
        }
    }

    useEffect(() => {
        loadDashboard();
    }, []);

    const totalBusiness = business.length;
    const totalActiveBusiness = business.filter((b) => b.status === 'active').length;
    const totalInactiveBusiness = business.filter((b) => b.status === 'inactive').length;

    const recentBusinesses = [...business].reverse().slice(0, 5);

    if (viewState === 'loading') {
        return <p>Loading...</p>
    }
    if (viewState === 'error') {
        return (
            <div>
                <p>Failed to load Business</p>
                <button type='button' onClick={loadDashboard}>Retry</button>
            </div>
        );
    }

    return (
        <div className='dashboard-page'>
            <h2>Dashboard</h2>

            <div className='grid'>
                <div className='card'>
                    <h3>Total Business</h3>
                    <p>{totalBusiness}</p>
                </div>

                <div className='card'>
                    <h3>Active Businesses</h3>
                    <p>{totalActiveBusiness}</p>
                </div>

                <div className='card'>
                    <h3>Inactive Businesses</h3>
                    <p>{totalInactiveBusiness}</p>
                </div>
            </div>

            <div className='reccent-section'>
                <div className='recent-header'>
                    <h3>Recent Businesses</h3>
                    <Link to='/'>View All</Link>
                </div>

                {recentBusinesses.length === 0 ? (
                    <p>No Business</p>
                ) : (
                    <table>
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Business Name</th>
                                <th>Category</th>
                                <th>Township</th>
                                <th>Phone</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {recentBusinesses.map((business, index) => (
                                <tr key={business._id}>
                                    <td>{index + 1}</td>
                                    <td>{business.businessName}</td>
                                    <td>{business.phone}</td>
                                    <td>{business.township}</td> 
                                    <td>{business.category}</td>
                                    <td>{business.status}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
}

export default Dashboard;