import './mainCatalog.scss';

import {en} from '../../translations/en.js';
import {groupAllCategory} from '../../functions/groupProdByCategory/groupProdByCategory.js';
import {groupAllWatches} from '../../functions/groupAllWatches/groupAllWatches.js';

import {ProductCards} from '../productCard/ProductCards.jsx';

export function MainCatalog ({
  products
}){
  const allCategory = groupAllCategory(products);
  console.log(allCategory);

  return(
    <div className="catalogAllCtPg">

      <div className="filterIncatalog">
        <nav className="selectCategoryInCt">
          <h4
            className='titleFilter'
          >
            kjn
          </h4>
        </nav>
      </div>

      <div className="showSomeProd">
        <ProductCards
          category={allCategory['mens-shoes']}
        />
      </div>
      
    </div>
  );
}