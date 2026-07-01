import './mainInfoCard.scss';
import arrowAddToCartIcon from '../../../img/main/oneProductCard/arrowAddToCart.svg';
import ratingStarIcon from '../../../img/main/oneProductCard/ratingStar.svg';
import fillRatingStarIcon from '../../../img/main/oneProductCard/fillRatingStar.svg';

import {en} from '../../../translations/indexEn.js';

import {Link} from 'react-router-dom';

export function MainInfoCard({
  oneProduct,
  rating
}){
  const stock = oneProduct.availabilityStatus;
  let stockText, cirSt;

  if(stock === `In Stock`){
    stockText = en.common.stock.yes;
    cirSt = 'yes';
  }else if(stock === `Low Stock`){
    stockText = en.common.stock.little;
    cirSt = 'little';
  }else{
    stockText = en.common.stock.no;
    cirSt = 'no';
  }

  return (
    <div className="mainInfoCard">
      <h1
        className='nameProd'
      >
        {oneProduct.title}
      </h1>

      <div className="ratingProd">
        <p>
          {en.product.rating}
          :
          <span className="ratingImg">
            {
              Array.from({ length: 5 }).map((el, i) => {
                return (
                  <img
                    key={i}
                    src={i < rating ? fillRatingStarIcon : ratingStarIcon}
                    alt='Star'
                  />
                );
              })
            }
          </span>
          <span>
            {oneProduct.rating}/5
          </span>
        </p>
      </div>

      <div className="brandProd">
        <p>
          {en.common.labels.brand} : <Link

            to='/'
            className='linkToBrandInPr'
          >
            {oneProduct.brand}
          </Link>
        </p>
      </div>

      <div className="inStock">
        <p>
          {en.common.labels.stock} : <span>{oneProduct.stock}</span>
        </p>
        <div className="statusInStock">
          <p>
            {stockText} <span className={cirSt}></span>
          </p>
        </div>
      </div>

      <div className="warrantyInfo">
        <p>
          {en.product.guarantee} : <span>{oneProduct.warrantyInformation}</span>
        </p>
      </div>

      <div className="contAddToCart">
        <span className='priceInCard'>
          {oneProduct.price}$
        </span>
        <button
          className='btnAddToCart'
        >
          {en.common.buttons.add_to_cart}
          <img src={arrowAddToCartIcon} alt="Add to cart" />
        </button>
      </div>

      <div className="descriptionInfoProduct">
        <p>
          {oneProduct.description}
        </p>
      </div>

      <div className="returnPol">
        <p>
          {en.product.return_policy} : <span>{oneProduct.returnPolicy}</span>
        </p>
      </div>
    </div>
  );
}