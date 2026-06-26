import './banner.scss';
import btnArrowIcon from '../../img/main/banner/btnArrow.svg';
import btnBackIcon from '../../img/main/banner/arrowBack.svg';
import btnNextIcon from '../../img/main/banner/arrowNext.svg';

import {en} from '../../translations/en.js';
import {Link} from 'react-router-dom';

export function Banner (){
  return(
    <>
      <section>
        <div className="banner1">

          <div className="leftSecBan">
            <h2>
              {en.main.banner.banner1.title}
            </h2>
            <p>
              {en.main.banner.banner1.description}
            </p>

            <nav>
              <Link
                to='/'
                className='btnBanner'
              >
                {en.main.banner.button}
                <img src={btnArrowIcon} alt="Arrow"/>
              </Link>
              <div className="paginBan">
                <button
                  className='btnPaginBanner'
                >
                  <img src={btnBackIcon} alt="Go to back"/>
                </button>
                <button
                  className='btnPaginBanner'
                >
                  <img src={btnNextIcon} alt="Go to next"/>
                </button>
              </div>
            </nav>
          </div>

        </div>
      </section>
    </>
  );
}