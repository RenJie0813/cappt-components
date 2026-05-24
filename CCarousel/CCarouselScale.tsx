import { Children, HTMLAttributes, useEffect, useMemo, useRef, useState } from 'react';
import cs from 'classnames';
import IcArrowLeft from '@/assets/svg/arrow_Left.svg';
import './CCarouselScale.scss';

export function CCarouselScale({
  className = '',
  children: children_,
  offset = 10,
  autoPlayTimes = 5000,
  value,
  onChangeValue,
  ...props
}: {
  autoPlayTimes?;
  offset?; //每个item的偏移量%
  value?;
  onChangeValue?;
} & HTMLAttributes<HTMLDivElement>) {
  const [offsetX, setOffsetX] = useState(0);
  const [index, setIndex] = useState(value || 0);
  const elRef = useRef<HTMLDivElement>(null);
  const draging = useMemo(() => offsetX != 0, [offsetX]); //拖拽状态
  const children = Children.toArray(children_);

  useEffect(() => setIndex(value), [value]);
  useEffect(() => onChangeValue(index), [index]);

  const handleMouseDown = (e) => {
    let offsetX = 0;
    const clientWidth = elRef.current?.clientWidth;
    const mouseMove = (eMove: MouseEvent) => {
      setOffsetX((v) => {
        offsetX = v + (eMove.movementX / clientWidth) * 100;
        return offsetX;
      });
    };

    const mouseUp = (eUp: MouseEvent) => {
      setIndex((v) => v - Math.round(offsetX / offset));
      setOffsetX(0);
      document.removeEventListener('mousemove', mouseMove);
      document.removeEventListener('mouseup', mouseUp);
    };
    document.addEventListener('mousemove', mouseMove);
    document.addEventListener('mouseup', mouseUp);
  };

  const handleTouchStart = (e) => {
    const clientWidth = elRef.current?.clientWidth;
    let startX = e.touches[0].clientX;
    let offsetX = 0;
    const touchMove = (eMove: TouchEvent) => {
      e.preventDefault(); // 阻止默认的屏幕滚动行为
      let distanceX = eMove.touches[0].clientX - startX;
      offsetX = (distanceX / clientWidth) * 100;
      setOffsetX(offsetX);
    };
    const touchEnd = (eEnd: TouchEvent) => {
      setIndex((v) => v - Math.round(offsetX / offset));
      setOffsetX(0);
      document.removeEventListener('touchmove', touchMove);
      document.removeEventListener('touchend', touchEnd);
    };
    document.addEventListener('touchmove', touchMove);
    document.addEventListener('touchend', touchEnd);
  };

  useEffect(() => {
    let timer;
    if (!draging) timer = setInterval(() => setIndex((v) => v + 1), autoPlayTimes);
    return () => clearInterval(timer);
  }, [draging, autoPlayTimes]);

  return (
    <div
      className={cs('CCarouselScale ' + className, { 'CCarouselScale-drag': draging })}
      ref={elRef}
      onMouseDown={handleMouseDown}
      onTouchStart={handleTouchStart}
      {...props}
    >
      {children.map((it, i) => {
        let left = (i - index) * offset + offset + offsetX; //位置布局
        //处理循环轮播
        left = ((left + offset) % (children.length * offset)) - offset;
        if (left < -offset) left += children.length * offset;
        // else if (left > 20) left = 20;
        // if (left >= offset / 2 && left < offset * (3 / 2)) indexRef.current = i;
        return (
          <CCarouselScaleItem key={i} left={left} offset={offset}>
            {it}
          </CCarouselScaleItem>
        );
      })}
      <IcArrowLeft className={'CCarouselScale-arrow'} onClick={(e) => setIndex((v) => v - 1)} />
      <IcArrowLeft className={'CCarouselScale-arrow'} onClick={(e) => setIndex((v) => v + 1)} />
    </div>
  );
}

export function CCarouselScaleItem({
  className = '',
  left,
  offset = 0,
  ...props
}: { left; offset? } & HTMLAttributes<HTMLDivElement>) {
  const zIndex = useMemo(() => Math.round(100 - Math.abs(left - offset)), [left]);
  const scale = useMemo(() => zIndex / 100, [zIndex]);
  const opacity = useMemo(() => (zIndex - (100 - offset * 2)) / (offset * 2), [zIndex]);

  return (
    <div
      className={cs('CCarouselScaleItem' + className)}
      style={{
        left: left + '%',
        zIndex,
        transform: `scale(${scale})`,
        opacity,
        width: 100 - offset * 2 + '%',
        display: opacity < 0 ? 'none' : 'block',
      }}
      {...props}
    />
  );
}
