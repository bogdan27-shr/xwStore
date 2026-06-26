import './oneCard.scss';

import favoritesIcon from '../../../img/main/some/favorites.svg';

export function OneCard () {
  return(
    <section className="oneCard">
      <div className="imgInCard">
        <img src="https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/1.webp" alt=""/>
        <img src={favoritesIcon} className='favoritesIconInCard' alt="" />
      </div>
      <div className="cardInfo">
        <h4 className='titleCard'>Essence Mascara Lash Princess</h4>
        <span className='priceinCard'>3242sd</span>
      </div>
    </section>
  );
}