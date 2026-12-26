import React from 'react';
import _ from 'lodash';

import araclar from '../data/araclar.json';

export default class SectionTools extends React.Component {
    render() {
        let section = _.get(this.props, 'section', null);
        return (
            <section id={_.get(section, 'section_id', null)} className="bolum-buz">
              <div className="kap bolum">
                <div className="bolum-bas bolum-bas--yatay">
                  <h2>{_.get(section, 'title', null)}</h2>
                  <a className="ok" href="/araclar/">Tüm araçlar</a>
                </div>
                <ul className="araclar">
                  {_.map(araclar, (a) => (
                    <li key={a.url}><a href={a.url}><strong>{a.ad}</strong><span>{a.aciklama}</span></a></li>
                  ))}
                </ul>
              </div>
            </section>
        );
    }
}
