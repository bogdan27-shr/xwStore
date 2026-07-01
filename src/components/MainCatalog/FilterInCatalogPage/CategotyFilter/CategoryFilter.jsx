import {en} from "../../../../translations/indexEn";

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
              <p key={i}
              >
                {el.title}
              </p>
            );
          })
        }
      </div>
    </nav>
  );
}