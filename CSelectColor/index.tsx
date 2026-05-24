import { useEffect, useMemo, useState } from 'react';
import { CPopover } from '../CPopover';
import { IMounted, iEventBus } from 'islide-ui';
import { PopoverProps } from 'antd';
import IcClose from './close-grey-solid.svg';
import IcCheck from '@/assets/svg/Check.svg';
import IcDown from '@/assets/workspace/Down.svg';
import cs from 'classnames';
import './index.scss';
import CheckSelectPopver from './CheckSelectPopver';
import { getPlatforms, PlatformEnum } from '../with/withPlatform';

const COLORAll =
  'conic-gradient(from 90deg at 50% 50%, #F84D4D 90deg, #edb069 110deg, #F4B919 180deg, #06BB9A 240deg, #4870FF 300deg, #eb2f96 360deg)';

export function CSelectColor({
  className = '',
  title = '颜色',
  multiple = true,
  value,
  onChange,
  colorList,
  style,
  ...props
}: {
  colorList: {
    label: string;
    value: string;
  }[];
  className?: string;
  title?: string;
  value?: string[];
  onChange?: Function;
  multiple?: boolean;
} & PopoverProps) {
  const [open, setOpen] = useState(false);
  const result = useMemo(
    () =>
      !!multiple ? title : value?.length > 0 ? colorList.find((it) => value[0] == it?.value)?.label || value[0] : title,
    [value, colorList, multiple],
  );

  const mb = getPlatforms().includes(PlatformEnum.MB);

  // 监听模板页面滚动事件，关闭弹窗
  useEffect(() => {
    const handleTemplateScroll = () => {
      if (open) {
        setOpen(false);
      }
    };
    iEventBus.on('template-scroll', handleTemplateScroll);
    return () => iEventBus.off('template-scroll', handleTemplateScroll);
  }, [open]);

  return (
    <ColorSelectPopver
      multiple={multiple}
      colorList={colorList}
      open={open}
      setOpen={setOpen}
      value={value}
      onChange={(e) => {
        onChange(e);
      }}
      {...props}
    >
      <div>
        <CSelectInput
          open={open}
          selected={value?.length > 0}
          clearable={value?.length > 0}
          className={'CSelectColor ' + className + (mb ? ' CSelectColor-mb' : '')}
          titleNode={
            value?.length ? null : <div className={'flex-start'}>
              <div
                className={'CAllColor-dot'}
                style={{
                  background: COLORAll,
                  border: '1px solid var(--bg-1)',
                  width: 14,
                  height: 14,
                  marginRight: 6,
                  display: !value ? 'block' : 'none',
                }}
              />
              {result}
            </div>
          }
          tailResult={false}
          onClear={(e) => {
            onChange?.(null);
            if (open) setOpen(false);
          }}
          result={
            value?.length > 0 && !!value ? (<>
              {value?.map((it) =>
                <span key={it} style={{ background: COLOR_SELECT[it] || it }} />
              )}
              <span className="title text1-12-500">{result}</span>
            </>
            ) : (
              <span style={{ display: 'none' }} />
            )
          }
        />
      </div>
    </ColorSelectPopver>
  );
}

const COLOR_SELECT = {
  red: 'var(--red)',
  orange: 'var(--orange)',
  yellow: 'var(--brand)',
  green: 'var(--green)',
  blue: 'var(--blue)',
  purple: 'var(--violet)',
  pink: '#FFCBDC',
  black: '#101115',
  grey: '#CFCFCF',
  white: '#FFFFFF',
};

