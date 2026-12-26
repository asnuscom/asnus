import React from 'react';
import _ from 'lodash';

import {Link, withPrefix, classNames} from '../utils';

export default class Header extends React.Component {
    state = {acik: false};

    componentDidMount() {
        window.addEventListener('keydown', this.tus);
    }

    componentWillUnmount() {
        window.removeEventListener('keydown', this.tus);
    }

    componentDidUpdate(onceki) {
        if (_.get(onceki, 'pageContext.url') !== _.get(this.props, 'pageContext.url') && this.state.acik) {
            this.setState({acik: false});
        }
    }

    tus = (e) => {
        if (e.key === 'Escape' && this.state.acik) {
            this.setState({acik: false});
        }
    };

    render() {
        const header = _.get(this.props, 'pageContext.site.siteMetadata.header', {});
        const sayfa = _.trim(_.get(this.props, 'pageContext.url', ''), '/');
        const {acik} = this.state;
        return (
            <header className={classNames('ust', {'ust--acik': acik})}>
              <div className="kap ust-ic">
                <Link className="ust-logo" to={withPrefix('/')}>
                  <img className="logo-acik" src={withPrefix(header.profile_img)} alt={header.profile_img_alt} width="496" height="100" />
                  <img className="logo-koyu" src={withPrefix('images/logo-koyu.svg')} alt={header.profile_img_alt} width="496" height="100" />
                </Link>
                <nav id="menu" className="ust-menu" aria-label="Ana menü">
                  {_.map(header.nav_links, (link, i) => {
                      const hedef = _.trim(link.url, '/');
                      const etkin = sayfa === hedef || (hedef === 'blog' && _.startsWith(sayfa, 'posts/'));
                      return <Link key={i} to={withPrefix(link.url)} {...(etkin ? {'aria-current': 'page'} : null)}>{link.label}</Link>;
                  })}
                </nav>
                {/* Tıklamayı static/assets/js/tema.js karşılar. */}
                <button type="button" className="tema-dugme" data-tema-dugme="" aria-label="Açık ya da koyu tema">
                  <svg className="ay" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>
                  <svg className="gunes" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/></svg>
                </button>
                <button type="button" className="ust-dugme" aria-expanded={acik} aria-controls="menu"
                    onClick={() => this.setState({acik: !acik})}>{acik ? 'Kapat' : 'Menü'}</button>
              </div>
            </header>
        );
    }
}
