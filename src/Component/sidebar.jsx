import { Link, useLocation } from 'react-router-dom';

function Sidebar() {
  const location = useLocation();

  return (
    <aside className="sidebar">
      <div className="sidebarHeader">
        <h2>Business Directory</h2>
      </div>

      <nav className="sidebarNav">
        <ul>
          <li>
            <Link to="/dashboard" className={location.pathname === '/dashboard' ? 'nav-link active' : 'nav-link'}>
              Dashboard
            </Link>
          </li>

          <li>
            <Link to="/businesses" className={location.pathname === '/businesses' ? 'nav-link active' : 'nav-link'}>
              All Businesses
            </Link>
          </li>

          <li>
            <Link to="/create" className={location.pathname === '/create' ? 'nav-link active' : 'nav-link'}>
              + Add New Business
            </Link>
          </li>
        </ul>
      </nav>
    </aside>
  );
}

export default Sidebar;