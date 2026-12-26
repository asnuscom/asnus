import React from 'react';
import _ from 'lodash';

import {Link, withPrefix} from '../utils';

export default class Footer extends React.Component {
    render() {
        const site = _.get(this.props, 'pageContext.site.siteMetadata', {});
        const footer = site.footer || {};
        return (
            <footer className="alt">
              <div className="kap alt-ic">
                <div className="alt-marka">
                  <Link to={withPrefix('/')}><img src={withPrefix(footer.logo)} alt="asnus" width="496" height="100" /></Link>
                  <p>{footer.content}</p>
                </div>
                <nav className="alt-liste" aria-label="Site bağlantıları">
                  {_.map(_.concat(_.get(site, 'header.nav_links', []), footer.links || []), (l, i) => (
                    <Link key={i} to={withPrefix(l.url)}>{l.label}</Link>
                  ))}
                </nav>
                <div className="alt-liste">
                  {footer.email && <a href={'mailto:' + footer.email}>{footer.email}</a>}
                  {_.map(_.get(site, 'header.social_links', []), (l, i) => (
                    <a key={i} href={l.url} target="_blank" rel="noopener noreferrer">{l.label}</a>
                  ))}
                </div>
              </div>
              <div className="kap alt-son">© {new Date().getFullYear()} {footer.telif}</div>
            </footer>
        );
    }
}
