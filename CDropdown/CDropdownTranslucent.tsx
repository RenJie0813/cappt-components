import { DropdownProps } from 'antd';
import { CDropdown } from '.';
import IcDrop from './dropDown.svg';
import './CDropdownTranslucent.scss';

export function CDropdownTranslucent({
  className = '',
  overlayClassName = '',
  onClick,
  children,
  ...props
}: { onClick? } & DropdownProps) {
  return (
    <CDropdown
      className={'CDropdownTranslucent ' + className}
      overlayClassName={'CDropdownTranslucent-overlay ' + overlayClassName}
      {...props}
    >
      <div onClick={onClick}>
        {children} <IcDrop />
      </div>
    </CDropdown>
  );
}
