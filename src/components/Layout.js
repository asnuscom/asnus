import React from 'react';
import { Helmet } from 'react-helmet';
import _ from 'lodash';

import { withPrefix } from '../utils';
import '../sass/main.scss';
import Header from './Header';
import Footer from './Footer';

export default class Body extends React.Component {
  render() {
    const site = _.get(this.props, 'pageContext.site.siteMetadata', {});
    const sayfa = _.get(this.props, 'pageContext.frontmatter', {});
    const url = _.get(this.props, 'pageContext.url', '/');
    const yazi = sayfa.template === 'post';
    const baslik = url === '/' ? 'asnus | Mobil ve TV uygulamaları' : `${sayfa.title} | ${site.title}`;
    const aciklama = sayfa.excerpt && !/^\S+\.asnus\.com$/.test(sayfa.excerpt) ? sayfa.excerpt : site.description;
    const gorsel = site.url + encodeURI(withPrefix((yazi && sayfa.content_img_path) || 'images/paylasim.png'));
    return (
      <React.Fragment>
        <Helmet htmlAttributes={{ lang: 'tr' }}>
          <title>{baslik}</title>
          <meta charSet="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <meta name="description" content={aciklama} />
          <meta name="theme-color" content="#ffffff" />
          <meta property="og:site_name" content="asnus" />
          <meta property="og:locale" content="tr_TR" />
          <meta property="og:type" content={yazi ? 'article' : 'website'} />
          <meta property="og:title" content={yazi ? sayfa.title : baslik} />
          <meta property="og:description" content={aciklama} />
          <meta property="og:url" content={site.url + url} />
          <meta property="og:image" content={gorsel} />
          <meta name="twitter:card" content="summary_large_image" />
          <link rel="preload" href={withPrefix('assets/fonts/outfit-latin-600.woff2')} as="font" type="font/woff2" crossOrigin="anonymous" />
          <link rel="stylesheet" href={withPrefix('assets/fonts/outfit.css')} />
          <link rel="stylesheet" href={withPrefix('assets/css/ortak.css')} />
          {yazi && sayfa.canonical_url && <link rel="canonical" href={sayfa.canonical_url} />}
          <link rel="icon" href={withPrefix(site.favicon)} sizes="48x48" />
          <link rel="icon" href={withPrefix('images/favicon.svg')} type="image/svg+xml" />
          <link rel="apple-touch-icon" href={withPrefix('images/apple-touch-icon.png')} />
          <link rel="manifest" href={withPrefix('site.webmanifest')} />
        </Helmet>

        <div id="page" className="site">
          <a className="atla" href="#main">İçeriğe geç</a>
          <Header {...this.props} />
          <main id="main">
            {this.props.children}
          </main>
          <Footer {...this.props} />
        </div>
      </React.Fragment>
    );
  }
}
