import './App.css';
import { Route, Routes } from 'react-router-dom';
import Sidebar from './Component/sidebar';
import Business from './Pages/Business';
import BusinessEdit from './Pages/BusinessEdit';
import BusinessForm from './Pages/BusinessForm';
import Dashboard from './Pages/Dashboard';

function App() {
  return (
    <div className='app-layout'>
      <Sidebar />
      <Routes>
        <Route path='/' element={<Business />} />
        <Route path='/dashboard' element={<Dashboard />} />
        <Route path='/create' element={<BusinessForm />} />
        <Route path='/edit/:id' element={<BusinessEdit />} />
      </Routes>
    </div>
  );
}

export default App;