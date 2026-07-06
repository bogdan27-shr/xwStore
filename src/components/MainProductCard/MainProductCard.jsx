import './mainProductCard.scss';
import favoritesIcon from '../../img/main/some/favorites.svg';

import {useState} from 'react';
import {MainInfoCard} from './MainInfoCard/MainInfoCard.jsx';

export function MainProductCard ({
  oneProduct
}){
  //console.log(oneProduct);

  let [currentImg, setCurrentImg] = useState(0);

  const rating = Math.round(oneProduct.rating);

  return(
    <section className='mainTopCard'>
      <div className="imgsCard">
        <img 
          className="mainImg" 
          src={oneProduct.images[currentImg]} 
          alt={oneProduct.title}
        />
        <img
          className='favIconStar'
          src={favoritesIcon} 
          alt="Star" 
        />

        <div className="paginImgs">
          {
            oneProduct.images.map((el, i) => {
              return(
                <img
                  className={`smallImg ${currentImg === i ? 'active' : ''}`}
                  key={i}
                  src={el}
                  alt='Product'
                  onClick={() => setCurrentImg(i)}
                />
              );
            })
          }
        </div>
      </div>

      <MainInfoCard
        oneProduct={oneProduct}
        rating={rating}
      />
    </section>
  );
}