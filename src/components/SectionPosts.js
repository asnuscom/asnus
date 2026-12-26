import React from 'react';
import _ from 'lodash';

import {getPages, Link, withPrefix} from '../utils';
import YaziListesi from './YaziListesi';

export default class SectionPosts extends React.Component {
    render() {
        let section = _.get(this.props, 'section', null);
        let yazilar = _.orderBy(getPages(this.props.pageContext.pages, '/posts'), 'frontmatter.date', 'desc').slice(0, _.get(section, 'posts_number', 5));
        return (
            <section id={_.get(section, 'section_id', null)} className="kap bolum">
              <div className="bolum-bas bolum-bas--yatay">
                <h2>{_.get(section, 'title', null)}</h2>
                <Link className="ok" to={withPrefix('/blog/')}>Tüm yazılar</Link>
              </div>
              <YaziListesi yazilar={yazilar} baslik="h3" ozet={false} />
            </section>
        );
    }
}
