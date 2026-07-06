import './catalogPage.scss';

import {en} from '../../translations/indexEn.js';

import {useParams} from 'react-router-dom';
import {TopNav} from '../../components/TopNav/TopNav.jsx';
import {MainCatalog} from '../../components/MainCatalog/MainCatalog.jsx';

export function CatalogPage ({
  products,
  searchValue
}){
  const {category} = useParams();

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
        searchValue={searchValue}
      />
    </div>
  );
}