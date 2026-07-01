import './headerSearch.scss';
import searchIcon from '../../../../img/header/icons/search.svg';

import {en} from '../../../../translations/indexEn.js';

export function HeaderSearch ({
  searchValue,
  setSearchValue
}){
  return(
    <nav className='searchInHeader'>
      <input 
        type="text" 
        id="searchHeader"
        placeholder={en.header.search}
        value={searchValue}
        onChange={(e) => setSearchValue(e.target.value)}
      />

      <img 
        src={searchIcon} 
        alt="Search"
        onClick={() => {}}
      />
    </nav>
  );
}