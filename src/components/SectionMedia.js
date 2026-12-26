import React from 'react';
import _ from 'lodash';

import {withPrefix} from '../utils';

export default class SectionMedia extends React.Component {
    state = {basladi: false};
    video = React.createRef();

    oynat = () => {
        this.setState({basladi: true});
        this.video.current.play();
        this.video.current.focus();
    };

    render() {
        let section = _.get(this.props, 'section', null);
        const {basladi} = this.state;
        return (
            <section id={_.get(section, 'section_id', null)} className="medya">
              <div className="kap medya-ic">
                <div>
                  <h2><img src={withPrefix(section.logo)} alt={section.title} /></h2>
                  <p>{_.get(section, 'content', null)}</p>
                  {section.kanal && (
                  <a className="medya-kanal" href={section.kanal} target="_blank" rel="noopener noreferrer">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M4.5 4.5h15A3.5 3.5 0 0 1 23 8v8a3.5 3.5 0 0 1-3.5 3.5h-15A3.5 3.5 0 0 1 1 16V8a3.5 3.5 0 0 1 3.5-3.5zM9.8 8.3v7.4l6.2-3.7z"/></svg>
                    YouTube kanalı
                  </a>
                  )}
                </div>
                <div className="oynatici">
                  <video ref={this.video} controls={basladi} preload="none" playsInline poster={withPrefix(section.poster)} aria-label={section.video_alt}>
                    <source src={withPrefix(section.video)} type="video/mp4" />
                  </video>
                  {!basladi && (
                  <button type="button" className="oynat" onClick={this.oynat} aria-label={section.video_alt + ', oynat'}>
                    <span><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 2l14 8-14 8z"/></svg></span>
                  </button>
                  )}
                </div>
              </div>
            </section>
        );
    }
}
