import './logoHeader.scss';
import letterX from '../../../img/header/logo/letterX.svg';
import letterW from '../../../img/header/logo/letterW.svg';

import {Link} from "react-router-dom";

export function LogoHeader (){
  return(
    <Link to='/' className="logoHead">
      <img src={letterX} alt="Letter X"/>
      <img src={letterW} alt="Letter W"/>
    </Link>
  );
}