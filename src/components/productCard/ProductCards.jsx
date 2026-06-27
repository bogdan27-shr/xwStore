import './productCards.scss';

import {OneCard} from './oneCard/OneCard';

export function ProductCards ({
  category = []
}){
  return(
    <>
      <div className="contForCards">
        {
          category.slice(0,4).map((el) => {
            return(
              <OneCard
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