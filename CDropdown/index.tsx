import React from 'react';
import { Dropdown, DropdownProps } from 'antd';
import IcExpand from './Expand.svg';
import './index.scss';

export function CDropdown({
  overlayClassName = '',
  variant = 'default',
  menu,
  ...props
}: { variant?: 'outlined' | 'default' | 'bordered' } & DropdownProps) {
  return (
    <Dropdown
      overlayClassName={`CDropdown-overlay CDropdown-${variant} ${overlayClassName}`}
      menu={{
        ...menu,
        rootClassName: 'CDropdown-root ' + (menu?.rootClassName || ''),
        expandIcon: <IcExpand />,
      }}
      {...props}
    />
  );
}
