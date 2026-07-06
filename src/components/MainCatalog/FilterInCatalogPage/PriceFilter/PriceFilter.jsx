import {en} from "../../../../translations/indexEn.js";

import {SettingsPrice} from "./SettingsPrice/SettingsPrice.jsx";

export function PriceFilter ({
  filters,
  setFilters
}){
  return(
    <nav className="selectFilter">
      <h4
        className='titleFilter'
      >
        {en.catalog.navigation.price.title}
      </h4>

      <div className="selectPrice">

        <SettingsPrice
          filters={filters}
          setFilters={setFilters}
        />

      </div>
    </nav>
  );
}