import React from 'react';
import _ from 'lodash';
import { graphql } from 'gatsby';

import { Layout, YaziListesi } from '../components/index';
import { getPages } from '../utils';

// this minimal GraphQL query ensures that when 'gatsby develop' is running,
// any changes to content files are reflected in browser
export const query = graphql`
  query($url: String) {
    sitePage(path: {eq: $url}) {
      id
    }
  }
`;

export default class Blog extends React.Component {
  render() {
    const f = _.get(this.props, 'pageContext.frontmatter', {});
    const yazilar = _.orderBy(getPages(this.props.pageContext.pages, '/posts'), 'frontmatter.date', 'desc');
    return (
      <Layout {...this.props}>
        <header className="kap sayfa-bas">
          <h1>{f.title}</h1>
          {f.subtitle && <p className="giris">{f.subtitle}</p>}
        </header>
        <div className="kap sayfa-govde"><YaziListesi yazilar={yazilar} /></div>
      </Layout>
    );
  }
}
