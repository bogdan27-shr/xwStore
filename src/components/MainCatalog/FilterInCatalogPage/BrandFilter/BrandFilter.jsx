import {en} from "../../../../translations/indexEn.js";
import {groupAllBrands} from "../../../../functions/groupAllBrands/groupAllBrands.js";

export function BrandFilter({
  allCategory,
  filters,
  setFilters
}){
  return(
    <nav className="selectFilter">
      <h4 className="titleFilter">
        {en.catalog.navigation.brands}
      </h4>

      <div className="selectCategory">
        {
          Object.entries(groupAllBrands(Object.entries(allCategory)))
          .map((el, i) => (
            <div
              className="contForCheckBox"
              key={i}
            >
              <input
                type="checkbox"
                id={`check${i}`}
                checked={filters.brands.includes(el[0])}
                onChange={(e) => {
                  if(e.target.checked){
                    setFilters(prev => ({
                        ...prev,
                        brands : prev.brands.includes(el[0]) ? prev.brands : [...prev.brands, el[0]]
                      }));
                  }else{
                    setFilters(prev => ({
                      ...prev,
                      brands: prev.brands.filter(brand => brand !== el[0])
                    }));
                  }
                }}
              />

              <label
                htmlFor={`check${i}`}
                id={`labCheck${i}`}
              >
                {el[1]}
              </label>
            </div>
          ))
        }
      </div>
    </nav>
  );
}