import { ReactNode, useEffect, useMemo, useState, useRef, useCallback } from 'react';
import './index.scss';
import cs from 'classnames';
import IcVerificationCode from './VerificationCode.svg';
import IcPhone from './Phone.svg';
import IcUp from './Up.svg';
import IcDown from './Down.svg';
import IcLockOn from './Lock_on.svg';
import IcHide from './Hide.svg';
import IcUnhide from './Unhide.svg';

import { CButton } from '@/components/CButton';
import { InputNumber, InputNumberProps, ConfigProvider } from 'antd';
import { APP_CONFIG } from '@/app.config';
import { applyAliCaptcha } from '@/utils/applyAliCaptcha';
import { withCompositionHandler } from '@/components/with/withCompositionHandler';

export type CInputProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'prefix' | 'onChange'> & {
  size?: 'large' | 'middle' | 'small';
  prefix?: ReactNode;
  suffix?: ReactNode;
  onChange?;
  mode?: 'normal' | 'grey';
  inputRef?: React.Ref<HTMLInputElement>;
};

export function CInput_({
  size = 'middle',
  className = '',
  prefix,
  suffix,
  style,
  disabled,
  value = '',
  onChange,
  mode = 'normal',
  inputRef,
  ...props
}: CInputProps) {
  return (
    <span
      className={cs(`CInput CInput-size-${size} CInput-mode-${mode} ${className}`, {
        'CInput-prefix': !!prefix,
        'CInput-suffix': !!suffix,
        'CInput-disabled': disabled,
      })}
      style={style}
    >
      {prefix}
      <input
        className={'CInput-input'}
        disabled={disabled}
        ref={inputRef}
        {...(onChange ? { value, onChange: (e) => onChange?.(e.target.value) } : {})}
        {...props}
      />
      {suffix}
    </span>
  );
}

// 强化版本: 处理输入法 Enter 键问题
export const CInput = withCompositionHandler(CInput_);

type CTextAreaProps = {
  showCount?: boolean;
  onChange?;
} & Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'onChange'>;

export function CTextArea({
  className = '',
  disabled,
  value = '',
  onChange,
  maxLength,
  showCount,
  ...props
}: CTextAreaProps) {
  return (
    <div className={'CTextArea ' + className}>
      <div className={cs(`CInput`, { 'CInput-disabled': disabled })}>
        <textarea
          className={'CInput-input CTextArea-textarea'}
          disabled={disabled}
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          maxLength={maxLength}
          {...props}
        />
      </div>
      {showCount && (
        <span className='CTextArea-count'>
          {(value as string)?.length}
          {maxLength && `/${maxLength}`}
        </span>
      )}
    </div>
  );
}

// 强化版本: 处理输入法 Enter 键问题
export const CTextAreaEnhanced = withCompositionHandler(CTextArea);

export function PhoneInput({
  className = '',
  value,
  onChange,
  showPrefix = false,
  ...props
}: CInputProps & { showPrefix?: boolean }) {
  const [code_, value_] = useMemo(() => {
    let c = '+86',
      v = value || '';
    if ((value as string)?.startsWith('+') && (value as string)?.indexOf('-') > -1) {
      let values = (value as string).split('-');
      c = values[0];
      v = values[1];
    }
    return [c, v];
  }, [value]);

  return (
    <CInput
      prefix={showPrefix && <IcPhone />}
      className={'PhoneInput ' + className}
      value={value_}
      onChange={(v) => {
        if ((v?.startsWith('+') && v?.indexOf('-') > -1) || !v) {
          onChange?.(v);
        } else {
          onChange?.((code_ || '+86') + '-' + v);
        }
      }}
      mode='grey'
      {...props}
    />
  );
}

