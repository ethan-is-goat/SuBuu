import { useState } from 'react';
import './App.css';
import { Route, Routes } from 'react-router-dom';
import Sidebar from './Component/sidebar';
import Topbar from './Component/topbar';
import Business from './Pages/Business';
import BusinessEdit from './Pages/BusinessEdit';
import BusinessForm from './Pages/BusinessForm';
import BusinessDetail from './Pages/BusinessDetail';
import Dashboard from './Pages/Dashboard';

function App() {
  const [search, setSearch] = useState('');

  return (
    <div className = 'app-layout'>
      <Sidebar/>
      <main className='content'>
        <Topbar search={search} setSearch={setSearch} />
        <Routes>
          <Route path='/' element={<Business />} />
          <Route path='/businesses' element={<Business />} />
          <Route path='/dashboard' element={<Dashboard />} />
          <Route path='/create' element={<BusinessForm />} />
          <Route path='/edit/:id' element={<BusinessEdit />} />
          <Route path='/detail/:id' element={<BusinessDetail />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;