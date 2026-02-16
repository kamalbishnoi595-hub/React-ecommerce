import './App.css';
import Navbar from './components/Navbar';
import First from './components/First'
import Product from './components/Product';
import Footer from './components/footer'
import Admin from './components/Admin';
import { Route, Routes } from 'react-router-dom';

function App() {
  return (
    <>
    <Navbar />
    <First/>
      <Routes>
        <Route path='/User' element={<Product />} />
        <Route path='/Admin' element={<Admin />} />
      </Routes>
      <Footer />

    </>


  );
}

export default App;
