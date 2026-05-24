import React, { MutableRefObject, ReactNode, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  DndContext,
  closestCenter,
  DragStartEvent,
  DragOverlay,
  DragMoveEvent,
  DragEndEvent,
  DragOverEvent,
  MeasuringStrategy,
  DropAnimation,
  defaultDropAnimation,
  UniqueIdentifier,
  useSensor,
  MouseSensor,
} from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';

import { SortableTreeItem } from './SortableTreeItem';
import { treeUtil } from './treeUtil';
import { Disabled } from '@dnd-kit/sortable/dist/types';

export interface TreeItem {
  id: UniqueIdentifier;
  index?: number;
  parentId?: UniqueIdentifier | null;
  collapsed?: boolean;
  disabled?: boolean | Disabled;
  isLeaf?: boolean;
  [key: string]: any;
}

const dropAnimationConfig: DropAnimation = {
  keyframes({ transform }) {
    return [
      {
        opacity: 1,
        // transform: CSS.Transform.toString(transform.initial),
      },
      {
        opacity: 0,
        // transform: CSS.Transform.toString(transform.final),
        // transform: CSS.Transform.toString({ ...transform.final, x: transform.final.x + 5, y: transform.final.y + 5 }),
      },
    ];
  },
  easing: 'ease-out',
  sideEffects({ active }) {
    active.node.animate([{ opacity: 0.5 }, { opacity: 1 }], {
      duration: defaultDropAnimation.duration,
      easing: defaultDropAnimation.easing,
    });
  },
};

export function SortableTree({
  indentationWidth = 16,
  autoIndentation = true,
  removable,
  items,
  onChange,
  renderItem,
  onCancelDrop,
  onDragStart,
  onDragEnd,
  overlay = true,
  hideDragHandle,
  ...props
}: React.HTMLAttributes<HTMLUListElement> & {
  indentationWidth?: number;
  autoIndentation?: boolean;
  removable?: boolean;
  items: TreeItem[];
  onChange?(items: TreeItem[]): any;
  onCancelDrop?: (activeId, overId, parentId) => any;
  onDragStart?(activeId): void;
  onDragEnd;
  renderItem?: (props: {
    item;
    depth?;
    childCount?;
    onCollapse?;
    indentationWidth?;
    overlay?;
    dragListeners?;
  }) => ReactNode;
  overlay?: boolean;
  hideDragHandle?: boolean;
}) {
  const [activeId, setActiveId] = useState<UniqueIdentifier | null>(null);
  const [overId, setOverId] = useState<UniqueIdentifier | null>(null);
  const [offsetLeft, setOffsetLeft] = useState(0);

  useEffect(() => {
    const changed = items.reduce((pv, it, i) => {
      if (it.index != i) {
        it.index = i;
        pv = true;
      }
      return pv;
    }, false);
    if (changed) onChange([...items]);
  }, [items]);

  const viewItems = useMemo(() => {
    const collapsedItems = items.reduce((pv, it) => (it.collapsed ? [...pv, it.id] : pv), []);
    return treeUtil.removeChildrenOf(items, activeId ? [activeId, ...collapsedItems] : collapsedItems);
  }, [activeId, items]);
  const projected =
    activeId && overId ? treeUtil.getProjection(viewItems, activeId, overId, offsetLeft, indentationWidth) : null;

  const sortedIds = useMemo(() => viewItems.map(({ id }) => id), [viewItems]);
  const activeItem = useMemo(() => viewItems.find(({ id }) => id === activeId), [viewItems, activeId]);

  const sensors = useSensor(MouseSensor, {
    activationConstraint: { distance: 2 },
  });

  return (
    <ul {...props}>
      <DndContext
        measuring={{ droppable: { strategy: MeasuringStrategy.Always } }}
        collisionDetection={closestCenter}
        onDragStart={handleDragStart}
        onDragMove={handleDragMove}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
        onDragCancel={handleDragCancel}
        cancelDrop={cancelDrop}
        sensors={[sensors]}
      >
        <SortableContext items={sortedIds} strategy={verticalListSortingStrategy}>
          {viewItems.map((it) => {
            const depth = it.id === activeId && projected ? projected.depth : undefined;
            return (
              <SortableTreeItem
                key={it.id}
                items={items}
                item={it}
                depth={depth}
                indentationWidth={indentationWidth}
                autoIndentation={autoIndentation}
                onCollapse={onCollapse}
                onRemove={removable ? () => handleRemove(it.id) : undefined}
                renderItem={renderItem}
                hideDragHandle={hideDragHandle}
              />
            );
          })}
          {overlay &&
            (createPortal(
              //default: zIndex: 999
              <DragOverlay dropAnimation={dropAnimationConfig} style={{ zIndex: -1 }}>
                {activeItem &&
                  renderItem({
                    item: activeItem,
                    overlay: true,
                    depth: treeUtil.getDepth(items, activeItem),
                    indentationWidth,
                  })}
              </DragOverlay>,
              document.body,
            ) as any)}
        </SortableContext>
      </DndContext>
    </ul>
  );

  function handleDragStart({ active: { id: activeId } }: DragStartEvent) {
    onDragStart?.(activeId);
    setActiveId(activeId);
    setOverId(activeId);
    // document.body.style.setProperty('cursor', 'grabbing');
  }

  function handleDragMove({ delta }: DragMoveEvent) {
    setOffsetLeft(delta.x);
  }

  function handleDragOver({ over }: DragOverEvent) {
    setOverId(over?.id ?? null);
  }

  async function cancelDrop({ active, over }) {
    if (projected && over && onCancelDrop) {
      try {
        await onCancelDrop(active.id, over.id, projected.parentId);
      } catch (e) {
        return true;
      }
    }
    return false;
  }

  function handleDragEnd({ active, over }: DragEndEvent) {
    onDragEnd?.();
    resetState();
    if (projected && over) {
      const { parentId } = projected;
      onChange?.(treeUtil.moveTree(items, active.id, over.id, parentId));
    }
  }

  function handleDragCancel() {
    resetState();
  }

  function resetState() {
    setOverId(null);
    setActiveId(null);
    setOffsetLeft(0);
    // document.body.style.setProperty('cursor', '');
  }

  function handleRemove(id: UniqueIdentifier) {
    onChange?.(items.filter((it) => it.id != id));
  }

  function onCollapse(item: TreeItem) {
    item.collapsed = !item.collapsed;
    onChange?.([...items]);
    // setTimeout(() => onChange?.([...items]));
  }
}
