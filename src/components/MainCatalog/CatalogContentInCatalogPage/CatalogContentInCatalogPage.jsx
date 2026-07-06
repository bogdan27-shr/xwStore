import './catalogContentInCatalogPage.scss';

import {en} from '../../../translations/indexEn.js';

import {ProductCards} from '../../productCard/ProductCards.jsx';
import {useParams} from 'react-router-dom';

export function CatalogContentInCatalogPage ({
  allCategory,
  filters,
  setFilters,
  searchValue
}){
  const allProducts = Object.values(allCategory).flat();

  let filterProducts;

  const {category} = useParams();
  //console.log(allProducts);
  //console.log(category);
  //console.log(searchValue);

  if(!searchValue){
    filterProducts = allProducts.filter((el) => {
      return(
        el.price >= Number(filters.priceFrom) &&
        el.price <= Number(filters.priceTo)
      );
    });
    if(category){
      filterProducts = filterProducts.filter(el => 
        el.category === category
      );
    }
    if(filters.brands.length > 0){
      filterProducts = filterProducts.filter(el => 
        filters.brands.includes(el.brand)
      );
    }
  }else if(searchValue){
    const search = searchValue.toLowerCase();

    filterProducts = allProducts.filter(el => {
      return (
        el.title.toLowerCase().includes(search) || 
        el.category.toLowerCase().includes(search) || 
        el.description.toLowerCase().includes(search)
      )
    });
  }

  return(
    <div className="showSomeProd">
      <ProductCards
        category={filterProducts}
      />
    </div>
  );
}