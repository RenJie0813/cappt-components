import { Popover, PopoverProps } from 'antd';
import { useCallback, useState } from 'react';
import './index.scss';

export type CPopoverProps = { children } & Omit<PopoverProps, 'children'>;

export function CPopover({
  children,
  className = '',
  classNames,
  open: openProp,
  onOpenChange: onOpenChangeProp,
  ...props
}: CPopoverProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const isControlled = openProp !== undefined;
  const open = isControlled ? openProp : internalOpen;
  const handleOpenChange = useCallback(
    (next: boolean) => {
      if (!isControlled) setInternalOpen(next);
      onOpenChangeProp?.(next);
    },
    [isControlled, onOpenChangeProp],
  );
  return (
    <Popover
      className={'CPopover ' + className}
      classNames={{ root: 'CPopover-overlay ' + (classNames?.root ?? ''), body: classNames?.body }}
      arrow={false}
      open={open}
      onOpenChange={handleOpenChange}
      {...props}
    >
      {typeof children == 'function' ? children(open) : children}
    </Popover>
  );
}
