import React from 'react';
import _ from 'lodash';
import { graphql } from 'gatsby';

import { Layout, Yazarlar } from '../components/index';
import { yazarListesi } from '../components/Yazarlar';
import { htmlToReact, withPrefix } from '../utils';
import tarih from '../utils/tarih';

// this minimal GraphQL query ensures that when 'gatsby develop' is running,
// any changes to content files are reflected in browser
export const query = graphql`
  query($url: String) {
    sitePage(path: {eq: $url}) {
      id
    }
  }
`;

export default class Post extends React.Component {
  render() {
    const f = _.get(this.props, 'pageContext.frontmatter', {});
    const t = tarih(f.date);
    return (
      <Layout {...this.props}>
        <article className="kap kap--dar">
          <header className="sayfa-bas">
            <h1>{f.title}</h1>
            {f.subtitle && <div className="giris">{htmlToReact(f.subtitle)}</div>}
            <div className="kunye kunye--yazi">
              {yazarListesi(f.author).map((y) => <img key={y} src={withPrefix('images/' + y + '.png')} alt="" width="40" height="40" />)}
              <Yazarlar author={f.author} />
              {t && <time dateTime={t.iso}>{t.metin}</time>}
            </div>
          </header>
          {f.content_img_path && <img className="kapak" src={withPrefix(f.content_img_path)} alt={f.content_img_alt || ''} />}
          <div className="metin sayfa-govde">{htmlToReact(_.get(this.props, 'pageContext.html', null))}</div>
        </article>
      </Layout>
    );
  }
}
