import { Link } from 'react-router-dom';

function Sidebar({ selectedId }) {
  return (
    <aside className="sidebar">
      <div className="sidebarHeader">
        <h2>Business Directory</h2>
      </div>

      <nav className="sidebarNav">
        <ul>

          <li>
            <Link to="/dashboard" className='nav-link'>
              Dashboard
            </Link>
          </li>

          <li>
            <Link to="/" className='nav-link'>
              All Businesses
            </Link>
          </li>

          <li>
            <Link to="/create" className='nav-link'>
              + Add New Business
            </Link>
          </li>
        </ul>
      </nav>
    </aside>
  );
}

export default Sidebar;