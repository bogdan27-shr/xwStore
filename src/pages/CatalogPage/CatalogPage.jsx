import './catalogPage.scss';

import {en} from '../../translations/indexEn.js';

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
              title : en.common.navigation.home.title,
              link : en.common.navigation.home.link
            },
            {
              title : en.common.navigation.catalog.title,
              link : en.common.navigation.catalog.link
            }
        ]}
      />
      
      <MainCatalog
        products={products}
      />
    </div>
  );
}