import cs from 'classnames';
import { useEffect, useRef, useState } from 'react';
import _ from 'lodash';
import './index.scss';
import { withPlatform } from '../with/withPlatform';
import { loadComponents } from '@/utils/loadComponents';
import LazyImage from '@/components/LazyImage';

export declare type ScrollStickyProps = {
  data;
  height?;
  imgLeft?;
  textLeft?;
  textWidth?;
  imgAlt?;
  render;
  mbmaxwidth?;
} & React.DetailedHTMLProps<React.HTMLAttributes<HTMLDivElement>, HTMLDivElement>;

export default withPlatform({ ScrollSticky, ...loadComponents((require as any).context('.', false, /\.tsx$/)) });

export function ScrollSticky({
  className = '',
  data,
  height = 776,
  render,
  imgLeft = '45%',
  textLeft = '0',
  textWidth = 450,
  imgAlt = '',
  ...props
}: ScrollStickyProps) {
  const descRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const scroll = _.throttle(
      () => {
        let i = Math.floor(
          (window.scrollY -
            (descRef.current?.offsetTop || 0) -
            ((descRef.current?.offsetParent as any)?.offsetTop || 0) +
            height * (2 / 3)) /
            height,
        );
        if (i >= 0 && i < data.length) setIndex(i);
      },
      200,
      { leading: false, trailing: true },
    );
    window.addEventListener('scroll', scroll);
    return () => window.removeEventListener('scroll', scroll);
  }, []);

  return (
    <div className={'ScrollSticky  content-width ' + className} ref={descRef} {...props}>
      <div className={'sticky-img'} style={{ height, top: `calc(50% - ${height / 2 - 40}px)` }}>
        {data.map((it, i) => (
          <LazyImage
            key={i}
            src={it.img}
            effect='blur'
            wrapperClassName={cs('sticky-img-wrapper', { 'img-current-index': index == i })}
            wrapperProps={{ style: { left: imgLeft } }}
            alt={imgAlt}
          />
        ))}
      </div>
      <div className={'scroll-box '} style={{ marginTop: -height, left: textLeft, width: textWidth }}>
        {data.map((it, i) => (
          <div key={i} className={'sticky-item'} style={{ height }}>
            {render(it)}
          </div>
        ))}
      </div>
    </div>
  );
}
