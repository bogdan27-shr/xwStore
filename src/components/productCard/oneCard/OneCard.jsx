import './oneCard.scss';
import favoritesIcon from '../../../img/main/some/favorites.svg';

import {Link, useLocation} from 'react-router-dom';

export function OneCard ({
  id,
  title,
  price,
  img
}){
  const currentLink = useLocation();
  const numberCards = currentLink.pathname === '/' ? 4 : 3;

  return(
    <section 
      className={`oneCard ${numberCards === 3 ? 'inCatalog' : ''}`}
    >
      <div className="imgInCard">
        <Link
          to={`/product/${id}`}
        >
          <img src={img[1]} alt={title}/>
          <img src={favoritesIcon} className='favoritesIconInCard' alt="" />
        </Link>
      </div>
      <div className="cardInfo">
        <Link
          to={`/product/${id}`}
        >
          <h4 className='titleCard'>{title}</h4>
        </Link>
        <span className='priceinCard'>{price}</span>
      </div>
    </section>
  );
}