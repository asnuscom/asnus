import React from 'react';
import _ from 'lodash';
import {graphql} from 'gatsby';

import components, {Layout} from '../components/index';

// this minimal GraphQL query ensures that when 'gatsby develop' is running,
// any changes to content files are reflected in browser
export const query = graphql`
  query($url: String) {
    sitePage(path: {eq: $url}) {
      id
    }
  }
`;

export default class Advanced extends React.Component {
    render() {
        const f = _.get(this.props, 'pageContext.frontmatter', {});
        return (
            <Layout {...this.props}>
              {!f.hide_title && <header className="kap kap--dar sayfa-bas"><h1>{f.title}</h1></header>}
              {_.map(f.sections, (section, i) => {
                  let Component = components[_.upperFirst(_.camelCase(section.type))];
                  return <Component key={i} {...this.props} section={section} site={this.props.pageContext.site} />;
              })}
            </Layout>
        );
    }
}
