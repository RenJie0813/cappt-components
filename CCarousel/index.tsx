import React from 'react';
import { Carousel, CarouselProps } from 'antd';
import IcArrowLeft from '@/assets/svg/arrow_Left.svg';
import cs from 'classnames';
import './index.scss';

type CCarouselProps = {
  className?: string;
  getCarouselRef?: Function;
  data: any[];
  render;
  spaceBetween?: number;
} & CarouselProps;

export function CCarousel({
  className = '',
  getCarouselRef,
  data,
  render,
  arrows,
  prevArrow,
  nextArrow,
  spaceBetween,
  vertical,
  ...props
}: CCarouselProps) {
  const prevArrowDefault = (
    <div className='CCarousel-arrow flex-center'>
      <IcArrowLeft />
    </div>
  );
  const nextArrowDefault = (
    <div className='CCarousel-arrow flex-center'>
      <IcArrowLeft style={{ transform: 'rotate(180deg)' }} />
    </div>
  );

  return (
    <Carousel
      ref={(slider) => getCarouselRef?.(slider)}
      rootClassName={cs('CCarousel', className, `CCarousel-` + (vertical ? 'vertical' : 'horizontal'))}
      arrows={arrows}
      prevArrow={arrows && <CustomArrow>{prevArrow || prevArrowDefault}</CustomArrow>}
      nextArrow={arrows && <CustomArrow>{nextArrow || nextArrowDefault}</CustomArrow>}
      vertical={vertical}
      {...props}
    >
      {data?.map((it, i) => (
        <div key={i}>
          <div className='Carousel-content'>{render(it)}</div>
          {spaceBetween && <div style={{ width: spaceBetween, flexShrink: 0 }} />}
        </div>
      ))}
    </Carousel>
  );
}

function CustomArrow({
  currentSlide,
  slideCount,
  children,
  ...props
}: {
  children?: React.ReactNode;
  currentSlide?: number;
  slideCount?: number;
}) {
  return <div {...props}>{children}</div>;
}
