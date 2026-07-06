import resetFiltersIcon from '../../../../img/main/catalog/resetFilters.svg';

import {en} from "../../../../translations/indexEn.js";

import {Link} from "react-router-dom";

export function ResetFilters ({
  setFilters
}){
  return(
    <nav className="selectBtnReset">
      <Link
        to='/catalog'
        className="linkBtnReset"
        onClick={() => {
          setFilters({
            priceFrom : 0,
            priceTo : 10000,
            brands : []
          });
        }}
      >
        <div className="btnResetFlText">
          <img 
            src={resetFiltersIcon} 
            alt="Reset Filters" 
          />
          <span>
            {en.catalog.navigation.reset}
          </span>
        </div>
      </Link>
    </nav>
  );
}