function ColorSelectPopver({
  colorList,
  children,
  value,
  multiple = true,
  onChange,
  open,
  setOpen,
  ...props
}: {
  colorList: {
    label: string;
    value: string;
  }[];
  value?: string[];
  onChange?: Function;
  children: React.ReactNode;
  multiple?: boolean;
  open: boolean;
  setOpen: any;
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
          <div className='ColorSelectPopver'>
            <div
              className={cs('ColorSelectPopver-item flex-between', {
                'ColorSelectPopver-item-selected': !curVal || curVal?.length == 0,
              })}
              onClick={() => {
                onChange?.(null);
                if (open) setOpen(false);
              }}
            >
              <div className={'flex-start'}>
                <div className={'CAllColor-dot'} style={{ background: COLORAll, border: 'none' }} />
                所有颜色
              </div>
              <IcCheck style={{ width: 14, height: 14, display: !curVal || curVal?.length == 0 ? 'block' : 'none' }} />
            </div>
            {colorList.map(
              (it) =>
                it && (
                  <div
                    key={it?.value}
                    className={cs('ColorSelectPopver-item flex-between', {
                      'ColorSelectPopver-item-selected': curVal?.includes(it?.value),
                    })}
                    onClick={() => {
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
                      if (open) setOpen(false);
                    }}
                  >
                    <div className={'flex-start'}>
                      <div
                        className={'ColorSelectPopver-item-dot'}
                        style={{
                          background: COLOR_SELECT[it?.value] || it?.value,
                          borderColor: it?.value === 'white' ? '#d9d9d9' : COLOR_SELECT[it?.value] || it?.value,
                        }}
                      />
                      {it?.label}
                    </div>
                    <IcCheck
                      style={{ width: 14, height: 14, display: curVal?.includes(it?.value) ? 'block' : 'none' }}
                    />
                  </div>
                ),
            )}
          </div>
        }
        {...props}
      >
        {children}
      </CPopover>
    </IMounted>
  );
}

function CSelectInput({
  className = '',
  tailResult = true,
  clearable = true,
  result,
  onClear = null,
  titleNode,
  selected = false,
  open,
  ...props
}: {
  className?: string;
  result: React.ReactNode;
  tailResult?: boolean;
  onClear?: any;
  titleNode?: React.ReactNode;
  clearable?: boolean;
  selected?: boolean;
  open?: boolean;
}) {
  return (
    <div className={cs('CSelectInput flex-row ' + className, { 'CSelectInput-selected': selected })} {...props}>
      {!!titleNode && <span className={'CSelectInput-title text1-12-500'}>{titleNode}</span>}
      {!!result && <div className='select-result select-result-tail flex-row'>{result}</div>}
      <IcDown style={{ width: 12, height: 12, transform: open ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s ease' }} />
      {clearable && (
        <div className={'CSelectInput-close'}>
          <IcClose
            onClick={(e) => {
              e.stopPropagation();
              onClear?.(e);
            }}
          />
        </div>
      )}
    </div>
  );
}

export function CCheckSelect({
  items,
  className = '',
  title = '行业',
  value,
  multiple = true,
  onChange,
  hideTitleNode = false,
  ...props
}: {
  items: {
    value: any;
    label: any;
  }[];
  className?: string;
  title?: string;
  value?: string[];
  onChange?: Function;
  hideTitleNode?: boolean;
  multiple?: boolean;
} & PopoverProps) {
  const [open, setOpen] = useState(false);
  const resultMul = value?.length > 0 ? <span>{value?.length}</span> : <></>;
  // const resultSin = items?.find((it) => it?.value === value?.[0])?.label || '';
  const resultSin = items?.find((it) => it?.value === value?.[0])?.label || value?.[0];

  const mb = getPlatforms().includes(PlatformEnum.MB);

  // 监听模板页面滚动事件，关闭弹窗
  useEffect(() => {
    const handleTemplateScroll = () => {
      if (open) {
        setOpen(false);
      }
    };
    iEventBus.on('template-scroll', handleTemplateScroll);
    return () => {
      iEventBus.off('template-scroll', handleTemplateScroll);
    };
  }, [open]);

  return (
    <CheckSelectPopver
      multiple={multiple}
      value={value}
      onChange={onChange}
      items={items}
      open={open}
      setOpen={setOpen}
      {...props}
    >
      <div>
        <CSelectInput
          open={open}
          selected={value?.length > 0}
          clearable={value?.length > 0}
          onClear={() => {
            onChange?.(null);
            if (open) setOpen(false);
          }}
          className={'CCheckSelect ' + className + (mb ? ' CCheckSelect-mb' : '')}
          titleNode={
            hideTitleNode ? (
              !value?.length && ( //设置默认标签
                <span>
                  {title}
                  {!multiple && value?.length > 0 ? ':' : ''}
                </span>
              )
            ) : (
              <span>
                {title}
                {!multiple && value?.length > 0 ? ':' : ''}
              </span>
            )
          }
          result={!!multiple ? resultMul : resultSin}
        />
      </div>
    </CheckSelectPopver>
  );
}
