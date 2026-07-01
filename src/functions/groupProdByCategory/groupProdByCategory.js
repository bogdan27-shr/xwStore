import {en} from "../../translations/indexEn.js";

const AllMyCategory = new Set (
  en.catalog.categories.map(el => el.value)
);

export function groupAllCategory (products) {
  const categoriesAll = {};

  products.forEach((el) => {
    const cat = el.category;

    if(!AllMyCategory.has(cat)){
      return;
    }
    if(!categoriesAll[cat]){
      categoriesAll[cat] = [];
    }

    categoriesAll[cat].push(el);
  });

  return categoriesAll;
}