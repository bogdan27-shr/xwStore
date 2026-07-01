import './mainCatalog.scss';

import {en} from '../../translations/indexEn.js';
import {groupAllCategory} from '../../functions/groupProdByCategory/groupProdByCategory.js';
import {groupAllWatches} from '../../functions/groupAllWatches/groupAllWatches.js';

import {FilterInCatalogPage} from './FilterInCatalogPage/FilterInCatalogPage.jsx';
import {ProductCards} from '../productCard/ProductCards.jsx';

export function MainCatalog ({
  products
}){
  const allCategory = groupAllCategory(products);
  //console.log(allCategory);

  return(
    <div className="catalogAllCtPg">

      <FilterInCatalogPage
        allCategory={allCategory}
      />

      <div className="showSomeProd">
        <ProductCards
          category={allCategory['mens-shoes']}
        />
      </div>
      
    </div>
  );
}