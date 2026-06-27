import './header.scss';
import letterX from '../../img/header/logo/letterX.svg';
import letterW from '../../img/header/logo/letterW.svg';
import arrowIcon from '../../img/header/icons/arrow.svg';
import searchIcon from '../../img/header/icons/search.svg';
import favoritesIcon from '../../img/header/icons/favorites.svg';
import profileIcon from '../../img/header/icons/usProfile.svg';
import cartIcon from '../../img/header/icons/cart.svg';
import burgerMenuIcon from '../../img/header/icons/burgerMenu.svg';

import {Link} from 'react-router-dom';
import {en} from '../../translations/en.js';

export function Header (){
  return(
    <>
      <header>
        <div className="contForAll">
          <div className="headerCont">

            <Link to='/' className="logoHead">
              <img src={letterX} alt="Letter X"/>
              <img src={letterW} alt="Letter W"/>
            </Link>

            <div className="someCriterias">
              <nav>
                <ul className='navHeaderDesctop'>
                  <li className='navItem'>
                    {en.menu.header.clothing.title}
                    <img src={arrowIcon} alt="Arrow"/>
                    <ul className='dropMenuHdr'>
                      {
                        en.menu.header.clothing.categories.map((category) => {
                          return (
                            <li key={category.link}>
                              <Link
                                to={category.link}
                                className='linksNvMnHd'
                              >
                                {category.title}
                              </Link>
                            </li>
                          );
                        })
                      }
                    </ul>
                  </li>
                  <li className='navItem'>
                    {en.menu.header.shoes.title}
                    <img src={arrowIcon} alt="Arrow"/>
                    <ul className='dropMenuHdr'>
                      {
                        en.menu.header.shoes.categories.map((category) => {
                          return (
                            <li key={category.link}>
                              <Link
                                to={category.link}
                                className='linksNvMnHd'
                              >
                                {category.title}
                              </Link>
                            </li>
                          );
                        })
                      }
                    </ul>
                  </li>
                  <li className='navItem'>
                    {en.menu.header.brands.title}
                    <img src={arrowIcon} alt="Arrow"/>
                  </li>
                  <li className='navItem'>
                    {en.menu.header.accessories.title}
                    <img src={arrowIcon} alt="Arrow"/>
                    <ul className='dropMenuHdr'>
                      {
                        en.menu.header.accessories.categories.map((category) => {
                          return (
                            <li key={category.link}>
                              <Link
                                to={category.link}
                                className='linksNvMnHd'
                              >
                                {category.title}
                              </Link>
                            </li>
                          );
                        })
                      }
                    </ul>
                  </li>
                  <li>
                    <Link
                      to={en.menu.header.cost_calculation.link}
                      className='costCalcDsHd'
                    >
                      {en.menu.header.cost_calculation.title}
                    </Link>
                  </li>
                  <li className='navItem'>
                    {en.menu.header.information.title}
                    <img src={arrowIcon} alt="Arrow"/>
                    <ul className='dropMenuHdr'>
                      {
                        en.menu.header.information.categories.map((category) => {
                          return (
                            <li key={category.link}>
                              <Link
                                to={category.link}
                                className='linksNvMnHd'
                              >
                                {category.title}
                              </Link>
                            </li>
                          );
                        })
                      }
                    </ul>
                  </li>
                </ul>
              </nav>
            </div>

            <div className="userSett">
              <div className="usLeft">
                <img src={searchIcon} id='searchIcon' alt="Search"/>
                <img src={favoritesIcon} id='favoritesIcon' alt="Favorites"/>
                <img src={profileIcon} id='profileIcon' alt="Profile"/>
              </div>

              <div className="usRight">
                <img src={cartIcon} alt="Cart"/>
                <span>
                  12092Грн
                  <span>5</span>
                </span>
              </div>

              <div className="translatePage">
                <p>EN</p>
                <img src={arrowIcon} alt="Arrow"/>
              </div>
            </div>

          </div>

          <div className="headerMb">
            <div className="leftSide"></div>
            <div className="rightSide"></div>
          </div>
        </div>
      </header>
    </>
  );
}