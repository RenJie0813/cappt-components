import cs from 'classnames';
import { useEffect, useState } from 'react';
import _ from 'lodash';
import { loadComponents } from '@/utils/loadComponents';
import { withPlatform } from '@/components/with/withPlatform';
import { IMounted } from 'islide-ui';
import { CPopover } from '@/components/CPopover';
import IcCheck from '@/assets/svg/Check.svg';

export default withPlatform({ CheckSelectPopver, ...loadComponents((require as any).context('.', false, /\.tsx$/)) });

export function CheckSelectPopver({
  items,
  children,
  multiple = true,
  value,
  onChange,
  open,
  setOpen,
  ...props
}: {
  items: {
    value: any;
    label: any;
  }[];
  value?: string[];
  onChange?: Function;
  children: React.ReactNode;
  multiple?: boolean;
  open?: boolean;
  setOpen?: any;
}) {
  const [curVal, setCurVal] = useState(value);
  useEffect(() => {
    setCurVal(value);
  }, [value]);

  return (
    <IMounted>
      <CPopover
        trigger={'click'}
        placement='bottomLeft'
        open={open}
        onOpenChange={setOpen}
        content={
          <div className={cs('CheckSelectPopver', { 'CheckSelectPopver-long': items?.length > 10 })}>
            {/* <div
              onClick={() => onChange?.(null)}
              className={cs('CheckSelectPopver-item flex-between', {
                'CheckSelectPopver-item-selected': !curVal || curVal?.length == 0,
              })}
            >
              全部
              <IcCheck
                style={{ width: 14, marginRight: 8, display: !curVal || curVal?.length == 0 ? 'block' : 'none' }}
              />
            </div> */}
            {items?.map((it) => (
              <div
                className={cs('CheckSelectPopver-item flex-between', {
                  'CheckSelectPopver-item-selected': curVal?.includes(it?.value),
                })}
                key={it?.value}
                onClick={(e) => {
                  let values;
                  if (!!multiple) {
                    if (curVal?.includes(it?.value)) {
                      values = curVal?.filter((it_) => it_ != it?.value);
                    } else {
                      values = curVal ? curVal?.concat(it.value) : [it.value];
                    }
                  } else {
                    values = [it.value];
                  }
                  onChange?.(values);
                  setOpen(false);
                }}
              >
                {it?.label}
                <IcCheck style={{ width: 14, height: 14, display: curVal?.includes(it?.value) ? 'block' : 'none' }} />
              </div>
            ))}
          </div>
        }
        {...props}
      >
        {children}
      </CPopover>
    </IMounted>
  );
}
