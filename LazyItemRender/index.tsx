import React, { useRef, useState, useEffect, forwardRef, ReactNode } from 'react';
import { APP_CONFIG } from '@/app.config';
import './index.scss';

interface LazyItemRenderProps {
  className?: string;
  // 懒加载配置
  root?: Element | null; // Intersection Observer 的 root（滚动容器）
  rootMargin?: string; // Intersection Observer 的 rootMargin
  threshold?: number; // 触发加载的阈值
  placeholder?: React.ReactNode; // 自定义占位符
  unloadWhenInvisible?: boolean; // 当不可见时是否卸载组件
  debounceTime?: number; // 防抖时间
  forceRender?: boolean; // 强制渲染，忽略可见性检测
  // 渲染方式 - 两种方式任选其一
  children?: ReactNode; // 直接传入子组件
  render?: (props: { isVisible: boolean; hasBeenVisible: boolean }) => ReactNode; // render props 模式
  deps?: React.DependencyList; // 重新计算Observer的依赖
}

/** 判断元素是否可以滚动 */
const isScrollableY = (el: Element): boolean => {
  const style = window.getComputedStyle(el);
  const overflowY = style.overflowY;
  return (overflowY === 'auto' || overflowY === 'scroll') && el.scrollHeight > el.clientHeight;
};

/** 查找最近的滚动容器 */
const findScrollRoot = (el: Element | null): Element | null => {
  let node: Element | null = el?.parentElement ?? null;
  let depth = 0;
  while (node && depth < 4) {
    if (isScrollableY(node)) return node;
    node = node.parentElement;
    depth += 1;
  }
  return null;
};

/**
 * 通用懒加载渲染组件
 * 支持多种渲染方式：children、render props、component 传入
 * 只有当组件进入可视区域时才渲染，离开可视区域时可选择性卸载
 */
export const LazyItemRender = forwardRef<HTMLDivElement, LazyItemRenderProps>(
  (
    {
      className = '',
      root,
      rootMargin = '100px', // 提前100px开始加载
      threshold = 0.1,
      placeholder,
      unloadWhenInvisible = true,
      debounceTime = 100,
      forceRender = false, // 默认不强制渲染
      children,
      render,
      deps = [],
      ...props
    },
    ref,
  ) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [isVisible, setIsVisible] = useState(false);
    const [hasBeenVisible, setHasBeenVisible] = useState(false);
    const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);

    useEffect(() => {
      // 如果强制渲染，直接设置为可见状态，跳过 Intersection Observer
      if (forceRender) {
        setIsVisible(true);
        setHasBeenVisible(true);
        return;
      }

      const container = containerRef.current;
      if (!container) return;

      // 懒加载触发区域：优先用调用方传入的 root；否则自动找最近滚动容器；再否则使用 viewport
      const observerRoot = root ?? findScrollRoot(container);
      const observer = new IntersectionObserver(
        (entries) => {
          // 不回收，跳过检查
          if (!unloadWhenInvisible && isVisible) return;

          const entry = entries[0];

          // 防抖处理
          if (debounceTimerRef.current) {
            clearTimeout(debounceTimerRef.current);
          }

          debounceTimerRef.current = setTimeout(() => {
            const visible = entry.isIntersecting;
            setIsVisible(visible);

            if (visible && !hasBeenVisible) {
              setHasBeenVisible(true);
            }
          }, debounceTime);
        },
        {
          root: observerRoot,
          rootMargin,
          threshold,
        },
      );

      observer.observe(container);

      return () => {
        observer.disconnect();
        if (debounceTimerRef.current) {
          clearTimeout(debounceTimerRef.current);
        }
      };
    }, [root, rootMargin, threshold, debounceTime, hasBeenVisible, forceRender, ...deps]);

    // 计算是否应该渲染组件
    // 强制渲染时直接渲染，否则按照可见性规则
    const shouldRender = forceRender || isVisible || (!unloadWhenInvisible && hasBeenVisible);

    // 渲染内容的函数
    const renderContent = () => {
      if (!shouldRender) {
        return null;
      }

      // 优先级：render props > component > children
      if (render) {
        return render({ isVisible, hasBeenVisible });
      }

      if (children) {
        return children;
      }

      return null;
    };

    // 默认占位符
    const defaultPlaceholder = (
      <div className='lazy-wpc-placeholder'>
        <div className='lazy-wpc-placeholder-content'>
          <img
            src={APP_CONFIG.getImgUrl('mobile/loading.png')}
            alt='加载中...'
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>
      </div>
    );

    return (
      <div
        ref={(node) => {
          containerRef.current = node;
          if (typeof ref === 'function') {
            ref(node);
          } else if (ref) {
            ref.current = node;
          }
        }}
        className={`lazy-wpc-view-layer ${className}`}
        {...props}
      >
        {shouldRender ? renderContent() : placeholder || defaultPlaceholder}
      </div>
    );
  },
);

LazyItemRender.displayName = 'LazyItemRender';
