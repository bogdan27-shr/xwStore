import './aboutStore.scss';
import phoneDisplay from '../../img/main/aboutStore/phoneDisplay.png';
import arrowRightIcon from '../../img/main/aboutStore/arrowBtn.svg';
import shippingIcon from '../../img/main/aboutStore/shipping.svg';
import humansIcon from '../../img/main/aboutStore/humans.svg';
import easeWindowIcon from '../../img/main/aboutStore/easeWindow.svg';

import {en} from '../../translations/indexEn.js';

import {Link} from 'react-router-dom';

export function AboutStore (){
  return(
    <section className='aboutStore'>
      <div className="aboutCost">
        <div className="aboutCostDisc">
          <div className="titleDisc">
            <h4>
              {en.home.banner.aboutStore.title}
            </h4>
            <p>
              {en.home.banner.aboutStore.description}
            </p>
          </div>
        </div>

        <div className="aboutCostInstr">
          <div className="varOneInstr">
            <span className="number">1</span>
            <p className="descInstr">
              {en.home.banner.aboutStore.step_one}
            </p>
          </div>
          <div className="varTwoInstr">
            <span className="number">2</span>
            <p className="descInstr">
              {en.home.banner.aboutStore.step_two}
            </p>
          </div>
          <Link
            to='/'
            className='btnToCalcCost'
          >
            {en.home.banner.aboutStore.btn_text}
            <img src={arrowRightIcon} alt="Arrow"/>
          </Link>
        </div>

        <div className="imgAboutCost">
          <div className="imgPhone">
            <img src={phoneDisplay} alt="Display"/>
          </div>
        </div>
      </div>

      <div className="infoAboutStore">
        <div className="mainTextAbout">
          <div className="headerTextAb">
            <h4>
              {en.home.banner.aboutStore.about_banner.title}
            </h4>
          </div>
          <div className="descMainText">
            <p>
              {en.home.banner.aboutStore.about_banner.description.paragraph_one}
            </p>
            <p>
              {en.home.banner.aboutStore.about_banner.description.paragraph_two}
            </p>
            <p>
              {en.home.banner.aboutStore.about_banner.description.paragraph_three}
            </p>
          </div>
        </div>

        <div className="servicesInAboutStore">
          <div className="serviceOne">
            <img src={shippingIcon} alt="Shipping"/>
            <div className="serviceDisc">
              <p className="titleServ">
                {en.home.banner.aboutStore.about_banner.services.service_one.title}
              </p>
              <p className="discServ">
                {en.home.banner.aboutStore.about_banner.services.service_one.description}
              </p>
            </div>
          </div>

          <div className="serviceOne">
            <img src={humansIcon} alt="Shipping"/>
            <div className="serviceDisc">
              <p className="titleServ">
                {en.home.banner.aboutStore.about_banner.services.service_two.title}
              </p>
              <p className="discServ">
                {en.home.banner.aboutStore.about_banner.services.service_two.description}
              </p>
            </div>
          </div>

          <div className="serviceOne">
            <img src={easeWindowIcon} alt="Window"/>
            <div className="serviceDisc">
              <p className="titleServ">
                {en.home.banner.aboutStore.about_banner.services.service_three.title}
              </p>
              <p className="discServ">
                {en.home.banner.aboutStore.about_banner.services.service_three.description}
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}