import React, { JSX } from 'react';

/**
 * 图片加载过渡效果类型
 * - blur: 模糊效果
 * - black-and-white: 黑白效果
 * - opacity: 透明度渐变效果（默认）
 */
export type LazyImageEffect = 'blur' | 'black-and-white' | 'opacity';

/**
 * LazyImage 组件属性类型
 * 支持两种模式：
 * - img 模式（默认）：使用 react-lazy-load-image-component 渲染 img 元素
 * - background 模式：使用 IntersectionObserver 渲染带 backgroundImage 的容器
 */
export type LazyImageProps = {
    /** 图片源地址 */
    src?: string;
    /** 占位图地址 */
    placeholderSrc?: string;
    /** 图片描述文本 */
    alt?: string;
    /** CSS 类名 */
    className?: string;
    /** 内联样式 */
    style?: React.CSSProperties;
    /** 加载过渡效果，默认 'opacity' */
    effect?: LazyImageEffect;
    /** 预加载阈值（像素），图片距离视口多少像素时开始加载 */
    threshold?: number;
    /** 包裹元素的 CSS 类名 */
    wrapperClassName?: string;
    /** 包裹元素的 HTML 属性 */
    wrapperProps?: React.HTMLAttributes<HTMLSpanElement>;
    /** 是否作为背景图渲染 */
    background?: boolean;
    /** 背景容器元素类型，仅在 background 模式下生效 */
    as?: keyof JSX.IntrinsicElements;
    /** 预加载边距，用于 background 模式的 IntersectionObserver 配置 */
    rootMargin?: string;
    /** 子元素，仅在 background 模式下渲染 */
    children?: React.ReactNode;
} & Omit<React.ImgHTMLAttributes<HTMLImageElement>, 'src' | 'alt' | 'className' | 'style'>;
