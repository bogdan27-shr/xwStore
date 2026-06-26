import './home.scss';
import arrowNextIcon from '../../img/main/banner/arrowNext.svg'

import {en} from '../../translations/en.js';

import {Banner} from '../../components/banner/Banner.jsx';
import {ProductCard} from '../../components/productCard/ProductCard.jsx';
import {AboutStore} from '../../components/aboutStore/AboutStore.jsx';
import {Link} from 'react-router-dom';

export function Home ({
  products
}){
  console.log(products);
  return(
    <main>
      <div className="contForAll">
        
        <div className="contBan">
          <Banner/>
        </div>

        <div className="contCategory">
          <div className="categoryHead">
            <h4>{en.menu.header.clothing}</h4>
            <Link
              to='/'
              className='showMoreHome'
            >
              {en.main.categories.more_products}
              <img src={arrowNextIcon} alt="Go"/>
            </Link>
          </div>
          <div className="presentCard">
            <ProductCard/>
          </div>
          <div className="btmPagin"></div>
        </div>

        <div className="contCategory">
          <div className="categoryHead">
            <h4>{en.menu.header.shoes}</h4>
            <Link
              to='/'
              className='showMoreHome'
            >
              {en.main.categories.more_products}
              <img src={arrowNextIcon} alt="Go"/>
            </Link>
          </div>
          <div className="presentCard">
            <ProductCard/>
          </div>
          <div className="btmPagin"></div>
        </div>

        <div className="contCategory">
          <div className="categoryHead">
            <h4>{en.menu.header.kitchen_accessories}</h4>
            <Link
              to='/'
              className='showMoreHome'
            >
              {en.main.categories.more_products}
              <img src={arrowNextIcon} alt="Go"/>
            </Link>
          </div>
          <div className="presentCard">
            <ProductCard/>
          </div>
          <div className="btmPagin"></div>
        </div>

        <AboutStore/>
        
      </div>
    </main>
  );
}