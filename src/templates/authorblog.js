import React from 'react';
import _ from 'lodash';
import { graphql } from 'gatsby';

import { Layout, YaziListesi } from '../components/index';
import { getPages, withPrefix } from '../utils';

// this minimal GraphQL query ensures that when 'gatsby develop' is running,
// any changes to content files are reflected in browser
export const query = graphql`
  query($url: String) {
    sitePage(path: {eq: $url}) {
      id
    }
  }
`;

export default class AuthorBlog extends React.Component {
  render() {
    const f = _.get(this.props, 'pageContext.frontmatter', {});
    const ad = this.props.pageContext.name;
    const yazilar = _.orderBy(_.filter(getPages(this.props.pageContext.pages, '/posts'), (x) => _.includes(x.frontmatter.author, ad)), 'frontmatter.date', 'desc');
    return (
      <Layout {...this.props}>
        <header className="kap sayfa-bas yazar-bas">
          <img src={withPrefix('images/' + ad + '.png')} alt="" width="112" height="112" />
          <div>
            <h1>{f.title}</h1>
            <p className="giris">{yazilar.length} yazı</p>
          </div>
          {f.excerpt && <a className="dugme dugme--ince" href={'http://' + f.excerpt}>Portfolyo ve özgeçmiş</a>}
        </header>
        <div className="kap sayfa-govde"><YaziListesi yazilar={yazilar} /></div>
      </Layout>
    );
  }
}
