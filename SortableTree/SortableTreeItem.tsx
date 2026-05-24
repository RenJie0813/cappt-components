import React, { forwardRef, HTMLAttributes, SVGProps, useMemo } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import './SortableTreeItem.scss';
import { TreeItem } from '.';
import { treeUtil } from './treeUtil';

interface Props extends Omit<HTMLAttributes<HTMLLIElement>, 'id'> {
  items: TreeItem[];
  item: TreeItem;
  depth?: number;
  disableInteraction?: boolean;
  indentationWidth: number;
  autoIndentation?: boolean;
  onCollapse?;
  onRemove?(): void;
  renderItem?;
  hideDragHandle?;
}

export function SortableTreeItem({
  items,
  item,
  depth: depth_,
  disableInteraction,
  indentationWidth,
  autoIndentation = true,
  onCollapse,
  onRemove,
  style,
  renderItem,
  children,
  hideDragHandle,
  ...props
}: Props) {
  const {
    attributes,
    isDragging,
    isSorting,
    listeners,
    setDraggableNodeRef,
    setDroppableNodeRef,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
  } = useSortable({
    id: item.id,
    animateLayoutChanges: ({ isSorting, wasDragging }) => (isSorting || wasDragging ? false : true),
    disabled: item.disabled,
  });

  const childCount = useMemo(() => treeUtil.getChildCount(items, item.id), [items, item]);
  const depth = useMemo(
    () => (typeof depth_ == 'number' ? depth_ : treeUtil.getDepth(items, item)),
    [depth_, items, item],
  );

  return (
    <li
      className={[
        'SortableTreeItem',
        isDragging ? 'SortableTreeItem-ghost' : '',
        isSorting ? 'SortableTreeItem-disableInteraction' : '',
      ].join(' ')}
      ref={setNodeRef}
      style={
        {
          '--tree-spacing': autoIndentation ? `${indentationWidth * depth}px` : '0',
          transform: CSS.Translate.toString(transform),
          transition,
          ...style,
        } as React.CSSProperties
      }
      {...props}
    >
      {/* 
        {onCollapse && (
        <Action onClick={onCollapse} className={classNames(styles.Collapse, it.collapsed && styles.collapsed)}>
        {collapseIcon}
        </Action>
        )}
        */}
      {renderItem?.({ item, depth, onCollapse, indentationWidth, childCount, dragListeners: listeners })}
      {!item.disabled && !hideDragHandle && <DragHandle ref={setActivatorNodeRef} {...attributes} {...listeners} />}
      {/* {!clone && onRemove && <Remove onClick={onRemove} />} */}
      {/* {clone && childCount > 1 ? <span className={'SortableTreeItem-count'}>{childCount}</span> : null} */}
    </li>
  );
}

const collapseIcon = (
  <svg width='10' xmlns='http://www.w3.org/2000/svg' viewBox='0 0 70 41'>
    <path d='M30.76 39.2402C31.885 40.3638 33.41 40.995 35 40.995C36.59 40.995 38.115 40.3638 39.24 39.2402L68.24 10.2402C69.2998 9.10284 69.8768 7.59846 69.8494 6.04406C69.822 4.48965 69.1923 3.00657 68.093 1.90726C66.9937 0.807959 65.5106 0.178263 63.9562 0.150837C62.4018 0.123411 60.8974 0.700397 59.76 1.76024L35 26.5102L10.24 1.76024C9.10259 0.700397 7.59822 0.123411 6.04381 0.150837C4.4894 0.178263 3.00632 0.807959 1.90702 1.90726C0.807714 3.00657 0.178019 4.48965 0.150593 6.04406C0.123167 7.59846 0.700153 9.10284 1.75999 10.2402L30.76 39.2402Z' />
  </svg>
);

const DragHandle = forwardRef(function ({ className = '', ...props }: SVGProps<SVGSVGElement>, ref: any) {
  return (
    <svg ref={ref} className={'DragHandle ' + className} viewBox='0 0 24 24' width='24' height='24' {...props}>
      <path
        fillRule='evenodd'
        clipRule='evenodd'
        fillOpacity='0.4'
        d='M10 7C10 6.44772 9.55228 6 9 6C8.44772 6 8 6.44772 8 7C8 7.55228 8.44772 8 9 8C9.55228 8 10 7.55228 10 7ZM10 12C10 11.4477 9.55228 11 9 11C8.44772 11 8 11.4477 8 12C8 12.5523 8.44772 13 9 13C9.55228 13 10 12.5523 10 12ZM8 17C8 16.4477 8.44772 16 9 16C9.55228 16 10 16.4477 10 17C10 17.5523 9.55228 18 9 18C8.44772 18 8 17.5523 8 17ZM16 7C16 6.44772 15.5523 6 15 6C14.4477 6 14 6.44772 14 7C14 7.55228 14.4477 8 15 8C15.5523 8 16 7.55228 16 7ZM16 12C16 11.4477 15.5523 11 15 11C14.4477 11 14 11.4477 14 12C14 12.5523 14.4477 13 15 13C15.5523 13 16 12.5523 16 12ZM14 17C14 16.4477 14.4477 16 15 16C15.5523 16 16 16.4477 16 17C16 17.5523 15.5523 18 15 18C14.4477 18 14 17.5523 14 17Z'
      />
    </svg>
  );
});
