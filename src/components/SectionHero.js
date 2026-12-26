import React from 'react';
import _ from 'lodash';

import {markdownify} from '../utils';
import CtaButtons from './CtaButtons';

export default class SectionHero extends React.Component {
    render() {
        let section = _.get(this.props, 'section', null);
        return (
            <section id={_.get(section, 'section_id', null)} className="kahraman">
              <div className="kap kahraman-ic">
                <h1>{_.get(section, 'title', null)}</h1>
                {_.get(section, 'content', null) && <div className="kahraman-metin">{markdownify(_.get(section, 'content', null))}</div>}
                {_.get(section, 'actions', null) && (
                <div className="dugmeler"><CtaButtons {...this.props} actions={_.get(section, 'actions', null)} /></div>
                )}
              </div>
              {/* Logodaki "a": gövde sabit, katlanan bacak açılışta yerine oturur. */}
              <svg className="kahraman-a" viewBox="0 0 100 100" aria-hidden="true">
                <defs>
                  <linearGradient id="ka-g" gradientUnits="userSpaceOnUse" x1="8" y1="88" x2="92" y2="4"><stop offset="0" stopColor="#4A6DFF"/><stop offset="1" stopColor="#2342E8"/></linearGradient>
                  <linearGradient id="ka-b" gradientUnits="userSpaceOnUse" x1="77.43" y1="50" x2="115.71" y2="67.28"><stop offset="0" stopColor="#0B1550"/><stop offset=".75" stopColor="#1C35C4"/><stop offset="1" stopColor="#2342E8"/></linearGradient>
                </defs>
                <path fill="url(#ka-g)" fillRule="evenodd" d="M50 0H100V100H50A50 50 0 0 1 50 0ZM50 25A25 25 0 1 0 50 75A25 25 0 1 0 50 25Z"/>
                <path className="kahraman-a-bacak" fill="url(#ka-b)" d="M100 0V100H54.858Z"/>
              </svg>
              {_.get(section, 'screens', null) && (
              <div className="kahraman-ekranlar" aria-hidden="true">
                {_.map(section.screens, (s) => <img key={s} src={s} alt="" />)}
              </div>
              )}
            </section>
        );
    }
}
