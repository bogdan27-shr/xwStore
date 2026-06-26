import './styles/index.scss';

import {useState, useEffect} from 'react';
import {Header} from './components/header/Header.jsx';
import {Home} from './pages/Home/Home.jsx';
import {Footer} from './components/footer/Footer.jsx';
import {req} from './api/reqApi.js';

export function App(){
  const [products, setProducts] = useState([]);

  useEffect(() => {
    req('https://dummyjson.com/products?limit=0').then((card) => {
      setProducts(card.products);
    })
  }, []);

  return(
    <>
      <Header/>

      <Home
        products={products}
      />

      <Footer/>
    </>
  );
}