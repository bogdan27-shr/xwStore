import './productDetails.scss';

import {en} from '../../translations/en.js';

import {useState} from 'react';
import {Link} from 'react-router-dom';
import {DetailsPr} from './DetailsPr/DetailsPr.jsx';
import {DeliveryDtPt} from './DeliveryDtPr/DeliveryDtPr.jsx';

export function ProductDetails ({
  oneProduct,
  currentCategory
}){
  console.log(oneProduct);
  const [activeWin, setActiveWin] = useState('details');

  return(
    <div className="detailsProdInPrPg">
      <nav className="navInDetails">
        <ul>
          <li 
            className={`detailsSom ${activeWin === 'details' ? 'active' : ''}`}
            onClick={() => setActiveWin('details')}
          >
            {en.one_product_page.some_info.details.details.title}
          </li>
          <li 
            className={`detailsSom ${activeWin === 'delivery' ? 'active' : ''}`}
            onClick={() => setActiveWin('delivery')}
          >
            {en.one_product_page.some_info.details.delivery.title}
          </li>
          <li 
            className={`detailsSom ${activeWin === 'faq' ? 'active' : ''}`}
            onClick={() => setActiveWin('faq')}
          >
            <Link
              to={en.menu.header.information.categories[1].link}
              className='detailsSom'
              target='_blank'
            >
              {en.menu.header.information.categories[1].title}
            </Link>
          </li>
        </ul>
      </nav>

      {
        activeWin === `details` && (
          <DetailsPr
            id={oneProduct.meta.barcode}
            currentCategory={currentCategory}
            brand={oneProduct.brand}
            model={oneProduct.title}
          />
        )
      }
      {
        activeWin === `delivery` && (
          <DeliveryDtPt/>
        )
      }
    </div>
  );
}