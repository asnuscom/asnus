import React from 'react';
import _ from 'lodash';

import {Link, withPrefix} from '../utils';
import adlar from '../data/yazarlar.json';

export const yazarListesi = (author) => _.compact(_.map(_.split(author || '', ','), _.trim));

// "ihsansunman, sametsunman" -> İhsan Sunman ve Samet Sunman (yazar sayfalarına bağlı)
export default function Yazarlar({author}) {
    return (
        <span className="yazarlar">
          {yazarListesi(author).map((y, i) => (
            <React.Fragment key={y}>
              {i > 0 && ' ve '}
              <Link to={withPrefix('/' + y + '/')}>{adlar[y] || y}</Link>
            </React.Fragment>
          ))}
        </span>
    );
}
