import { useEffect, useRef } from 'react';

export type CLoadMoreProps = {
  /** 根元素，默认 document */
  root?: Element;
  /** 加载更多回调 */
  onLoadMore: () => Promise<any>;
  /** 触发提前量（像素） */
  threshold?: number;
} & React.HTMLAttributes<HTMLDivElement>;

export function CLoadMore({ className = '', root = null, onLoadMore, threshold = 200, ...props }: CLoadMoreProps) {
  const targetRef = useRef<HTMLDivElement>(null);
  const loadRef = useRef(false);
  const onLoadMoreRef = useRef(onLoadMore);
  onLoadMoreRef.current = onLoadMore;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries = entries.filter((it) => it.isIntersecting);
        if (entries.length > 0 && !loadRef.current) {
          loadRef.current = true;
          Promise.all(entries.map((it) => onLoadMoreRef.current())).finally(() => (loadRef.current = false));
        }
      },
      {
        root,
        rootMargin: threshold + `px`,
        threshold: 0,
      },
    );
    observer.observe(targetRef.current);
    return () => {
      observer?.disconnect();
    };
  }, [threshold, root]);

  return <div ref={targetRef} className={'CLoadMore ' + className} style={{ visibility: 'hidden' }} {...props}></div>;
}
