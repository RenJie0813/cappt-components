import { CSSProperties, ReactNode } from 'react';
import { ITooltip } from 'islide-ui';
import { TooltipProps } from 'antd';
import cs from 'classnames';
import './index.scss';

interface CSwitchProps {
  children: ReactNode;
  normalText?: string;
  selectedText?: string;
  selected?: boolean;
  onChange?: (e: boolean) => void;
  disabled?: boolean;
  style?: CSSProperties;
  className?: string;
  tooltipProps?: TooltipProps;
}

export function CSwitch({
  children,
  normalText,
  selectedText,
  selected = false,
  onChange,
  disabled = false,
  style,
  className,
  tooltipProps,
}: CSwitchProps) {
  const handleClick = () => {
    if (!disabled) {
      onChange(!selected);
    }
  };

  return (
    <ITooltip title={selected ? selectedText : normalText} placement='top' arrow {...tooltipProps}>
      <div
        className={cs(
          'CSwitch',
          {
            selected: selected,
            disabled: disabled,
          },
          className,
        )}
        onClick={handleClick}
        style={style}
      >
        {children}
      </div>
    </ITooltip>
  );
}
