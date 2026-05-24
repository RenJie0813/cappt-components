import React, { forwardRef, Ref, useState } from 'react';
import { LoadingOutlined } from '@ant-design/icons';
import { CDropdown } from '../CDropdown';
import IcSubtract from './Subtract.svg';
import cs from 'classnames';
import './index.scss';
import { withPlatform } from '../with/withPlatform';

export type CButtonProps = {
  size?: 'large' | 'middle' | 'small' | 'less';
  mode?:
    | 'red'
    | 'yellow'
    | 'white'
    | 'white-red'
    | 'ghost'
    | 'link'
    | 'grey'
    | 'transparent'
    | 'transparent-white'
    | 'transparent-white-mb'
    | 'transparent-white-bg-mb'
    | 'black';
  width?: number | string;
  height?: number | string;
  loading?: boolean;
  shape?: 'default' | 'round' | 'circle' | 'icon';
} & React.DetailedHTMLProps<React.ButtonHTMLAttributes<HTMLButtonElement>, HTMLButtonElement>;

export const CButton = forwardRef(function (
  {
    className = '',
    size = 'middle',
    mode = 'yellow',
    width,
    height,
    loading,
    shape = 'default',
    style,
    children,
    disabled,
    type = 'button',
    onClick,
    ...props
  }: CButtonProps,
  ref: Ref<HTMLButtonElement>,
) {
  const [clicked, setClicked] = useState(false);

  return (
    <button
      className={cs(`CButton CButton-${mode} CButton-size-${size} CButton-shape-${shape} ${className}`)}
      style={{ width, height, ...style }}
      disabled={disabled || loading}
      type={type}
      onClick={async (e) => {
        if (!onClick || clicked) return;
        setClicked(true);
        const res: any = onClick(e);
        if (!!res?.finally) res.finally(() => setClicked(false));
        else setClicked(false);
      }}
      ref={ref}
      {...props}
    >
      {loading && <LoadingOutlined style={{ marginRight: 4 }} />} {children}
    </button>
  );
});

export function CButtonDropdown({ className = '', items, width, ...props }: CButtonProps & { items }) {
  return (
    <CButton className={'CButtonDropdown ' + className} width={width} {...props}>
      {items && (
        <CDropdown
          menu={{ items, onClick: (e) => e.domEvent?.stopPropagation() }}
          placement={'bottomRight'}
          overlayStyle={{ width }}
        >
          <span className={'CButtonDropdown-btn'} onClick={(e) => e.stopPropagation()} />
        </CDropdown>
      )}
    </CButton>
  );
}

export function StopButton({ className = '', ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <IcSubtract className={'StopButton ' + className} {...props} />;
}

export const StopButtonBlack = withPlatform({ StopButtonBlack: StopButtonBlack_, StopButtonBlackMB });

function StopButtonBlack_({
  className = '',
  onStop,
  ...props
}: { onStop: any } & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={'StopButtonBlack ' + className} {...props} onClick={onStop}>
      <IcSubtract /> 停止
    </div>
  );
}

function StopButtonBlackMB({
  className = '',
  onStop,
  ...props
}: { onStop: any } & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={'StopButtonBlack StopButtonBlackMB ' + className} {...props} onClick={onStop}>
      停止 <IcSubtract />
    </div>
  );
}
