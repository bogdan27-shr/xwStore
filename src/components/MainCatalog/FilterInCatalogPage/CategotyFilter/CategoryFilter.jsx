import {en} from "../../../../translations/indexEn";

import {Link} from "react-router-dom";

export function CategoryFilter (){
  return(
    <nav className="selectFilter">
      <h4
        className='titleFilter'
      >
        {en.catalog.navigation.category}
      </h4>

      <div className="selectCategory">
        {
          en.catalog.categories.map((el, i) => {
            return(
              <Link
                key={i}
                to={`/catalog/${el.value}`}
                className="linksCategory"
              >
                {el.title}
              </Link>
            );
          })
        }
      </div>
    </nav>
  );
}