import { MenuDividerType, MenuItemType } from 'antd/es/menu/interface';
import { MenuProps, DropdownProps } from 'antd';
import { CDropdown } from '.';
import CDropdownCheckGroup from './CDropdownCheckGroup';
import IcDown from './Down.svg';
import { useState } from 'react';
import './CDropdownCheck.scss';

export type CSelectItemType = Omit<MenuItemType, 'icon'> | MenuDividerType;

type CDropdownCheckProps = Omit<DropdownProps, 'menu'> & {
  className?: string;
  title?: React.ReactNode;
  value?: string | number | any;
  onChange?: Function;
  menu: Omit<MenuProps, 'items'> & { items: CSelectItemType[] };
};

CDropdownCheck.Group = CDropdownCheckGroup;

export function CDropdownCheck({
  children,
  className = '',
  title = '',
  value,
  onChange = null,
  menu,
  menu: { items, onClick },
  overlayClassName,
  ...props
}: CDropdownCheckProps) {
  const [open, setOpen] = useState(false);

  return (
    <CDropdown
      variant='bordered'
      overlayClassName={'CDropdownCheck ' + overlayClassName}
      menu={{
        ...menu,
        items,
        selectedKeys: [value],
        onClick: (e: any) => {
          if (onClick) onClick(e);
          else onChange?.(e?.key);
        },
      }}
      onOpenChange={setOpen}
      {...props}
    >
      {children ?? (
        <div className={'CDropdownCheck-trigger ' + className}>
          {title}
          <span>{(items?.find((it) => it?.key == value) as any)?.label}</span>
          <IcDown style={{ transform: open ? 'rotate(180deg)' : 'rotate(0deg)' }} />
        </div>
      )}
    </CDropdown>
  );
}
