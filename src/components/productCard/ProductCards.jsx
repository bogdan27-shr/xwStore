import './productCards.scss';

import {useLocation} from 'react-router-dom';
import {OneCard} from './oneCard/OneCard';

export function ProductCards ({
  category = []
}){
  const currentLink = useLocation();
  const numberCards = currentLink.pathname === '/' ? 4 : undefined;

  return(
    <>
      <div className={`contForCards ${numberCards ? '' : 'inCatalog'}`}>
        {
          category.slice(0, numberCards).map((el) => {
            return(
              <OneCard
                key={el.id}
                id={el.id}
                title={el.title}
                price={el.price}
                img={el.images}
              />
            );
          })
        }
      </div>
    </>
  );
}