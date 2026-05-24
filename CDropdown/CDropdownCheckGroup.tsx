import { memo } from 'react';
import { MenuDividerType, MenuItemGroupType, MenuItemType } from 'antd/es/menu/interface';
import { MenuProps, DropdownProps } from 'antd';
import { CDropdown } from '.';
import IcCheck from './Check.svg';
import IcDown from './Down.svg';
import './CDropdownCheckGroup.scss';

interface ItemGroupType extends Omit<MenuItemGroupType, 'children' | 'key'> {
  children: Omit<MenuItemType, 'icon'>[];
  key: MenuItemGroupType['key'];
}

export type CSelectItemTypeGroup = ItemGroupType | MenuDividerType;

type CDropdownCheckGroupProps = Omit<DropdownProps, 'menu'> & {
  className?: string;
  title?: React.ReactNode;
  value?: { [key: string]: string };
  onChange: Function;
  menu: Omit<MenuProps, 'items'> & {
    items: CSelectItemTypeGroup[];
  };
};

function CDropdownCheckGroup({
  children,
  className = '',
  title = '',
  value,
  onChange = null,
  menu,
  menu: { items, onClick },
  overlayClassName,
  ...props
}: CDropdownCheckGroupProps) {
  const renderLabel = (value, items, parentKey = null) => {
    return items?.map((it) => {
      const showTick = () => {
        if (it?.children) return false;
        if (it?.key == value?.[parentKey]) return true;
        return false;
      };
      const tickLabel = (
        <div className='flex-between'>
          <span style={{ paddingRight: 20, fontSize: 12, fontWeight: showTick() ? 600 : 'normal' }}>{it?.label}</span>
          <IcCheck style={{ width: 16, height: 16, opacity: showTick() ? 1 : 0 }} />
        </div>
      );

      return {
        ...it,
        key: parentKey ? [parentKey, it?.key].join('-') : it?.key,
        label: tickLabel,
        children: renderLabel(value, it?.children, it?.key),
        // 为选中项添加class
        className: showTick() ? 'selected-item' : '',
      };
    });
  };

  const handleClick = (e) => {
    const [parentKey, key] = e?.key?.split('-');
    if (parentKey && key)
      onChange?.({
        ...value,
        [parentKey]: key,
      });
  };

  const LabelBackfill = () => {
    const parent: any = items?.find((it: any) => it?.children?.length);
    const result = parent?.children?.find((it) => it?.key == value?.[parent?.key])?.label;
    return result || '';
  };

  return (
    <CDropdown
      overlayClassName={'CDropdownCheckGroup-overlay ' + overlayClassName}
      variant={'bordered'}
      menu={{
        ...menu,
        items: renderLabel(value, items),
        onClick: async (e) => {
          onClick && (await onClick(e));
          handleClick(e);
        },
      }}
      {...props}
    >
      {children ?? (
        <div className={'CDropdownCheckGroup-trigger ' + className}>
          {title}
          <span>{LabelBackfill()}</span>
          <IcDown style={{ width: 14, height: 14, marginLeft: 4 }} color={'var(--text-1)'} />
        </div>
      )}
    </CDropdown>
  );
}

export default memo(CDropdownCheckGroup);
