import './header.scss';

import {en} from '../../translations/en.js';

import {useLocation} from 'react-router-dom';
import {useEffect, useState} from 'react';
import {LogoHeader} from './LogoHeader/LogoHeader.jsx';
import {HeaderCenter} from './HeaderCenter/HeaderCenter.jsx';
import {UserPanel} from './UserPanel/UserPanel.jsx';
import {HeaderMobile} from './HeaderMobile/HeaderMobile.jsx';


export function Header ({
  searchValue,
  setSearchValue
}){
  const [showHeader, setShowHeader] = useState(true);
  const [scroll, setScroll] = useState(0);

  const currentLink = useLocation();

  useEffect(() => {
    function controleScroll () {
      let currentScroll = window.scrollY;

      if(currentScroll > scroll){
        setShowHeader(false);
      }else if(currentScroll <= scroll){
        setShowHeader(true);
      }
      setScroll(currentScroll);
    }

    window.addEventListener(`scroll`, controleScroll);

    return () => window.removeEventListener(`scroll`, controleScroll);
  }, [scroll]);

  return(
    <>
      <header
        className={showHeader ? 'showHd' : 'hideHd'}
      >
        <div className="contForAll">
          <div className="headerCont">

            <LogoHeader/>
            
            <HeaderCenter
              currentLink={currentLink}
              searchValue={searchValue}
              setSearchValue={setSearchValue}
            />

            <UserPanel
              currentLink={currentLink}
            />

          </div>

          <HeaderMobile/>
        </div>
      </header>
    </>
  );
}