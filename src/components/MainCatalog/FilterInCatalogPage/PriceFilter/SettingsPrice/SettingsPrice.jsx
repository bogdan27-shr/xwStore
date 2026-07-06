import {en} from "../../../../../translations/indexEn.js";

export function SettingsPrice({
  filters,
  setFilters
}){
  const minPrice = 0, maxPrice = 10000, minGap = 5;

  const handleFromChange = (value) => {
    if (value === '') {
      setFilters(prev => ({
        ...prev, priceFrom : ''
      }));
      return;
    }

    const num = Number(value);
    if (isNaN(num)){
      return;
    }
    const clamped = Math.min(
      Math.max(num, minPrice),
      maxPrice
    );
    setFilters(prev => ({
      ...prev,
      priceFrom : Math.min(clamped, prev.priceTo - minGap)
    }));
  };
  const handleToChange = (value) => {
    if (value === '') {
      setFilters(prev => ({
        ...prev, priceTo : ''
      }));
      return;
    }

    const num = Number(value);
    if (isNaN(num)){
      return;
    }
    const clamped = Math.min(
      Math.max(num, minPrice),
      maxPrice
    );
    setFilters(prev => ({
      ...prev,
      priceTo : Math.max(clamped, prev.priceFrom + minGap)
    }));
  };

  return (
    <div className="priceDisplay">

      <div className="priceInput">
        <span className="currency">$</span>

        <input
          type="number"
          value={filters.priceFrom === '' ? '' : filters.priceFrom}
          placeholder={en.catalog.navigation.price.from}
          onChange={(e) => handleFromChange(e.target.value)}
        />
      </div>

      <span> - </span>

      <div className="priceInput">
        <span className="currency">$</span>

        <input
          type="number"
          value={filters.priceTo === '' ? '' : filters.priceTo}
          placeholder={en.catalog.navigation.price.to}
          onChange={(e) => handleToChange(e.target.value)}
        />
      </div>
      
    </div>
  );
}