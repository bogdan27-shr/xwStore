import './filterInCatalogPage.scss';

import {en} from '../../../translations/indexEn.js';

import {CategoryFilter} from './CategotyFilter/CategoryFilter.jsx';
import {PriceFilter} from './PriceFilter/PriceFilter.jsx';
import {BrandFilter} from './BrandFilter/BrandFilter.jsx';

export function FilterInCatalogPage ({
  allCategory
}){
  return(
    <div className="filterInCatalog">
      <CategoryFilter/>
      <PriceFilter/>
      <BrandFilter
        allCategory={allCategory}
      />
    </div>
  );
}