export function TCaptchaInput({
  onClickCode = null as any,
  onVerifySuccess,
  text = '',
  className = '',
  style = null,
  size,
  showPrefix = false,
  ...props
}: { onClickCode?; onVerifySuccess; text?; showPrefix? } & CInputProps) {
  const [time, setTime] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const cutTime = useCallback((t: number) => {
    if (t > 0) {
      setTime(t);
      timerRef.current = setTimeout(() => cutTime(t - 1), 1000);
    } else {
      setTime(0);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => {
    applyAliCaptcha(() => {}, APP_CONFIG.aliSceneId, false);
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const onSendSMSEvent = async () => {
    if (onClickCode) await onClickCode();
    setTimeout(() => {
      applyAliCaptcha(async (tc) => {
        await onVerifySuccess(tc);
        cutTime(60);
      }, APP_CONFIG.aliSceneId);
    }, 100);
  };

  return (
    <span className={'TCaptchaInput ' + className} style={style}>
      <CInput
        style={{ flex: 1 }}
        size={size}
        maxLength={4}
        prefix={showPrefix && <IcVerificationCode />}
        placeholder={'验证码'}
        mode='grey'
        {...props}
      />
      <CButton mode={'white'} size={size} style={{ marginLeft: 16 }} onClick={onSendSMSEvent} disabled={time > 0}>
        {time > 0 ? time + 's' : text || '获取验证码'}
      </CButton>
    </span>
  );
}

export function PasswordInput({
  className = '',
  showPrefix = false,
  ...props
}: { showPrefix?: boolean } & CInputProps) {
  const [show, setShow] = useState(false);

  return (
    <CInput
      prefix={showPrefix && <IcLockOn />}
      suffix={
        <span onClick={() => setShow(!show)} style={{ cursor: 'pointer', color: 'var(--text-3)' }}>
          {show ? <IcUnhide /> : <IcHide />}
        </span>
      }
      type={show ? 'text' : 'password'}
      className={'PasswordInput ' + className}
      autoComplete='new-password'
      mode='grey'
      {...props}
    />
  );
}

export function NumberInput({
  className = '',
  step = 1,
  value,
  onChange,
  max,
  min,
  unit = '',
  controls = false,
  onFocus,
  ...props
}: { onChange; unit?; controls?; step?: number } & CInputProps) {
  const [value_, setValue_] = useState('');
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    setValue_(value + (focused ? '' : unit));
  }, [value, focused, unit]);

  const handleChange = (e) => {
    let v: any = e + '';
    if (unit) v.replace(unit, '');
    if (v?.indexOf('-') > 0) v = '-' + v.replace('-', '');
    v = +v;
    if (isNaN(v) || v > max || v < min) return;
    if (v != value) onChange(v);
  };

  return (
    <CInput
      className={'NumberInput ' + className}
      value={value_}
      onChange={(e) => {
        setValue_(e);
        handleChange(e);
      }}
      onFocus={(e) => (setFocused(true), onFocus?.(e))}
      onBlur={(e) => setFocused(false)}
      suffix={
        controls && (
          <span className={'NumberInput-controls'}>
            <IcUp onClick={(e) => handleChange(+value + step)} />
            <IcDown onClick={(e) => handleChange(+value - step)} />
          </span>
        )
      }
      onKeyDown={(e) => {
        // e.preventDefault();
        e.stopPropagation();
        e.nativeEvent.stopImmediatePropagation();
        switch (e.code) {
          case 'ArrowUp':
            handleChange(+value + step);
            break;
          case 'ArrowDown':
            handleChange(+value - step);
            break;
        }
      }}
      {...props}
    />
  );
}

export function CInputNumber({
  className = '',
  controls = true,
  handleVisible = false,
  unit,
  ...props
}: { handleVisible?: boolean; unit?: string } & InputNumberProps) {
  return (
    <ConfigProvider
      theme={{
        token: {
          borderRadius: 8,
        },
        components: {
          InputNumber: {
            handleBg: 'transparent',
            handleVisible: handleVisible ? true : 'auto',
            handleBorderColor: 'none',
            handleHoverColor: 'var(--text-2)',
            handleFontSize: 10,
            activeBg: 'var(--bg-1)',
            activeBorderColor: 'var(--line-3)',
            hoverBorderColor: 'var(--line-3)',
            activeShadow: 'var(--line-3)',
          },
        },
      }}
    >
      <InputNumber
        className={'CInputNumber ' + className}
        controls={controls}
        formatter={(value) => (unit ? `${value + unit}` : (value as any))}
        parser={(value) => (unit ? value.replace(unit, '') : value)}
        {...props}
      />
    </ConfigProvider>
  );
}
