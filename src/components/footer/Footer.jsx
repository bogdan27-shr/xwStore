import './footer.scss';
import letterXIconFt from '../../img/footer/letterLogo/letterX.svg';
import letterWIconFt from '../../img/footer/letterLogo/letterW.svg';
import telegramIcon from '../../img/footer/icons/iconTelegram.svg';
import whatsAppIcon from '../../img/footer/icons/iconWhatsApp.svg';
import addEmailIcon from '../../img/footer/icons/addEmail.svg';

import {en} from '../../translations/en.js';

import {Link} from 'react-router-dom';

export function Footer(){
  return(
    <>
      <footer>
        <div className="contForAll">
          <div className="footerHome">

            <section className="infoFooter">
              <div className="catalogFooter">
                <h6 className="titleCatalogFt">
                  {en.footer.catalog.title}
                </h6>
                <Link
                  to='/'
                  className='secInfoFoot'
                >
                  {en.footer.catalog.clothing}
                </Link>
                <Link
                  to='/'
                  className='secInfoFoot'
                >
                  {en.footer.catalog.shoes}
                </Link>
                <Link
                  to='/'
                  className='secInfoFoot'
                >
                  {en.footer.catalog.brands}
                </Link>
                <Link
                  to='/'
                  className='secInfoFoot'
                >
                  {en.footer.catalog.cost_calculation}
                </Link>

                <div className="logoFooter">
                  <img src={letterXIconFt} alt="Letter X"/>
                  <img src={letterWIconFt} alt="Letter W"/>
                </div>
              </div>

              <div className="informationFooter">
                <h6 className="titleCatalogFt">
                  {en.footer.information.title}
                </h6>
                <Link
                  to='/'
                  className='secInfoFoot'
                >
                  {en.footer.information.contacts}
                </Link>
                <Link
                  to='/'
                  className='secInfoFoot'
                >
                  {en.footer.information.faq}
                </Link>
              </div>

              <div className="contactsFooter">
                <h6 className="titleCatalogFt">
                  {en.footer.contacts.title}
                </h6>
                <a 
                  href="email:xwstore@gmail.com"
                  className='secInfoFoot linkEmFt'
                >
                  xwstore@gmail.com
                </a>
                <a 
                  href="tel:380999999999"
                  className='phoneNumbFt'
                >
                  +380 99 999 99 99
                </a>
                <div className="infoMesFt">
                  <h6>
                    {en.footer.contacts.messengers}
                  </h6>
                  <div className="imgMesFt">
                    <a href="#">
                      <img src={telegramIcon} alt="Telegram Icon"/>
                    </a>
                    <a href="#">
                      <img src={whatsAppIcon} alt="Whats App Icon"/>
                    </a>
                  </div>
                </div>
              </div>

              <div className="newsSubsFooter">
                <h6 className="titleCatalogFt">
                  {en.footer.news_subscription.title}
                </h6>
                <span className="secInfoFoot">
                  {en.footer.news_subscription.description}
                </span>
                <div className="contForInpEmFt">
                  <form>
                    <input 
                      type="email"
                      placeholder={en.footer.news_subscription.user_email}
                    />
                    <img 
                      src={addEmailIcon} 
                      alt="Send email"
                      className='addEmailUsFt'
                    />
                  </form>
                  
                  <span className="warnEmFt">
                    {en.footer.news_subscription.warning}
                  </span>
                </div>
                <div className="linkPolFt">
                  <Link
                    to='/'
                    className='linksInExFt'
                  >
                    {en.footer.news_subscription.privacy_link}
                  </Link>
                  <Link
                    to='/'
                    className='linksInExFt'
                  >
                    {en.footer.news_subscription.link_to_the_agreement}
                  </Link>
                </div>
              </div>
            </section>

          </div>
        </div>
      </footer>
    </>
  );
}