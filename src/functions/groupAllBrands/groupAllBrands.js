export function groupAllBrands (arr) {
  const allBrands = {};

  arr.forEach((el) => {
    el[1].forEach((product) => {
      const br = product.brand;
      if(!br){{
        return;
      }}
      
      if(!allBrands[br]){
        return allBrands[br] = br;
      }else{
        return;
      }
    });
  });
  
  return allBrands;
}