import { HTMLAttributes } from 'react';
import './index.scss';

export function CArrowRightItem({ className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={'CArrowRightItem ' + className} {...props} />;
}
