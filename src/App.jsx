import './styles/index.scss';

import {useState, useEffect} from 'react';
import {Routes, Route} from 'react-router-dom';
import {Header} from './components/Header/Header.jsx';
import {Home} from './pages/Home/Home.jsx';
import {OneProductPage} from './pages/OneProductPage/OneProductPage.jsx';
import {CatalogPage} from './pages/CatalogPage/CatalogPage.jsx';
import {Footer} from './components/Footer/Footer.jsx';
import {req} from './api/reqApi.js';

export function App(){
  const [products, setProducts] = useState([]);

  const [searchValue, setSearchValue] = useState('');

  useEffect(() => {
    req('https://dummyjson.com/products?limit=0').then((card) => {
      setProducts(card.products);
    })
  }, []);

  return(
    <>
      <Header
        searchValue={searchValue}
        setSearchValue={setSearchValue}
      />

      <main>
        <Routes>
          <Route
            path='/'
            element={
              <Home
                products={products}
                searchValue={searchValue}
              />
            }
          />
          
          <Route
            path='/product/:id'
            element={
              <OneProductPage
                products={products}
                searchValue={searchValue}
              />
            }
          />
  
          <Route
            path='/catalog'
            element={
              <CatalogPage
                products={products}
                searchValue={searchValue}
              />
            }
          />
          <Route
            path='/catalog/:category'
            element={
              <CatalogPage
                products={products}
                searchValue={searchValue}
              />
            }
          />
        </Routes>
      </main>
      

      <Footer/>
    </>
  );
}