import React from 'react';
import _ from 'lodash';

import uygulamalar from '../../apps/apps.json';

// Sıra apps/apps.json'daki sıradır; "oncelikli" olanlar üstte durur, üçünün ortasındaki en büyüktür.
export default class SectionApps extends React.Component {
    render() {
        let section = _.get(this.props, 'section', null);
        return (
            <section id={_.get(section, 'section_id', null)} className="kap bolum">
              <div className="bolum-bas bolum-bas--yatay">
                <h2>{_.get(section, 'title', null)}</h2>
                <a className="ok" href="/apps/">Tüm uygulamalar</a>
              </div>
              {_.map(_.partition(uygulamalar, 'oncelikli'), (liste, i) => (
              <ul key={i} className={'uygulamalar' + (i === 0 ? ' uygulamalar--oncelikli' : '')}>
                {_.map(liste, (u, n) => (
                  <li key={u.slug} className={i === 0 && n === 1 ? 'orta' : null}>
                    <img src={'/apps/' + u.icon} alt="" width="72" height="72" loading="lazy" />
                    <div>
                      <strong><a href={u.url || `/apps/${u.slug}/`}>{u.name}</a></strong>
                      <span className="uygulama-metin">{u.tagline}</span>
                      <span className="uygulama-platform">{_.join(u.platforms, ', ')}</span>
                      {i === 0 && (
                      <div className="magazalar">
                        {u.apple && <a href={u.apple}>App Store</a>}
                        {u.play && <a href={u.play}>Google Play</a>}
                      </div>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
              ))}
            </section>
        );
    }
}
