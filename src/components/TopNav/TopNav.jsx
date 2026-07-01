import './topNav.scss';

import {Link} from 'react-router-dom';
import {Fragment} from 'react';

export function TopNav ({
  links
}){
  return(
    <nav className="navInOneProduct">
      {
        links.map((el, i) => {
          return(
            <Fragment key={i}>
              <Link
                to={el.link}
                className={`linksInProdC ${i === links.length - 1 ? 'currentP' : ''}`}
              >
                {el.title}
              </Link>
              {
                i !== links.length - 1 && (
                  <span> / </span>
                )
              }
            </Fragment>
          );
        })
      }
    </nav>
  );
}