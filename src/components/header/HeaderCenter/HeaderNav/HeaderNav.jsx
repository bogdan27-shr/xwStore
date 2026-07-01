import './headerNav.scss';
import arrowIcon from '../../../../img/header/icons/arrow.svg';

import {en} from '../../../../translations/indexEn.js';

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
              to={en.header.catalog.link}
              className='openCatalog'
            >
              {en.header.catalog.title}
            </Link>
          </li>
          <li className='navItem'>
            {en.header.clothing.title}
            <img src={arrowIcon} alt="Arrow" />
            <ul className='dropMenuHdr'>
              {
                en.header.clothing.categories.map((category) => {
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
            {en.header.shoes.title}
            <img src={arrowIcon} alt="Arrow" />
            <ul className='dropMenuHdr'>
              {
                en.header.shoes.categories.map((category) => {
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
            {en.header.accessories.title}
            <img src={arrowIcon} alt="Arrow" />
            <ul className='dropMenuHdr'>
              {
                en.header.accessories.categories.map((category) => {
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
            {en.header.information.title}
            <img src={arrowIcon} alt="Arrow" />
            <ul className='dropMenuHdr'>
              {
                en.header.information.categories.map((category) => {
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
              to={en.header.cost_calculation.link}
              className='costCalcDsHd'
            >
              {en.header.cost_calculation.title}
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}