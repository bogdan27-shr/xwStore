import './oneProductPage.scss';

import {en} from '../../translations/en.js';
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
            title: en.one_product_page.navigation.home.title,
            link: en.one_product_page.navigation.home.link,
          },
          {
            title: en.one_product_page.navigation.catalog.title,
            link: en.one_product_page.navigation.catalog.link,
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