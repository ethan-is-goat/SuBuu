import './App.css';
import { Route, Routes } from 'react-router-dom';
import Business from './Pages/Business';
import BusinessEdit from './Pages/BusinessEdit';
import BusinessForm from './Pages/BusinessForm';

function App() {
  return (
    <Routes>
      <Route path='/' element={<Business />} />
      <Route path= '/create' element={<BusinessForm />} />
      <Route path='/edit/:id' element={<BusinessEdit />} />
    </Routes>
  );
}

export default App;