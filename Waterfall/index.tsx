'use client';

import { Children, HTMLAttributes, ReactNode, useCallback, useLayoutEffect, useMemo, useRef, useState } from 'react';
import './index.scss';

export interface WaterfallProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** 列数，至少为 1 */
  columnCount: number;
  /** 列间距与行间距（px） */
  gap?: number;
  children?: ReactNode;
}

/**
 * 构建最短列分配
 * @param heights 高度数组
 * @param cols 列数
 * @param gap 列间距与行间距（px）
 * @returns 列分配数组
 */
function buildShortestColumnAssignment(heights: number[], cols: number, gap: number): number[] {
  const colHeights = new Array(cols).fill(0);
  const assignment: number[] = [];
  for (let i = 0; i < heights.length; i++) {
    let bestCol = 0;
    let minH = colHeights[0];
    for (let c = 1; c < cols; c++) {
      if (colHeights[c] < minH) {
        minH = colHeights[c];
        bestCol = c;
      }
    }
    assignment[i] = bestCol;
    colHeights[bestCol] += heights[i] + gap;
  }
  return assignment;
}

/**
 * 判断两个数组是否相等
 * @param a 数组a
 * @param b 数组b
 * @returns 是否相等
 */
function arraysEqual(a: number[], b: number[]): boolean {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) return false;
  }
  return true;
}

/**
 * 瀑布流布局
 * @param columnCount 列数
 * @param gap 列间距与行间距（px）
 * @param className 类名
 * @param children 子元素
 * @param style 样式
 * @param props 其他属性
 */
export function Waterfall({ columnCount, gap = 12, className = '', children, style, ...props }: WaterfallProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [assignment, setAssignment] = useState<number[]>([]);
  const items = useMemo(() => Children.toArray(children), [children]);
  const cols = Math.max(1, Math.floor(columnCount));

  // 有效分配
  const effectiveAssignment = useMemo(() => {
    if (assignment.length === items.length) return assignment;
    return items.map((_, i) => i % cols);
  }, [assignment, items, cols]);

  // 列索引
  const columnIndices = useMemo(() => {
    const buckets: number[][] = Array.from({ length: cols }, () => []);
    items.forEach((_, i) => {
      const col = effectiveAssignment[i] ?? i % cols;
      buckets[col].push(i);
    });
    return buckets;
  }, [items, cols, effectiveAssignment]);

  // 运行布局
  const runLayout = useCallback(() => {
    if (items.length === 0) {
      setAssignment([]);
      return;
    }
    const heights = Array.from({ length: items.length }, (_, i) => {
      const el = itemRefs.current[i];
      if (!el) return 0;
      return el.getBoundingClientRect().height;
    });
    const maxH = Math.max(...heights);
    if (maxH < 1) return;
    const next = buildShortestColumnAssignment(heights, cols, gap);
    setAssignment((prev) => (prev.length === next.length && arraysEqual(prev, next) ? prev : next));
  }, [cols, gap, items.length]);

  // 初始化布局
  useLayoutEffect(() => {
    setAssignment([]);
  }, [items.length, cols]);

  // 监听容器大小变化
  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container || items.length === 0) return;
    const ro = new ResizeObserver(() => {
      runLayout();
    });
    ro.observe(container);
    itemRefs.current.slice(0, items.length).forEach((el) => {
      if (el) ro.observe(el);
    });
    runLayout();
    return () => {
      ro.disconnect();
    };
  }, [runLayout, items.length]);

  if (items.length === 0) return null;
  return (
    <div key={0} ref={containerRef} className={'Waterfall ' + className} style={{ gap, ...style }} {...props}>
      {columnIndices.map((indices, colIndex) => (
        <div key={colIndex} className='Waterfall-column' style={{ gap }}>
          {indices.map((itemIndex) => (
            <div
              key={itemIndex}
              ref={(el) => {
                itemRefs.current[itemIndex] = el;
              }}
              className='Waterfall-item'
            >
              {items[itemIndex]}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
