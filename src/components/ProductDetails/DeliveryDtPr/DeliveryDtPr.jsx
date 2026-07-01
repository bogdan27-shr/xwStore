import './deliveryDtPr.scss';

import {en} from '../../../translations/indexEn.js';
import { Fragment } from 'react';

export function DeliveryDtPt (){
  const descriptionsArr = en.product.details.delivery.description;

  return(
    <div className="deliveryInfoInPrCPg">
      <h4>
        {en.product.details.delivery.title}
      </h4>
      {
        descriptionsArr.map((el, i) => {
          return(
            <Fragment
              key={i}
            >
              <p>
                {el}
              </p>
              <br/>
            </Fragment>
          );
        })
      }
    </div>
  );
}