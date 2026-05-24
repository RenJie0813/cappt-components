import { useEffect, useRef, useState } from 'react';
import { ScrollStickyProps } from '.';
import './index.scss';

export default function ScrollSticky768({ data, className = '', height, imgAlt = '', render }: ScrollStickyProps) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);
  const itemHeight = 590;

  useEffect(() => {
    const scroll = () => {
      setOffset(boxRef.current?.offsetTop);
    };
    window.addEventListener('scroll', scroll);
    return () => window.removeEventListener('scroll', scroll);
  }, []);

  const calcOpacity = (i) => {
    const a = offset / itemHeight;
    const index = Math.floor(a);
    if (index == i) {
      if (a < 0.5) return 1;
      return 6 - Math.abs((a - i) * 12 - 6);
    }
    return 0;
  };

  return (
    <div className={'ScrollSticky768 ' + className} style={{ height: itemHeight * data.length }}>
      <div className={'sticky-box'} ref={boxRef}>
        {data.map((it, i) => (
          <div
            className={'sticky-item'}
            key={i}
            style={{ opacity: calcOpacity(i), zIndex: calcOpacity(i) === 0 ? 0 : 1 }}
          >
            <img src={it.img} alt={imgAlt} />
            <div style={{ transform: `translateY(${-(offset - itemHeight * i) / 20}px)` }}>{render(it)}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
