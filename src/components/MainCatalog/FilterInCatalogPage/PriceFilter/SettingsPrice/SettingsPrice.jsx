import {en} from "../../../../../translations/indexEn.js";
import {useState} from "react";

export function SettingsPrice() {
  const minPrice = 0, maxPrice = 10000, minGap = 5;
  
  const [priceFrom, setPriceFrom] = useState(minPrice);
  const [priceTo, setPriceTo] = useState(maxPrice);

  const handleFromChange = (value) => {
    if (value === '') {
      setPriceFrom('');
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
    setPriceFrom(Math.min(clamped, priceTo - minGap));
  };
  const handleToChange = (value) => {
    if (value === '') {
      setPriceTo('');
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
    setPriceTo(Math.max(clamped, priceFrom + minGap));
  };

  return (
    <div className="priceDisplay">

      <div className="priceInput">
        <span className="currency">$</span>

        <input
          type="number"
          value={priceFrom === '' ? '' : priceFrom}
          placeholder={en.catalog.navigation.price.from}
          onChange={(e) => handleFromChange(e.target.value)}
        />
      </div>

      <span> - </span>

      <div className="priceInput">
        <span className="currency">$</span>

        <input
          type="number"
          value={priceTo === '' ? '' : priceTo}
          placeholder={en.catalog.navigation.price.to}
          onChange={(e) => handleToChange(e.target.value)}
        />
      </div>

    </div>
  );
}