import './mainCatalog.scss';

import {en} from '../../translations/indexEn.js';
import {groupAllCategory} from '../../functions/groupProdByCategory/groupProdByCategory.js';
import {groupAllWatches} from '../../functions/groupAllWatches/groupAllWatches.js';

import {useState} from 'react';
import {FilterInCatalogPage} from './FilterInCatalogPage/FilterInCatalogPage.jsx';
import {CatalogContentInCatalogPage} from './CatalogContentInCatalogPage/CatalogContentInCatalogPage.jsx';

export function MainCatalog ({
  products,
  searchValue
}){
  //console.log(category);
  const allCategory = groupAllCategory(products);

  const defaultFilters = {
    priceFrom : 0,
    priceTo : 10000,
    brands : []
  };

  const [filters, setFilters] = useState(defaultFilters);
  const [priceFromFl, setPriceFromFl] = useState(0);
  const [priceToFl, setPriceToFl] = useState(10000);
  const [brandFl, setBrandFl] = useState([]);
  

  return(
    <div className="catalogAllCtPg">

      <FilterInCatalogPage
        allCategory={allCategory}
        filters={filters}
        setFilters={setFilters}
      />

      <CatalogContentInCatalogPage
        allCategory={allCategory}
        filters={filters}
        setFilters={setFilters}
        searchValue={searchValue}
      />
      
    </div>
  );
}