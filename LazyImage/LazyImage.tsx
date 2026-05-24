'use client';

import React, { useEffect, useRef, useState } from 'react';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import 'react-lazy-load-image-component/src/effects/blur.css';
import 'react-lazy-load-image-component/src/effects/black-and-white.css';
import 'react-lazy-load-image-component/src/effects/opacity.css';
import { LazyImageProps } from './types';

/**
 * 统一的懒加载图片组件
 * - background=false（默认）：使用 react-lazy-load-image-component 渲染 img 元素
 * - background=true：使用 IntersectionObserver 渲染带 backgroundImage 的容器
 */
export function LazyImage({
  src,
  placeholderSrc,
  alt,
  className,
  style,
  effect = 'opacity',
  threshold = 300,
  wrapperClassName,
  wrapperProps,
  background = false,
  as = 'div',
  rootMargin = '200px',
  children,
  ...rest
}: LazyImageProps) {
  // Background mode: use IntersectionObserver
  if (background) {
    return (
      <LazyImageBackground
        src={src}
        className={className}
        style={style}
        as={as}
        rootMargin={rootMargin}
        {...rest}
      >
        {children}
      </LazyImageBackground>
    );
  }

  // Img mode: use react-lazy-load-image-component
  return (
    <LazyLoadImage
      src={src}
      placeholderSrc={placeholderSrc}
      alt={alt}
      className={className}
      style={style}
      effect={effect}
      threshold={threshold}
      wrapperClassName={wrapperClassName}
      wrapperProps={wrapperProps}
      {...rest}
    />
  );
}


/**
 * 背景图模式的内部组件
 * 使用 IntersectionObserver 检测可见性，在可见时设置 backgroundImage
 */
function LazyImageBackground({
  src,
  className,
  style,
  as = 'div',
  rootMargin = '200px',
  children,
  ...rest
}: Omit<LazyImageProps, 'background' | 'effect' | 'threshold' | 'wrapperClassName' | 'wrapperProps' | 'placeholderSrc' | 'alt'>) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    // SSR 或不支持 IntersectionObserver 时直接显示
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        });
      },
      { rootMargin }
    );

    if (ref.current) {
      observer.observe(ref.current as Element);
    }

    return () => observer.disconnect();
  }, [rootMargin]);

  const Tag = as as React.ElementType;
  const mergedStyle: React.CSSProperties = {
    ...(style || {}),
    backgroundImage: visible && src ? `url(${src})` : (style?.backgroundImage ?? undefined),
  };

  return (
    <Tag ref={ref} className={className} style={mergedStyle} {...rest}>
      {children}
    </Tag>
  );
}

export default LazyImage;
