import './oneProductPage.scss';

import {en} from '../../translations/en.js';
import {categoryMap} from '../../translations/categotyMap/categoryMap.js';

import {Link, useParams} from 'react-router-dom';
import {TopNav} from '../../components/TopNav/TopNav.jsx';
import {MainProductCard} from '../../components/MainProductCard/MainProductCard.jsx';

export function OneProductPage ({
  products
}){
  const {id} = useParams();
  const oneProduct = products.find((el) => {
    return parseInt(id) === el.id;
  });
  if(!oneProduct){
    return <h2>Load...</h2>
  }
  const currentCategory = categoryMap[oneProduct.category];
  
  //console.log(oneProduct);

  return(
    <main>
      <div className="contForOneProduct">
        <TopNav
          currentCategory={currentCategory}
          title={oneProduct.title}
          id={oneProduct.id}
        />

        <MainProductCard
          oneProduct={oneProduct}
        />
      </div>
    </main>
  );
}