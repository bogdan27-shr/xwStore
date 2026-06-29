import './deliveryDtPr.scss';

import {en} from '../../../translations/en.js';

export function DeliveryDtPt (){
  const descriptionsArr = en.one_product_page.some_info.details.delivery.description;

  return(
    <div className="deliveryInfoInPrCPg">
      <h4>
        {en.one_product_page.some_info.details.delivery.title}
      </h4>
      {
        descriptionsArr.map((el, i) => {
          return(
            <>
              <p>
                {el}
              </p>
              <br/>
            </>
          );
        })
      }
    </div>
  );
}