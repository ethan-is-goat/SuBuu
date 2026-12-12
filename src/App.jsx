import './App.css';
import { Route, Routes } from 'react-router-dom';
import Business from './Pages/Business';
import BusinessEdit from './Pages/BusinessEdit';
import businessForm from './Pages/BusinessForm';

function App() {
  return (
    <Routes>
      <Route path='/' element={<Business />} />
      <Route path= '/' element={<businessForm />} />
      <Route path='/' element={<BusinessEdit />} />
    </Routes>
  );
}

export default App;