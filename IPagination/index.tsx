import { Pagination, PaginationProps } from 'antd';
import type { ReactNode } from 'react';
import IcDown from '@/assets/svg/Down2.svg';
import './index.scss';
import IcMore from '@/assets/svg/More.svg';
import IcQuickJumpNext from '@/assets/svg/Right_Double.svg';
import IcArrowLeft from './Left.svg';
import IcArrowRight from './Right.svg';

type ShowSizeChangerType = PaginationProps['showSizeChanger'];
type ShowSizeChangerObject = Exclude<ShowSizeChangerType, boolean>;

const defaultShowSizeChanger: ShowSizeChangerObject = {
  showSearch: false,
  suffixIcon: <IcDown width={16} height={16} />,
};

const getShowSizeChanger = (value: ShowSizeChangerType | undefined): ShowSizeChangerType | undefined => {
  if (value === true) return defaultShowSizeChanger;
  if (value && typeof value === 'object') {
    return {
      ...defaultShowSizeChanger,
      ...value,
    } as ShowSizeChangerObject;
  }
  return value;
};

const renderJumpButton = (className: string) => (
  <div className={className}>
    <IcMore />
    <IcQuickJumpNext />
  </div>
);

const handleItemRender = (
  page: number,
  type: 'page' | 'prev' | 'next' | 'jump-prev' | 'jump-next',
  originalElement: ReactNode,
): ReactNode => {
  switch (type) {
    case 'prev':
      return (
        <div className='IPagination-prev'>
          <IcArrowLeft />
        </div>
      );
    case 'next':
      return (
        <div className='IPagination-next'>
          <IcArrowRight />
        </div>
      );
    case 'jump-prev':
      return renderJumpButton('IPagination-jump-prev');
    case 'jump-next':
      return renderJumpButton('IPagination-jump-next');
    default:
      return originalElement;
  }
};

export function IPagination({ className = '', showSizeChanger, ...props }: PaginationProps) {
  const finalShowSizeChanger = getShowSizeChanger(showSizeChanger);

  return (
    <Pagination
      className={'IPagination ' + className}
      showSizeChanger={finalShowSizeChanger}
      itemRender={handleItemRender}
      {...props}
    />
  );
}
