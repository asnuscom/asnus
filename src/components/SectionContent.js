import React from 'react';
import _ from 'lodash';

import {withPrefix, markdownify} from '../utils';
import CtaButtons from './CtaButtons';

export default class SectionContent extends React.Component {
    render() {
        let section = _.get(this.props, 'section', null);
        return (
            <section id={_.get(section, 'section_id', null)} className="kap kap--dar bolum">
              {_.get(section, 'title', null) && <h2>{_.get(section, 'title', null)}</h2>}
              {_.get(section, 'image', null) && <img src={withPrefix(_.get(section, 'image', null))} alt={_.get(section, 'image_alt', null)} />}
              {_.get(section, 'content', null) && <div className="metin">{markdownify(_.get(section, 'content', null))}</div>}
              {_.get(section, 'actions', null) && (
              <div className="dugmeler"><CtaButtons {...this.props} actions={_.get(section, 'actions', null)} /></div>
              )}
            </section>
        );
    }
}
