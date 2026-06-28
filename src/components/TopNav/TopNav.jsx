import './topNav.scss';

import {en} from "../../translations/en.js";
import {categoryMap} from "../../translations/categotyMap/categoryMap.js";

import {Link} from 'react-router-dom';

export function TopNav ({
  currentCategory,
  title,
  id
}){
  return(
    <nav className='navInOneProduct'>
      <Link
        to={en.one_product_page.navigation.home.link}
        className='linksInProdC'
      >
        {en.one_product_page.navigation.home.title}
      </Link>
      <span> / </span>
      <Link
        to={en.one_product_page.navigation.catalog.link}
        className='linksInProdC'
      >
        {en.one_product_page.navigation.catalog.title}
      </Link>
      <span> / </span>
      <Link
        to={currentCategory.link}
        className='linksInProdC'
      >
        {currentCategory.title}
      </Link>
      <span> / </span>
      <Link
        to={`/product/${id}`}
        className='linksInProdC currentP'
      >
        {title}
      </Link>
    </nav>
  );
}