import { Children, HTMLAttributes, ReactNode } from 'react';
import { CLoadMore } from '../CLoadMore';
import './index.scss';

export function CList({
  className = '',
  onLoadMore,
  children,
  empty,
  ...props
}: { onLoadMore: () => Promise<any>; empty: ReactNode } & HTMLAttributes<HTMLDivElement>) {
  return Children.count(children) > 0 ? (
    <div className={'CList ' + className} {...props}>
      {children}
      {onLoadMore && <CLoadMore style={{ position: 'relative', top: -444 }} onLoadMore={onLoadMore} />}
    </div>
  ) : (
    <div className={'CList-empty'}>{empty}</div>
  );
}
