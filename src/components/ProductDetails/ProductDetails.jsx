import './productDetails.scss';

import {en} from '../../translations/indexEn.js';

import {useState} from 'react';
import {Link} from 'react-router-dom';
import {DetailsPr} from './DetailsPr/DetailsPr.jsx';
import {DeliveryDtPt} from './DeliveryDtPr/DeliveryDtPr.jsx';

export function ProductDetails ({
  oneProduct,
  currentCategory
}){
  //console.log(oneProduct);
  const [activeWin, setActiveWin] = useState('details');

  return(
    <div className="detailsProdInPrPg">
      <nav className="navInDetails">
        <ul>
          <li 
            className={`detailsSom ${activeWin === 'details' ? 'active' : ''}`}
            onClick={() => setActiveWin('details')}
          >
            {en.product.details.details.title}
          </li>
          <li 
            className={`detailsSom ${activeWin === 'delivery' ? 'active' : ''}`}
            onClick={() => setActiveWin('delivery')}
          >
            {en.product.details.delivery.title}
          </li>
          <li 
            className={`detailsSom ${activeWin === 'faq' ? 'active' : ''}`}
            onClick={() => setActiveWin('faq')}
          >
            <Link
              to={en.header.information.categories[1].link}
              className='detailsSom'
              target='_blank'
            >
              {en.header.information.categories[1].title}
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