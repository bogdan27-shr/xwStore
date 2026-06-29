import './headerNav.scss';
import arrowIcon from '../../../../img/header/icons/arrow.svg';

import {en} from '../../../../translations/en';

import {Link} from 'react-router-dom';

export function HeaderNav({
  searchValue,
  setSearchValue
}) {
  return (
    <div className="someCriterias">
      <nav>
        <ul className='navHeaderDesctop'>
          <li className='navItem'>
            <Link
              to={en.menu.header.catalog.link}
              className='openCatalog'
            >
              {en.menu.header.catalog.title}
            </Link>
          </li>
          <li className='navItem'>
            {en.menu.header.clothing.title}
            <img src={arrowIcon} alt="Arrow" />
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
            <img src={arrowIcon} alt="Arrow" />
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
            {en.menu.header.accessories.title}
            <img src={arrowIcon} alt="Arrow" />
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
          <li className='navItem'>
            {en.menu.header.information.title}
            <img src={arrowIcon} alt="Arrow" />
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
          <li>
            <Link
              to={en.menu.header.cost_calculation.link}
              className='costCalcDsHd'
            >
              {en.menu.header.cost_calculation.title}
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}