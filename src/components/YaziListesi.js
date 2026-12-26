import React from 'react';
import _ from 'lodash';

import {Link, withPrefix} from '../utils';
import tarih from '../utils/tarih';
import Yazarlar from './Yazarlar';

export default function YaziListesi({yazilar, baslik: Baslik = 'h2', ozet = true}) {
    return (
        <ul className="yazilar">
          {_.map(yazilar, (yazi) => {
              const f = yazi.frontmatter || {};
              const t = tarih(f.date);
              const url = withPrefix(yazi.url);
              const img = f.content_img_path || f.thumb_img_path;
              return (
                <li key={yazi.url} className="yazi-satir">
                  <div className="yazi-satir-metin">
                    <Baslik className="yazi-satir-baslik"><Link to={url}>{f.title}</Link></Baslik>
                    {ozet && f.subtitle && <p>{f.subtitle}</p>}
                    <div className="kunye">
                      {t && <time dateTime={t.iso}>{t.metin}</time>}
                      <Yazarlar author={f.author} />
                    </div>
                  </div>
                  {img && <Link className="yazi-satir-gorsel" to={url} tabIndex="-1" aria-hidden="true"><img src={withPrefix(img)} alt="" loading="lazy" /></Link>}
                </li>
              );
          })}
        </ul>
    );
}
