import './detailsPr.scss';
import arrowInDetailsIcon from '../../../img/main/oneProductCard/arrowInDetails.svg';

import {en} from '../../../translations/en.js';

import {Link} from 'react-router-dom';

export function DetailsPr ({
  id,
  currentCategory,
  brand,
  model
}){
  const details = [
    {
      title: en.one_product_page.some_info.details.details.info[0],
      value: id,
    },
    {
      title: en.one_product_page.some_info.details.details.info[1],
      value: currentCategory.title,
      link: currentCategory.link,
    },
    {
      title: en.one_product_page.some_info.details.details.info[2],
      value: brand,
      link: `/brand/${brand}`,
    },
    {
      title: en.one_product_page.some_info.details.details.info[3],
      value: model,
    },
  ];

  return(
    <div className="detailsAboutProdPg">
      {
        details.map((el, i) => {
          return (
            <div 
              className="abitDetailsProdPg"
              key={i}
            >
              <span>
                {el.title}
              </span>
              {
                el.link ? (
                  <Link
                    to={el.link}
                    className='linkInDetPrPg'
                  >
                    {el.value}
                    <img 
                      src={arrowInDetailsIcon} 
                      alt="Arrow"
                    />
                  </Link>
                ) : (
                  <span>{el.value}</span>
                )
              }
            </div>
          );
        })
      }
    </div>
  );
}