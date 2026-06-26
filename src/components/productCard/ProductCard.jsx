import './productCard.scss';

import {OneCard} from './oneCard/OneCard';

export function ProductCard (){
  return(
    <>
      <div className="contForCard">
        <OneCard/>
        <OneCard/>
        <OneCard/>
        <OneCard/>
      </div>
    </>
  );
}