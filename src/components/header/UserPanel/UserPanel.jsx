import './userPanel.scss';
import searchIcon from '../../../img/header/icons/search.svg';
import favoritesIcon from '../../../img/header/icons/favorites.svg';
import profileIcon from '../../../img/header/icons/usProfile.svg';
import cartIcon from '../../../img/header/icons/cart.svg';
import arrowIcon from '../../../img/header/icons/arrow.svg';

export function UserPanel({
  currentLink
}){
  return (
    <div className="userSett">
      <div className="usLeft">
        {
          currentLink.pathname.startsWith('/catalog')
            ? <></>
            : <img src={searchIcon} id='searchIcon' alt="Search" />
        }
        <img src={favoritesIcon} id='favoritesIcon' alt="Favorites" />
        <img src={profileIcon} id='profileIcon' alt="Profile" />
      </div>

      <div className="usRight">
        <img src={cartIcon} alt="Cart" />
        <span>
          12092Грн
          <span>5</span>
        </span>
      </div>

      <div className="translatePage">
        <p>EN</p>
        <img src={arrowIcon} alt="Arrow" />
      </div>
    </div>
  );
}