import { NavLink } from 'react-router-dom';
import './Sidebar.css';

function Sidebar({ selectedId }) {
  return (
    <aside className="sidebar">
      <div className="sidebarHeader">
        <h2>Business Directory</h2>
      </div>

      <nav className="sidebarNav">
        <ul>
          <li>
            <NavLink to="/" end>
              All Businesses
            </NavLink>
          </li>

          <li>
            <NavLink to="/add">
              + Add New Business
            </NavLink>
          </li>

          {selectedId && (
            <li>
              <NavLink to={`/edit/${selectedId}`}>
                Edit Business
              </NavLink>
            </li>
          )}
        </ul>
      </nav>
    </aside>
  );
}

export default Sidebar;