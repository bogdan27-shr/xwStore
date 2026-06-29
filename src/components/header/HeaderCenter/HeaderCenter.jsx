import {HeaderSearch} from "./HeaderSearch/HeaderSearch.jsx";
import {HeaderNav} from "./HeaderNav/HeaderNav.jsx";

export function HeaderCenter ({
  currentLink,
  searchValue,
  setSearchValue
}){
  return(
    <>
      {
        currentLink.pathname.startsWith('/catalog')
          ? <HeaderSearch
              searchValue={searchValue}
              setSearchValue={setSearchValue}
            />
          : <HeaderNav
              searchValue={searchValue}
              setSearchValue={setSearchValue}
            />
      }
    </>
  );
}