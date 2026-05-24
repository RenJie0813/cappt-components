import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import './AutoWidthInput.scss';
import { AUTO_WIDTH_INPUT_CLASS } from '@/app/workspace/ppt/types/ClassNames';

export interface AutoWidthInputProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, 'onChange'> {
  value?: string;
  placeholder?: string;
  onChange?: (value: string) => void;
}

export interface AutoWidthInputRef {
  // 原始 DOM 元素访问
  readonly element: HTMLSpanElement | null;
  // DOM 方法
  focus: () => void;
  blur: () => void;
  // 自定义方法
  setSelectionRange: (start: number, end: number) => void;
  readonly selectionStart: number;
  readonly textLength: number;
}

export const AutoWidthInput = forwardRef<AutoWidthInputRef, AutoWidthInputProps>(
  ({ value, placeholder, onChange, className, ...restProps }, ref) => {
    const editableRef = useRef<HTMLSpanElement>(null);
    const isEmpty = !value || value.trim() === '';

    useImperativeHandle(ref, () => ({
      // DOM 方法
      focus: () => editableRef.current?.focus(),
      blur: () => editableRef.current?.blur(),

      // 自定义方法
      setSelectionRange,
      get selectionStart() {
        const sel = window.getSelection();
        return sel?.anchorOffset || 0;
      },
      get textLength() {
        return editableRef.current?.textContent?.length || 0;
      },
      // 原始 DOM 元素访问
      get element() {
        return editableRef.current;
      },
    }));

    const setSelectionRange = (start: number, end: number) => {
      const range = document.createRange();
      const sel = window.getSelection();
      const textNode = editableRef.current?.firstChild;
      if (textNode && sel) {
        range.setStart(textNode, Math.min(start, textNode.textContent?.length || 0));
        range.setEnd(textNode, Math.min(end, textNode.textContent?.length || 0));
        sel.removeAllRanges();
        sel.addRange(range);
      }
    };

    useEffect(() => {
      if (editableRef.current && editableRef.current.textContent !== value) {
        if (!value) {
          // 如果值为空，清空所有内容确保 placeholder 显示
          editableRef.current.innerHTML = '';
        } else {
          editableRef.current.textContent = value;
        }
      }
    }, [value]);

    const handleInput = (e: any) => {
      const newValue = e.currentTarget.textContent || '';
      onChange?.(newValue);

      // 确保删除所有内容后能正确显示 placeholder
      if (!newValue && editableRef.current) {
        // 清空所有子节点，确保元素为真正的空状态
        editableRef.current.innerHTML = '';
      }
    };

    return (
      <span
        ref={editableRef}
        contentEditable
        suppressContentEditableWarning
        {...restProps}
        className={`AutoWidthInput ${className || ''}`}
        onInput={handleInput}
        data-placeholder={isEmpty ? placeholder : ''}
      />
    );
  },
);

AutoWidthInput.displayName = AUTO_WIDTH_INPUT_CLASS;
