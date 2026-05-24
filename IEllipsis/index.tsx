import React, { HTMLAttributes, useEffect, useMemo, useRef, useState } from 'react';
import { TooltipPlacement } from 'antd/lib/tooltip';
import cs from 'classnames';
import { ITooltip } from 'islide-ui';
import './index.scss';

interface IEllipsisProps {
  value: string;
  className?: string;
  placement?: TooltipPlacement;
  style?: React.CSSProperties;
  mouseEnterDelay?: number;
  arrow?: boolean;
  tooltipTitle?: string;
}
export function IEllipsis({
  value,
  tooltipTitle,
  className,
  placement,
  style = {},
  mouseEnterDelay = 0.5,
  arrow = false,
  ...props
}: IEllipsisProps & HTMLAttributes<HTMLDivElement>) {
  const [open, setOpen] = useState(false);
  const [ellipsis, setEllipsis] = useState(false);
  const domRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dom = domRef.current;
    if (dom) setEllipsis(dom?.scrollWidth > dom?.clientWidth);
    return () => {
      setEllipsis(false);
      setOpen(false);
    };
  }, [value]);

  return (
    <ITooltip
      title={tooltipTitle ?? value}
      placement={placement}
      open={ellipsis && open}
      onOpenChange={(e) => setOpen(e)}
      mouseEnterDelay={mouseEnterDelay}
      arrow={arrow}
    >
      <div className={cs('ellipsis', className)} style={style} ref={domRef} {...props}>
        {value}
      </div>
    </ITooltip>
  );
}

export function IEllipsisTtile({ className = '', title, children, ...props }: HTMLAttributes<HTMLDivElement>) {
  const [ellipsis, setEllipsis] = useState(false);

  const title_ = useMemo(() => {
    if (ellipsis) return title || (children as any);
    return null;
  }, [title, children, ellipsis]);

  return (
    <div
      className={'IEllipsisTtile ' + className}
      ref={(e) => setEllipsis(e?.scrollWidth > e?.clientWidth)}
      title={title_}
      {...props}
    >
      {children}
    </div>
  );
}
