import './filterInCatalogPage.scss';

import {en} from '../../../translations/indexEn.js';

import {CategoryFilter} from './CategotyFilter/CategoryFilter.jsx';
import {PriceFilter} from './PriceFilter/PriceFilter.jsx';
import {BrandFilter} from './BrandFilter/BrandFilter.jsx';
import {ResetFilters} from './ResetFilters/ResetFilters.jsx';

export function FilterInCatalogPage ({
  allCategory,
  filters,
  setFilters
}){
  return(
    <div className="filterInCatalog">
      <CategoryFilter/>

      <PriceFilter
        filters={filters}
        setFilters={setFilters}
      />

      <BrandFilter
        allCategory={allCategory}
        filters={filters}
        setFilters={setFilters}
      />

      <ResetFilters
        setFilters={setFilters}
      />
    </div>
  );
}