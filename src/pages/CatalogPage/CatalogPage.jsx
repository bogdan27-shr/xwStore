import './catalogPage.scss';

import {en} from '../../translations/en.js';

import {TopNav} from '../../components/TopNav/TopNav.jsx';
import {MainCatalog} from '../../components/MainCatalog/MainCatalog.jsx';

export function CatalogPage ({
  products,
  searchValue
}){
  return (
    <div className="contForCatalog">
      <TopNav
        links={[
            {
              title : en.one_product_page.navigation.home.title,
              link : '/'
            },
            {
              title : en.one_product_page.navigation.catalog.title,
              link : en.one_product_page.navigation.catalog.link
            }
        ]}
      />
      
      <MainCatalog
        products={products}
      />
    </div>
  );
}