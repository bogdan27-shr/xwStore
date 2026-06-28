import './mainInfoCard.scss';
import arrowAddToCartIcon from '../../../img/main/oneProductCard/arrowAddToCart.svg';
import ratingStarIcon from '../../../img/main/oneProductCard/ratingStar.svg';
import fillRatingStarIcon from '../../../img/main/oneProductCard/fillRatingStar.svg';

import {en} from '../../../translations/en.js';

import {Link} from 'react-router-dom';

export function MainInfoCard({
  oneProduct,
  rating
}){
  const stock = oneProduct.availabilityStatus;
  let stockText, cirSt;

  if(stock === `In Stock`){
    stockText = en.one_product_page.some_info.stock.yes;
    cirSt = 'yes';
  }else if(stock === `Low Stock`){
    stockText = en.one_product_page.some_info.stock.little;
    cirSt = 'little';
  }else{
    stockText = en.one_product_page.some_info.stock.no;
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
          {en.one_product_page.some_info.rating}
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
          {en.one_product_page.some_info.brand.title} : <Link

            to='/'
            className='linkToBrandInPr'
          >
            {oneProduct.brand}
          </Link>
        </p>
      </div>

      <div className="inStock">
        <p>
          {en.one_product_page.some_info.stock.title} : <span>{oneProduct.stock}</span>
        </p>
        <div className="statusInStock">
          <p>
            {stockText} <span className={cirSt}></span>
          </p>
        </div>
      </div>

      <div className="warrantyInfo">
        <p>
          {en.one_product_page.some_info.guarantee} : <span>{oneProduct.warrantyInformation}</span>
        </p>
      </div>

      <div className="contAddToCart">
        <span className='priceInCard'>
          {oneProduct.price}$
        </span>
        <button
          className='btnAddToCart'
        >
          {en.one_product_page.btn.title}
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
          {en.one_product_page.some_info.return_policy} : <span>{oneProduct.returnPolicy}</span>
        </p>
      </div>
    </div>
  );
}