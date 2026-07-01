import {en} from "../../../../translations/indexEn.js";

import {SettingsPrice} from "./SettingsPrice/SettingsPrice.jsx";

export function PriceFilter (){
  return(
    <nav className="selectFilter">
      <h4
        className='titleFilter'
      >
        {en.catalog.navigation.price.title}
      </h4>

      <div className="selectPrice">

        <SettingsPrice/>

      </div>
    </nav>
  );
}