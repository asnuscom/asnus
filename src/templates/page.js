import React from 'react';
import _ from 'lodash';
import {graphql} from 'gatsby';

import {Layout} from '../components/index';
import {htmlToReact, withPrefix} from '../utils';

// this minimal GraphQL query ensures that when 'gatsby develop' is running,
// any changes to content files are reflected in browser
export const query = graphql`
  query($url: String) {
    sitePage(path: {eq: $url}) {
      id
    }
  }
`;

export default class Page extends React.Component {
    render() {
        const f = _.get(this.props, 'pageContext.frontmatter', {});
        return (
            <Layout {...this.props}>
              <article className="kap kap--dar">
                <header className="sayfa-bas">
                  <h1>{f.title}</h1>
                  {f.subtitle && <div className="giris">{htmlToReact(f.subtitle)}</div>}
                </header>
                {f.img_path && <img className="kapak" src={withPrefix(f.img_path)} alt={f.img_alt || ''} />}
                <div className="metin sayfa-govde">{htmlToReact(_.get(this.props, 'pageContext.html', null))}</div>
              </article>
            </Layout>
        );
    }
}
