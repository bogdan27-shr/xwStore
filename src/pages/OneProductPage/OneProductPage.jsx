import './oneProductPage.scss';

import {en} from '../../translations/indexEn.js';
import {categoryMap} from '../../translations/categotyMap/categoryMap.js';

import {useParams} from 'react-router-dom';
import {TopNav} from '../../components/TopNav/TopNav.jsx';
import {MainProductCard} from '../../components/MainProductCard/MainProductCard.jsx';
import {ProductDetails} from '../../components/ProductDetails/ProductDetails.jsx';

export function OneProductPage ({
  products,
  searchValue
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
    <div className="contForOneProduct">
      <TopNav
        links={[
          {
            title: en.common.navigation.home.title,
            link: en.common.navigation.home.link,
          },
          {
            title: en.common.navigation.catalog.title,
            link: en.common.navigation.catalog.link,
          },
          {
            title: currentCategory.title,
            link: currentCategory.link,
          },
          {
            title: oneProduct.title,
            link: `/product/${oneProduct.id}`,
          },
        ]}
      />

      <MainProductCard
        oneProduct={oneProduct}
      />
      
      <ProductDetails
        oneProduct={oneProduct}
        currentCategory={currentCategory}
      />
    </div>
  );
}