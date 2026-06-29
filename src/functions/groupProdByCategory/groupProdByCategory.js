export function groupAllCategory (products) {
  const categoriesAll = {};
  products.forEach((el) => {
    const cat = el.category;
    if(!categoriesAll[cat]){
      categoriesAll[cat] = [];
    }
    categoriesAll[cat].push(el);
  });

  return categoriesAll;
}