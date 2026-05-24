/**
 * LazyImage 统一懒加载图片组件
 *
 * 封装 react-lazy-load-image-component 库，提供统一的图片懒加载方案
 *
 * 支持两种模式：
 * - img 模式（默认）：使用 react-lazy-load-image-component 渲染 img 元素
 * - background 模式：使用 IntersectionObserver 渲染带 backgroundImage 的容器
 *
 * @example
 * // img 模式
 * <LazyImage src="/image.png" alt="description" effect="opacity" />
 *
 * // background 模式
 * <LazyImage src="/bg.png" background as="div" className="bg-container">
 *   <span>Content</span>
 * </LazyImage>
 */

export { LazyImage, LazyImage as default } from './LazyImage';
export type { LazyImageProps, LazyImageEffect } from './types';
