import React, { ReactNode } from 'react';
import { Divider, DropdownProps } from 'antd';
import { CDropdown } from '.';
import './CDropdownExtend.scss';

export function CDropdownExtend({
  header,
  footer,
  ...props
}: { header?: ReactNode; footer?: ReactNode } & DropdownProps) {
  const menuStyle = { boxShadow: 'none', padding: 0, background: 'transparent' };
  const dropdownRender = (menus: ReactNode) => {
    if (header || footer) {
      return (
        <div className={'ant-dropdown-menu'}>
          {header && (
            <>
              <div className={'CDropdownExtend-overlay-header'}>{header}</div>
              <Divider />
            </>
          )}
          {React.cloneElement(menus as any, { style: menuStyle })}
          {footer && (
            <>
              <Divider />
              <div className={'CDropdownExtend-overlay-footer'}>{footer}</div>
            </>
          )}
        </div>
      );
    }
    return menus;
  };
  return (
    <CDropdown
      variant='outlined'
      overlayClassName={'CDropdownExtend-overlay'}
      dropdownRender={dropdownRender}
      {...props}
    />
  );
}
