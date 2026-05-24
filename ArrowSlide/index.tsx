import { ReactNode, useEffect, useRef, useState } from 'react';
import cs from 'classnames';
import IcArrowLeft from '@/assets/svg/arrow_Left.svg';
import './index.scss';

type ArrowSlideProps = {
  className?: string;
  data: any[];
  initIndex?: number;
  render: (item: any, index: number) => ReactNode;
  spaceBetween?: number;
};

export function ArrowSlide({ className = '', data = [], initIndex = 0, render, spaceBetween = 0 }: ArrowSlideProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [translate, setTranslate] = useState(0);
  const [arrow, setArrow] = useState(false);

  useEffect(() => {
    slide(initIndex);
    const wrapper = wrapperRef.current;
    if (wrapper?.scrollWidth != wrapper?.clientWidth) setArrow(true);
  }, [data]);

  const slide = (i) => {
    const wrapper = wrapperRef.current;
    if (!wrapper || !data?.length) return;
    if (i < 0) i = 0;
    if (i > data.length - 1) i = data.length - 1;
    const child = wrapper.children[i] as HTMLElement | undefined;
    if (!child) return;
    const isEnd = -wrapper.scrollWidth == -translate - wrapper.clientWidth;
    const currentDistance = child.offsetLeft;
    const willScrollToEnd = wrapper.scrollWidth <= currentDistance + wrapper.clientWidth;
    setTranslate(willScrollToEnd ? -(wrapper.scrollWidth - wrapper.clientWidth) : -currentDistance);
    !isEnd && setIndex(i);
  };

  return (
    <div className={cs('ArrowSlide flex-row', className)}>
      {arrow && (
        <button className='left' disabled={!translate} onClick={() => slide(index - 1)}>
          <IcArrowLeft />
        </button>
      )}
      <div className='ArrowSlide-inner'>
        <div
          className='ArrowSlide-wrapper flex-row'
          ref={wrapperRef}
          style={{ transform: `translateX(${translate}px)`, gap: spaceBetween }}
        >
          {data?.map((it, i) => (
            <div className='ArrowSlide-item' key={i}>
              {render(it, i)}
            </div>
          ))}
        </div>
      </div>
      {arrow && (
        <button
          className='right'
          disabled={translate - wrapperRef?.current?.clientWidth == -wrapperRef?.current?.scrollWidth}
          onClick={() => slide(index + 1)}
        >
          <IcArrowLeft />
        </button>
      )}
    </div>
  );
}
