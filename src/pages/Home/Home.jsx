import './home.scss';
import arrowNextIcon from '../../img/main/banner/arrowNext.svg'

import {en} from '../../translations/en.js';

import {Banner} from '../../components/Banner/Banner.jsx';
import {ProductCards} from '../../components/productCard/ProductCards.jsx';
import {AboutStore} from '../../components/AboutStore/AboutStore.jsx';
import {Link} from 'react-router-dom';

export function Home ({
  products
}){
  const categoriesAll = {};
  products.forEach((el) => {
    const cat = el.category;
    if(!categoriesAll[cat]){
      categoriesAll[cat] = [];
    }
    categoriesAll[cat].push(el);
  });

  const allWatches = products.filter((el) => {
    return (
      el.category === `mens-watches` ||
      el.category === `womens-watches`
    );
  });

  //console.log(categoriesAll);
  //console.log(allWatches);

  return(
    <main className='homePage'>
      <div className="contForAll">
        
        <div className="contBan">
          <Banner/>
        </div>

        <div className="contCategory">
          <div className="categoryHead">
            <h4>{en.menu.header.clothing.categories[0].title}</h4>
            <Link
              to={en.menu.header.clothing.categories[0].link}
              className='showMoreHome'
            >
              {en.main.categories.more_products}
              <img src={arrowNextIcon} alt="Go"/>
            </Link>
          </div>
          <div className="presentCard">
            <ProductCards
              category={categoriesAll['mens-shirts']}
            />
          </div>
          <div className="btmPagin"></div>
        </div>

        <div className="contCategory">
          <div className="categoryHead">
            <h4>{en.menu.header.shoes.categories[0].title}</h4>
            <Link
              to={en.menu.header.shoes.categories[0].link}
              className='showMoreHome'
            >
              {en.main.categories.more_products}
              <img src={arrowNextIcon} alt="Go"/>
            </Link>
          </div>
          <div className="presentCard">
            <ProductCards
              category={categoriesAll['mens-shoes']}
            />
          </div>
          <div className="btmPagin"></div>
        </div>

        <div className="contCategory">
          <div className="categoryHead">
            <h4>{en.menu.header.accessories.categories[2].title}</h4>
            <Link
              to={en.menu.header.accessories.categories[2].link}
              className='showMoreHome'
            >
              {en.main.categories.more_products}
              <img src={arrowNextIcon} alt="Go"/>
            </Link>
          </div>
          <div className="presentCard">
            <ProductCards
             category={allWatches}
            />
          </div>
          <div className="btmPagin"></div>
        </div>

        <AboutStore/>
        
      </div>
    </main>
  );
}