import {en} from "../../../../translations/indexEn.js";
import {groupAllBrands} from "../../../../functions/groupAllBrands/groupAllBrands.js";

export function BrandFilter ({
  allCategory
}){
  //console.log(allCategory);
  
  return(
    <nav className="selectFilter">
      <h4
        className="titleFilter"
      >
        {en.catalog.navigation.brands}
      </h4>

      <div className="selectCategory">
        {
          Object.entries(groupAllBrands(Object.entries(allCategory)))
          .map((el, i) => {
            return(
              <p
                key={i}
              >
                {el[1]}
              </p>
            );
          })
        }
      </div>
    </nav>
  );
}